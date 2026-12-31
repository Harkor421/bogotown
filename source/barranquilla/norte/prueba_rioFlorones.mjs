// Desde la raíz, node source/barranquilla/norte/prueba_rioFlorones.mjs
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../../../dist/three.module.min.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
import {rioFlorones} from '../../../dist/barranquilla/rioFlorones.js'

instalarTerreno(JSON.parse(gunzipSync(readFileSync(new URL('../../../dist/barranquilla/datos/terreno.bin',import.meta.url)))))
const {Vector3,Raycaster,PerspectiveCamera}=T
// Inicio de la prueba

globalThis.document={createElement:()=>({getContext:()=>new Proxy({
 measureText:t=>({width:String(t).length*10}),createRadialGradient:()=>({addColorStop(){}}),createLinearGradient:()=>({addColorStop(){}})
},{get:(obj,k)=>obj[k]??(()=>{})})})}

const q=rioFlorones.find(x=>x.id==='riomar-florones')
for(const [vista,referencias,limite,media,minimo] of [
 ['balcon',[
 [1.55,7.558,1.468,531,20],
 [4.745,7.724,1.436,680,6],
 [4.716,4.222,1.392,682,167],
 [1.298,3.862,1.411,520,186],
 [-2.69,3.862,1.411,339,192],
 [-7.355,3.68,2.611,98,191],
 [-6.738,3.624,2.622,125,195],
 [-3.335,3.624,2.622,286,191],
 [-6.752,4.657,2.678,127,147],
 [-3.374,4.657,2.678,286,141],
 [-3.427,3.365,0.936,310,222],
 [-1.074,3.352,0.258,420,222],
 [0.867,3.352,0.258,503,221],
 [6.033,3.417,0.338,745,219],
 [6.033,2.006,0.199,746,281],
 [0.12,2.006,0.199,459,280],
 [-3.136,1.117,7.619,151,310],
 [-3.14,0.311,7.619,152,373],
 [-1.067,0.311,7.619,308,375],
 [-1.058,-0.116,7.619,306,405],
 [0.727,-0.136,7.619,457,414],
 [0.743,1.87,7.619,455,251],
 [4.415,1.87,7.619,756,251],
 [4.417,-0.177,7.619,766,423],
 [5.147,0.202,7.619,829,391],
 [-4.03,-0.018,8.71,25,404],
 [-1.65,-0.018,8.748,224,409],
 [-1.385,-0.018,8.779,247,410]
 ],14,4.6,21],
 ['reja',[
 [0.743,1.837,7.62,496,94],
 [0.879,1.878,7.62,524,84],
 [1.307,1.878,7.62,605,83],
 [1.944,1.878,7.62,746,82],
 [2.632,1.878,7.62,891,83],
 [0.727,1.494,7.62,487,149],
 [1.947,1.494,7.62,739,151],
 [2.624,0.889,7.62,875,300],
 [-1.06,1.494,7.62,108,138],
 [-0.168,1.494,7.62,290,142],
 [0.387,1.488,7.71,401,151],
 [-0.168,1.904,7.68,299,57],
 [-0.555,0.606,7.687,205,329],
 [0.153,0.606,7.687,350,330],
 [-0.555,1.132,7.68,216,216],
 [0.153,1.132,7.68,366,219],
 [-2.684,3.862,1.411,209,45],
 [1.298,3.862,1.411,578,34],
 [1.547,3.354,1.461,595,78]
 ],19,10,18]
]){
const t=q.perspectivas.find(r=>r.vista===vista)
const [X,Z]=t.origen,base=cota(X,Z),a=Math.atan2(4.8,-14.1)
const u=(x,y,z)=>new Vector3(X+x*Math.cos(a)+z*Math.sin(a),base+y,Z-x*Math.sin(a)+z*Math.cos(a))
const [x,y,z]=t.ojo,ojo=new Vector3(x,base+y,z)
// En la toma de detalle la foto equivale al recorte central de 432 px.
const alto=vista==='reja'?572:432
const cam=new PerspectiveCamera(t.campo,960/alto,.05,400)
cam.position.copy(ojo)
cam.lookAt(ojo.clone().add(new Vector3(Math.sin(t.rumbo),-Math.tan(t.inclinacion),-Math.cos(t.rumbo))))
cam.rotateZ(t.alabeo)
cam.updateMatrixWorld(true)
assert.ok(ojo.y-cota(x,z)>1.23)
for(const detalle of [false,true]){
 const g=new T.Group()
 for(let i=-10;i<=-9;i++)for(let j=-8;j<=-8;j++){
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
  const dif=Math.hypot(480*(1+r.x)-i,216-alto*.5*r.y-j)
  if(!obstaculo)v++
  e+=dif*dif
  assert.ok(dif<limite,'Marca '+i+', '+j)
 }
 const rms=Math.sqrt(e/referencias.length)
 console.log(vista,detalle,n,'instancias',v,'visibles',rms.toFixed(2),'px RMS')

 assert.ok(rms<media&&v>=minimo&&n<1650)
 for(const r of q.perspectivas){
  const [x,h,z]=r.ojo,o=new Vector3(x,h+cota(...r.origen),z)
  const eje=new Vector3(Math.sin(r.rumbo),-Math.tan(r.inclinacion),-Math.cos(r.rumbo)).normalize()
  const primer=new Raycaster(o,eje,.06,72).intersectObject(g,true)[0]
  assert.ok(primer&&primer.distance>1,r.vista)
 }
}

}
