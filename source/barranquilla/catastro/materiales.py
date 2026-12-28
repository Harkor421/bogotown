"""Enlaza exclusivamente atributos constructivos publicados por Gerencia de Gestión Catastral.
Python 3.10 en adelante y curl. Resultado CC BY-SA 4.0. Véase MATERIALES.md.
"""
import argparse, collections, csv, datetime, gzip, hashlib, json, os, pathlib, subprocess, time, urllib.parse
Base = pathlib.Path
URL = 'https://miciudad.barranquilla.gov.co/server/rest/services/catastro/datosabiertos/MapServer/'
campos = ('cubierta', 'muros', 'cubrimiento_muros')
pasos = [(310, 5, 'objectid,planta_ubicacion,estado_unidad_construccion,tipo_planta'), (305, 6, 'objectid'), (505, 11, ','.join(campos))]


def serial(v):
    return json.dumps(v, separators=(',', ':'), ensure_ascii=False).encode()


def guardar(archivo, b):
    temporal = archivo.with_suffix('.tmp')
    temporal.write_bytes(b)
    temporal.replace(archivo)


def leer(path):
    return json.loads(gzip.decompress(path.read_bytes()))


def sellar(bs):
    return hashlib.sha256(bs).hexdigest()


def guardar_gzip(path, b):
    guardar(path, gzip.compress(b, mtime=0))


def consulta(cache, ruta):
    """Lee JSON público sin autenticación y guarda una copia comprimida de cada consulta."""
    f = cache / (sellar(ruta.encode()) + '.json.gz')
    if f.exists():
        return leer(f)
    if os.environ.get('BAQ_SIN_RED') == '1':
        raise FileNotFoundError(f)
    time.sleep(0.52)
    resp = subprocess.run(['curl', '--compressed', '-fsS', '--max-time', '55', URL + ruta], capture_output=True)
    if resp.returncode:
        raise RuntimeError('HTTP en ' + ruta.split('?')[0] + ' ' + resp.stderr.decode()[:255])
    q = json.loads(resp.stdout)
    if 'error' in q:
        raise RuntimeError(q['error'])
    guardar_gzip(f, resp.stdout)
    return q


def cadena(cache, paso, ids):
    """El servidor puede truncar exactamente en 2.000 sin indicar exceededTransferLimit. Se divide el grupo y se vuelven a pedir las mitades."""
    tabla, rel, lista = pasos[paso]
    ids = sorted(set(ids))
    if not ids:
        return {}
    if len(ids) > 960:
        x = {}
        for i in range(0, len(ids), 960):
            x.update(cadena(cache, paso, ids[i:i + 960]))
        return x
    params = dict(f='json', returnGeometry='false', objectIds=','.join(map(str, ids)), relationshipId=rel, outFields=lista, resultRecordCount=2000)
    q = consulta(cache, str(tabla) + '/queryRelatedRecords?' + urllib.parse.urlencode(params, safe=','))
    grupos = q['relatedRecordGroups']
    if q.get('exceededTransferLimit') or sum((len(g['relatedRecords']) for g in grupos)) >= 2000:
        if len(ids) == 1:
            raise ValueError('Relación de más de 2000 filas para ' + str(ids[0]))
        mid = len(ids) // 2
        return cadena(cache, paso, ids[:mid]) | cadena(cache, paso, ids[mid:])
    salida = {}
    for g in grupos:
        clave = g['objectId']
        if clave not in ids or clave in salida:
            raise ValueError('Identificador de origen inválido')
        datos = [d['attributes'] for d in g['relatedRecords']]
        if any((set(row) != set(lista.split(',')) for row in datos)):
            raise ValueError('Campos inesperados')
        if paso == 0:
            datos = [r for r in datos if r['estado_unidad_construccion'] == 1 and r['tipo_planta'] == 'Piso' and (r['planta_ubicacion'] > 0)]
        if datos:
            salida[clave] = datos
    return salida


