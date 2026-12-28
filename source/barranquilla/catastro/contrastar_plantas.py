"""Verifica plantas altas a partir de unidades de construcción, capa 305."""
from vincular_pisos import leer_osm
import numpy as np
import shapely as s
import csv,gzip,sys,json,pathlib,hashlib
from collections import Counter

def leer_unidades(carpeta):
    meta=json.loads((carpeta/'fuente.json').read_text())
    sello=hashlib.sha256()
    leidas=0
    geometria=[]
    niveles=[]
    for pagina in sorted(carpeta.glob('*.geojson')):
        b=pagina.read_bytes()
        sello.update(b)
        fs=json.loads(b)['features']
        leidas+=len(fs)
        if any(not e['geometry'] for e in fs):
            fs=[e for e in fs if e['geometry']]
            b=json.dumps(dict(type='FeatureCollection',features=fs))
        g=s.get_parts(s.from_geojson(b))
        if len(g)!=len(fs): raise ValueError('Desalineación de contornos')
        geometria.append(s.transform(g,lambda xy:(xy-[-74.8,11])*[109288,-110615]))
        niveles.extend([e['properties']['planta_ubicacion'] for e in fs])
    if leidas!=meta['cantidad'] or sello.hexdigest()!=meta.get('sha256'):
        raise ValueError('Instantánea incompleta o alterada')
    g=np.concatenate(geometria)
    p=np.array(niveles)
    meta['sin_geometria']=leidas-len(g)
    meta['distribucion_por_planta']=dict(sorted(Counter(niveles).items()))
    # Ignorar códigos 96–99, otras plantas atípicas y fragmentos minúsculos.
    ok=s.is_valid(g)&(s.area(g)>=8)&(p>=2)&(p<=55)
    return g[ok],p[ok],meta

def agrupar(osm,unidades,pisos):
    ao,au=s.area(osm),s.area(unidades)
    i,j=s.STRtree(unidades).query(osm)
    partes=np.empty(len(i),object)
    for k in range(0,len(i),20000):
        tramo=slice(k,k+20000)
        partes[tramo]=s.intersection(osm[i[tramo]],unidades[j[tramo]])
    areas=s.area(partes)
    fraccion=areas/au[j]
    # Una unidad solo se usa si pertenece casi por completo a un único edificio.
    aceptar=(fraccion>=.80)&(np.bincount(j[fraccion>=.20],minlength=len(unidades))[j]==1)
    key=i[aceptar]*100+pisos[j[aceptar]]
    orden=np.argsort(key)
    claves,inicio,cuenta=np.unique(key[orden],return_index=True,return_counts=True)
    trozos=partes[aceptar][orden]
    ocupada=areas[aceptar][orden][inicio]
    for t in np.flatnonzero(cuenta>1):
        ocupada[t]=s.union_all(trozos[inicio[t]:inicio[t]+cuenta[t]]).area
    cobertura=ocupada/ao[claves//100]
    plano={}
    for cod,c in zip(claves,cobertura):
        plano.setdefault(int(cod//100),{})[int(cod%100)]=float(c)
    return plano

def asignar(plano):
    resultados={}
    for i,plantas in plano.items():
        # El último piso debe tener una coincidencia suficiente y los niveles
        # inferiores deben ser continuos, sin grandes saltos ni anexos dudosos.
        mayor=max(plantas)
        if len(plantas)!=mayor-1:continue
        if mayor<=4 and min(plantas.values())<.7: continue
        if mayor>=5 and (min(plantas.values())<.42 or np.median(list(plantas.values()))<.6): continue
        resultados[i]=mayor
    return resultados

def comparar(osm,carpeta,salida):
    g,ids,niveles,propio,sello=leer_osm(osm)
    u,p,fuente=leer_unidades(carpeta)
    print('Unidades válidas',len(u),flush=True)
    plano=agrupar(g,u,p)
    sugerencias=asignar(plano)
    via={int(ids[i]):int(n) for i,n in sugerencias.items()}
    comparables=[(int(niveles[i]),n) for i,n in sugerencias.items() if niveles[i]>0]
    print('Total contraste OSM',len(comparables),'exactas',sum(x==y for x,y in comparables),'un piso',sum(abs(x-y)<=1 for x,y in comparables))
    print('Torres OSM',[(x,y) for x,y in comparables if max(x,y)>5][:80])
    cat=json.loads((salida/'pisos.json').read_text())
    choques=[(cat[str(ids[i])],n) for i,n in sugerencias.items() if str(ids[i]) in cat and cat[str(ids[i])]!=n]
    altas={int(ids[i]):int(n) for i,n in sugerencias.items() if not propio[i] and str(ids[i]) not in cat}
    print('Candidatas',len(sugerencias),'adicionales',len(altas),'distribución',Counter(altas.values()),'conflictos',len(choques),'coincidencias',sum(str(k) in cat for k in via)-len(choques))
    print('Reparto conflictos',Counter(choques).most_common(30))
    (salida/'altas.json').write_text(json.dumps(altas))
    (salida/'por_planta.json').write_text(json.dumps({int(ids[i]):v for i,v in plano.items()}))
    (salida/'sugerencias.json').write_text(json.dumps(via))
    (salida/'fuente_unidades.json').write_text(json.dumps(fuente,indent=2))
if __name__=='__main__':
    comparar(*(pathlib.Path(x) for x in sys.argv[1:]))
