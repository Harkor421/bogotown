"""Valida las uniones de primeras plantas y cuantifica el respaldo geométrico del cruce."""

import json
import pathlib
import sys

import numpy as np
import shapely as s
from compilados import leer_edificios

from cruzar_materiales import construir


def unir(datos, distrito, primeras, cache):
    q = json.loads((cache / "candidatas.json").read_bytes())
    planos, atrib = leer_edificios(datos, distrito)
    busca = {int(x): i for i, x in enumerate(atrib[:, 0])}
    g, u, _ = construir(primeras, cache)
    indice = {int(x): i for i, x in enumerate(u)}
    ids = list(q)
    e = planos[[busca[int(o)] for o in ids]]
    bloques = np.array([indice[un] for o in ids for un in q[o]])
    grupo = np.repeat(np.arange(len(ids)), [len(q[o]) for o in ids])
    p = s.intersection(g[bloques], e[grupo])
    suma = np.bincount(grupo, weights=s.area(p), minlength=len(e))
    integrantes = np.bincount(grupo)
    assert len(set(bloques)) == len(bloques)
    env = s.area(e)
    origen = s.area(g[bloques])
    pisada = s.area(p)
    respaldo = suma / env
    proporcion = pisada / origen
    iou = pisada / (env[grupo] + origen - pisada)
    resultado = {}
    rechazadas = 0
    for i, osm in enumerate(ids):
        if integrantes[i] == 1:
            pos = np.searchsorted(grupo, i)
            assert respaldo[i] >= 0.65 and proporcion[pos] >= 0.65 and iou[pos] >= 0.58
            resultado[osm] = [
                round(float(respaldo[i]), 6),
                round(float(proporcion[pos]), 6),
                round(float(iou[pos]), 6),
            ]
        else:
            inicio = np.searchsorted(grupo, i)
            sl = slice(inicio, inicio + integrantes[i])
            superficie = s.union_all(p[sl]).area
            solape = (suma[i] - superficie) / env[i]
            assert np.min(proporcion[sl]) >= 0.70
            if superficie / env[i] < 0.75 or solape > 0.005:
                rechazadas += 1
                continue
            union = s.union_all(g[bloques[sl]]).area
            resultado[osm] = [
                round(float(superficie / env[i]), 6),
                round(float(np.min(proporcion[sl])), 6),
                round(float(superficie / (env[i] + union - superficie)), 6),
            ]
    print("Aceptadas", len(resultado), "rechazadas por unión", rechazadas)
    (cache / "confirmadas.json").write_text(
        json.dumps(resultado, sort_keys=True, separators=(",", ":"))
    )


if __name__ == "__main__":
    unir(*(pathlib.Path(p) for p in sys.argv[1:]))
