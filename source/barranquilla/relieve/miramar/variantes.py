"""Evalúa cambios al suavizado solo sobre Copernicus. No modifica el juego."""
from pathlib import Path
import numpy as np
from scipy import ndimage as nd
import tifffile,sys,json,gzip,base64
entrada=Path(sys.argv[1])
juego=Path(sys.argv[2])
def leer(n):
 with tifffile.TiffFile(entrada/f'Copernicus_DSM_COG_10_N{n}_00_W075_00_DEM.tif') as t:
  q=t.pages[0]
  assert q.shape==(3600,3600) and q.geotiff_tags['ModelTiepoint'][3:5]==[-75.,float(n+1)] and q.geotiff_tags['GTRasterTypeGeoKey']==2
  return q.asarray()
dem=np.vstack((leer(11)[-420:,240:1110],leer(10)[:610,240:1110])).astype(float)
d=json.loads(gzip.decompress((juego/'datos'/'terreno.bin').read_bytes()))
base=np.frombuffer(base64.b64decode(d['cm']),dtype='<u2').reshape(d['filas'],d['ancho'])
x0,z0=d['x'],d['z'];paso=d['paso']
x=np.arange(-4800,-3200,32);z=np.arange(-1088,384,32)
X,Z=np.meshgrid(x,z);indices=((Z-z0)//32,(X-x0)//32)
med=nd.median_filter(dem,3);salida=[]
for apertura in [4,3,5]:
 bajo=nd.grey_opening(med,size=(apertura,apertura))
 for sig in [1.24,.8,1.6]:
  alt=nd.gaussian_filter(np.minimum(med,bajo+1.4),sigma=sig)
  a=nd.map_coordinates(alt,[420+Z*3600/110615,480+X*3600/109288],order=3,mode='nearest')
  cm=np.rint(100*a).astype('<u2')
  if apertura==4 and sig==1.24:
   print('máxima diferencia de reproducción frente al control (cm)',np.max(np.abs(cm.astype(int)-base[indices])))
   assert np.max(np.abs(cm.astype(int)-base[indices]))==0
  salida.append([f'{apertura}/{sig}',cm.tolist()])
Path('variantes.json').write_text(json.dumps(dict(i=int((x[0]-x0)//32),j=int((z[0]-z0)//32),valores=salida)))
