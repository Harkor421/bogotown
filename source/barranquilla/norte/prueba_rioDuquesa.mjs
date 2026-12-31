// Desde la raíz, node source/barranquilla/norte/prueba_rioDuquesa.mjs
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../../../dist/three.module.min.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
import {rioDuquesa} from '../../../dist/barranquilla/rioDuquesa.js'

instalarTerreno(JSON.parse(gunzipSync(readFileSync(new URL('../../../dist/barranquilla/datos/terreno.bin',import.meta.url)))))
const {Vector3,Raycaster,PerspectiveCamera}=T
// Inicio de la prueba

globalThis.document={createElement:()=>({getContext:()=>new Proxy({
 measureText:t=>({width:String(t).length*10}),createRadialGradient:()=>({addColorStop(){}}),createLinearGradient:()=>({addColorStop(){}})
},{get:(obj,k)=>obj[k]??(()=>{})})})}

const q=rioDuquesa.find(x=>x.id==='riomar-duquesa')
const t=q.perspectivas.find(r=>r.vista==='vitrina')

// Control sobre la toma de 750 × 1000 descrita en rioDuquesa.md.
const referencias=[
 [-9,3.36,0.35,40,532],
 [-9,7.08,0.35,58,411],
 [0,3.36,3.19,337,534],
 [0,7.314,3.19,338,390],
 [8.23,7.454,3.19,625,388],
 [8.23,3.36,3.19,629,534],
 [6.265,0.487,1.47,546,634],
 [6.265,3.28,1.47,546,539],
 [-4.86,3.36,3.11,158,534],
 [-4.86,7.314,3.11,157,389],
 [1.891,7.484,3.246,404,383],
 [2.198,6.519,3.274,416,419],
 [3.29,4.985,3.274,454,474],
 [-4.818,5.81,3.19,158,440],
 [0.051,4.067,3.19,338,505],
 [2.134,0.465,1.624,404,635],
 [5.771,3.127,1.624,529,543],
 [-4.659,6.661,3.372,163,408],
 [-0.047,6.661,3.372,335,410],
 [-0.047,5.997,3.372,335,436],
 [-4.659,5.997,3.372,163,433],
 [2.264,2.982,7.37,438,529],
 [-0.528,2.982,7.37,306,536],
 [-2.432,2.982,7.37,215,534],
 [-4.082,2.982,7.37,136,536],
 [-5.495,2.982,7.37,66,536],
 [-8.459,4.854,0.357,66,486],
 [-7.305,6.242,0.357,106,442],
 [-3.08,5.584,2.611,227,446],
 [-1.723,5.584,2.611,273,448],
 [-0.428,5.584,2.611,317,448]
]
const [X,Z]=t.origen,base=cota(X,Z),a=Math.atan2(-17.3,-1.2)
const u=(x,y,z)=>new Vector3(X+x*Math.cos(a)+z*Math.sin(a),base+y,Z-x*Math.sin(a)+z*Math.cos(a))
const [x,y,z]=t.ojo,ojo=new Vector3(x,base+y,z)
const cam=new PerspectiveCamera(t.campo,750/1000,.05,400)
cam.position.copy(ojo)
cam.lookAt(ojo.clone().add(new Vector3(Math.sin(t.rumbo),-Math.tan(t.inclinacion),-Math.cos(t.rumbo))))
cam.rotateZ(t.alabeo)
cam.updateMatrixWorld(true)
assert.ok(ojo.y-cota(x,z)>1.23)
for(const detalle of [false,true]){
 const g=new T.Group()
 for(let i=-11;i<=-11;i++)for(let j=-6;j<=-6;j++){
  const d=tallerUrbano(i,j,detalle)
  q.dibujar(d)
  g.add(d.terminar())
 }
 g.updateMatrixWorld(true)
 let n=0,e=0,v=0
 g.traverse(m=>{if(m.isInstancedMesh)n+=m.count})
 for(const [x,h,z,i,j] of referencias){
  const p=u(x,h,z),r=p.clone().project(cam),d=p.clone().sub(ojo)
  const obstaculo=new Raycaster(ojo,d.clone().normalize(),.06,d.length()-.09).intersectObject(g,true)[0]
  const dif=Math.hypot(375*(1+r.x)-i,500*(1-r.y)-j)
  if(!obstaculo)v++
  e+=dif*dif
  assert.ok(dif<11,'Marca '+i+', '+j)
 }
 const rms=Math.sqrt(e/referencias.length)
 console.log(detalle,n,'instancias',v,'visibles',rms.toFixed(2),'px RMS')

 assert.ok(rms<5&&v>=26&&n<580)
 for(const r of q.perspectivas){
  const [x,h,z]=r.ojo,o=new Vector3(x,h+cota(...r.origen),z)
  const eje=new Vector3(Math.sin(r.rumbo),-Math.tan(r.inclinacion),-Math.cos(r.rumbo)).normalize()
  const primer=new Raycaster(o,eje,.06,72).intersectObject(g,true)[0]
  assert.ok(primer&&primer.distance>1,r.vista)
 }
}
