"""Umbrales definidos sin consultar el valor de los niveles de las vías de control."""
import json
import numpy as np


def seleccionar(cache, satelite):
    d = dict(np.load(cache/'nucleo.npz'))
    v = dict(np.load(cache/'margen.npz'))
    ids = v['ids']
    i = v['filas']
    assert (ids == d['ids'][i]).all()
    with np.load(satelite) as sat:
        f = sat['f']
        orden = np.argsort(f[:, 0])
        j = orden[np.searchsorted(f[orden, 0], ids)]
        assert (f[j, 0] == ids).all()
        muestras = sat['m'][j]
    activas = json.loads((cache/'activas_margen.json').read_bytes())
    n = v['n']
    principal = v['construccion_principal'].copy()
    relacion = v['construccion_relacion'].copy()
    piezas = np.char.count(v['construccion_ids'], ',') + 1
    for nivel in range(1, 5):
        k = 'p'+str(nivel)
        principal = np.minimum(principal, np.where(n >= nivel, v[k+'_principal'], 1))
        relacion = np.maximum(relacion, v[k+'_relacion'])
        piezas = np.maximum(piezas, np.char.count(v[k+'_ids'], ',') + 1)
    compacto = d['a'][i] < 24
    zona = (np.isin(ids, activas) & ~v['desacuerdo'] & v['centro_apoyo']
            & (v['profundidad'] >= .45) & (d['compacto'][i] >= .64)
            & (d['f'][i, 9] >= 2.8) & (d['f'][i, 9] <= 22)
            & (piezas <= 4) & (v['interior_rival'] <= .005))
    # Intersección dominante, estable y con control de los bordes.
    fuerte = (zona & (principal >= np.where(compacto, .56, .32))
              & (relacion <= np.where(compacto, 8., 5.))
              & (v['apoyo'] >= np.where(n >= 3, .7, .65))
              & (v['interior'] >= .72) & (v['rival'] <= .03)
              & (v['min_0.45'] >= .55) & (v['max_0.45'] <= .06)
              & (v['max_1.0'] <= .1))
    # Un margen amplio libre de todo otro nivel permite soporte parcial en una parcela.
    limpia = (zona & (n <= 2) & (principal >= .34) & (relacion <= 4.)
              & (v['apoyo'] >= .50) & (v['interior'] >= .54)
              & (v['min_0.45'] >= .42) & (v['distancia_rival'] >= 1.))
    aislada = (zona & ~compacto & (n == 1) & (principal >= .34) & (relacion <= 2.)
               & (v['apoyo'] >= .45) & (v['interior'] >= .50)
               & (v['min_0.45'] >= .4) & (v['distancia_rival'] >= 2.))
    grupo = np.select([fuerte, limpia, aislada], ['dominante', 'margen', 'aislada'], default='')
    contraste = (muestras[:, 2] >= 5) & (muestras[:, 2] >= .55 * np.maximum(1, muestras[:, 0]))
    veto = contraste & (muestras[:, 5] > 3.12*n + 3.5)
    v.update(grupo=grupo, veto=veto, contraste=contraste, principal=principal,
             relacion=relacion, piezas=piezas, area=d['a'][i], uso=d['uso'][i],
             libre=d['libre'][i], f=d['f'][i])
    return v
