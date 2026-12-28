"""Contrasta todas las sustituciones a la vez con la edición previa del juego."""

import json, csv, gzip
import shapely as s
import numpy as np
from pathlib import Path

root = Path("entrega")
j = json.loads(gzip.decompress(Path("base_local.json.gz").read_bytes()))
t = json.loads((root / "conjuntos.json").read_bytes())
r = t["barcelona"] + t["tarragona"] + json.loads((root / "grupos.json").read_bytes())
original = {k for a in r for k in a["osm"]}


def poligono(xy):
    g = s.Polygon(np.array(xy).reshape(-1, 2))
    assert g.is_valid and not s.is_ccw(g.exterior)
    return g


nuevos = [
    (a["catastro"], poligono(xy))
    for a in r
    for xy in (a["huellas"] if "huellas" in a else [a["huella"]])
]
resto = [
    (
        a.get("osm") or a.get("catastro"),
        s.make_valid(s.Polygon(np.array(a["huella"]).reshape(-1, 2))),
    )
    for a in j["bloques"]
    if a.get("osm") not in original
]
vial = [
    (i, s.LineString([(x, z), (u, v)]).buffer(w * 0.5))
    for i, x, z, u, v, w, c in j["vias"]
    if c
]
for candidatos in [resto, vial]:
    tree = s.STRtree([p for i, p in candidatos])
    for catastro, p in nuevos:
        for ix in tree.query(p, predicate="intersects"):
            k, g = candidatos[ix]
            area = p.intersection(g).area
            if area > 0.01:
                print("solape", catastro, k, area)
            assert area <= 0.01
for k, (cat, p) in enumerate(nuevos):
    for otro, q in nuevos[:k]:
        assert p.intersection(q).area <= 0.01
ids = {b["osm"] for b in j["bloques"] if b.get("osm") and not b.get("pisos")}
tabla = list(csv.DictReader((root / "pisos_miramar.csv").open()))
assert len(tabla) == len(set(q["osm"] for q in tabla)) == 36
assert all(int(q["osm"]) in ids for q in tabla)
print(
    "Vías de origen",
    len(original),
    "contornos finales",
    len(nuevos),
    "pisos municipio",
    len(tabla),
    "barrio",
    sum(int(q["dentro"]) for q in tabla),
)
