// Desde la raíz, node source/barranquilla/norte/prueba_portobelo.mjs
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../../../dist/three.module.min.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
import {buenaFotos} from '../../../dist/barranquilla/buenaFotos.js'

instalarTerreno(JSON.parse(gunzipSync(readFileSync(new URL('../../../dist/barranquilla/datos/terreno.bin',import.meta.url)))))
const {Vector3,Raycaster,PerspectiveCamera}=T
// Inicio de la prueba

globalThis.document={createElement:()=>({getContext:()=>new Proxy({
 measureText:t=>({width:String(t).length*10}),createRadialGradient:()=>({addColorStop(){}}),createLinearGradient:()=>({addColorStop(){}})
},{get:(obj,k)=>obj[k]??(()=>{})})})}

const q=buenaFotos.find(x=>x.id==='buena-portobelo')
const t=q.perspectivas.find(r=>r.vista==='escalinata')

// Control sobre la toma de 1000 × 750 descrita en portobelo.md.
const referencias=[
 [-3.7196,5.1177,4.3984,22,171],
 [3.7196,5.1177,4.3984,630,143],
 [-3.7196,4.52,4.3984,20,216],
 [3.7196,4.52,4.3984,628,190],
 [3.7196,4.52,-8.5,610,334],
 [-3.7196,4.52,-8.5,308,340],
 [-3.1318,4.52,-2.9587,269,302],
 [3.1318,4.52,-2.9587,585,294],
 [-3.1318,0.965,-2.9587,265,483],
 [-4.86,0.19,0,109,531],
 [2.6833,0.19,0,562,533],
 [2.6833,1.84,-3.3,557,438],
 [-4.86,1.84,-3.3,181,438],
 [-4.86,2.84,-3.3,181,400],
 [8.101,7.3871,-6.0623,800,181],
 [8.101,1.84,-6.0623,808,421],
 [7.566,6.3408,-6.0623,776,222],
 [7.566,1.84,-6.0623,781,427],
 [6.946,6.3408,-5.5746,760,230],
 [6.946,1.84,-5.5746,762,427],
 [3.1779,1.8969,-1.4718,588,427],
 [6.3839,1.8969,-1.4718,774,427],
 [6.3839,0.49,-1.4718,774,510],
 [3.1779,0.49,-1.4718,588,509]
]
const [X,Z]=t.origen,base=cota(X,Z),a=1.106
const u=(x,y,z)=>new Vector3(X+x*Math.cos(a)+z*Math.sin(a),base+y,Z-x*Math.sin(a)+z*Math.cos(a))
const [x,y,z]=t.ojo,ojo=new Vector3(x,base+y,z)
const cam=new PerspectiveCamera(t.campo,1000/750,.05,400)
cam.position.copy(ojo)
cam.lookAt(ojo.clone().add(new Vector3(Math.sin(t.rumbo),-Math.tan(t.inclinacion),-Math.cos(t.rumbo))))
cam.rotateZ(t.alabeo)
cam.updateMatrixWorld(true)
assert.ok(ojo.y-cota(x,z)>1.23)
for(const detalle of [false,true]){
 const g=new T.Group()
 for(let i=-12;i<=-11;i++)for(let j=-9;j<=-8;j++){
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
  const dif=Math.hypot(500*(1+r.x)-i,375*(1-r.y)-j)
  if(!obstaculo)v++
  e+=dif*dif
  assert.ok(dif<13,'Marca '+i+', '+j)
 }
 const rms=Math.sqrt(e/referencias.length)
 console.log(detalle,n,'instancias',v,'visibles',rms.toFixed(2),'px RMS')

 assert.ok(rms<5.8&&v>=12&&n<4050)

 // Las referencias de la visera y del pilar incluyen centros de
 // perfiles detrás de la superficie. Aquí se comprueban los primeros
 // impactos con la geometría real del modelo en ambas calidades.
 for(const [i,j,d0,d1] of [
  [332,244,12,15],[270,366,18,20],[494,481,16,17.5],[664,449,16,17.45],
  [649,63,79,86],[719,82,79,86],[796,112,41,46],[880,116,31,36],[983,231,25,29]
 ]){
  const r=new Raycaster()
  r.setFromCamera(new T.Vector2(i/500-1,1-j/375),cam)
  const impacto=r.intersectObject(g,true)[0]
  assert.ok(impacto&&impacto.distance>d0&&impacto.distance<d1,`Primer impacto en (${i},${j}) a ${impacto?.distance} m`)
  if(detalle&&i===664)assert.equal(impacto.object.name,'Paños de fachada')
 }
 // La toma vertical deja dentro de la pantalla las dos filas de la placa.
 const movil=q.perspectivas.find(v=>v.vista==='letras')
 const [cx,ch,cz]=movil.ojo,c=new PerspectiveCamera(movil.campo,390/844,.03,150)
 c.position.set(cx,ch+base,cz)
 c.lookAt(cx+Math.sin(movil.rumbo),ch+base-Math.tan(movil.inclinacion),cz-Math.cos(movil.rumbo))
 c.updateMatrixWorld(true)
 for(const x of [3.5,6.06])for(const h of [1.06,1.785]){
  const r=u(x,h,-1.443).project(c)
  assert.ok(Math.max(Math.abs(r.x),Math.abs(r.y))<.95)
 }
 for(const r of q.perspectivas){
  const [x,h,z]=r.ojo,o=new Vector3(x,h+cota(...r.origen),z)
  const eje=new Vector3(Math.sin(r.rumbo),-Math.tan(r.inclinacion),-Math.cos(r.rumbo)).normalize()
  const primer=new Raycaster(o,eje,.06,72).intersectObject(g,true)[0]
  assert.ok(primer&&primer.distance>1,r.vista)
 }
}
