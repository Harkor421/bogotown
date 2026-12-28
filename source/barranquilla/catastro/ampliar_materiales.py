"""Amplía la tabla de materiales solo con muros y acabados de plantas bajas contrastadas."""

import csv
import io
import json
import pathlib
import sys
import uuid
from collections import Counter, defaultdict
from statistics import median

from materiales import campos, guardar, guardar_gzip, leer, sellar, serial


def unica(filas):
    return filas[0] if len(filas) == 1 else None


def guid(s):
    try:
        v = uuid.UUID(s)
        return v if v.int else None
    except (TypeError, ValueError, AttributeError):
        return None


def ampliar(datos, cache, base, destino):
    destino.mkdir(parents=True, exist_ok=True)
    original = leer(base / "materiales.bin")
    meta = json.loads((base / "diagnostico_materiales.json").read_bytes())
    assert meta["sha256"] == sellar(serial(original)) and "ampliacion_305" not in meta
    dom = meta["dominios"]
    assert (
        sellar(serial(dom))
        == "fa574affe0206a79db1b51e0ca5107d6b691d1e94c40ace8f80a466b9e091a53"
    )
    fichas = leer(datos / "base.bin")["fichas"]
    previo = {r[0]: r for r in original["osm"]}
    origen = json.loads((cache / "solape.json").read_bytes())
    grupo = json.loads((cache / "candidatas.json").read_bytes())
    geometria = json.loads((cache / "confirmadas.json").read_bytes())
    rel0 = leer(cache / "rel0.json.gz")
    rel1 = leer(cache / "rel1.json.gz")
    reverso = leer(cache / "reverso.json.gz")
    ids = {k for lista in grupo.values() for k in lista}
    assert len(ids) == sum(map(len, grupo.values())) and set(map(int, rel0)).issubset(
        ids
    )
    vigentes = {
        k: [
            r["objectid"]
            for r in v
            if r["planta_ubicacion"] == 1
            and r["estado_unidad_construccion"] == 1
            and r["tipo_planta"] == "Piso"
        ]
        for k, v in reverso.items()
    }
    nombres = defaultdict(set)
    globales = defaultdict(set)
    for v in rel0.values():
        for a in v:
            nombres[a["objectid"]].add(guid(a["globalid"]))
            globales[guid(a["globalid"])].add(a["objectid"])
    assert set(map(int, rel1)).issubset(nombres)
    apariciones = Counter(a["objectid"] for v in rel1.values() for a in v)

    def resolver(unidades):
        regs = {}
        a505 = []
        a535 = []
        caract = defaultdict(set)
        for u in unidades:
            f = unica(rel0.get(str(u), []))
            if not f:
                return "sin_505_unica"
            k = f["objectid"]
            g = guid(f["globalid"])
            if not g or len(nombres[k]) != 1 or len(globales[g]) != 1:
                return "guid_505_ambiguo"
            valor = unica(rel1.get(str(k), []))
            if not valor:
                return "sin_535_unica"
            if (
                guid(valor["cr_caracteristicasunidad_guid"]) != g
                or apariciones[valor["objectid"]] != 1
            ):
                return "enlace_535_incoherente"
            if not any(valor[c] for c in ("muros", "cubrimiento_muros")):
                return "sin_material"
            caract[k].add(u)
            regs[u] = valor
            a505.append(k)
            a535.append(valor["objectid"])
        for k, s in caract.items():
            if sorted(vigentes.get(str(k), [])) != sorted(s):
                return "inverso_505_305_no_exclusivo"
        codigos = []
        for c in ("muros", "cubrimiento_muros"):
            valores = {v[c] for v in regs.values()}
            valor = next(iter(valores)) if len(valores) == 1 else None
            codigos.append(dom[c].index(valor) + 1 if valor in dom[c] else 0)
        if not any(codigos):
            return "sin_unanimidad_o_codigo_valido"
        return codigos, a505, a535

    def cadena(valores):
        return " ".join(map(str, valores))

    out = io.StringIO()
    w = csv.writer(out, lineterminator="\n")
    w.writerow(
        [
            "via_osm",
            "unidades_305",
            "caracteristicas_505",
            "calificaciones_535",
            "cobertura_osm",
            "min_cobertura_305",
            "iou",
            "muro",
            "revestimiento",
        ]
    )
    control = {"muros": Counter(), "cubrimiento_muros": Counter()}
    nuevas = []
    cuenta = Counter()
    controles = Counter()
    coberturas = defaultdict(list)
    for o in sorted(geometria, key=int):
        oid = int(o)
        res = resolver(grupo[o])
        existente = oid in previo
        if isinstance(res, str):
            (controles if existente else cuenta)[res] += 1
            continue
        (m, r), f, a = res
        if existente:
            controles["con_material"] += 1
            for c, cod, i in [("muros", m, 2), ("cubrimiento_muros", r, 4)]:
                old = previo[oid][i]
                if cod and old:
                    control[c]["concuerda" if cod == old else "difiere"] += 1
            continue
        if fichas.get(o, {}).get("material"):
            cuenta["material_explicito_osm"] += 1
            continue
        nuevas.append([oid, 0, m, 0, r])
        cuenta["unidad_unica" if len(grupo[o]) == 1 else "varias_unidades"] += 1
        w.writerow([oid, cadena(grupo[o]), cadena(f), cadena(a), *geometria[o], m, r])
        for campo, v in zip(
            ("cobertura_osm", "min_cobertura_305", "iou"), geometria[o]
        ):
            coberturas[campo].append(v)
    assert len(geometria) == sum(cuenta.values()) + sum(controles.values()) and nuevas
    assert len(nuevas) == len({r[0] for r in nuevas}) and set(previo).isdisjoint(
        r[0] for r in nuevas
    )
    audit = out.getvalue().encode()
    diag = {
        "primeras": origen,
        "candidatas": len(grupo),
        "confirmadas": len(geometria),
        "unidades_305_consultadas": len(ids),
        "unidades_305_con_enlace": len(rel0),
        "caracteristicas_505": len(nombres),
        "caracteristicas_505_con_calificacion": len(rel1),
        "calificaciones_con_material": sum(
            bool(a["muros"] or a["cubrimiento_muros"])
            for lista in rel1.values()
            for a in lista
        ),
        "caracteristicas_505_con_reverso": len(reverso),
        "controles_previos": controles,
        "comparacion_con_310": control,
        "adicionales": len(nuevas),
        "resultados": cuenta,
        "medianas": {k: round(median(v), 6) for k, v in coberturas.items()},
        "frecuencias_adicionales": {
            c: dict(Counter(r[i] for r in nuevas))
            for c, i in [("muros", 2), ("cubrimiento_muros", 4)]
        },
        "sha256_auditoria": sellar(audit),
        "sha256_anterior": meta["sha256"],
    }
    combinado = {
        "osm": sorted(original["osm"] + nuevas),
        "catastro": original["catastro"],
    }
    contenido = serial(combinado)
    meta.update(
        ampliacion_305=diag,
        conteos={k: len(v) for k, v in combinado.items()},
        frecuencias={
            c: dict(Counter(r[i] for grupo in combinado.values() for r in grupo))
            for c, i in zip(campos, [1, 2, 4])
        },
        sha256=sellar(contenido),
    )
    guardar_gzip(destino / "materiales.bin", contenido)
    guardar_gzip(destino / "auditoria_materiales_305.csv.gz", audit)
    guardar(
        destino / "diagnostico_materiales.json",
        (json.dumps(meta, ensure_ascii=False, indent=2) + "\n").encode(),
    )
    print(json.dumps(meta, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    ampliar(*(pathlib.Path(p) for p in sys.argv[1:]))
