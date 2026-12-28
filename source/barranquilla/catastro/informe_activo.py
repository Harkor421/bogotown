"""Cuenta centros de los volúmenes activos del inventario de Barranquilla.

Python 3.10+, NumPy, Shapely 2.0+. Solo lee tres entradas locales.
python3 informe_activo.py inventario/edificios.csv cobertura salida
"""
import argparse
import csv
import hashlib
import json
from pathlib import Path

import numpy as np
import shapely as s

# Estas etiquetas describen la decisión de inventario.mjs, no su precisión.
BASES = {
    'osm_metros': 'OSM · metros',
    'osm_pisos': 'OSM · pisos',
    'catastro_pisos': 'Catastro · pisos',
    'catastro_cruce': 'Catastro · cruce',
    'catastro_area': 'Catastro · inferencia por área',
    'catastro_inferencia': 'Catastro · inferencia 305 y 310',
    'catastro_nucleo': 'Catastro · núcleo 305 y 310',
    'catastro_secuencia': 'Catastro · secuencia 305 y 310',
    'patrimonio': 'Ficha patrimonial · siete niveles',
    'catastro_altos': 'Catastro · torre contrastada 305 y 310',
    'porteria_firenze': 'Firenze · portería escalonada',
    'plaza_miramar': 'Miramar Plaza · niveles y fotos',
    'catastro_local': 'Catastro · correspondencia local 305 y 310',
    'catastro_margen': 'Catastro · inferencia con margen 305 y 310',
    'catastro_miramar': 'Catastro · cruce Miramar 305 y 310',
    'fotos_y_plantas': 'plantas y fotos · altura estimada',
    'contraste_miramar': 'contraste de Miramar · altura estimada',
    'diseno_aproximado': 'diseño aproximado',
    'tipo_y_tamano': 'estimación por tipo y tamaño',
}
IGAC = 'https://mapas2.igac.gov.co/server/rest/services/TerrenosPreRec/FeatureServer/1/query?where=mpcodigo%3D%2708001%27&outFields=mpcodigo%2Cmpnombre&outSR=4326&f=geojson'
POT = 'https://www.datos.gov.co/resource/qui6-qeux.geojson'


def poligonos(ruta):
    datos = ruta.read_bytes()
    capa = json.loads(datos)
    geo = s.get_parts(s.from_geojson(datos))
    if (len(geo) != len(capa['features']) or not s.is_valid(geo).all()
            or s.is_empty(geo).any() or not np.isin(s.get_type_id(geo), [3, 6]).all()):
        raise ValueError(f'Geometrías incorrectas en {ruta.name}')
    s.prepare(geo)
    return geo, [f['properties'] for f in capa['features']], hashlib.sha256(datos).hexdigest()


def inventario(ruta):
    sello = hashlib.sha256()
    with ruta.open('rb') as f:
        for trozo in iter(lambda: f.read(1024**2), b''):
            sello.update(trozo)
    ids = set()
    x, z, pisos, base = [], [], [], []
    codigo = {titulo: i for i, titulo in enumerate(BASES.values())}
    with ruta.open(encoding='utf-8-sig', newline='') as f:
        r = csv.reader(f)
        cab = next(r)
        posiciones = [cab.index(c) for c in ('origen', 'id', 'x m', 'z m', 'pisos de referencia', 'base de la altura')]
        for fila in r:
            origen, identificador, u, v, p, razon = (fila[i] for i in posiciones)
            if not identificador or (origen, identificador) in ids:
                raise ValueError(f'Identificador vacío o repetido en la fila {r.line_num}')
            ids.add((origen, identificador))
            if razon not in codigo or (p and int(p) < 1):
                raise ValueError(f'Revisar pisos o nueva base de altura en la fila {r.line_num}')
            x.append(float(u))
            z.append(float(v))
            pisos.append(bool(p))
            base.append(codigo[razon])
    lon, lat = -74.8 + np.asarray(x)/109288, 11 - np.asarray(z)/110615
    if not x or not (np.isfinite(lon) & np.isfinite(lat)).all():
        raise ValueError('Inventario vacío o coordenadas no finitas')
    return lon, lat, np.asarray(pisos), np.asarray(base), sello.hexdigest()


