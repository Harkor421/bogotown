"""Extrae el ámbito de auditoría de torres de las instantáneas municipales."""
import json
import sys
from pathlib import Path

import numpy as np
import shapely as s
from compilados import leer_edificios
from cruzar_nucleo import capa


def extraer(datos, cobertura, ficha, salida):
    salida.mkdir(exist_ok=True, parents=True)
    g,f = leer_edificios(datos,cobertura/'distrito.geojson')
    print('Distritales', len(f), flush=True)
    u,iu,nu,mu = capa(ficha/'unidades','planta_ubicacion')
    altas=u[(nu>=5)&(nu<60)]
    t=s.STRtree(altas)
    a,b=t.query(g,predicate='intersects')
    ok=s.is_valid(g[a])
    a,b=a[ok],b[ok]
    sel = np.unique(a[s.area(s.intersection(g[a],altas[b]))>1])
    print('Edificios que tocan plantas altas',len(sel),flush=True)
    gg=g[sel]
    ff=f[sel]
    assert s.is_valid(gg).all()
    barrios=json.loads((cobertura/'barrios.geojson').read_bytes())['features']
    pol=s.get_parts(s.from_geojson((cobertura/'barrios.geojson').read_bytes()))
    nom=np.array([b['properties']['nombre']for b in barrios])
    assert len(pol)==len(nom)
    i,j=s.STRtree(pol).query(s.points(-74.8+ff[:,1]/109288,11-ff[:,2]/110615),predicate='intersects')
    barrio=np.full(len(ff),'',dtype='<U90')
    unica=np.bincount(i,minlength=len(ff))[i]==1
    barrio[i[unica]]=nom[j[unica]]
    out=dict(g=s.to_wkb(gg),f=ff,barrio=barrio,sel=sel)
    def guardar(clave,geos,ids,niveles,meta):
        _,b=s.STRtree(geos).query(gg,predicate='dwithin',distance=14)
        b=np.unique(b)
        out[clave]=s.to_wkb(geos[b])
        out['i'+clave]=ids[b]
        out['n'+clave]=niveles[b]
        out['meta'+clave]=json.dumps(meta)
    guardar('u',u,iu,nu,mu)
    guardar('c',*capa(ficha/'datos','total_pisos',ficha/'datos/rasante.json'))
    guardar('p',*capa(ficha/'altura/primeras','planta_ubicacion',ficha/'materiales/rasante305.json'))
    np.savez_compressed(salida/'altas.npz',**out)
    print('Selección guardada',flush=True)


if __name__=='__main__':
    extraer(*map(Path,sys.argv[1:]))
