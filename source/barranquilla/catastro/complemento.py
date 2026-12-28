"""Volúmenes que faltan en el mapa de juego, sobre contornos de Catastro.
Python 3.10+, Shapely 2.1+, NumPy 2. El directorio de salida debe contener
distrito.geojson generado por informe_barrios.py.
"""
import hashlib,json,gzip,math,sys,pathlib,struct
from collections import Counter,defaultdict
import shapely as s
import numpy as np
from vincular_pisos import leer_catastro
from descargar_catastro import consulta,FILTRO

def rasante(carpeta):
    p=carpeta/'rasante.json'
    if not p.exists():
        d,b=consulta(where=FILTRO+" AND tipo_construccion='Convencional' AND relacion_superficie='En_Rasante'",
                   returnIdsOnly='true',returnGeometry='false',f='json')
        p.write_bytes(b)
    d=json.loads(p.read_bytes())
    ids=d['objectIds']
    if d['objectIdFieldName'].lower()!='objectid' or not len(ids) or len(set(ids))!=len(ids):
        raise ValueError('Clave de la capa 310 inválida')
    return np.array(ids)

def activos(datos,archivo,meta):
    def cargar(a):
        return json.loads(gzip.decompress((datos/f'{a}.bin').read_bytes()))
    base=cargar('base')
    p=[]
    n=[]
    mapeados=set()
    sello=hashlib.sha256()
    for j in range(base['parte']):
        b=gzip.decompress((datos/f'huellas{j}.bin').read_bytes())
        sello.update(b)
        k=0
        while k<len(b):
            x,z,m=struct.unpack_from('<bbH',b,k)
            k+=4
            for _ in range(m):
                osm,t,a=struct.unpack_from('<IHH',b,k)
                k+=8
                mapeados.add(osm)
                if not t:raise ValueError('La base presenta cajas sin contorno')
                v=np.frombuffer(b,dtype='<i2',count=2*t,offset=k).reshape(-1,2)
                p.append(v+[2560*x,2560*z])
                n.append(t)
                k+=4*t
        if k!=len(b): raise ValueError('Huella truncada')
    meta['sha256_huellas_sin_comprimir']=sello.hexdigest()
    edificios=s.polygons(s.linearrings(np.concatenate(p)*.1,indices=np.repeat(np.arange(len(n)),n)))
    del p,n
    malos=~s.is_valid(edificios)
    edificios[malos]=s.make_valid(edificios[malos])
    meta['huellas_juego']=len(edificios)
    calles=[]
    ancho=[]
    clase=[]
    for i in range(base['n']):
        for c,a,nom,f,v in cargar(f'vias{i}'):
            v=np.array(v).reshape(-1,2)*.1
            seg=np.stack((v[:-1],v[1:]),axis=1)
            calles.append(seg)
            ancho.extend([a*.05]*len(seg))
            clase.extend([c]*len(seg))
    segmentos=np.concatenate(calles)
    largo=np.linalg.norm(segmentos[:,1]-segmentos[:,0],axis=1)
    ejes=s.linestrings(segmentos[largo>.05])
    anchos=np.array(ancho)[largo>.05]
    clases=np.array(clase)[largo>.05]
    meta['segmentos_viales']=len(ejes)
    zonas=[]
    for t,pol in base['zonas']:
        if len(pol)<6 or t==5:continue
        zonas.append(s.Polygon(np.array(pol).reshape(-1,2)*.1))
    piscinas=[]
    extras=[]
    sello=hashlib.sha256()
    for linea in archivo.open('rb'):
        sello.update(linea)
        id,t,p=json.loads(linea)
        if not isinstance(id,int) or id<=0 or len(p)<4:continue
        # También se protegen los pequeños anexos y techos omitidos por el juego.
        if t.get('building') or t.get('building:part') or t.get('leisure') or t.get('water') or t.get('railway') or t.get('waterway') or t.get('aeroway') or t.get('man_made') or t.get('highway') or t.get('landuse') in ('construction','cemetery','recreation_ground','garages','grass','forest','military','quarry') or t.get('amenity') in ('parking','grave_yard','fountain','fuel','bus_station'):
            if id in mapeados and not t.get('leisure'):continue
            v=np.array(p).reshape(-1,2)*.1
            objeto=s.Polygon(v) if len(v)>=4 and p[:2]==p[-2:] else s.LineString(v)
            if t.get('leisure')=='swimming_pool': piscinas.append(objeto)
            elif t.get('highway') or t.get('railway') or t.get('waterway'):
                extras.append(objeto.buffer(1.75 if t.get('highway') else 4))
            else:extras.append(objeto)
    meta['sha256_extracto']=sello.hexdigest()
    meta['piscinas_osm']=len(piscinas)
    # Reservar áreas de monumentos, interiores, plazas, estaciones y pistas.
    recintos=[(-3435,-3668,93),(1294,-1674,130),(2979,186,100),(1028,1272,150),
      (-56,8081,225),(4770,5493,180),(2284,1244,100),(399,-2584,145),
      (6,173,165),(1346,792,110),(-3047,-1523,240),(-3002,-1642,220),
      (-2399,-906,185),(1219,1058,160),(2409,2196,130),(-849,586,90),
      (148,-1258,170),(-743,685,125),(-5352,-3842,300),(1264,13187,400),
      (-2952,-571,80),(2275,8156,65),(-1352,-451,65),(-572,1089,70)]
    zonas.extend([s.Point(x,z).buffer(r) for x,z,r in recintos])
    zonas.extend([s.box(-5600,-4100,-4000,-3500),s.box(-150,-3000,1750,-1290)])
    obstaculos=np.array(zonas+piscinas+extras)
    malos=~s.is_valid(obstaculos)
    obstaculos[malos]=s.make_valid(obstaculos[malos])
    return edificios,ejes,anchos,clases,obstaculos

