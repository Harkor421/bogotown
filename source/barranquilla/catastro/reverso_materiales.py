"""Verifica que el mismo registro 505 solo describa las primeras plantas propuestas."""

import pathlib
import sys

import materiales

cache = pathlib.Path(sys.argv[1])
carpeta = cache / "enlaces"
materiales.pasos = [
    (505, 6, "objectid,planta_ubicacion,estado_unidad_construccion,tipo_planta")
]
r = materiales.leer(cache / "rel1.json.gz")
ids = sorted(
    [
        int(k)
        for k, v in r.items()
        if any(a.get("muros") or a.get("cubrimiento_muros") for a in v)
    ]
)
m = {}
for k in range(0, len(ids), 880):
    m.update(materiales.cadena(carpeta, 0, ids[k : k + 880]))
    if k % 4400 == 0:
        print(k, len(ids), len(m))
materiales.guardar_gzip(cache / "reverso.json.gz", materiales.serial(m))
