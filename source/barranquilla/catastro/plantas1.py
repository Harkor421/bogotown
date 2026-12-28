"""Descarga solo ID y geometría de las primeras plantas de la capa abierta 305."""

import pathlib
import sys
import time

import descargar_catastro as cat

consultar = cat.consulta


def espaciar(**parametros):
    time.sleep(0.30)
    return consultar(**parametros)


cat.consulta = espaciar
cat.BASE = cat.BASE.replace("/310", "/305")
cat.FILTRO = (
    "estado_unidad_construccion=1 AND tipo_planta='Piso' AND planta_ubicacion=1"
)
cat.CAMPOS = "objectid,planta_ubicacion"
if __name__ == "__main__":
    if sys.argv[1] == "cuenta":
        print(cat.consulta(where=cat.FILTRO, f="json", returnCountOnly="true")[0])
    else:
        cat.descargar(pathlib.Path(sys.argv[1]))