def resolver(cache, lote, dom):
    """Vincula edificios con unidades, características y materiales. Solo la planta superior aporta cubierta y la inferior aporta muros."""
    capas = []
    ids = lote
    for i in range(3):
        capa = cadena(cache, i, ids)
        capas.append(capa)
        if i < 2:
            ids = [r['objectid'] for valores in capa.values() for r in valores]
    planta, ficha, texturas = capas
    resultado = {}
    for k, unidades in planta.items():
        unidades = [u for u in unidades if u['planta_ubicacion'] <= 55]
        if not unidades:
            continue
        pisos = [v['planta_ubicacion'] for v in unidades]
        attrs = []
        for unit in unidades:
            p = unit['planta_ubicacion']
            for ft in ficha.get(unit['objectid'], []):
                for a in texturas.get(ft['objectid'], []):
                    attrs.append((p, a))
        codigos = []
        for campo in campos:
            objetivo = max(pisos) if campo == 'cubierta' else min(pisos)
            valores = {a[campo] for piso, a in attrs if piso == objetivo and a[campo]}
            if campo == 'cubierta' and 'Placa_Impermeabilizada_Lujosa_U_Ornamental' in valores:
                valores.remove('Placa_Impermeabilizada_Lujosa_U_Ornamental')
                valores.add('Placa_Impermeabilizada_Cubierta_Lujosa_U_Ornamental')
            n = dom[campo].index(next(iter(valores))) + 1 if len(valores) == 1 and valores.issubset(dom[campo]) else 0
            codigos.append(n)
        if any(codigos):
            resultado[k] = [codigos[0], codigos[1], 0, codigos[2]]
    return resultado


def ejecutar():
    cmd = argparse.ArgumentParser()
    cmd.add_argument('catastro', type=Base, help='Directorio con analisis/auditoria.csv.gz, final/pisos.bin y final/complemento.bin')
    cmd.add_argument('--destino', type=Base, default=Base('final'))
    cmd.add_argument('--cache', type=Base, default=Base('cache_materiales'))
    cmd.add_argument('--lotes', type=int, default=1000)
    args = cmd.parse_args()
    cat = args.catastro
    cache = args.cache
    cache.mkdir(parents=True, exist_ok=True)
    args.destino.mkdir(parents=True, exist_ok=True)
    archivo = cat / 'analisis/auditoria.csv.gz'
    if not archivo.exists():
        archivo = cat / 'auditoria.csv.gz'
    with gzip.open(archivo, 'rt') as stream:
        filas = list(csv.DictReader(stream))
    cruce = {int(r['objeto_catastral']): int(r['via_osm']) for r in filas}
    pisos = leer(cat / 'final/pisos.bin')
    incompatibles = {int(r['objeto_catastral']) for r in filas if r['aplicar'] == '1' and r['via_osm'] not in pisos or (r['pisos_osm'] and r['pisos_osm'] != r['pisos_catastro'])}
    aux = {r[0] for v in leer(cat / 'final/complemento.bin').values() for r in v}
    if len(cruce) != len(filas) or len(set(cruce.values())) != len(cruce) or aux.intersection(cruce):
        raise ValueError('Los identificadores no son únicos')
    meta = consulta(cache, '535?f=json')
    dom = {x['name']: [q['code'] for q in x['domain']['codedValues']] for x in meta['fields'] if x['name'] in campos}
    if sellar(serial(dom)) != 'fa574affe0206a79db1b51e0ca5107d6b691d1e94c40ace8f80a466b9e091a53':
        raise ValueError('Cambió el dominio de materiales. Revisar códigos antes de compilar.')
    entrada = sorted(set(cruce) | aux)
    salida = {'osm': [], 'catastro': []}
    tam = 720
    for n in range(min(args.lotes, (len(entrada) + tam - 1) // tam)):
        keys = entrada[tam * n:tam * (n + 1)]
        resultados = resolver(cache, keys, dom)
        for k, row in sorted(resultados.items()):
            if k in incompatibles:
                row[0] = 0
            if not any(row):
                continue
            if k in cruce:
                salida['osm'].append([cruce[k], *row])
            else:
                salida['catastro'].append([k, *row])
        for rows in salida.values():
            rows.sort()
        contenido = serial(salida)
        resumen = {
            'fuente': URL,
            'licencia': 'Gerencia de Gestión Catastral de Barranquilla · CC BY-SA 4.0. Comparación espacial con cartografía de © colaboradores de OpenStreetMap, ODbL.',
            'fecha': datetime.datetime.fromtimestamp((cache / (sellar(b'535?f=json') + '.json.gz')).stat().st_mtime, datetime.timezone.utc).date().isoformat(),
            'objetivo': len(entrada),
            'revisadas': min((n + 1) * tam, len(entrada)),
            'conteos': {k: len(r) for k, r in salida.items()},
            'cruces_con_discrepancia_de_pisos': len(incompatibles),
            'dominios': dom,
            'frecuencias': {c: dict(collections.Counter((r[i] for grupo in salida.values() for r in grupo))) for c, i in zip(campos, [1, 2, 4])},
            'sha256': sellar(contenido),
        }
        guardar_gzip(args.destino / 'materiales.bin', contenido)
        guardar(args.destino / 'diagnostico_materiales.json', json.dumps(resumen, ensure_ascii=False, indent=2).encode())
        print(n + 1, resumen['revisadas'], resumen['conteos'], flush=True)

if __name__ == '__main__':
    ejecutar()
