"""Prueba el desplazamiento de cada huella en cuatro direcciones."""

import gzip
import json
import sys
from pathlib import Path

import numpy as np
import shapely as s
from compilados import leer_edificios

from cruzar_nucleo import capa, fragmentos, juntar, planos
from seleccion_nucleo import seleccionar


def ensayar(datos, distrito, constr, bajas, altas, rasante, satelite, cache):
    d, r = seleccionar(cache, satelite)
    k = np.flatnonzero((r["grupos"] != "") & ~r["veto"])
    n = r["n"][k]
    ids = d["ids"][k]
    grupos = r["grupos"][k]
    geom, f = leer_edificios(datos, distrito)
    orden = np.argsort(f[:, 0])
    ind = orden[np.searchsorted(f[orden, 0], ids)]
    assert (f[ind, 0] == ids).all()
    g = geom[ind]
    m = len(k)
    print("Candidatas y controles", m, flush=True)
    zona = s.buffer(g, 0.5, join_style="mitre")
    meta = json.loads((cache / "nucleo.json").read_bytes())

    def medir(nombre, carpeta, col, ras):
        base = capa(carpeta, col, ras)
        assert base[3] == meta[nombre]
        return fragmentos(zona, base), base

    par, origen = medir("primero", bajas, "planta_ubicacion", rasante)
    p1 = juntar(m, par, par[2] == 1)[0]
    del par, origen
    par, origen = medir("superiores", altas, "planta_ubicacion", None)
    p2 = juntar(m, par, par[2] == 2)[0]
    p3 = juntar(m, par, par[2] > 2)[0]
    del par, origen
    par, origen = medir("construccion", constr, "total_pisos", constr / "rasante.json")
    igual = par[2] == n[par[0]]
    contorno, _referencias, _, _ = juntar(m, par, igual)
    opuestos = juntar(m, par, ~igual)[0]
    rivales = s.union(opuestos, s.union(p3, np.where(n == 1, p2, s.Polygon())))
    comun = planos(s.intersection(p1, contorno))
    segundo = n == 2
    comun[segundo] = planos(s.intersection(comun[segundo], p2[segundo]))
    apoyo = planos(s.difference(comun, rivales))
    a = s.area(g)
    cubre = []
    difiere = []
    centro = []
    for dx, dz in [(0, 0), (0.4, 0), (-0.4, 0), (0, 0.4), (0, -0.4)]:
        q = s.transform(g, lambda xy, x=dx, z=dz: xy + [x, z])
        cubre.append(s.area(s.intersection(q, apoyo)) / a)
        difiere.append(s.area(s.intersection(q, rivales)) / a)
        centro.append(s.covers(apoyo, s.centroid(q)))
    assert np.max(np.abs(cubre[0] - r["ap"][k])) < 0.003
    minimo = np.min(cubre, axis=0)
    maximo = np.max(difiere, axis=0)
    central = np.all(centro, axis=0)
    joven = grupos == "compacta"
    robusta = (
        central
        & (minimo >= np.where(joven, 0.60, 0.45))
        & (maximo <= np.where(joven, 0.05, 0.15))
    )
    # Reservar construcciones compartidas en caso de que otra huella contrastada
    # de la misma construcción tenga conteo municipal distinto. No se ven etiquetas OSM.
    previo = f[:, 5] + f[:, 6]
    for nombre in ["pisos_305", "retranqueos"]:
        anterior = json.loads(gzip.decompress((datos / (nombre + ".bin")).read_bytes()))
        if nombre == "retranqueos":
            anterior = {i: v[0] for i, v in anterior.items() if v[1]}
        previo += np.asarray([anterior.get(str(int(i)), 0) for i in f[:, 0]])
    j = np.flatnonzero(s.is_valid(geom) & (s.area(geom) > 1) & (previo > 0))
    principales = np.asarray([int(x.split(",")[0]) for x in r["ids_310"][k]])
    elegidas = np.isin(origen[1], principales)
    c = origen[0][elegidas]
    i, l = s.STRtree(geom[j]).query(c, predicate="intersects")
    l = j[l]
    areas = s.area(s.intersection(c[i], geom[l]))
    z = areas / s.area(geom[l]) >= 0.5
    dif = z & (previo[l] != origen[2][elegidas][i])
    error = np.isin(principales, origen[1][elegidas][i[dif]])
    vecinos = np.isin(principales, origen[1][elegidas][i[z & ~dif]])
    print(
        "Estables",
        int(robusta.sum()),
        "vecinos",
        int(vecinos.sum()),
        "con desacuerdo",
        int(error.sum()),
    )
    np.savez_compressed(
        cache / "estabilidad.npz",
        k=k,
        ids=ids,
        minimo=minimo,
        maximo=maximo,
        central=central,
        robusta=robusta,
        vecinos=vecinos,
        error=error,
    )


if __name__ == "__main__":
    ensayar(*(Path(p) for p in sys.argv[1:]))
