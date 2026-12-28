"""Genera una tabla adicional y audita controles con y sin el recorte conservador."""
import csv
import gzip
import hashlib
import json
import sys
from collections import Counter
from pathlib import Path

import numpy as np
from seleccion_margen import seleccionar


def sha(b):
    return hashlib.sha256(b).hexdigest()


def generar(datos, extracto, satelite, cache, anterior, salida):
    salida.mkdir(parents=True, exist_ok=True)
    v = seleccionar(cache, satelite)
    ids, n, f, a = (v[k] for k in ('ids', 'n', 'f', 'area'))
    fuentes = json.loads((cache/'nucleo.json').read_bytes())
    fuentes.pop('sha256_materiales', None)  # no se usa como evidencia de alturas
    fuentes.pop('sin_informacion_inicial', None)
    fuentes['sha256_activas'] = sha((cache/'activas_margen.json').read_bytes())
    fuentes['sha256_muestreo_satelital'] = sha(np.load(satelite)['m'].astype('<f8').tobytes())
    reservados = set()
    for nombre in ['pisos', 'pisos_bajos', 'pisos_305', 'retranqueos', 'pisos_extra', 'miramar']:
        bruto = gzip.decompress((datos/(nombre+'.bin')).read_bytes())
        clave = 'sha256_'+nombre
        if clave in fuentes:
            assert fuentes[clave] == sha(bruto)
        fuentes[clave] = sha(bruto)
        capa = json.loads(bruto)
        if nombre == 'miramar':
            reservados.update(k for q in capa['torres'] for k in q['reemplaza'])
            capa = capa['pisos']
        reservados.update(map(int, capa))

    elegible = v['libre'] & ~np.isin(ids, list(reservados))
    prueba = (v['grupo'] != '') & ~v['veto']
    # Recorte posterior al diagnóstico exploratorio. No se toma como validación ciega.
    recorte = (n <= 2) & (a <= 230.) & (f[:, 9] <= 13.5) & (f[:, 10] <= 30)
    candidata = elegible & prueba & recorte
    final = candidata & (v['grupo'] != 'aislada')
    reserva = candidata & ~final
    assert np.all(v['apoyo'][final] >= .5)
    control = (f[:, 3] > 0) & prueba
    ya_vistos = {int(q['osm']) for q in csv.DictReader(anterior.open(encoding='utf-8-sig'))}
    repetido = np.isin(ids, list(ya_vistos))
    assert not (elegible & control).any()
    tabla = {int(k): int(p) for k, p in zip(ids[final], n[final])}
    assert len(tabla) == final.sum() > 0 and not set(tabla) & reservados
    fichas = json.load(gzip.open(datos/'base.bin'))['fichas']
    assert not any(fichas.get(str(k), {}).get(c) for k in tabla for c in ('nombre', 'altura', 'pisos'))
    sello = hashlib.sha256()
    mapeadas = set()
    observadas = {int(k): int(p) for k, p in zip(ids[control], f[control, 3])}
    with extracto.open('rb') as fuente:
        for linea in fuente:
            sello.update(linea)
            clave, t, _ = json.loads(linea)
            if clave in observadas:
                assert float(t['building:levels']) == observadas.pop(clave)
            if clave in tabla:
                assert t.get('building') and clave not in mapeadas
                assert not any(t.get(c) for c in ('name', 'height', 'building:levels', 'building:min_level',
                                                 'building:levels:underground', 'min_height'))
                mapeadas.add(clave)
    assert not observadas and mapeadas == set(tabla)
    assert sello.hexdigest() == fuentes['sha256_extracto']
    json_tabla = json.dumps(tabla, sort_keys=True, separators=(',', ':')).encode()
    comprimido = gzip.compress(json_tabla, compresslevel=9, mtime=0)
    assert {int(i): j for i, j in json.loads(gzip.decompress(comprimido)).items()} == tabla
    (salida/'pisos_margen.bin').write_bytes(comprimido)
    columnas = {
        'area_m2': 'area', 'fraccion_comun': 'apoyo', 'fraccion_del_interior': 'interior',
        'discrepancia': 'rival', 'discrepancia_interior': 'interior_rival',
        'distancia_del_centro_al_borde_comun_m': 'profundidad',
        'distancia_a_otro_nivel_hasta_2m': 'distancia_rival',
        'cobertura_min_a_45cm': 'min_0.45', 'conflicto_max_a_45cm': 'max_0.45',
        'cobertura_min_a_1m': 'min_1.0', 'conflicto_max_a_1m': 'max_1.0',
        'menor_fraccion_de_pieza_principal': 'principal', 'maxima_razon_de_areas': 'relacion',
    }
    listas = {'construcciones_310': 'construccion_ids', 'planta_1_305': 'p1_ids',
              'planta_2_305': 'p2_ids', 'planta_3_305': 'p3_ids', 'planta_4_305': 'p4_ids',
              'opuestas_310': 'otra_ids', 'superiores_305': 'superior_ids'}

    def auditoria(archivo, test, mask=None):
        cab = ['osm', 'pisos_estimados', 'grupo', 'tipo_osm', 'ancho_m', 'largo_m', 'compacta', *columnas,
               'maximo_piezas', 'misma_construccion_previa', 'contraste_satelital', *listas]
        if test:
            cab += ['pisos_osm', 'error_absoluto', 'control_anterior', 'dentro_del_recorte_activo']
        with archivo.open('w', newline='', encoding='utf-8') as h:
            w = csv.writer(h, lineterminator='\n')
            w.writerow(cab)
            for k in np.flatnonzero(control if test else (final if mask is None else mask)):
                fila = [ids[k], n[k], v['grupo'][k], v['uso'][k], f[k, 9], f[k, 10], int(a[k] < 24),
                        *[round(float(v[c][k]), 7) for c in columnas.values()],
                        v['piezas'][k], int(v['vecinas'][k]), int(v['contraste'][k]),
                        *[str(v[c][k]).replace(',', '|') for c in listas.values()]]
                if test:
                    fila += [int(f[k, 3]), abs(int(f[k, 3])-n[k]), int(repetido[k]), int(recorte[k] and v['grupo'][k] != 'aislada')]
                w.writerow(fila)
        return sha(archivo.read_bytes())

    def desglose(z):
        return dict(casos=int(z.sum()), pisos=dict(Counter(map(str, n[z]))),
                    tipos_osm=dict(Counter(map(str, v['uso'][z]))),
                    compactas=int((z & (a < 24)).sum()), con_contraste_satelital=int((z & v['contraste']).sum()),
                    construccion_compartida_con_previas=int((z & v['vecinas']).sum()),
                    mediana_cobertura=round(float(np.median(v['apoyo'][z])), 5) if z.any() else None)

    def medir(z):
        err = np.abs(n[z] - f[z, 3])
        return dict(casos=int(z.sum()), diferencia_en_pisos=dict(Counter(map(str, err.astype(int)))),
                    control_anterior=int((z & repetido).sum()), compactas=int((z & (a < 24)).sum()),
                    grupos=dict(Counter(map(str, v['grupo'][z]))))

    resumen = dict(fuentes=fuentes, sha256_json=sha(json_tabla), bytes_gzip=len(comprimido),
                   sha256_auditoria=auditoria(salida/'auditoria_pisos_margen.csv', False),
                   sha256_control=auditoria(salida/'control_pisos_margen.csv', True),
                   sha256_reserva=auditoria(salida/'reserva_margen_no_activa.csv', False, reserva),
                   reserva_no_activa=desglose(reserva),
                   reserva_cobertura_inferior_a_mitad=int((reserva & (v['apoyo'] < .5)).sum()),
                   estimaciones=desglose(final),
                   grupos={k: desglose(final & (v['grupo'] == k)) for k in ('dominante', 'margen')},
                   ensayo_antes_del_recorte=int((elegible & prueba).sum()),
                   vetadas_satelite_dentro_recorte=int((elegible & (v['grupo'] != '') & v['veto'] & recorte).sum()),
                   control_exploratorio_osm=medir(control),
                   control_exploratorio_sin_repetidos=medir(control & ~repetido),
                   control_osm_dentro_del_recorte=medir(control & recorte & (v['grupo'] != 'aislada')),
                   limites='Inferencias, sin medición directa. Muestra pequeña y sesgada. El recorte sigue a la revisión de errores de control. Ver PISOS_MARGEN.md.',
                   creditos='Gerencia de Gestión Catastral de Barranquilla, CC BY-SA 4.0. © colaboradores de OpenStreetMap, ODbL. Veto de contradicciones con Open Buildings Temporal 2023 de Google Research, ODbL.')
    (salida/'diagnostico_pisos_margen.json').write_text(json.dumps(resumen, ensure_ascii=False, indent=2)+'\n', encoding='utf-8')
    print(resumen['estimaciones'])
    print(resumen['control_osm_dentro_del_recorte'])


if __name__ == '__main__':
    generar(*(Path(k) for k in sys.argv[1:]))
