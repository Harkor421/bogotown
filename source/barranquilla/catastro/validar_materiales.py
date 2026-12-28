"""Verificación local sin red de filas, sellos, dominios y destinos."""

import collections
import csv
import gzip
import hashlib
import json
import sys
from pathlib import Path

fuente = Path(sys.argv[1])
destino = Path(sys.argv[2]) if len(sys.argv) > 2 else Path("final")
meta = json.loads((destino / "diagnostico_materiales.json").read_bytes())
raw = gzip.decompress((destino / "materiales.bin").read_bytes())
assert meta["sha256"] == hashlib.sha256(raw).hexdigest()
datos = json.loads(raw)
assert set(datos) == {"osm", "catastro"}
origen = fuente / "analisis/auditoria.csv.gz"
if not origen.exists():
    origen = fuente / "auditoria.csv.gz"
with gzip.open(origen, "rt") as stream:
    cruce = {
        int(r["objeto_catastral"]): int(r["via_osm"]) for r in csv.DictReader(stream)
    }
with gzip.open(fuente / "final/complemento.bin", "rt") as stream:
    complemento = {r[0] for v in json.load(stream).values() for r in v}
assert meta["objetivo"] == len(set(cruce) | complemento)
assert meta["objetivo"] == meta["revisadas"]
altas = set()
if "ampliacion_305" in meta:
    import io

    detalle = meta["ampliacion_305"]
    auditoria = gzip.decompress(
        (destino / "auditoria_materiales_305.csv.gz").read_bytes()
    )
    assert detalle["sha256_auditoria"] == hashlib.sha256(auditoria).hexdigest()
    filas = {r[0]: r for r in datos["osm"]}
    externas = {
        k: {} for k in ("unidades_305", "caracteristicas_505", "calificaciones_535")
    }
    distribucion = collections.Counter()
    for r in csv.DictReader(io.StringIO(auditoria.decode("utf-8"))):
        idvia = int(r["via_osm"])
        assert idvia not in altas
        altas.add(idvia)
        assert filas[idvia] == [idvia, 0, int(r["muro"]), 0, int(r["revestimiento"])]
        cuenta = len(r["unidades_305"].split())
        assert 1 <= cuenta <= 4
        for nombre, id_grupo in externas.items():
            grupo = list(map(int, r[nombre].split()))
            assert len(grupo) == cuenta
            if nombre == "unidades_305":
                assert len(set(grupo)) == cuenta
            for clave in grupo:
                assert clave > 0 and id_grupo.setdefault(clave, idvia) == idvia
        simple = cuenta == 1
        distribucion["unidad_unica" if simple else "varias_unidades"] += 1
        assert (0.65 if simple else 0.75) <= float(r["cobertura_osm"]) <= 1
        assert (0.65 if simple else 0.70) <= float(r["min_cobertura_305"]) <= 1
        assert (0.58 if simple else 0) <= (float(r["iou"])) <= 1
    assert len(altas) == detalle["adicionales"]
    for k, n in distribucion.items():
        assert detalle["resultados"][k] == n
    assert (
        sum(detalle["resultados"].values()) + sum(detalle["controles_previos"].values())
        == detalle["confirmadas"]
    )
    for i, k in [(2, "muros"), (4, "cubrimiento_muros")]:
        assert (
            collections.Counter(str(filas[v][i]) for v in altas)
            == detalle["frecuencias_adicionales"][k]
        )
    anterior = {
        "osm": [r for r in datos["osm"] if r[0] not in altas],
        "catastro": datos["catastro"],
    }
    assert (
        hashlib.sha256(json.dumps(anterior, separators=(",", ":")).encode()).hexdigest()
        == detalle["sha256_anterior"]
    )
    print("Nuevas filas verificadas", len(altas))
for k, lista in datos.items():
    ids = {r[0] for r in lista}
    assert len(ids) == len(lista) == meta["conteos"][k]
    assert ids.issubset(set(cruce.values()) | altas if k == "osm" else complemento)
    assert lista == sorted(lista)
    for llave, techo, muro, reservado, acabado in lista:
        assert techo in range(7) and muro in range(6) and (acabado in range(6))
        assert reservado == 0 and (techo or muro or acabado)
for i, c in [(1, "cubierta"), (2, "muros"), (4, "cubrimiento_muros")]:
    dist = collections.Counter(str(r[i]) for celdas in datos.values() for r in celdas)
    assert dict(dist) == meta["frecuencias"][c]
    print(c, sum((v for k, v in dist.items() if k != "0")), dist)
print(
    "Total",
    meta["conteos"],
    "· Objetivos 310",
    meta["objetivo"],
    "·",
    len(raw),
    "bytes sin comprimir",
)
