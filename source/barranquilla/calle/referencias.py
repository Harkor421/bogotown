"""Índice de señales y vistas de calle en OSM con los identificadores publicados.
Uso: python3 referencias.py /ruta/a/completo.ndjson [--actualizar]
El fichero de entrada es el emitido por el extractor OSM de Barranquilla.
"""
from collections import defaultdict
from pathlib import Path
from urllib.parse import urlencode
from urllib.request import Request,urlopen
import csv,json,math,sys
D=Path(__file__).resolve().parent
f=D/'enlaces_osm.json'
consulta='[out:json][timeout:30];nwr[~"(^|:)(image|mapillary|panoramax|kartaview|openstreetcam|flickr|wikimedia_commons)(:|$)"~"."](10.8734,-74.8884,11.0780,-74.7286)->.f;(.f;node(r.f:"sign");way(r.f:"from");way(r.f:"to"););out geom;'
if '--actualizar' in sys.argv or not f.exists():
    req=Request('https://overpass-api.de/api/interpreter',data=urlencode({'data':consulta}).encode(),
                headers={'User-Agent':'Barranquilla-photo-location-index/1.0 (OpenStreetMap / Location URLs)'})
    with urlopen(req,timeout=45) as r:d=json.load(r)
    if d.get('remark') or 'elements' not in d:raise RuntimeError('Respuesta incompleta de Overpass')
    f.write_text(json.dumps(d,ensure_ascii=False))
d=json.loads(f.read_text())
datos=d['elements']
raw={(e['type'],e['id']):e for e in datos}
def xy(p):
    return (p['lon']+74.8)*109288,(11-p['lat'])*110615
def sitio(p):
    x,z=xy(p)
    return {'lat':round(p['lat'],7),'lon':round(p['lon'],7),'x':round(x,1),'z':round(z,1)}
def guardar(nombre,filas):
    (D/(nombre+'.json')).write_text(json.dumps(filas,ensure_ascii=False,indent=1)+'\n')
    if not filas:return
    with (D/(nombre+'.csv')).open('w',newline='',encoding='utf-8-sig')as out:
        obj=csv.DictWriter(out,fieldnames=filas[0].keys())
        obj.writeheader();obj.writerows(filas)
def osm(tipo,id):
    return f'https://www.openstreetmap.org/{tipo}/{id}'
def grupos():
    g=defaultdict(list)
    for e in datos:
        for id in e.get('tags',{}).get('mapillary','').split(';'):
            if id.isdigit():g[id].append(e)
    return g
def ancla(grupo):
    for e in grupo:
        for t in e.get('members',[]):
            if t['role']=='sign'and t['type']=='node':
                return raw['node',t['ref']],t['ref'],'nodo de señal',0
        if e['type']=='node':return e,e['id'],'objeto OSM',0
    # Cuando OSM no identifica la ubicación de la señal, conservar el extremo
    # del tramo de aproximación más cercano al de salida. No es la cámara.
    candidatos=[]
    for e in grupo:
        if e['type']!='relation':continue
        vias=lambda rol:[raw['way',m['ref']]for m in e['members']if m['type']=='way'and m['role']==rol]
        for a in vias('from'):
            for b in vias('to'):
                for n,p in zip(a['nodes'],a['geometry']):
                    for q in b['geometry']:
                        candidatos.append((math.dist(xy(p),xy(q)),n,p))
    if candidatos:
        distancia,n,p=min(candidatos,key=lambda c:c[0])
        return p,n,'extremo de tramo aproximado' if distancia>.05 else 'nodo común a dos vías',round(distancia,1)
    return None,None,None,None
def marcas():
    tabla=[]
    for foto,referencias in grupos().items():
        p,n,t,m=ancla(referencias)
        if p is None:continue
        if not(-9650<=xy(p)[0]<=7800 and -8620<=xy(p)[1]<=14000):continue
        vias=[]
        destinos=[]
        for r in referencias:
            for miembro in r.get('members',[]):
                if miembro['type']!='way':continue
                via=raw.get(('way',miembro['ref']),{}).get('tags',{}).get('name')
                if via:vias.append(via)
            for campo in ['destination','destination:street']:
                valor=r['tags'].get(campo)
                if valor:destinos.extend(valor.split(';'))
        tabla.append(dict(id=foto,**sitio(p),ubicacion=t,distancia_entre_tramos_m=m,
           vias=' / '.join(dict.fromkeys(vias)),destinos=' · '.join(dict.fromkeys(destinos)),
           url=f'https://www.mapillary.com/app/?pKey={foto}&focus=photo',
           nodo=osm('node',n),objetos=' '.join(osm(r['type'],r['id'])for r in referencias),
           fuente='© colaboradores de OpenStreetMap (ODbL) · Mapillary',
           fecha_datos=d['osm3s']['timestamp_osm_base'],
           imagen='Referencia a una foto sin verificar. Consultar autor, perfil y licencia en Mapillary antes de reutilizar.'))
    return tabla
