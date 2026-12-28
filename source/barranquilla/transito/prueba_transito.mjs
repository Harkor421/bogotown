// Prueba de implantación en todas las celdas. Solo se emula el dibujo del atlas.
import assert from 'node:assert/strict'
import {readFileSync,readdirSync,writeFileSync} from 'node:fs'
import {cargar,lotes,clave,archivo} from '../../../dist/barranquilla/geografia.js'
import {limites,mobiliario} from '../../../dist/barranquilla/mobiliario.js'
import {paradas,paradasOSM} from '../../../dist/barranquilla/puntosParadero.js'
import {paraderos,rotulosParada} from '../../../dist/barranquilla/paraderos.js'
import {semaforos,prepararTransito} from '../../../dist/barranquilla/transito.js'
import {cruces,adicionales,ajustes} from '../../../dist/barranquilla/transitoDatos.js'
import {instalarTerreno} from '../../../dist/barranquilla/terreno.js'
import {paraAuto} from '../../../dist/barranquilla/restricciones.js'

const dir=new URL('../../../dist/barranquilla/datos/',import.meta.url)
globalThis.BAQ_DATOS=Object.fromEntries(readdirSync(dir).filter(f=>f.endsWith('.bin')).map(f=>
 [f.slice(0,-4),readFileSync(new URL(f,dir)).toString('base64')]))
instalarTerreno(await archivo('terreno'))
const red=await cargar(()=>{})
delete globalThis.BAQ_DATOS
const {hypot,round}=Math
const {transito}=red
assert.equal(prepararTransito(red),transito)
assert.equal(paradas.length,paradasOSM.length+adicionales.length)
assert.equal(new Set(paradas.map(a=>a[0])).size,paradas.length)
const fuente=JSON.parse(readFileSync(new URL('./transitoMunicipal.json',import.meta.url)))
for(const [i,x,z] of ajustes){
 const [,X,Z]=paradasOSM[i]
 assert.ok(hypot(x-X,z-Z)<52)
}
for(const [id,x,z] of adicionales){
 const [,,X,Z,troncal]=fuente.paradas[-id-1]
 assert.ok(!troncal&&hypot(x-X,z-Z)<102)
}
assert.ok(new Set(cruces.map(([x,z])=>x*1e6+z)).size===cruces.length)
for(const [x,z,t,...a] of cruces){
 const n=red.nodos.get(x*1e6+z)
 assert.ok(n&&a.length)
 const sem=red.uniones.get(clave(n.x,n.z))?.some(([tipo,X,Z])=>tipo==='luz'&&X===n.x&&Z===n.z)
 assert.equal(!!sem,t!==2)
 for(const id of a){
  const s=red.segmentos[Math.abs(id)-1]
  assert.ok(paraAuto(s)&&(id>0?s.b===n:s.a===n&&!(s.flags&1)))
 }
}
const plazas=[],postes=[],bandas=new Set()
function finitos(...v){assert.ok(v.flat().every(Number.isFinite))}
const m={barra:finitos,caja:finitos,cuadro:finitos}
const led={barra(...a){
 finitos(...a)
 const tono=a[8]
 assert.ok([0xff0000,0xff00ff,0xffcf00,0xffcfff,0x00ff00,0x00ffff,0x800000].includes(tono))
 bandas.add(tono)
}}
const texturas={cuadro(...a){
 finitos(...a)
 const [u,v,U,V]=a.slice(-4)
 assert.ok(u>=0&&v>=0&&U<=1&&V<=1&&U>u&&V>v)
}}
const K=new Set([...transito.celdas.keys(),...paradas.map(([,x,z])=>clave(x*.1,z*.1))])
for(const k of K){
 const i=round(k/1000),j=k-i*1000,usados=[]
 const libre=limites(red,i,j,lotes(red.manzanas.get(k)),red.calles.get(k)||[])
 const reservar=(x,z,r,v)=>{
  if(!libre(x,z,v)||usados.some(([a,b,d])=>hypot(x-a,z-b)<r+d))return false
  usados.push([x,z,r]);return true
 }
 semaforos(k,red,libre,reservar,m,led,()=>{},(p,x,z)=>{
  assert.ok(libre(x,z,.37))
  assert.ok(postes.every(v=>hypot(v.x-x,v.z-z)>1.05))
  assert.ok(hypot(x-p.x,z-p.z)<21)
  postes.push({p,x,z})
 })
 paraderos(k,red,libre,reservar,m,texturas,()=>{},(id,q)=>{
  assert.ok(libre(q.x,q.z,.26))
  assert.ok(plazas.every(v=>hypot(v.x-q.x,v.z-q.z)>1.17))
  const [,X,Z,f]=paradas.find(a=>a[0]===id)
  assert.ok(hypot(q.x-X*.1,q.z-Z*.1)<1.751&&!(q.f&~f))
  plazas.push({...q,id})
 })
}
const cruce=(x,z,r)=>postes.filter(t=>hypot(t.p.x-x,t.p.z-z)<r)
const interseccion=cruce(-3002,-1606,18)
assert.ok(interseccion.filter(t=>t.p.s.nombre==='Calle 99').length>=2)
assert.ok(interseccion.filter(t=>t.p.s.nombre==='Carrera 53').length>=2)
assert.ok(cruce(-2944,-1707,25).length>=3)
assert.ok(plazas.some(q=>q.id===4493527550&&q.f===7))
assert.ok(plazas.length>=630&&postes.length>1100)
assert.equal(bandas.size,7)

