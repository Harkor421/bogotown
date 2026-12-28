"""Compara la superposición simultánea de las capas 310 y 305 en huellas de OSM."""

import gzip
import hashlib
import json
import sys
from pathlib import Path

import numpy as np
import shapely as s
from compilados import leer_edificios
from uso import clasificar


def sha(b):
    return hashlib.sha256(b).hexdigest()


def capa(carpeta, columna, rasante=None):
    meta = json.loads((carpeta / "fuente.json").read_bytes())
    prefijo = meta["capa"].split("/")[-1]
    assert (prefijo, columna) in [("305", "planta_ubicacion"), ("310", "total_pisos")]
    hash_capa = hashlib.sha256()
    poligonos = []
    niveles = []
    ids = []
    numero = 0
    for archivo in sorted(carpeta.glob("*.geojson")):
        b = archivo.read_bytes()
        hash_capa.update(b)
        lista = json.loads(b)["features"]
        numero += len(lista)
        if any(not a["geometry"] for a in lista):
            lista = [a for a in lista if a["geometry"]]
            b = json.dumps({"type": "FeatureCollection", "features": lista})
        geos = s.get_parts(s.from_geojson(b))
        assert len(geos) == len(lista)
        poligonos.append(
            s.transform(geos, lambda v: (v - [-74.8, 11]) * [109288, -110615])
        )
        ids.extend(a["properties"]["objectid"] for a in lista)
        niveles.extend(a["properties"][columna] for a in lista)
    assert (
        len(set(ids)) == len(ids)
        and hash_capa.hexdigest() == meta["sha256"]
        and numero == meta["cantidad"]
    )
    g = np.concatenate(poligonos)
    id_ = np.asarray(ids)
    plantas = np.asarray(niveles)
    ok = s.is_valid(g) & (s.area(g) >= 1)
    if rasante:
        seleccion = json.loads(rasante.read_bytes())
        assert seleccion["objectIdFieldName"] == "objectid"
        elegidas = seleccion["objectIds"]
        assert len(set(elegidas)) == len(elegidas) > 0
        ok &= np.isin(id_, elegidas)
        meta["sha256_ids_rasante"] = sha(np.sort(elegidas).astype("<i8").tobytes())
    meta["validas"] = int(ok.sum())
    print("Capa", prefijo, "válidas", ok.sum(), flush=True)
    return g[ok], id_[ok], plantas[ok], meta


def planos(g):
    # Intersecciones que solo añaden un segmento o un punto no tienen superficie.
    # GEOS no admite todas las superposiciones de colecciones de dimensión mixta.
    i = ~np.isin(s.get_type_id(g), [3, 6])
    if i.any():
        g[i] = s.buffer(g[i], 0.0)
    assert np.isin(s.get_type_id(g), [3, 6]).all()
    return g


def fragmentos(huellas, capa):
    g, ids, niveles, _ = capa
    indice = s.STRtree(g)
    res = []
    for k in range(0, len(huellas), 5000):
        i, j = indice.query(huellas[k : k + 5000], predicate="intersects")
        i += k
        partes = s.intersection(huellas[i], g[j])
        m = s.area(partes)
        a = m > 0.01
        res.append((i[a], ids[j[a]], niveles[j[a]], partes[a], m[a], s.area(g[j[a]])))
    return tuple(np.concatenate(cols) for cols in zip(*res))


def juntar(n, par, elige):
    i, id_, _, pol, m, superficie = par
    indice = np.flatnonzero(elige)
    indice = indice[np.lexsort((id_[indice], -m[indice], i[indice]))]
    fila, inicio, cuenta = np.unique(i[indice], return_index=True, return_counts=True)
    geom = np.empty(n, dtype=object)
    geom[:] = s.Polygon()
    geom[fila] = pol[indice[inicio]]
    grupos = np.full(n, "", dtype=object)
    grupos[fila] = id_[indice[inicio]].astype(str)
    parte = np.zeros(n)
    parte[fila] = m[indice[inicio]]
    fuente = np.zeros(n)
    fuente[fila] = superficie[indice[inicio]]
    for t in np.flatnonzero(cuenta > 1):
        trozos = indice[inicio[t] : inicio[t] + cuenta[t]]
        geom[fila[t]] = s.union_all(pol[trozos])
        grupos[fila[t]] = ",".join(map(str, id_[trozos]))
    return planos(geom), grupos.astype(str), parte, fuente


def cubre(geom, centro, nucleo, a, an):
    return (
        s.area(geom) / a,
        s.area(s.intersection(geom, nucleo)) / an,
        s.covers(geom, centro),
    )


