// node source/barranquilla/norte/rioSevilla.mjs
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../../../dist/three.module.min.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'

import {rioSevilla} from '../../../dist/barranquilla/rioSevilla.js'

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
const areas=[194.18,954.745]
const niveles=[[6.24,2],[9.36,0]]
assert.equal(rioSevilla.length,2)
assert.equal(new Set(rioSevilla.map(q=>q.id)).size,2)
for(const detalle of [false,true]){
 const barrio=new T.Group(),rayos=[]
 let total=0
 for(const [i,q] of rioSevilla.entries()){
  const grupo=new T.Group(),alturas=niveles[i]
  assert.equal(q.alturaJuego,alturas[0])
  assert.equal(q.pisosJuego,alturas[1])
  const d=tallerUrbano(-10,-6,detalle)
  q.dibujar(d)
  for(const o of d.terminar().children.slice()){
   if(o.isInstancedMesh){
    total+=o.count
    assert.ok(o.instanceMatrix.array.every(Number.isFinite))
   }
   grupo.add(o)
  }
  const cuerpo=grupo.children.find(o=>o.name===q.id+' · planta')
  let area=cubierta(cuerpo)
  if(i===1){
   const norte=grupo.children.find(o=>o.name==='riomar-sevilla-ala · planta')
   const techo=o=>{o.geometry.computeBoundingBox();return o.geometry.boundingBox.max.y}
   assert.equal(q.ocultar.length,1)
   assert.ok(Math.abs(norte.position.y-cuerpo.position.y)<.001)
   assert.ok(Math.abs(techo(cuerpo)-9.36)<.001)
   assert.ok(Math.abs(techo(norte)-8)<.001)
   area+=cubierta(norte)
  }
  assert.ok(Math.abs(area-areas[i])<.001)
  barrio.add(grupo)
  const calle={origen:[q.x,q.z],ojo:[q.x,1.6,q.z],rumbo:q.a,inclinacion:q.elevacion}
  for(const c of [calle,...q.perspectivas])rayos.push([grupo,c])
 }
 assert.ok(total>325&&total<780)
 assert.equal(rayos.length,5)
 barrio.updateMatrixWorld(true)
 for(const [grupo,c] of rayos){
  const [x,y,z]=c.ojo,origen=new T.Vector3(x,cota(...c.origen)+y,z)
  const eje=new T.Vector3(Math.sin(c.rumbo),-Math.tan(c.inclinacion),-Math.cos(c.rumbo)).normalize()
  const hit=new T.Raycaster(origen,eje,.01,69).intersectObject(barrio,true)[0]
  assert.ok(hit&&hit.object.parent===grupo)
 }
}
console.log('Riomar · Sevilla II, ala hacia la 53 y casa junto a la 94 en cinco perspectivas')
