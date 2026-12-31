// node source/barranquilla/norte/rioVecinas52.mjs
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../../../dist/three.module.min.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'

import {rioVecinas52} from '../../../dist/barranquilla/rioVecinas52.js'

import {rioCasas} from '../../../dist/barranquilla/rioCasas.js'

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
const areas=[125.18,162.12,95.02]
assert.equal(rioVecinas52.length,3)
assert.equal(new Set(rioVecinas52.map(q=>q.id)).size,3)
for(const detalle of [false,true]){
 const barrio=new T.Group(),rayos=[]
 let total=0
 for(const [i,q] of rioVecinas52.entries()){
  const grupo=new T.Group()
  assert.equal(q.alturaJuego,6.24)
  assert.equal(q.pisosJuego,2)
  const d=tallerUrbano(-10,-5,detalle)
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
  barrio.add(grupo)
  const calle={origen:[q.x,q.z],ojo:[q.x,1.6,q.z],rumbo:q.a,inclinacion:q.elevacion}
  for(const c of [calle,...q.perspectivas])rayos.push([grupo,c])
 }
 assert.ok(total>235&&total<670)
 assert.equal(rayos.length,8)
 const toma=rioCasas.find(q=>q.id==='riomar-toldos')
 const vecino=tallerUrbano(-10,-5,detalle)
 toma.dibujar(vecino)
 const centro=vecino.terminar()
 barrio.add(centro)
 rayos.push([centro,{origen:[toma.x,toma.z],ojo:[toma.x,1.6,toma.z],rumbo:toma.a,inclinacion:toma.elevacion}])
 barrio.updateMatrixWorld(true)
 for(const [grupo,c] of rayos){
  const [x,y,z]=c.ojo,origen=new T.Vector3(x,cota(...c.origen)+y,z)
  const eje=new T.Vector3(Math.sin(c.rumbo),-Math.tan(c.inclinacion),-Math.cos(c.rumbo)).normalize()
  const hit=new T.Raycaster(origen,eje,.01,69).intersectObject(barrio,true)[0]
  assert.ok(hit&&hit.object.parent===grupo)
 }
}
console.log('Carrera 52B · tres plantas, dos detalles laterales y nueve encuadres con la casa de los toldos')
