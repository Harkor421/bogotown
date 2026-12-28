"""Segundo corte conservador tras el control de agrupaciones, sin modificar el lote inicial."""
import csv
import gzip
import hashlib
import json
import sys
from collections import Counter
from pathlib import Path

from agrupacion_margen import ensayo


def leer(archivo):
    with archivo.open(encoding='utf-8', newline='') as f:
        return list(csv.DictReader(f))


def guardar(archivo, filas):
    with archivo.open('w', encoding='utf-8', newline='') as f:
        w = csv.DictWriter(f, fieldnames=list(filas[0]), lineterminator='\n')
        w.writeheader()
        w.writerows(filas)


def corte(mapa, distrito, datos, primeras, unidades, rasante, salida, cache):
    cache.mkdir(parents=True, exist_ok=True)
    fuente = leer(salida/'auditoria_pisos_margen.csv')
    grupo = leer(salida/'agrupacion_pisos_margen.csv')
    control = [q for q in leer(salida/'control_pisos_margen.csv') if q['dentro_del_recorte_activo'] == '1']
    # Repetir el control de coherencia en las huellas de contraste y no usar la
    # planta OSM de ninguno de los controles como referencia de otra huella.
    meta = json.loads((salida/'diagnostico_pisos_margen.json').read_bytes())
    meta['estimaciones']['casos'] = len(control)
    (cache/'diagnostico_pisos_margen.json').write_text(json.dumps(meta))
    guardar(cache/'auditoria_pisos_margen.csv', control)
    ensayo(mapa, distrito, datos, primeras, unidades, rasante, cache)
    grupo_control = leer(cache/'agrupacion_pisos_margen.csv')
    for f, r in zip(control, grupo_control, strict=True):
        assert f['osm'] == r['osm']
        f['estado_agrupacion'] = r['estado']
    guardar(salida/'control_margen_filtrado.csv', control)
    aceptadas = []
    reserva = []
    for f, r in zip(fuente, grupo, strict=True):
        assert f['osm'] == r['osm'] and r['pisos'] == f['pisos_estimados']
        f['estado_agrupacion'] = r['estado']
        (reserva if r['estado'] == 'revisar' else aceptadas).append(f)
    guardar(salida/'auditoria_margen_filtrado.csv', aceptadas)
    guardar(salida/'reserva_agrupacion_no_activa.csv', reserva)
    tabla = {int(f['osm']): int(f['pisos_estimados']) for f in aceptadas}
    original = json.load(gzip.open(salida/'pisos_margen.bin'))
    assert len(tabla) == len(aceptadas) and all(original[str(k)] == p for k, p in tabla.items())
    bruto = json.dumps(tabla, sort_keys=True, separators=(',', ':')).encode()
    (salida/'pisos_margen_filtrado.bin').write_bytes(gzip.compress(bruto, compresslevel=9, mtime=0))
    def resumen(filas):
        return dict(casos=len(filas), pisos=dict(Counter(f['pisos_estimados'] for f in filas)),
                    grupo=dict(Counter(f['grupo'] for f in filas)),
                    estados=dict(Counter(f['estado_agrupacion'] for f in filas)),
                    compactas=sum(int(f['compacta']) for f in filas),
                    vecinas=sum(int(f['misma_construccion_previa']) for f in filas),
                    contraste_satelital=sum(int(f['contraste_satelital']) for f in filas))
    test = [f for f in control if f['estado_agrupacion'] != 'revisar']
    r = dict(sha256_json=hashlib.sha256(bruto).hexdigest(), seleccion=resumen(aceptadas),
             reserva=resumen(reserva), control=resumen(test),
             error_control=dict(Counter(f['error_absoluto'] for f in test)),
             controles_anteriores=sum(int(f['control_anterior']) for f in test))
    (salida/'diagnostico_margen_filtrado.json').write_text(json.dumps(r, indent=2, ensure_ascii=False)+'\n')
    print(r)


if __name__ == '__main__':
    corte(*(Path(k) for k in sys.argv[1:]))
