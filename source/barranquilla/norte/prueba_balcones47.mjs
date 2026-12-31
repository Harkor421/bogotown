// Desde la raíz, node source/barranquilla/norte/prueba_balcones47.mjs
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../../../dist/three.module.min.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
import {villaResidencias} from '../../../dist/barranquilla/villaResidencias.js'
instalarTerreno(JSON.parse(gunzipSync(readFileSync(new URL('../../../dist/barranquilla/datos/terreno.bin',import.meta.url)))))
const {Vector3,Raycaster,PerspectiveCamera}=T
// Inicio de la prueba

globalThis.document={createElement:()=>({getContext:()=>new Proxy({
 measureText:t=>({width:String(t).length*10}),createRadialGradient:()=>({addColorStop(){}}),createLinearGradient:()=>({addColorStop(){}})
},{get:(obj,k)=>obj[k]??(()=>{})})})}


const [bio,stilo]=villaResidencias
// Coordenadas locales en metros y píxeles en la foto de 640 × 480.
// Los tres valores finales indican el centro y la semialtura del recorte.
const alzado=[
 [bio,[
 [-16,49.25,9.05,120,46],
 [16,49.25,9.05,284,50],
 [6.99,50.8,8.74,239,42],
 [15.26,50.8,8.74,283,43],
 [-3.38,49.25,9.55,182,52],
 [3.38,49.25,9.55,217,52],
 [-3.38,43.26,9.55,175,81],
 [3.38,43.26,9.55,213,81],
 [-3.38,37.05,9.55,168,108],
 [3.38,37.05,9.55,206,108],
 [-3.38,31.1,9.55,157,138],
 [14.18,47.7,9.12,273,65],
 [14.18,44.65,9.12,269,78],
 [14.18,41.6,9.12,267,92],
 [14.18,38.55,9.12,265,105],
 [14.18,35.5,9.12,263,120],
 [-14.18,47.7,9.12,124,60],
 [-14.18,35.5,9.12,101,116],
 [-14.18,29.425,9.12,87,147],
 [-9.31,47.3,9.03,147,62],
 [-9.31,41.2,9.03,135,89],
 [9.31,47.3,9.03,249,64],
 [9.31,41.2,9.03,241,91]
 ],[-3999,-1110.5,-.499],228,113,106],
 [stilo,[
 [7.74,19.9,12.35,437,219],
 [-7.75,10,12.07,325,285],
 [-6.049,5.662,12.1,343,321],
 [-6.049,8.782,12.1,342,297],
 [-2.99,8.7,12.1,371,297],
 [5.632,8.782,12.1,436,297],
 [5.632,11.902,12.1,432,276],
 [5.632,15.022,12.1,429,256],
 [5.632,18.142,12.1,427,235],
 [3.261,7.15,12.62,423,311],
 [3.261,16.54,12.62,413,248],
 [-1.23,7.15,12.2,385,311],
 [0.732,7.212,12.33,403,311],
 [0.732,10.336,12.33,401,288],
 [0.732,13.448,12.33,398,265]
 ],[-3967.1,-1094.7,-.509],393,298,90]
]
for(const cerca of [true,false]){
 const g=new T.Group()
 for(const q of [bio,stilo]){
  const d=tallerUrbano(-16,-5,cerca)
  q.dibujar(d)
  const a=d.terminar()
  a.name=q.id
  g.add(a)
  let n=0
  for(const child of a.children){
   if(!child.isInstancedMesh)continue
   assert.ok(child.instanceMatrix.array.every(Number.isFinite))
   assert.ok(child.geometry.attributes.position.array.every(Number.isFinite))
   n+=child.count
  }
  assert.ok(n>0&&n<1900)
  console.log(cerca,q.id,n)
 }
 g.updateMatrixWorld(true)
 for(const [q,marcas,[x,z,a],cx,cy,h] of alzado){
  const t=q.perspectivas.find(k=>k.vista==='balcones')
  const vista=(a=4/3)=>{
   const campo=Math.max(t.campo+12*Math.max(0,1-a),Math.min(105,360/Math.PI*Math.atan((t.encuadre||0)/a)))
   const cam=new PerspectiveCamera(campo,a,.01,170)
   cam.position.set(t.ojo[0],cota(...t.origen)+t.ojo[1],t.ojo[2])
   cam.rotation.set(-t.inclinacion,-t.rumbo,0,'YXZ')
   cam.updateMatrixWorld()
   return cam
  }
  const foto=vista(),vertical=vista(390/844),apaisada=vista(16/9)
  const ver=(x,y)=>{
   const r=new Raycaster()
   r.setFromCamera({x,y},foto)
   return r.intersectObject(g,true)[0]
  }
  const centro=ver(0,0)
  assert.equal(centro?.object.parent.name,q.id)
  assert.ok(centro.distance>3&&centro.distance<115)
  let s=0
  for(const [u,y,v,i,j] of marcas){
   const p=new Vector3(x+Math.cos(a)*u+Math.sin(a)*v,cota(x,z)+y,z-Math.sin(a)*u+Math.cos(a)*v)
   const k=p.clone().project(foto),r=ver(k.x,k.y)
   assert.equal(r?.object.parent.name,q.id)
   assert.ok(Math.abs(r.distance-p.distanceTo(foto.position))<.35,q.id+' · '+[i,j])
   for(const cam of [foto,vertical,apaisada]){
    const z=p.clone().project(cam)
    assert.ok(Math.abs(z.x)<1&&Math.abs(z.y)<1,q.id+' · encuadre '+[i,j])
   }
   s+=(cx+k.x*h*4/3-i)**2+(cy-k.y*h-j)**2
  }
  const rms=Math.sqrt(s/marcas.length)
  assert.ok(rms<(q===bio?8:4.8))
  console.log(q.id,marcas.length,'marcas',rms.toFixed(2),'px RMS')
 }
}
