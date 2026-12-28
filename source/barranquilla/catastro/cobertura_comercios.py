"""Mide la proximidad a polígonos edificados sin clasificar como fachada o entrada."""

import gzip
import hashlib
import json
import pathlib
import struct
import sys

import numpy as np
import shapely as s


def poligonos(datos, resumen):
    base = json.loads(gzip.decompress((datos / "base.bin").read_bytes()))
    puntos = []
    largos = []
    sello = hashlib.sha256()
    for i in range(base["parte"]):
        b = gzip.decompress((datos / f"huellas{i}.bin").read_bytes())
        sello.update(b)
        k = 0
        while k < len(b):
            x, z, n = struct.unpack_from("<bbH", b, k)
            k += 4
            for _ in range(n):
                _, m, _ = struct.unpack_from("<IHH", b, k)
                k += 8
                if m < 3:
                    raise ValueError("Huella sin contorno")
                v = np.frombuffer(b, dtype="<i2", count=m * 2, offset=k).reshape(-1, 2)
                puntos.append(v + [2560 * x, 2560 * z])
                largos.append(m)
                k += 4 * m
        if k != len(b):
            raise ValueError("Huella truncada")
    resumen["sha256_json"]["huellas_binarias_descomprimidas"] = sello.hexdigest()
    g = s.polygons(
        s.linearrings(
            np.concatenate(puntos) * 0.1,
            indices=np.repeat(np.arange(len(largos)), largos),
        )
    )
    no_validos = ~s.is_valid(g)
    g[no_validos] = s.make_valid(g[no_validos])
    return g


def informe(datos, salida):
    resumen = {
        "sha256_json": {},
        "etapas": {},
        "metodo": "Distancia horizontal mínima al contorno o al interior de una huella compilada, en metros. Se excluyen los modelos especiales añadidos en ejecución, incluido el del Hampton. La proximidad a una construcción no identifica el local, su entrada ni una fachada concreta.",
    }

    def cargar(nombre):
        b = gzip.decompress((datos / (nombre + ".bin")).read_bytes())
        resumen["sha256_json"][nombre] = hashlib.sha256(b).hexdigest()
        return json.loads(b)

    lugares = cargar("comercios")
    p = s.points([(x * 0.1, z * 0.1) for nombre, x, z, *otros in lugares])
    resumen["puntos"] = len(p)
    d = np.full(len(p), np.inf)
    n = 0
    for nombre in ["huellas", "complemento", "torres_extra"]:
        if nombre == "huellas":
            g = poligonos(datos, resumen)
        elif (datos / (nombre + ".bin")).exists():
            g = np.array(
                [
                    s.Polygon(np.array(f[8]).reshape(-1, 2) * 0.1)
                    for filas in cargar(nombre).values()
                    for f in filas
                ]
            )
        else:
            continue
        n += len(g)
        j = s.STRtree(g).nearest(p)
        d = np.minimum(d, s.distance(p, g[j]))
        resumen["etapas"][nombre] = {
            "total_huellas_acumuladas": n,
            "dentro_o_sobre_borde": int(np.sum(d == 0)),
            "a_distancia_maxima_m": {
                str(m): int(np.sum(d <= m)) for m in [3, 12, 25, 45, 60]
            },
            "distancia_maxima_m": round(float(d.max()), 2),
        }
    salida.mkdir(parents=True, exist_ok=True)
    (salida / "cobertura_comercios.json").write_text(
        json.dumps(resumen, ensure_ascii=False, indent=2) + "\n"
    )
    print(json.dumps(resumen, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    informe(*(pathlib.Path(a) for a in sys.argv[1:]))
