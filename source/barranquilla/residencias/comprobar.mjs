import fs from 'node:fs'
import {resolve,join} from 'node:path'
import {pathToFileURL} from 'node:url'
const [raiz,salida]=process.argv.slice(2)
const importar=nombre=>import(pathToFileURL(resolve(raiz,nombre+'.js')).href)
const {cargar,lotes,celdas}=await importar('geografia')
const {puntoCalle}=await importar('callejero')
const {ocupaEdificio}=await importar('retranqueos')
const lista=JSON.parse(fs.readFileSync(join(salida,'candidatos.json'),'utf8'))
globalThis.fetch=async src=>new Response(fs.readFileSync(resolve(raiz,src)))
const red=await cargar(()=>{}),cache=new Map(),elegidos={}
function libre(x,z,r=1.75){
 if(red.agua(x,z))return false
 let choque=false
 celdas(x,z,240,k=>{
  if(choque)return
  if(!cache.has(k))cache.set(k,lotes(red.manzanas.get(k)))
  for(const b of cache.get(k)){
   if(Math.abs(b.x-x)>Math.max(b.w,b.d)+2||Math.abs(b.z-z)>Math.max(b.w,b.d)+2)continue
   if(b.huella?ocupaEdificio(b,x,z,r,0):Math.hypot(b.x-x,b.z-z)<Math.max(b.w,b.d)+2){choque=true;break}
  }
 })
 return !choque
}
const asignadas=new Set()
for(const lugar of lista){
 let reserva=null
 for(const q of lugar.opciones){
 if(asignadas.has(q.clave))continue
 const c=puntoCalle(red,q.clave)
 if(!c||c.s.nombre!==q.via||Math.hypot(c.x-q.puesto[0],c.z-q.puesto[1])>.008)throw Error('Red incompatible en '+q.clave)
 if(!libre(c.x,c.z))continue
 const ficha={...q,barrio:red.barrio(c.x,c.z)}
 const dx=q.mirar[0]-c.x,dz=q.mirar[1]-c.z,d=Math.hypot(dx,dz)
 let visible=true
 for(let t=1;t<q.hasta-1;t+=.75)if(!libre(c.x+t*dx/d,c.z+t*dz/d,.2)){visible=false;break}
 if(!visible){reserva??={...ficha,oclusion:true};continue}
 if(reserva?.coincide&&!q.coincide)break
 elegidos[lugar.id]=ficha
 break
 }
 if(!elegidos[lugar.id]&&reserva)elegidos[lugar.id]=reserva
 if(elegidos[lugar.id]&&!lugar.manual)asignadas.add(elegidos[lugar.id].clave)
}
fs.writeFileSync(join(salida,'seleccion.json'),JSON.stringify(elegidos))
