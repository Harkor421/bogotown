"""Cotas de juego en metros a partir de GLO-30. Ver RELIEVE.md."""
from pathlib import Path
import numpy as np
import scipy.ndimage as nd
from tifffile import TiffFile
import base64,json,sys,gzip
raiz=Path(__file__).resolve().parents[3]
ruta=Path(sys.argv[1])
def leer(n):
    with TiffFile(ruta/f'Copernicus_DSM_COG_10_N{n}_00_W075_00_DEM.tif') as t:
        p=t.pages[0]
        assert p.shape==(3600,3600) and p.geotiff_tags['ModelTiepoint'][3:5]==[-75.,float(n+1)]
        assert p.geotiff_tags['GTRasterTypeGeoKey']==2
        return p.asarray()
# El píxel 0,0 de N10 está a 11°N. No se duplica la fila compartida.
dem=np.vstack((leer(11)[-420:,240:1110],leer(10)[:610,240:1110])).astype(float)
assert np.all(np.isfinite(dem)) and dem.min()>-20 and dem.max()<300
# La apertura reduce picos de copa y edificios. Se conservan crestas continuas.
mediana=nd.median_filter(dem,3)
bajo=nd.grey_opening(mediana,size=(4,4))
superficie=nd.gaussian_filter(np.minimum(mediana,bajo+1.4),sigma=1.24)
superficie=np.maximum(0,superficie)
# Malla de control. La interpolación de esta malla no añade precisión topográfica.
x0,z0,paso=-10496,-9216,32
xv=np.arange(x0,8705,paso)
zv=np.arange(z0,14849,paso)
X,Z=np.meshgrid(xv,zv)
def interpolar(datos,x,z):
    return nd.map_coordinates(datos,[420+z*3600/110615,480+x*3600/109288],order=3,mode='nearest')
y=interpolar(superficie,X,Z)
# Cimentaciones representadas a un solo nivel y encuentros con el agua.
def plataforma(x,z,r,alto=None,transicion=85,final=None):
    if final:
        u,v=final[0]-x,final[1]-z
        t=np.clip(((X-x)*u+(Z-z)*v)/(u*u+v*v),0,1)
        d=np.hypot(X-x-t*u,Z-z-t*v)
    else:d=np.hypot(X-x,Z-z)
    if alto is None:alto=interpolar(superficie,np.array([x]),np.array([z]))[0]
    w=np.clip((r+transicion-d)/transicion,0,1)
    y[:]+=w*w*(3-2*w)*(alto-y)
for x,z,r in [(-3435,-3668,56),(2979,186,77),(1050,1282,106),(-56,8081,170),(6,173,76),
              (1346,792,55),(2409,2196,89),(-849,586,45),(148,-1258,58),(-743,685,119),
              (-681,-465,70),(-365,1278,12),(-1831,1623,12)]:
    plataforma(x,z,r)
plataforma(-3100,-1519,120,transicion=172,final=(-3002,-1642))
plataforma(-2368,-914,89,transicion=125,final=(-2276,-937))
plataforma(1240,1080,84)
plataforma(269,-2650,203,1.5,118,(2110,-1034))
plataforma(4300,5493,92,1.5,96,(5240,5493))
plataforma(-5352,-3842,182,0,136,(-4738,-3504))
plataforma(1130,13370,450,transicion=460,final=(3360,11300))
# Cuantización centimétrica. La precisión de las medidas es menor.
valores=np.maximum(0,y)
assert valores.max()<300
salida={'x':x0,'z':z0,'paso':paso,'ancho':len(xv),'filas':len(zv),
        'cm':base64.b64encode(np.rint(valores*100).astype('<u2').tobytes()).decode()}
archivo=raiz/'dist/barranquilla/datos/terreno.bin'
archivo.write_bytes(gzip.compress(json.dumps(salida,separators=(',',':')).encode(),mtime=0))
print(valores.shape,archivo.stat().st_size,round(valores.max(),1))
print('Cota modelo, DSM, Miramar')
for z in [-1550,-1050,-550,-50,450]:
    for x in [-4800,-4600,-4400,-4200,-4000,-3800]:
        print('%3.1f/%3.1f'%(valores[round((z-z0)/paso),round((x-x0)/paso)],dem[round(420+z*3600/110615),round(480+x*3600/109288)]),end=' ')
    print()
