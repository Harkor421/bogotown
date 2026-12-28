import gzip
import json
import struct

import numpy as np
import shapely as s


def leer_edificios(datos, distrito):
    def lectura(n):
        return gzip.decompress((datos / (n + ".bin")).read_bytes())

    base = json.loads(lectura("base"))
    piso = json.loads(lectura("pisos"))
    bajo = json.loads(lectura("pisos_bajos"))
    puntos = []
    n = []
    filas = []
    for i in range(base["parte"]):
        b = lectura(f"huellas{i}")
        c = lectura(f"casas{i}")
        k = l = 0
        while k < len(b):
            x, z, num = struct.unpack_from("<bbH", b, k)
            assert (x, z, num) == struct.unpack_from("<bbH", c, l)
            k += 4
            l += 4
            for _ in range(num):
                oid, m, _ = struct.unpack_from("<IHH", b, k)
                k += 8
                v = np.frombuffer(b, dtype="<i2", count=m * 2, offset=k).reshape(-1, 2)
                puntos.append(v + [2560 * x, 2560 * z])
                n.append(m)
                k += 4 * m
                u, w, ancho, largo, _a, h, t = struct.unpack_from("<HHHHBBB", c, l)
                l += 11
                ficha = base["fichas"].get(str(oid), {})
                filas.append(
                    (
                        oid,
                        x * 256 + u * 0.1,
                        z * 256 + w * 0.1,
                        ficha.get("pisos") or 0,
                        ficha.get("altura") or 0,
                        piso.get(str(oid), 0),
                        bajo.get(str(oid), 0),
                        h / 1.5,
                        bool(ficha.get("nombre")),
                        min(ancho, largo) / 10,
                        max(ancho, largo) / 10,
                        t,
                    )
                )
        assert k == len(b) and l == len(c)
    g = s.polygons(
        s.linearrings(
            np.concatenate(puntos) * 0.1, indices=np.repeat(np.arange(len(n)), n)
        )
    )
    f = np.array(filas)
    del filas, puntos, n
    r = s.get_parts(s.from_geojson(distrito.read_bytes()))[0]
    s.prepare(r)
    i = s.covers(r, s.points(-74.8 + f[:, 1] / 109288, 11 - f[:, 2] / 110615))
    g = g[i]
    f = f[i]
    return g, f
