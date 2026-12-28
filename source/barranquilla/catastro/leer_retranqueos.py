"""Asocia unidades altas (305) con contornos del juego y construcciones (310).
La salida intermedia se usa solo para análisis. No contiene domicilios ni titulares.
"""
from pathlib import Path
import gzip, hashlib, json, sys
import numpy as np
import shapely as s
from compilados import leer_edificios
from cruzar import leer_primero
from complemento import rasante
from contrastar_plantas import leer_unidades
from vincular_pisos import leer_catastro


def intersecciones(muros, unidades, niveles, ids, nombre, carpeta):
    # Distribuir cada unidad según el área que realmente cae dentro de la planta.
    # El vínculo se descarta después si el área de fuera es demasiado grande.
    indice = s.STRtree(unidades)
    registros, formas = [], []
    for k in range(0, len(muros), 6000):
        i, j = indice.query(muros[k:k+6000], predicate='intersects')
        i += k
        piezas = s.intersection(muros[i], unidades[j])
        areas = s.area(piezas)
        a = np.flatnonzero(areas > 1.5)
        idx = j[a]
        registros.append(np.column_stack((i[a], niveles[idx], areas[a], s.area(unidades[idx]), ids[idx])))
        formas.extend(s.to_wkb(piezas[a]))
    filas = np.concatenate(registros)
    np.save(carpeta / (nombre+'.npy'), filas)
    with gzip.open(carpeta / (nombre+'.wkb.gz'), 'wb') as f:
        for b in formas:
            f.write(len(b).to_bytes(4, 'little') + b)
    print(nombre, len(filas), flush=True)


def calcular(datos, distrito, construcciones, altas, primeras, carpeta):
    carpeta.mkdir(parents=True, exist_ok=True)
    g, f = leer_edificios(datos, distrito)
    # Polígonos con al menos 18 m² y un nivel alto con una presencia mínima.
    validas = s.is_valid(g) & (s.area(g) >= 18) & (s.area(g) <= 15000)
    g, f = g[validas], f[validas]
    u, n, meta = leer_unidades(altas)
    i, j = s.STRtree(u).query(g, predicate='intersects')
    v = s.area(s.intersection(g[i], u[j]))
    idx = np.unique(i[v > 6])
    g, f = g[idx], f[idx]
    print('Posibles plantas superiores', len(f), flush=True)
    # Un índice de trabajo identifica la unidad únicamente en esta instantánea.
    intersecciones(g, u, n, np.arange(len(n)), 'unidades', carpeta)
    del u, i, j, v
    cat, ids, pisos, fuente = leer_catastro(construcciones)
    k = np.isin(ids, rasante(construcciones))
    intersecciones(g, cat[k], pisos[k], ids[k], 'catastro', carpeta)
    del cat, ids, pisos
    primera, origen = leer_primero(primeras)
    intersecciones(g, primera, np.ones(len(primera)), np.arange(len(primera)), 'base', carpeta)
    np.save(carpeta / 'lotes.npy', f)
    with gzip.open(carpeta / 'lotes.wkb.gz','wb') as salida:
        for b in s.to_wkb(g):
            salida.write(len(b).to_bytes(4, 'little') + b)
    resumen = {'sha256_305':meta['sha256'], 'sha256_primera':origen['sha256'], 'sha256_310':fuente['sha256'],
               'sha256_distrito':hashlib.sha256(distrito.read_bytes()).hexdigest(),
               'edificios_con_unidades_proximas':len(f)}
    (carpeta / 'fuentes.json').write_text(json.dumps(resumen))


if __name__ == '__main__':
    calcular(*(Path(a) for a in sys.argv[1:]))