def centro(v):
    if len(v)==2:return v[0]*.1,v[1]*.1
    p=list(zip(v[::2],v[1::2]))
    a=x=z=0
    for (i,j),(k,l) in zip(p,p[1:]+p[:1]):
        det=i*l-j*k;a+=det;x+=(i+k)*det;z+=(j+l)*det
    return x/(30*a),z/(30*a)
def municipal(ruta):
    # Correspondencias manuales entre la foto del documento y el objeto cartográfico.
    # 'f' identifica el inventario patrimonial. 'g' identifica la guía turística.
    urls={'f':'https://www.barranquilla.gov.co/wp-content/uploads/dlm_uploads/2024/08/2-fichas-de-inventario-de-bienes-culturales-inmuebles-consolidadas.pdf',
          'g':'https://www.barranquilla.gov.co/wp-content/uploads/2025/02/sitios-de-interes.pdf'}
    titulos={'f':'Fichas de inventario de bienes culturales inmuebles (publicadas en 2024)',
             'g':'Guía turística, sitios de interés (publicada en 2025)'}
    guia=[
    ('f',3,681680382,'Banco de la República','dos tomas de calle frente a la plaza'),
    ('f',9,111067420,'Catedral Metropolitana María Reina','paño frontal, pórtico y escalinata'),
    ('f',12,1547757752,'Iglesia del Sagrado Corazón de Jesús','esquinas y frente en distintas épocas'),
    ('g',2,1004988083,'Casa del Carnaval','recinto contiguo al museo, vista de acceso'),
    ('g',3,676847544,'Antigua Intendencia Fluvial','detalle de esquina y ventanas'),
    ('g',5,1004988083,'Museo del Carnaval','aletas de color de la fachada'),
    ('g',6,782421123,'Museo del Atlántico','detalle de ventanas y balcones'),
    ('g',9,111067420,'Catedral Metropolitana María Reina','detalle del frente iluminado'),
    ('g',10,101518306,'San Nicolás de Tolentino','campanario y entorno de calle'),
    ('g',10,405955106,'Inmaculada Concepción','fachada, escalinata y puerta'),
    ('g',11,1272774448,'Nuestra Señora del Carmen','paño central, pórtico y torres'),
    ('g',11,1262714171,'Iglesia de San Roque','frente con ambas agujas'),
    ('g',12,288360858,'Nuestra Señora de Chiquinquirá','vista elevada de las torres y la cúpula'),
    ('g',14,815351398,'Ventana al Mundo','vista elevada y rotonda'),
    ('g',16,-8722968110,'Joe Arroyo','detalle de estatua y pedestal'),
    ('g',16,552416148,'La María Mulata','escultura en el parque homónimo, ubicación aproximada'),
    ('g',17,907107216,'Ventana de Campeones','vista elevada de la rotonda y entorno')]
    ids={g[2]for g in guia}
    lugares={}
    with open(ruta) as h:
        for linea in h:
            if linea[1]!='"' and int(linea.split(',')[0][1:]) in ids:
                id,t,v=json.loads(linea);lugares[id]=centro(v)
    tabla=[]
    for coleccion,pagina,id,nombre,nota in guia:
        x,z=lugares[id]
        p=sitio({'lon':x/109288-74.8,'lat':11-z/110615})
        tabla.append(dict(nombre=nombre,**p,ubicacion='objeto cartográfico, no posición de cámara',
            referencia=nota,url=urls[coleccion]+'#page='+str(pagina),pagina=pagina,
            objeto=osm('node'if id<0 else 'way',abs(id)),
            fuente='Alcaldía de Barranquilla · '+titulos[coleccion],
            credito_ubicacion='© colaboradores de OpenStreetMap (ODbL)',
            uso='Solo enlace y referencia visual. Licencia de reproducción de la foto sin confirmar.'))
    return tabla
if __name__=='__main__':
    if len(sys.argv)<2:raise SystemExit('Uso: python3 referencias.py completo.ndjson [--actualizar]')
    m=marcas();s=municipal(sys.argv[1])
    guardar('mapillary_osm',m);guardar('guia_municipal',s)
    print(len(m),'claves de Mapillary,',len(s),'referencias municipales')
