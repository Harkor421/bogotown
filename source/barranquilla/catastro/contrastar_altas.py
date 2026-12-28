"""Medidas por huella para contrastar niveles de la 310 con plantas de la 305."""
from pathlib import Path
import csv,sys
from collections import Counter,defaultdict
import numpy as np
import shapely as s


def contraste(seleccion,inventario,salida):
    tabla=np.load(seleccion,allow_pickle=True)
    g=s.from_wkb(tabla['g'])
    f,barrio=tabla['f'],tabla['barrio']
    ids=set(int(x)for x in f[:,0])
    with inventario.open(encoding='utf-8-sig') as arch:
        r=csv.reader(arch)
        next(r)
        ais={int(a[1]):a for a in r if a[0]=='OSM' and int(a[1])in ids}
    # Repetición después de instalar la capa. Recuperar la altura previa de
    # casas*.bin exclusivamente para filas con esta procedencia.
    for k,oid in enumerate(f[:,0]):
        a=ais.get(int(oid))
        if a and a[8]=='Catastro · torre contrastada 305 y 310':
            assert not f[k,3:7].any()
            a[6:9]=['',f'{f[k,7]:.2f}'.rstrip('0').rstrip('.'),'estimación por tipo y tamaño']
    # La personalización de estas fachadas se hizo después de la prueba.
    # La secuencia de pisos se cruza con la planta OSM original antes del cambio visual.
    for oid in [684803946,684803947,684803948,1463463000,1463463001,1463463002]:
        a=ais.get(oid)
        if a and a[11] in ('generada','reconstrucción de conjunto aproximada'):
            if a[25] in ('',str({684803946:40918,684803947:40917,684803948:40916,
                                1463463000:202321,1463463001:202320,1463463002:202319}[oid])):
                a[25]=''
                a[11]='generada'
    print('Activos',len(ais),Counter(a[8] for a in ais.values()),flush=True)
    print('Por barrio',Counter(barrio[i]for i,x in enumerate(f[:,0]) if int(x)in ais and ais[int(x)][8].startswith('estima')).most_common(15), flush=True)
    def capa(claves):
        geo=s.from_wkb(np.concatenate([tabla[k]for k in claves]))
        obj=np.concatenate([tabla['i'+k] for k in claves])
        niv=np.concatenate([tabla['n'+k] for k in claves])
        i,j=s.STRtree(geo).query(g,predicate='intersects')
        ints=s.intersection(g[i],geo[j])
        a=s.area(ints)
        hits=defaultdict(list)
        for k in np.where(a>0.1)[0]:
            hits[i[k]].append((int(niv[j[k]]),int(obj[j[k]]),float(a[k]),ints[k],float(geo[j[k]].area)))
        return hits
    c=capa('c')
    u=capa('pu')
    res=[]
    for i,(xid,x,z,*_) in enumerate(f):
        oid=int(xid)
        if oid not in ais: continue
        ficha=ais[oid]
        area=float(g[i].area)
        def p(v):return round(float(v)*100/area,3)
        h=sorted(c[i], key=lambda w:-w[2])
        cc,uu=defaultdict(list),defaultdict(list)
        for n,obj,a,inter,tot in h: cc[n].append(inter)
        for n,obj,a,inter,tot in u[i]: uu[n].append(inter)
        a310={n:s.union_all(gs).area for n,gs in cc.items()}
        u305={n:s.union_all(gs)for n,gs in uu.items()}
        a305={n:w.area for n,w in u305.items()}
        n=max(a310,key=a310.get,default=0)
        ids310=sorted(obj for t,obj,*_ in h if t==n)
        ids305=sorted(obj for t,obj,*_ in u[i] if 1<=t<=n)
        nv=sorted(a305)
        max305=max([t for t in nv if t<60 and p(a305[t])>=40],default=0)
        sec=[a305.get(t,0)for t in range(2,n+1)]
        top=[a305[t] for t in nv if n<t<60]
        com=s.intersection_all([u305[t].buffer(0)for t in range(2,n+1)]).area if sec and min(sec)>0 else 0
        otro=sum(v for k,v in a310.items()if k!=n)
        centro=g[i].representative_point()
        row=dict(
            osm=oid,barrio=barrio[i],x=round(x,1),z=round(z,1),m2=round(area,2),
            fuente_previa=ficha[8],actual=ficha[7],pisos_previos=ficha[6],
            perfil=ficha[11],tipo=int(f[i,-1]),bis=bool(any(ficha[25:28])),n=n,
            cob310=p(a310.get(n,0)),otro=p(otro),
            principal=p(h[0][2]if h else 0),
            inversa=round(100*h[0][2]/h[0][4],3)if h else 0,
            base=p(a305.get(1,0)),min305=p(min(sec,default=0)),
            med305=p(np.median(sec)if sec else 0),tope=p(max(top,default=0)),
            comun=p(com),max305=max305,
            centro=int(all(t in u305 and u305[t].covers(centro)for t in range(2,n+1))),
            ids310=' '.join(map(str,ids310)),ids305=' '.join(map(str,ids305)),
            niv310=' '.join(f'{k}:{p(v):g}'for k,v in sorted(a310.items())),
            niv305=' '.join(f'{k}:{p(v):g}'for k,v in sorted(a305.items())))
        res.append(row)
    with salida.open('w',newline='',encoding='utf-8-sig')as archivo:
        w=csv.DictWriter(archivo,fieldnames=list(res[0]))
        w.writeheader()
        w.writerows(res)


if __name__=='__main__':
    contraste(*map(Path,sys.argv[1:]))
