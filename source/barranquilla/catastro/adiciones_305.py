"""Identifica edificios urbanos ausentes con geometría y secuencia de pisos contrastadas."""

import csv
import gzip
import hashlib
import io
import itertools
import json
import pathlib
import sys
from collections import Counter, defaultdict

import numpy as np
import shapely as s
from complemento import caja, elegir_frentes, empaquetar, sin_contactos, sin_vias
from contrastar_plantas import agrupar, leer_unidades
from cruzar_materiales import construir
from enlaces_adiciones import enlaces
from torres_extra import RECINTOS, cargar


def comprobar(datos, origen, cache, edificios, obstaculos):
    def leer(n):
        return json.loads(gzip.decompress((datos / (n + ".bin")).read_bytes()))

    def pol(x):
        return s.Polygon(np.reshape(x, (-1, 2)))

    d = json.loads((cache / "activos.json").read_text())
    ids_prev = {40423}
    for nombre in ["complemento", "torres_extra"]:
        ids_prev.update(row[0] for lista in leer(nombre).values() for row in lista)
    ids_prev.update(oid for oid, g in d["muni"])
    aud = origen / "auditoria.csv.gz"
    if not aud.exists():
        aud = origen / "analisis/auditoria.csv.gz"
    with gzip.open(aud, "rt") as f:
        ids_prev.update(int(r["objeto_catastral"]) for r in csv.DictReader(f))
    especiales = [s.buffer(pol(w), 10) for w in d["especiales"]]
    piezas = [pol(g) for oid, g in d["muni"]] + [
        pol(g) for g in d["superiores"] + d["locales"]
    ]
    reservas = [s.Point(x, z).buffer(r) for x, z, r in RECINTOS + d["reservas"]]
    suelos = [
        pol(np.array(g) * 0.1) for oid, tipo, g, *_in in leer("suelos") if tipo >= 8
    ]
    base = leer("base")
    puntos = [
        s.Point(x * 0.1, z * 0.1)
        for n in ("palmas", "luces")
        for x, z in np.reshape(base[n], (-1, 2))
    ]
    return (
        np.concatenate((edificios, s.make_valid(piezas))),
        np.concatenate(
            (obstaculos, reservas, especiales, puntos, s.make_valid(suelos))
        ),
        ids_prev,
    )


def unidades_305(cache, carpetas, relaciones):
    necesarias = {r["objectid"] for u in relaciones.values() for r in u}
    assert len(necesarias) == sum(map(len, relaciones.values()))
    alnivel = set(json.loads((cache / "rasante305.json").read_bytes())["objectIds"])
    unidades = {}
    for carpeta in carpetas:
        for archivo in sorted(carpeta.glob("*.geojson")):
            for f in json.loads(archivo.read_bytes())["features"]:
                clave = f["properties"]["objectid"]
                if clave not in necesarias or not f["geometry"]:
                    continue
                nivel = f["properties"]["planta_ubicacion"]
                if nivel == 1 and clave not in alnivel:
                    continue
                geom = s.from_geojson(json.dumps(f["geometry"]))
                if not s.is_valid(geom):
                    continue
                geom = s.transform(
                    geom, lambda xy: (xy - [-74.8, 11]) * [109288, -110615]
                )
                assert clave not in unidades
                unidades[clave] = (nivel, geom)
    return unidades


