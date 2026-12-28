"""Orienta frentes a partir del punto de numeración y el eje con el mismo nombre."""
from pathlib import Path
import sys, json, gzip
from collections import defaultdict
import numpy as np
import shapely as s

from calles105 import via

def evaluar(carpeta, archivo):
    direcciones=json.loads((carpeta/'validadas.json').read_bytes())
    calles=defaultdict(list)
    for line in archivo.open():
        oid,n,c,x,z,u,v=json.loads(line)
        k=via(n)
        if k:calles[k].append([(x,z),(u,v)])
    ubicaciones=defaultdict(list)
    for k,(x,z,oid,d) in direcciones.items():
        if 2.5<=d<=29:ubicaciones[k.rsplit(' ',1)[0]].append((k,x,z,oid))
    puntos=[];ejes=[];nombres=[]
    for k,a in ubicaciones.items():
        vias=s.linestrings(np.asarray(calles[k])*.1)
        p=s.points(np.asarray([t[1:3] for t in a])*.1)
        elegido=vias[s.STRtree(vias).nearest(p)]
        puntos.append(p);ejes.append(elegido);nombres+=a
    p=np.concatenate(puntos);axis=np.concatenate(ejes)
    # La distancia de la dirección al borde se evalúa contra todos los edificios activos.
    lotes=[];coords=[];cantidad=[]
    for line in (carpeta/'manzanas.ndjson').open():
        i,k,j,libre,h,a=json.loads(line)
        lotes.append((i,k,j,libre,h))
        coords.extend(a);cantidad.append(len(a)//2)
    xy=np.asarray(coords).reshape(-1,2)*.1
    del coords
    numeros=np.array(cantidad)
    ix=np.repeat(np.arange(len(lotes)),numeros)
    edificios=s.polygons(s.linearrings(xy,indices=ix))
    extremos=np.cumsum(numeros)
    fin=np.roll(xy,-1,axis=0)
    fin[extremos-1]=xy[extremos-numeros]
    bordes=s.linestrings(np.stack((xy,fin),axis=1))
    tree=s.STRtree(edificios)
    m,j=tree.query(p,predicate='dwithin',distance=2.7)
    l=np.repeat(m,numeros[j])
    t=np.repeat(extremos[j]-numeros[j],numeros[j])+np.arange(len(l))-np.repeat(np.cumsum(numeros[j])-numeros[j],numeros[j])
    d=s.distance(bordes[t],p[l])
    largo=s.length(bordes[t])
    i=np.where((d<=2.7)&(largo>=3.2))[0]
    l=l[i];t=t[i];d=d[i];largo=largo[i]
    u=(fin[t]-xy[t])/largo[:,None]
    normal=np.stack((-u[:,1],u[:,0]),axis=1)
    dist=s.line_locate_point(bordes[t],p[l])
    apoyo=xy[t]+dist[:,None]*u
    via_p=s.line_interpolate_point(axis[l],s.line_locate_point(axis[l],s.points(apoyo)))
    calle=s.get_coordinates(via_p)
    dif=calle-apoyo
    profundidad=np.linalg.norm(dif,axis=1)
    frente=np.sum(normal*dif,axis=1)
    a=s.get_coordinates(axis[l]).reshape(-1,2,2)
    seg=a[:,1]-a[:,0]
    orto=np.abs(np.sum(normal*seg,axis=1))/np.maximum(np.linalg.norm(seg,axis=1),.01)
    condicion=(dist>.32)&(largo-dist>.32)&(frente>.88*profundidad)&(profundidad>=3.3)&(profundidad<=29)&(orto<.40)
    i=np.where(condicion)[0]
    # Desde la fachada hacia la vía, el intervalo ha de quedar libre de edificaciones.
    rayos=s.linestrings(np.stack([apoyo[i]+normal[i]*.15,calle[i]],axis=1))
    obstruidas,_=tree.query(rayos,predicate='intersects')
    validas=i[np.bincount(obstruidas,minlength=len(i))==0]
    alternativas=defaultdict(list)
    for b in validas:alternativas[l[b]].append((d[b],b))
    filas=[];ambigua=0
    for ind,a in alternativas.items():
        a.sort()
        if len(a)>1 and a[1][0]-a[0][0]<1.1:
            ambigua+=1
            continue
        _,b=a[0]
        borde=t[b];edificio=ix[borde]
        id,k,anterior,libre,h=lotes[edificio]
        lado=int(borde-extremos[edificio]+numeros[edificio])
        clave,x,z,oid=nombres[ind]
        if not id:continue
        filas.append(dict(clave=clave,oid=oid,x=x,z=z,osm=id,manzana=k,lado=lado,anterior=anterior,libre=libre,
                  distancia=round(float(d[b]),2),avance=round(float(dist[b]),2),ancho=round(float(largo[b]),2),
                  fondo=round(float(profundidad[b]),2),altura=h/10))
    (carpeta/'frentes.json').write_text(json.dumps(filas,separators=(',',':')))
    print(len(filas),'puntos con frente,',ambigua,'ambiguos',len(set(v['osm'] for v in filas)),'edificios')
    print('Borde actualizado',sum(v['anterior']!=v['lado'] and v['libre'] for v in filas))

if __name__=='__main__':
    evaluar(*map(Path,sys.argv[1:]))
