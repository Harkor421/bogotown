"""Lee solo las bandas de altura y presencia de los recortes de Barranquilla."""

import numpy as np
import tifffile

from mosaicos import mosaicos, obtener


def recortes(cache, distrito, resolucion):
    for url, x, z, dx, dz, (x0, z0, x1, z1) in mosaicos(cache, distrito):
        archivo = cache / url.split("/")[-1]
        obtener(url, archivo, (0, 262143))
        with tifffile.TiffFile(archivo) as tif:
            ancho = round(12500 / resolucion)
            pg = next(p for p in tif.pages if p.shape == (3, ancho, ancho))
            assert pg.tilewidth == pg.tilelength == 512 and pg.planarconfig == 2
            largo = int(np.ceil(ancho / 512))
            bandas = largo * largo
            filas = np.arange(largo)
            ys, zs = x + filas * 512 * resolucion, z - filas * 512 * resolucion
            ix = np.flatnonzero((ys <= x1) & (ys + 512 * resolucion >= x0))
            iy = np.flatnonzero((zs >= z0) & (zs - 512 * resolucion <= z1))
            if not ix.size or not iy.size:
                continue
            bloques = []
            for i in [1, 2]:
                for r in iy:
                    for c in ix:
                        indice = int(i * bandas + r * largo + c)
                        a = pg.dataoffsets[indice]
                        b = a + pg.databytecounts[indice] - 1
                        if pg.databytecounts[indice] > 1300:
                            bloques.append((a, b, indice, i, r, c))
            secciones = []
            for a, b, *otros in sorted(bloques):
                if (
                    secciones
                    and a - secciones[-1][1] <= 150000
                    and b - secciones[-1][0] < 12000000
                ):
                    secciones[-1][1] = b
                else:
                    secciones.append([a, b])
            yield url, x, z, pg, ancho, bloques, secciones


def lectura(cache, distrito, resolucion, descargar=False):
    total = 0
    rangos = 0
    for url, x, z, pg, ancho, bloques, secciones in recortes(
        cache, distrito, resolucion
    ):
        n = sum(b - a + 1 for a, b in secciones)
        nombre = url.split("/")[-1]
        print(nombre, len(bloques), len(secciones), round(n / 1e6, 3), flush=True)
        total += n
        rangos += len(secciones)
        if not descargar:
            continue
        for a, b in secciones:
            contenido = obtener(url, cache / f"{nombre}_{a}_{b}.bloque", (a, b))
            for u, v, indice, i, r, c in bloques:
                if u < a or v > b:
                    continue
                d, _, _ = pg.decode(contenido[u - a : v - a + 1], indice)
                yield (
                    nombre,
                    x + c * 512 * resolucion,
                    z - r * 512 * resolucion,
                    i,
                    d.reshape(512, 512),
                )
    print("bytes y rangos", total, rangos, flush=True)
