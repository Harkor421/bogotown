// Alcance de las dos cámaras de cada construcción en el lado correspondiente de la 59B.
import assert from 'node:assert/strict'
import * as T from '../../../dist/three.module.min.js'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
import {rioPatios85} from '../../../dist/barranquilla/rioPatios85.js'
import {rioManzanas86} from '../../../dist/barranquilla/rioManzanas86.js'
import {rioAzoteas85} from '../../../dist/barranquilla/rioAzoteas85.js'
import {rioTejas59B} from '../../../dist/barranquilla/rioTejas59B.js'
const url=new URL('../../../dist/barranquilla/datos/terreno.bin',import.meta.url)
instalarTerreno(JSON.parse(gunzipSync(readFileSync(url))))
globalThis.document={createElement:()=>({getContext:()=>new Proxy({},{get:(o,k)=>o[k]??(()=>({addColorStop(){},data:[]}))})})}
const frentes=[...rioPatios85,...rioManzanas86]
assert.equal(frentes.length,27)
assert.equal(new Set(frentes.map(q=>q.ocultar[0].join())).size,27)
for(const detalle of [false,true]){
 const g=new T.Group()
 let total=0,vistas=0
 for(const q of [...frentes,...rioAzoteas85,...rioTejas59B]){
  const [x,z]=q.ocultar[0]
  for(let i=Math.floor((x-32)/256);i<=Math.floor((x+32)/256);i++)
  for(let j=Math.floor((z-32)/256);j<=Math.floor((z+32)/256);j++){
   const t=tallerUrbano(i,j,detalle)
   q.dibujar(t)
   const c=t.terminar()
   c.name=q.id
   for(const o of c.children){
    if(o.isInstancedMesh){
     assert.ok(o.instanceMatrix.array.every(Number.isFinite))
     if(frentes.includes(q))total+=o.count
    }else assert.ok(o.geometry.attributes.position.array.every(Number.isFinite))
   }
   g.add(c)
  }
 }
 g.updateMatrixWorld(true)
 for(const q of frentes){
  const {x,z,a,elevacion}=q
  const acceso={ojo:[x,1.65,z],origen:[x,z],rumbo:a,inclinacion:elevacion,vista:'llegada'}
  for(const v of [acceso,...q.perspectivas]){
   const [u,h,w]=v.ojo
   const p=new T.Vector3(u,h+cota(...v.origen),w)
   const dir=new T.Vector3(Math.sin(v.rumbo),-Math.tan(v.inclinacion),-Math.cos(v.rumbo)).normalize()
   const r=new T.Raycaster(p,dir,.02,93)
   const hit=r.intersectObject(g,true)[0]
   assert.ok(hit&&hit.distance>1.6&&hit.object.parent.name===q.id,[q.id,v.vista,hit?.object.parent.name,hit?.distance].join(' '))
   vistas++
  }
 }
 assert.equal(vistas,54)
 console.log(detalle?'Cerca':'Media',total,'instancias',vistas,'vistas de las calles 85 y 86')
}
