// node source/barranquilla/norte/rioPatios52.mjs
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../../../dist/three.module.min.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'

import {rioPatios52} from '../../../dist/barranquilla/rioPatios52.js'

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
const areas=[205.27,77,68.755,79.525,99.355,206.4,217.08,233.97,343.94]
assert.equal(rioPatios52.length,9)
assert.equal(new Set(rioPatios52.map(q=>q.id)).size,9)
for(const detalle of [false,true]){
 const barrio=new T.Group(),rayos=[]
 let total=0
 for(const [i,q] of rioPatios52.entries()){
  const grupo=new T.Group()
  assert.equal(q.alturaJuego,6.24)
  assert.equal(q.pisosJuego,2)
  for(let a=-11;a<=-10;a++)for(let b=-6;b<=-5;b++){
   const d=tallerUrbano(a,b,detalle)
   q.dibujar(d)
   for(const o of d.terminar().children.slice()){
    if(o.isInstancedMesh){
     total+=o.count
     assert.ok(o.instanceMatrix.array.every(Number.isFinite))
    }
    grupo.add(o)
   }
  }
  const cuerpo=grupo.children.find(o=>o.name===q.id+' · planta')
  assert.ok(Math.abs(cubierta(cuerpo)-areas[i])<.001)
  if(i===8){
   const alto=grupo.children.find(o=>o.name==='52B y 94 · alta')
   assert.ok(Math.abs(cubierta(alto)-205.965)<.001)
   assert.ok(Math.abs(alto.position.y-cuerpo.position.y-3.12)<.001)
  }
  barrio.add(grupo)
  const calle={origen:[q.x,q.z],ojo:[q.x,1.6,q.z],rumbo:q.a,inclinacion:q.elevacion}
  for(const c of [calle,...q.perspectivas])rayos.push([grupo,c])
 }
 assert.ok(total>440&&total<2100)
 assert.equal(rayos.length,20)
 barrio.updateMatrixWorld(true)
 for(const [grupo,c] of rayos){
  const [x,y,z]=c.ojo,origen=new T.Vector3(x,cota(...c.origen)+y,z)
  const eje=new T.Vector3(Math.sin(c.rumbo),-Math.tan(c.inclinacion),-Math.cos(c.rumbo)).normalize()
  const hit=new T.Raycaster(origen,eje,.01,69).intersectObject(barrio,true)[0]
  assert.ok(hit&&hit.object.parent===grupo)
 }
}
console.log('Riomar · nueve plantas, retranqueo y 20 perspectivas de las calles 92 y 94 entre 52B y 52C')
