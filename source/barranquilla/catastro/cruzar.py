"""Índices de intersección por piso y edificio para auditar asociaciones adicionales."""

import hashlib
import json
import pathlib
import sys

import numpy as np
import shapely as s
from complemento import rasante
from contrastar_plantas import leer_unidades
from vincular_pisos import leer_catastro

from compilados import leer_edificios


def leer_primero(carpeta):
    fuente = json.loads((carpeta / "fuente.json").read_bytes())
    assert (
        fuente["filtro"]
        == "estado_unidad_construccion=1 AND tipo_planta='Piso' AND planta_ubicacion=1"
    )
    huella = hashlib.sha256()
    n = 0
    bloques = []
    for path in sorted(carpeta.glob("*.geojson")):
        data = path.read_bytes()
        huella.update(data)
        fs = json.loads(data)["features"]
        n += len(fs)
        assert all(f["properties"]["planta_ubicacion"] == 1 for f in fs)
        if any(not f["geometry"] for f in fs):
            data = json.dumps(
                {
                    "type": "FeatureCollection",
                    "features": [f for f in fs if f["geometry"]],
                }
            )
        g = s.get_parts(s.from_geojson(data))
        bloques.append(
            s.transform(g, lambda xy: (xy - [-74.8, 11]) * [109288, -110615])
        )
    assert huella.hexdigest() == fuente["sha256"] and n == fuente["cantidad"]
    g = np.concatenate(bloques)
    return g[s.is_valid(g) & (s.area(g) >= 8)], fuente


def proporciones(base, medidas, niveles, limite=6):
    areas = s.area(base)
    # Se reserva la última columna como grupo de niveles >= límite, salvo si es 1.
    limite = int(limite)
    n = np.minimum(niveles, limite)
    out = np.zeros((len(base), limite), np.float32)
    t = s.STRtree(medidas)
    for a in range(0, len(base), 3500):
        i, j = t.query(base[a : a + 3500])
        i += a
        validas = np.flatnonzero(s.intersects(base[i], medidas[j]))
        i = i[validas]
        j = j[validas]
        g = s.intersection(base[i], medidas[j])
        u = s.area(g)
        v = u > 0.025
        cl = i[v] * limite + n[j[v]] - 1
        order = np.argsort(cl)
        clave, start, cnt = np.unique(cl[order], return_index=True, return_counts=True)
        trozos = g[v][order]
        m = u[v][order][start]
        for k in np.flatnonzero(cnt > 1):
            m[k] = s.union_all(trozos[start[k] : start[k] + cnt[k]]).area
        out[clave // limite, clave % limite] = m / areas[clave // limite]
    return out


def cruzar(datos, distrito, catastro, superiores, primeras, cache):
    cache.mkdir(parents=True, exist_ok=True)
    g, f = leer_edificios(datos, distrito)
    # Para comparar se conservan los edificios con niveles explícitos de OSM.
    a = s.area(g)
    validas = s.is_valid(g) & (a >= 24) & (a <= 5000) & (f[:, 5] + f[:, 6] == 0)
    k = np.flatnonzero(validas)
    g = g[k]
    meta = {}
    out = {"k": k, "area": a[k], "f": f[k]}
    print("Huellas aptas", len(k), flush=True)
    c, ids, n, h = leer_catastro(catastro)
    v = np.isin(ids, rasante(catastro))
    print("Construcciones convencionales", sum(v), flush=True)
    # Se cuentan solo coincidencias con construcción convencional en rasante.
    out["oficial"] = proporciones(g, c[v], n[v], 40)
    meta["capa_310"] = h["capa"]
    meta["sha256_310"] = h["sha256"]
    del c, n, ids
    un, plantas, h = leer_unidades(superiores)
    print("Unidades sobre primera planta", len(un), flush=True)
    out["arriba"] = proporciones(g, un, plantas, 40)
    meta["capa_305"] = h["capa"]
    meta["sha256_305_superiores"] = h["sha256"]
    del un, plantas
    g1, h = leer_primero(primeras)
    print("Primer piso", len(g1), flush=True)
    out["primero"] = proporciones(g, g1, np.ones(len(g1), dtype=int), 1)[:, 0]
    meta["sha256_305_primero"] = h["sha256"]
    meta["unidades_primera_vigentes"] = h["cantidad"]
    meta["primera_validas"] = len(g1)
    np.savez_compressed(cache / "cruce_305.npz", **out)
    (cache / "cruce_305.json").write_text(json.dumps(meta))


if __name__ == "__main__":
    cruzar(*(pathlib.Path(a) for a in sys.argv[1:]))
