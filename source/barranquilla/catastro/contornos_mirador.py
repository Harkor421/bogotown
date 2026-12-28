"""Obtiene los vértices del alzado a partir de altas.npz de extraer_altas.py."""
import json, sys
import numpy as np
import shapely as s

q=np.load(sys.argv[1],allow_pickle=True)
c=dict(zip(q['ic'],s.from_wkb(q['c'])))
niveles=np.concatenate((q['np'],q['nu']))
unidades=s.from_wkb(np.concatenate((q['p'],q['u'])))
arbol=s.STRtree(unidades)
for oid,cid in zip([684803946,684803947,684803948],[40918,40917,40916]):
    pol=c[cid]
    assert pol.geom_type=='Polygon' and not pol.exterior.is_ccw
    assert 203.5<pol.area<203.7
    i=arbol.query(pol,predicate='intersects')
    i=i[s.area(s.intersection(unidades[i],pol))>1]
    ratios=[]
    for h in range(1,12):
        y=unidades[i[niveles[i]==h]]
        assert len(y)==(3 if h==11 else 2)
        r=s.union_all(y).intersection(pol).area/pol.area
        ratios.append(round(r,5))
        assert r>.997
    a=np.array(pol.exterior.coords)[:-1]
    assert len(a)==45 and np.linalg.norm(a[43]-a[42])<.03
    a=np.concatenate([a[44:],a[:43]])-np.array(pol.centroid.coords[0])
    coords=np.round(a,2)
    assert s.Polygon(coords).is_valid
    print(oid,cid,ratios,file=sys.stderr)
    print(f' [{cid},[')
    for j in range(0,len(coords),8):
        print('  '+','.join(str(v)for v in coords[j:j+8].ravel())+(','if j+8<len(coords)else ''))
    print(' ]],')
