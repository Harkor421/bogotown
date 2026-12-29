"""Contrasta los anillos de ipanema.js con 105, 305, 310, 315 y la relación 1.

Requiere NumPy y Shapely >= 2.1. Los argumentos se detallan en IPANEMA.md.
No hace peticiones de red ni modifica archivos.
"""
import json
from pathlib import Path
import sys

import numpy as np
import shapely as s

javascript, f310, f305, f315, f105, rel = map(Path, sys.argv[1:])


def features(ruta):
    return {f["properties"]["objectid"]: f for f in json.loads(ruta.read_text())["features"]}


def forma(f):
    return s.transform(s.from_geojson(json.dumps(f["geometry"])),
                       lambda p: (p - [-74.8, 11]) * [109288, -110615])


edificios = features(f310)
unidades = features(f305)
predio = forma(features(f315)[16608])
placas = features(f105)
assert 1014 < predio.area < 1015
enlaces = json.loads(rel.read_text())["relatedRecordGroups"]
por_placa = {}
for g in enlaces:
    p = placas[g["objectId"]]["properties"]
    assert (p["valor_via_principal"], p["valor_via_generadora"], p["numero_predio"]) == ("48", "99", "85")
    por_placa[p["complemento"]] = g["relatedRecords"][0]["attributes"]["objectid"]
for i in range(1, 7):
    assert por_placa[f"VIV {i}"] == 217230 + i
tabla = javascript.read_text().split("of [\n [674278658,")[1].split("\n])")[0]
bloques = json.loads("[[674278658," + tabla + "]")
assert len(bloques) == 2
m1, m2 = (np.array(forma(unidades[i]).centroid.coords[0]) for i in (217232, 217235))
origen = (m1 + m2) / 2
u = (m1 - m2) / np.linalg.norm(m1 - m2)
giro = np.array([u, [-u[1], u[0]]])
huellas = []
for osm, signo, oid, anillo, puertas in bloques:
    f = edificios[oid]
    g = forma(f)
    assert f["properties"]["total_pisos"] == 2
    assert abs(g.area - 186.65) < .05 and g.difference(predio).area < .01
    assert all(g.intersection(p).area < .01 for p in huellas)
    huellas.append(g)
    r = s.orient_polygons(g.simplify(.05), exterior_cw=True)
    v = np.round((np.array(r.exterior.coords)[:-1] - origen) @ giro.T * 100).astype(int)
    start = np.flatnonzero((v == anillo[:2]).all(axis=1))[0]
    assert np.roll(v, -start, axis=0).flatten().tolist() == anillo, osm
    a = np.array(anillo).reshape(-1, 2) @ giro / 100 + origen
    area = s.Polygon(a).symmetric_difference(g).area
    assert area < .17
    viviendas = []
    for i, k, num in puertas:
        t = unidades[por_placa[f"VIV {num}"]]
        assert t["properties"]["planta_ubicacion"] == 1
        casa = forma(t)
        for j in (i,k):
            medio = s.Point((a[j] + a[(j + 1) % len(a)]) / 2)
            assert casa.boundary.distance(medio) < .031
        viviendas.append(casa)
    dif = s.union_all(viviendas).symmetric_difference(g).area
    assert dif < .18
    print(f"OSM {osm} · 310 {oid} · {g.area:.2f} m² · diferencias con 305 {dif:.3f} y con el juego {area:.3f} m²")
