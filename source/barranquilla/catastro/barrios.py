"""Transforma los polígonos del POT de la Alcaldía al sistema local. CC BY-SA 4.0.
Usa el archivo barrios.geojson descargado por informe_barrios.py. Requiere Shapely 2.
"""
import gzip
import json
import sys
from pathlib import Path
from shapely.geometry import shape

def proyectar(x,y):
    return [round((x+74.8)*1092880),round((11-y)*1106150)]

def procesar(ruta):
    datos=json.loads(Path(ruta).read_bytes())
    sectores=[]
    for f in datos['features']:
        n=f['properties'].get('nombre')
        if not n: continue
        zona=shape(f['geometry'])
        sitio=zona.representative_point()
        for pol in zona.geoms:
            anillos=[]
            for linea in [pol.exterior,*pol.interiors]:
                p=[]
                for x,y,*_ in list(linea.coords)[:-1]:
                    q=proyectar(x,y)
                    if p[-2:]!=q:p.extend(q)
                anillos.append(p)
            sectores.append([n.title(),*proyectar(sitio.x,sitio.y),anillos])
    return sectores

if __name__=='__main__':
    zonas=procesar(sys.argv[1])
    destino=Path(__file__).resolve().parents[3]/'dist/barranquilla/datos/barrios.bin'
    destino.write_bytes(gzip.compress(json.dumps(zonas,separators=(',',':')).encode(),mtime=0))
    print(len(zonas),'polígonos con nombre',destino.stat().st_size,'bytes')
