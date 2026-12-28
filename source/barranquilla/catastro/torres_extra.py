"""Recupera piezas catastrales separadas con altura contrastada en dos capas."""

import gzip
import hashlib
import json
import math
import pathlib
import sys
from collections import Counter, defaultdict

import numpy as np
import shapely as s

from complemento import activos, caja, elegir_frentes, rasante, sin_contactos, sin_vias
from contrastar_plantas import agrupar, leer_unidades
from vincular_pisos import leer_catastro

# Hitos adicionales y áreas de recorrido desde la última edición de complemento.py.
RECINTOS = [
    (-2193, -602, 76),
    (1620, 6007, 165),
    (1761, 6239, 180),
    (-1214, 1106, 200),
    (-655, -646, 59),
    (-943, -849, 60),
    (-1105, -796, 60),
    (-949, -953, 60),
    (106, 7643, 160),
    (-44, 311, 110),
]


def cargar(archivo, datos, catastro):
    meta = {}
    edificios, ejes, anchos, clases, obstaculos = activos(datos, archivo, meta)
    cat, ids, pisos, fuente = leer_catastro(catastro)
    sobre = np.isin(ids, rasante(catastro))
    meta["capa_310"] = fuente["capa"]
    meta["sha256_310"] = fuente["sha256"]
    return meta, edificios, ejes, anchos, clases, obstaculos, cat, ids, pisos, sobre


def incluir_anteriores(meta, datos, edificios, obstaculos):
    c = (datos / "complemento.bin").read_bytes()
    meta["sha256_complemento"] = hashlib.sha256(c).hexdigest()
    filas = [
        fila for grupo in json.loads(gzip.decompress(c)).values() for fila in grupo
    ]
    piezas = np.array([s.Polygon(np.array(f[8]).reshape(-1, 2) * 0.1) for f in filas])
    meta["edificios_primer_complemento"] = len(piezas)
    reservas = np.array([s.Point(x, z).buffer(r) for x, z, r in RECINTOS])
    return (
        np.concatenate((edificios, piezas)),
        np.concatenate((obstaculos, reservas)),
        [r[0] for r in filas],
    )


def preparar(
    cat, ids, pisos, sobre, edificios, ejes, anchos, obstaculos, previos, salida, meta
):
    distrito = s.get_parts(s.from_geojson((salida / "distrito.geojson").read_bytes()))[
        0
    ]
    distrito = s.transform(distrito, lambda xy: (xy - [-74.8, 11]) * [109288, -110615])
    s.prepare(distrito)
    g, padres = s.get_parts(cat, return_index=True)
    cuenta = s.get_num_geometries(cat)
    pieza = np.arange(1, len(g) + 1) - np.repeat(np.cumsum(cuenta) - cuenta, cuenta)
    elegible = sobre & ~np.isin(ids, [40423, *previos]) & (pisos >= 2) & (pisos <= 35)
    idx = np.flatnonzero(
        elegible[padres]
        & (s.get_num_interior_rings(g) == 0)
        & (s.area(g) >= 45)
        & (s.area(g) <= 3200)
        & s.contains_properly(distrito, g)
    )
    meta["candidatas_2_o_mas_pisos"] = len(idx)
    idx = idx[sin_contactos(g[idx], edificios, 0.70)]
    meta["separadas_edificios"] = len(idx)
    idx = idx[sin_vias(g[idx], ejes, anchos, 1.25)]
    meta["separadas_vias"] = len(idx)
    idx = idx[sin_contactos(g[idx], obstaculos, 1.0)]
    meta["separadas_obstaculos"] = len(idx)
    p = s.orient_polygons(
        s.set_precision(
            s.simplify(s.buffer(g[idx], -0.18, join_style="mitre"), 0.08), 0.1
        ),
        exterior_cw=True,
    )
    area = s.area(p)
    valido = (
        (s.get_type_id(p) == 3)
        & ~s.is_empty(p)
        & s.is_valid(p)
        & (s.get_num_interior_rings(p) == 0)
    )
    valido &= (s.get_num_coordinates(p) >= 5) & (s.get_num_coordinates(p) <= 65)
    valido &= (
        (area >= 40) & (area >= 0.86 * s.area(g[idx])) & s.contains_properly(g[idx], p)
    )
    idx, p = idx[valido], p[valido]
    i, _j = s.STRtree(g).query(p, predicate="intersects")
    valido = np.bincount(i, minlength=len(idx)) == 1
    idx, p = idx[valido], p[valido]
    rect = np.array([caja(s.get_coordinates(w)[:-1]) for w in p])
    lados = np.linalg.norm(rect[:, 1:3] - rect[:, :2], axis=2)
    valido = (
        (lados.min(axis=1) >= 4.5)
        & (lados.max(axis=1) <= 80)
        & (s.area(p) >= np.prod(lados, axis=1) * 0.55)
    )
    # En algunos conjuntos las unidades residenciales de cada planta se
    # dibujan por separado, con vacíos para pasillos y escaleras. Evitar
    # convertirlas visualmente en torres estrechas independientes.
    fragmentos = (
        (cuenta[padres[idx]] > 1)
        & (pisos[padres[idx]] >= 8)
        & ((s.area(p) < 100) | (lados.min(axis=1) < 8.0))
    )
    valido &= ~fragmentos
    idx, p, rect = idx[valido], p[valido], rect[valido]
    meta["contorno_delimitado"] = len(idx)
    return (
        g[idx],
        p,
        rect,
        ids[padres[idx]],
        pieza[idx],
        pisos[padres[idx]],
        cuenta[padres[idx]],
    )


