"""Genera la capa pública a partir del recorte de extraer_vias.py y el límite IGAC."""
import json, gzip, sys, math, collections
from pathlib import Path
from shapely.geometry import Point,Polygon,LineString,box,shape
from shapely.ops import nearest_points,polylabel
from shapely.affinity import affine_transform
from shapely.strtree import STRtree
from shapely import get_parts
base=Path(__file__).resolve().parents[3]/'dist/barranquilla/datos'
def binario(s):return json.load(gzip.open(base/(s+'.bin')))
def cargar(p):return json.load(open(p,encoding='utf8'))
f=next(f for f in cargar(sys.argv[2])['features'] if str(f['properties'].get('MpCodigo',f['properties'].get('mpcodigo')))=='08001')
distrito=affine_transform(shape(f['geometry']),[109288,0,0,-110615,74.8*109288,11*110615])
def coords(p):return [(x*.1,z*.1) for x,z in zip(p[::2],p[1::2])]
def xy(q):return [round(q.x,2),round(q.y,2)]
def linea(l):return [round(x*10)for p in l.coords for x in p]
def poligono(p):
 a=Polygon(coords(p))
 return a if a.is_valid else a.buffer(0)
def partes(g,clase):
 if g.is_empty:return []
 if g.geom_type==clase:return [g]
 if hasattr(g,'geoms'):return [e for p in g.geoms for e in partes(p,clase)]
 return []
vias=[];pisos=[];sendas=[];puertas=[];dotaciones=[];parques=[];datos={};servicios=[];privadas=[]
for i,t,p in map(json.loads,open(sys.argv[1],encoding='utf8')):
 if not isinstance(i,int):continue
 datos[i]=t
 if not p:continue
 h=t.get('highway');l=t.get('leisure')
 if i<0:
  q=Point(*coords(p)[0])
  if t.get('barrier') in ('gate','sliding_gate','lift_gate','chain','wicket_gate','swing_gate','turnstile'):
   puertas.append((q,i))
  if t.get('amenity') in ('bench','fountain','drinking_water') or l in ('playground','fitness_station'):
   dotaciones.append((q,t.get('amenity') or l,'',i))
  continue
 if h and len(p)>=4:
  via=LineString(coords(p))
  if h in ('footway','path','pedestrian','steps','cycleway','bridleway'):
   sendas.append(via)
  elif t.get('access') in ('private','no','residents','permit') or t.get('motor_vehicle')=='private':
   privadas.append(via);servicios.append(via)
  elif h=='service':servicios.append(via)
  elif h in ('residential','tertiary','primary','secondary','unclassified','trunk','living_street','motorway','primary_link','trunk_link'):
   vias.append(via)
 if len(p)<8 or p[:2]!=p[-2:]:continue
 if l in ('park','playground','garden','pitch','track','fitness_station','swimming_pool') or t.get('amenity') in ('fountain','parking'):
  a=poligono(p)
  if a.area<2:continue
  if l=='park':
   if distrito.covers(a.representative_point()) and a.area>=34 and t.get('access') not in ('private','no','customers','permit'):
    parques.append((i,t,max(partes(a,'Polygon'),key=lambda p:p.area)))
  else:dotaciones.append((a,l or t.get('amenity'),t.get('sport',''),i))
def buscar(lista):
 indice=STRtree([q[0] if isinstance(q,tuple) else q for q in lista])
 def f(q):return [lista[k] for k in sorted(indice.query(q,predicate='intersects'))]
 return f
caminos=buscar(sendas);carros=buscar(vias);portales=buscar(puertas);dotar=buscar(dotaciones);aux=buscar(servicios);priv=buscar(privadas)
# Se conserva la anchura de las calzadas dibujadas y un margen para el retrovisor.
ancho={}
for i in range(binario('base')['n']):
 for c,w,n,k,p in binario('vias'+str(i)):
  if c and len(p)>=4:ancho[tuple(p)]=w*.05
def semiancho(v):return ancho.get(tuple(linea(v)),3.2)
def viaExterior(p,centro):
 zonas=carros(p.buffer(65))or carros(p.buffer(200))
 if not zonas:return centro
 v=min(zonas,key=lambda v:v.distance(p)*.65+centro.distance(v)*.35)
 return nearest_points(v,centro)[0]
