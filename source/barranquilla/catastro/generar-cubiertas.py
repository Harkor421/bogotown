"""Compila una capa incremental sin alterar los campos de materiales ya publicados."""
import csv,gzip,hashlib,io,json,sys,uuid
from pathlib import Path
from collections import defaultdict,Counter
cat,base,dest=[Path(p) for p in sys.argv[1:4]]
dest.mkdir(exist_ok=True,parents=True)
def lee(p):return json.loads(gzip.decompress(Path(p).read_bytes()))
def t(n):return lee(n+'.json.gz')
def hash256(b):return hashlib.sha256(b).hexdigest()
def jsonc(o):return json.dumps(o,ensure_ascii=False,separators=(',',':'))
def guid(s):
 try:return str(uuid.UUID(s))
 except (AttributeError,TypeError,ValueError):return None
meta=json.loads((cat/'diagnostico_materiales.json').read_bytes())
dom=meta['dominios']
assert hash256(jsonc(dom).encode())=='fa574affe0206a79db1b51e0ca5107d6b691d1e94c40ace8f80a466b9e091a53'
anterior=lee(base/'materiales.bin')
assert hash256(gzip.decompress((base/'materiales.bin').read_bytes()))==meta['sha256']
osm={r[0]:r for r in anterior['osm']}
municipal={r[0]:r for r in anterior['catastro']}
auditoria={int(r['via_osm']):r for r in csv.DictReader(gzip.open(cat/'auditoria_materiales_305.csv.gz','rt'))}
adicion={int(r['objeto_310']):r for r in csv.DictReader(gzip.open(cat/'auditoria_adiciones_305.csv.gz','rt'))}
vinculo=t('unidad505');vuelta=t('caracteristica305');calif=t('caracteristica535')
fichas=defaultdict(set);globales=defaultdict(set)
for rows in vinculo.values():
 for r in rows:
  k=r['objectid'];g=guid(r['globalid']);fichas[k].add(g);globales[g].add(k)
apariciones=Counter(r['objectid']for rows in calif.values()for r in rows)
def unica(rows):return rows[0]if len(rows)==1 else None
def codigo(valores,campo):
 c=set(valores)
 if campo=='cubierta'and 'Placa_Impermeabilizada_Lujosa_U_Ornamental'in c:
  c.remove('Placa_Impermeabilizada_Lujosa_U_Ornamental');c.add('Placa_Impermeabilizada_Cubierta_Lujosa_U_Ornamental')
 return dom[campo].index(next(iter(c)))+1 if len(c)==1 and c.issubset(dom[campo]) else 0
def resolver(niveles,referencia):
 pares={};ids=defaultdict(set);v={}
 for n,rs in enumerate(niveles,1):
  for i in rs:
   if i in pares:return 'unidad_duplicada'
   a=unica(vinculo.get(str(i),[]))
   if not a:return 'enlace_505'
   k=a['objectid'];g=guid(a['globalid'])
   if not g or len(fichas[k])!=1 or len(globales[g])!=1:return 'guid_ambiguo'
   b=unica(calif.get(str(k),[]))
   if not b:return 'enlace_535'
   if guid(b['cr_caracteristicasunidad_guid'])!=g or apariciones[b['objectid']]!=1:return 'guid_535'
   if not any(b[c]for c in dom):return 'sin_datos'
   ids[k].add((n,i));pares[i]=(k,b['objectid']);v[i]=b
 for k,unidades in ids.items():
  vinculadas=sorted((q['planta_ubicacion'],q['objectid'])for q in vuelta.get(str(k),[])if q['tipo_planta']=='Piso' and q['estado_unidad_construccion']==1 and q['planta_ubicacion']and q['planta_ubicacion']>0)
  if vinculadas!=sorted(unidades):return '505_no_exclusiva'
 if referencia:
  for u,f,c in zip(*[[int(i) for i in referencia[n].split()]for n in ('unidades_305','caracteristicas_505','calificaciones_535')],strict=True):
   if pares.get(u)!=(f,c):return 'cambio_de_enlace'
 techo=codigo([v[i]['cubierta']for i in niveles[-1]],'cubierta')
 muro,ac=[codigo([v[i][c]for i in niveles[0]],c)for c in ('muros','cubrimiento_muros')]
 return techo,muro,ac,pares
