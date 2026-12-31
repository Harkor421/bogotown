// Desde la raíz, node source/barranquilla/norte/prueba_villaZaky.mjs
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../../../dist/three.module.min.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
import {villa47} from '../../../dist/barranquilla/villa47.js'

instalarTerreno(JSON.parse(gunzipSync(readFileSync(new URL('../../../dist/barranquilla/datos/terreno.bin',import.meta.url)))))
const {Vector3,Raycaster,PerspectiveCamera}=T
// Inicio de la prueba

globalThis.document={createElement:()=>({getContext:()=>new Proxy({
 measureText:t=>({width:String(t).length*10}),createRadialGradient:()=>({addColorStop(){}}),createLinearGradient:()=>({addColorStop(){}})
},{get:(obj,k)=>obj[k]??(()=>{})})})}

const q=villa47.find(x=>x.id==='villa-zaky')
const t=q.perspectivas.find(r=>r.vista==='voladizo')

const referencias=[
 [-8.91,5.225,10,112,169],
 [-8.91,5.225,6.5,0,203],
 [-4.546,6.471,10.071,245,202],
 [-6.599,6.471,10.071,202,173],
 [-6.599,7.974,10.071,207,121],
 [-4.546,7.974,10.071,246,157],
 [-6.599,9.328,10.071,210,73],
 [-6.599,10.831,10.071,215,30],
 [-3.96,7.575,10,255,181],
 [-0.675,7.575,10,300,218],
 [0.754,7.575,10,319,233],
 [3.953,7.575,10,341,250],
 [-4.945,1.94,11.058,265,363],
 [-0.455,1.94,11.058,331,376],
 [1.907,1.94,11.058,350,378],
 [-4.945,1.68,11.058,265,375],
 [1.907,1.68,11.058,350,387],
 [3.953,5.225,10,342,301],
 [8.91,5.225,10,376,321],
 [-4.945,1.94,9.027,191,369],
 [-4.945,2.821,11.058,265,327],
 [-0.455,2.821,11.058,330,348],
 [1.907,2.821,11.058,350,355],
 [-8.962,7.993,8.739,97,71],
 [-8.962,7.993,9.306,115,66],
 [-3.706,4.044,9.189,226,295],
 [-1.632,4.044,9.189,261,307],
 [-8.148,4.205,9.608,122,237],
 [-6.222,4.205,9.608,187,264],
 [-8.148,2.411,9.608,114,329],
 [-6.222,2.411,9.608,177,341]
]
const [X,Z]=t.origen,base=cota(X,Z),a=Math.atan2(-.232,17.999)
const u=(x,y,z)=>new Vector3(X+x*Math.cos(a)+z*Math.sin(a),base+y,Z-x*Math.sin(a)+z*Math.cos(a))
const [x,y,z]=t.ojo,ojo=new Vector3(x,base+y,z)
const cam=new PerspectiveCamera(t.campo,640/480,.05,400)
cam.position.copy(ojo)
cam.lookAt(ojo.clone().add(new Vector3(Math.sin(t.rumbo),-Math.tan(t.inclinacion),-Math.cos(t.rumbo))))
cam.updateMatrixWorld(true)
assert.ok(ojo.y-cota(x,z)>1.4)
for(const detalle of [false,true]){
 const g=new T.Group()
 for(let i=-16;i<=-15;i++)for(let j=-5;j<=-4;j++){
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
  const dif=Math.hypot(320*(1+r.x)-i,240*(1-r.y)-j)
  if(!obstaculo)v++
  e+=dif*dif
  assert.ok(dif<8.3,'Marca '+i+', '+j)
 }
 const rms=Math.sqrt(e/referencias.length)
 console.log(detalle,n,'instancias',v,'visibles',rms.toFixed(2),'px RMS')
 
 assert.ok(rms<3.53&&v>=26&&n<730)
 const agua=g.getObjectByName('Piso de galería')
 assert.equal(!!agua,detalle)
 if(detalle)assert.equal(agua.material.customProgramCacheKey(),'piscina-norte-1')
 for(const r of q.perspectivas){
  const [x,h,z]=r.ojo,o=new Vector3(x,h+cota(...r.origen),z)
  const eje=new Vector3(Math.sin(r.rumbo),-Math.tan(r.inclinacion),-Math.cos(r.rumbo)).normalize()
  const primer=new Raycaster(o,eje,.06,72).intersectObject(g,true)[0]
  assert.ok(primer&&primer.distance>1,r.vista)
 }
}
