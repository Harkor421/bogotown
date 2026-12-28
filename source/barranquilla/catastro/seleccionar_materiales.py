"""Selecciona unidades con contornos compatibles, evitando empates antes de consultar atributos."""

import gzip
import json
import pathlib
import sys

import numpy as np


def candidatos(cache, anterior):
    q = np.load(cache / "solape.npz")
    o, u, a, b, i, j, A = [
        q[k] for k in ["osm", "unidades", "a", "b", "i", "j", "areas"]
    ]
    previo = json.loads(gzip.decompress(anterior.read_bytes()))["osm"]
    ids_previo = [r[0] for r in previo]
    x = A / a[i]
    y = A / b[j]
    iou = A / (a[i] + b[j] - A)
    otro = np.bincount(i, weights=x, minlength=len(a))[i] - x
    rival = np.bincount(j, weights=y, minlength=len(b))[j] - y
    tam = (a[i] >= 24) & (a[i] <= 1200)
    directo = (
        tam
        & (x >= 0.65)
        & (y >= 0.65)
        & (otro <= 0.10)
        & (rival <= 0.10)
        & (iou >= 0.58)
    )
    # En varias unidades se comprueba la unión exacta en la etapa posterior.
    pieza = tam & (x >= 0.10) & (y >= 0.70) & (rival <= 0.10)
    cnt = np.bincount(i[pieza], minlength=len(a))
    apoyo = np.bincount(i[pieza], weights=x[pieza], minlength=len(a))
    restos = np.bincount(i[~pieza], weights=x[~pieza], minlength=len(a))
    varias = (
        (cnt >= 2) & (cnt <= 4) & (apoyo >= 0.75) & (apoyo <= 1.015) & (restos <= 0.06)
    )
    p = np.flatnonzero(pieza & varias[i] & ~np.isin(o[i], ids_previo))
    idx = np.flatnonzero(directo)
    assert len(np.unique(i[idx])) == len(idx) == len(np.unique(j[idx]))
    assert set(i[idx]).isdisjoint(i[p])
    elegidos = np.concatenate((idx, p))
    assert len(np.unique(j[elegidos])) == len(elegidos)
    salida = {}
    for k in elegidos:
        salida.setdefault(int(o[i[k]]), []).append(int(u[j[k]]))
    print(
        "Directas",
        len(idx),
        "múltiples",
        len(salida) - len(idx),
        "unidades",
        len(elegidos),
    )
    (cache / "candidatas.json").write_text(
        json.dumps(salida, sort_keys=True, separators=(",", ":"))
    )


if __name__ == "__main__":
    candidatos(*(pathlib.Path(p) for p in sys.argv[1:]))
