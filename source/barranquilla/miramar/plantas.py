"""Rehacer la capa del motor desde los contornos revisados. Requiere Shapely 2 y NumPy."""
from pathlib import Path
from math import atan2
import csv, json, gzip
import shapely as s
import numpy as np

src=Path(__file__).resolve().parent
salida=src.parents[2]/'dist/barranquilla/datos/miramar.bin'
leer=lambda n:json.loads((src/n).read_text())
fuentes=leer('conjuntos.json')
ejes={r['catastro']:r['huella'] for r in leer('ejes.json')}
torres=[]
def vector(p):
    return np.array(p).reshape(-1,2)
def envolver(p):
    pol=s.Polygon(p)
    # GEOS puede activar la marca de operación inválida al probar orientaciones
    # colineales. Exigir un resultado finito, válido y que cubra toda la planta.
    with np.errstate(invalid='ignore'):
        caja=s.minimum_rotated_rectangle(pol)
    r=np.array(caja.exterior.coords)
    assert r.shape==(5,2) and np.isfinite(r).all() and caja.is_valid
    assert caja.buffer(.00001).covers(pol)
    u,v=r[1]-r[0]
    return [round(n,5) for n in [np.linalg.norm(r[1]-r[0]),np.linalg.norm(r[2]-r[1]),atan2(-v,u)]]
def anadir(f,p,perfil,ala=0,osm=None):
    g=s.Polygon(p,[vector(q)for q in f.get('huecos',[])])
    assert s.is_valid(g) and not s.is_ccw(g.exterior)
    huecos=[np.array(s.orient_polygons(s.Polygon(v)).exterior.coords[:-1]).ravel().tolist()for v in g.interiors]
    frente=int(np.argmax(np.linalg.norm(np.roll(p,-1,axis=0)-p,axis=1)))
    w,d,a=envolver(p)
    assert min(w,d)>0 and np.isfinite([w,d,a]).all()
    torres.append(dict(catastro=f['catastro'],pieza=ala,pisos=f['pisos'],x=round(g.centroid.x,3),
        z=round(g.centroid.y,3),a=a,w=w,d=d,huella=p.ravel().tolist(),huecos=huecos,frente=frente,
        perfil=perfil,reemplaza=osm or f['osm']))
for b in fuentes['barcelona']:
    a=vector(ejes[b['catastro']])
    assert len(a)==22 and s.Polygon(a).symmetric_difference(s.Polygon(vector(b['huella']))).area<6
    anadir(b,a,'barcelona')
for t in fuentes['tarragona']:
    for i,q in enumerate(t['huellas']):
        a=np.array(s.Polygon(vector(q)).simplify(.075).exterior.coords[:-1])
        j=np.argmax(np.linalg.norm(np.roll(a,-1,axis=0)-a,axis=1))
        assert len(a)==20
        anadir(t,np.roll(a,-j,axis=0),'tarragona',i+1,[t['osm'][i]])
for g in leer('grupos.json'):
    anadir(g,vector(g['huella']),'montreal' if g['catastro'] in [40995,41087] else 'secuencia')
poligonos=[s.Polygon(vector(b['huella']))for b in torres]
for i,g in enumerate(poligonos):
    for j in range(i):
        a=g.intersection(poligonos[j]).area
        assert a<.1,(i,j,a)
inactivos={i for b in torres for i in b['reemplaza']}
pisos={int(r['osm']):int(r['pisos']) for r in csv.DictReader((src/'pisos_miramar.csv').open()) if int(r['osm']) not in inactivos}
capas=dict(torres=torres,pisos=pisos)
salida.write_bytes(gzip.compress(json.dumps(capas,separators=(',',':'),allow_nan=False).encode(),mtime=0))
print('Piezas',len(torres),'reemplazos',len(inactivos),'pisos de OSM revisados',len(pisos))
