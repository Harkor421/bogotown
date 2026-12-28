"""Consulta los IDs y niveles de las unidades oficialmente vinculadas a cada construcción."""

import json
import pathlib
import sys

import materiales


def enlaces(cache):
    objetivos = json.loads((cache / "objetivos.json").read_bytes())
    carpeta = cache / "relaciones"
    carpeta.mkdir(parents=True, exist_ok=True)
    assert len(objetivos) == len(set(objetivos))
    assert materiales.pasos[0] == (
        310,
        5,
        "objectid,planta_ubicacion,estado_unidad_construccion,tipo_planta",
    )
    relaciones = {}
    for i in range(0, len(objetivos), 820):
        respuesta = materiales.cadena(carpeta, 0, objetivos[i : i + 820])
        relaciones.update(respuesta)
        print("Con relación", len(relaciones), "sobre", len(objetivos))
    materiales.guardar_gzip(cache / "relaciones.json.gz", materiales.serial(relaciones))


if __name__ == "__main__":
    enlaces(pathlib.Path(sys.argv[1]))