registros=io.StringIO();w=csv.writer(registros,lineterminator='\n')
w.writerow(['fuente','id_juego','objeto_310','pisos','unidades_305_por_piso','caracteristicas_505_por_piso','calificaciones_535_por_piso','cubierta','muro_nuevo','revestimiento_nuevo'])
cuenta=defaultdict(Counter);contraste=defaultdict(Counter)
techos=[[]for _ in range(7)];nuevas=[];activos=set();vistos=set()
filas=t('elegidas')
for rol,i,k,niveles in sorted(filas):
 assert k not in vistos;vistos.add(k)
 ref=auditoria[i]if rol=='previa'else None
 if rol=='alta':
  assert i==k and k not in municipal and [sorted(s)for s in json.loads(adicion[k]['unidades_305_por_piso'])]==niveles
 res=resolver(niveles,ref)
 if isinstance(res,str):cuenta[rol][res]+=1;continue
 c,m,a,pares=res
 if rol in ('previa','control'):
  prev=osm[i]
  for j,n,z in ((1,'cubierta',c),(2,'muro',m),(4,'revestimiento',a)):
   if prev[j]and z:contraste[rol+'_'+n]['igual'if z==prev[j]else'distinta']+=1
  if rol=='control':cuenta[rol]['comparado']+=1;continue
  if not c:cuenta[rol]['cubierta_no_unanime']+=1;continue
  if prev[1] or prev[2]!=m or prev[4]!=a:cuenta[rol]['incompatible_previo']+=1;continue
  techos[c].append(i);m=a=0;fuente='osm'
 else:
  if not(c or m or a):cuenta[rol]['sin_unanimidad']+=1;continue
  nuevas.append([k,c,m,0,a]);fuente='catastro'
 assert (fuente,i)not in activos;activos.add((fuente,i))
 cuenta[rol]['incorporadas']+=1
 anexo=lambda j:[[pares[q][j] for q in rs]for rs in niveles]
 w.writerow([fuente,i,k,len(niveles),jsonc(niveles),jsonc(anexo(0)),jsonc(anexo(1)),c,m,a])
assert not any(r['distinta']for r in contraste.values())
cabecera='// Familias de cubierta y muros. Gerencia de Gestión Catastral de Barranquilla, CC BY-SA 4.0.\n// Cruce con © colaboradores de OpenStreetMap, ODbL. Véase CUBIERTAS_535.md.\n'
def escalonar(v,n):
 return '[\n'+',\n'.join(' '+','.join(jsonc(x)for x in v[i:i+n])for i in range(0,len(v),n))+'\n]'
cuerpo='const techos=[\n'+',\n'.join(escalonar(t,16) for t in techos)+'\n]\nconst nuevas='+escalonar(nuevas,7)+'\n'
js=(cabecera+cuerpo+Path(__file__).with_name('aplicar535.js').read_text()).encode()
(dest/'calificaciones535.js').write_bytes(js)
aud=registros.getvalue().encode()
(dest/'auditoria_cubiertas_535.csv.gz').write_bytes(gzip.compress(aud,mtime=0))
d=t('trazabilidad')
d.update(resultados=cuenta,comparacion=contraste,conteo=dict(cubierta_osm_por_grupo=[len(t)for t in techos],altas_por_cubierta=Counter(r[1]for r in nuevas),altas_por_muro=Counter(r[2]for r in nuevas),altas_por_revestimiento=Counter(r[4]for r in nuevas),aplicaciones=len(activos)),sha256_js=hash256(js),sha256_csv=hash256(aud),sha256_previa=meta['sha256'])
(dest/'diagnostico_cubiertas_535.json').write_text(json.dumps(d,indent=2,ensure_ascii=False)+'\n')
print(json.dumps(d,ensure_ascii=False,indent=1))
