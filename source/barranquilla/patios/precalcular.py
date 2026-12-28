"""Preparar un directorio temporal propio para el contraste de plantas."""
import json
import sys
from pathlib import Path

import numpy as np
import shapely as s
from cruzar import huellas

sys.path.insert(0,str(Path(__file__).resolve().parents[1]/'catastro'))
from vincular_pisos import leer_catastro
from complemento import rasante
from contrastar_plantas import leer_unidades
from cruzar_materiales import construir

def preparar(datos,catastro,primeras,unidades,cache):
    cache.mkdir(exist_ok=True,parents=True)
    edificios,_,sha=huellas(datos)
    cat,ids,pisos,fuente=leer_catastro(catastro)
    sobre=np.isin(ids,rasante(catastro))
    p,v,t=construir(primeras,cache)
    a,n,f=leer_unidades(unidades)
    meta={'sha256_huellas_sin_comprimir':sha,'fuente_310':fuente,'fuente_primera':t,'fuente_superiores':f}
    (cache/'datos.json').write_text(json.dumps(meta))
    for nombre,arr in dict(edificios=edificios,cat=cat,ids=ids,pisos=pisos,sobre=sobre,p=p,a=a,v=v,n=n).items():
        print(nombre,len(arr))
        np.save(cache/nombre,s.to_wkb(arr) if arr.dtype=='O' else arr)

if __name__=='__main__':
    preparar(*map(Path,sys.argv[1:]))
