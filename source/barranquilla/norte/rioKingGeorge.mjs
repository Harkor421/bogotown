// node source/barranquilla/norte/rioKingGeorge.mjs
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../../../dist/three.module.min.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'

import {rioKingGeorge} from '../../../dist/barranquilla/rioKingGeorge.js'

function lienzo(){
 const c={width:256,height:256},grad={addColorStop(){}}
 const g=new Proxy({canvas:c,createLinearGradient:()=>grad,createRadialGradient:()=>grad,
  createPattern:()=>grad,measureText:t=>({width:String(t).length*10}),
  createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)})},{get:(a,b)=>a[b]??(()=>{})})
 c.getContext=()=>g
 return c
}
globalThis.document={createElement:lienzo}
const dir=new URL('../../../dist/barranquilla/datos/',import.meta.url)
const leer=n=>JSON.parse(gunzipSync(readFileSync(new URL(n+'.bin',dir))))

instalarTerreno(leer('terreno'))

// Suma las caras superiores de cada extrusión, no su caja envolvente.
function cubierta(o){
 const a=o.geometry.attributes.position
 let area=0
 for(let j=0;j<a.count;j+=3){
  const [p,q,r]=[0,1,2].map(k=>new T.Vector3().fromBufferAttribute(a,j+k))
  const n=q.sub(p).cross(r.sub(p))
  if(n.y>0)area+=n.y*.5
 }
 return area
}
const areas=[336.68,54.015]
const niveles=[[6,0],[6.24,2]]
assert.equal(rioKingGeorge.length,2)
assert.equal(new Set(rioKingGeorge.map(q=>q.id)).size,2)
for(const detalle of [false,true]){
 const barrio=new T.Group(),rayos=[]
 let total=0
 for(const [i,q] of rioKingGeorge.entries()){
  const grupo=new T.Group(),alturas=niveles[i]
  assert.equal(q.alturaJuego,alturas[0])
  assert.equal(q.pisosJuego,alturas[1])
  const d=tallerUrbano(-11,-5,detalle)
  q.dibujar(d)
  for(const o of d.terminar().children.slice()){
   if(o.isInstancedMesh){
    total+=o.count
    assert.ok(o.instanceMatrix.array.every(Number.isFinite))
   }
   grupo.add(o)
  }
  const cuerpo=grupo.children.find(o=>o.name===q.id+' · planta')
  assert.ok(Math.abs(cubierta(cuerpo)-areas[i])<.001)
  if(i===0){
   const pared=grupo.children.find(g=>g.userData.rotulos)
   assert.equal(!!pared,detalle)
   if(detalle)assert.equal(pared.geometry.attributes.position.count,16)
   assert.ok(cuerpo.geometry.index)
  }
  barrio.add(grupo)
  const calle={origen:[q.x,q.z],ojo:[q.x,1.6,q.z],rumbo:q.a,inclinacion:q.elevacion}
  for(const c of [calle,...q.perspectivas])rayos.push([grupo,c])
 }
 assert.ok(total>200&&total<520)
 assert.equal(rayos.length,7)
 barrio.updateMatrixWorld(true)
 for(const [grupo,c] of rayos){
  const [x,y,z]=c.ojo,origen=new T.Vector3(x,cota(...c.origen)+y,z)
  const eje=new T.Vector3(Math.sin(c.rumbo),-Math.tan(c.inclinacion),-Math.cos(c.rumbo)).normalize()
  const hit=new T.Raycaster(origen,eje,.01,69).intersectObject(barrio,true)[0]
  assert.ok(hit&&hit.object.parent===grupo)
  if(c.vista==='recepcion')assert.ok(hit.distance>4)
  if(c.vista!=='placa')continue
  const cam=new T.PerspectiveCamera(c.campo,562/1000,.01,64)
  cam.position.copy(origen)
  cam.lookAt(origen.clone().add(eje))
  cam.updateMatrixWorld(true)
  const a=Math.atan2(-12.4,-6.7),[cx,cz]=c.origen
  // Posiciones de la primera foto de la galería, 562 por 1000.
  for(const [u,h,v,x0,y0] of [[-1.269,.402,11.995,57,709],[1.269,2.621,11.995,451,361],
   [0,4.465,12.076,237,72],[0,2.715,11.985,258,355],[-.639,1.568,12.053,159,514]]){
   const r=new T.Vector3(cx+Math.cos(a)*(u+4.18)+Math.sin(a)*v,cota(cx,cz)+h,cz-Math.sin(a)*(u+4.18)+Math.cos(a)*v)
   r.project(cam)
   assert.ok(Math.hypot(281*(1+r.x)-x0,500*(1-r.y)-y0)<23)
  }
 }
}
console.log('Riomar · King George, placa 51B-96 y cuerpo de fondo con siete vistas')
