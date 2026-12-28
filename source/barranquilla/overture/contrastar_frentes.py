"""Selecciona candidatos para revisión comercial individual. No coloca letreros por sí solo."""

import gzip
import json
import pathlib
import re
import struct
import sys
import unicodedata
from collections import Counter, defaultdict

import numpy as np
import shapely as s


def formato(st):
    return unicodedata.normalize("NFD", st.lower()).encode("ascii", "ignore").decode()


def numero(st):
    m = re.search(
        r"\b(calle|carrera|cl|cll|cr|cra|kr|kra|via|diagonal|transversal)\.?\s*(\d{1,3})([a-z]?)\b",
        formato(st),
    )
    if not m:
        return None
    tipo = {
        "cl": "calle",
        "cll": "calle",
        "cr": "carrera",
        "cra": "carrera",
        "kr": "carrera",
        "kra": "carrera",
    }.get(m[1], m[1])
    return tipo, int(m[2]), m[3]


def lectura(datos):
    def leer(nombre):
        return gzip.decompress((datos / (nombre + ".bin")).read_bytes())

    base = json.loads(leer("base"))
    comercios = json.loads(leer("comercios"))
    v = []
    n = []
    ids = []
    faces = []
    for i in range(base["parte"]):
        b = leer(f"huellas{i}")
        k = 0
        while k < len(b):
            x, z, q = struct.unpack_from("<bbH", b, k)
            k += 4
            for _ in range(q):
                oid, m, lado = struct.unpack_from("<IHH", b, k)
                k += 8
                xy = np.frombuffer(b, dtype="<i2", count=m * 2, offset=k).reshape(-1, 2)
                v.append(xy + [2560 * x, 2560 * z])
                n.append(m)
                k += 4 * m
                ids.append(oid)
                faces.append(lado)
    g = s.polygons(
        s.linearrings(np.concatenate(v) * 0.1, indices=np.repeat(np.arange(len(n)), n))
    )
    vias = defaultdict(list)
    for i in range(base["n"]):
        for clase, ancho, nombre, f, p in json.loads(leer(f"vias{i}")):
            if clase not in (1, 2, 3, 4) or f & 2:
                continue
            calle = numero(nombre)
            if calle:
                vias[calle].append(
                    (
                        s.LineString(np.array(p).reshape(-1, 2) * 0.1),
                        nombre,
                        ancho * 0.1,
                    )
                )
    limites = []
    for nombre in ["complemento", "torres_extra"]:
        limites.extend(
            s.Polygon(np.array(row[8]).reshape(-1, 2) * 0.1)
            for grupo in json.loads(leer(nombre)).values()
            for row in grupo
        )
    limites.extend(
        [
            s.Point(x, z).buffer(r)
            for x, z, r in [
                (-2193, -602, 76),
                (1620, 6007, 165),
                (1761, 6239, 180),
                (-1214, 1106, 200),
                (-3047, -1523, 240),
                (-3002, -1642, 220),
                (-2399, -906, 185),
                (1219, 1058, 160),
                (-2952, -571, 80),
                (-1352, -451, 65),
                (-572, 1089, 70),
                (-717, -486, 175),
                (-3840, -385, 175),
                (-44, 311, 110),
                (106, 7643, 160),
            ]
        ]
    )
    return base, g, ids, faces, comercios, vias, s.STRtree(limites)


