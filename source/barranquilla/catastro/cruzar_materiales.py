"""Identifica cruces inequívocos de plantas bajas catastrales con los contornos compilados."""

import hashlib
import json
import os
import pathlib
import subprocess
import sys

import numpy as np
import shapely as s
from compilados import leer_edificios

URL = "https://miciudad.barranquilla.gov.co/server/rest/services/catastro/datosabiertos/MapServer/305/query?where=estado_unidad_construccion%3D1%20AND%20tipo_planta%3D%27Piso%27%20AND%20planta_ubicacion%3D1%20AND%20relacion_superficie%3D%27En_Rasante%27&returnIdsOnly=true&returnGeometry=false&f=json"


def construir(primeras, cache):
    ficha = json.loads((primeras / "fuente.json").read_bytes())
    assert (
        ficha["filtro"]
        == "estado_unidad_construccion=1 AND tipo_planta='Piso' AND planta_ubicacion=1"
    )
    ids = []
    g = []
    n = 0
    h = hashlib.sha256()
    for path in sorted(primeras.glob("*.geojson")):
        b = path.read_bytes()
        h.update(b)
        fs = json.loads(b)["features"]
        n += len(fs)
        if any(not f["geometry"] for f in fs):
            fs = [f for f in fs if f["geometry"]]
            b = json.dumps({"type": "FeatureCollection", "features": fs})
        assert all(t["properties"]["planta_ubicacion"] == 1 for t in fs)
        ids.extend(t["properties"]["objectid"] for t in fs)
        u = s.get_parts(s.from_geojson(b))
        assert len(u) == len(fs)
        g.append(s.transform(u, lambda xy: (xy - [-74.8, 11]) * [109288, -110615]))
    assert (
        h.hexdigest() == ficha["sha256"]
        and n == ficha["cantidad"]
        and len(set(ids)) == len(ids)
    )
    g = np.concatenate(g)
    ids = np.array(ids)
    r = cache / "rasante305.json"
    if not r.exists() and os.environ.get("BAQ_SIN_RED") == "1":
        raise FileNotFoundError(r)
    if not r.exists():
        r.write_bytes(
            subprocess.check_output(
                ["curl", "--compressed", "-fsS", "--max-time", "90", URL]
            )
        )
    q = json.loads(r.read_bytes())
    assert q["objectIdFieldName"] == "objectid" and len(q["objectIds"]) == len(
        set(q["objectIds"])
    )
    v = np.isin(ids, q["objectIds"]) & s.is_valid(g) & (s.area(g) >= 1.0)
    ficha["en_rasante"] = len(q["objectIds"])
    ficha["validos_en_rasante"] = int(v.sum())
    ficha["sha256_rasante"] = hashlib.sha256(
        np.sort(q["objectIds"]).astype("<i8").tobytes()
    ).hexdigest()
    return g[v], ids[v], ficha


def calzar(datos, distrito, primeras, cache):
    cache.mkdir(parents=True, exist_ok=True)
    edificios, f = leer_edificios(datos, distrito)
    ids = f[:, 0].astype(np.int64)
    valido = s.is_valid(edificios) & (s.area(edificios) >= 8)
    edificios = edificios[valido]
    ids = ids[valido]
    g, u, meta = construir(primeras, cache)
    print("Edificios", len(ids), "unidades", len(u))
    a = s.area(edificios)
    b = s.area(g)
    i, j = s.STRtree(g).query(edificios)
    areas = np.zeros(len(i))
    for k in range(0, len(i), 20000):
        sl = slice(k, k + 20000)
        areas[sl] = s.area(s.intersection(edificios[i[sl]], g[j[sl]]))
    z = areas > 0.02
    i, j, areas = i[z], j[z], areas[z]
    datos_guardar = {
        "osm": ids,
        "unidades": u,
        "a": a,
        "b": b,
        "i": i,
        "j": j,
        "areas": areas,
    }
    np.savez_compressed(cache / "solape.npz", **datos_guardar)
    (cache / "solape.json").write_text(
        json.dumps(meta, indent=2, ensure_ascii=False) + "\n"
    )


if __name__ == "__main__":
    calzar(*(pathlib.Path(p) for p in sys.argv[1:]))
