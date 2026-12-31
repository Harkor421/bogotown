// node source/barranquilla/norte/rioRetiro52.mjs
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../../../dist/three.module.min.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'

import {rioRetiro52} from '../../../dist/barranquilla/rioRetiro52.js'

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
const areas=[220.58,190.27,174.795,130.71,213.66,253.125,416.8,184.44,189.15,223.56,155.46,156.275]
const pisos=[1,1,0,1,1,2,0,0,2,1,2,2]
assert.equal(rioRetiro52.length,12)
assert.equal(new Set(rioRetiro52.map(q=>q.id)).size,12)
for(const detalle of [false,true]){
 const barrio=new T.Group(),rayos=[]
 let total=0
 for(const [i,q] of rioRetiro52.entries()){
  const grupo=new T.Group()
  assert.equal(q.alturaJuego,pisos[i]?pisos[i]*3.12:6)
  assert.equal(q.pisosJuego,pisos[i])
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
  barrio.add(grupo)
  const calle={origen:[q.x,q.z],ojo:[q.x,1.6,q.z],rumbo:q.a,inclinacion:q.elevacion}
  for(const c of [calle,...q.perspectivas])rayos.push([grupo,c])
 }
 assert.ok(total>640&&total<(detalle?1700:1060))
 assert.equal(rayos.length,27)
 barrio.updateMatrixWorld(true)
 for(const [grupo,c] of rayos){
  const [x,y,z]=c.ojo,origen=new T.Vector3(x,cota(...c.origen)+y,z)
  const eje=new T.Vector3(Math.sin(c.rumbo),-Math.tan(c.inclinacion),-Math.cos(c.rumbo)).normalize()
  const hit=new T.Raycaster(origen,eje,.01,69).intersectObject(barrio,true)[0]
  assert.ok(hit&&hit.object.parent===grupo,JSON.stringify(c))
  if(!c.vista){
   const visible=[0,.082,.21].some(pendiente=>{
    const e=new T.Vector3(Math.sin(c.rumbo),pendiente,-Math.cos(c.rumbo)).normalize()
    return new T.Raycaster(origen,e,.01,69).intersectObject(barrio,true)[0]?.object.parent===grupo
   })
   assert.ok(visible,JSON.stringify(c))
  }
 }
}
console.log('Riomar · doce plantas y 27 perspectivas de las carreras 52 y 52B')
