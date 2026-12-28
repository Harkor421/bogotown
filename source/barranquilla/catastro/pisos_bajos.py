"""Estimación por superficie dominante en zonas residenciales de baja altura."""
import gzip,hashlib,json,pathlib,sys
from collections import Counter
import shapely as s
import numpy as np
from vincular_pisos import leer_catastro,leer_osm

def entorno(archivo,geos,ids):
    afirmadas=set()
    posibles=set()
    residenciales=[]
    excluir=[]
    calles=[]
    for linea in archivo.open('rb'):
        clave,t,p=json.loads(linea)
        if not isinstance(clave,int) or clave<=0: continue
        if t.get('building') and not any(t.get(k) for k in ('shop','amenity','office','craft','leisure','tourism','sport','man_made')):
            if t['building'] in {'house','residential','terrace','detached','semidetached_house','bungalow'}:
                afirmadas.add(clave)
            if t['building']=='yes' and not t.get('name'):
                posibles.add(clave)
        if t.get('highway')=='residential' and len(p)>=4:
            calles.append(s.LineString(np.array(p).reshape(-1,2)*.1))
        categoria=t.get('landuse')
        if categoria and len(p)>=8 and p[:2]==p[-2:]:
            pol=s.Polygon(np.array(p).reshape(-1,2)*.1)
            if pol.is_valid:
                if categoria=='residential': residenciales.append(pol)
                elif categoria in {'retail','commercial','industrial','construction','garages','military','religious','cemetery','quarry','port','brownfield'}:
                    excluir.append(pol)
    v=s.point_on_surface(geos)
    def dentro(pol):
        b=np.zeros(len(v),bool)
        b[s.STRtree(pol).query(v,predicate='within')[0]]=True
        return b
    fincas=dentro(residenciales)
    junto_calle=np.zeros(len(v),bool)
    junto_calle[s.STRtree(calles).query(v,predicate='dwithin',distance=30)[0]]=True
    prohibidas=dentro(excluir)
    declaradas=np.isin(ids,list(afirmadas))
    inferidas=(np.isin(ids,list(posibles))&(fincas|junto_calle))
    area=s.area(geos)
    b=s.bounds(geos)
    medida=np.maximum(b[:,2]-b[:,0],b[:,3]-b[:,1])
    validas=(~prohibidas)&(area>=24)&(medida<=40)&((declaradas&(area<=450))|(inferidas&(area<=340)))
    return validas, declaradas, fincas

