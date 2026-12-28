"""Añade pisos inferidos para huellas bajas del distrito sin dato previo."""

import gzip
import hashlib
import json
import pathlib
import sys
from collections import Counter

import numpy as np

from uso import clasificar


def generar(archivo, datos, cache, salida):
    d = np.load(cache / "cruce_305.npz")
    c = d["oficial"]
    u = d["arriba"]
    f = d["f"]
    area = d["area"]
    primera = d["primero"]
    numero = c.argmax(axis=1) + 1
    cobertura = c.max(axis=1)
    rivales = c.sum(axis=1) - cobertura
    # Primera y segunda planta se comprueban por separado. Para las de
    # un piso se toma la propia primera como mínimo y mediana.
    dos = numero == 2
    segunda = u[:, 1]
    minimo = np.where(dos, np.minimum(primera, segunda), primera)
    mediana = np.where(dos, (primera + segunda) * 0.5, primera)
    superior = np.where(dos, u[:, 2:].max(axis=1), u[:, 1:].max(axis=1))
    genericas = clasificar(archivo, f[:, 0], f[:, 1], f[:, 2])
    geometria = (
        (f[:, 8] == 0)
        & (f[:, 9] >= 3.2)
        & (f[:, 9] <= 12.5)
        & (f[:, 10] <= 28)
        & (area >= 24)
        & (area <= 230)
    )
    elegir = (
        genericas
        & geometria
        & (numero <= 2)
        & (cobertura >= 0.55)
        & (primera >= 0.55)
        & (mediana >= 0.55)
        & (minimo >= 0.50)
        & (superior <= 0.075)
        & (rivales <= 0.075)
    )
    con_osm = elegir & (f[:, 3] > 0)
    diferencia = np.abs(f[con_osm, 3] - numero[con_osm])
    indices = np.flatnonzero(elegir & (f[:, 3:7].sum(axis=1) == 0))
    tabla = {int(f[k, 0]): int(numero[k]) for k in indices}
    assert len(tabla) == len(indices) > 0 and all(n in (1, 2) for n in tabla.values())
    base = json.loads(gzip.decompress((datos / "base.bin").read_bytes()))
    protegidos = {
        int(k)
        for k, v in base["fichas"].items()
        if v.get("altura") or v.get("pisos") or v.get("nombre")
    }
    for prefijo in ["pisos", "pisos_bajos"]:
        protegidos.update(
            map(
                int,
                json.loads(gzip.decompress((datos / f"{prefijo}.bin").read_bytes())),
            )
        )
    assert not protegidos.intersection(tabla)
    huella = hashlib.sha256()
    tipos = Counter()
    for linea in archivo.open("rb"):
        huella.update(linea)
        clave, t, _p = json.loads(linea)
        if clave in tabla:
            assert not (t.get("height") or t.get("building:levels"))
            tipos[t["building"]] += 1
    assert sum(tipos.values()) == len(tabla)
    b = json.dumps(tabla, sort_keys=True, separators=(",", ":")).encode()
    binario = gzip.compress(b, 9, mtime=0)
    assert {int(k): v for k, v in json.loads(gzip.decompress(binario)).items()} == tabla
    meta = json.loads((cache / "cruce_305.json").read_bytes())
    meta.update(
        sha256_extracto=huella.hexdigest(),
        sha256_json=hashlib.sha256(b).hexdigest(),
        bytes_gzip=len(binario),
        estimaciones=len(indices),
        tipos_osm=tipos,
        distribucion=dict(sorted(Counter(tabla.values()).items())),
        niveles_osm_control=len(diferencia),
        niveles_exactos=int(np.sum(diferencia == 0)),
        diferencia_maxima_un_piso=int(np.sum(diferencia <= 1)),
        mediana_superficie_primera_planta_305=round(
            float(np.median(primera[indices])), 5
        ),
        mediana_superficie_niveles_310=round(float(np.median(cobertura[indices])), 5),
        metodo="Inferencia de una o dos plantas por cobertura de construcciones 310 y unidades por piso 305. No se usan valores de altura satelital.",
        licencia="Gerencia de Gestión Catastral de Barranquilla, CC BY-SA 4.0. Comparación con © colaboradores de OpenStreetMap, ODbL 1.0.",
    )
    salida.mkdir(parents=True, exist_ok=True)
    (salida / "pisos_305.bin").write_bytes(binario)
    (salida / "diagnostico_pisos_305.json").write_text(
        json.dumps(meta, ensure_ascii=False, indent=2) + "\n"
    )
    print(meta)


if __name__ == "__main__":
    generar(*(pathlib.Path(p) for p in sys.argv[1:]))
