import json
from shapely.geometry import Polygon
from shapely.ops import unary_union
def pol(p):return Polygon(list(zip(p[::2],p[1::2])))
for det in ['true','false']:
 for i,p,caras in json.load(open(f'areas{det}.json')):
  r=pol(p)
  ts=[pol(q)for q in caras]
  g=unary_union(ts)
  err=r.symmetric_difference(g).area
  sol=sum(v.area for v in ts)-g.area
  print(i,'desviación',round(err,6),'duplicado',round(sol,6))
  assert err<1e-4 and sol<1e-4
