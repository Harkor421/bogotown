// Cerramiento de la 59, remate desde el dron y accesos de las nueve plantas.
import assert from 'node:assert/strict'
import * as T from '../../../dist/three.module.min.js'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
import {rioChapa59} from '../../../dist/barranquilla/rioChapa59.js'
import {rio85Acceso} from '../../../dist/barranquilla/rio85Acceso.js'
import {rioFila58} from '../../../dist/barranquilla/rioFila58.js'
import {rioPatios85} from '../../../dist/barranquilla/rioPatios85.js'
import {rioCubiertas59B} from '../../../dist/barranquilla/rioCubiertas59B.js'
import {rioManzanas86} from '../../../dist/barranquilla/rioManzanas86.js'
import {rioTejas59B} from '../../../dist/barranquilla/rioTejas59B.js'
const url=new URL('../../../dist/barranquilla/datos/terreno.bin',import.meta.url)
instalarTerreno(JSON.parse(gunzipSync(readFileSync(url))))
globalThis.document={createElement:()=>({getContext:()=>new Proxy({},{get:(o,k)=>o[k]??(()=>({addColorStop(){},data:[]}))})})}
const frentes=rioChapa59
assert.equal(frentes.length,9)
assert.equal(new Set(frentes.map(q=>q.ocultar[0].join())).size,9)
const [cierre,remate]=frentes
assert.equal(cierre.solidos[0].length,8)
assert.equal(cierre.altosSolidos[0],3.16)
assert.equal(remate.alturaJuego,9.36)
const [x0,z0,x1,z1,x2,z2]=cierre.solidos[0]
const ancho=Math.hypot(x2-x1,z2-z1)
assert.ok(Math.abs(ancho-16.74)<.01&&Math.abs(Math.hypot(x0-x1,z0-z1)-.281)<.01)
// Posición horizontal de la puerta en las fotos 1 y 2, relación 4:3.
const eje=(v,distancia)=>{
 const [x,,z]=v.ojo
 const dx=x1-x+(x2-x1)*distancia/ancho,dz=z1-z+(z2-z1)*distancia/ancho
 const g=Math.atan2(dx,-dz)-v.rumbo
 return .5+.375*Math.tan(g)/Math.tan(v.campo*Math.PI/360)
}
const frente={ojo:[cierre.x,1.65,cierre.z],rumbo:cierre.a,campo:63}
const lateral=cierre.perspectivas.find(p=>p.vista==='piedra')
assert.ok(Math.abs(eje(frente,8.965)-.31)<.04)
assert.ok(Math.abs(eje(lateral,8.965)-.82)<.04)
assert.ok(Math.abs(eje(frente,11.209)-.655)<.05)
// Verifica el encuadre de Casa Grande sobre el remate de la planta 846.
// Las unidades de la foto de referencia son píxeles en 1000 × 563.
const {x,z}=remate.edificio
const {cos,sin}=Math
const u=x+1715.417,v=z+1119.105,y=100.877-cota(x,z)-remate.alturaJuego
const a=-.99429633,t=.265,f=u*cos(a)+v*sin(a)
const k=649.73958/(f*cos(t)+y*sin(t))
const U=500+(v*cos(a)-u*sin(a))*k,V=281.5+(y*cos(t)-f*sin(t))*k
assert.ok(Math.hypot(U-247,V-177)<1)
const [ox,oy,oz]=remate.perspectivas.find(v=>v.vista==='dron').ojo
assert.ok(Math.abs(ox-x+.216*u)<.001&&Math.abs(oz-z+.216*v)<.001)
assert.ok(Math.abs(oy-8.09-.216*(100.877-cota(x,z)-8.09))<.001)
for(const detalle of [false,true]){
 const g=new T.Group()
 let total=0,vistas=0
 for(const q of [...frentes,...rio85Acceso,...rioFila58,...rioManzanas86,...rioTejas59B,...rioCubiertas59B,...rioPatios85]){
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
   if(q===cierre&&v.vista==='llegada')assert.ok(Math.abs(hit.distance-3.7)<.35)
   if(v.vista==='piedra')assert.ok(Math.abs(hit.distance-4.3)<.35)
   if(v.vista==='dron')assert.ok(Math.abs(hit.distance-38.6)<1.4)
   vistas++
  }
 }
 assert.equal(vistas,20)
 console.log(detalle?'Cerca':'Media',total,'instancias',vistas,'vistas de las carreras 59 y 59B')
}
