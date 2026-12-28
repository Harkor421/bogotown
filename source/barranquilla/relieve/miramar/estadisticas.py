from pathlib import Path
import json,statistics as st,math,hashlib,sys
juego=Path(sys.argv[1])
puntos=json.load(open('resultados.json'));muestras=json.load(open('elevaciones.json'));malla=json.load(open('tramos.json'))
def resumen(v):
 vals=sorted(abs(q)for q in v)
 return dict(n=len(v),mediana_abs=st.median(vals),media_abs=st.mean(vals),media=st.mean(v),max_abs=max(vals),rmse=math.sqrt(st.mean(x*x for x in v)))
d=dict(sha256_terreno=hashlib.sha256((juego/'datos'/'terreno.bin').read_bytes()).hexdigest(),gnss=resumen([r['residuo']for r in puntos]))
for nombre in ['ajuste','prueba','asc','desc']:
 v=[q for q in muestras if q['grupo']==nombre]
 d[nombre]={**resumen([r['delta']for r in v]),'rango_max_5m':max(q['amplitud']for q in v),'rango_medio_5m':st.mean(q['amplitud']for q in v)}
 if nombre not in ['asc','desc']:continue
 for l,r in ([(1,10),(0,17)] if nombre=='asc' else [(0,9),(0,17)]):
  distancia=sum(math.hypot(v[i]['x']-v[i-1]['x'],v[i]['z']-v[i-1]['z'])for i in range(l+1,r+1))
  delta=v[r]['cota']-v[l]['cota'];dmotor=v[r]['motor']-v[l]['motor']
  d[nombre]['perfil_'+str(r-l)]={'distancia':distancia,'salto':delta,'simulacion':dmotor,'porcentaje':100*delta/distancia,'porcentaje_motor':100*dmotor/distancia,'sensibilidad':[100*(delta-2)/(distancia+10),100*(delta+2)/(distancia-10)]}
 i,k=(15047,106.4)if nombre=='asc'else(41840,27.5)
 x,y,h=next((x,z,cm)for j,t,x,z,cm in malla if j==i and t==k)
 for a,b in zip(v,v[1:]):
  if a['z']<=y<=b['z']:
   punto=a['cota']+(b['cota']-a['cota'])*(y-a['z'])/(b['z']-a['z'])
   d[nombre]['partida']={'h':h,'estimado':punto,'diferencia':h-punto}
Path('resumen.json').write_text(json.dumps(d,indent=1))
print(json.dumps(d,indent=1))
