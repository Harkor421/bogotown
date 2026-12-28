"""Contrasta la planta común de 305 y 310 en el interior y en torno a cada huella OSM."""

import json
import sys
from pathlib import Path

import numpy as np
import shapely as s
from compilados import leer_edificios
from cruzar_nucleo import capa, fragmentos, juntar, planos


def calcular(mapa, distrito, datos, primeras, unidades, rasante, cache):
    d = dict(np.load(cache / 'nucleo.npz'))
    fuentes = json.loads((cache / 'nucleo.json').read_bytes())
    # El filtro previo usa únicamente geometría y usos, sin mirar la altura OSM.
    bajas = np.maximum(d['apoyo1'], d['apoyo2']) >= .41
    altas = np.minimum.reduce([d[n] for n in ['primera', 'segunda', 'mas', 'r2']]) >= .55
    filas = np.flatnonzero(d['general'] & d['validas'] & (d['a'] >= 15) &
                           (d['compacto'] >= .62) & (altas | bajas))
    ids = d['ids'][filas]
    print('Geometrías preseleccionadas', len(ids), flush=True)
    g0, f = leer_edificios(mapa, distrito)
    orden = np.argsort(f[:, 0])
    i = orden[np.searchsorted(f[orden, 0], ids)]
    assert (f[i, 0] == ids).all()
    g = g0[i]
    a = s.area(g)
    assert np.allclose(a, d['a'][filas])
    interiores = s.buffer(g, -.9, join_style='mitre')
    # El margen contiene todos los desplazamientos y pruebas de vecindad.
    zona = s.buffer(g, 2.1, quad_segs=6)
    H = len(g)

    def base(nombre, carpeta, campo, filtro):
        fuente = capa(carpeta, campo, filtro)
        assert fuente[3] == fuentes[nombre]
        return fragmentos(zona, fuente), fuente

    par, oficial = base('construccion', datos, 'total_pisos', datos / 'rasante.json')
    # El nivel dominante se decide por área de encuentro con la huella original.
    areas = s.area(s.intersection(par[3], g[par[0]]))
    por_nivel = [np.bincount(par[0], weights=areas*(par[2] == q), minlength=H)
                 for q in (1, 2, 3, 4)]
    n = np.argmax(np.array(por_nivel), axis=0) + 1
    concuerda = par[2] == n[par[0]]
    apoyo = juntar(H, par, concuerda)[0]
    rival = juntar(H, par, ~concuerda)[0]
    out = dict(ids=ids, filas=filas, n=n)

    def guardar(k, par, acepta):
        # Identificadores e indicadores de piezas pertenecen a la huella sin margen.
        i, oid, piso, p, _, superficie = par
        areas = s.area(s.intersection(p, g[i]))
        validos = acepta & (areas > .01)
        _, claves, parte, total = juntar(H, (i, oid, piso, p, areas, superficie), validos)
        out[k+'_ids'] = claves
        out[k+'_principal'] = parte/a
        out[k+'_relacion'] = total/a

    guardar('construccion', par, concuerda)
    guardar('otra', par, ~concuerda)
    del par
    par, _ = base('primero', primeras, 'planta_ubicacion', rasante)
    assert (par[2] == 1).all()
    guardar('p1', par, par[2] == 1)
    p1 = juntar(H, par, par[2] == 1)[0]
    apoyo = planos(s.intersection(apoyo, p1))
    del par, p1
    par, _ = base('superiores', unidades, 'planta_ubicacion', None)
    for piso in [2, 3, 4]:
        coincide = (par[2] == piso) & (n[par[0]] >= piso)
        guardar('p'+str(piso), par, coincide)
        p = juntar(H, par, coincide)[0]
        k = n >= piso
        apoyo[k] = planos(s.intersection(apoyo[k], p[k]))
    superior = par[2] > n[par[0]]
    guardar('superior', par, superior)
    rival = planos(s.union(rival, juntar(H, par, superior)[0]))
    apoyo = planos(s.difference(apoyo, rival))
    del par, p, _
    out['interior'] = s.area(s.intersection(interiores, apoyo))/s.area(interiores)
    out['interior_rival'] = s.area(s.intersection(interiores, rival))/s.area(interiores)
    out['distancia_rival'] = np.nan_to_num(s.distance(g, rival), nan=2.).clip(max=2.)
    out['centro_apoyo'] = s.covers(apoyo, s.centroid(g))
    out['profundidad'] = np.nan_to_num(s.distance(s.centroid(g), s.boundary(apoyo)))
    print('Comprobando desplazamientos y desacuerdos', flush=True)
    for radio in [.5, 1., 1.5, 2.]:
        out['borde_'+str(radio)] = s.area(s.intersection(s.buffer(g, radio, quad_segs=6), rival))
    for radio in [.45, 1.]:
        cobertura = []
        conflicto = []
        for dx, dz in [(0, 0), (radio, 0), (-radio, 0), (0, radio), (0, -radio)]:
            pasos = s.transform(g, lambda v: v + [dx, dz])
            cobertura.append(s.area(s.intersection(pasos, apoyo))/a)
            conflicto.append(s.area(s.intersection(pasos, rival))/a)
        out['apoyo'] = cobertura[0]
        out['rival'] = conflicto[0]
        out['min_'+str(radio)] = np.min(cobertura, axis=0)
        out['max_'+str(radio)] = np.max(conflicto, axis=0)
    # Veto de contradicciones con asignaciones municipales previas sobre otra
    # huella que comparte la construcción dominante, sin consultar niveles OSM.
    import gzip
    previo = np.zeros(len(f))
    for nombre in ('pisos', 'pisos_bajos', 'pisos_305', 'pisos_extra', 'retranqueos'):
        capa_previa = json.load(gzip.open(mapa/(nombre+'.bin')))
        if nombre == 'retranqueos':
            capa_previa = {k: v[0] for k, v in capa_previa.items() if v[1]}
        previo = np.maximum(previo, [capa_previa.get(str(int(k)), 0) for k in f[:, 0]])
    j = np.flatnonzero((previo > 0) & s.is_valid(g0) & (s.area(g0) > 1))
    claves = np.array([int(k.split(',')[0] or -1) for k in out['construccion_ids']])
    h = np.isin(oficial[1], claves)
    orig = oficial[0][h]
    u, v = s.STRtree(g0[j]).query(orig, predicate='intersects')
    v = j[v]
    comunes = s.area(s.intersection(orig[u], g0[v])) / s.area(g0[v]) >= .50
    error = oficial[2][h][u] != previo[v]
    out['desacuerdo'] = np.isin(claves, oficial[1][h][u[comunes & error]])
    out['vecinas'] = np.isin(claves, oficial[1][h][u[comunes & ~error]])
    np.savez_compressed(cache/'margen.npz', **out)


if __name__ == '__main__':
    calcular(*(Path(k) for k in sys.argv[1:]))
