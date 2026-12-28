import json,gzip,glob,sys
import shapely as s,numpy as np
from complemento import caja,elegir_frentes,empaquetar
from pathlib import Path
base,catastro,salida_dir=map(Path,sys.argv[1:])
def binario(nombre):return json.loads(gzip.decompress((base/(nombre+'.bin')).read_bytes()))
assert 38688 in json.load(open(catastro/'rasante.json'))['objectIds']
g=None
for f in (catastro/'datos').glob('*.geojson'):
 if b'"objectid":38688,' not in Path(f).read_bytes():continue
 obj=next(fea for fea in json.load(open(f))['features']if fea['properties']['objectid']==38688)
 assert obj['properties']['total_pisos']==4
 g=s.transform(s.from_geojson(json.dumps(obj['geometry'])),lambda xy:(xy-[-74.8,11])*[109288,-110615]); break
assert g
h=s.orient_polygons(s.set_precision(s.simplify(g.buffer(-.18,join_style='mitre'),.055),.1),exterior_cw=True)
print('geometría',g.area,h.area,h.is_valid,len(h.exterior.coords))
assert g.contains_properly(h)
edificios=np.array([s.Polygon(list(zip(p[::2],p[1::2]))).buffer(0)for id,n,p in json.load(open(salida_dir/'vecinos.json'))if id==1566988437 and n!='cat38688'])
print('distancia a huellas',s.distance(h,edificios).min())
lineas=[];ancho=[];clases=[];nombres=[]
for k in range(binario('base')['n']):
 for cl,an,n,f,p in binario('vias'+str(k)):
  for i in range(2,len(p),2):
   if abs(p[i]+15520)>1250 or abs(p[i+1]+19190)>1250:continue
   l=s.LineString([(p[i-2]*.1,p[i-1]*.1),(p[i]*.1,p[i+1]*.1)])
   if l.length<.08:continue
   lineas.append(l);ancho.append(an*.05);clases.append(cl);nombres.append(n)
d=s.distance(np.array(lineas),h)-np.array(ancho)
print('calle más próxima',nombres[d.argmin()],d.min());assert min(d)>.6
from shapely.ops import split
a=h.centroid
line=s.LineString([(a.x-45,a.y-29),(a.x+45,a.y+29)])
partes=np.array([s.orient_polygons(s.set_precision(s.simplify(t,.081),.1),exterior_cw=True)for t in split(s.set_precision(h,0),line).geoms])
assert len(partes)==2 and g.contains_properly(s.union_all(partes))
for t in partes:assert t.is_valid and not t.interiors and s.area(t)>135
idx,frente=elegir_frentes(partes,edificios,np.array(lineas),np.array(ancho),np.array(clases))
assert len(idx)==2
b=empaquetar(idx,partes,[caja(s.get_coordinates(t)[:-1]) for t in partes],[38688,38688],[4,4],frente)
salida=json.loads(gzip.decompress(b))
for j,t in enumerate(salida['-7008']):t.append(j+1)
assert s.distance(h,edificios).min()>3.9 and min(d)>4
assert partes[0].intersection(partes[1]).area==0 and len(s.union_all(partes).interiors)==1
(salida_dir/'brisas64.json').write_text(json.dumps(salida,separators=(',',':')))
