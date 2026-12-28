// node pruebaCatedral.mjs /ruta/al/juego/dist
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {resolve} from 'node:path'
import {pathToFileURL} from 'node:url'
const base=process.argv[2]||'./dist'
const url=p=>pathToFileURL(resolve(base,p)).href
const T=await import(url('three.module.min.js'))
const {crearHito}=await import(url('barranquilla/hitos.js'))
const {ambientar}=await import(url('barranquilla/interiores.js'))
const h=crearHito(T,'catedral')
const salida={x:1133.6,z:1306.9}
const caja=new T.Box3().setFromObject(h)
assert.ok(Math.abs(caja.max.y-38)<.02,'Altura del remate')
h.rotation.y=1.282
h.position.set(1050.3,0,1281.9)
h.updateMatrixWorld()
let triangulos=0
for(const pieza of h.children){
 const g=pieza.geometry
 for(const a of Object.values(g.attributes))assert.ok(a.array.every(Number.isFinite))
 assert.equal(g.attributes.position.count,g.attributes.color.count)
 assert.ok(g.index.array.every(i=>i<g.attributes.position.count))
 triangulos+=g.index.count/3
}
assert.ok(triangulos<24000)
const mallas=h.children.length
assert.equal(mallas,3)
const p=(x,z)=>new T.Vector3(x,0,z).applyMatrix4(h.matrixWorld)
function choca(x,z,y=0,r=.36){
 const v=p(x,z)
 return h.userData.bloqueo(v.x,v.z,r,y)
}
function piso(x,z){
 const v=p(x,z)
 return h.userData.atrio(v.x,v.z)
}
function atrio(){
 for(const x of [-18.48,0,18.48]){
  const puerta=44.9-.006715*x*x
  assert.ok(choca(x,puerta),'Puerta en la fachada')
  for(let z=puerta+.8;z<=88;z+=.1)assert.equal(choca(x,z),false,'Paso hasta el pórtico')
  let y=0,n=0
  for(let z=66;z>puerta+.8;z-=.14){
   const v=piso(x,z)
   assert.ok(v>=y&&v-y<=.161,'Altura continua de los peldaños')
   if(v>y)n++
   y=v
  }
  assert.equal(y,1.92);assert.equal(n,12)
 }
 assert.ok(!h.userData.bloqueo(salida.x,salida.z,.93))
 assert.equal(h.userData.atrio(salida.x,salida.z),0)
}
atrio()
for(const x of [-23,23])assert.ok(!choca(x,52))
for(const x of [-10,10])assert.ok(choca(x,50.28),'Reja')
for(const x of [-3.08,3.08])assert.ok(choca(x,47.81),'Columna')
assert.ok(choca(0,43.74,37.82))
assert.ok(!choca(0,43.74,38.33))
assert.ok(!choca(0,43.74-79.24/12,34.1))
assert.ok(choca(8.85,43.74-79.24/12,35.0))
assert.ok(!choca(0,47.3,0))
assert.ok(choca(0,47.3,8.08))
assert.ok(choca(-31,-21,8))
assert.ok(choca(31,-24,8))
assert.ok(!choca(-31,-21,10))
assert.ok(!choca(31,-24,10))
for(let z=-59;z<80;z+=.4)for(const x of [-52,46.4])assert.ok(!choca(x,z,0,1.7),'Viario exterior')
for(const factor of [0,1])h.userData.iluminar(factor)
const cam=new T.PerspectiveCamera(60,16/9,.1,500)
cam.position.set(salida.x,1.68,salida.z)
cam.lookAt(salida.x-Math.sin(1.282),1.68+Math.tan(.35),salida.z-Math.cos(1.282))
cam.updateMatrixWorld()
for(const [x,y,z] of [[0,38,43.74],[0,0,65.2],[-28,32.45,39.6],[28,32.45,39.6]]){
 const v=p(x,z);v.y=y;v.project(cam)
 assert.ok(Math.abs(v.x)<1&&Math.abs(v.y)<1&&v.z<1,'Encuadre de llegada')
}
ambientar(T,h,'catedral')
const a=h.userData.interior,b=p(0,18)
assert.ok(Math.hypot(b.x-a.x,b.z-a.z)<.01,'Anclaje interior')
assert.ok(h.userData.dentro(a.x,a.z))
assert.ok(!choca(0,18),'Posición de visita')
assert.ok(!choca(0,-16),'Pasillo de la nave')
assert.ok(!h.userData.dentro(salida.x,salida.z))
atrio()
if(process.argv[2]){
 const {cargar,lugares,lotes}=await import(url('barranquilla/geografia.js'))
 const ficha=lugares.find(e=>e[0]==='catedral')
 assert.deepEqual(ficha.slice(2,5),[1050.3,1281.9,1.282])
 const fuente=globalThis.fetch
 globalThis.fetch=async path=>new Response(readFileSync(resolve(base,'barranquilla',path)))
 const red=await cargar(()=>{})
 globalThis.fetch=fuente
 const inicio=red.inicio('catedral')
 assert.ok(Math.hypot(salida.x-inicio.x,salida.z-inicio.z)<1,'Posición en Calle 53')
 for(const m of red.manzanas.values())if(m.i>=3&&m.i<=4&&m.j>=4&&m.j<=5)
  for(const t of lotes(m))assert.ok(![111067420,111067424,545174455].includes(t.osm)&&t.catastro!==17324,'Huella duplicada')
}
console.log('Catedral verificada',{triangulos,mallas,altura:caja.max.y})
