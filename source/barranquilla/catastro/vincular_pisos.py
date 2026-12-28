"""Cruza huellas de OSM y Catastro sin ajustar, trasladar ni unir polígonos.
Python 3.10+, shapely >= 2.1, numpy >= 2.
"""
from collections import Counter
import gzip, hashlib, json, pathlib, sys
import numpy as np
import shapely as s

def leer_osm(archivo):
    ids=[]
    contornos=[]
    n=[]
    niveles=[]
    material=[]
    sello=hashlib.sha256()
    with archivo.open('rb') as f:
        for linea in f:
            sello.update(linea)
            clave,t,p=json.loads(linea)
            if not isinstance(clave,int) or clave<=0 or not t.get('building') or t['building'] in {'no','roof','ruins'}:continue
            if len(p)<8 or len(p)>1500 or p[:2]!=p[-2:] or len(p)%2: continue
            if not (-98500<=p[0]<=80500 and -88000<=p[1]<=142000):continue
            ids.append(clave)
            contornos.extend(p)
            n.append(len(p)//2)
            k=t.get('building:levels','')
            niveles.append(int(k) if k.isdigit() else -1)
            material.append(bool(t.get('height') or k))
    coords=np.array(contornos,dtype=float).reshape(-1,2)*.1
    g=s.polygons(s.linearrings(coords,indices=np.repeat(np.arange(len(ids)),n)))
    del contornos,coords,n
    ok=s.is_valid(g)&(s.area(g)>=15)
    return g[ok],np.array(ids)[ok],np.array(niveles)[ok],np.array(material)[ok],sello.hexdigest()

def leer_catastro(carpeta):
    ficha=json.loads((carpeta/'fuente.json').read_text())
    sello=hashlib.sha256()
    leidas=0
    geos=[]
    ids=[]
    pisos=[]
    alturas=[]
    for a in sorted(carpeta.glob('*.geojson')):
        b=a.read_bytes()
        sello.update(b)
        fs=json.loads(b)['features']
        leidas+=len(fs)
        if any(e['geometry'] is None for e in fs):
            fs=[e for e in fs if e['geometry']]
            b=json.dumps(dict(type='FeatureCollection',features=fs))
        g=s.get_parts(s.from_geojson(b))
        if len(g)!=len(fs): raise ValueError('Desalineación geométrica')
        geos.append(s.transform(g,lambda xy:(xy-[-74.8,11])*[109288,-110615]))
        for e in fs:
            t=e['properties']
            ids.append(t['objectid'])
            pisos.append(t['total_pisos'])
            alturas.append(t.get('altura_total_construccion') or 0)
    if sello.hexdigest()!=ficha.get('sha256') or leidas!=ficha['cantidad'] or len(set(ids))!=len(ids):
        raise ValueError('Instantánea incompleta o alterada')
    ficha['sin_geometria']=leidas-len(ids)
    geo=np.concatenate(geos)
    p=np.array(pisos)
    h=np.array(alturas)
    ficha['ejemplos_altura_inverosimil_3_en_varios_pisos']=int(((p>=2)&(h==3)).sum())
    ficha['distribucion_de_pisos']=dict(sorted(Counter(pisos).items()))
    ok=s.is_valid(geo)&(s.area(geo)>=15)&(p>=1)&(p<=55)
    return geo[ok],np.array(ids)[ok],p[ok],ficha

def coincidencias(osm,cat):
    # Evita 1:varios. Se considera rival cualquier otro solape sobre
    # al menos el 20 % de una de las dos huellas seleccionadas.
    ao,ac=s.area(osm),s.area(cat)
    i,j=s.STRtree(cat).query(osm)
    areas=np.empty(len(i))
    for k in range(0,len(i),20000):
        tramo=slice(k,k+20000)
        areas[tramo]=s.area(s.intersection(osm[i[tramo]],cat[j[tramo]]))
    a=areas/ao[i]
    b=areas/ac[j]
    iou=areas/(ao[i]+ac[j]-areas)
    aceptadas=((a>=.78)&(b>=.78)&(iou>=.70)&
        (np.bincount(i[a>=.20],minlength=len(osm))[i]==1)&
        (np.bincount(j[b>=.20],minlength=len(cat))[j]==1))
    return i[aceptadas],j[aceptadas],iou[aceptadas]

def vincular(ruta_osm,carpeta,salida):
    osm,ids,niveles,propio,sello=leer_osm(ruta_osm)
    print('Huellas OSM válidas',len(osm),flush=True)
    cat,objetos,pisos,ficha=leer_catastro(carpeta)
    print('Huellas catastrales válidas',len(cat),flush=True)
    i,j,iou=coincidencias(osm,cat)
    contraste=(niveles[i]>0)
    norte=(s.get_y(s.centroid(osm[i]))<1300)&(s.get_x(s.centroid(osm[i]))<450)
    contraste_torres=contraste & norte & ((pisos[j]>=6)|(niveles[i]>=6))
    # Sector amplio al norte del centro del mapa. Se mide por separado
    # porque hay torres o urbanizaciones con plantas superpuestas.
    calidad={}
    for nombre,mascara in [('torres_norte',contraste_torres),('norte',norte&contraste),('resto',(~norte)&contraste)]:
        calidad[nombre]=dict(total=int(mascara.sum()),igual=int((mascara&(niveles[i]==pisos[j])).sum()),
                              diferencia_de_un_piso_o_menos=int((mascara&(np.abs(niveles[i]-pisos[j])<=1)).sum()))
    
    # Una altura o cantidad de pisos explícita de OSM prevalece.
    usar=~propio[i]
    m={int(ids[u]):int(pisos[v]) for u,v in zip(i[usar],j[usar])}
    if len(m)!=int(usar.sum()) or len(set(objetos[j]))!=len(j):
        raise ValueError('Colisión de claves')
    informe=dict(catastro=ficha,sha256_osm=sello,osm_validas=len(osm),catastro_validas=len(cat),
                 contraste_por_zona=calidad,
                 zona_norte_mapa='x < 450 y z < 1300 m, sin carácter administrativo',
                 torres_norte_6_o_mas_adicionales=int((norte & usar & (pisos[j]>=6)).sum()),
                 torres_norte_10_o_mas_adicionales=int((norte & usar & (pisos[j]>=10)).sum()),
                 coincidencias=len(i),con_etiqueta_osm=int((~usar).sum()),adicionales=len(m),
                 distribucion_adicionales=dict(sorted(Counter(m.values()).items())),
                 contraste_con_pisos_osm=int(contraste.sum()),
                 contraste_igual=int((contraste&(pisos[j]==niveles[i])).sum()),
                 contraste_un_piso_o_menos=int((contraste&(np.abs(pisos[j]-niveles[i])<=1)).sum()),
                 percentiles_iou_0_25_50_75_100=np.percentile(iou,[0,25,50,75,100]).round(4).tolist())
    salida.mkdir(parents=True,exist_ok=True)
    (salida/'diagnostico.json').write_text(json.dumps(informe,ensure_ascii=False,indent=2)+'\n')
    plano=json.dumps(m,separators=(',',':'),sort_keys=True).encode()
    (salida/'pisos.json').write_bytes(plano)
    (salida/'pisos.bin').write_bytes(gzip.compress(plano,9,mtime=0))
    with gzip.open(salida/'auditoria.csv.gz','wt') as f:
        f.write('via_osm,objeto_catastral,interseccion_sobre_union,pisos_catastro,pisos_osm,aplicar\n')
        for u,v,q in zip(i,j,iou):
            f.write(f'{ids[u]},{objetos[v]},{q:.5f},{pisos[v]},{niveles[u] if niveles[u]>0 else ""},{int(not propio[u])}\n')
    print(json.dumps(informe,ensure_ascii=False,indent=2))
if __name__=='__main__':
    vincular(*(pathlib.Path(a) for a in sys.argv[1:]))
