"""Delimita los nodos cuyo soporte triangular toca una piscina sin alterar calzadas.
Python con Shapely 2 y NumPy. Pasar la salida JSON a terrazas.mjs.
"""
import sys,json,gzip
from pathlib import Path
from math import floor,ceil
import numpy as np
import shapely as s
d=Path(__file__).resolve().parents[3]/'dist/barranquilla/datos'
leer=lambda n:json.loads(gzip.decompress((d/(n+'.bin')).read_bytes()))
vias=[]
for i in range(leer('base')['n']):
    for clase,ancho,_,_,p in leer('vias'+str(i)):
        if len(p)>=4 and clase in (1,2,3,4):
            vias.append((s.LineString(np.array(p).reshape(-1,2)/10),ancho*.05))
ejes,radios=zip(*vias)
ejes=np.array(ejes)
radios=np.array(radios)
indice=s.STRtree(ejes)
maximo=radios.max()+.1
def malla(p):
    # Un nodo sostiene seis triángulos. Excluirlo si alguno intercepta la calzada.
    a,b,c,d=p.bounds
    xs,zs=np.mgrid[2*floor(a/2)-8:2*ceil(c/2)+9:2,2*floor(b/2)-8:2*ceil(d/2)+9:2]
    xy=np.stack([xs.ravel(),zs.ravel()],axis=1)
    soportes=s.polygons(xy[:,None,:]+np.array([[-2,0],[-2,2],[0,2],[2,0],[2,-2],[0,-2]]))
    distancia=s.distance(soportes,p)
    cerca=distancia<6
    xy,soportes,distancia=xy[cerca],soportes[cerca],distancia[cerca]
    nodos,ids=indice.query(soportes,predicate='dwithin',distance=maximo)
    toca=s.distance(soportes[nodos],ejes[ids])<=radios[ids]+.08
    bloqueado=np.zeros(len(xy),dtype=bool)
    bloqueado[nodos[toca]]=True
    return np.column_stack([xy,bloqueado,np.rint(distancia*1000)]).astype(int).tolist()
capas=[]
for osm,tipo,p,_ in leer('suelos'):
    if tipo!=9:continue
    forma=s.Polygon(np.array(p).reshape(-1,2)/10).buffer(0)
    if forma.is_empty:continue
    capas.append([osm,forma.centroid.x,forma.centroid.y,malla(forma.buffer(.3))])
for i in [967883204,975501696]:
    print(i, len(next(q for q in capas if q[0]==i)[3]))
print('Vasos',len(capas),'a salvo de geometría vial',sum(not any(q[2] and not q[3] for q in p) for _,_,_,p in capas))
Path(sys.argv[1]).write_text(json.dumps(capas,separators=(',',':')))
