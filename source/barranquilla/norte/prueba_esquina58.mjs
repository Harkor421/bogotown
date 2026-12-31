// MLS 2068. Cámara del patio, testero visible y accesos de la manzana.
import assert from 'node:assert/strict'
import * as T from '../../../dist/three.module.min.js'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
import {rioEsquina58} from '../../../dist/barranquilla/rioEsquina58.js'
import {rioCasas} from '../../../dist/barranquilla/rioCasas.js'
import {rio85Acceso} from '../../../dist/barranquilla/rio85Acceso.js'
import {rioFila58} from '../../../dist/barranquilla/rioFila58.js'
import {rioPatios85} from '../../../dist/barranquilla/rioPatios85.js'
import {rioCubiertas59B} from '../../../dist/barranquilla/rioCubiertas59B.js'
import {rioManzanas86} from '../../../dist/barranquilla/rioManzanas86.js'
import {rioTejas59B} from '../../../dist/barranquilla/rioTejas59B.js'
const url=new URL('../../../dist/barranquilla/datos/terreno.bin',import.meta.url)
instalarTerreno(JSON.parse(gunzipSync(readFileSync(url))))
globalThis.document={createElement:()=>({getContext:()=>new Proxy({},{get:(o,k)=>o[k]??(()=>({addColorStop(){},data:[]}))})})}
const frentes=[rioCasas.find(q=>q.id==='riomar-aletas'),...rioEsquina58]
assert.equal(frentes.length,12)
assert.equal(new Set(frentes.map(q=>q.ocultar[0].join())).size,12)
const [casa,vecina]=frentes
assert.equal(casa.solidos.length,3)
assert.ok(casa.solidos.every((p,i)=>p.length===8&&casa.altosSolidos[i]>2.5))
assert.equal(casa.pisosJuego,2)
assert.equal(casa.alturaJuego,6.6)
assert.equal(frentes.filter(q=>q.pisosJuego===2).length,7)
assert.equal(frentes.filter(q=>q.pisosJuego===0).length,5)
const piscina=casa.perspectivas.find(v=>v.vista==='piscina')
const lateral=vecina.perspectivas.find(v=>v.vista==='costado')
assert.ok(lateral.ojo.every((v,i)=>Math.abs(v-piscina.ojo[i])<.001))
// Coordenadas normalizadas de la miniatura 4:3. El lateral claro asoma
// sobre la tapia, a la izquierda de la esquina del ventanal del salón.
function rayo(v,u,y){
 const [x,h,z]=v.ojo
 const origen=new T.Vector3(x,h+cota(...v.origen),z)
 const eje=new T.Vector3(Math.sin(v.rumbo),-Math.tan(v.inclinacion),-Math.cos(v.rumbo)).normalize()
 const derecha=new T.Vector3(-eje.z,0,eje.x).normalize()
 const arriba=new T.Vector3().crossVectors(derecha,eje)
 const k=2*Math.tan(v.campo*Math.PI/360)
 eje.addScaledVector(derecha,(u-.5)*k*4/3).addScaledVector(arriba,(.5-y)*k)
 return new T.Raycaster(origen,eje.normalize(),.015,69)
}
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
 for(const [u,v,id,min,max] of [
  [.26,.359,vecina.id,19.35,21.94],[.32,.379,vecina.id,14.9,17.1],[.26,.57,casa.id,9,12.2],
  [.51,.485,casa.id,7,11],[.42,.772,casa.id,2.9,7]
 ]){
  const p=rayo(piscina,u,v).intersectObject(g,true)[0]
  assert.equal(p?.object.parent.name,id)
  assert.ok(p.distance>min&&p.distance<max,[id,u,v,p.distance].join(' '))
 }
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
   if(v.vista==='piscina')assert.ok(Math.abs(hit.distance-9.51)<.24)
   if(v.vista==='costado')assert.ok(Math.abs(hit.distance-15.6)<.5)
   vistas++
  }
 }
 assert.equal(vistas,26)
 console.log(detalle?'Cerca':'Media',total,'instancias',vistas,'vistas de las carreras 58 y 59')
}
