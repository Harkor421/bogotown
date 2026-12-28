"""Descarga únicamente polígonos y atributos constructivos de las capas públicas 310 o 305.

Python 3.10+, curl. Usar carpeta nueva para obtener una nueva instantánea.
Admite reanudar en caso de interrupción manteniendo el recuento inicial.
"""
import datetime, hashlib, json, pathlib, subprocess, sys
from urllib.parse import urlencode

BASE='https://miciudad.barranquilla.gov.co/server/rest/services/catastro/datosabiertos/MapServer/310'
FILTRO='estado_construccion=1 AND total_pisos>0'
CAMPOS='objectid,total_pisos,altura_total_construccion'
def consulta(**valores):
    url=BASE+'/query?'+urlencode(valores)
    b=subprocess.check_output(['curl','--compressed','-fsS','--max-time','45','--retry','4',url])
    d=json.loads(b)
    if 'error' in d: raise ValueError(d['error'])
    return d,b
def descargar(carpeta):
    carpeta.mkdir(parents=True,exist_ok=True)
    ficha=carpeta/'fuente.json'
    cuenta=consulta(where=FILTRO,f='json',returnCountOnly='true')[0]['count']
    meta=dict(capa=BASE,filtro=FILTRO,campos=CAMPOS,cantidad=cuenta)
    if ficha.exists():
        previa=json.loads(ficha.read_text())
        if any(previa.get(k)!=v for k,v in meta.items()): raise ValueError('Origen distinto. Empieza con otra carpeta.')
        meta=previa
    else:
        meta['inicio']=datetime.datetime.now(datetime.timezone.utc).isoformat()
        ficha.write_text(json.dumps(meta,ensure_ascii=False,indent=2))
    leidas=0
    ultimo=0
    sello=hashlib.sha256()
    while leidas<cuenta:
        nombre=carpeta/f'{leidas:08}.geojson'
        if nombre.exists():
            datos=nombre.read_bytes()
            pagina=json.loads(datos)
        else:
            pagina,datos=consulta(where=f'{FILTRO} AND objectid>{ultimo}',f='geojson',outSR=4326,
              geometryPrecision=7,outFields=CAMPOS,resultRecordCount=2000,orderByFields='objectid')
        entidades=pagina['features']
        if not entidades: raise ValueError(f'Página vacía tras {leidas} registros')
        for e in entidades:
            siguiente=e['properties']['objectid']
            if siguiente<=ultimo: raise ValueError('orden o duplicación de claves')
            ultimo=siguiente
        if not nombre.exists():
            tmp=nombre.with_suffix('.tmp')
            tmp.write_bytes(datos)
            tmp.replace(nombre)
        sello.update(datos)
        leidas+=len(entidades)
        if leidas%20000==0 or leidas>=cuenta: print(leidas,cuenta,flush=True)
    if leidas!=cuenta or consulta(where=FILTRO,f='json',returnCountOnly='true')[0]['count']!=cuenta:
        raise ValueError('Cambió el recuento al descargar. Reintenta con una nueva carpeta.')
    if meta.get('sha256',sello.hexdigest())!=sello.hexdigest(): raise ValueError('Instantánea alterada')
    meta['sha256']=sello.hexdigest()
    ficha.write_text(json.dumps(meta,ensure_ascii=False,indent=2)+'\n')
    print(meta)
if __name__=='__main__':
    if sys.argv[2:]==['--unidades']:
        BASE=BASE.replace('/310','/305')
        FILTRO="estado_unidad_construccion=1 AND tipo_planta='Piso' AND planta_ubicacion>1"
        CAMPOS='objectid,planta_ubicacion'
    descargar(pathlib.Path(sys.argv[1]))
