"""Contrasta los anillos de villaMarisol.js con 105, 305, 310, 315 y la relación 1.

Requiere NumPy y Shapely >= 2.1. Los argumentos se detallan en VILLA_MARISOL.md.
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


def cm(g):
    r = s.orient_polygons(g.simplify(.08), exterior_cw=True)
    p = np.array(r.exterior.coords)[:-1] + [3726.1, 983.9]
    u = np.array([-.907, -.421])
    u /= np.linalg.norm(u)
    return np.round(p @ np.array([u, [-u[1], u[0]]]).T * 100).astype(int)


edificios = features(f310)
unidades = features(f305)
predio = forma(features(f315)[16135])
placas = features(f105)
assert 1426 < predio.area < 1430
enlaces = json.loads(rel.read_text())["relatedRecordGroups"]
por_placa = {}
for g in enlaces:
    p = placas[g["objectId"]]["properties"]
    assert (p["valor_via_principal"], p["valor_via_generadora"], p["numero_predio"]) == ("48", "100", "71")
    por_placa[p["complemento"]] = g["relatedRecords"][0]["attributes"]["objectid"]
for i in range(8):
    assert por_placa[f"VIV {i+1}"] == 220921 + i
for i in range(9):
    assert por_placa[f"GA {i+1}"] == 220929 + i
for i in range(220929, 220939):
    assert unidades[i]["properties"]["planta_ubicacion"] == 99
    assert 13 < forma(unidades[i]).area < 17
tabla = javascript.read_text().split("const bloques=[")[1].split("\n]")[0].strip()
filas = json.loads("[" + tabla.rstrip(",") + "]")
assert len(filas) == 4
huellas = []
for osm, oid, a, b, bajo, cuerpo, frente, fondo in filas:
    f = edificios[oid]
    g = forma(f)
    assert f["properties"]["total_pisos"] == 2
    assert abs(g.area - 180) < 1 and g.difference(predio).area < .1
    assert all(g.intersection(p).area < .01 for p in huellas)
    huellas.append(g)
    for k in [a, b, bajo]:
        assert forma(unidades[k]).difference(g).area < .15
    for planta, cod in [(g,cuerpo), (forma(unidades[bajo]),frente), (forma(unidades[b]),fondo)]:
        v = cm(planta)
        start = np.flatnonzero((v == cod[:2]).all(axis=1))[0]
        assert np.roll(v, -start, axis=0).flatten().tolist() == cod, osm
print("4 bloques, 8 viviendas, 9 enlaces a garaje y 12 anillos comprobados")
