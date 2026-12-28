"""Relaciones públicas de inmuebles y calificaciones. Sin datos de propietarios."""
import csv,gzip,hashlib,json,os,sys,time,subprocess,urllib.parse
from pathlib import Path
from collections import defaultdict,Counter
root=Path(sys.argv[1])
cache=Path('cache535')
if '--local'not in sys.argv:cache.mkdir(exist_ok=True)
MAPA='https://miciudad.barranquilla.gov.co/server/rest/services/catastro/datosabiertos/MapServer/'
def cargar(p):return json.loads(gzip.decompress(Path(p).read_bytes()))
def leer(p):
 with gzip.open(p,'rt') as f:return list(csv.DictReader(f))
def unir(p,data):Path(p).write_bytes(gzip.compress(json.dumps(data,ensure_ascii=False,separators=(',',':')).encode(),mtime=0))
paquete=Path(__file__).with_name('relaciones-cubiertas-535.json.gz')
archivo=cargar(paquete)if '--local'in sys.argv else {}
usados={}
def consultar(tabla,rid,datos,campos):
 src=f'{tabla}/queryRelatedRecords?'+urllib.parse.urlencode(dict(f='json',returnGeometry='false',objectIds=','.join(map(str,datos)),relationshipId=rid,outFields=campos,resultRecordCount=2000),safe=',')
 destino=cache/(hashlib.sha256(src.encode()).hexdigest()+'.json.gz')
 if archivo:a=archivo['respuestas'][destino.name]
 elif destino.exists():a=cargar(destino)
 else:
  if os.environ.get('BAQ_SIN_RED')=='1':raise FileNotFoundError(destino)
  for i in range(3):
   time.sleep(.58+2*i)
   r=subprocess.run(['curl','--compressed','-fsS','--max-time','40',MAPA+src],capture_output=True)
   if r.returncode==0:break
   if r.returncode==6:raise RuntimeError(r.stderr.decode()[:180])
  if r.returncode:raise RuntimeError(r.stderr.decode()[:180])
  a=json.loads(r.stdout)
  if 'error' in a:raise ValueError(a['error'])
  assert 'relatedRecordGroups'in a
  unir(destino,a)
 usados[destino.name]={k:v for k,v in a.items()if k in {'relatedRecordGroups','exceededTransferLimit'}}
 grupos=a['relatedRecordGroups']
 if a.get('exceededTransferLimit') or sum(len(q['relatedRecords'])for q in grupos)>=2000:
  if len(datos)<2:raise ValueError('Más de 2.000 registros de relación por objeto')
  n=len(datos)//2
  return consultar(tabla,rid,datos[:n],campos)|consultar(tabla,rid,datos[n:],campos)
 res={}
 for grupo in grupos:
  clave=grupo['objectId']
  assert clave in datos and clave not in res
  rows=[q['attributes']for q in grupo['relatedRecords']]
  if any(set(k)!=set(campos.split(','))for k in rows):raise ValueError(str(rows[0])[:150])
  if rows:res[clave]=rows
 return res
