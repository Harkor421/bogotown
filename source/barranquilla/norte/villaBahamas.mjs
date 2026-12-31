// Desde la raíz, node source/barranquilla/norte/villaBahamas.mjs
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {Group,Raycaster,PerspectiveCamera} from '../../../dist/three.module.min.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
import {alamedaCasas} from '../../../dist/barranquilla/alamedaCasas.js'
instalarTerreno(JSON.parse(gunzipSync(readFileSync(new URL('../../../dist/barranquilla/datos/terreno.bin',import.meta.url)))))
globalThis.document={createElement:()=>({getContext:()=>new Proxy({
 measureText:t=>({width:String(t).length*10}),createLinearGradient:()=>({addColorStop(){}})
},{get:(obj,k)=>obj[k]??(()=>{})})})}

const q=alamedaCasas.find(v=>v.id==='villa-bahamas')
assert.equal(q.residenciaPropia,814815362)
assert.equal(q.perspectivas.length,3)
assert.equal(q.ocultar.length,2)
assert.match(q.dir,/49E-17 y #49E-37$/)
const eje=[-3316.8,-1084.2],a=Math.atan2(48.4,22.2)
const frente=(x,z)=>[(x-eje[0])*Math.cos(a)-(z-eje[1])*Math.sin(a),
 (x-eje[0])*Math.sin(a)+(z-eje[1])*Math.cos(a)]
const predio=[[-3294.6,-1132.6],[-3316.8,-1084.2],[-3334.6,-1092.6],
 [-3332,-1099.2],[-3336.4,-1100.7],[-3316.3,-1141.8]]
const plantas=[
 [[-3297.5,-1131.8],[-3304.9,-1135.5],[-3306.6,-1132.2],[-3308.4,-1133.1],
  [-3314.1,-1121.7],[-3312.4,-1120.8],[-3313.7,-1118.2],[-3306.2,-1114.5]],
 [[-3306,-1113.6],[-3313.8,-1117.6],[-3316.1,-1113.1],[-3317.7,-1114],[-3320.3,-1109.1],
  [-3318.8,-1108.3],[-3319.9,-1106.3],[-3320.6,-1106.7],[-3322.6,-1103],[-3313.9,-1098.5]]
]
function dentro(x,z,p){
 let n=0
 for(const [i,[a,b]] of p.entries()){
  const [c,d]=p[(i+1)%p.length]
  if((b>z)!==(d>z)&&x<a+(c-a)*(z-b)/(d-b))n++
 }
 return n%2===1
}
let controles=0
for(const p of q.solidos){
 for(let i=0;i<p.length;i+=2)for(let j=0;j<100;j++){
  const k=(i+2)%p.length,t=j/100
  const x=p[i]*(1-t)+p[k]*t,z=p[i+1]*(1-t)+p[k+1]*t
  assert.ok(dentro(x,z,predio)&&plantas.every(b=>!dentro(x,z,b)),'Lindero de Bahamas')
  controles++
 }
}
const calle={vista:'calle',origen:[q.x,q.z],ojo:[q.x,1.65,q.z],campo:55,
 rumbo:q.a,inclinacion:q.elevacion}
const ray=new Raycaster()
for(const detalle of [false,true]){
 const grupo=new Group(),{x,z,radio}=q
 for(let i=Math.floor((x-radio)/256);i<=Math.floor((x+radio)/256);i++)
 for(let j=Math.floor((z-radio)/256);j<=Math.floor((z+radio)/256);j++){
  const d=tallerUrbano(i,j,detalle)
  q.dibujar(d)
  const g=d.terminar()
  for(const m of g.children)if(m.isInstancedMesh)assert.ok(m.instanceMatrix.array.every(Number.isFinite))
  grupo.add(g)
 }
 grupo.updateMatrixWorld()
 for(const v of [calle,...q.perspectivas]){
  const [x,h,z]=v.ojo,cam=new PerspectiveCamera(v.campo,4/3,.01,150)
  cam.position.set(x,h+cota(...v.origen),z)
  cam.rotation.set(-v.inclinacion,-v.rumbo,0,'YXZ')
  cam.updateMatrixWorld()
  ray.setFromCamera({x:0,y:0},cam)
  const hit=ray.intersectObject(grupo,true)[0]
  assert.ok(hit&&hit.distance<55,v.vista)
  if(v===calle||v.vista==='bloque-a'){
   const [u,vv]=frente(x,z)
   assert.ok(vv>6&&Math.abs(u-(v===calle?37:17))<4,v.vista)
   assert.ok(Math.abs(v.rumbo+a)<.01,v.vista)
  }
 }
}
console.log('Bahamas',controles,'puntos revisados, cuatro vistas en ambos niveles de detalle')
