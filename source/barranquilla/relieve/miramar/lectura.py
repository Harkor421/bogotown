# Para comprobación local, puntos de lectura de la figura 3.14.
from puntos import *
import hashlib
areas=json.loads(Path(sys.argv[2]).read_text())
def registro(nombre,serie,u,v,h):
 e,n=xy_geo(u,v);x,z=convertir(e,n)
 return dict(id=nombre,grupo=serie,x=x,z=z,u=u,v=v,cota=h)
salida=[]
for k in ['ajuste','prueba']:
 lista=areas[k]
 for j,(u,v,h)in enumerate(lista):
  salida.append(registro(k+str(j),k,u,v,h))
for k in ['asc','desc']:
 tramos=json.load(open('tramos.json'))
 a,b=([(i,t,x,z,h) for i,t,x,z,h in tramos if i in [15047,15048,15049,15050]and t%5==0],[(i,t,x,z,h)for i,t,x,z,h in tramos if i in [41840,41841,83417]and t%5==0])
 grupo=sorted(a if k=='asc' else b,key=lambda t:t[3])
 cruces=areas[k]
 for j,v in enumerate(cruces):
  for (_,_,x1,z1,h1),(_,_,x2,z2,h2) in zip(grupo,grupo[1:]):
   u1,v1=xy_figura(*planar(x1,z1));u2,v2=xy_figura(*planar(x2,z2))
   if v1<=v<=v2:
    u=u1+(u2-u1)*(v-v1)/(v2-v1)
    salida.append(registro(k+str(j),k,u,v,72+j*2 if k=='asc' else 74+j*2))
    break
Path('muestra.json').write_text(json.dumps(salida))
