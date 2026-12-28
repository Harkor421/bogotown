"""Consulta las relaciones 6 y 11 del servicio municipal de forma secuencial."""

import json
import pathlib
import sys

import materiales
from materiales import cadena

materiales.pasos = [
    None,
    (305, 6, "objectid,globalid"),
    (505, 11, "objectid,cr_caracteristicasunidad_guid,muros,cubrimiento_muros"),
]


def obtener(cache):
    carpeta = cache / "enlaces"
    carpeta.mkdir(parents=True, exist_ok=True)
    candidatas = json.loads((cache / "candidatas.json").read_bytes())
    ids = sorted({i for lista in candidatas.values() for i in lista})
    for paso in range(2):
        tabla = {}
        for k in range(0, len(ids), 920):
            grupo = ids[k : k + 920]
            d = cadena(carpeta, paso + 1, grupo)
            tabla.update(d)
            if k % 4600 == 0 or k + 920 >= len(ids):
                print(paso, k + len(grupo), "de", len(ids), "con vínculo", len(tabla))
        materiales.guardar_gzip(cache / f"rel{paso}.json.gz", materiales.serial(tabla))
        if paso == 0:
            ids = sorted({d["objectid"] for grupo in tabla.values() for d in grupo})


if __name__ == "__main__":
    obtener(pathlib.Path(sys.argv[1]))
