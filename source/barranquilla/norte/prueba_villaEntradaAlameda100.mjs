// Desde la raíz, node source/barranquilla/norte/prueba_villaEntradaAlameda100.mjs
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../../../dist/three.module.min.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
import {villaFotos} from '../../../dist/barranquilla/villaFotos.js'

instalarTerreno(JSON.parse(gunzipSync(readFileSync(new URL('../../../dist/barranquilla/datos/terreno.bin',import.meta.url)))))
const {Vector3,Raycaster,PerspectiveCamera}=T
// Inicio de la prueba

globalThis.document={createElement:()=>({getContext:()=>new Proxy({
 measureText:t=>({width:String(t).length*10}),createRadialGradient:()=>({addColorStop(){}}),createLinearGradient:()=>({addColorStop(){}})
},{get:(obj,k)=>obj[k]??(()=>{})})})}

const sitio=villaFotos.find(q=>q.id==='villa-alameda-100')
const punto=(u,h,v)=>{
 const a=-.49,x=-3745.43,z=-948.28
 return new Vector3(x+Math.cos(a)*u+Math.sin(a)*v,cota(x,z)+h,z-Math.sin(a)*u+Math.cos(a)*v)
}
// Controles en los extremos de la marquesina y los ventanales,
// peldaños y balcones. En el interior, mostrador, muro, columna y patio.
const referencias={
 escalera:[
  [-4.9538,5.377,1.7674,146,360],
  [11.8531,5.377,1.7674,806,317],
  [-4.9538,4.5474,1.7674,151,387],
  [11.8531,4.5474,1.7674,807,347],
  [1.438,1.605,-0.889,406,506],
  [2.2159,1.605,-0.8722,437,506],
  [7.2572,1.605,-0.8722,628,506],
  [8.0577,1.605,-0.8722,658,506],
  [1.4154,4.5474,-0.8722,406,398],
  [2.2159,4.5474,-0.8722,437,396],
  [7.2572,4.5474,-0.8722,628,390],
  [8.0577,4.5474,-0.8722,658,388],
  [13.3753,2.5941,1.1912,891,457],
  [11.4329,3.259,1.1912,794,426],
  [4.0874,2.4136,-0.044,486,475],
  [4.0874,0.8926,2.4029,453,543],
  [1.6344,0.04,2.4029,358,578],
  [7.0804,0.04,2.4029,588,586],
  [-4.18,8.47,-0.25,214,258],
  [1.12,8.47,-0.17,405,245],
  [2.68,10.05,-1.21,466,181],
  [5.53,10.05,-1.21,553,176],
  [2.68,6.73,-1.21,467,295],
  [5.53,6.73,-1.21,553,292],
  [7.28,8.47,0.04,608,217],
  [11.14,8.47,0.04,763,206],
  [2.4256,4.018,-1.264,456,418],
  [7.0674,4.018,-1.264,619,412],
  [11.0908,3.994,-1.264,786,406],
  [-4.24,4.011,-1.264,237,425]],
 recepcion:[
  [0.3577,2.6553,-5.4714,140,285],
  [4.2779,2.6553,-5.4714,418,271],
  [0.3577,1.544,-5.4714,141,448],
  [4.2779,1.544,-5.4714,419,352],
  [2.4499,3.406,-7.1763,230,209],
  [1.4479,3.406,-7.1763,150,208],
  [3.4669,3.237,-7.1763,283,225],
  [5.2119,4.234,-7.1763,359,177],
  [5.2119,2.534,-7.1763,359,270],
  [5.3441,4.474,-6.178,415,156],
  [5.3441,4.474,-5.4078,451,150],
  [6.1143,4.474,-5.4078,480,166],
  [5.3441,1.544,-6.178,416,341],
  [5.3441,1.544,-5.4078,451,347],
  [6.1143,1.544,-5.4078,481,337],
  [10.9444,4.5498,-2.1521,710,175],
  [10.9444,4.5498,-5.3886,554,190],
  [10.9444,2.463,-5.3886,554,270],
  [10.9444,2.463,-2.1521,710,274],
  [10.9444,4.5498,-6.1655,520,186],
  [10.9444,1.544,-6.1655,519,314],
  [10.9444,1.533,-1.5868,741,327],
  [10.917,2.123,-7.5115,482,278]]
}
const limites={escalera:8.3,recepcion:4.96}
let nCerca
for(const cerca of [true,false]){
 const d=tallerUrbano(-15,-4,cerca)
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
 console.log('Alameda 100-46',cerca,n)
 const p=punto(13.375,2.594,1.198)
 const ojo=new Vector3(sitio.x,cota(sitio.x,sitio.z)+1.65,sitio.z),dir=p.clone().sub(ojo).normalize()
 const hit=new Raycaster(ojo,dir).intersectObject(g,true)[0]
 assert.ok(Math.abs(Math.atan2(dir.x,-dir.z)-sitio.a)<.35&&Math.abs(dir.y)<.35)
 assert.ok(hit.distance>=ojo.distanceTo(p)-.005)
 if(cerca)assert.ok(Math.abs(hit.distance-ojo.distanceTo(p))<.005)

 for(const k of Object.keys(referencias)){
  const t=sitio.perspectivas.find(v=>v.vista===k)
  const [ancho,alto]=k==='escalera'?[1000,667]:[768,512]
  const camara=a=>{
   const campo=Math.max(t.campo+12*Math.max(0,1-a),Math.min(105,360/Math.PI*Math.atan(t.encuadre/a)))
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
   assert.ok(h&&h.distance>1.5,k)
  }
  const cam=camara(ancho/alto)
  let error=0,visibles=0
  for(const [u,h,v,i,j] of referencias[k]){
   const p=punto(u,h,v),q=p.clone().project(cam)
   const r=rayo(cam,q.x,q.y),distancia=p.distanceTo(cam.position)
   assert.ok(Math.abs(q.x)<1&&Math.abs(q.y)<1,k)
   assert.ok(r.some(o=>Math.abs(o.distance-distancia)<.25),k+' · '+[i,j])
   if(r[0]&&Math.abs(r[0].distance-distancia)<.45)visibles++
   error+=((1+q.x)*ancho/2-i)**2+((1-q.y)*alto/2-j)**2
  }
  assert.ok(visibles>=referencias[k].length*.69,k+' · centro oculto')
  const rms=Math.sqrt(error/referencias[k].length)
  assert.ok(rms<limites[k],k+' · error '+rms)
  if(cerca)console.log(k,referencias[k].length,visibles,'visibles',rms.toFixed(2),'px RMS')
 }
}
