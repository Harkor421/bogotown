"""Genera una tabla separada de pisos estimados y dos inventarios de auditoría."""

import csv
import gzip
import hashlib
import json
import sys
from collections import Counter
from pathlib import Path

import numpy as np

from seleccion_nucleo import seleccionar


def sha(cad):
    return hashlib.sha256(cad).hexdigest()


def generar(datos, osm, satelite, cache, salida):
    salida.mkdir(parents=True, exist_ok=True)
    d, q = seleccionar(cache, satelite)
    est = dict(np.load(cache / "estabilidad.npz"))
    meta = json.loads((cache / "nucleo.json").read_bytes())
    assert np.array_equal(est["k"], np.flatnonzero((q["grupos"] != "") & ~q["veto"]))
    k = est["k"]
    ids = d["ids"]
    assert np.array_equal(ids[k], est["ids"])
    f = d["f"]
    n = q["n"]
    aceptadas = est["robusta"] & ~est["error"]
    controles = f[k, 3] > 0
    uso = d["libre"][k]
    assert not (uso & controles).any()
    salida_k = k[aceptadas & uso]
    control_k = k[aceptadas & controles]
    tabla = {int(ids[j]): int(n[j]) for j in salida_k}
    assert len(tabla) == len(salida_k) > 0 and all(
        t > 0 and p in [1, 2] for t, p in tabla.items()
    )
    bruto = json.dumps(tabla, sort_keys=True, separators=(",", ":")).encode()
    binario = gzip.compress(bruto, compresslevel=9, mtime=0)
    assert {int(t): p for t, p in json.loads(gzip.decompress(binario)).items()} == tabla
    for capa in ["pisos", "pisos_bajos", "pisos_305", "retranqueos"]:
        b = gzip.decompress((datos / (capa + ".bin")).read_bytes())
        assert sha(b) == meta["sha256_" + capa]
        assert not set(tabla).intersection(map(int, json.loads(b)))
    fichas = json.loads(gzip.decompress((datos / "base.bin").read_bytes()))["fichas"]
    for k_ in tabla:
        assert not any(
            fichas.get(str(k_), {}).get(j) for j in ["nombre", "pisos", "altura"]
        )
    extracto = hashlib.sha256()
    vistas = set()
    for linea in osm.open("rb"):
        extracto.update(linea)
        clave, t, _ = json.loads(linea)
        if clave not in tabla:
            continue
        assert not any(
            t.get(i)
            for i in [
                "height",
                "building:levels",
                "building:min_level",
                "name",
                "min_height",
            ]
        )
        assert t.get("building") and clave not in vistas
        vistas.add(clave)
    assert vistas == set(tabla) and extracto.hexdigest() == meta["sha256_extracto"]

    def lista(valor):
        return str(valor).replace(",", "|")

    def escribir(nombre, tipo):
        cabecera = [
            "osm",
            "pisos_estimados",
            "grupo",
            "tipo_osm",
            "superficie_m2",
            "area_nucleo_m2",
            "fraccion_conjunta",
            "fraccion_nucleo",
            "conflicto_total",
            "conflicto_nucleo",
            "pieza_max_310",
            "unidad_max_min_305",
            "max_relacion_superficies",
            "apoyo_min_desplazamientos",
            "conflicto_max_desplazamientos",
            "construcciones_310",
            "primeras_305",
            "segundas_305",
            "construcciones_310_discrepantes",
            "pisos_305_mas_altos",
            "compartida_con_previa",
            "material_previo",
            "contraste_satelital_disponible",
        ]
        if tipo == "control":
            cabecera += ["pisos_osm", "error_absoluto"]
        seleccion = np.flatnonzero(
            aceptadas & (controles if tipo == "control" else uso)
        )
        with (salida / nombre).open("w", encoding="utf-8", newline="") as h:
            w = csv.writer(h, lineterminator="\n")
            w.writerow(cabecera)
            for b in seleccion[np.argsort(ids[k[seleccion]])]:
                j = k[b]
                mayores = d["mas_ids"][j]
                if n[j] == 1:
                    mayores = ",".join(filter(None, [d["segunda_ids"][j], mayores]))
                fracciones = [
                    q[t][j]
                    for t in [
                        "ap",
                        "interior",
                        "riv",
                        "rival_interior",
                        "piezas",
                        "unidad",
                        "relacion",
                    ]
                ] + [est[t][b] for t in ["minimo", "maximo"]]
                fila = [
                    ids[j],
                    n[j],
                    q["grupos"][j],
                    d["uso"][j],
                    round(d["a"][j], 3),
                    round(d["an"][j], 3),
                    *[round(float(x), 7) for x in fracciones],
                    lista(q["ids_310"][j]),
                    lista(d["primera_ids"][j]),
                    lista(d["segunda_ids"][j]) if n[j] == 2 else "",
                    lista(q["id_rival"][j]),
                    lista(mayores),
                    int(est["vecinos"][b]),
                    int(d["mat"][j]),
                    int(q["contraste"][j]),
                ]
                if tipo == "control":
                    fila += [int(f[j, 3]), int(abs(f[j, 3] - n[j]))]
                assert len(fila) == len(cabecera)
                w.writerow(fila)
        return sha((salida / nombre).read_bytes())

    def por_grupo(j):
        a = {}
        for grupo in ["principal", "compacta", "borde"]:
            r = j[q["grupos"][j] == grupo]
            if not len(r):
                continue
            a[grupo] = {
                "cantidad": len(r),
                "un_piso": int(np.sum(n[r] == 1)),
                "dos_pisos": int(np.sum(n[r] == 2)),
                "mediana_cobertura": round(float(np.median(q["ap"][r])), 6),
                "mediana_nucleo": round(float(np.median(q["interior"][r])), 6),
            }
            if np.all(f[r, 3] > 0):
                a[grupo]["exactas"] = int((n[r] == f[r, 3]).sum())
        return a

    comunes = Counter(int(x.split(",")[0]) for x in q["ids_310"][salida_k])
    err = np.abs(f[control_k, 3] - n[control_k])
    error_previo = np.abs(
        f[control_k, 3]
        - np.where(
            (f[control_k, 9] > 12.5) | (f[control_k, 9] * f[control_k, 10] > 130), 2, 1
        )
    )
    meta.update(
        licencia="Gerencia de Gestión Catastral de Barranquilla, capas 305 y 310, CC BY-SA 4.0. Contraste con © colaboradores de OpenStreetMap y Open Buildings 2.5D Temporal V1 de Google Research, ODbL 1.0.",
        consulta_colombia="2026-12-27",
        sha256_json=sha(bruto),
        bytes_gzip=len(binario),
        sha256_auditoria=escribir("auditoria_pisos_extra.csv", "salida"),
        sha256_control=escribir("control_pisos_extra.csv", "control"),
        huellas_con_cobertura=int(np.count_nonzero(d["libre"] & (q["grupos"] != ""))),
        vetadas_por_altura_satelital=int(
            np.count_nonzero(d["libre"] & q["veto"] & (q["grupos"] != ""))
        ),
        previas_a_desplazamiento=int(uso.sum()),
        inestables=int((uso & ~est["robusta"]).sum()),
        conflicto_otra_huella_municipal=int(
            (uso & est["robusta"] & est["error"]).sum()
        ),
        estimaciones=len(tabla),
        sin_informacion_restante=meta["sin_informacion_inicial"] - len(tabla),
        pisos=Counter(tabla.values()),
        tipos=Counter(d["uso"][salida_k].tolist()),
        grupos=por_grupo(salida_k),
        mediana_conjunta=round(float(np.median(q["ap"][salida_k])), 6),
        mediana_nucleo=round(float(np.median(q["interior"][salida_k])), 6),
        con_mas_de_una_pieza_en_alguna_capa=int(
            np.count_nonzero((q["num_c"][salida_k] > 1) | (q["num_u"][salida_k] > 1))
        ),
        con_310_principal_compartida_con_otra_nueva=sum(
            v for v in comunes.values() if v > 1
        ),
        con_310_compartida_con_fuente_municipal_previa=int(
            np.sum(est["vecinos"][uso & aceptadas])
        ),
        con_material_previo=int(d["mat"][salida_k].sum()),
        contraste_satelital_disponible=int(q["contraste"][salida_k].sum()),
        control_osm={
            "n": len(err),
            "exactas": int((err == 0).sum()),
            "diferencia_maxima_un_piso": int((err <= 1).sum()),
            "error_medio_absoluto": round(float(err.mean()), 4),
            "estimacion_generica_exactas": int((error_previo == 0).sum()),
            "por_grupo": por_grupo(control_k),
        },
    )
    (salida / "pisos_extra.bin").write_bytes(binario)
    (salida / "diagnostico_pisos_extra.json").write_text(
        json.dumps(meta, ensure_ascii=False, indent=2) + "\n"
    )
    print(
        "Sin duplicaciones",
        len(tabla),
        "pisos",
        meta["pisos"],
        "control",
        meta["control_osm"],
    )


if __name__ == "__main__":
    generar(*(Path(p) for p in sys.argv[1:]))
