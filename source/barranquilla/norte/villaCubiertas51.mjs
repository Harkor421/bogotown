// Desde la raíz, node source/barranquilla/norte/villaCubiertas51.mjs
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
import {villaFrenteFenix} from '../../../dist/barranquilla/villaFrenteFenix.js'
import {villaEje} from '../../../dist/barranquilla/villaEje.js'
import {villaCubiertas51} from '../../../dist/barranquilla/villaCubiertas51.js'
instalarTerreno(JSON.parse(gunzipSync(readFileSync(new URL('../../../dist/barranquilla/datos/terreno.bin',import.meta.url)))))
globalThis.document={createElement:()=>({getContext:()=>new Proxy({
 measureText:t=>({width:String(t).length*10}),createRadialGradient:()=>({addColorStop(){}}),createLinearGradient:()=>({addColorStop(){}})
},{get:(obj,k)=>obj[k]??(()=>{})})})}

const [alta,baja]=villaCubiertas51
assert.equal(alta.pisosJuego,3)
assert.equal(alta.alturaJuego,9.36)
assert.equal(baja.pisosJuego,0)
assert.equal(baja.alturaJuego,6)
const vista=alta.perspectivas.find(p=>p.vista==='borde-51')
const cam=new PerspectiveCamera(360/Math.PI*Math.atan(288/637.41),4/3,.04,300)
cam.position.set(vista.ojo[0],vista.ojo[1]+cota(...vista.origen),vista.ojo[2])
cam.rotation.set(.03161,.426887,0,'YXZ')
cam.updateMatrixWorld(true)
// El paño solo ocupa la parte baja del fotograma original.
const c=cota(...alta.ocultar[0])
for(const [x,z,u,v] of [[-3151.9,-1175.6,457,475],[-3144.6,-1172.1,562,503]]){
 const p=new Vector3(x,c+8.866,z).project(cam)
 assert.ok(Math.hypot((1+p.x)*384-u,(1-p.y)*288-v)<4)
}
const vecinas=[...villaCuatro,...villaFenix,...villaEsquinas98,...villaCincuenta,
 ...villaFrenteFenix,...villaEje].filter(t=>Math.hypot(t.x+3150,t.z+1175)<122)
for(const detalle of [false,true]){
 const mallas=new Map()
 for(const t of [...villaCubiertas51,...vecinas]){
  const d=tallerUrbano(-13,-5,detalle)
  t.dibujar(d)
  const g=d.terminar()
  g.updateMatrixWorld(true)
  mallas.set(t.id,g)
  for(const m of g.children){
   assert.ok(m.geometry.attributes.position.array.every(Number.isFinite),t.id)
   if(m.isInstancedMesh)assert.ok(m.instanceMatrix.array.every(Number.isFinite),t.id)
  }
 }
 for(const q of villaCubiertas51){
  const principal={origen:[q.x,q.z],ojo:[q.x,1.65,q.z],rumbo:q.a,inclinacion:q.elevacion}
  for(const p of [principal,...q.perspectivas]){
   const r=new Raycaster(),[x,y,z]=p.ojo
   cam.position.set(x,cota(...p.origen)+y,z)
   cam.rotation.set(-p.inclinacion,-p.rumbo,0,'YXZ')
   cam.updateMatrixWorld(true)
   r.setFromCamera({x:0,y:0},cam)
   const hit=r.intersectObjects([...mallas.values()],true)[0]
   assert.ok(hit&&mallas.get(q.id).children.includes(hit.object),q.id+' '+(p.vista||'llegada'))
   console.log(q.id,p.vista||'calle',detalle?'cerca':'media',hit.distance.toFixed(2))
  }
 }
}
