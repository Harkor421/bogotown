"""Empaqueta gráficos de los locales incluidos en el juego sin cambiar sus bytes."""
import base64,gzip,json,sys,re,hashlib
from pathlib import Path
def empaquetar(fuentes,carpeta):
    tabla={}
    for path in fuentes:
        for k,uri in json.loads(path.read_text()).items():
            if not re.fullmatch('[a-z0-9-]+',k):raise ValueError(k)
            if k in tabla:continue
            cab,datos=uri.split(',',1)
            imagen=base64.b64decode(datos,validate=True)
            if len(imagen)>350000:raise ValueError(k)
            if cab=='data:image/png;base64':
                assert imagen.startswith(b'\x89PNG\r\n\x1a\n')
            elif cab=='data:image/svg+xml;base64':
                assert b'<svg' in imagen and not re.search(rb'<(?:script|foreignObject|image|iframe|use\b[^>]*?href=["\'](?:https?:|data:))|\son\w+\s*=|@import|url\(\s*["\']?https?:',imagen,re.I),k
            elif cab=='data:image/jpeg;base64':assert imagen[:3]==b'\xff\xd8\xff'
            elif cab=='data:image/webp;base64':assert imagen[:4]==b'RIFF' and imagen[8:12]==b'WEBP'
            else:raise ValueError(cab)
            tabla[k]=uri
    serial=json.dumps(tabla,sort_keys=True,separators=(',',':')).encode()
    carpeta.write_bytes(gzip.compress(serial,mtime=0))
    print(len(tabla), 'marcas',hashlib.sha256(serial).hexdigest())
if __name__=='__main__':
    if len(sys.argv)<3:raise SystemExit('compilar_marcas.py destino.bin logos.json [otra.json …]')
    empaquetar([Path(s) for s in sys.argv[2:]],Path(sys.argv[1]))
