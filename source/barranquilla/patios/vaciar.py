"""Abrir patios y retiros comprobados. No inventar frentes ni ampliar la huella."""
from cruzar import *
from collections import Counter,defaultdict
import io,csv
def coords(q):
    return np.asarray(q.coords)[:-1]
def valido(q):
    if q.geom_type!='Polygon' or q.is_empty or not q.is_valid:return False
    if q.minimum_clearance<.095:return False
    if len(q.exterior.coords)>67:return False
    for h in (q.exterior,*q.interiors):
        p=coords(h);v=np.roll(p,-1,axis=0)-p
        d=np.linalg.norm(v,axis=1)
        if min(d)<.31:return False
        t=v/d[:,None]
        if np.min((t*np.roll(t,1,axis=0)).sum(axis=1))<-.79:return False
    return True
def preparar(cache,trabajo,salida):
    salida.mkdir(parents=True,exist_ok=True)
    pares=np.load(trabajo/'pares.npz',allow_pickle=True)
    cortes=np.load(trabajo/'candidatos.npz',allow_pickle=True)
    val=np.load(trabajo/'contraste.npz')
    catalogo=cargar(cache/'cat.npy');ids=cargar(cache/'ids.npy')
    niveles=cargar(cache/'pisos.npy')
    edif=cargar(cache/'edificios.npy')
    árbol=s.STRtree(edif)
    franjas=s.from_wkb(cortes['w']);patios=cortes['inter'];fr=cortes['f']
    filas=pares['filas'];osm=pares['osm'];cat=pares['cat']
    areas=pares['area'];huellas=s.from_wkb(pares['b'])
    cota=val['proporcion'];valido305=val['ok']
    aud=[];motivos=Counter();seleccion={};vistos=set()
    grupos=defaultdict(list)
    for k,i in enumerate(cortes['ix']):
        if valido305[k]:grupos[i].append(k)
    for i in sorted(grupos,key=lambda i:int(osm[i])):
        oid=int(osm[i]);idx=cat[i]
        b,c=huellas[i],catalogo[idx]
        if oid in vistos or oid==681680382:continue  # Banco de la República, planta 310 completa
        J=int(filas[i,1]);F=coords(b.exterior)
        frente=s.LineString(F[[J,(J+1)%len(F)]])
        if s.is_ccw(b.exterior):raise ValueError(oid)
        grupo=grupos[i];nivel=int(niveles[idx])
        proporcion=areas[i]/b.area;inversa=areas[i]/c.area
        if cota[grupo[0]]<.8:
            motivos['primera_incompleta']+=1;continue
        n=0;actual=b;control=[]
        for k in sorted(grupo,key=lambda k:-franjas[k].area):
            g=franjas[k];dentro=bool(patios[k])
            if not dentro and (fr[k]<.42 or proporcion<.66 or inversa<.64):
                motivos['concordancia']+=1;continue
            if g.distance(frente)<.22:
                motivos['frente']+=1;continue
            if dentro and g.distance(b.exterior)<.56:
                motivos['pared_estrecha']+=1;continue
            if not dentro and g.distance(b.exterior)>.001:
                motivos['contacto']+=1;continue
            # El recorte está dentro de la zona vacía y deja una tolerancia
            # de 12 cm respecto del muro oficial. Conservar el lado de la calle.
            zona=g.difference(c.buffer(.12,join_style='mitre'))
            if zona.geom_type!='Polygon' or zona.is_empty or zona.area<1.95 or zona.area<g.area*.67:
                motivos['residual']+=1;continue
            if zona.buffer(-.52,quad_segs=2).area<.07:
                motivos['paso']+=1;continue
            # El milímetro se usa para no desviar los vértices interpolados en
            # las aristas OSM. No es una medida de precisión cartográfica.
            prueba=actual.difference(zona.buffer(.008,join_style='mitre')).simplify(.036)
            if prueba.geom_type!='Polygon' or prueba.is_empty:continue
            prueba=s.orient_polygons(s.set_precision(prueba,.001),exterior_cw=True)
            if not valido(prueba) or len(prueba.interiors)!=len(actual.interiors)+dentro:
                motivos['topologia']+=1;continue
            if prueba.area<b.area*.715 or not b.buffer(.0015).covers(prueba):
                motivos['proporcion']+=1;continue
            # No originar pilares aislados entre dos aperturas.
            if prueba.buffer(-.34,join_style='mitre').geom_type!='Polygon':
                motivos['cuello']+=1;continue
            p=coords(prueba.exterior)
            f=np.where(np.all(np.abs(p-F[J])<.0001,axis=1)&np.all(np.abs(np.roll(p,-1,axis=0)-F[(J+1)%len(F)])<.0001,axis=1))[0]
            if len(f)!=1:motivos['cambio_frente']+=1;continue
            recorte=actual.difference(prueba)
            if recorte.difference(g.buffer(.002)).difference(b.exterior.buffer(.002)).area>.000001 or recorte.area<1.85:
                motivos['fuera_de_margen']+=1;continue
            # Hasta 30 cm² de redondeo en el borde de la huella o del vacío.
            if recorte.difference(g).area>.003 or recorte.intersection(c).area>.003:
                motivos['ocupado']+=1;continue
            if any(o.intersection(recorte).area>.025 for o in edif[árbol.query(recorte)] if not b.equals_exact(o,.00001)):
                motivos['otro_edificio']+=1;continue
            actual=prueba
            n+=not dentro
            ultimo=int(f[0])
            control.append((dentro,fr[k],recorte.area))
        if not control:continue
        vistos.add(oid)
        plano=lambda x:np.rint(coords(x)*1000).astype(int).ravel().tolist()
        huecos=[plano(q) for q in actual.interiors]
        # Mantener la lista y el índice originales si solo cambia el interior.
        seleccion[oid]=[int(ids[idx]),ultimo if n else J,plano(actual.exterior) if n else None,huecos,n]
        aud.append([oid,int(ids[idx]),int(filas[i,5]),nivel,int(filas[i,2]),round(b.area,3),round(actual.area,3),
            round(b.area-actual.area,3),len(huecos),n,round(proporcion,4),round(inversa,4),round(cota[grupo[0]],4),round(min(q[1] for q in control),4),int(filas[i,4])])
    cab=['osm','catastro_310','celda','pisos_310','pisos_previo','antes_m2','ahora_m2','abierto_m2','patios','entrantes','fraccion_osm','fraccion_310','primera_sobre_310','min_fraccion_concava','anclaje']
    buf=io.StringIO();w=csv.writer(buf,lineterminator='\n');w.writerow(cab);w.writerows(aud)
    (salida/'patios.csv.gz').write_bytes(gzip.compress(buf.getvalue().encode(),mtime=0))
    (salida/'patios.bin').write_bytes(gzip.compress(json.dumps(seleccion,separators=(',',':')).encode(),mtime=0))
    resumen=dict(volumenes=len(aud),patios=sum(q[8] for q in aud),entrantes=sum(q[9] for q in aud),
        cuerpos_con_patio=sum(bool(q[8]) for q in aud),cuerpos_con_entrante=sum(bool(q[9]) for q in aud),
        area_abierta_m2=round(sum(q[7] for q in aud),2),anclajes_preservados=sum(q[-1] for q in aud),
        candidatos=len(valido305),sin_interferencias=int(valido305.sum()),descartes=motivos)
    print(resumen)
    (salida/'diagnostico.json').write_text(json.dumps(resumen,indent=2)+'\n')
if __name__=='__main__':
    p=argparse.ArgumentParser()
    for k in ['cache','trabajo','salida']:p.add_argument(k,type=Path)
    preparar(**vars(p.parse_args()))