const textos=[]
function lienzo(){
 const c={},grad={addColorStop(){}}
 const ctx=new Proxy({canvas:c,createLinearGradient:()=>grad,createRadialGradient:()=>grad,
  fillText:t=>textos.push(t),measureText:t=>({width:String(t).length*12})},
  {get:(o,k)=>o[k]??(()=>{})})
 c.getContext=()=>ctx
 return c
}
globalThis.document={createElement:lienzo}
const atlas=rotulosParada(lienzo().getContext('2d'))
assert.ok(textos.length>=paradas.length&&atlas.canvas.width===2048&&atlas.canvas.height===2048)
// Corrida de las mallas reales en Buenavista o toda la ciudad, y reloj del shader.
const muebles=mobiliario(red)
let luces=0,buses=0
const seleccion=process.argv.includes('--todo')?K:new Set([clave(-2994,-1420.5),clave(-2954,-1657)])
for(const k of seleccion){
 const i=round(k/1000),j=k-i*1000
 const grupo=muebles.crear(i,j,lotes(red.manzanas.get(k)))
 grupo.traverse(o=>{
  if(!o.isMesh)return
  if(o.name==='Semáforos'){
   const shader={uniforms:{},fragmentShader:'#include <color_fragment>'}
   o.material.onBeforeCompile(shader)
   assert.ok(shader.fragmentShader.includes('fract(ciclo)'))
   muebles.actualizar(39,0)
   assert.equal(shader.uniforms.ciclo.value,13)
   luces++
  }
  if(o.name.startsWith('Paraderos'))buses++
  for(const a of Object.values(o.geometry.attributes))assert.ok(a.array.every(Number.isFinite))
 })
}
assert.ok(luces&&buses)
console.log({celdas:K.size,mallasDeLuces:luces,mallasDeParaderos:buses,nodos:cruces.length,postes:postes.length,
 preventivos:postes.filter(p=>p.p.tipo===2).length,peatonales:postes.filter(p=>p.p.tipo===1).length,
 paradas:plazas.length,transmetro:plazas.filter(q=>q.id<0).length,
 marquesinas:plazas.filter(p=>p.f&1).length,bancas:plazas.filter(p=>p.f&2).length,
 papeleras:plazas.filter(p=>p.f&4).length,interseccion:interseccion.length})

// El mapa solo ofrece paradas y semáforos que de verdad se dibujan.
// Seleccionar una vista por nodo, aun cuando la intersección tenga varias cabezas.
const vistos=new Set(),accesos=[],andenes=[]
for(const {p,x,z} of postes){
 const nodo=round(p.x*10)*1e6+round(p.z*10)
 if(vistos.has(nodo))continue
 vistos.add(nodo)
 accesos.push([p.id,round(x*10),round(z*10),p.tipo])
}
for(const q of plazas){
 const i=paradas.findIndex(a=>a[0]===q.id)
 andenes.push([i,round(q.x*10),round(q.z*10),round(1000*Math.atan2(q.dx,-q.dz)),q.f])
}
const contenido='// Puntos realmente dibujados. Generar con prueba_transito.mjs --exportar\n'+
 'export const senales='+JSON.stringify(accesos)+'\nexport const paraderos='+JSON.stringify(andenes)+'\n'
const archivoMapa=new URL('../puntosMovilidad.js',dir)
if(process.argv.includes('--exportar'))writeFileSync(archivoMapa,contenido)
else assert.equal(readFileSync(archivoMapa,'utf8'),contenido,'Regenerar puntos del mapa')
console.log('Vistas de cruces y paraderos',accesos.length,andenes.length)
