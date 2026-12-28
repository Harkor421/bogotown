import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {cargar,archivo,lotes} from '../../../dist/barranquilla/geografia.js'
import {cota,instalarTerreno} from '../../../dist/barranquilla/terreno.js'
import {ocupaEdificio} from '../../../dist/barranquilla/retranqueos.js'
globalThis.fetch=async path=>new Response(readFileSync(new URL('../../../dist/barranquilla/'+path,import.meta.url)))
instalarTerreno(await archivo('terreno'));const red=await cargar(()=>{})
const b=lotes(red.manzanas.get(-16000)).find(q=>q.osm===1463463004),cy=cota(b.x,b.z)+b.y
const punto=(u,d)=>[-3880.3+u*.99765337-d*.06846718,84.2+u*.06846718+d*.99765337]
console.log({id:b.osm,cy,y:b.y,h:b.h,losas:b.porteria.cubiertas.map(y=>y+cy),dintel:b.porteria.dintel+cy})
for(const [u,r] of [[13.91,1.2],[20.44,.78]]){
 let M=Infinity
 for(let d=-14;d<8;d+=.1){
  const [x,z]=punto(u,d),h=cota(x,z)-cy
  assert(!ocupaEdificio(b,x,z,r,h))
  M=Math.min(M,b.porteria.dintel-h)
 }
 console.log('Radio',r,'paso',u,'altura libre',M)
}
for(const u of [3,7,17.3,18.4,22.4,30,33]){
 const [x,z]=punto(u,-3)
 assert(ocupaEdificio(b,x,z,.51,cota(x,z)-cy))
}

import {crearFachadas} from '../../../dist/barranquilla/fachadas.js'
import * as T from '../../../dist/three.module.min.js'
import {obstaculoFirenze} from '../../../dist/barranquilla/patioFirenze.js'
import {visita} from '../../../dist/barranquilla/visita.js'
const ctx=new Proxy({measureText:s=>({width:String(s).length*7})},{get:(o,k)=>o[k]??(()=>ctx)})
globalThis.document={createElement:()=>({getContext:()=>ctx})}
const fachadas=crearFachadas(T)
const manzanas=[-15001,-15000,-16001,-16000].map(k=>red.manzanas.get(k))
const conjunto=manzanas.flatMap(m=>lotes(m).filter(b=>b.firenze||b.porteria))
const skyline=manzanas.flatMap(m=>lotes(m,false,true))
assert.equal(conjunto.length,9)
let maximo=-Infinity
for(const q of conjunto){
 const t=skyline.find(s=>s.osm===q.osm)
 assert.equal(t.h,q.h)
 assert.equal(t.y,q.y)
 assert(Number.isFinite(q.y))
 if(q.porteria)continue
 assert.equal(q.pisos,q.firenze<4?10:6)
 const p=q.huella,base=cota(q.x,q.z)+q.y
 for(let j=0;j<p.length;j+=2){
  const k=(j+2)%p.length
  for(let a=0;a<=1;a+=.02){
   const alto=cota(p[j]+a*(p[k]-p[j]),p[j+1]+a*(p[k+1]-p[j+1]))-base
   maximo=Math.max(maximo,alto)
   assert(alto<=.3501)
  }
 }
}
for(const detalle of [false,true]){
 const modelo=fachadas.crear(conjunto,detalle)
 modelo.traverse(m=>{
  if(!m.isMesh)return
  assert(m.geometry.attributes.position.array.every(Number.isFinite))
  for(const a of Object.values(m.geometry.attributes))assert(a.array.every(Number.isFinite))
 })
}
assert(red.agua(-3839.5,-8.38))
assert(!red.agua(-3848.78,51.64))
assert(obstaculoFirenze(-3849.1,60.5,.12,0))
assert(!obstaculoFirenze(-3849.1,60.5,.12,6))
for(const q of [red.residencias.get('residencia-968843054'),visita(red,'osm_-15001_1463463000'),visita(red,'osm_-15000_1463463002')]){
 assert(!red.agua(q.x,q.z)&&!obstaculoFirenze(q.x,q.z,.4,0))
 for(const b of conjunto)assert(!ocupaEdificio(b,q.x,q.z,.4,0))
}
console.log({volumenes:conjunto.length,maximo})
