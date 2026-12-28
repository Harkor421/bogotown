"""Tras la selección y las comprobaciones de residencias.py, generar el paquete local."""
from pathlib import Path
import json, gzip, sys
src=Path(__file__).resolve().parent
lista=json.loads(Path(sys.argv[1]).read_text())
assert len({q[0] for q in lista})==len(lista)==365
assert all(len(q)==7 and q[6][:2]==q[6][-2:] for q in lista)
construcciones=json.loads((src/'brisas64.json').read_text())
datos=dict(lista=lista,construcciones=construcciones)
destino=src.parents[2]/'dist/barranquilla/datos/residencias.bin'
destino.write_bytes(gzip.compress(json.dumps(datos,separators=(',',':'),ensure_ascii=False,allow_nan=False).encode(),mtime=0))
