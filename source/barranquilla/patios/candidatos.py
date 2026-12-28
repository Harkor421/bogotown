"""Vacíos realmente encajados entre muros, sin cortar el frente de la vía."""
from cruzar import *
def candidatos(cache,trabajo):
    p=np.load(trabajo/'pares.npz',allow_pickle=True)
    c=s.from_wkb(np.load(cache/'cat.npy',allow_pickle=True)[p['cat']])
    b=s.from_wkb(p['b']); a=p['area']
    ind=np.flatnonzero((a>=s.area(c)*.57)&(a>=s.area(b)*.61))
    print('Partida',len(ind))
    cortes=[];total=0
    for i in range(0,len(ind),3500):
        j=ind[i:i+3500]
        q,idx=s.get_parts(s.difference(b[j],c[j]),return_index=True)
        idx=j[idx]
        area=s.area(q)
        ok=(area>2.4)&(area<s.area(b[idx])*.32)&(area<2000)&(s.get_type_id(q)==3)&(s.get_num_interior_rings(q)==0)
        idx=idx[ok];q=q[ok]
        # El vacío yace al menos parcialmente en la concavidad de la planta.
        # No corregir desplazamientos de muros rectos como si fueran patios.
        f=s.area(s.intersection(s.convex_hull(c[idx]),q))/s.area(q)
        cerrado=s.contains_properly(b[idx],q)
        ok=(f>.27)&(s.area(s.buffer(q,-.61,quad_segs=2))>.08)
        idx=idx[ok];q=q[ok]
        for j,g,fr,interior in zip(idx,q,f[ok],cerrado[ok]):
            cortes.append((j,g,fr,interior))
    ix=np.array([q[0] for q in cortes])
    w=np.array([q[1] for q in cortes])
    f=np.array([q[2] for q in cortes])
    inter=np.array([q[3] for q in cortes])
    print('Candidatos',len(ix),'interiores',inter.sum(),flush=True)
    for nm in ['cat','p','a']:
        # Comprobar que no lo llena otra pieza o planta superior.
        g=cargar(cache/(nm+'.npy'))
        tree=s.STRtree(g)
        i,j=tree.query(w,predicate='intersects')
        m=np.bincount(i,weights=s.area(s.intersection(g[j],w[i])),minlength=len(w))
        ok=m<.01
        ix,w,f,inter=ix[ok],w[ok],f[ok],inter[ok]
        print('Libres en',nm,len(ix),'interiores',inter.sum(),flush=True)
        del g,tree
    print('Concentración',len(set(ix)),np.quantile(f,[.1,.25,.5,.75,.9]))
    np.savez(trabajo/'candidatos.npz',ix=ix,w=s.to_wkb(w),f=f,inter=inter)
if __name__=='__main__':
    p=argparse.ArgumentParser()
    for k in ['cache','trabajo']:p.add_argument(k,type=Path)
    candidatos(**vars(p.parse_args()))