def ejes(g):
 if g.geom_type=='Point':return [*xy(g),0,0,0]
 r=g.minimum_rotated_rectangle
 if not hasattr(r,'exterior'):return [*xy(g.centroid),0,0,0]
 a,b,c,*_=r.exterior.coords
 w,h=math.dist(a,b),math.dist(b,c)
 if w>h:a,b=b,c;w,h=h,w
 return [*xy(r.centroid),round(w,2),round(h,2),round(math.atan2(a[1]-b[1],b[0]-a[0]),5)]
def zonaInterior(f,g):
 return f.contains(g.representative_point()) and (g.area==0 or f.intersection(g).area>g.area*.65)
barrios=[]
for i,n,_,__,x,z,p in binario('residencias')['lista']:
 t=datos[i];g=poligono(p);b=g.boundary
 cierres=t.get('barrier','')
 paso=[(q,k)for q,k in portales(b.buffer(2.6)) if datos[k].get('access')!='yes']
 interno=[q for q in priv(g) if q.intersection(g).length>3]
 # Solo cerrar anillos observados o con prueba de control de acceso.
 grado=1 if cierres in ('wall','fence','gate') else 2 if (paso or interno) and not n.lower().startswith(('manzana ','urbanización ','bloques manzana ')) else 0
 if not grado:continue
 cruces=[]
 for v in aux(g):
  if v.intersection(g).length>2:cruces.extend(partes(v.intersection(b),'Point'))
 puntos=[[*xy(nearest_points(b,q)[0]),k] for q,k in paso]+[[*xy(q),0]for q in cruces if all(q.distance(z)>2 for z,_ in paso)]
 # Recortar cualquier tramo de muro en conflicto con una calle real.
 for v in carros(g.buffer(16)):
  if b.distance(v)>semiancho(v)+.72:continue
  b=b.difference(v.buffer(semiancho(v)+.72))
 segmentos=[linea(s) for s in partes(b,'LineString') if s.length>.9]
 if segmentos:barrios.append([i,grado,cierres,puntos,segmentos])
salida=[]
for i,t,g in parques:
 caminosLocal=[p for v in caminos(g) for p in partes(g.intersection(v),'LineString') if p.length>1.4]
 objetos=[];obstaculos=[]
 for v,tipo,deporte,num in dotar(g):
  if not zonaInterior(g,v) or tipo=='garden':continue
  objetos.append([tipo,deporte,*ejes(v),num])
  if tipo in ('swimming_pool','parking','pitch','fountain','playground'):obstaculos.append(v.buffer(2))
 punto=polylabel(g,tolerance=.6)
 elegibles=[v for v in caminosLocal if v.length>3.8]
 if elegibles:
  zona=min(elegibles,key=lambda v:v.distance(punto)+1/v.length)
  m=zona.interpolate(.48,normalized=True)
  if m.distance(g.boundary)>1.2:punto=m
 if any(punto.intersects(v) for v in obstaculos):
  libre=g
  for v in obstaculos:libre=libre.difference(v)
  partesLibres=partes(libre,'Polygon')
  if partesLibres:punto=polylabel(max(partesLibres,key=lambda v:v.area),tolerance=.9)
 calle=viaExterior(g,punto)
 objetivo=g.centroid
 if objetivo.distance(punto)<5:
  objetivo=max([Point(pt) for pt in g.exterior.coords],key=lambda q:punto.distance(q))
 salida.append([i,t.get('name',''),linea(g.exterior),xy(punto)+xy(objetivo),xy(calle),objetos,[linea(v)for v in caminosLocal],round(g.area)])
datosSalida={'parques':salida,'limites':barrios}
raw=json.dumps(datosSalida,separators=(',',':'),ensure_ascii=False).encode()
(base/'sectores.bin').write_bytes(gzip.compress(raw,mtime=0))
print('Parques',len(salida),'con nombre',sum(bool(q[1]) for q in salida),'senderos',sum(len(q[6])for q in salida))
print(collections.Counter(o[0] for q in salida for o in q[5]))
print('Perímetros',len(barrios),collections.Counter(q[1] for q in barrios),'con accesos',sum(bool(q[3]) for q in barrios))
