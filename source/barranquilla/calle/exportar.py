"""Extrae los JPEG provistos en el juego y sus créditos, sin consultar servicios externos."""
import base64
import csv
import gzip
import hashlib
import json
from pathlib import Path
import sys


def exportar(datos, destino):
    def leer(nombre):
        return json.loads(gzip.decompress((datos / (nombre + '.bin')).read_bytes()))

    fotos = leer('fotos')
    ids = {str(f['id']): f for f in fotos}
    assert len(fotos) == len(ids)
    destino.mkdir(parents=True, exist_ok=True)
    firmas = set()
    columnas = 'id lugar barrio fecha fechaCarga titulo autor licencia enlaceLicencia ficha ubicacion lat lon original'.split()
    for i in sorted({f['bloque'] for f in fotos}):
        for clave, uri in leer('miniaturas' + (str(i) if i else '')).items():
            ficha = ids.pop(clave)
            assert ficha['bloque'] == i and clave.isdigit()
            assert all(ficha.get(k) for k in ('autor', 'licencia', 'enlaceLicencia', 'ficha'))
            tipo, contenido = uri.split(',', 1)
            assert tipo == 'data:image/jpeg;base64'
            jpeg = base64.b64decode(contenido, validate=True)
            assert jpeg.startswith(b'\xff\xd8') and jpeg.endswith(b'\xff\xd9')
            firmas.add(hashlib.sha256(jpeg).digest())
            (destino / (clave + '.jpg')).write_bytes(jpeg)
    assert not ids and len(firmas) == len(fotos)
    with (destino / 'Creditos.csv').open('w', encoding='utf-8-sig', newline='') as fp:
        tabla = csv.writer(fp, lineterminator='\n')
        tabla.writerow(columnas)
        for f in fotos:
            fila = [f.get(k, '') for k in columnas]
            tabla.writerow(["'" + v if isinstance(v, str) and v.startswith(('=', '-', '+', '@')) else v for v in fila])
    print(len(fotos), 'JPEG distintos y acreditados')


if __name__ == '__main__':
    exportar(Path(sys.argv[1]), Path(sys.argv[2]))