def informe(archivo, capas, salida):
    distrito, datos, hd = poligonos(capas/'distrito.geojson')
    barrios, zonas, hb = poligonos(capas/'barrios.geojson')
    if len(datos) != 1 or datos[0].get('mpcodigo') != '08001':
        raise ValueError('Se requiere el municipio 08001 del IGAC')
    if len(zonas) != 189:
        raise ValueError('Revisar la edición del POT antes de actualizar la serie')
    lon, lat, pisos, base, hi = inventario(archivo)
    dentro = s.intersects_xy(distrito[0], lon, lat)
    # La caja solo reduce el número de puntos a probar. La pertenencia final
    # depende de la geometría completa, incluidos huecos y multipolígonos.
    unica = np.full(len(lon), -1)
    for k, poligono in enumerate(barrios):
        u, v, U, V = poligono.bounds
        i = np.flatnonzero((u <= lon) & (lon <= U) & (v <= lat) & (lat <= V))
        j = i[s.intersects_xy(poligono, lon[i], lat[i])]
        unica[j] = np.where(unica[j] == -1, k, -2)

    def contar(mask):
        hist = np.bincount(base[mask], minlength=len(BASES))
        n = int(mask.sum())
        npisos = int((mask & pisos).sum())
        solo_metros = int((mask & ~pisos & (base == list(BASES).index('osm_metros'))).sum())
        if sum(hist) != n:
            raise ValueError('Base de altura ausente o duplicada')
        return dict(volumenes=n, con_pisos_referencia=npisos, solo_metros_osm=solo_metros,
                    con_pisos_o_metros=npisos + solo_metros,
                    sin_pisos_ni_metros=n - npisos - solo_metros,
                    **dict(zip(BASES, map(int, hist))))

    filas = [dict(fila_pot=k+1, barrio=r.get('nombre') or '', localidad=r.get('localidad') or '',
                  pieza_urbana=r.get('pieza_urba') or '', **contar(dentro & (unica == k)))
             for k, r in enumerate(zonas)]
    resumen = dict(
        fuentes=dict(igac=IGAC, pot=POT, sha256_distrito=hd, sha256_pot=hb, sha256_edificios_csv=hi),
        metodo='Una fila por volumen activo. Intersección puntual del centro de edificios.csv con IGAC 08001 y POT, incluidos los bordes. Los polígonos del CSV solo incluyen asignaciones únicas dentro del distrito.',
        referencia='Pisos de referencia no vacíos o base OSM · metros. Incluye inferencias y diseños aproximados. La altura dibujada por sí sola no cuenta como referencia.',
        columnas_base_de_la_altura=BASES,
        total=contar(np.ones(len(lon), dtype=bool)), distrito=contar(dentro),
        distrito_en_un_poligono_del_pot=contar(dentro & (unica >= 0)),
        distrito_sin_poligono_del_pot=contar(dentro & (unica == -1)),
        distrito_con_varios_poligonos_pot=contar(dentro & (unica == -2)),
        fuera_del_distrito=contar(~dentro),
        fuera_del_distrito_con_interseccion_pot=int((~dentro & (unica != -1)).sum()),
        poligonos_pot=len(filas), poligonos_con_volumenes=sum(r['volumenes'] > 0 for r in filas),
        barrios_con_nombre_y_volumenes=len({r['barrio'] for r in filas if r['barrio'] and r['volumenes']}),
        volumenes_de_poligonos_sin_nombre=sum(r['volumenes'] for r in filas if not r['barrio']))
    for campo, n in resumen['distrito'].items():
        suma = sum(r[campo] for r in filas)
        if (n + resumen['fuera_del_distrito'][campo] != resumen['total'][campo]
                or suma != resumen['distrito_en_un_poligono_del_pot'][campo]
                or suma + resumen['distrito_sin_poligono_del_pot'][campo]
                + resumen['distrito_con_varios_poligonos_pot'][campo] != n):
            raise ValueError(f'No cuadra la suma de {campo}')
    salida.mkdir(parents=True, exist_ok=True)
    with (salida/'barrios_activos.csv').open('w', newline='', encoding='utf-8-sig') as f:
        w = csv.DictWriter(f, lineterminator='\n', fieldnames=list(filas[0]))
        w.writeheader()
        w.writerows(sorted(filas, key=lambda r: (not r['barrio'], r['barrio'])))
    (salida/'cobertura_activa.json').write_text(json.dumps(resumen, ensure_ascii=False, indent=2)+'\n', encoding='utf-8')
    print(json.dumps(resumen['distrito'], ensure_ascii=False))


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('archivo', type=Path, help='edificios.csv de inventario.mjs')
    parser.add_argument('capas', type=Path, help='Carpeta con distrito.geojson y barrios.geojson')
    parser.add_argument('salida', type=Path, help='Destino de las dos tablas agregadas')
    informe(**vars(parser.parse_args()))
