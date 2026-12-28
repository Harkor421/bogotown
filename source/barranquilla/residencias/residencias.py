"""Construir residencias.json con Python 3.10+, Shapely >= 2.0 y Node >=22.
Uso: python3 residencias.py completo.ndjson municipio_igac5.geojson /ruta/a/dist/barranquilla salida
Requiere comprobar.mjs junto a este archivo.
"""
import sys,json,gzip,math,re,subprocess,hashlib,collections
from pathlib import Path
from shapely.geometry import Polygon,LineString,Point,shape
from shapely.affinity import affine_transform
from shapely.strtree import STRtree
from shapely.ops import nearest_points,polylabel

manual={701496878,701496877,701496883,948301993}
origen,limite,juego,destino=map(lambda a:Path(a).resolve(),sys.argv[1:])
destino.mkdir(exist_ok=True,parents=True)
def binario(nombre):
 return json.loads(gzip.decompress((juego/'datos'/(nombre+'.bin')).read_bytes()))
def guardar(nombre,datos):
 (destino/nombre).write_text(json.dumps(datos,ensure_ascii=False,separators=(',',':'))+'\n')
def rotulo(s):
 if s=='Avenida 11 de Noviembre':return 'carrera 54'
 return re.sub('^avenida (calle|carrera) ',r'\1 ',re.sub(r'\s+',' ',s.strip().lower()))
def coordenadas(p):
 return [(u*.1,v*.1) for u,v in zip(p[::2],p[1::2])]
def geometria(p):
 return [round(p.x,2),round(p.y,2)]
def leer(v):
 return json.loads(v.read_bytes())
# Perímetro municipal completo. Evitar clasificar por texto o truncar polígonos fronterizos.
municipio=next(f for f in leer(limite)['features'] if str(f['properties'].get('MpCodigo',f['properties'].get('mpcodigo')))=='08001')
distrito=affine_transform(shape(municipio['geometry']),[109288,0,0,-110615,74.8*109288,11*110615])
manzanas=[]; servicios=[]; parciales=[];total=0
for s in origen.open(encoding='utf-8'):
 if '"highway":"service"' in s:
  i,t,p=json.loads(s)
  if i>0 and len(p)>3 and isinstance(p[0],int) and t.get('access')!='no':servicios.append(LineString(coordenadas(p)))
 if '"landuse":"residential"' not in s or '"name"' not in s:continue
 i,t,p=json.loads(s)
 if t.get('landuse')!='residential' or not t.get('name','').strip():continue
 total+=1
 assert p[0:2]==p[-2:] and len(p)>=8 and all(type(u) is int for u in p)
 g=Polygon(coordenadas(p))
 assert g.is_valid and g.area>1
 if distrito.covers(g):manzanas.append((i,t,p,g))
 elif distrito.intersects(g):parciales.append([i,t['name'],round(distrito.intersection(g).area/g.area,5)])
indiceS=STRtree(servicios)
# Reproducir orden y umbral de la función redVial. La comprobación de Node verifica
# cada enlace y su geometría directamente en la red del juego.
tramos=[];lineas=[];sid=0;hashvias=hashlib.sha256()
for j in range(binario('base')['n']):
 v='vias'+str(j)
 hashvias.update((juego/'datos'/(v+'.bin')).read_bytes())
 for clase,an,nombre,flags,p in binario(v):
  q=coordenadas(p)
  for a,b in zip(q,q[1:]):
   l=math.dist(a,b)
   if l<.08:continue
   if 1<=clase<=4 and nombre!='Transmetro' and not flags&6 and l>1:
    tramos.append((sid,nombre,an*.1,clase));lineas.append(LineString([a,b]))
   sid+=1
indiceV=STRtree(lineas)
def puntos(g):
 if g.is_empty:return []
 if g.geom_type=='Point':return [g]
 if hasattr(g,'geoms'):return [p for z in g.geoms for p in puntos(z)]
 return []