def lotes(tag,tabla,rid,datos,campos):
 datos=sorted(set(datos));res={};n=830
 for i in range(0,len(datos),n):
  res.update(consultar(tabla,rid,datos[i:i+n],campos))
  print(tag,'lote',i//n+1,'con enlace',len(res),'de',len(datos),flush=True)
 unir(tag+'.json.gz',res)
 return res
def par(grupo):return grupo[0]if len(grupo)==1 else {}
def valido(r):return r.get('tipo_construccion')=='Convencional'and r.get('estado_construccion')==1 and r.get('relacion_superficie')=='En_Rasante'
def primera(rel):return sorted(r['objectid']for r in rel if r['estado_unidad_construccion']==1 and r['tipo_planta']=='Piso' and r['planta_ubicacion']==1)
def de_piso(rel):return sorted((r['planta_ubicacion'],r['objectid'])for r in rel if r['estado_unidad_construccion']==1 and r['tipo_planta']=='Piso' and r['planta_ubicacion'] is not None and r['planta_ubicacion']>0)
A={int(r['via_osm']):[int(v) for v in r['unidades_305'].split()]for r in leer(root/'auditoria_materiales_305.csv.gz')}
B={int(r['objeto_310']):json.loads(r['unidades_305_por_piso'])for r in leer(root/'auditoria_adiciones_305.csv.gz')}
objetivos=archivo['objetivos']if archivo else cargar('objetivos.json.gz')
if archivo:control_base=archivo['controles']
else:
 import random
 origen=Path(sys.argv[sys.argv.index('--auditoria310')+1]) if '--auditoria310' in sys.argv else root/'analisis'/'auditoria.csv.gz'
 c={k for tipo,k,h in objetivos if tipo=='control'and h<=5}
 universo=[(int(d['via_osm']),int(d['objeto_catastral']))for d in leer(origen)if int(d['via_osm'])in c]
 control_base=sorted(random.Random(20261227).sample(sorted(universo),500))
C={int(x):int(y)for x,y in control_base}
pre=[(k,h)for rol,k,h in objetivos if rol=='previa'];asc=[(k,h)for rol,k,h in objetivos if rol=='alta'];control=[(k,h)for rol,k,h in objetivos if rol=='control' and k in C]
campos='objectid,total_pisos,estado_construccion,relacion_superficie,tipo_construccion'
uni=set(i for o,h in pre for i in A[o]);uni.update(i for o,h in asc for a in B[o]for i in a)
if '--muestra' in sys.argv:
 print(consultar(305,5,[56397,404927],campos));sys.exit()
origen=lotes('unidad310',305,5,uni,campos)
print(Counter((d.get('estado_construccion'),d.get('tipo_construccion'),d.get('relacion_superficie'))for l in origen.values()for d in l).most_common(5))
ca=Counter()
def identificar(ids,pisos):
 rr=[par(origen.get(i,[]))for i in ids]
 if not all(valido(r)for r in rr):ca['sin_construccion_vigente']+=1;return None
 k={a['objectid'] for a in rr}
 if len(k)!=1:ca['construcciones_distintas']+=1;return None
 if not all(a['total_pisos']==pisos for a in rr):ca['pisos_distintos']+=1;return None
 return k.pop()
destinos={}
for osm,h in pre:
 k=identificar(A[osm],h)
 if k:destinos[('previa',osm)]=(k,h)
for k,h in asc:
 o=identificar([i for a in B[k]for i in a],h)
 if o==k:destinos[('alta',k)]=(k,h)
for osm,h in control:destinos[('control',osm)]=(C[osm],h)
print('Previos',len(pre),'altas',len(asc),'controles',len(control),'elegibles',len(destinos),ca,flush=True)
freq=Counter(k for k,h in destinos.values())
capas='objectid,planta_ubicacion,estado_unidad_construccion,tipo_planta'
edificios=lotes('edificio305',310,5,[k for k,h in destinos.values()if freq[k]==1],capas)
elegidas=[]
for (rol,i),(k,h) in destinos.items():
 if freq[k]!=1:ca['310_compartido']+=1;continue
 sp=de_piso(edificios.get(k,[]))
 if {n for n,u in sp}!=set(range(1,h+1)):ca['niveles_incompletos']+=1;continue
 niveles=[sorted(u for n,u in sp if n==j)for j in range(1,h+1)]
 if rol=='previa' and niveles[0]!=sorted(A[i]):ca['planta_baja_difiere']+=1;continue
 if rol=='alta' and niveles!=[sorted(q)for q in B[i]]:ca['planta_alta_difiere']+=1;continue
 elegidas.append([rol,i,k,niveles])
print('Confirmadas',Counter(q[0]for q in elegidas),ca,flush=True)
# Verificar también el enlace de vuelta de plantas superiores y controles,
# aún si la relación saliente de cada construcción ya apunta a la unidad.
adicionales={u for rol,i,k,nn in elegidas for nivel in nn for u in nivel}-uni
origen.update(lotes('altas310',305,5,adicionales,campos))
confirmadas=[]
for rol,i,k,nn in elegidas:
 ids=[u for nivel in nn for u in nivel]
 rs=[par(origen.get(u,[]))for u in ids]
 if not all(valido(a) and a['objectid']==k and a['total_pisos']==len(nn) for a in rs):
  ca['unidad_ajena_o_incompleta']+=1
  continue
 confirmadas.append([rol,i,k,nn])
unir('elegidas.json.gz',confirmadas)
unir('trazabilidad.json.gz',dict(filtros=ca,entrada=dict(previa=len(pre),alta=len(asc),control=len(control))))
ids={u for rol,i,k,nn in elegidas for nivel in nn for u in nivel}
fichas=lotes('unidad505',305,6,ids,'objectid,globalid')
ids505={r['objectid']for rows in fichas.values()for r in rows}
valores=lotes('caracteristica535',505,11,ids505,'objectid,cr_caracteristicasunidad_guid,cubierta,muros,cubrimiento_muros')
rev=lotes('caracteristica305',505,6,[i for i,rows in valores.items()if any(r['cubierta']or r['muros']or r['cubrimiento_muros']for r in rows)],capas)
print('Fin de consultas',len(ids505),len(valores),len(rev))
if archivo:assert set(usados)==set(archivo['respuestas'])
else:unir('relaciones-cubiertas-535.json.gz',dict(fuente=MAPA,fecha='2026-12-27',objetivos=objetivos,controles=control_base,respuestas=usados))