def analizar(datos, archivo, raw=None):
    base, g, ids, faces, com, via, prohibidas = lectura(datos)
    t = s.STRtree(g)
    cerca = s.STRtree(s.points([(r[1] * 0.1, r[2] * 0.1) for r in com]))
    sitios = s.STRtree(s.points([(r[1] * 0.1, r[2] * 0.1) for r in base["sitios"]]))
    candidatos = []
    cont = Counter()
    for i, (nombre, x, z, gers, cat, direccion, conf) in enumerate(com):
        pt = s.Point(x * 0.1, z * 0.1)
        j = t.query(pt, predicate="covered_by")
        if len(j) != 1:
            continue
        cont["una_huella"] += 1
        j = j[0]
        pol = g[j]
        oid = ids[j]
        if not pol.is_valid or not 38 <= pol.area <= 1700 or conf < 0.85:
            continue
        cont["area_y_confianza"] += 1
        dist = pt.distance(pol.boundary)
        if (
            dist < 0.8
            or len(cerca.query(pol, predicate="dwithin", distance=2)) > 1
            or len(sitios.query(pol, predicate="dwithin", distance=1)) > 0
        ):
            continue
        if (
            base["fichas"].get(str(oid), {}).get("nombre")
            or cat == "Centro comercial"
            or prohibidas.query(pol, predicate="intersects").size
        ):
            continue
        cont["sin_conflictos"] += 1
        calle = numero(direccion)
        nums = re.findall(r"\d{1,3}[a-z]?", formato(direccion))
        if not calle or len(nums) != 3 or calle not in via:
            continue
        cruce = (
            "calle" if calle[0] == "carrera" else "carrera",
            int(re.match(r"\d+", nums[1])[0]),
            re.sub(r"\d+", "", nums[1]),
        )
        if cruce not in via:
            continue
        cont["direccion_completa"] += 1
        v = s.get_coordinates(pol)
        lado = faces[j]
        a, b = v[lado], v[lado + 1]
        m = (a + b) / 2
        dx, dz = b - a
        largo = np.linalg.norm(b - a)
        normal = np.array([-dz, dx]) / largo
        if largo < 3.0:
            continue
        central = s.Point(m)
        lin, nom, ancho = min(via[calle], key=lambda r: r[0].distance(central))
        d = lin.distance(central)
        if d < ancho / 2 or d > 30:
            continue
        destino = s.line_interpolate_point(lin, s.line_locate_point(lin, central))
        r = s.get_coordinates(destino)[0]
        coseno = np.dot(normal, r - m) / d
        if coseno < 0.75:
            continue
        cont["frente_correcto"] += 1
        eje = s.LineString([m + normal * 0.07, r])
        if (
            t.query(eje, predicate="intersects").size
            or prohibidas.query(eje, predicate="intersects").size
        ):
            continue
        lc, nc, _ac = min(via[cruce], key=lambda r: r[0].distance(pt))
        dc = lc.distance(pt)
        placa = int(re.match(r"\d+", nums[2])[0])
        if dc > 180 or abs(placa - dc) > 42:
            continue
        cont["vista_y_placa"] += 1
        candidatos.append(
            {
                "oid": int(oid),
                "gers": gers,
                "nombre": nombre,
                "giro": cat,
                "direccion": direccion,
                "confianza": conf,
                "x": x,
                "z": z,
                "area": round(pol.area, 1),
                "interior": round(dist, 2),
                "via": nom,
                "eje": round(d, 2),
                "coseno": round(float(coseno), 3),
                "cruce": nc,
                "distancia_cruce": round(dc, 2),
                "placa": placa,
                "frente": int(lado),
                "ancho": round(float(largo), 1),
                "centro_frente": m.round(2).tolist(),
                "centro_via": r.round(2).tolist(),
            }
        )
    indice_nombres = {e["oid"]: e for e in candidatos}
    for line in archivo.open("rb"):
        k, a, _p = json.loads(line)
        if k in indice_nombres:
            indice_nombres[k]["etiquetas"] = {
                n: x
                for n, x in a.items()
                if n
                in [
                    "building",
                    "tourism",
                    "amenity",
                    "shop",
                    "addr:street",
                    "addr:housenumber",
                    "building:levels",
                    "name",
                ]
            }
    # Solo las cinco ubicaciones documentadas con el operador. Si los
    # datos cambian, requiere nueva revisión antes de usar otro comercio.
    revisadas = {
        697040425: (
            "6639ac64-c834-48bc-9532-5747e2f6b81f",
            "Ibis Budget Barranquilla",
            "Cra. 50 #84 - 82",
            2,
        ),
        685076676: (
            "e4921bee-3a8c-4521-8a60-cbbaa6a82a50",
            "Summit Adventure Park",
            "Cra. 74 #76-110",
            1,
        ),
        732268600: (
            "8e3148ea-f03e-496c-8969-e0a2070f1e42",
            "Hotel Costa Linda",
            "Cl. 70 #No. 47-37",
            11,
        ),
        778607867: (
            "05844dcf-7d1a-43a7-b2fe-ef21d2c7a47d",
            "Barahona 72",
            "Carrera 49 No 72 - 19",
            0,
        ),
        674047985: (
            "760cb5f8-0177-4d0f-8644-bc5cd86f31be",
            "Restaurante La Casa De Doris",
            "Cra 45 # 60 - 14",
            4,
        ),
    }
    seleccion = []
    for r in candidatos:
        if r["oid"] not in revisadas:
            continue
        assert (r["gers"], r["nombre"], r["direccion"], r["frente"]) == revisadas[
            r["oid"]
        ]
        pol = g[ids.index(r["oid"])]
        v = s.get_coordinates(pol)
        a, b = v[r["frente"] : r["frente"] + 2]
        pt = np.array([r["x"], r["z"]]) * 0.1
        m = (b - a) / np.linalg.norm(b - a)
        ext = min(np.dot(pt - a, m), np.dot(b - pt, m))
        eje = min(via[numero(r["cruce"])], key=lambda x: x[0].distance(s.Point(pt)))[0]
        d = sorted(eje.distance(s.Point(p)) for p in (a, b))
        assert (
            ext >= 2.8
            and r["confianza"] >= 0.96
            and r["interior"] >= 1.4
            and r["coseno"] >= 0.99
        )
        assert d[0] - 3 <= r["placa"] <= d[1] + 3 and r["eje"] < 13
        assert s.LineString([a, b]).distance(s.Point(pt)) <= 9
        assert len(cerca.query(pol, predicate="dwithin", distance=14)) == 1
        if r["oid"] == 697040425:
            assert pol.contains(
                s.Point((-74.818626 + 74.8) * 109288, (11 - 11.004662) * 110615)
            )
        r["margen_lateral_m"] = round(float(ext), 2)
        r["rango_distancias_desde_cruce_m"] = [round(q, 2) for q in d]
        if raw is not None:
            from puntos import leer

            if not seleccion:
                from contextlib import redirect_stdout

                with redirect_stdout(sys.stderr):
                    lugares = list(leer(raw))
                geometria = s.points([(x * 0.1, z * 0.1) for _, x, z in lugares])
                indice = s.STRtree(geometria)
            ids_lugares = [
                lugares[j][0]["id"]
                for j in indice.query(pol, predicate="dwithin", distance=1.0)
                if (lugares[j][0]["confidence"] or 0) > 0.65
            ]
            assert ids_lugares == [r["gers"]]
            r["lugares_originales_con_confianza_superior_a_065_en_1m"] = len(
                ids_lugares
            )
        seleccion.append(r)
    assert len(seleccion) == 5
    return {"filtros_iniciales": cont, "seleccion": seleccion}


if __name__ == "__main__":
    resultado = analizar(*(pathlib.Path(x) for x in sys.argv[1:]))
    print(json.dumps(resultado, ensure_ascii=False, indent=2))
