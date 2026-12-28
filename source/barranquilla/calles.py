"""Muestreo uniforme por tramo dentro del límite municipal. Ver CALLES.md."""
import csv,json,sys,gzip,math
from collections import Counter
from pathlib import Path
import shapely as s
import numpy as np

def obtener(archivo):
    def metros(xy):
        return (xy-[-74.8,11])*[109288,-110615]
    g=s.get_parts(s.from_geojson(archivo.read_bytes()))
    return s.transform(g,metros)

def generar(ndjson,capas,carpeta,fotos):
    carpeta.mkdir(exist_ok=True,parents=True)
    distrito=obtener(capas/'distrito.geojson')[0]
    barrios=obtener(capas/'barrios.geojson')
    nombres=[f['properties'].get('nombre') or '' for f in json.loads((capas/'barrios.geojson').read_bytes())['features']]
    segmentos=[json.loads(l) for l in ndjson.read_text().splitlines()]
    ab=np.array([v[3:] for v in segmentos]).reshape(-1,2,2)*.1
    vias=s.linestrings(ab)
    s.prepare(distrito)
    indice=np.where(s.intersects(distrito,vias))[0]
    tramos,origen=s.get_parts(s.intersection(vias[indice],distrito),return_index=True)
    filas=[]
    limites=set()
    longitud=0.
    for g,j in zip(tramos,origen):
        if g.geom_type!='LineString' or g.length<.1:continue
        k=indice[j]
        i,n,t,*_=segmentos[k]
        limites.add(i)
        lineal=g.length
        longitud+=lineal
        l=vias[k].project(s.Point(g.coords[0]))
        if l+lineal>vias[k].length+.01:l-=lineal
        total=math.ceil(lineal/20)
        for paso in range(total):
            d=l+(paso+.5)*lineal/total
            dm=round(10*d)
            p=vias[k].interpolate(dm/10)
            filas.append((i,dm,n,t,p.x,p.y))
    ubicaciones=s.points(np.array([r[-2:] for r in filas]))
    assert s.covers(s.buffer(distrito,.06),ubicaciones).all()
    idx,b=s.STRtree(barrios).query(ubicaciones,predicate='covered_by')
    areas=np.full(len(filas),-1)
    areas[idx]=b
    areas[np.bincount(idx,minlength=len(filas))>1]=-1
    assert len(set(f[:2] for f in filas))==len(filas)
    material=json.loads(fotos.read_bytes()) if fotos.is_file() else []
    conteos=np.zeros(len(filas),int)
    if material:
        camaras=s.points([[f['x'],f['z']] for f in material])
        puntos,_=s.STRtree(camaras).query(ubicaciones,predicate='dwithin',distance=50.)
        conteos=np.bincount(puntos,minlength=len(filas))
    calles=Counter()
    por_barrio=Counter()
    with (carpeta/'calles.csv').open('w',encoding='utf-8-sig',newline='') as fp:
        w=csv.writer(fp,lineterminator='\n')
        w.writerow(['código del recorrido','vía OSM','sector POT','latitud','longitud','fotos del catálogo a 50 m','consulta del juego'])
        for (i,dm,n,t,x,z),a,c in zip(filas,areas,conteos):
            codigo=f'{i}_{dm}'
            zona=nombres[a] if a>=0 else ''
            calles[n]+=1
            por_barrio[zona]+=1
            w.writerow([codigo,"'"+n if n.startswith(('=','-','+','@')) else n,zona,f'{11-z/110615:.6f}',f'{-74.8+x/109288:.6f}',c,'?idioma=es&calle='+codigo])
    info=dict(segmentos_del_recorte=len(vias),segmentos_en_distrito=len(limites),longitud_km=round(longitud/1000,2),
        puntos=len(filas),con_fotos_a_50m=int((conteos>0).sum()),sin_fotos_a_50m=int((conteos==0).sum()),
        nombres_de_vias=len(calles)-('' in calles),puntos_sin_nombre_vial=calles[''],
        nombres_pot=len(por_barrio)-('' in por_barrio),fotos_en_catalogo=len(material))
    (carpeta/'cobertura_calles.json').write_text(json.dumps(info,ensure_ascii=False,indent=2)+'\n')
    print(info)
if __name__=='__main__':
    generar(*(Path(f) for f in sys.argv[1:]))
