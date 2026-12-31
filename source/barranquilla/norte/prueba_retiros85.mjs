// Accesos y cubiertas de la 58, la 59 y la 59B, con sus edificios vecinos.
import assert from 'node:assert/strict'
import * as T from '../../../dist/three.module.min.js'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
import {rioTrama85} from '../../../dist/barranquilla/rioTrama85.js'
import {rioMarymount} from '../../../dist/barranquilla/rioMarymount.js'
import {rioCubiertas58} from '../../../dist/barranquilla/rioCubiertas58.js'
import {rioCubiertas59B} from '../../../dist/barranquilla/rioCubiertas59B.js'
import {rioPatios85,rioFondo85} from '../../../dist/barranquilla/rioPatios85.js'
import {rioManzanas86} from '../../../dist/barranquilla/rioManzanas86.js'
import {rioAzoteas85} from '../../../dist/barranquilla/rioAzoteas85.js'
import {rioTejas59B} from '../../../dist/barranquilla/rioTejas59B.js'
const url=new URL('../../../dist/barranquilla/datos/terreno.bin',import.meta.url)
instalarTerreno(JSON.parse(gunzipSync(readFileSync(url))))
globalThis.document={createElement:()=>({getContext:()=>new Proxy({},{get:(o,k)=>o[k]??(()=>({addColorStop(){},data:[]}))})})}
const frentes=[...rioPatios85,...rioManzanas86,...rioFondo85,...rioTrama85]
assert.equal(frentes.length,32)
assert.equal(new Set(frentes.map(q=>q.ocultar[0].join())).size,32)
// Coordenadas de la fotografía del entorno en 1000 × 496 px. El cálculo
// usa las posiciones de la ficha de cada modelo, incluido el nivel de piso.
const control=new Map([
 ['riomar-59-29-85',[245,494]],
 ['riomar-59b-casa-retiro',[140,494]],
 ['riomar-59b-nueve',[166,458]],
 ['riomar-59b-patio-sur',[199,458]],
 ['riomar-58-techo-pardo',[737,388]]
])
function probarToma(q){
 const {x,z,h}=q.edificio
 const [a,b]=control.get(q.id)
 const u=x+1700.417,v=z+1275.835,y=188.745-cota(x,z)-h
 const {sin,cos}=Math
 const g=.1100754,t=.31534014,r=.00299325
 const f=u*cos(g)+v*sin(g)
 const k=704.41358/(f*cos(t)+y*sin(t))
 const U=(v*cos(g)-u*sin(g))*k,V=(y*cos(t)-f*sin(t))*k
 assert.ok(Math.hypot(500+U*cos(r)-V*sin(r)-a,248+V*cos(r)+U*sin(r)-b)<1.5,q.id)
 const cam=q.perspectivas.find(p=>p.vista==='entorno')
 assert.ok(cam&&q.panorama.includes('render-lunique-urbanismo'),q.id)
 const [ox,oy,oz]=cam.ojo
 const factor=(x-ox)/u
 assert.ok(factor>0&&factor<1&&Math.abs((z-oz)/v-factor)<1e-5,q.id)
 assert.ok(Math.abs(oy-h-factor*y)<.001,q.id)
}
for(const id of control.keys())probarToma(frentes.find(q=>q.id===id))
assert.ok(frentes.find(q=>q.id==='riomar-trama-58').perspectivas.some(v=>v.vista==='remate'))

for(const detalle of [false,true]){
 const g=new T.Group()
 let total=0,vistas=0
 for(const q of [...frentes,...rioAzoteas85,...rioTejas59B,...rioMarymount,...rioCubiertas58,...rioCubiertas59B]){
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
   if(v.vista!=='llegada'){
    assert.ok(v.campo>=30&&v.campo<=95,q.id)
    assert.ok(Math.hypot(u-x,w-z)<q.radio,q.id)
   }
   const p=new T.Vector3(u,h+cota(...v.origen),w)
   const dir=new T.Vector3(Math.sin(v.rumbo),-Math.tan(v.inclinacion),-Math.cos(v.rumbo)).normalize()
   const r=new T.Raycaster(p,dir,.02,93)
   const hit=r.intersectObject(g,true)[0]
   assert.ok(hit&&hit.distance>1.6&&hit.object.parent.name===q.id,[q.id,v.vista,hit?.object.parent.name,hit?.distance].join(' '))
   vistas++
  }
 }
 assert.equal(vistas,74)
 console.log(detalle?'Cerca':'Media',total,'instancias',vistas,'vistas de las calles 85 y 86')
}