def relacion_305(cache, primeras, superiores, g, objeto, n):
    relaciones = json.loads(
        gzip.decompress((cache / "relaciones.json.gz").read_bytes())
    )
    unidades = unidades_305(cache, (primeras, superiores), relaciones)
    print("vínculos", len(relaciones), len(unidades))
    perfil = {}
    descartes = Counter()
    for i, (contorno, oid, pisos) in enumerate(zip(g, objeto, n)):
        origen = relaciones.get(str(oid))
        if not origen:
            descartes["sin_enlace"] += 1
            continue
        if any(a["objectid"] not in unidades for a in origen):
            descartes["incompletas"] += 1
            continue
        piezas = defaultdict(list)
        clases = defaultdict(list)
        for a in origen:
            clave = a["objectid"]
            nivel, geom = unidades[clave]
            assert (
                a["planta_ubicacion"] == nivel
                and a["tipo_planta"] == "Piso"
                and a["estado_unidad_construccion"] == 1
            )
            for parte in s.get_parts(geom):
                x = contorno.intersection(parte)
                if x.area >= 0.5 and x.area >= 0.9 * parte.area:
                    piezas[nivel].append(x)
                    clases[nivel].append(clave)
        if set(piezas) != set(range(1, pisos + 1)):
            descartes["faltan_pisos"] += 1
            continue
        areas = [
            s.union_all(piezas[k]).area / contorno.area for k in range(1, pisos + 1)
        ]
        if areas[0] < 0.85 or min(areas) < 0.75:
            descartes["cobertura_insuficiente"] += 1
            continue
        if any(
            sum(p.area for p in piezas[k + 1]) / contorno.area - r > 0.01
            for k, r in enumerate(areas)
        ):
            descartes["superpuestas"] += 1
            continue
        perfil[i] = (
            [round(t, 5) for t in areas],
            [sorted(set(clases[k])) for k in range(1, pisos + 1)],
        )
    print("confirmadas", len(perfil), descartes, flush=True)
    return perfil, descartes


def compilar(
    archivo, datos, catastro, unidades, primeras, origen, distrito, cache, salida
):
    meta, edificios, ejes, anchos, clases, obstaculos, cat, ids, pisos, sobre = cargar(
        archivo, datos, catastro
    )
    p, _, t = construir(primeras, cache)
    a, n, f = leer_unidades(unidades)
    meta["fuente_primera"] = t
    meta["licencia"] = (
        "Gerencia de Gestión Catastral de Barranquilla · CC BY-SA 4.0. Comprobación sobre © colaboradores de OpenStreetMap, ODbL. Barrios POT del Distrito de Barranquilla y límite distrital del IGAC."
    )
    meta["alcance"] = (
        "Contornos de la capa 310 contrastados con las unidades de todos los pisos de la 305. Frentes orientativos, sin inferencia de marcas ni de altura métrica."
    )
    meta["sha256_superiores"] = f["sha256"]
    edificios, obstaculos, previos = comprobar(
        datos, origen, cache, edificios, obstaculos
    )
    print(len(edificios), len(obstaculos), len(previos))
    d = s.get_parts(s.from_geojson(distrito.read_bytes()))[0]
    d = s.transform(d, lambda xy: (xy - [-74.8, 11]) * [109288, -110615])
    s.prepare(d)
    g, parent = s.get_parts(cat, return_index=True)
    cant = s.get_num_geometries(cat)
    k = np.flatnonzero(
        sobre[parent]
        & ~np.isin(ids[parent], list(previos))
        & (s.area(g) >= 22)
        & (s.area(g) <= 2200)
        & (s.get_num_interior_rings(g) == 0)
        & (pisos[parent] <= 30)
        & s.contains_properly(d, g)
    )

    def stat(t, k):
        meta[t] = len(k)
        print(t, len(k), flush=True)

    stat("muestra", k)
    k = k[sin_contactos(g[k], edificios, 0.0)]
    stat("libres", k)
    k = k[sin_vias(g[k], ejes, anchos, 1.05)]
    stat("vías", k)
    k = k[sin_contactos(g[k], obstaculos, 0.8)]
    stat("usos", k)
    h = s.orient_polygons(
        s.set_precision(
            s.simplify(s.buffer(g[k], -0.16, join_style="mitre"), 0.065), 0.1
        ),
        exterior_cw=True,
    )
    ok = (
        (s.get_type_id(h) == 3)
        & ~s.is_empty(h)
        & s.is_valid(h)
        & (s.get_num_interior_rings(h) == 0)
        & (s.area(h) >= 18)
        & (s.area(h) >= 0.84 * s.area(g[k]))
        & (s.get_num_coordinates(h) >= 5)
        & (s.get_num_coordinates(h) <= 65)
        & s.contains_properly(g[k], h)
    )
    k, h = k[ok], h[ok]
    rect = np.array([caja(s.get_coordinates(x)[:-1]) for x in h])
    lados = np.linalg.norm(np.diff(rect[:, :3], axis=1), axis=2)
    i, _ = s.STRtree(cat).query(h, predicate="intersects")
    ok = (
        (np.bincount(i, minlength=len(k)) == 1)
        & (lados.min(axis=1) >= 3.3)
        & (lados.max(axis=1) <= 76)
        & (s.area(h) >= 0.48 * np.prod(lados, axis=1))
    )
    k, h, rect = k[ok], h[ok], rect[ok]
    stat("formas", k)
    f = agrupar(g[k], p, np.ones(len(p), dtype=int))
    alt = agrupar(g[k], a, n)
    i, j = s.STRtree(a).query(g[k], predicate="intersects")
    extras = np.bincount(
        i[n[j] > pisos[parent[k[i]]]],
        weights=s.area(s.intersection(a[j], g[k[i]]))[n[j] > pisos[parent[k[i]]]],
        minlength=len(k),
    )
    bajo = np.array([f.get(i, {}).get(1, 0.0) for i in range(len(k))])
    ok = (
        (bajo >= 0.85)
        & (extras < 0.5)
        & np.array(
            [
                all(alt.get(i, {}).get(r, 0) >= 0.75 for r in range(2, niv + 1))
                for i, niv in enumerate(pisos[parent[k]])
            ]
        )
    )
    k, h, rect = k[ok], h[ok], rect[ok]
    stat("validadas", k)
    objetivos = sorted(set(ids[parent[k]].tolist()))
    meta["objetos_consultados"] = len(objetivos)
    (cache / "objetivos.json").write_text(json.dumps(objetivos))
    enlaces(cache)
    perfil, descartes = relacion_305(
        cache, primeras, unidades, g[k], ids[parent[k]], pisos[parent[k]]
    )
    meta["rechazos_por_relacion"] = descartes
    meta["sha256_relacion_310_305"] = hashlib.sha256(
        gzip.decompress((cache / "relaciones.json.gz").read_bytes())
    ).hexdigest()
    salida.mkdir(parents=True, exist_ok=True)
    terminar(
        h,
        rect,
        g[k],
        ids[parent[k]],
        pisos[parent[k]],
        cant[parent[k]],
        edificios,
        ejes,
        anchos,
        clases,
        obstaculos,
        perfil,
        meta,
        cache,
        distrito,
        salida,
    )


