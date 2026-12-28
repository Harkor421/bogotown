"""Puntos de partida para revisión manual por barrio y vía. No consulta a Mapillary.
python3 revisar_barrios.py barrios.geojson /ruta/al/juego/dist/barranquilla/datos
Admite la capa POT https://www.datos.gov.co/resource/qui6-qeux.geojson y Shapely 2.
"""
from pathlib import Path
import json,sys,csv,gzip,math
from collections import defaultdict
import shapely as s
D=Path(__file__).resolve().parent
if len(sys.argv)!=3:raise SystemExit('Uso: python3 revisar_barrios.py barrios.geojson /ruta/a/datos')
p=Path(sys.argv[2])
franjas=json.loads(Path(sys.argv[1]).read_text())['features']
barrios=[f['properties']for f in franjas if f['properties'].get('nombre')]
pol=[s.from_geojson(json.dumps(f['geometry']))for f in franjas if f['properties'].get('nombre')]
pol=[s.transform(s.make_valid(g),lambda xy:(xy-[-74.8,11])*[109288,-110615])for g in pol]
index=s.STRtree(pol)
leer=lambda nombre:json.loads(gzip.decompress((p/(nombre+'.bin')).read_bytes()))
vias=defaultdict(list)
for i in range(leer('base')['n']):
    for clase,ancho,n,flags,v in leer('vias'+str(i)):
        if not n.strip() or not 2<=clase<=4 or n=='Transmetro':continue
        for a in range(2,len(v),2):
            x,z=(v[a-2]+v[a])/20,(v[a-1]+v[a+1])/20
            if not(-9650<=x<=7800 and -8620<=z<=14000):continue
            candidatos=index.query(s.Point(x,z),predicate='within')
            if len(candidatos)==1:vias[(int(candidatos[0]),n)].append((x,z))
def guardar(nombre,filas):
    with (D/nombre).open('w',newline='',encoding='utf-8-sig')as out:
        w=csv.DictWriter(out,fieldnames=list(filas[0]))
        w.writeheader();w.writerows(filas)
def ficha(i,n,punto):
    x,z=punto;lat,lon=11-z/110615,x/109288-74.8
    return dict(barrio=barrios[i]["nombre"],localidad=barrios[i].get("localidad")or '',via=n,
        lat=round(lat,7),lon=round(lon,7),x=round(x,2),z=round(z,2),
        visor=f'https://www.mapillary.com/app/?lat={lat:.7f}&lng={lon:.7f}&z=17',
        estado='Ubicación de búsqueda, sin confirmar fotografía',
        ambito='Mapa del juego' if -9650<=x<=7800 and -8620<=z<=14000 else 'Fuera del mapa del juego',
        fuente='POT de Barranquilla (qui6-qeux) · © colaboradores de OpenStreetMap (ODbL)')
todas=[]
indice=[]
b=defaultdict(list)
for (i,n),pts in sorted(vias.items()):
    centro=(sum(p[0]for p in pts)/len(pts),sum(p[1]for p in pts)/len(pts))
    punto=min(pts,key=lambda t:math.dist(t,centro))
    b[i].append((punto,n))
    todas.append(ficha(i,n,punto))
for i,g in enumerate(pol):
    p=g.representative_point();centro=(p.x,p.y)
    if b[i]:punto,n=min(b[i],key=lambda t: math.dist(t[0],centro))
    else:punto,n=centro,''
    indice.append(dict(**ficha(i,n,punto),vias_con_nombre=len(b[i])))
orden=lambda q:(q['localidad'],q['barrio'],q['via'])
guardar('consulta_por_barrio.csv',sorted(indice,key=orden))
guardar('consulta_por_via.csv',sorted(todas,key=orden))
print(len(vias),'pares barrio/vía.',len(indice),'barrios con nombre,',sum(not c['via'] for c in indice),'sin vía con nombre')
print('Anclas exteriores:',[c['barrio']for c in indice if not(-9650<=c['x']<=7800 and -8620<=c['z']<=14000)])
for nombre in ['mapillary_osm','guia_municipal']:
    for e in json.loads((D/(nombre+'.json')).read_text()):
        k=index.query(s.Point(e['x'],e['z']),predicate='intersects')
        print(e.get("nombre",e.get('id')),', '.join(barrios[i]['nombre']for i in k)or'Fuera o en límite')
