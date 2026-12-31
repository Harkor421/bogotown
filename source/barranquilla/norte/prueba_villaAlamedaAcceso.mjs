// Desde la raíz, node source/barranquilla/norte/prueba_villaAlamedaAcceso.mjs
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

const sitio=villaFotos.find(q=>q.id==='villa-alameda-towers')
const punto=(u,h,v)=>{
 const a=-.551,x=-3775.33,z=-982.98
 return new Vector3(x+Math.cos(a)*u+Math.sin(a)*v,cota(x,z)+h,z-Math.sin(a)*u+Math.cos(a)*v)
}
// u, altura y v en metros desde el frente oriental, x e y en píxeles.
// 800 × 534 para Impulso Urbano y 144 × 144 para el contraplano.
const referencias={
 vestibulo:[
  [-5.989,1.482,9.957,522,266],
  [-5.989,1.482,13.209,786,273],
  [-5.989,0.323,13.209,789,378],
  [-5.989,0.323,9.957,537,342],
  [-5.989,0.891,11.583,637,312],
  [-5.138,3.609,10.221,576,142],
  [-5.138,3.609,4.108,353,187],
  [-5.138,1.323,4.108,354,265],
  [-4.298,1.772,6.75,452,253],
  [-4.298,3.128,6.75,452,193],
  [-4.298,3.128,9.331,556,178],
  [-4.298,1.772,9.331,556,251],
  [-9.028,0.323,5.648,241,321],
  [-9.028,1.204,5.648,241,278],
  [-9.028,2.071,5.648,241,235],
  [-9.028,1.204,0.3,151,268],
  [-11.153,1.204,1.4,78,269],
  [-8.07,0.323,7.382,341,323],
  [-8.07,1.005,7.382,341,293],
  [-6.086,1.005,9.745,520,290],
  [-6.086,0.323,9.745,520,328],
  [-8.07,0.323,6.646,313,319],
  [-5.593,1.04,7.104,415,280],
  [-11.465,3.596,3.712,58,134],
  [-4.944,3.596,3.712,340,177],
  [-4.944,3.822,13.011,780,71],
  [-7.533,3.596,6.32,327,151],
  [-9.762,3.596,6.32,212,132],
  [-7.533,3.822,11.06,551,76],
  [-10.449,1.204,4.498,151,281]],
 salida:[
  [-5.989,1.482,9.957,9,83],
  [-5.989,1.482,13.209,36,83],
  [-5.989,0.323,13.209,36,94],
  [-5.989,0.323,9.957,10,101],
  [-5.989,0.891,11.583,26,90],
  [-4.298,3.49,14.197,20,57],
  [-15.755,3.49,14.197,134,54],
  [-15.755,0.323,14.197,134,99],
  [-4.298,0.323,14.197,20,93],
  [-11.026,0.323,14.197,92,97],
  [-9.205,0.323,14.197,67,95],
  [-11.026,3.49,14.197,92,56],
  [-9.205,3.49,14.197,67,57],
  [-5.138,3.826,10.221,7,47]],
 piscina:[
  [-4.137,3.066,9.331,744,241],
  [-4.137,1.818,9.331,744,278],
  [-3.97,1.411,11.318,680,288],
  [8.324,1.411,11.318,438,315],
  [8.324,1.411,5.372,753,355],
  [9.939,1.411,5.372,699,379],
  [9.939,1.411,11.318,365,324],
  [-2.69,3.596,12.694,630,219],
  [-3.514,1.411,13.316,625,281],
  [5.88,1.97,13.082,459,287],
  [13.77,1.736,13.118,141,308],
  [0.858,1.411,14.034,546,283],
  [0.858,4.288,14.034,546,209]],
 pasarela:[
  [0.858,1.411,14.034,514,339],
  [0.858,4.288,14.034,514,235],
  [-4.137,3.066,6.75,783,280],
  [8.324,1.411,11.318,278,330],
  [8.324,1.411,5.372,69,357],
  [-3.97,1.411,11.318,747,386],
  [9.939,1.411,11.318,257,326],
  [-2.69,3.596,12.694,659,253],
  [-3.514,1.411,13.316,712,357],
  [15.622,3.596,12.409,205,280],
  [16.278,1.411,13.418,220,315],
  [5.88,1.97,13.082,365,319],
  [13.77,1.736,13.118,239,306],
  [-4.137,1.411,14.034,752,368],
  [16.898,3.387,12.01,180,278],
  [16.898,1.411,12.01,180,317]],
 sombrillas:[
  [-4.137,3.066,6.75,765,255],
  [-4.137,3.066,9.331,691,255],
  [-4.137,1.818,9.331,691,287],
  [-4.137,1.818,6.75,765,288],
  [8.324,1.411,11.318,448,313],
  [8.324,1.411,5.372,678,350],
  [9.939,1.411,5.372,632,372],
  [9.939,1.411,11.318,396,322],
  [16.546,1.411,11.318,76,357],
  [-3.97,1.411,11.318,623,295],
  [16.898,3.387,14.034,57,241],
  [-2.69,3.596,12.694,593,246],
  [-3.514,1.411,13.316,592,290],
  [15.622,3.596,12.409,135,234],
  [16.278,1.411,13.418,96,338],
  [5.88,1.97,13.082,459,286],
  [13.77,1.736,13.118,225,309],
  [16.898,2.052,14.034,57,303],
  [0.858,1.411,14.034,532,290],
  [0.858,4.288,14.034,531,231]]
}
const limites={vestibulo:8.01,salida:5.86,piscina:5.75,pasarela:5.46,sombrillas:5.07}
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
 console.log('Alameda Towers',cerca,n)
 const p=punto(-10.706,3.889,15.513)
 const ojo=new Vector3(sitio.x,cota(sitio.x,sitio.z)+1.65,sitio.z),dir=p.clone().sub(ojo).normalize()
 const hit=new Raycaster(ojo,dir).intersectObject(g,true)[0]
 assert.ok(Math.abs(Math.atan2(dir.x,-dir.z)-sitio.a)<.35&&Math.abs(dir.y)<.35)
 assert.ok(hit.distance>=ojo.distanceTo(p)-.005)
 if(cerca)assert.ok(Math.abs(hit.distance-ojo.distanceTo(p))<.005)

 // El piso de la terraza y la planta baja están separados. El agua
 // debe quedar unos centímetros por debajo de las cinco piedras.
 for(const [u,h,v] of [[4,1.39,8.31],[12,1.39,7.915],[9.13,1.469,8.318],[-8.91,.327,10.18]]){
  const x=punto(u,h,v)
  const r=new Raycaster(x.clone().add(new Vector3(0,.781,0)),new Vector3(0,-1,0))
  const m=r.intersectObject(g,true)[0]
  assert.ok(m&&Math.abs(m.point.y-x.y)<.021,'cota '+[u,h,v])
 }
 for(const k of Object.keys(referencias)){
  const t=sitio.perspectivas.find(v=>v.vista===k)
  const [ancho,alto]=k==='salida'?[144,144]:[800,534]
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
   assert.ok(!h||h.distance>1.5,k)
  }
  const cam=camara(ancho/alto)
  let error=0,visibles=0
  for(const [u,h,v,i,j] of referencias[k]){
   const p=punto(u,h,v),q=p.clone().project(cam)
   const r=rayo(cam,q.x,q.y),distancia=p.distanceTo(cam.position)
   assert.ok(Math.abs(q.x)<1&&Math.abs(q.y)<1,k)
   if(cerca)assert.ok(r.some(o=>Math.abs(o.distance-distancia)<.25),k+' · '+[i,j])
   if(r[0]&&Math.abs(r[0].distance-distancia)<.45)visibles++
   error+=((1+q.x)*ancho/2-i)**2+((1-q.y)*alto/2-j)**2
  }
  assert.ok(visibles>=referencias[k].length*.69,k+' · centro oculto')
  const rms=Math.sqrt(error/referencias[k].length)
  assert.ok(rms<limites[k],k+' · error '+rms)
  if(cerca)console.log(k,referencias[k].length,visibles,'visibles',rms.toFixed(2),'px RMS')
 }
}