def niveles(g, pisos, unidades, meta):
    u, altura, fuente = leer_unidades(unidades)
    meta["capa_305"] = fuente["capa"]
    meta["sha256_305"] = fuente["sha256"]
    f = agrupar(g, u, altura)
    # Rechazar capas con otros niveles superiores aunque las unidades sean
    # demasiado grandes para estar contenidas en la pieza en cuestión.
    i, j = s.STRtree(u).query(g, predicate="intersects")
    prohibido = (altura[j] > pisos[i]) & (s.area(s.intersection(g[i], u[j])) > 0.5)
    incompatibles = set(i[prohibido])
    ok = []
    for k, n in enumerate(pisos):
        v = f.get(k, {})
        secuencia = set(v) == set(range(2, n + 1))
        if (
            k not in incompatibles
            and secuencia
            and min(v.values()) >= 0.65
            and np.median(list(v.values())) >= 0.70
        ):
            ok.append(k)
    meta["todas_las_plantas_2_hasta_n_contrastadas"] = len(ok)
    return np.array(ok, dtype=int)


def codificar(p, rect, objeto, pieza, pisos, frente):
    resultado = defaultdict(list)
    for geom, r, oid, num, n, lado in zip(p, rect, objeto, pieza, pisos, frente):
        a, b = r[1] - r[0], r[2] - r[1]
        if np.linalg.norm(a) > np.linalg.norm(b):
            a, b = b, a
        angulo = round(-math.atan2(a[1], a[0]) * 256 / math.pi) % 256
        x, z = map(int, np.rint((r[0] + r[2]) * 5))
        ancho = round(np.linalg.norm(a) * 10)
        largo = round(np.linalg.norm(b) * 10)
        xy = np.rint(s.get_coordinates(geom)[:-1] * 10).astype(int).flatten().tolist()
        resultado[(x // 2560) * 1000 + z // 2560].append(
            [int(oid), int(n), x, z, ancho, largo, angulo, int(lado), xy, int(num)]
        )
    return gzip.compress(
        json.dumps(resultado, separators=(",", ":"), sort_keys=True).encode(),
        9,
        mtime=0,
    )


def validar(
    b, original, objeto, pieza, pisos, edificios, ejes, anchos, obstaculos, previos
):
    reg = json.loads(gzip.decompress(b))
    fuentes = {
        (int(oid), int(num)): (w, int(n))
        for oid, num, w, n in zip(objeto, pieza, original, pisos)
    }
    vistos = set()
    geometrias = []
    for k, filas in reg.items():
        for oid, n, x, z, w, d, a, frente, xy, num in filas:
            clave = oid, num
            assert (
                oid != 40423 and oid not in previos and num >= 1 and clave not in vistos
            )
            vistos.add(clave)
            g, npisos = fuentes[clave]
            assert (
                x // 2560 * 1000 + z // 2560 == int(k)
                and 45 <= w <= d <= 801
                and 0 <= a < 256
            )
            assert (
                2 <= n == npisos
                and len(xy) % 2 == 0
                and 0 <= frente < len(xy) // 2 <= 64
            )
            v = np.array(xy).reshape(-1, 2)
            assert (
                v[:, 0] * np.roll(v[:, 1], -1) - v[:, 1] * np.roll(v[:, 0], -1)
            ).sum() < 0
            dx, dz = v[:, 0] - x, v[:, 1] - z
            c, sn = math.cos(a * math.pi / 256), math.sin(a * math.pi / 256)
            assert np.max(np.abs(dx * c - dz * sn)) <= w * 0.5 + 4
            assert np.max(np.abs(dx * sn + dz * c)) <= d * 0.5 + 4
            p = s.Polygon(v * 0.1)
            assert p.is_valid and s.contains_properly(g, p)
            geometrias.append(p)
    assert len(vistos) == len(objeto) == len(geometrias)
    formas = np.array(geometrias)
    i, j = s.STRtree(formas).query(formas, predicate="intersects")
    assert np.all(i == j)
    assert sin_contactos(formas, edificios, 0.70).all()
    assert sin_contactos(formas, obstaculos, 1.0).all()
    assert sin_vias(formas, ejes, anchos, 1.25).all()
    return len(reg)


def generar(archivo, datos, catastro, unidades, salida):
    meta, edificios, ejes, anchos, clases, obstaculos, cat, ids, pisos, sobre = cargar(
        archivo, datos, catastro
    )
    edificios, obstaculos, previos = incluir_anteriores(
        meta, datos, edificios, obstaculos
    )
    g, p, rect, objeto, pieza, n, partes = preparar(
        cat,
        ids,
        pisos,
        sobre,
        edificios,
        ejes,
        anchos,
        obstaculos,
        previos,
        salida,
        meta,
    )
    k = niveles(g, n, unidades, meta)
    elegidos, frente = elegir_frentes(p[k], edificios, ejes, anchos, clases)
    i = k[elegidos]
    b = codificar(p[i], rect[i], objeto[i], pieza[i], n[i], frente)
    meta["celdas"] = validar(
        b, g[i], objeto[i], pieza[i], n[i], edificios, ejes, anchos, obstaculos, previos
    )
    meta["volumenes"] = len(i)
    meta["objetos_catastro_distintos"] = len(set(objeto[i]))
    meta["piezas_de_objetos_multiples"] = int(sum(partes[i] > 1))
    meta["cinco_o_mas_pisos"] = int(sum(n[i] >= 5))
    meta["pisos"] = dict(sorted(Counter(map(int, n[i])).items()))
    meta["intervalo_areas_m2"] = (
        np.percentile(s.area(p[i]), [0, 50, 100]).round(2).tolist()
    )
    meta["sha256_json"] = hashlib.sha256(gzip.decompress(b)).hexdigest()
    meta["licencia"] = (
        "Gerencia de Gestión Catastral de Barranquilla · CC BY-SA 4.0. Comparación espacial con cartografía de © colaboradores de OpenStreetMap, ODbL."
    )
    meta["alcance"] = (
        "Piezas de la capa 310, contrastadas individualmente con las plantas de la capa 305. Se excluye el complejo 40423. Las alturas métricas y las fachadas son aproximadas."
    )
    (salida / "torres_extra.bin").write_bytes(b)
    (salida / "diagnostico_torres_extra.json").write_text(
        json.dumps(meta, ensure_ascii=False, indent=2) + "\n"
    )
    print(json.dumps(meta, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    generar(*(pathlib.Path(a) for a in sys.argv[1:]))