def sin_contactos(g,otras,margen):
    ok=np.ones(len(g),bool)
    if not len(g) or not len(otras):return ok
    i,j=s.STRtree(otras).query(g,predicate='dwithin',distance=margen)
    ok[i]=False
    return ok

def sin_vias(g,ejes,anchos,margen):
    ok=np.ones(len(g),bool)
    if not len(g):return ok
    i,j=s.STRtree(g).query(ejes,predicate='dwithin',distance=anchos+margen)
    ok[j]=False
    return ok

def caja(xy):
    ejes=np.roll(xy,-1,axis=0)-xy
    ejes/=np.linalg.norm(ejes,axis=1)[:,None]
    normales=np.stack((-ejes[:,1],ejes[:,0]),axis=1)
    x=xy@ejes.T
    y=xy@normales.T
    k=np.argmin(np.ptp(x,axis=0)*np.ptp(y,axis=0))
    u,v=x[:,k].min(),x[:,k].max()
    a,b=y[:,k].min(),y[:,k].max()
    return np.array([[u,a],[v,a],[v,b],[u,b],[u,a]])@np.array([ejes[k],normales[k]])

def obtener_formas(todas,idx):
    # El retranqueo submétrico evita cruces al redondear a la cuadrícula del juego.
    # Se valida contención exacta contra el contorno municipal original.
    f=todas[idx]
    p=s.buffer(f,-.18,join_style='mitre')
    p=s.set_precision(s.simplify(p,.055),.1)
    area=s.area(p)
    ok=(s.get_type_id(p)==3)&~s.is_empty(p)&s.is_valid(p)&(s.get_num_interior_rings(p)==0)
    ok&=(s.get_num_coordinates(p)>=5)&(s.get_num_coordinates(p)<=33)
    ok&=(area>=25)&(area>=.82*s.area(f))&s.contains_properly(f,p)
    idx=idx[ok]
    p=s.orient_polygons(p[ok],exterior_cw=True)
    # Escala flotante antes de orientar para no redondear por segunda vez.
    limites=np.array([caja(s.get_coordinates(q)[:-1]) for q in p])
    largos=np.linalg.norm(limites[:,1:3,:]-limites[:,:2,:],axis=2)
    ok=(largos.min(axis=1)>=3.8)&(largos.max(axis=1)<=52)&(s.area(p)>=np.prod(largos,axis=1)*.60)
    return idx[ok],p[ok],limites[ok]