def opciones(i,t,p,g):
 borde=g.boundary
 nucleo=polylabel(g,tolerance=.3)
 calle=t.get('addr:street','').strip()
 numero=t.get('addr:housenumber','').strip()
 if '#' in calle and not numero:calle,numero=map(str.strip,calle.split('#',1))
 placa=calle+(' #'+numero if numero else '')
 # Una vía de servicio que corta el borde es evidencia geométrica de acceso, no
 # autorización de entrar. El punto se sitúa en el eje de una calle externa.
 puertas=[]
 for j in indiceS.query(g,predicate='intersects'):
  v=servicios[j]
  if v.intersection(g).length>2.0:puertas.extend(puntos(v.intersection(borde)))
 candidatos=[]
 for k in indiceV.query(g.buffer(90)):
  s=lineas[k];n,nombre,an,clase=tramos[k]
  if s.distance(g)>85:continue
  coincide=bool(calle and rotulo(calle)==rotulo(nombre))
  # Evitar calles internas, cruces y atajos a través del recinto.
  if s.within(g):continue
  sitios=[(nucleo,'interior'),(nearest_points(s,g)[0],'borde')]
  sitios.extend((f,'servicio')for f in puertas if s.distance(f)<36)
  l=s.length
  margen=min(l*.34,4.)
  # Muestras repartidas permiten resolver oclusiones sin cambiar de frente.
  sitios.extend((s.interpolate(l*f),'eje') for f in (.22,.5,.78))
  usados=set()
  for ref,modo in sorted(sitios,key=lambda v:v[1]!='servicio'):
   dm=round(10*min(l-margen,max(margen,s.project(ref))))
   if dm in usados:continue
   usados.add(dm)
   puesto=s.interpolate(.1*dm)
   d=puesto.distance(g)
   if d<max(1.8,an*.33) or d>85:continue
   if modo=='servicio' and puesto.distance(ref)>d+6:continue
   mira=ref if modo=='servicio' else nearest_points(g,puesto)[0]
   # Mirar unos metros hacia el interior a través de la fachada más próxima.
   f=min(.75,4/max(.1,mira.distance(nucleo)))
   objetivo=Point(mira.x*(1-f)+nucleo.x*f,mira.y*(1-f)+nucleo.y*f)
   if not g.contains(objetivo):
    objetivo=nearest_points(g.buffer(-.3),mira)[0]
   if puesto.distance(objetivo)<1.2:continue
   # Penalizar entrada diagonal desde esquina y tramos cortos. Preferir una
   # calle con nombre a caminos internos sin nombre y evitar ejes remotos.
   u,w=s.coords; tang=((mira.x-puesto.x)*(w[0]-u[0])+(mira.y-puesto.y)*(w[1]-u[1]))/l
   penal=abs(tang)*1.65+max(0,8-l)*.55
   valor=d+.11*puesto.distance(nucleo)+penal+(0 if nombre else 18)+(3 if clase==1 else 0)
   if modo=='servicio':valor-=8
   if coincide and d<=46:valor-=100
   corte=nearest_points(puesto,LineString([puesto,objetivo]).intersection(borde))[1]
   if corte.is_empty:continue
   candidatos.append(dict(hasta=round(puesto.distance(corte),2),puntuacion=round(valor,3),distancia=round(d,2),clave=f'{n}_{dm}',puesto=geometria(puesto),mirar=geometria(objetivo),via=nombre,coincide=coincide,base=modo))
 candidatos.sort(key=lambda q:(q['puntuacion'],q['clave']))
 return dict(id=i,nombre=t['name'].strip(),placa=placa,calle=calle,poligono=p,manual=i in manual,opciones=candidatos[:60])
lista=[opciones(*m) for m in manzanas]
print('Sin candidatos',[(q['id'],q['nombre'])for q in lista if not q['opciones']],flush=True)
guardar('candidatos.json',lista)
subprocess.run(['node',str(Path(__file__).with_name('comprobar.mjs')),str(juego),str(destino)],check=True)
aprobados=leer(destino/'seleccion.json')
filas=[];auditoria=[];totales=collections.Counter()
for q in lista:
 i,n,p=q['id'],q['nombre'],q['poligono']
 opt=aprobados.get(str(i))
 if not opt:print('Sin acceso seguro',i,n);continue
 direccion=q['placa']
 via=opt['via'] or 'vía sin nombre'
 estado='calle' if opt['coincide'] else 'alternativa' if q['calle'] else 'sin dirección'
 if q['manual']:estado='manual'
 elif not opt['coincide']:
  aviso='Vista cercana desde ' if opt['distancia']>45 else 'Acceso estimado por '
  direccion=(direccion+' · ' if direccion else '')+aviso+via
 elif rotulo(q['calle'])!=via.lower():direccion+=' · '+via
 totales[estado]+=1
 filas.append([i,n,direccion,None if q['manual'] else opt['clave'],*opt['mirar'],p])
 auditoria.append(dict(id=i,nombre=n,estado=estado,placa=q['placa'],**opt))
print('Distribución',dict(totales))
guardar('auditoria.json',auditoria)
guardar('estadisticas.json',dict(originales=total,dentro=len(lista),salida=len(filas),parciales_excluidos=parciales,por_tipo=dict(totales),fuentes=dict(espacial=hashlib.sha256(limite.read_bytes()).hexdigest(),osm=hashlib.sha256(origen.read_bytes()).hexdigest(),vias=hashvias.hexdigest())))
assert len(filas)==len(lista)==len({r[0]for r in filas})
assert len(filas)-len(manual)==len({r[3]for r in filas if r[3]})
for fila,(_,_,_,g) in zip(filas,manzanas):
 assert g.covers(Point(*fila[4:6]))
guardar('residencias.json',filas)
