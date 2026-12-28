"""Incluye miniaturas de Commons sin cambiar el contenido ni los créditos."""
import sys,json,gzip,base64,csv,re
from pathlib import Path

def empaquetar(carpeta,trayecto,destino,inventario):
    def leer(raiz,k):
        return json.loads((raiz/(k+'.json')).read_bytes())
    def grabar(nombre,d):
        data=gzip.compress(json.dumps(d,ensure_ascii=False,separators=(',',':')).encode(),compresslevel=7,mtime=0)
        (destino/(nombre+'.bin')).write_bytes(data)
        return len(data)
    fotos=leer(carpeta,'fotos')
    imagenes={f['id']:carpeta/'album' for f in fotos}
    tabla=leer(carpeta,'secuencias_pendientes')
    for q in leer(trayecto,'fotos'):
        if q['id'] in imagenes:continue
        fotos.append(q)
        imagenes[q['id']]=trayecto/'album'
    visitas={'mallorquin':[146262650,146262652,146262654],'san-nicolas':[20387075,23675156,35784891,144387933],'museo-caribe':[32487544,4247049,4477538],
          'intendencia':[35784883],'aduana':[35784893],'montoya':[153531123],'catedral':[49418770],
          'wtc':[49418831,179686456],'manzur':[158824405],'miss-universo':[49418719],
          'metrocentro':[35299928,35299935],'the-icon':[76348740],'villa-country':[27066453],
          'parque-alegra':[151197023],'abajo':[80905524]}
    visitas.update({'rosario':[4233672,189329501],'techno':[189328035,189328037],
          'checho':[189328027],'peluquero':[189328059],'calle-53':[189328066,189328076],
          'terraza-52':[189328084],'carnaval-52':[189328090],
          'balcon-50':[189328019,189328026],'porton-50':[189328016],
          'biosanar':[189328412,189328413],'lubrialf':[189328603,189328608,189328612],
          'casa-54':[189328614],'hermanos-mercado':[189328515],
          'la-preferida':[189329169],'casa-de-hierro':[189329171],
          'taller-arrieta':[189329184],'nuevo-renacer':[189329195],
          'tienda-53':[189328800],'bendicion':[189328827]})
    visitas.update({'anden-52':[189328118,189328121], 'anden-rojo':[189328135,189328137],
          'anden-azulejo':[189328283,189328285], 'rejilla-47':[189328661,189328665,189328682],
          'tachas-47':[189328903,189328907], 'tachas-46':[189328966,189328969,189328974]})
    for id,claves in visitas.items():
        for q in fotos:
            if q['id'] in claves:q['visita']=id
    def ordenar(f):
        hora=re.search(r'(\d\dH\d\dM\d\dS\d+)',f['titulo'])
        return (f['autor']=='kaartcam',hora[1] if hora else '',f['id'])
    fotos.sort(key=ordenar)
    pendientes=[f for f in tabla if f['id'] not in imagenes]
    assert len(imagenes)==len(fotos)
    assert sum(q['autor']=='kaartcam' for q in fotos)+len(pendientes)==500
    def clave(q):return q['id']
    peso=0
    for i in range(0,len(fotos),20):
        bloque={}
        for q in fotos[i:i+20]:
            k=clave(q)
            b=(imagenes[k]/f'{k}.jpg').read_bytes()
            assert q['autor'] and q['licencia'] and q['ficha'].startswith('https://commons.wikimedia.org/')
            assert q['enlaceLicencia'].startswith('https://creativecommons.org/') or (q['licencia']=='Dominio público' and q['enlaceLicencia']==q['ficha']+'#Licensing')
            tipo='jpeg' if b.startswith(b'\xff\xd8') else 'png' if b.startswith(b'\x89PNG') else 'webp' if b[8:12]==b'WEBP' else None
            assert tipo,k
            q['bloque']=i//20
            bloque[k]='data:image/'+tipo+';base64,'+base64.b64encode(b).decode()
        peso+=grabar('miniaturas'+(str(i//20) if i else ''),bloque)
    grabar('fotos',fotos)
    grabar('secuencias_pendientes',pendientes)
    inventario.mkdir(exist_ok=True,parents=True)
    (inventario/'fotos.json').write_text(json.dumps(fotos,ensure_ascii=False,indent=1)+'\n')
    with (inventario/'fotos.csv').open('w',encoding='utf-8-sig',newline='') as fp:
        campos='id lugar barrio fecha fechaCarga titulo autor licencia enlaceLicencia ficha ubicacion lat lon original'.split()
        w=csv.writer(fp,lineterminator='\n')
        w.writerow(campos)
        for f in fotos:
            fila=[f.get(k,'') for k in campos]
            w.writerow(["'"+v if isinstance(v,str) and v.startswith(('=','-','+','@')) else v for v in fila])
    with (inventario/'secuencia_sin_miniatura.csv').open('w',encoding='utf-8-sig',newline='') as fp:
        w=csv.writer(fp,lineterminator='\n')
        w.writerow(['página Commons','latitud','longitud','ficha'])
        for f in pendientes:w.writerow([f['id'],f['lat'],f['lon'],'https://commons.wikimedia.org/wiki/Special:Redirect/page/'+str(f['id'])])
    print(len(fotos),'fotos,',len(pendientes),'sin miniatura,',peso,'bytes de imágenes')

if __name__=='__main__':
    empaquetar(*(Path(a) for a in sys.argv[1:]))
