"""Construye el visor portátil a partir del callejero distrital y las fotos con crédito."""
from pathlib import Path
import csv,gzip,json,sys,base64
base=Path(__file__).resolve().parent

def hacer(vias,tabla,datos,salida):
    def leer(nombre):
        return json.loads(gzip.decompress((datos/(nombre+'.bin')).read_bytes()))
    con_foto=leer('fotos')
    recursos={}
    for i in sorted({f['bloque'] for f in con_foto}):
        recursos.update(leer('miniaturas'+(str(i) if i else '')))
    secuencia=leer('secuencias_pendientes')
    contornos=[q for q in leer('base')['zonas'] if q[0] in (1,2,5)]
    referencias=[]
    for origen in ('mapillary_osm','guia_municipal'):
        for q in json.loads((base/(origen+'.json')).read_bytes()):
            referencias.append([q['x'],q['z'],q.get('nombre') or q.get('vias') or 'Mapillary',q['url']])
    sectores={}
    puntos={}
    with tabla.open(encoding='utf-8-sig') as f:
        for r in csv.reader(f):
            if r[0].startswith("código"):continue
            tramo,d=r[0].split('_')
            puntos.setdefault(int(tramo),[]).extend([int(d),sectores.setdefault(r[2],len(sectores))])
    calles=[]
    with vias.open() as f:
        for linea in f:
            r=json.loads(linea)
            if r[0] in puntos:calles.append([*r,puntos[r[0]]])
    assert len(puntos)==len(calles)
    # Las leyendas se refieren a lo visible en la foto de archivo, sin asignar el local actual.
    observaciones={}
    for linea in (base/'ROTULOS.md').read_text().splitlines():
        if linea.startswith('| ['):
            _,id,_,referencia,detalle,*_=linea.split('|')
            k=int(id.split(']')[0].strip(' ['))
            observaciones[k]=[referencia.strip(),detalle.strip()]
    assert set(observaciones).issubset({f['id'] for f in con_foto})
    fotos=[]
    for q in con_foto:
        assert str(q['id']) in recursos
        fotos.append({k:q.get(k) for k in ('id','visita','titulo','lugar','barrio','x','z','fecha','fechaCarga','autor','licencia','enlaceLicencia','ficha','ubicacion','categoria')})
        if q['id'] in observaciones:fotos[-1]['nota']=observaciones[q['id']]
    def b64(obj):
        j=json.dumps(obj,ensure_ascii=False,separators=(',',':')).encode()
        return base64.b64encode(gzip.compress(j,compresslevel=6,mtime=0)).decode()
    html=(base/'atlas.html').read_text().replace('@@CARTOGRAFIA@@',b64([calles,list(sectores),contornos,fotos,secuencia,referencias,leer('numeracion'),leer('censo')]))
    html=html.replace('@@MINIATURAS@@',json.dumps(recursos,separators=(',',':')))
    lector=(datos.parent/'direcciones.js').read_text().replace('export function ','function ')
    html=html.replace('/*@@DIRECCIONES@@*/',lector)
    salida.write_text(html)
    print(salida.name,len(fotos),'fotos,',len(calles),'segmentos,',salida.stat().st_size,'bytes')

if __name__=='__main__':
    hacer(*(Path(x) for x in sys.argv[1:]))
