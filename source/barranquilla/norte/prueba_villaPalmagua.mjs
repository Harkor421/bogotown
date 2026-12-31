// Desde la raíz, node source/barranquilla/norte/prueba_villaPalmagua.mjs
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

const sitio=villaFrentes.find(q=>q.id==='villa-palmagua')
const punto=(u,h,v)=>{
 u-=4.764;v+=5.11;h+=.518
 const a=-2.014839,x=-4242.507,z=-1561.036
 return new Vector3(x+Math.cos(a)*u+Math.sin(a)*v,cota(x,z)+h,z-Math.sin(a)*u+Math.cos(a)*v)
}
// Controles de la L, las dos puertas, arcos, balcones y patio.
const referencias={
 porton:[
  [0,0,0,533,294],
  [5.0572,0,0,729,638],
  [-1.3359,0,3.17,300,291],
  [-3.172,0,1.334,444,280],
  [-4.4251,0,2.8128,373,281],
  [-4.4251,2.2196,2.8128,373,156],
  [-3.0993,0,4.3365,256,289],
  [-3.0993,2.2196,4.3365,256,145],
  [-4.4251,0,-3.8408,742,279],
  [-4.4251,2.2196,-3.8408,742,149],
  [-3.9201,0,2.8908,363,282],
  [-3.9201,0.968,2.8908,363,229],
  [-3.2483,0.968,3.8465,295,229],
  [-4.4251,1.386,1.2126,461,202],
  [-1.1263,1.3517,4.3365,185,179]],
 patio:[
  [0,0,0,195,435],
  [5.0572,0,0,430,388],
  [5.0572,0,3.17,714,388],
  [2.4739,0,-2.2426,101,402],
  [2.9797,0,-2.2426,133,399],
  [2.9797,2.279,-2.2426,132,147],
  [4.3477,2.279,-2.2426,236,194],
  [9.4413,2.787,4.3365,695,231],
  [9.4413,1.8,3.4475,651,282],
  [9.4413,0.25,3.4475,651,354],
  [9.4413,1.8,1.6105,563,281],
  [4.8885,0,3.7705,777,383],
  [6.5881,0,3.7705,730,377],
  [4.8885,0.748,3.7705,777,326],
  [6.5881,0.738,3.7705,730,325],
  [5.5997,1.2762,4.3365,787,259]],
 mosaico:[
  [0,0,0,191,159],
  [5.0572,0,0,313,90],
  [5.0572,0,3.17,465,94],
  [-1.3359,0,3.17,489,265],
  [0,0,-3.3359,7,131],
  [2.4739,0,-2.2426,164,110],
  [2.4739,0.393,-3.5235,103,80],
  [2.4739,0.393,-5.2938,42,80],
  [2.9797,0,-2.2426,181,103],
  [9.4413,1.8,3.4475,465,0],
  [9.4413,0.25,3.4475,462,40]],
 esquina:[
  [0,0,0,179,214],
  [5.0572,0,0,390,183],
  [0,0,-3.3359,67,192],
  [-1.3359,0,3.17,390,364],
  [2.4739,0,-2.2426,218,186],
  [2.4739,2.6873,-2.2426,214,40],
  [2.4739,0.393,-3.5235,180,162],
  [2.4739,0.393,-5.2938,137,162],
  [2.4739,2.294,-4.4086,155,80],
  [2.9797,0,-2.2426,233,184],
  [2.9797,2.279,-2.2426,234,71],
  [4.3477,2.279,-2.2426,289,85],
  [2.4739,0,-7.0838,110,177],
  [2.4739,2.6873,-7.0838,105,86]],
 balcones:[
  [0,0,0,282,463],
  [0,0,-3.3359,89,456],
  [2.4739,0,-2.2426,246,444],
  [2.4739,2.6873,-2.2426,231,293],
  [2.4739,0.393,-3.5235,191,420],
  [2.4739,0.393,-5.2938,131,423],
  [2.4739,2.294,-4.4086,160,334],
  [2.9797,0,-2.2426,260,441],
  [2.9797,2.279,-2.2426,250,321],
  [0.1028,2.6873,-0.7601,233,242],
  [0.1028,3.8463,-0.7601,225,194],
  [0.1028,5.7567,-0.7601,208,70],
  [0.1028,6.9157,-0.7601,204,23],
  [0.1028,2.6873,-3.4432,105,287],
  [0.1028,3.8463,-3.4432,109,215],
  [0.1028,3.5248,-4.4632,67,253]],
 mesa:[
  [5.0572,0,3.17,372,207],
  [4.8885,0,3.7705,368,197],
  [6.5881,0,3.7705,283,171],
  [4.8885,0.748,3.7705,368,152],
  [6.5881,0.738,3.7705,283,142],
  [5.5997,1.2762,4.3365,335,114],
  [3.7927,1.7646,4.3365,482,93],
  [4.5441,0,4.3365,400,198],
  [4.5441,2.2196,4.3365,400,58],
  [7.4328,0,4.3365,267,161],
  [7.4328,2.2196,4.3365,267,78],
  [9.4413,1.8,3.4475,112,97],
  [9.4413,0.25,3.4475,112,161]],
 calle:[
  [0.1028,5.6788,-0.7601,234,182],
  [0.1028,6.8378,-0.7601,234,151],
  [0.1028,8.6704,-0.7601,234,119],
  [0.1028,9.8294,-0.7601,234,90],
  [2.3455,9.2614,-0.9101,287,89],
  [2.3455,11.1004,-0.9101,287,53],
  [4.0695,9.2614,-0.9101,326,82],
  [4.0695,11.1004,-0.9101,326,46],
  [6.687,10.6184,-0.9201,389,33],
  [6.687,7.6268,-0.9201,388,108],
  [8.501,3.4223,-0.9101,440,222],
  [8.501,4.9573,-0.9101,440,180],
  [10.225,3.4223,-0.9101,491,221],
  [10.225,4.9573,-0.9101,491,180],
  [8.501,6.2698,-0.9101,440,141],
  [8.501,8.1088,-0.9101,440,95],
  [10.225,6.2698,-0.9101,491,138],
  [10.225,8.1088,-0.9101,491,93],
  [8.501,9.2614,-0.9101,440,61],
  [8.501,11.1004,-0.9101,440,15],
  [10.225,9.2614,-0.9101,491,54],
  [10.225,11.1004,-0.9101,491,10],
  [10.939,2.6873,-0.9101,524,247],
  [-0.6144,11.6619,-0.2301,221,50],
  [7.7062,2.28,4.3365,395,250],
  [7.7062,-0.152,4.3365,395,343],
  [9.2609,2.28,4.3365,464,251],
  [9.2609,-0.152,4.3365,463,358],
  [12.2513,2.28,4.3365,625,257],
  [12.2513,-0.152,4.3365,624,379]]
}
const limites={porton:6.6,patio:11.8,mosaico:10.4,esquina:4.45,balcones:8.75,mesa:17.4,calle:6.2}
let nCerca
for(const cerca of [true,false]){
 const d=tallerUrbano(-17,-7,cerca)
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
 if(cerca)nCerca=n
 assert.ok(n>0&&n<(cerca?5500:nCerca))
 console.log('Palmagua',cerca,n)
 // Los dos brazos, el chaflán de piedra y la terraza seca.
 for(const [i,j,agua] of [[1,1.212,true],[-1.23,-1.721,true],[-2.528,2.955,false],[2.04,-2.416,false]]){
  const r=new Raycaster(punto(i,.89,j),new Vector3(0,-1,0))
  const h=r.intersectObject(g,true)[0]
  assert.ok(h&&Math.abs(h.distance-(agua?.932:.891))<.004)
  if(cerca)assert.equal(h.object.material.customProgramCacheKey()==='piscina-norte-1',agua)
 }
 const ojo=new Vector3(sitio.x,cota(sitio.x,sitio.z)+1.65,sitio.z)
 const centro=new Raycaster(ojo,new Vector3(Math.sin(sitio.a),0,-Math.cos(sitio.a)))
 const golpe=centro.intersectObject(g,true)[0]
 assert.ok(golpe&&golpe.distance>5)
 for(const k of Object.keys(referencias)){
  const t=sitio.perspectivas.find(v=>v.vista===k)
  const [ancho,alto]={calle:[640,435],porton:[1000,667],patio:[1000,648],balcones:[375,500],mesa:[500,282]}[k]||[500,375]
  const camara=a=>{
   // Los controles del ajuste usan el campo óptico original.
   const campo=ancho/alto===a?t.campo:Math.max(t.campo+12*Math.max(0,1-a),Math.min(105,360/Math.PI*Math.atan(t.encuadre/a)))
   const cam=new PerspectiveCamera(campo,a,.01,160)
   cam.position.set(t.ojo[0],cota(...t.origen)+t.ojo[1],t.ojo[2])
   cam.rotation.set(-t.inclinacion,-t.rumbo,0,'YXZ')
   cam.updateMatrixWorld()
   return cam
  }
  const rayo=(cam,x,y)=>{
   const r=new Raycaster()
   r.setFromCamera({x,y},cam)
   return r.intersectObject(g,true)
  }
  for(const aspecto of [390/844,16/9]){
   const cam=camara(aspecto)
   const h=rayo(cam,0,0)[0]
   assert.ok(h&&h.distance>1.5,k+' · centro del encuadre')
  }
  const cam=camara(ancho/alto)
  let error=0,visibles=0,cercaDeMalla=0
  for(const [u,h,v,i,j] of referencias[k]){
   const p=punto(u,h,v),q=p.clone().project(cam)
   const r=rayo(cam,q.x,q.y),distancia=p.distanceTo(cam.position)
   assert.ok(Math.abs(q.x)<1&&Math.abs(q.y)<1,k)
   if(r.some(o=>Math.abs(o.distance-distancia)<.31))cercaDeMalla++
   if(r[0]&&Math.abs(r[0].distance-distancia)<.45)visibles++
   error+=((1+q.x)*ancho/2-i)**2+((1-q.y)*alto/2-j)**2
  }
  assert.ok(cercaDeMalla>=referencias[k].length*(cerca?.92:.83),k+' · geometría')
  const umbral=k==='mesa'?(cerca?.68:.45):(cerca?.8:.62)
  assert.ok(visibles>=referencias[k].length*umbral,k+' · oclusión')
  const rms=Math.sqrt(error/referencias[k].length)
  assert.ok(rms<limites[k],k+' · error '+rms)
  if(cerca)console.log(k,referencias[k].length,visibles,'visibles',rms.toFixed(2),'px RMS')
 }
}
