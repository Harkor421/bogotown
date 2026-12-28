// Unidades de origen en decímetros. El ajuste a vías se hace en metros.
// Ejecutar con el mapa y su clasificación de accesos ya compilados.
import {readFileSync,readdirSync,writeFileSync} from 'node:fs'
import {cargar,lotes,clave,celdas} from '../../../dist/barranquilla/geografia.js'
import {limites} from '../../../dist/barranquilla/mobiliario.js'
import {paraAuto} from '../../../dist/barranquilla/restricciones.js'
import {paradasOSM} from '../../../dist/barranquilla/puntosParadero.js'

const raiz=new URL('../../../dist/barranquilla/',import.meta.url),dir=new URL('datos/',raiz)
const {cruces:oficial,paradas:transmetro}=JSON.parse(readFileSync(new URL('transitoMunicipal.json',import.meta.url)))
const {floor,hypot,round,abs,min,max}=Math
const cuenta={}
function contar(t){cuenta[t]=(cuenta[t]||0)+1}
globalThis.BAQ_DATOS=Object.fromEntries(readdirSync(dir).filter(f=>f.endsWith('.bin')).map(f=>
 [f.slice(0,-4),readFileSync(new URL(f,dir)).toString('base64')]))
const red=await cargar(()=>{})
delete globalThis.BAQ_DATOS
const utiles=s=>paraAuto(s)&&s.clase>0&&s.clase<5&&!(s.flags&4)
const entrantes=n=>n.salidas.filter(s=>utiles(s)&&(s.b===n||!(s.flags&1)))
function cercano(X,Z,radio){
 const x=X*.1,z=Z*.1
 let mejor=Infinity,elegido
 celdas(x,z,radio,k=>{
  for(const s of red.calles.get(k)||[])if(utiles(s))for(const n of [s.a,s.b]){
   const distancia=hypot(x-n.x,z-n.z)
   if(distancia>radio||distancia>mejor||!entrantes(n).length)continue
   const puntaje=distancia+(n.salidas.filter(utiles).length<3?4:0)+(s.clase<2?6:0)
   if(puntaje<mejor){mejor=puntaje;elegido=n}
  }
 })
 return elegido
}
const senales=new Map()
const registro=[]
const base=red.base.luces
for(let i=0;i<base.length;i+=2){
 const X=base[i],Z=base[i+1],n=red.nodos.get(X*1e6+Z)
 const candidato=n&&entrantes(n).length?n:cercano(X,Z,14)
 if(!candidato){contar('OSM sin acceso público');continue}
 if(senales.has(candidato))contar('OSM mismo nodo')
 senales.set(candidato,{modo:0,osm:true})
}
for(const [id,X,Z,modo] of oficial){
 let cerca=23,punto
 for(const [n,t] of senales){
  if(!t.osm)continue
  const d=hypot(n.x-X*.1,n.z-Z*.1)
  if(d<cerca){punto=n;cerca=d}
 }
 const n=punto||cercano(X,Z,28)
 if(!n){contar('Oficial sin nodo cercano');registro.push([id,'sin nodo']);continue}
 const estado=senales.get(n)
 if(modo===-1){
  senales.delete(n)
  contar('En obras')
  registro.push([id,'obras'])
  continue
 }
 const categoria=estado?.osm?'Coincide con OSM':estado?'Mismo nodo oficial':'Añadido oficial'
 contar(categoria)
 senales.set(n,{modo,osm:!!estado?.osm})
 registro.push([id,categoria,round(n.x*10),round(n.z*10)])
}
// Las calzadas dobles tienen a menudo cuatro nodos semaforizados.
// No se emplaza un segundo poste entre las mitades del mismo cruce.
function interno(s,p){
 let actual=p,e=s
 for(let l=0;l+e.l<24;){
  l+=e.l
  actual=actual===e.a?e.b:e.a
  if(senales.has(actual))return true
  const otros=entrantes(actual).filter(v=>v!==e&&abs(s.dx*v.dx+s.dz*v.dz)>.91)
  if(otros.length!==1)break
  e=otros[0]
 }
 return false
}
const cruces=[],accesos=[]
for(const [n,{modo}] of senales){
 const ids=[]
 for(const s of entrantes(n)){
  if(interno(s,n)){contar('Ramal interior');continue}
  const t=s.b===n?1:-1,dx=t*s.dx,dz=t*s.dz
  const repetido=accesos.some(a=>{
   if(dx*a.dx+dz*a.dz<.94)return false
   const u=n.x-a.x,v=n.z-a.z
   return abs(u*dx+v*dz)<16&&abs(u*dz-v*dx)<3.35
  })
  if(repetido){contar('Aproximación repetida');continue}
  ids.push(t*(s.id+1))
  accesos.push({x:n.x,z:n.z,dx,dz})
 }
 if(ids.length)cruces.push([round(n.x*10),round(n.z*10),modo,...ids])
 else contar('Nodos sin aproximación exterior')
}
// Paraderos integrados. Se respeta la parada física de OSM y su mobiliario.
// Los alimentadores pueden coincidir en un punto sin compartir la numeración.
const estaciones=JSON.parse(readFileSync(new URL('pasajero.js',raiz),'utf8').split('const ESTACIONES = ')[1].split('\n]')[0].replaceAll("'",'"')+']')
const cache=new Map()
function libre(x,z,r){
 const k=clave(x,z)
 if(!cache.has(k)){
  const i=floor(x/256),j=floor(z/256)
  cache.set(k,limites(red,i,j,lotes(red.manzanas.get(k)),red.calles.get(k)||[]))
 }
 return cache.get(k)(x,z,r)&&!red.sectores?.bloqueo(x,z,r,0,'pie')
}
// Ajustar al borde de la calzada simulada sin cambiar de lado de la vía.
const ajustes=[]
for(const [i,[,X,Z]] of paradasOSM.entries()){
 const x=X*.1,z=Z*.1
 if(libre(x,z,.65))continue
 const c=red.cerca(x,z,2,19)||red.cerca(x,z,1,11)
 if(!c)continue
 const {s}=c,lado=(z-c.z)*s.dx-(x-c.x)*s.dz
 if(abs(lado)<.14&&!(s.flags&1))continue
 const signo=Math.sign(lado||1)
 let mejor=5.05,q
 for(const extra of [.79,1.19,1.65,2.18,2.8,3.5,4.1]){
  for(const v of [0,1,-1,2,-2,3,-3,4,-4]){
   const d=(s.an*.5+extra)*signo-lado
   if(hypot(v,d)>mejor)continue
   const a=round(10*(x-s.dz*d+s.dx*v)),b=round(10*(z+s.dx*d+s.dz*v))
   if(!libre(a*.1,b*.1,.66))continue
   if(paradasOSM.some(([,m,n],j)=>j!==i&&hypot(m-a,n-b)<48))continue
   if(ajustes.some(([,m,n])=>hypot(m-a,n-b)<48))continue
   mejor=hypot(v,d);q=[i,a,b]
  }
 }
 if(q&&mejor>1.75)ajustes.push(q)
}
const adicionales=[],plantillas=[]
function direccion(i){
 const [ruta,ordinal,X,Z]=transmetro[i]
 let dx=0,dz=0
 for(const t of [-1,1]){
  const otro=transmetro[i+t]
  if(!otro||otro[0]!==ruta||otro[1]!==ordinal+t)continue
  const u=t*(otro[2]-X),v=t*(otro[3]-Z),l=hypot(u,v)
  if(l<80||l>12000)continue
  dx+=u/l;dz+=v/l
 }
 const l=hypot(dx,dz)||1
 return [dx/l,dz/l]
}
function proyectar(x,z,hx,hz){
 let mejor=Infinity,c
 celdas(x,z,18,k=>{
  for(const s of red.calles.get(k)||[]){
   if(!utiles(s)||s.nombre==='Transmetro')continue
   const t=(x-s.a.x)*s.dx+(z-s.a.z)*s.dz
   const L=max(0,min(s.l,t)),u=s.a.x+s.dx*L,v=s.a.z+s.dz*L
   const orientacion=s.dx*(z-v)-s.dz*(x-u),alineacion=hx*s.dx+hz*s.dz
   const d=hypot(x-u,z-v)
   if(d>15.4||s.clase===1&&d>8.5)continue
   const penalidad=4.8*(1-abs(alineacion))+(s.clase===1?4:0)+abs(t-L)*.5
   const p=d+penalidad+(s.flags&1&&alineacion<-.54?5:0)
   if(p>=mejor)continue
   const signo=s.flags&1?1:abs(alineacion)>.58&&abs(orientacion)<s.an*.5+.41?Math.sign(alineacion):Math.sign(orientacion||alineacion||1)
   mejor=p
   c={u,v,s,dx:s.dx*signo,dz:s.dz*signo}
  }
 })
 return c
}
for(let i=0;i<transmetro.length;i++){
 const [ruta,orden,X,Z,estacion]=transmetro[i],x=X*.1,z=Z*.1
 if(estacion||estaciones.some(([,a,b])=>hypot(x-a,z-b)<65)){contar('Estación troncal');continue}
 const [hx,hz]=direccion(i)
 const c=proyectar(x,z,hx,hz)
 if(!c){contar('Parada sin vía');continue}
 const {u,v,dx,dz,s}=c
 const lado=(a,b)=>(b-v)*dx-(a-u)*dz
 const ya=paradasOSM.find(([,a,b,,nombre])=>{
  const d=hypot(x-a*.1,z-b*.1)
  return d<5.5||d<(nombre.includes(ruta)?39:21)&&lado(a*.1,b*.1)>0
 })
 if(ya){contar('Parada ya en OSM');continue}
 const otra=plantillas.find(p=>hypot(x-p.x,z-p.z)<19&&dx*p.dx+dz*p.dz>.58)
 if(otra){
  otra.rutas.add(ruta)
  contar('Parada compartida')
  continue
 }
 let posible
 const h=s.an*.5
 for(const avance of [0,1,-1,2.1,-2.1,3.75,-3.75,5,-5]){
  for(const distancia of [h+1.1,h+1.64,h+.81,h+2.23,h+2.94]){
   const a=round((u-dz*distancia+dx*avance)*10),b=round((v+dx*distancia+dz*avance)*10)
   if(hypot(x-a*.1,z-b*.1)>10.1||!libre(a*.1,b*.1,.64))continue
   if(paradasOSM.some(([,X,Z])=>hypot(X-a,Z-b)<57))continue
   if(ajustes.some(([,X,Z])=>hypot(X-a,Z-b)<57))continue
   if(plantillas.some(p=>hypot(p.a-a,p.b-b)<57))continue
   posible={i,x,z,dx,dz,a,b,rutas:new Set([ruta]),orden}
   break
  }
  if(posible)break
 }
 if(!posible){contar('Parada sin espacio');continue}
 plantillas.push(posible)
}
for(const {i,a,b,rutas,orden} of plantillas)adicionales.push([-(i+1),a,b,0,[...rutas].join(' · '),rutas.size===1?String(orden):''])
const lista=(nombre,v)=>'export const '+nombre+'=[\n'+v.map(a=>JSON.stringify(a)).join(',\n')+'\n]\n'
const salida='// Archivo generado por source/barranquilla/transito/generar.mjs. No editar a mano.\n'+
 '// © OpenStreetMap contributors, Alcaldía de Barranquilla y Transmetro S.A.S.\n'+
 '// X,Z en decímetros, clase (0 normal, 1 peatonal, 2 preventiva), accesos ±(segmento+1).\n'+
 lista('cruces',cruces)+'// Fila de Transmetro negativa, X,Z en decímetros, equipamiento, ruta, secuencia.\n'+lista('adicionales',adicionales)+lista('ajustes',ajustes)
const archivo=new URL('transitoDatos.js',raiz)
if(process.argv.includes('--verificar')){
 if(salida!==readFileSync(archivo,'utf8'))throw Error('Cambios en el mapa o las fuentes, revisar la diferencia')
}else{
 writeFileSync(archivo,salida)
 writeFileSync(new URL('enlaces.csv',import.meta.url),'fila,estado,X_dm,Z_dm\n'+registro.map(a=>a.join(',')).join('\n')+'\n')
}
console.log({cuenta,nodos:cruces.length,accesos:accesos.length,adicionales:adicionales.length,ajustes:ajustes.length,paradas:paradasOSM.length+adicionales.length})
