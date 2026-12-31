// Desde la raíz, node source/barranquilla/norte/prueba_quioscos.mjs
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../../../dist/three.module.min.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
import {rioQuioscos} from '../../../dist/barranquilla/rioQuioscos.js'

instalarTerreno(JSON.parse(gunzipSync(readFileSync(new URL('../../../dist/barranquilla/datos/terreno.bin',import.meta.url)))))
const {Vector3,Raycaster,PerspectiveCamera}=T
// Inicio de la prueba

globalThis.document={createElement:()=>({getContext:()=>new Proxy({
 measureText:t=>({width:String(t).length*10}),createRadialGradient:()=>({addColorStop(){}}),createLinearGradient:()=>({addColorStop(){}})
},{get:(obj,k)=>obj[k]??(()=>{})})})}

const kit=rioQuioscos
const [q]=kit,t=q.perspectivas.find(r=>r.vista==='juegos')
const [X,Z]=t.origen,base=cota(X,Z),a=.468+Math.PI/2
const mundo=(x,y,z)=>new Vector3(X+x*Math.cos(a)+z*Math.sin(a),base+y,Z-x*Math.sin(a)+z*Math.cos(a))
// Esquinas, cumbrera, colores y columnas en la toma de 1000 × 563.
const marcas=[
 [3.461,2.99,3.677,710,194],[3.461,2.78,3.677,710,209],
 [-3.461,2.9,3.677,552,216],[0,2.9,3.677,622,207],
 [3.461,2.9,0,850,198],[3.461,.18,0,850,326],
 [3.461,2.9,-3.677,940,197],[3.461,.18,-3.677,940,316],
 [4.182,3.33,4.54,711,171],[0,6.62,0,718,67],[-4.182,3.33,4.54,506,195],
 [7.161,-.13,13.117,242,450],[7.504,-.13,12.018,360,445],
 [7.161,2.56,13.117,245,175],[7.504,2.56,12.018,358,168],
 [7.161,3.346,13.117,245,98],[7.504,3.346,12.018,359,88]
]
const [x,y,z]=t.ojo,ojo=new Vector3(x,base+y,z)
const cam=new PerspectiveCamera(t.campo,1000/563,.05,400)
cam.position.copy(ojo)
cam.lookAt(ojo.clone().add(new Vector3(Math.sin(t.rumbo),-Math.tan(t.inclinacion),-Math.cos(t.rumbo))))
cam.updateMatrixWorld(true)
assert.ok(ojo.y-cota(x,z)>1.4)
for(const detalle of [false,true]){
 const g=new T.Group()
 for(let i=-9;i<=-8;i++)for(let j=-5;j<=-4;j++){
  const d=tallerUrbano(i,j,detalle)
  for(const k of kit)k.dibujar(d)
  g.add(d.terminar())
 }
 g.updateMatrixWorld(true)
 let n=0,e=0,v=0,techos=0,triangulos=0
 g.traverse(m=>{
  if(m.isInstancedMesh)n+=m.count
  if(!m.name.startsWith('Lámina azul'))return
  techos++
  const {position:p,color:c,normal:r}=m.geometry.attributes
  assert.equal(c.count,p.count)
  assert.ok(p.array.every(Number.isFinite))
  assert.ok(c.array.every(Number.isFinite))
  for(let j=0;j<r.count;j++)assert.ok(new Vector3().fromBufferAttribute(r,j).length()>.99)
  triangulos+=p.count/3
 })
 assert.equal(techos,4)
 for(const k of kit){
  const [u,w]=k.ocultar[0]
  assert.ok(k.pasoCubierto(u,w,.4))
  const hit=new Raycaster(new Vector3(u,cota(u,w)+9,w),new Vector3(0,-1,0),0,5).intersectObject(g,true)[0]
  assert.ok(hit&&hit.distance>2.2&&hit.distance<2.5)
 }
 const poste=mundo(3.461,0,3.677)
 assert.ok(!q.pasoCubierto(poste.x,poste.z,.22))
 for(const [u,h,w,i,j] of marcas){
  const p=mundo(u,h,w),r=p.clone().project(cam),d=p.clone().sub(ojo)
  const obstaculo=new Raycaster(ojo,d.clone().normalize(),.06,d.length()-.22).intersectObject(g,true)[0]
  if(!obstaculo)v++
  const dif=Math.hypot(500*(1+r.x)-i,281.5*(1-r.y)-j)
  e+=dif*dif
  assert.ok(dif<14,'Marca '+i+', '+j)
 }
 const rms=Math.sqrt(e/marcas.length)
 assert.ok(v>=12&&rms<8.2&&triangulos<17000&&n<750)
 console.log(detalle,n,'instancias',triangulos,'triángulos de cubierta',v,'visibles',rms.toFixed(2),'px RMS')
}