def estimar(osm,cat,pisos):
    # Se une la intersección de partes del mismo número de pisos para no
    # contar dos veces áreas superpuestas. Se apartan los usos en conflicto.
    arbol=s.STRtree(cat)
    areas=s.area(osm)
    mejor=np.zeros(len(osm))
    competidor=np.zeros(len(osm))
    numero=np.zeros(len(osm),int)
    partes=np.zeros(len(osm),int)
    for inicio in range(0,len(osm),5000):
        i,j=arbol.query(osm[inicio:inicio+5000])
        i+=inicio
        g=s.intersection(osm[i],cat[j])
        a=s.area(g)/areas[i]
        # Cota superior del apoyo y de los rivales.
        idx=i*100+pisos[j]
        k,inv=np.unique(idx,return_inverse=True)
        support=np.bincount(inv,weights=a)
        rivales=np.bincount(i,weights=a,minlength=len(osm))[k//100]-support
        val=(support>=.6)&(rivales<=.1)&(k%100<=4)
        if not np.any(val):continue
        v=k[val]//100
        fuerte=support[val]
        seleccionar=val[inv]&(a>0)
        elementos=g[seleccionar]
        pos=i[seleccionar]
        orden=np.argsort(pos)
        primeros,inicios,cuentas=np.unique(pos[orden],return_index=True,return_counts=True)
        if not np.array_equal(primeros,v):raise ValueError('Clave duplicada de planta')
        for h in np.flatnonzero(cuentas>1):
            fuerte[h]=s.area(s.union_all(elementos[orden[inicios[h]:inicios[h]+cuentas[h]]]))/areas[v[h]]
        mejor[v]=fuerte
        competidor[v]=rivales[val]
        numero[v]=k[val]%100
        partes[v]=cuentas
    return mejor,competidor,numero,partes

def aplicar(archivo,carpeta,analisis,salida):
    osm,ids,niveles,propio,sello=leer_osm(archivo)
    directo=json.loads((salida/'pisos.json').read_text())
    diagnostico=json.loads((salida/'diagnostico_pisos.json').read_text())
    if sello!=diagnostico['cruce_310']['sha256_osm']:raise ValueError('Recorte OSM incompatible')
    validas,declaradas,fincas=entorno(archivo,osm,ids)
    print('Viviendas o edificios compatibles',int(validas.sum()),flush=True)
    descartadas=set(json.loads((analisis/'pisos.json').read_text()))|set(directo)
    validas&=~np.isin(ids,list(map(int,descartadas)))
    cat,obj,pisos,ficha=leer_catastro(carpeta)
    if diagnostico['cruce_310']['catastro']['sha256']!=ficha['sha256']:raise ValueError('Capa 310 incompatible')
    v=np.flatnonzero(validas)
    a,b,n,partes=estimar(osm[v],cat,pisos)
    sugerencias=json.loads((analisis/'sugerencias.json').read_text())
    plantas=json.loads((analisis/'por_planta.json').read_text())
    aprox=(a>=.60)&(n>=1)&(n<=4)&(b<=.1)
    rechazo=0
    for h in np.flatnonzero(aprox):
        k=str(ids[v[h]])
        if sugerencias.get(k,n[h])!=n[h] or any(int(p)>n[h] and q>=.20 for p,q in plantas.get(k,{}).items()):
            aprox[h]=False
            rechazo+=1
    con_nivel=aprox&(niveles[v]>0)
    usar=aprox&~propio[v]
    finales={int(ids[v[h]]):int(n[h]) for h in np.flatnonzero(usar)}
    if len(finales)!=sum(usar) or any(str(k) in directo for k in finales):
        raise ValueError('Identificadores duplicados')
    plano=json.dumps(finales,separators=(',',':'),sort_keys=True).encode()
    datos=gzip.compress(plano,9,mtime=0)
    (salida/'pisos_bajos.json').write_bytes(plano)
    (salida/'pisos_bajos.bin').write_bytes(datos)
    resumen=dict(candidatas_sin_cruce_principal=len(v),excluidas_conflictos_con_plantas=rechazo,
                 solo_para_comparacion_con_niveles_osm=int(con_nivel.sum()),
                 igual=int((con_nivel&(n==niveles[v])).sum()),
                 diferencia_maxima_un_piso=int((con_nivel&(np.abs(n-niveles[v])<=1)).sum()),
                 estimaciones=len(finales),usos_residenciales_explicitos=int(declaradas[v[usar]].sum()),
                 usos_residenciales_inferidos=int((~declaradas[v[usar]]).sum()),
                 usos_en_zona_residencial_o_explicitos=int((declaradas[v[usar]]|fincas[v[usar]]).sum()),
                 varias_construcciones=int((partes[usar]>1).sum()),
                 distribucion=dict(sorted(Counter(finales.values()).items())),
                 percentiles_area_cubierta_0_25_50_75_100=np.percentile(a[usar],[0,25,50,75,100]).round(4).tolist(),
                 percentiles_rivales_0_25_50_75_100=np.percentile(b[usar],[0,25,50,75,100]).round(4).tolist(),
                 sha256_osm=sello,sha256_json=hashlib.sha256(plano).hexdigest(),bytes_gzip=len(datos))
    (salida/'diagnostico_pisos_bajos.json').write_text(json.dumps(resumen,ensure_ascii=False,indent=2)+'\n')
    print(json.dumps(resumen,ensure_ascii=False,indent=2))
if __name__=='__main__':
    aplicar(*(pathlib.Path(x) for x in sys.argv[1:]))
