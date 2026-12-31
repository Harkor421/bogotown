// Posición de la teja en tres vuelos y encuadres de las carreras 57 y 58.
import assert from 'node:assert/strict'
import * as T from '../../../dist/three.module.min.js'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
import {rioEsquina58} from '../../../dist/barranquilla/rioEsquina58.js'
import {rioCasas} from '../../../dist/barranquilla/rioCasas.js'
import {rioCubiertas86} from '../../../dist/barranquilla/rioCubiertas86.js'
import {rioNati} from '../../../dist/barranquilla/rioNati.js'
import {rioPatios57} from '../../../dist/barranquilla/rioPatios57.js'
import {rioEscalon57} from '../../../dist/barranquilla/rioEscalon57.js'
import {rioCasas57} from '../../../dist/barranquilla/rioCasas57.js'
import {rioArte57} from '../../../dist/barranquilla/rioArte57.js'
const url=new URL('../../../dist/barranquilla/datos/terreno.bin',import.meta.url)
instalarTerreno(JSON.parse(gunzipSync(readFileSync(url))))
globalThis.document={createElement:()=>({getContext:()=>new Proxy({},{get:(o,k)=>o[k]??(()=>({addColorStop(){},data:[]}))})})}
const frentes=[rioEsquina58.find(q=>q.id==='riomar-58-197'),...rioCubiertas86]
assert.equal(frentes.length,13)
assert.equal(new Set(frentes.map(q=>q.id)).size,13)
const [alero,teja,paneles]=frentes
const ala=frentes.find(q=>q.id==='riomar-57-ala-178')
assert.ok(Math.hypot(ala.ocultar[0][0]+1802.919,ala.ocultar[0][1]+1253.39)<.01)
assert.equal(ala.edificio.x,-1800.8)
assert.equal(ala.edificio.z,-1251.2)
assert.equal(ala.pisosJuego,1)
assert.equal(frentes.filter(q=>q.pisosJuego===0).length,7)
assert.equal(frentes.filter(q=>q.pisosJuego===2).length,4)
// Esquina del último quiebro del techo de la carrera 58. Las referencias
// se toman del borde visible en 1000 × 563 y se expresan en píxeles.
const {sin,cos,hypot}=Math
const esquina=[-1765.7,-1242.6]
const E=.7938*(esquina[0]+1760.3)+.6083*(esquina[1]+1181.4)
const N=.7938*(esquina[1]+1181.4)-.6083*(esquina[0]+1760.3)
const controles=[
 [49.6601,12.3154,18.5047,-2.0821,.1411,146,284],
 [53.7556,16.9843,22.9083,-2.1339,.2249,198,241],
 [61.4742,12.21,20.7199,-2.3183,.2253,278,221]
]
for(const [a,b,h,r,k,u,v] of controles){
 const dx=E-a,dz=N-b,dy=h-6
 const d=dx*cos(r)+dz*sin(r),f=670/(d*cos(k)+dy*sin(k))
 const U=500+f*(dz*cos(r)-dx*sin(r)),V=281.5+f*(dy*cos(k)-d*sin(k))
 assert.ok(hypot(U-u,V-v)<12,[U,V].join(' '))
}
for(const detalle of [false,true]){
 const g=new T.Group()
 let total=0,vistas=0
 for(const q of [...frentes,...rioEsquina58.filter(q=>q!==alero),
  rioCasas[0],...rioNati,...rioEscalon57,...rioCasas57,...rioArte57,...rioPatios57]){
  const [x,z]=q.ocultar[0]??[q.edificio.x,q.edificio.z]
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
   if(v.vista==='vuelo'){
    const referencia=q===teja?43.6:q===paneles?35:q===alero?33.6:NaN
    assert.ok(Math.abs(hit.distance-referencia)<.5,q.id)
   }
   vistas++
  }
 }
 assert.equal(vistas,29)
 console.log(detalle?'Cerca':'Media',total,'instancias',vistas,'vistas de las carreras 57 y 58')
}
