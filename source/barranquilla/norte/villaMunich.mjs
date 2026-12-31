// Desde la raíz, node source/barranquilla/norte/villaMunich.mjs
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {Vector3,Raycaster,PerspectiveCamera} from '../../../dist/three.module.min.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
import {villaCuatro} from '../../../dist/barranquilla/villaCuatro.js'
import {villaFenix} from '../../../dist/barranquilla/villaFenix.js'
import {villaEsquinas98} from '../../../dist/barranquilla/villaEsquinas98.js'
import {villaCincuenta} from '../../../dist/barranquilla/villaCincuenta.js'
instalarTerreno(JSON.parse(gunzipSync(readFileSync(new URL('../../../dist/barranquilla/datos/terreno.bin',import.meta.url)))))
globalThis.document={createElement:()=>({getContext:()=>new Proxy({
 measureText:t=>({width:String(t).length*10}),createRadialGradient:()=>({addColorStop(){}}),createLinearGradient:()=>({addColorStop(){}})
},{get:(obj,k)=>obj[k]??(()=>{})})})}

const q=villaCuatro.find(x=>x.id==='villa-munich')
assert.equal(q.ocultar.length,1)
assert.equal(q.alturaJuego,12.48)
const p=q.perspectivas.find(t=>t.vista==='munich-fenix')
const [x,h,z]=p.ojo,cam=new PerspectiveCamera(360/Math.PI*Math.atan(288/637.41),4/3,.04,600)
cam.position.set(x,cota(...p.origen)+h,z)
cam.rotation.set(.03161,.426887,0,'YXZ')
cam.updateMatrixWorld(true)
const altura=cota(...q.ocultar[0])+12.48
function foto(x,y,z){
 const v=new Vector3(x,y,z).project(cam)
 return [(1+v.x)*384,(1-v.y)*288]
}
const esquinas=[
 [-3199.8,-1193.2,128,394],[-3187.1,-1187.3,177,404],[-3180.7,-1200.9,282,393]
]
for(const [x,z,u,v] of esquinas){
 const [a,b]=foto(x,altura,z)
 assert.ok(Math.hypot(a-u,b-v)<13,'remate junto a '+u)
}
const [vecina]=foto(-3186.4,cota(-3186.4,-1215.3)+7.76,-1215.3)
assert.ok(vecina>301,'la planta de la tienda queda a la derecha del remate rojo')
for(const detalle of [true,false]){
 const escena=[],objetivo=[]
 for(const t of [...villaCuatro,...villaFenix,...villaEsquinas98,...villaCincuenta]){
  if(Math.hypot(t.x+3171,t.z+1175)>109)continue
  const d=tallerUrbano(-13,-5,detalle)
  t.dibujar(d)
  const g=d.terminar()
  g.updateMatrixWorld(true)
  escena.push(g)
  if(t===q)objetivo.push(...g.children)
 }
 assert.ok(objetivo.length>0)
 const llegada={origen:[q.x,q.z],ojo:[q.x,1.65,q.z],campo:55,rumbo:q.a,inclinacion:q.elevacion}
 for(const t of [llegada,...q.perspectivas]){
  const [X,Y,Z]=t.ojo,r=new Raycaster()
  cam.position.set(X,Y+cota(...t.origen),Z)
  cam.rotation.set(-t.inclinacion,-t.rumbo,0,'YXZ')
  cam.updateMatrixWorld(true)
  r.setFromCamera({x:0,y:0},cam)
  const hit=r.intersectObjects(escena,true)[0]
  assert.ok(hit&&objetivo.includes(hit.object),t.vista||'llegada')
  console.log(t.vista||q.id,detalle?'cerca':'media',hit.distance.toFixed(2))
 }
}