def seleccionar(archivo,datos,catastro,salida):
    meta={}
    oficiales=rasante(catastro)
    cat,ids,pisos,fuente=leer_catastro(catastro)
    meta['origen']=fuente['capa']
    meta['sha256_310']=fuente['sha256']
    meta['sha256_ids_rasante']=hashlib.sha256(np.sort(oficiales).astype('<i8').tobytes()).hexdigest()
    meta['vigentes_con_pisos']=fuente['cantidad']
    meta['convencionales_en_rasante']=len(oficiales)
    distrito=s.get_parts(s.from_geojson((salida/'distrito.geojson').read_bytes()))[0]
    distrito=s.transform(distrito,lambda xy:(xy-[-74.8,11])*[109288,-110615])
    s.prepare(distrito)
    u=(s.get_type_id(cat)==3)&(s.get_num_interior_rings(cat)==0)&np.isin(ids,oficiales)
    u&=(s.area(cat)>=30)&(s.area(cat)<=1200)&(pisos<=16)&s.contains_properly(distrito,cat)
    idx=np.flatnonzero(u)
    meta['candidatas_tipo_area_distrito']=len(idx)
    edificios,ejes,anchos,clases,obstaculos=activos(datos,archivo,meta)
    idx=idx[sin_contactos(cat[idx],edificios,.0)]
    meta['sin_tocar_edificios_del_juego']=len(idx)
    idx=idx[sin_contactos(cat[idx],edificios,.70)]
    meta['sin_edificio_a_70_cm']=len(idx)
    idx=idx[sin_vias(cat[idx],ejes,anchos,1.25)]
    meta['sin_interferencia_vial']=len(idx)
    idx=idx[sin_contactos(cat[idx],obstaculos,1.0)]
    meta['sin_conflictos_con_zonas_y_otros_usos']=len(idx)
    idx,p,rect=obtener_formas(cat,idx)
    meta['bien_delimitadas']=len(idx)
    # No ocupar otros contornos del catastro. La propia huella debe ser el único contacto.
    i,j=s.STRtree(cat).query(p,predicate='intersects')
    ok=np.bincount(i,minlength=len(idx))==1
    idx,p,rect=idx[ok],p[ok],rect[ok]
    meta['sin_otras_construcciones_catastro']=len(idx)
    print(meta,flush=True)
    return meta,cat,ids,pisos,idx,p,rect,edificios,ejes,anchos,clases,obstaculos

def elegir_frentes(p,edificios,ejes,anchos,clases):
    # Proyectar desde cada fachada hacia las calles cercanas. Las paredes cortas
    # o paralelas a la línea de visión no son una orientación de acceso fiable.
    puntos=s.get_coordinates(p)
    cuenta=s.get_num_coordinates(p)
    fin=np.cumsum(cuenta)-1
    tomados=np.ones(len(puntos),bool)
    tomados[fin]=False
    k=np.flatnonzero(tomados)
    origen=np.repeat(np.arange(len(p)),cuenta-1)
    lado=k-(fin-cuenta+1)[origen]
    inicio,final=puntos[k],puntos[k+1]
    normal=final-inicio
    normal=normal[:,::-1]*[-1,1]
    largos=np.linalg.norm(normal,axis=1)
    normal/=largos[:,None]
    centro=(inicio+final)*.5
    i,j=s.STRtree(ejes).query(s.points(centro),predicate='dwithin',distance=55.)
    segmentos=s.get_coordinates(ejes).reshape(-1,2,2)
    u=segmentos[j,0]
    v=segmentos[j,1]-u
    coef=np.clip(np.sum((centro[i]-u)*v,axis=1)/np.sum(v*v,axis=1),0,1)
    destino=u+coef[:,None]*v
    dx=destino-centro[i]
    dist=np.linalg.norm(dx,axis=1)
    frente=np.sum(normal[i]*dx,axis=1)/dist
    valido=(largos[i]>=2.7)&(frente>=.55)&(clases[j]<=4)
    coste=dist-anchos[j]+(1-frente)*12-np.minimum(largos[i],14)*.2+(clases[j]==1)*3+(clases[j]==0)*6
    t=np.flatnonzero(valido)
    lineas=s.linestrings(np.stack((centro[i[t]]+.1*normal[i[t]],destino[t]),axis=1))
    vistas=sin_contactos(lineas,edificios,.05)&sin_contactos(lineas,p,.05)
    t=t[vistas]
    orden=t[np.argsort(coste[t],kind='stable')]
    elegidos,primero=np.unique(origen[i[orden]],return_index=True)
    return elegidos,lado[i[orden[primero]]]

