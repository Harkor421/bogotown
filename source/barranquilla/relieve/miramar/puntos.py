from pathlib import Path
from pyproj import Transformer
import subprocess,sys,re,json
fichero=Path(sys.argv[1])
deplano=Transformer.from_crs(9377,4326,always_xy=True)
aplano=Transformer.from_crs(4326,9377,always_xy=True)
def convertir(e,n):
 lon,lat=deplano.transform(e,n)
 return (lon+74.8)*109288,(11-lat)*110615
def planar(x,z):return aplano.transform(x/109288-74.8,11-z/110615)
def xy_figura(e,n):return 308+(e-4799000)*.62,403-(n-2774500)*.62
def xy_geo(u,v):return 4799000+(u-308)/.62,2774500-(v-403)/.62
if __name__=='__main__':
 rows=[]
 for pg in [66,67,71]:
  text=subprocess.check_output(['pdftotext','-layout','-f',str(pg),'-l',str(pg),str(fichero),'-']).decode()
  for id,n,e,h in re.findall(r'^\s*(GPS1|C#?\d+)\s+(27\d{5}\.\d{3})\s+(47\d{5}\.\d{3}|48\d{5}\.\d{3})\s+(\d+\.\d+)',text,re.M):
   if any(r['id']==id for r in rows):continue
   n,e,h=map(float,(n,e,h));x,z=convertir(e,n)
   rows.append(dict(id=id,pagina=pg,este=e,norte=n,x=x,z=z,observado=h))
 assert len(rows)==26,len(rows)
 Path('control.json').write_text(json.dumps(rows))
