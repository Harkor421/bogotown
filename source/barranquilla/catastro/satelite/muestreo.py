"""Ensayo de medianas interiores en las huellas del distrito."""

import pathlib
import sys

import numpy as np
import shapely as s
from pyproj import Transformer

from leer_altura import lectura

RES = 2
ESTE = 511000
NORTE = 1226000
PRESENCIA = 0.60


def mosaic(cache, distrito):
    cubo = np.full((2, 10500, 8500), -99, dtype=np.float16)
    conflicto = 0
    for nombre, x, z, i, b in lectura(cache, distrito, RES, True):
        c, r = int((x - ESTE) / RES), int((NORTE - z) / RES)
        rr = slice(max(0, r), min(r + 512, cubo.shape[1]))
        cc = slice(max(0, c), min(c + 512, cubo.shape[2]))
        if rr.stop <= rr.start or cc.stop <= cc.start:
            continue
        actual = cubo[i - 1, rr, cc]
        trozo = b[rr.start - r : rr.stop - r, cc.start - c : cc.stop - c]
        valido = np.isfinite(trozo) & (trozo >= 0)
        conflicto += int(np.sum((actual >= 0) & valido))
        actual[(actual < 0) & valido] = trozo[(actual < 0) & valido]
    print("Celdas duplicadas entre teselas (ambas bandas)", conflicto, flush=True)
    return cubo


from compilados import leer_edificios as edificios


def leer_edificios(datos, distrito):
    g, f = edificios(datos, distrito)
    t = Transformer.from_crs(4326, 32618, always_xy=True)

    def proy(v):
        x, y = t.transform(-74.8 + v[:, 0] / 109288, 11 - v[:, 1] / 110615)
        return np.column_stack((x - ESTE, NORTE - y)) / RES

    g = s.transform(g, proy)
    print(
        "Huellas",
        len(f),
        "únicas",
        len(np.unique(f[:, 0])),
        "sin dato",
        sum(f[:, 3:7].sum(axis=1) == 0),
    )
    return g, f


def pct(v, idx, t):
    # Valores ya ordenados por grupo.
    n = np.bincount(idx)
    fin = np.cumsum(n)
    t = np.floor((n - 1) * t).astype(int)
    return np.where(n > 0, v[np.maximum(0, fin - n + t)], np.nan)


def muestra(g, mosaico):
    salida = np.full((len(g), 9), np.nan)
    valido = s.is_valid(g) & (s.area(g) * RES**2 < 20000) & (s.area(g) * RES**2 >= 20)
    print("Contornos para muestrear", valido.sum())
    lista = np.flatnonzero(valido)
    for inicio in range(0, len(lista), 1500):
        k = lista[inicio : inicio + 1500]
        p = s.buffer(g[k], -1 / RES, join_style="mitre")
        q = np.flatnonzero(~s.is_empty(p))
        if not q.size:
            continue
        p = p[q]
        k = k[q]
        b = np.floor(s.bounds(p)).astype(int)
        dx = b[:, 2] - b[:, 0] + 1
        dy = b[:, 3] - b[:, 1] + 1
        i = np.repeat(np.arange(len(p)), dx * dy)
        pos = np.arange(len(i)) - (np.cumsum(dx * dy) - dx * dy)[i]
        x = b[i, 0] + pos % dx[i]
        y = b[i, 1] + pos // dx[i]
        s.prepare(p)
        ok = s.contains_xy(p[i], x + 0.5, y + 0.5)
        ok &= (x >= 0) & (x < mosaico.shape[2]) & (y >= 0) & (y < mosaico.shape[1])
        i, x, y = i[ok], x[ok], y[ok]
        h, c = mosaico[:, y, x].astype(float)
        salida[k, 0] = np.bincount(i, minlength=len(k))
        salida[k, 1] = np.bincount(
            i, weights=np.maximum(c, 0), minlength=len(k)
        ) / np.maximum(1, salida[k, 0])
        ok = (h >= 1) & (h <= 120) & (c >= PRESENCIA)
        if not ok.any():
            continue
        i, h, c = i[ok], h[ok], c[ok]
        sal = k[: i.max() + 1]
        orden = np.lexsort((h, i))
        salida[sal, 2] = np.bincount(i)
        for j, a in enumerate([0.1, 0.25, 0.5, 0.75, 0.9]):
            salida[sal, 3 + j] = pct(h[orden], i[orden], a)
        salida[sal, 8] = np.bincount(i, weights=c) / np.maximum(1, np.bincount(i))
    return salida


def ejecutar(datos, distrito, cache):
    g, f = leer_edificios(datos, distrito)
    a = mosaic(cache, distrito)
    print("Mosaico abierto", a.shape)
    m = muestra(g, a)
    np.savez_compressed(cache / "ensayo.npz", f=f, m=m, area=s.area(g) * 4.0)


if __name__ == "__main__":
    ejecutar(*(pathlib.Path(v) for v in sys.argv[1:]))