def cajas_orientadas(xzwd):
    x, z, w, d, a = xzwd.T
    u = np.stack((np.cos(a), -np.sin(a)), axis=1) * w[:, None] * 0.5
    v = np.stack((np.sin(a), np.cos(a)), axis=1) * d[:, None] * 0.5
    centro = np.column_stack((x, z))
    return s.polygons(
        np.stack(
            [centro - u - v, centro - u + v, centro + u + v, centro + u - v], axis=1
        )
    )


def voladizos(aleros):
    p = aleros[:, :2]
    q = aleros[:, 2:4]
    v = (q - p)[:, ::-1] * [-1, 1]
    largo = np.linalg.norm(v, axis=1)
    assert (largo > 0.01).all()
    ext = v * (aleros[:, 4] / largo)[:, None]
    return s.polygons(np.stack((p, q, q + ext, p + ext), axis=1))


def sombra(formas, frentes, n):
    aleros = []
    for h, i, piso in zip(formas, frentes, n):
        puntos = s.get_coordinates(h)
        aleros.append([*puntos[i], *puntos[i + 1], 0.65 if piso > 4 else 0.43])
    return voladizos(np.array(aleros))


def sin_vecinas(formas, otras, margen):
    i, j = s.STRtree(otras).query(formas, predicate="dwithin", distance=margen)
    ok = np.ones(len(formas), bool)
    ok[i[i != j]] = False
    return ok


def frentes_internos(h, edificios, ejes, clases):
    via = ejes[clases <= 4]
    red = s.STRtree(via)
    cerca = red.nearest(s.centroid(h))
    # Solo se admite un paño exterior de al menos 2,7 m orientado a la vía
    # más próxima con al menos seis metros libres en el centro de la pared.
    candidatos = []
    origen = []
    for k, r in enumerate(h):
        p = s.get_coordinates(r)
        for j, (a, b) in enumerate(itertools.pairwise(p)):
            v = b - a
            l = np.linalg.norm(v)
            if l < 2.7:
                continue
            u = v[::-1] * [-1, 1] / l
            centro = (a + b) * 0.5
            meta = s.get_coordinates(s.shortest_line(s.Point(centro), via[cerca[k]]))[
                -1
            ]
            d = meta - centro
            distancia = np.linalg.norm(d)
            orientacion = u @ d / distancia
            if orientacion < 0.45 or distancia > 75:
                continue
            salida = s.LineString([centro + u * 0.35, centro + u * 6])
            candidatos.append(salida)
            origen.append((k, j, orientacion + min(l, 16) / 40 - distancia / 150))
    libre = sin_contactos(np.array(candidatos), edificios, 0.3) & sin_contactos(
        np.array(candidatos), h, 0.30
    )
    resultado = {}
    for t in np.argsort([-x[2] for x in origen], kind="stable"):
        if libre[t]:
            k, j, _ = origen[t]
            resultado.setdefault(k, j)
    return resultado


