import json
import subprocess

import shapely as s
from pyproj import Transformer

SRC = "https://storage.googleapis.com/open-buildings-temporal-data/"
MAN = "v1/manifests/8f_EPSG_32618_2023_06_30.json"


def obtener(url, ruta, rango=None):
    if not url.startswith(SRC):
        raise ValueError("Origen distinto de Google Open Buildings")
    if not ruta.exists():
        args = ["curl", "-fsS", "--max-time", "65", "--retry", "2"]
        if rango:
            a, b = rango
            args += ["--max-filesize", str(b - a + 1), "-r", f"{a}-{b}"]
        contenido = subprocess.check_output([*args, url])
        if rango and len(contenido) != b - a + 1:
            raise ValueError("Rango inválido")
        ruta.write_bytes(contenido)
    return ruta.read_bytes()


def mosaicos(cache, distrito):
    m = json.loads(obtener(SRC + MAN, cache / "manifest.json"))
    t = Transformer.from_crs(4326, 32618, always_xy=True)
    g = s.get_parts(s.from_geojson(distrito.read_bytes()))[0]
    r = s.transform(
        s.intersection(g, s.box(-74.888303, 10.87343, -74.72862, 11.07793)),
        t.transform,
        interleaved=False,
    )
    for lote in m["tilesets"]:
        for f in lote["sources"]:
            tr = f["affineTransform"]
            x, z = tr["translateX"], tr["translateY"]
            hx, hz = tr["scaleX"], tr["scaleY"]
            u = x + hx * f["dimensions"]["width"]
            v = z + hz * f["dimensions"]["height"]
            w = s.intersection(s.box(x, v, u, z), r)
            if w.area > 0:
                url = (m["uriPrefix"] + f["uris"][0]).replace(
                    "gs://", "https://storage.googleapis.com/"
                )
                yield url, x, z, hx, hz, s.bounds(w).astype(float).tolist()
