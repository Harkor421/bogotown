"""Muestreo bilineal de los COG locales. Parámetros: ruta TIFF, carpeta de comparar_dsm.py opcional."""
import sys,json
from pathlib import Path
sys.dont_write_bytecode=True
base=Path(__file__).resolve().parent
sys.path.insert(0,sys.argv[2]if len(sys.argv)>2 else str(base.parent))
from comparar_dsm import alturas,muestra
m=alturas(Path(sys.argv[1]))
datos=json.loads((base/'perfil.json').read_text())
salida=[]
for p in datos:
 h,n,lo,hi=muestra(m,p['x']/109288-74.8,11-p['z']/110615)
 salida.append(dict(via=p['via'],id=p['id'],x=p['x'],z=p['z'],bilineal=round(h,3),masProximo=round(n,3),min3x3=round(lo,3),max3x3=round(hi,3)))
print(json.dumps(salida,indent=1))