def terminar(
    h,
    rect,
    g,
    oid,
    n,
    tot,
    edificios,
    ejes,
    anchos,
    clases,
    obstaculos,
    perfil,
    meta,
    cache,
    distrito,
    salida,
):
    h = s.set_precision(h, 0.0)
    barrio = distrito.parent / "barrios.geojson"
    barrios = s.get_parts(s.from_geojson(barrio.read_bytes()))
    nombres = [
        f["properties"]["nombre"] for f in json.loads(barrio.read_bytes())["features"]
    ]
    centro = np.round((rect[:, 0] + rect[:, 2]) * 5) * 0.1
    i, j = s.STRtree(barrios).query(
        s.points(centro / [109288, -110615] + [-74.8, 11]), predicate="covered_by"
    )
    barrios_por_fila = {k: nombres[b] for k, b in zip(i, j)}
    ok = (
        np.isin(np.arange(len(h)), list(perfil))
        & (tot == 1)
        & (np.bincount(i, minlength=len(h)) == 1)
    )
    ok &= s.contains(h, s.points(centro))
    ok &= (n < 5) | (
        (s.area(h) >= 100)
        & (np.linalg.norm(np.diff(rect[:, :3], axis=1), axis=2).min(axis=1) >= 7.25)
    )
    meta["en_barrio_y_sin_fragmentos"] = int(ok.sum())
    print("En barrios y centro interior", int(ok.sum()))
    # Los cuerpos actuales ya se protegieron antes de estrechar el polígono.
    # Se vuelven a contrastar en decímetros, junto con salientes y siluetas.
    aleros = np.fromfile(cache / "activos.json.aleros", dtype=np.float64).reshape(-1, 5)
    aleros[:, :4] *= 0.1
    xx = s.STRtree(h).query(
        s.points((aleros[:, :2] + aleros[:, 2:4]) * 0.5),
        predicate="dwithin",
        distance=np.linalg.norm(aleros[:, :2] - aleros[:, 2:4], axis=1) * 0.5 + 3.0,
    )
    viejos = voladizos(aleros[np.unique(xx[0])])
    sombras = cajas_orientadas(
        np.fromfile(cache / "activos.json.cajas", dtype=np.float64).reshape(-1, 5)
    )
    existentes = np.concatenate((edificios, viejos, sombras))
    ok &= (
        sin_contactos(h, edificios, 0.35)
        & sin_contactos(h, viejos, 0.075)
        & sin_contactos(h, sombras, 0.08)
    )
    ok &= sin_vias(h, ejes, anchos, 1.25) & sin_contactos(h, obstaculos, 1.0)
    meta["cuerpos_separados"] = int(ok.sum())
    t = np.flatnonzero(ok)
    print("Cuerpos libres", len(t))
    directos, lados = elegir_frentes(h[t], edificios, ejes, anchos, clases)
    vias = dict(zip(t[directos].tolist(), lados.tolist()))
    interiores = frentes_internos(h[t], edificios, ejes, clases)
    frentes = {t[i]: v for i, v in interiores.items()} | vias
    meta["directos_preliminares"] = len(vias)
    k = np.array(sorted(frentes))
    bordes = np.array([frentes[q] for q in k])
    sal = sombra(h[k], bordes, n[k])
    ok = (
        sin_contactos(sal, existentes, 0.06)
        & sin_contactos(sal, obstaculos, 0.15)
        & sin_vias(sal, ejes, anchos, 0.65)
    )
    ok &= sin_vecinas(sal, h[k], 0.075) & sin_vecinas(sal, sal, 0.05)
    print("Sin conflicto de salientes", int(ok.sum()), len(k))
    k = k[ok]
    bordes = bordes[ok]
    # El juego usa rectángulos en las vistas lejanas solo en edificios altos o anchos.
    b = empaquetar(k, h[k], rect[k], oid, n, bordes)
    filas = {
        row[0]: row
        for lista in json.loads(gzip.decompress(b)).values()
        for row in lista
    }
    limites = np.array([filas[oid[q]][2:7] for q in k]) * [
        0.1,
        0.1,
        0.1,
        0.1,
        np.pi / 256,
    ]
    cajas = cajas_orientadas(limites)
    lejanas = (n[k] >= 4) | (limites[:, 2] >= 21)
    validas = (
        sin_contactos(cajas, existentes, 0.05)
        & sin_vias(cajas, ejes, anchos, 0.05)
        & sin_contactos(cajas, obstaculos, 0.05)
    )
    validas &= sin_vecinas(cajas, h[k], 0.05)
    i, j = s.STRtree(cajas).query(cajas, predicate="intersects")
    validas[i[(i != j) & lejanas[j]]] = False
    ok = ~lejanas | validas
    k = k[ok]
    bordes = bordes[ok]
    b = empaquetar(k, h[k], rect[k], oid, n, bordes)
    print(
        "Resultado",
        len(k),
        "directas",
        sum(q in vias for q in k),
        "pisos",
        Counter(n[k].tolist()),
        "barrios",
        Counter(barrios_por_fila[q] for q in k).most_common(8),
    )
    filas = {
        row[0]: row
        for lista in json.loads(gzip.decompress(b)).values()
        for row in lista
    }
    auditoria = io.StringIO()
    w = csv.writer(auditoria, lineterminator="\n")
    w.writerow(
        [
            "objeto_310",
            "pisos",
            "barrio",
            "frente",
            "cobertura_por_piso",
            "unidades_305_por_piso",
        ]
    )
    for q in k:
        areas, grupos = perfil[q]
        w.writerow(
            [
                oid[q],
                n[q],
                barrios_por_fila[q],
                "directo" if q in vias else "espacio_interior",
                json.dumps(areas, separators=(",", ":")),
                json.dumps(grupos, separators=(",", ":")),
            ]
        )
    audit = auditoria.getvalue().encode()
    revisar(
        b, g, k, n, oid, perfil, existentes, edificios, ejes, anchos, obstaculos, meta
    )
    (salida / "auditoria_adiciones_305.csv.gz").write_bytes(
        gzip.compress(audit, mtime=0)
    )
    (salida / "adiciones_305.bin").write_bytes(b)
    meta.update(
        volumenes=len(k),
        barrios_con_nombre=len({barrios_por_fila[q] for q in k if barrios_por_fila[q]}),
        sin_nombre_pot=sum(not barrios_por_fila[q] for q in k),
        pisos=Counter(n[k].tolist()),
        directas=sum(q in vias for q in k),
        bytes_gzip=len(b),
        sha256_auditoria=hashlib.sha256(audit).hexdigest(),
        sha256_json=hashlib.sha256(gzip.decompress(b)).hexdigest(),
    )
    (salida / "diagnostico_adiciones_305.json").write_text(
        json.dumps(meta, ensure_ascii=False, indent=2) + "\n"
    )


