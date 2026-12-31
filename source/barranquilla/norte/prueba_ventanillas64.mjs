// Desde la raíz, node source/barranquilla/norte/prueba_ventanillas64.mjs
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../../../dist/three.module.min.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
import {buenaEste} from '../../../dist/barranquilla/buenaEste.js'

instalarTerreno(JSON.parse(gunzipSync(readFileSync(new URL('../../../dist/barranquilla/datos/terreno.bin',import.meta.url)))))
const {Vector3,Raycaster,PerspectiveCamera}=T
// Inicio de la prueba

globalThis.document={createElement:()=>({getContext:()=>new Proxy({
 measureText:t=>({width:String(t).length*10}),createRadialGradient:()=>({addColorStop(){}}),createLinearGradient:()=>({addColorStop(){}})
},{get:(obj,k)=>obj[k]??(()=>{})})})}

const q=buenaEste.find(x=>x.id==='buena-alameda-entrada')
const t=q.perspectivas.find(r=>r.vista==='ventanillas')

// Control sobre la toma de 1000 × 563 descrita en buenaEste.md.
const referencias=[
 [-2.875,2.121,3.42,247,250],
 [-2.875,0.704,3.42,235,402],
 [-0.4,2.121,3.42,512,257],
 [-0.4,0.704,3.42,509,406],
 [-1.637,1.413,3.42,379,328],
 [-3.205,2.121,3.42,213,249],
 [-3.205,0.704,3.42,198,404],
 [-1.637,2.368,3.538,385,222],
 [0.303,2.753,3.82,598,181],
 [2.167,2.753,3.82,804,186],
 [1.235,3.453,3.82,701,106],
 [-0.466,2.796,3.82,510,173],
 [2.898,2.796,3.82,882,184],
 [0.012,0.236,3.82,559,467],
 [2.332,0.236,3.82,821,469],
 [0.14,0.266,3.29,566,451],
 [2.232,0.266,3.29,782,454],
 [0.065,2.045,3.46,562,267],
 [1.911,2.045,3.46,756,264],
 [0.988,2.71,3.46,663,195],
 [-0.904,2.832,3.73,460,166],
 [-2.677,2.832,3.73,260,163],
 [-4.451,2.832,3.73,50,165]
]
const [X,Z]=t.origen,base=cota(X,Z),a=-.23
const u=(x,y,z)=>new Vector3(X+x*Math.cos(a)+z*Math.sin(a),base+y,Z-x*Math.sin(a)+z*Math.cos(a))
const [x,y,z]=t.ojo,ojo=new Vector3(x,base+y,z)
const cam=new PerspectiveCamera(t.campo,1000/563,.05,400)
cam.position.copy(ojo)
cam.lookAt(ojo.clone().add(new Vector3(Math.sin(t.rumbo),-Math.tan(t.inclinacion),-Math.cos(t.rumbo))))
cam.rotateZ(t.alabeo)
cam.updateMatrixWorld(true)
assert.ok(ojo.y-cota(x,z)>1.23)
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
  assert.ok(dif<9,'Marca '+i+', '+j)
 }
 const rms=Math.sqrt(e/referencias.length)
 console.log(detalle,n,'instancias',v,'visibles',rms.toFixed(2),'px RMS')

 assert.ok(rms<3.6&&v>=18&&n<530)
 if(detalle){
  const impacto=(i,j)=>{
   const ray=new T.Raycaster()
   ray.setFromCamera(new T.Vector2(i/500-1,1-j/281.5),cam)
   return ray.intersectObject(g,true)
  }
  assert.equal(impacto(375,230)[0].object.name,'Paños de fachada')
  assert.equal(impacto(749,202)[0].object.name,'Arco de Alameda Campestre')
  assert.ok(impacto(684,392)[0].distance>9,'Paso sin muro por delante')
  for(const [i,j,separacion] of [[428,381,.42],[445,311,2.7]]){
   const [cristal,fondo]=impacto(i,j)
   assert.equal(cristal.object.name,'Cristal claro')
   assert.ok(fondo.distance-cristal.distance>separacion,'Profundidad tras el cristal')
  }
 }
 for(const r of q.perspectivas){
  const [x,h,z]=r.ojo,o=new Vector3(x,h+cota(...r.origen),z)
  const eje=new Vector3(Math.sin(r.rumbo),-Math.tan(r.inclinacion),-Math.cos(r.rumbo)).normalize()
  const primer=new Raycaster(o,eje,.06,72).intersectObject(g,true)[0]
  assert.ok(primer&&primer.distance>1,r.vista)
 }
}
