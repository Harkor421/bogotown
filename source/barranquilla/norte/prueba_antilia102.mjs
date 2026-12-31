// Desde la raíz, node source/barranquilla/norte/prueba_antilia102.mjs
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../../../dist/three.module.min.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
import {villaFrentes} from '../../../dist/barranquilla/villaFrentes.js'

instalarTerreno(JSON.parse(gunzipSync(readFileSync(new URL('../../../dist/barranquilla/datos/terreno.bin',import.meta.url)))))
const {Vector3,Raycaster,PerspectiveCamera}=T
// Inicio de la prueba

globalThis.document={createElement:()=>({getContext:()=>new Proxy({
 measureText:t=>({width:String(t).length*10}),createRadialGradient:()=>({addColorStop(){}}),createLinearGradient:()=>({addColorStop(){}})
},{get:(obj,k)=>obj[k]??(()=>{})})})}

const [sitio]=villaFrentes
// Puntos en metros desde el centro de Antilia y sus posiciones en las fotos.
const referencias={
 recepcion:[
  [-9.36,5.89,12.78,363,132],
  [-9.36,6.4,12.78,363,99],
  [9.31,5.919,12.754,606,270],
  [-6.764,6.116,10.755,361,182],
  [-6.764,1.326,10.755,369,397],
  [-6.764,1.326,9.466,323,391],
  [-5.365,1.326,10.755,398,395],
  [-6.743,6.038,9.488,322,198],
  [-1.846,6.116,11.233,468,227],
  [-1.846,1.326,11.233,480,388],
  [-0.97,1.326,11.233,492,384],
  [-.982,6.086,11.221,486,234],
  [2.439,2.628,11.356,523,328],
  [2.439,1.364,11.356,527,363],
  [-2.966,5.89,12.73,500,209],
  [-0.339,5.89,12.73,531,228],
  [-5.666,7.9,12.73,452,105],
  [3.557,7.9,12.73,559,201],
  [5.111,8.657,12.73,574,189],
  [-9.484,6.54,10.38,262,131],
  [-9.484,6.54,9.15,230,142],
  [-9.474,6.4,-6.161,38,244],
  [-9.474,9.54,-6.161,49,177],
  [-9.477,1.202,11.586,304,417],
  [-9.477,2.794,11.586,306,315],
  [-8.26,8.55,12.73,395,24],
  [-11.194,3.514,3.473,42,315],
  [-11.194,2.124,3.473,40,354],
  [-11.194,1.439,5.077,56,381]],
 jardin:[
  [2.439,2.628,11.356,86,107],
  [2.439,1.364,11.356,86,121],
  [-.73,2.62,11.33,49,106],
  [-0.97,1.326,11.233,48,121],
  [-0.97,6.116,11.233,48,73],
  [-1.846,1.326,11.233,36,122],
  [-5.365,1.326,10.755,10,124],
  [-2.966,5.89,12.73,24,68],
  [-2.966,9.54,12.73,28,36],
  [-0.339,5.89,12.73,48,61],
  [-0.339,9.54,12.73,50,31],
  [-5.666,7.9,12.73,1,50],
  [-5.666,11.04,12.73,6,18],
  [3.557,7.9,12.73,93,39],
  [3.557,11.04,12.73,95,4],
  [5.111,8.657,12.73,114,22]],
 rodadero:[
  [-11.194,3.514,3.473,100,29],
  [-11.505,3.032,3.473,91,47],
  [-10.882,3.032,3.473,110,43],
  [-10.882,3.032,2.683,124,45],
  [-11.505,2.124,3.473,91,76],
  [-10.882,2.124,3.473,109,75],
  [-11.505,1.273,3.473,91,101],
  [-10.882,1.273,3.473,108,106],
  [-10.882,1.273,2.683,123,96],
  [-11.194,1.439,5.077,59,117],
  [-11.194,2.124,3.698,92,78],
  [-10.243,1.366,3.078,129,105],
  [-13.572,2.911,3.078,59,52],
  [-13.572,1.273,3.078,57,92],
  [-13.018,1.641,3.078,65,81],
  [-12.169,1.641,3.078,79,86]],
 columpios:[
  [-11.194,3.514,2.683,7,22],
  [-10.882,3.032,2.683,0,49],
  [-11.505,3.032,2.683,18,55],
  [-11.505,3.032,3.473,43,51],
  [-10.882,1.273,2.683,0,137],
  [-11.505,1.273,2.683,18,142],
  [-11.505,1.273,3.473,45,126],
  [-13.572,2.911,3.078,138,40],
  [-13.018,1.641,3.078,96,127],
  [-12.169,1.641,3.078,63,115],
  [-11.194,1.439,5.077,70,116]]
}
const punto=(u,h,v)=>{
 const a=1.142848,x=-3779.553,z=-1383.566
 return new Vector3(x+Math.cos(a)*u+Math.sin(a)*v,cota(x,z)+h,z-Math.sin(a)*u+Math.cos(a)*v)
}
for(const cerca of [true,false]){
 const d=tallerUrbano(-15,-6,cerca)
 sitio.dibujar(d)
 const g=d.terminar()
 g.updateMatrixWorld(true)
 let n=0
 for(const m of g.children){
  if(!m.isInstancedMesh)continue
  assert.ok(m.instanceMatrix.array.every(Number.isFinite))
  assert.ok(m.geometry.attributes.position.array.every(Number.isFinite))
  n+=m.count
 }
 assert.ok(n>0&&n<1500)
 const p=punto(.848,2.165,11.389)
 const ojo=new Vector3(sitio.x,cota(sitio.x,sitio.z)+1.65,sitio.z)
 const dir=p.clone().sub(ojo).normalize()
 const a=Math.atan2(dir.x,-dir.z)-sitio.a,b=Math.asin(dir.y)
 assert.ok(Math.abs(a)<20*Math.PI/180&&Math.abs(b)<21*Math.PI/180)
 console.log('Antilia',cerca,n)
 const r=new Raycaster(ojo,dir)
 const hit=r.intersectObject(g,true)[0]
 assert.ok(hit.distance>=ojo.distanceTo(p)-.005)
 if(cerca)assert.ok(Math.abs(hit.distance-ojo.distanceTo(p))<.005)
 for(const t of sitio.perspectivas){
  const [ancho,alto]=t.vista==='recepcion'?[640,480]:[144,144]
  const ver=(a=ancho/alto)=>{
   const campo=Math.max(t.campo+12*Math.max(0,1-a),Math.min(105,360/Math.PI*Math.atan((t.encuadre||0)/a)))
   const cam=new PerspectiveCamera(campo,a,.01,160)
   cam.position.set(t.ojo[0],cota(...t.origen)+t.ojo[1],t.ojo[2])
   cam.rotation.set(-t.inclinacion,-t.rumbo,0,'YXZ')
   cam.updateMatrixWorld()
   return cam
  }
  const cam=ver()
  const rayo=(x,y)=>{
   const r=new Raycaster()
   r.setFromCamera({x,y},cam)
   return r.intersectObject(g,true)
  }
  const centro=rayo(0,0)
  assert.ok(centro[0]?.distance>1&&centro[0].distance<30,t.vista)
  for(const formato of [390/844,16/9]){
   const r=new Raycaster()
   r.setFromCamera({x:0,y:0},ver(formato))
   const objeto=r.intersectObject(g,true)[0]
   assert.ok(Math.abs(objeto.distance-centro[0].distance)<.01)
  }

  const m=referencias[t.vista]
  if(!m)continue
  let n=0
  for(const [u,h,v,i,j] of m){
   const p=punto(u,h,v),q=p.clone().project(cam)
   const r=rayo(q.x,q.y),distancia=p.distanceTo(cam.position)
   assert.ok(Math.abs(q.x)<1&&Math.abs(q.y)<1)
   // Comprobar la pieza también cuando hay una reja o un voladizo delante.
   assert.ok(r.some(o=>Math.abs(o.distance-distancia)<.36),t.vista+' · '+[i,j])
   n+=((1+q.x)*ancho/2-i)**2+((1-q.y)*alto/2-j)**2
  }
  const rms=Math.sqrt(n/m.length)
  const limite={recepcion:7.1,jardin:3.6,rodadero:3.2,columpios:6.1}
  assert.ok(rms<limite[t.vista],t.vista)
  console.log(t.vista,m.length,'marcas',rms.toFixed(2),'px RMS')
 }
}