def empaquetar(idx,p,rect,ids,pisos,lados):
    celdas=defaultdict(list)
    for q,forma,r,lado in zip(idx,p,rect,lados):
        a,b=r[1]-r[0],r[2]-r[1]
        if np.linalg.norm(a)>np.linalg.norm(b):a,b=b,a
        angulo=round(-math.atan2(a[1],a[0])*256/math.pi)%256
        x,z=map(int,np.rint((r[0]+r[2])*5))
        ancho=round(np.linalg.norm(a)*10)
        fondo=round(np.linalg.norm(b)*10)
        xy=np.rint(s.get_coordinates(forma)[:-1]*10).astype(int).flatten().tolist()
        celdas[(x//2560)*1000+z//2560].append([int(ids[q]),int(pisos[q]),x,z,ancho,fondo,angulo,int(lado),xy])
    return gzip.compress(json.dumps(celdas,separators=(',',':'),sort_keys=True).encode(),9,mtime=0)

def validar(b,cat,ids,pisos,idx,edificios,ejes,anchos,obstaculos):
    mapa=json.loads(gzip.decompress(b))
    originales={int(ids[q]):q for q in idx}
    salida=[]
    orden=[]
    comprobados=set()
    for k,filas in mapa.items():
        for oid,n,x,z,w,d,a,frente,xy in filas:
            assert oid in originales and oid not in comprobados and n==pisos[originales[oid]]
            comprobados.add(oid)
            assert x//2560*1000+z//2560==int(k) and w<=d and w>0 and 0<=a<256
            assert len(xy)%2==0 and 0<=frente<len(xy)//2
            v=np.array(xy).reshape(-1,2)
            assert (v[:,0]*np.roll(v[:,1],-1)-v[:,1]*np.roll(v[:,0],-1)).sum()<0
            dx,dz=v[:,0]-x,v[:,1]-z
            c,sn=math.cos(a*math.pi/256),math.sin(a*math.pi/256)
            # Cuantizar el ángulo a 1/256 de vuelta de 180° puede desplazar
            # un extremo 16 cm en una fachada de 52 metros.
            assert np.max(np.abs(dx*c-dz*sn))<=w*.5+3
            assert np.max(np.abs(dx*sn+dz*c))<=d*.5+3
            salida.append(s.Polygon(v*.1))
            orden.append(originales[oid])
    assert len(orden)==len(idx)
    formas=np.array(salida)
    assert s.is_valid(formas).all() and s.contains_properly(cat[orden],formas).all()
    i,j=s.STRtree(formas).query(formas,predicate='intersects')
    assert np.all(i==j)
    assert sin_contactos(formas,edificios,.70).all()
    assert sin_contactos(formas,obstaculos,1.).all()
    assert sin_vias(formas,ejes,anchos,1.25).all()
    return len(mapa)

def compilar(archivo,datos,catastro,salida):
    meta,cat,ids,pisos,idx,p,rect,edificios,ejes,anchos,clases,obstaculos=seleccionar(archivo,datos,catastro,salida)
    elegidos,lados=elegir_frentes(p,edificios,ejes,anchos,clases)
    idx,p,rect=idx[elegidos],p[elegidos],rect[elegidos]
    b=empaquetar(idx,p,rect,ids,pisos,lados)
    meta['celdas']=validar(b,cat,ids,pisos,idx,edificios,ejes,anchos,obstaculos)
    meta['con_frente_orientable_y_validado']=len(idx)
    meta['pisos']=dict(sorted(Counter(map(int,pisos[idx])).items()))
    meta['intervalo_areas_m2']=np.percentile(s.area(p),[0,50,100]).round(2).tolist()
    meta['bytes_gzip']=len(b)
    meta['sha256_json']=hashlib.sha256(gzip.decompress(b)).hexdigest()
    meta['licencia']='Gerencia de Gestión Catastral de Barranquilla · CC BY-SA 4.0. Comparación espacial con cartografía de © colaboradores de OpenStreetMap, ODbL.'
    meta['alcance']='Volúmenes auxiliares que no tocan huellas preexistentes. Se usa el número de pisos de Catastro y se infiere la orientación del frente según la red vial. No hay comprobación individual de altura ni fachada.'
    (salida/'complemento.bin').write_bytes(b)
    (salida/'diagnostico_complemento.json').write_text(json.dumps(meta,ensure_ascii=False,indent=2)+'\n')
    print(json.dumps(meta,ensure_ascii=False,indent=2))
if __name__=='__main__':
    compilar(*(pathlib.Path(a) for a in sys.argv[1:]))