def preparar(datos, distrito, osm, constr, bajas, altas, rasante, cache):
    cache.mkdir(parents=True, exist_ok=True)
    meta = {}

    def binario(k):
        cad = gzip.decompress((datos / (k + ".bin")).read_bytes())
        meta["sha256_" + k] = sha(cad)
        return json.loads(cad)

    excluidos = set().union(
        *(
            set(map(int, binario(k)))
            for k in ["pisos", "pisos_bajos", "pisos_305", "retranqueos"]
        )
    )
    materiales = binario("materiales")["osm"]
    g, f = leer_edificios(datos, distrito)
    meta["sha256_distrito"] = sha(distrito.read_bytes())
    area = s.area(g)
    ids = f[:, 0].astype(np.int64)
    assert len(np.unique(ids)) == len(ids)
    disponible = ~np.isin(ids, list(excluidos)) & (f[:, 3:5].sum(axis=1) == 0)
    meta["sin_informacion_inicial"] = int(disponible.sum())
    ok = (
        (disponible | (f[:, 3] > 0))
        & s.is_valid(g)
        & (area >= 11)
        & (area <= 600)
        & (f[:, 9] >= 2.6)
        & (f[:, 10] <= 46)
    )
    f = f[ok]
    g = g[ok]
    ids = ids[ok]
    disponible = disponible[ok]
    area = area[ok]
    genericas = clasificar(osm, ids, f[:, 1], f[:, 2])
    usos = {}
    reservados = []
    h = hashlib.sha256()
    for linea in osm.open("rb"):
        h.update(linea)
        clave, t, _ = json.loads(linea)
        if t.get("building"):
            usos[clave] = t["building"]
        if (
            t.get("height")
            or t.get("building:levels")
            or t.get("building:levels:underground")
            or t.get("min_height")
            or t.get("building:min_level")
        ):
            reservados.append(clave)
    meta["sha256_extracto"] = h.hexdigest()
    centro = s.centroid(g)
    nucleo = s.buffer(g, -0.9, join_style="mitre")
    area_n = s.area(nucleo)
    compacto = area / (f[:, 9] * f[:, 10])
    validas = s.contains(g, centro) & (area_n > 1) & (s.get_num_geometries(nucleo) == 1)
    print("Huellas potenciales", len(ids), "nucleo valido", validas.sum(), flush=True)
    area_n = np.maximum(area_n, 1)
    out = {
        "ids": ids,
        "f": f,
        "a": area,
        "libre": disponible & ~np.isin(ids, reservados),
        "uso": np.asarray([usos.get(k, "") for k in ids]),
        "general": genericas & (f[:, 8] == 0),
        "an": area_n,
        "compacto": compacto,
        "validas": validas,
        "mat": np.isin(ids, np.asarray(materiales)[:, 0]),
    }
    n = len(g)

    def procesar(carpeta, atributo, enrasante, nombre):
        fuente = capa(carpeta, atributo, enrasante)
        meta[nombre] = fuente[3]
        return fragmentos(g, fuente)

    def medidas(k, par, test):
        geom, claves, pieza, fuente = juntar(n, par, test)
        out[k + "_ids"] = claves
        out[k + "_pieza"] = pieza / area
        out[k + "_fuente"] = fuente
        out[k], out[k + "_n"], out[k + "_c"] = cubre(geom, centro, nucleo, area, area_n)
        return geom

    inf = procesar(bajas, "planta_ubicacion", rasante, "primero")
    assert (inf[2] == 1).all()
    p1 = medidas("primera", inf, inf[2] == 1)
    del inf
    sup = procesar(altas, "planta_ubicacion", None, "superiores")
    p2 = medidas("segunda", sup, sup[2] == 2)
    p3 = medidas("mas", sup, sup[2] > 2)
    del sup
    oficial = procesar(constr, "total_pisos", constr / "rasante.json", "construccion")
    for nivel in [1, 2]:
        etiqueta = "c" + str(nivel)
        candidatos = medidas(etiqueta, oficial, oficial[2] == nivel)
        rivales = medidas("r" + str(nivel), oficial, oficial[2] != nivel)
        if nivel == 1:
            rivales = s.union(rivales, p2)
        rivales = s.union(rivales, p3)
        conjunto = planos(s.intersection(candidatos, p1))
        if nivel == 2:
            conjunto = planos(s.intersection(conjunto, p2))
        # La superficie útil está respaldada por todas las capas y no presenta contradicciones.
        soporte = planos(s.difference(conjunto, rivales))
        key = "apoyo" + str(nivel)
        out[key], out[key + "_n"], out[key + "_c"] = cubre(
            soporte, centro, nucleo, area, area_n
        )
        key = "conflicto" + str(nivel)
        out[key], out[key + "_n"], out[key + "_c"] = cubre(
            rivales, centro, nucleo, area, area_n
        )
        print(nivel, "piso(s)", sum(out["apoyo" + str(nivel)] > 0.5), flush=True)
    np.savez_compressed(cache / "nucleo.npz", **out)
    (cache / "nucleo.json").write_text(
        json.dumps(meta, ensure_ascii=False, indent=2) + "\n"
    )


if __name__ == "__main__":
    preparar(*(Path(p) for p in sys.argv[1:]))