def revisar(
    b, g, k, n, oid, perfil, existentes, edificios, ejes, anchos, obstaculos, meta
):
    detalle = {}
    ids = {int(oid[t]): t for t in k}
    assert len(ids) == len(k)
    tabla = json.loads(gzip.decompress(b))
    formas = []
    cajas = []
    lados = []
    alturas = []
    indices = []
    vistos = set()
    unidades = set()
    for celda, filas in tabla.items():
        for clave, pisos, x, z, w, d, ang, frente, pt in filas:
            assert clave not in vistos and clave in ids
            vistos.add(clave)
            ix = ids[clave]
            assert 1 <= pisos == n[ix] and 0 <= ang < 256 and 32 <= w <= d <= 761
            assert x // 2560 * 1000 + z // 2560 == int(celda)
            assert len(pt) % 2 == 0 and 0 <= frente < len(pt) // 2 <= 64
            v = np.array(pt).reshape(-1, 2)
            assert (
                v[:, 0] * np.roll(v[:, 1], -1) - v[:, 1] * np.roll(v[:, 0], -1)
            ).sum() < 0
            r = s.Polygon(v * 0.1)
            assert r.is_valid and s.contains_properly(g[ix], r)
            assert r.contains(s.Point(x * 0.1, z * 0.1))
            assert np.linalg.norm(v[frente] - v[(frente + 1) % len(v)]) >= 26.999
            centros = v - [x, z]
            t = ang * np.pi / 256
            assert np.max(np.abs(centros @ [np.cos(t), -np.sin(t)])) <= w * 0.5 + 4
            assert np.max(np.abs(centros @ [np.sin(t), np.cos(t)])) <= d * 0.5 + 4
            coberturas, incidencias = perfil[ix]
            assert (
                len(coberturas) == len(incidencias) == pisos
                and coberturas[0] >= 0.85
                and min(coberturas) >= 0.75
            )
            for lista in incidencias:
                assert lista and unidades.isdisjoint(lista)
                unidades.update(lista)
            formas.append(r)
            cajas.append([x * 0.1, z * 0.1, w * 0.1, d * 0.1, t])
            lados.append(frente)
            alturas.append(pisos)
            indices.append(ix)
    assert len(vistos) == len(k)
    formas = np.array(formas)
    lados = np.array(lados)
    alturas = np.array(alturas)
    cajas = np.array(cajas)
    ext = sombra(formas, lados, alturas)
    assert sin_contactos(formas, existentes, 0.07).all()
    assert sin_contactos(formas, edificios, 0.35).all()
    assert sin_contactos(ext, existentes, 0.06).all()
    assert (
        sin_contactos(formas, obstaculos, 1.0).all()
        and sin_contactos(ext, obstaculos, 0.15).all()
    )
    assert (
        sin_vias(formas, ejes, anchos, 1.25).all()
        and sin_vias(ext, ejes, anchos, 0.65).all()
    )
    assert (
        sin_vecinas(formas, formas, 0.0).all()
        and sin_vecinas(ext, formas, 0.075).all()
        and sin_vecinas(ext, ext, 0.05).all()
    )
    lejos = (alturas >= 4) | (cajas[:, 2] >= 21)
    volumen = cajas_orientadas(cajas)
    assert (
        sin_contactos(volumen[lejos], existentes, 0.05).all()
        and sin_vias(volumen[lejos], ejes, anchos, 0.05).all()
    )
    assert (
        sin_vecinas(volumen, formas, 0.05)[lejos].all()
        and sin_vecinas(volumen[lejos], volumen[lejos], 0.0).all()
    )
    assert sin_contactos(volumen[lejos], obstaculos, 0.05).all()
    puntos = s.centroid(formas)
    t = s.STRtree(edificios)
    dis = s.distance(formas, edificios[t.nearest(formas)])
    radio = s.distance(puntos, edificios[t.nearest(puntos)])
    i, j = s.STRtree(ejes).query(formas, predicate="dwithin", distance=95.0)
    distancia = s.distance(formas[i], ejes[j]) - anchos[j]
    assert distancia.min() > 1.25
    detalle["celdas"] = len(tabla)
    detalle["unidades_305"] = len(unidades)
    detalle["superficie_total_m2"] = round(float(s.area(formas).sum()), 2)
    detalle["areas_min_mediana_max_m2"] = (
        np.percentile(s.area(formas), [0, 50, 100]).round(2).tolist()
    )
    detalle["distancia_minima_cuerpo_anterior_m"] = round(float(dis.min()), 4)
    detalle["distancia_minima_borde_vial_m"] = round(float(distancia.min()), 4)
    detalle["centros_a_mas_de_10_m_de_huella_anterior"] = int((radio > 10).sum())
    detalle["centros_a_mas_de_20_m_de_huella_anterior"] = int((radio > 20).sum())
    detalle["fraccion_cubierta_primer_piso"] = (
        np.percentile([perfil[ix][0][0] for ix in indices], [0, 50, 100])
        .round(5)
        .tolist()
    )
    detalle["minima_cobertura_de_planta"] = min(min(perfil[ix][0]) for ix in indices)
    meta["validacion"] = detalle
    print(detalle)


if __name__ == "__main__":
    compilar(*(pathlib.Path(v) for v in sys.argv[1:]))
