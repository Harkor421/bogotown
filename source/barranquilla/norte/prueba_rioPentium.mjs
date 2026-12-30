// Dos perspectivas de la SAE. Se prueban contra las mallas del juego y su relieve.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../../../dist/three.module.min.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
import {ocupa} from '../../../dist/barranquilla/huellas.js'
import {rioPentium} from '../../../dist/barranquilla/rioPentium.js'

const url=new URL('../../../dist/barranquilla/datos/terreno.bin',import.meta.url)
instalarTerreno(JSON.parse(gunzipSync(readFileSync(url))))
globalThis.document={createElement:()=>({getContext:()=>new Proxy({},{get:(o,k)=>o[k]??(()=>{})})})}

// Plantas 674745628 y vecinas 674745616, 675181310, 675181314 y 675181315.
const casa=[-1864.4,-1469.6,-1858.6,-1478.9,-1856.4,-1477.5,-1850.7,-1486.7,-1882.9,-1506.7,-1894.5,-1488.2]
const vecinas=[[-1851,-1458.3,-1836.1,-1473.1,-1845.6,-1482.6,-1860.5,-1467.8],
 [-1895.3,-1482,-1892.2,-1486.3,-1900.5,-1492,-1903.5,-1487.7],
 [-1910.6,-1499.7,-1896.5,-1491.4,-1891.4,-1500,-1905.4,-1508.3],
 [-1900.5,-1520.3,-1906,-1511.2,-1892.4,-1503.2,-1887,-1512.3]]
const [q]=rioPentium,[[X,Z]]=q.ocultar,Y=cota(X,Z)
const C=Math.cos(2.58936),S=Math.sin(2.58936)
const sitio=(u,v,h)=>new T.Vector3(X+C*u+S*v,Y+h,Z-S*u+C*v)
assert.equal(rioPentium.length,1)
assert.equal(q.ocultar.length,1)
assert.ok(ocupa(casa,X,Z,0)&&!ocupa(casa,q.x,q.z,.71))
assert.ok(!q.solidos.some(p=>ocupa(p,q.x,q.z,.71)))
assert.equal(q.pisosJuego,6)
assert.equal(q.alturaJuego,18.72)
assert.equal(q.perspectivas.length,2)
let anterior=0
for(const detalle of [false,true]){
 const d=tallerUrbano(-8,-6,detalle)
 q.dibujar(d)
 const g=d.terminar(),m=new T.Matrix4(),v=new T.Vector3()
 g.updateMatrixWorld()
 let n=0
 for(const o of g.children){
  if(!o.isInstancedMesh)continue
  assert.ok(o.instanceMatrix.array.every(Number.isFinite))
  assert.ok(o.instanceColor.array.every(Number.isFinite))
  n+=o.count
  const p=o.geometry.attributes.position
  for(let j=0;j<o.count;j++){
   o.getMatrixAt(j,m)
   for(let k=0;k<p.count;k++){
    v.fromBufferAttribute(p,k).applyMatrix4(m)
    for(const f of vecinas)assert.ok(!ocupa(f,v.x,v.z,.04))
   }
  }
 }
 assert.ok(n>anterior&&n<1300)
 anterior=n
 // Una vertical en cada lado de la muesca. Debe conservarse el rincón.
 const abajo=new T.Vector3(0,-1,0)
 for(const [u,z] of [[-17,-4],[-17,2],[-15,-4],[14,3]]){
  const p=sitio(u,z,20)
  const techo=new T.Raycaster(p,abajo,.1,1.52).intersectObject(g,true)[0]
  assert.equal(!!techo,ocupa(casa,p.x,p.z,0))
  if(techo)assert.ok(Math.abs(techo.point.y-Y-q.alturaJuego)<.02)
 }
 // En el vaso seco la cota del terreno nunca atraviesa la baldosa.
 for(let u=1.64;u<7.34;u+=.27)for(let z=12.09;z<15.27;z+=.26){
  if(u+z<15.998)continue
  const p=sitio(u,z,.64)
  const piso=new T.Raycaster(p,abajo,.1,2).intersectObject(g,true)[0]?.point
  assert.ok(piso&&Math.abs(piso.y-Y+.389)<.02)
  assert.ok(piso.y>cota(piso.x,piso.z)+.04)
 }
 const ojo=new T.Vector3(q.x,cota(q.x,q.z)+1.65,q.z)
 const rayo=(o,p)=>new T.Raycaster(o,p.clone().sub(o).normalize(),.03,100).intersectObject(g,true)[0]
 const rotulo=rayo(ojo,sitio(-10.84,16.283,1.966))
 if(detalle)assert.equal(rotulo?.object.name,'Paños de fachada')
 const paso=new T.Raycaster(ojo,new T.Vector3(Math.sin(q.a),0,-Math.cos(q.a)),.1,60)
 assert.ok(paso.intersectObject(g,true)[0]?.distance>19)
 // Controles en píxeles sobre las dos fotos originales de 576 × 768.
 // El campo visual y la pose se ajustaron con las mismas referencias.
 const parejas=[
  [[-5.864,10.927,2.481,241,477],[-5.864,10.927,15.941,243,17],
   [-11.576,10.927,2.481,80,441],[-11.576,10.927,10.557,104,30],
   [-10.84,16.283,1.966,406,469]],
  [[1.504,14.301,.459,346,606],[3.853,11.952,.459,75,482],
   [7.478,11.952,.459,128,414],[7.478,15.414,.459,324,411]]
 ]
 for(const [j,t] of q.perspectivas.entries()){
  const [x,h,z]=t.ojo,a=t.rumbo
  const cam=new T.PerspectiveCamera(t.campo,.75,.04,110)
  cam.position.set(x,h+cota(...t.origen),z)
  cam.lookAt(cam.position.clone().add(new T.Vector3(Math.sin(a),-Math.tan(t.inclinacion),-Math.cos(a))))
  cam.updateMatrixWorld()
  const errores=[]
  for(const [u,v,y,i,l] of parejas[j]){
   const p=sitio(u,v,y)
   const hit=rayo(cam.position,p)
   assert.ok(hit&&hit.point.distanceTo(p)<.09,t.vista)
   const a=hit.point.clone().project(cam)
   errores.push(Math.hypot((1+a.x)*288-i,(1-a.y)*384-l))
  }
  const max=Math.max(...errores)
  console.log(t.vista,detalle?'cerca':'medio',n,'instancias, diferencia máxima',max.toFixed(1),'px')
  assert.ok(max<14)
 }
}
