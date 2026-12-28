from registrar import *
import csv,gzip,hashlib
from collections import Counter,defaultdict

def leer(cache,n):return cargar(cache/(n+'.npy'))
def mover(g,d):
    if not len(g):return g
    desplazamiento=np.repeat(d,s.get_num_coordinates(g),axis=0)
    return s.transform(g,lambda xy:xy+desplazamiento)
def datos(cache,trabajo):
    d=np.load(trabajo/'base.npz',allow_pickle=True)
    g=s.from_wkb(d['g'])
    osm=d['osm']
    with (trabajo/'activas.csv').open() as archivo:
        r={int(q['osm']):q for q in csv.DictReader(archivo)}
    valida=np.isin(osm,list(r))
    act=[r[o] for o in osm[valida]]
    return g[valida],osm[valida],d['ajuste'][valida],act

def vincular(g,poligonos):
    i,j=s.STRtree(poligonos).query(g,predicate='intersects')
    areas=np.zeros(len(i))
    for k in range(0,len(i),30000):
        rebanada=slice(k,k+30000)
        areas[rebanada]=s.area(s.intersection(g[i[rebanada]],poligonos[j[rebanada]]))
    return i,j,areas

def procesar(cache,trabajo):
    g,osm,ajuste,act=datos(cache,trabajo)
    cat,ids,f,sobre=[leer(cache,k)for k in ['cat','ids','pisos','sobre']]
    nivel=np.array([int(q['pisos'])for q in act])
    control=np.array([int(q['ref'])for q in act])
    tipo=np.array([q['tipo']for q in act])
    usa=np.array([not int(q['reserva'])for q in act])
    dx,dz,n,apoyo,error,med,mayor=ajuste.T
    estable=(apoyo>=.6*n)&(n>=9)&(error<=1.21)&(med<=95)&(np.hypot(dx,dz)<2.85)
    # Los edificios especiales o con niveles OSM solo se usan como controles.
    opt=(s.area(g)<=850)&((nivel<=4)|(control!=0))&((control!=0)|(usa&np.isin(tipo,['edificio','casa'])))
    print('Activas',opt.sum(),'sin nivel',np.sum(opt&(nivel==0)),'testigos',np.sum(opt&(control!=0)))
    gi=g[opt];sup=s.area(gi)
    ii=np.flatnonzero(opt)
    desplazamiento=np.where(estable[opt,None],ajuste[opt,:2],0)
    gf=mover(gi,desplazamiento)
    print('Proyectadas',estable[opt].sum(),flush=True)
    area=s.area(cat)
    def primerFiltro(b):
        i,j,a=vincular(b,cat)
        ok=sobre[j]&(a/area[j]>.4)&(a/sup[i]>.075)
        i,j,a=i[ok],j[ok],a[ok]
        maximo=np.zeros(len(b));suma=np.zeros(len(b))
        np.maximum.at(maximo,i,f[j]);np.add.at(suma,i,a/sup[i])
        return ((suma>=.58)&(suma<=1.08)&(maximo>0)&(maximo<=4)&((maximo>1)|(nivel[ii]==0)|(control[ii]>0)))
    ok=primerFiltro(gf)
    print('Posibles',ok.sum(),flush=True)
    ii=ii[ok];gf=gf[ok];desplazamiento=desplazamiento[ok]
    np.savez(trabajo/'base_activa.npz',indices=ii,traslado=desplazamiento,estable=estable[ii])
    for clave in ['cat','p','a']:
        pol=leer(cache,clave)
        i,j,a=vincular(gf,pol)
        k=a>.02;i,j,a=i[k],j[k],a[k]
        np.savez(trabajo/(clave+'-cruce.npz'),i=i,j=j,a=a)
        print(clave,len(i),flush=True)

if __name__=='__main__':procesar(*map(Path,sys.argv[1:]))
