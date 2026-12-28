"""Medir desplazamientos locales sin cambiar las huellas ni las calles del juego."""
import sys,json
from pathlib import Path
import numpy as np
import shapely as s

sys.path.insert(0,str(Path(__file__).resolve().parents[1]/'patios'))
from cruzar import huellas,cargar

def preparar(datos,distrito,cache,trabajo):
    trabajo.mkdir(exist_ok=True,parents=True)
    g,osm,h=huellas(datos)
    assert h==json.loads((cache/'datos.json').read_bytes())['sha256_huellas_sin_comprimir']
    distrito=s.get_parts(s.from_geojson(distrito.read_bytes()))[0]
    distrito=s.transform(distrito,lambda xy:(xy-[-74.8,11])*[109288,-110615])
    s.prepare(distrito)
    ok=s.is_valid(g)&(s.area(g)>35)&s.contains(distrito,s.centroid(g))
    g,osm=g[ok],osm[ok]
    cat=cargar(cache/'cat.npy')
    sobre=cargar(cache/'sobre.npy')
    i,j=s.STRtree(cat).query(g,predicate='intersects')
    A=s.area(g);B=s.area(cat)
    usar=(B[j]>.08*A[i])&sobre[j]
    i,j=i[usar],j[usar]
    a=np.zeros(len(i))
    for m in range(0,len(i),50000):
        k=slice(m,m+50000)
        a[k]=s.area(s.intersection(g[i[k]],cat[j[k]]))
    k=a>1
    i,j,a=i[k],j[k],a[k]
    ajuste=emparejar(g,cat,i,j,a,A,B)
    np.savez(trabajo/'base.npz',g=s.to_wkb(g),osm=osm,i=i,j=j,a=a,A=A,B=B,ajuste=ajuste)

def emparejar(g,cat,i,j,a,A,B):
    # Una referencia solo participa cuando está bien limitada en ambos sentidos.
    r=(a/A[i]>=.68)&(a/B[j]>=.68)&(A[i]<=640)&(np.maximum(A[i]/B[j],B[j]/A[i])<1.3)
    iz,der=i[r],j[r]
    puntos=s.get_coordinates(s.centroid(g))
    d=s.get_coordinates(s.centroid(cat[der]))-puntos[iz]
    k=(np.hypot(d[:,0],d[:,1])<3.7)&(np.bincount(iz)[iz]==1)&(np.bincount(der)[der]==1)
    iz,der,d=iz[k],der[k],d[k]
    # Aceptar referencias con forma parecida además de coincidencia de área.
    ajustada=s.transform(g[iz],lambda xy:xy+d[np.repeat(np.arange(len(iz)),s.get_num_coordinates(g[iz]))])
    f=s.area(s.intersection(ajustada,cat[der]))/np.maximum(A[iz],B[der])
    iz,der,d=iz[f>=.788],der[f>=.788],d[f>=.788]
    print('Referencias',len(iz),flush=True)
    arbol=s.STRtree(s.points(puntos[iz]))
    salida=np.zeros((len(g),7))
    for m in range(0,len(g),4000):
        p=puntos[m:m+4000]
        u,v=arbol.query(s.points(p),predicate='dwithin',distance=135)
        # Nunca usar el propio centro ni el mismo vecino repetido.
        dist=np.linalg.norm(p[u]-puntos[iz[v]],axis=1)
        ok=dist>=4.
        u,v,dist=u[ok],v[ok],dist[ok]
        jj=np.lexsort((iz[v],dist,u))
        u,v,dist=u[jj],v[jj],dist[jj]
        orden=np.arange(len(u))-np.searchsorted(u,u)
        k=orden<19
        u,v,orden,dist=u[k],v[k],orden[k],dist[k]
        vec=np.full((len(p),19,2),np.nan)
        vec[u,orden]=d[v]
        con=np.isfinite(vec[:,6,0])
        if not con.any():continue
        med=np.nanmedian(vec[con],axis=1)
        err=np.linalg.norm(vec[con]-med[:,None,:],axis=2)
        consenso=np.sum(err<=1.45,axis=1)
        n=np.sum(np.isfinite(err),axis=1)
        vecdist=np.full((len(p),19),np.nan)
        vecdist[u,orden]=dist
        sigma=np.nanmedian(err,axis=1)
        salida[np.flatnonzero(con)+m]=np.column_stack([med,n,consenso,sigma,np.nanmedian(vecdist[con],axis=1),np.nanmax(vecdist[con],axis=1)])
    return salida

if __name__=='__main__':
    preparar(*map(Path,sys.argv[1:]))
