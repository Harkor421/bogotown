"""Catálogo público KartaView. Una página por celda. No descarga fotos.
Exporta el número de observaciones localizadas, sin dar por hecho que se ven fachadas.
"""
from pathlib import Path
from urllib.parse import urlencode
from urllib.request import urlopen,Request
import json, datetime,time,csv
D=Path(__file__).resolve().parent
CACHE=D/'kv'
CACHE.mkdir(exist_ok=True)
# Margen de un metro con respecto al rectángulo jugable.
X0,Z0,X1,Z1=-9651,-8621,7801,14001
xlon=lambda x: x / 109288 - 74.8
zlat=lambda z: 11 - z / 110615
def casillas():
    for i in range(4):
        for j in range(5):
            x=lambda u:xlon(X0+(X1-X0)*u/4)
            z=lambda u:zlat(Z0+(Z1-Z0)*u/5)
            yield f'{i}{j}', dict(nwLat=f'{z(j):.7f}',nwLng=f'{x(i):.7f}',seLat=f'{z(j+1):.7f}',seLng=f'{x(i+1):.7f}', itemsPerPage=50)
rows={}
cuadros=[]
for identificador,params in casillas():
    enlace='https://api.kartaview.org/2.0/photo/?'+urlencode(params)
    cache=CACHE/(identificador+'.json')
    if cache.exists():
        data=json.loads(cache.read_text())
    else:
        time.sleep(2)
        req=Request(enlace,headers={'User-Agent':'Barranquilla-photo-location-index/1.0 (public metadata research)'})
        with urlopen(req,timeout=35)as f: data=json.load(f)
        if data.get('status',{}).get('apiCode')!=600:
            raise RuntimeError((enlace,data.get('status')))
        cache.write_text(json.dumps(data,ensure_ascii=False))
    page=data['result']
    print(identificador,len(page['data']),page['hasMoreData'],flush=True)
    cuadros.append({'id':identificador,'url':enlace,'cantidad':len(page['data']),'mas':page['hasMoreData']})
    for q in page['data']:
        lon,lat=float(q['lng']),float(q['lat'])
        x,z=round((lon+74.8)*109288,2),round((11-lat)*110615,2)
        if not(-9650<=x<=7800 and -8620<=z<=14000):continue
        usuario=q.get('user')or {}
        credito=usuario.get('username')or usuario.get('name')or ''
        rows[q['id']]={'id':q['id'],'secuencia':q.get('sequenceId'),'indice':q.get('sequenceIndex'),'lon':lon,'lat':lat,'x':x,'z':z,'rumbo':q.get('heading'),'fecha':q.get('shotDate'),'autor':credito,'credito':'Grab y colaboradores de KartaView','licencia':'https://creativecommons.org/licenses/by-sa/4.0/','url':'https://kartaview.org/details/'+str(q['sequenceId'])+'/'+str(q['sequenceIndex']),'metadatos':enlace}
(D/'cuadros_kartaview.json').write_text(json.dumps(cuadros,indent=1,ensure_ascii=False))
(D/'kartaview.json').write_text(json.dumps(list(rows.values()),indent=1,ensure_ascii=False))
