// Desde la raíz, node source/barranquilla/norte/prueba_forest59.mjs
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../../../dist/three.module.min.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
import {rioVillas} from '../../../dist/barranquilla/rioVillas.js'

instalarTerreno(JSON.parse(gunzipSync(readFileSync(new URL('../../../dist/barranquilla/datos/terreno.bin',import.meta.url)))))
const {Vector3,Raycaster,PerspectiveCamera}=T
// Inicio de la prueba

globalThis.document={createElement:()=>({getContext:()=>new Proxy({
 measureText:t=>({width:String(t).length*10}),createRadialGradient:()=>({addColorStop(){}}),createLinearGradient:()=>({addColorStop(){}})
},{get:(obj,k)=>obj[k]??(()=>{})})})}

const q=rioVillas.find(x=>x.id==='riomar-forest-59')
const t=q.perspectivas.find(r=>r.vista==='porteria')
assert.equal(t.hora,20.25)
const referencias=[
 [-13.055,6.06,11.065,265,350],
 [-13.055,1.27,11.065,260,562],
 [-12.6,3.27,11.113,274,465],
 [-9.33,3.27,11.113,376,454],
 [-10.927,4.62,11.113,327,394],
 [-7.711,5.212,11.25,433,335],
 [-7.711,3.634,11.25,430,421],
 [-6.447,5.212,11.25,493,320],
 [-6.447,3.634,11.25,488,413],
 [-5.668,5.212,11.25,529,314],
 [-5.668,3.634,11.25,528,407],
 [-7.237,1.541,11.25,454,542],
 [-5.903,0.958,13.617,412,577],
 [-5.91,-0.025,13.574,411,643],
 [-10.991,0.346,13.68,217,623],
 [-16.085,6.082,11.067,189,369],
 [-17.911,6.082,11.067,146,378],
 [-16.085,9.783,11.067,189,228],
 [-17.911,9.72,11.067,147,241]
]
const [X,Z]=t.origen,base=cota(X,Z),a=.994
const u=(x,y,z)=>new Vector3(X+x*Math.cos(a)+z*Math.sin(a),base+y,Z-x*Math.sin(a)+z*Math.cos(a))
const [x,y,z]=t.ojo,ojo=new Vector3(x,base+y,z)
const cam=new PerspectiveCamera(t.campo,562/1000,.05,400)
cam.position.copy(ojo)
cam.lookAt(ojo.clone().add(new Vector3(Math.sin(t.rumbo),-Math.tan(t.inclinacion),-Math.cos(t.rumbo))))
cam.updateMatrixWorld(true)
assert.ok(ojo.y-cota(x,z)>1.4)
for(const detalle of [false,true]){
 const g=new T.Group()
 for(let i=-9;i<=-8;i++)for(let j=-7;j<=-6;j++){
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
  const dif=Math.hypot(281*(1+r.x)-i,500*(1-r.y)-j)
  if(!obstaculo)v++
  e+=dif*dif
  assert.ok(dif<17,'Marca '+i+', '+j)
 }
 const rms=Math.sqrt(e/referencias.length)
 console.log(detalle,n,'instancias',v,'visibles',rms.toFixed(2),'px RMS')
 assert.ok(rms<6&&v>=18&&n<3700)
 const pavimento=g.getObjectByName('Adoquín trenzado')
 assert.equal(!!pavimento,detalle)
 if(detalle){
  const s={uniforms:{},vertexShader:T.ShaderLib.lambert.vertexShader,fragmentShader:T.ShaderLib.lambert.fragmentShader}
  pavimento.material.onBeforeCompile(s)
  assert.ok(s.uniforms.solAdoquin)
  assert.ok(s.vertexShader.includes('rayoB=vec3('))
  assert.ok(s.fragmentShader.includes('vec2 cajaB=')&&s.fragmentShader.includes('float luzB='))
 }
}
