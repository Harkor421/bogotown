// node source/barranquilla/norte/rioCasas54.mjs
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../../../dist/three.module.min.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
import {rioCasas54} from '../../../dist/barranquilla/rioCasas54.js'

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
const areas=[234.24,324.75,176.055,238.84,175.425,264.325,187.38,246.12,313.3,234.865,432.52]
assert.equal(rioCasas54.length,11)
assert.equal(new Set(rioCasas54.map(q=>q.id)).size,11)
for(const detalle of [false,true]){
 const barrio=new T.Group(),rayos=[]
 let total=0
 for(const [i,q] of rioCasas54.entries()){
  const grupo=new T.Group(),alturas=[0,1,10].includes(i)?[6,0]:[6.24,2]
  assert.equal(q.alturaJuego,alturas[0])
  assert.equal(q.pisosJuego,alturas[1])
  for(const j of [-10,-9]){
   const d=tallerUrbano(j,-6,detalle)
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
  if(i===5){
   const alto=grupo.children.find(o=>o.name==='91-108 · segundo nivel')
   assert.ok(Math.abs(cubierta(alto)-152.325)<.001)
   assert.ok(Math.abs(alto.position.y-cuerpo.position.y-3.12)<.001)
  }
  barrio.add(grupo)
  const calle={origen:[q.x,q.z],ojo:[q.x,1.6,q.z],rumbo:q.a,inclinacion:q.elevacion}
  for(const c of [calle,...q.perspectivas])rayos.push([grupo,c])
 }
 assert.ok(total>800&&total<1810)
 assert.equal(rayos.length,26)
 barrio.updateMatrixWorld(true)
 for(const [grupo,c] of rayos){
  const [x,y,z]=c.ojo,origen=new T.Vector3(x,cota(...c.origen)+y,z)
  const eje=new T.Vector3(Math.sin(c.rumbo),-Math.tan(c.inclinacion),-Math.cos(c.rumbo)).normalize()
  const hit=new T.Raycaster(origen,eje,.01,69).intersectObject(barrio,true)[0]
  assert.ok(hit&&hit.object.parent===grupo)
 }
}
console.log('Carrera 54 · 11 contornos, 26 vistas y retranqueo del segundo nivel')
