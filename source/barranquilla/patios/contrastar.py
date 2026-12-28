"""Excluir incluso las unidades diminutas y las plantas de códigos especiales."""
from cruzar import *
def todas(carpeta):
    meta=json.loads((carpeta/'fuente.json').read_text())
    sha=hashlib.sha256()
    piezas=[];cant=0
    for page in sorted(carpeta.glob('*.geojson')):
        raw=page.read_bytes();sha.update(raw)
        fs=json.loads(raw)['features']
        cant+=len(fs)
        if any(f['geometry'] is None for f in fs):
            raw=json.dumps(dict(type='FeatureCollection',features=[f for f in fs if f['geometry']]))
        g=s.get_parts(s.from_geojson(raw))
        g=s.transform(g,lambda xy:(xy-[-74.8,11])*[109288,-110615])
        mal=~s.is_valid(g)
        g[mal]=s.make_valid(g[mal])
        piezas.append(g)
    assert sha.hexdigest()==meta['sha256'] and cant==meta['cantidad']
    return np.concatenate(piezas)

def contraste(trabajo,datos,primeras,unidades,cache):
    t=np.load(trabajo/'candidatos.npz',allow_pickle=True)
    pares=np.load(trabajo/'pares.npz',allow_pickle=True)
    v=s.from_wkb(t['w']);ok=np.ones(len(v),dtype=bool)
    bases=pares['cat'][t['ix']]
    cuerpos=s.from_wkb(np.load(cache/'cat.npy',allow_pickle=True)[bases])
    for nombre,carpeta in [('310',datos),('305-p1',primeras),('305-otras',unidades)]:
        registros=todas(carpeta)
        ind=s.STRtree(registros)
        i,j=ind.query(v,predicate='intersects')
        suma=np.bincount(i,weights=s.area(s.intersection(v[i],registros[j])),minlength=len(ok))
        ok &= suma<.001
        print(nombre,'validas',ok.sum(),flush=True)
        if nombre=='305-p1':
            # Comprobar que la planta 1 ocupa efectivamente la construcción.
            i,j=ind.query(cuerpos,predicate='intersects')
            cruces=s.intersection(cuerpos[i],registros[j])
            conservar=s.area(cruces)>.02
            i=i[conservar];cruces=cruces[conservar]
            piv=np.searchsorted(i,np.arange(len(ok)+1))
            cubiertas=[s.union_all(cruces[a:b]) for a,b in zip(piv,piv[1:])]
            proporcion=s.area(cubiertas)/s.area(cuerpos)
            print('Con planta al 85%',np.sum(proporcion>.85))
        del ind,registros
    np.savez(trabajo/'contraste.npz',ok=ok,proporcion=proporcion)
if __name__=='__main__':
    p=argparse.ArgumentParser()
    for k in ['trabajo','datos','primeras','unidades','cache']:p.add_argument(k,type=Path)
    contraste(**vars(p.parse_args()))
