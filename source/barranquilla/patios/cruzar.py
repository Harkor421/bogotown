"""Localizar correspondencias de área sin mover ninguna fuente."""
import argparse,gzip,hashlib,json,struct
from pathlib import Path
import numpy as np
import shapely as s

def huellas(datos):
    puntos,cuentas,ids=[],[],[]
    firma=hashlib.sha256()
    leer=lambda n:gzip.decompress((datos/(n+'.bin')).read_bytes())
    for i in range(json.loads(leer('base'))['parte']):
        b=leer('huellas'+str(i))
        firma.update(b)
        k=0
        while k<len(b):
            x,z,n=struct.unpack_from('<bbH',b,k);k+=4
            for _ in range(n):
                osm,t,_=struct.unpack_from('<IHH',b,k);k+=8
                p=np.frombuffer(b,dtype='<i2',count=t*2,offset=k).reshape(-1,2)
                puntos.append(p+[2560*x,2560*z])
                cuentas.append(t);ids.append(osm);k+=t*4
        assert k==len(b)
    g=s.polygons(s.linearrings(np.concatenate(puntos)*.1,indices=np.repeat(np.arange(len(ids)),cuentas)))
    return g,np.array(ids),firma.hexdigest()

def cargar(archivo):
    t=np.load(archivo,allow_pickle=True)
    return s.from_wkb(t) if t.dtype=='O' else t

def cruce(datos,cache,activos,distrito,trabajo):
    trabajo.mkdir(parents=True,exist_ok=True)
    plano,osm,sello=huellas(datos)
    meta=json.loads((cache/'datos.json').read_text())
    assert sello==meta['sha256_huellas_sin_comprimir']
    g=s.get_parts(s.from_geojson(distrito.read_bytes()))[0]
    g=s.transform(g,lambda xy:(xy-[-74.8,11])*[109288,-110615])
    s.prepare(g)
    registros=np.loadtxt(activos,delimiter=',',skiprows=1,ndmin=2)
    orden=np.argsort(registros[:,0])
    registros=registros[orden]
    m=np.searchsorted(registros[:,0],osm)
    m=np.minimum(m,len(registros)-1)
    ok=(registros[m,0]==osm)&s.is_valid(plano)&(s.area(plano)>19)&s.covers(g,plano)
    plano,osm,filas=plano[ok],osm[ok],registros[m[ok]]
    assert np.array_equal(filas[:,0],osm)
    print('Activos en distrito',len(plano),flush=True)
    cat,ids,niv,ras=[cargar(cache/(q+'.npy')) for q in ['cat','ids','pisos','sobre']]
    eleg=ras&(s.get_type_id(cat)==3)&(s.area(cat)>18)
    # Columnas del mismo marco de referencia. Comprobar ambos porcentajes.
    i,j=s.STRtree(plano).query(cat[eleg],predicate='intersects')
    i=np.flatnonzero(eleg)[i]
    a,b=s.area(cat),s.area(plano)
    f=(a[i]>.46*b[j])&(b[j]>.46*a[i])&((filas[j,2]==niv[i])|(filas[j,2]==0))
    i,j=i[f],j[f]
    print('Pares por comprobar',len(i),flush=True)
    area=np.zeros(len(i))
    for k in range(0,len(i),20000):
        l=slice(k,k+20000)
        area[l]=s.area(s.intersection(cat[i[l]],plano[j[l]]))
    ok=(area/b[j]>=.56)&(area/a[i]>=.55)
    i,j,area=i[ok],j[ok],area[ok]
    for minimo in [.56,.65,.7,.75,.8,.85]:
        f=(area/b[j]>=minimo)&(area/a[i]>=minimo)
        print(minimo,int(f.sum()),'con patios',int(np.sum(s.get_num_interior_rings(cat[i[f]])>0)),'con pisos',int(np.sum(filas[j[f],2]>0)))
    np.savez(trabajo/'pares.npz',cat=i,osm=osm[j],b=s.to_wkb(plano[j]),filas=filas[j],area=area)
if __name__=='__main__':
    p=argparse.ArgumentParser()
    for k in ['datos','cache','activos','distrito','trabajo']:p.add_argument(k,type=Path)
    cruce(**vars(p.parse_args()))
