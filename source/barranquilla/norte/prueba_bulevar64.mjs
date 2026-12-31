// Desde la raíz, node source/barranquilla/norte/prueba_bulevar64.mjs
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../../../dist/three.module.min.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
import {buenaFotos} from '../../../dist/barranquilla/buenaFotos.js'

import {encuadrarToma} from '../../../dist/barranquilla/encuadrarToma.js'

instalarTerreno(JSON.parse(gunzipSync(readFileSync(new URL('../../../dist/barranquilla/datos/terreno.bin',import.meta.url)))))
const {Vector3,Raycaster,PerspectiveCamera}=T
// Inicio de la prueba

globalThis.document={createElement:()=>({getContext:()=>new Proxy({
 measureText:t=>({width:String(t).length*10}),createRadialGradient:()=>({addColorStop(){}}),createLinearGradient:()=>({addColorStop(){}})
},{get:(obj,k)=>obj[k]??(()=>{})})})}

const q=buenaFotos.find(x=>x.id==='buena-alameda')
const t=q.perspectivas.find(r=>r.vista==='bulevar')

// Control sobre la toma de 1000 × 563 descrita en buenaFotos.md.
const referencias=[
 [-51.965,25.45,8.14,499,139],
 [-51.965,2.364,8.14,502,490],
 [-48.84,25.84,8.444,540,126],
 [-48.84,2.464,8.444,550,490],
 [-40.453,25.124,9.622,665,145],
 [-40.453,9.879,9.622,671,366],
 [-30.151,25.38,9.622,824,145],
 [-30.151,9.879,9.622,829,366],
 [-19.4,25.226,9.622,965,151],
 [-19.4,12.917,9.622,981,322],
 [-46.232,23.708,8.57,580,164],
 [-42.189,23.708,8.57,647,166],
 [-37.743,22.032,9.622,711,190],
 [-46.232,20.67,8.57,580.76,209],
 [-42.189,20.67,8.57,647.43,210],
 [-37.743,18.994,9.622,712.88,234],
 [-46.232,17.632,8.57,581.52,254],
 [-42.189,17.632,8.57,647.86,254],
 [-37.743,15.956,9.622,714.76,277],
 [-46.232,14.593,8.57,582.28,299],
 [-42.189,14.593,8.57,648.29,298],
 [-37.743,12.917,9.622,716.64,319],
 [-46.232,11.555,8.57,583.04,344],
 [-42.189,11.555,8.57,648.72,344],
 [-37.743,9.879,9.622,718.52,366],
 [-46.232,8.517,8.57,583.8,393],
 [-42.189,8.517,8.57,649.15,391],
 [-37.743,6.841,9.622,720.4,411],
 [-46.232,5.479,8.57,584.56,439],
 [-42.189,5.479,8.57,649.58,434],
 [-37.743,3.803,9.622,722.28,459]
]
const [X,Z]=t.origen,base=cota(X,Z),a=.759
const u=(x,y,z)=>new Vector3(X+x*Math.cos(a)+z*Math.sin(a),base+y,Z-x*Math.sin(a)+z*Math.cos(a))
const [x,y,z]=t.ojo,ojo=new Vector3(x,base+y,z)
const cam=new PerspectiveCamera(t.campo,1000/563,.05,400)
encuadrarToma(cam,t.campo,t)
cam.position.copy(ojo)
cam.lookAt(ojo.clone().add(new Vector3(Math.sin(t.rumbo),-Math.tan(t.inclinacion),-Math.cos(t.rumbo))))
cam.rotateZ(t.alabeo)
cam.updateMatrixWorld(true)
assert.ok(ojo.y-cota(x,z)>1.31)
for(const detalle of [false,true]){
 const g=new T.Group()
 for(let i=-11;i<=-10;i++)for(let j=-9;j<=-9;j++){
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
  const dif=Math.hypot(500*(1+r.x)-i,281.5*(1-r.y)-j)
  if(!obstaculo)v++
  e+=dif*dif
  assert.ok(dif<11,'Marca '+i+', '+j)
 }
 const rms=Math.sqrt(e/referencias.length)
 console.log(detalle,n,'instancias',v,'visibles',rms.toFixed(2),'px RMS')

 assert.ok(rms<4.8&&v>=24&&n<1160)
 for(const [i,j,a,b] of [
  [411,491,27.4,27.9],[417,501,27.3,27.9],[585,164,37,39],[645,303,34,37],
  [690,322,34,36],[754,254,40,43],[846,230,41,44],[960,215,48,51]
 ]){
  const r=new Raycaster()
  r.setFromCamera(new T.Vector2(i/500-1,1-j/281.5),cam)
  const hit=r.intersectObject(g,true)[0]
  assert.ok(hit&&hit.distance>a&&hit.distance<b,'Impacto en '+i+', '+j)
  if(i>500)assert.equal(hit.object.name,'Pisos de vivienda')
  else if(detalle)assert.equal(hit.object.name,'Paños de fachada')
 }
 // El cambio de relación de aspecto conserva el horizonte. La cámara
 // de recorrido y la toma vertical recuperan el centro de la pantalla.
 const movil=new PerspectiveCamera(72,390/844,.1,170)
 encuadrarToma(movil,105,t)
 assert.ok(movil.view.enabled&&movil.view.offsetY<0)
 const alto=movil.projectionMatrix.elements[9]
 assert.ok(alto>0&&alto<cam.projectionMatrix.elements[9])
 const vanos=q.perspectivas.find(r=>r.vista==='vanos')
 encuadrarToma(movil,vanos.campo,vanos)
 assert.ok(!movil.view.enabled&&movil.projectionMatrix.elements[9]===0)
 movil.position.copy(ojo)
 movil.lookAt(ojo.clone().add(new Vector3(Math.sin(vanos.rumbo),-Math.tan(vanos.inclinacion),-Math.cos(vanos.rumbo))))
 movil.updateMatrixWorld()
 for(const x of [-46.23,-42.45])for(const y of [8.52,14.594,20.67]){
  const v=u(x,y,8.57).project(movil)
  assert.ok(Math.max(Math.abs(v.x),Math.abs(v.y))<1,'Dos columnas en retrato')
 }
 encuadrarToma(movil,t.campo,t)
 encuadrarToma(movil,t.campo,null)
 assert.ok(!movil.view.enabled&&movil.projectionMatrix.elements[9]===0)
 for(const r of q.perspectivas){
  const [x,h,z]=r.ojo,o=new Vector3(x,h+cota(...r.origen),z)
  const eje=new Vector3(Math.sin(r.rumbo),-Math.tan(r.inclinacion),-Math.cos(r.rumbo)).normalize()
  const primer=new Raycaster(o,eje,.06,72).intersectObject(g,true)[0]
  assert.ok(primer&&primer.distance>1,r.vista)
 }
}
