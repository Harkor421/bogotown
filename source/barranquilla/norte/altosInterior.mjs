// node source/barranquilla/norte/altosInterior.mjs
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../../../dist/three.module.min.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
import {altosVilla} from '../../../dist/barranquilla/altosVilla.js'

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

const [q]=altosVilla
assert.equal(q.ocultar.length,18)
assert.ok(q.ocultar.some(([x,z])=>x===-4015&&z===-1130.9))
assert.equal(q.residenciaPropia,1001167144)
// Intervalos de la primera intersección con la escena, en metros.
// El garaje y los ventanales deben quedar visibles desde la vía de servicio.
const rayos={
 'casa-4':[5.7,6.5],mirador:[5,5.7],escalera:[1.1,1.6],sala:[4.5,4.9],
 patio:[3.9,4.4],gradas:[1.9,2.6],comedor:[6.5,7.2],garajes:[5.3,5.8]
}
for(const detalle of [true,false]){
 const d=tallerUrbano(-16,-5,detalle)
 q.dibujar(d)
 const g=d.terminar()
 g.updateMatrixWorld(true)
 let cantidad=0
 g.traverse(m=>{
  if(!m.isInstancedMesh)return
  cantidad+=m.count
  assert.ok(m.instanceMatrix.array.every(Number.isFinite))
  assert.ok(m.instanceColor.array.every(Number.isFinite))
 })
 assert.ok(cantidad>0&&cantidad<(detalle?1850:500))
 if(!detalle)continue
 for(const [id,[min,max]] of Object.entries(rayos)){
  const t=q.perspectivas.find(v=>v.vista===id)
  assert.ok(t,id)
  const [x,y,z]=t.ojo,o=new T.Vector3(x,cota(...t.origen)+y,z)
  assert.ok(o.y-cota(x,z)>1.3,id)
  const rumbo=new T.Vector3(Math.sin(t.rumbo),-Math.tan(t.inclinacion),-Math.cos(t.rumbo)).normalize()
  const hit=new T.Raycaster(o,rumbo,.01,15).intersectObject(g,true)[0]
  assert.ok(hit&&hit.distance>min&&hit.distance<max,id)
  if(id==='sala'||id==='patio')assert.equal(hit.object.name,'Cristal claro')
  // Dejar libre el entorno inmediato, incluso en el descansillo.
  for(let j=0;j<3;j++)for(const lado of [-1,1]){
   const eje=new T.Vector3().setComponent(j,lado)
   assert.equal(new T.Raycaster(o,eje,.001,.1).intersectObject(g,true).length,0,id)
  }
 }
}
console.log('Altos de Villa Santos · 8 perspectivas de la hilera interior')
