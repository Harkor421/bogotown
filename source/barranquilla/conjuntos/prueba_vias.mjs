// Carga las vías reales, sin abrir sockets y sin crear un contexto WebGL.
import assert from 'node:assert/strict'
import {readdirSync,readFileSync} from 'node:fs'
import {cargar,lugares,ruta} from '../../../dist/barranquilla/geografia.js'
import {paraAuto,paraPeaton} from '../../../dist/barranquilla/restricciones.js'
import {puntoCalle,transitable} from '../../../dist/barranquilla/callejero.js'
import {llegadaDireccion} from '../../../dist/barranquilla/direcciones.js'

const dir=new URL('../../../dist/barranquilla/datos/',import.meta.url)
globalThis.BAQ_DATOS=Object.fromEntries(readdirSync(dir).filter(f=>f.endsWith('.bin')).map(f=>
 [f.slice(0,-4),readFileSync(new URL(f,dir)).toString('base64')]))
const red=await cargar(()=>{})
delete globalThis.BAQ_DATOS
assert.equal(red.residencias.size,365)
const Senza=[...red.residencias.values()].find(q=>q.n==='Senza')
assert.ok(Senza&&Senza.tramo.s.nombre==='Calle 98')
assert.ok(!puntoCalle(red,'116245_761'))
assert.equal(red.segmentos.length,123191)
assert.equal(red.segmentos.filter(paraAuto).length,80082)
assert.equal(red.segmentos.filter(paraPeaton).length,106880)
let parques=0,recintos=new Set(),internos=0,restringidos=0
for(const s of red.segmentos){
 if(s.recinto)recintos.add(s.recinto)
 if(s.interno)internos++
 if(s.privado)restringidos++
 if(s.privado||s.interno||s.peatonal||s.soloBus){
  assert.ok(!paraAuto(s)&&!transitable(s))
  assert.equal(puntoCalle(red,s.id+'_0'),undefined)
 }
 if(s.parque&&s.peatonal){
  assert.ok(paraPeaton(s))
  parques++
 }
}
assert.ok(parques>3000&&recintos.size>220)
const origen=red.inicio('ventana')
const destinos=lugares.map(([id])=>red.inicio(id)).concat([...red.residencias.values()])
// El coste lineal permite cubrir todos los recintos en vez de probar solo cinco fachadas.
for(const [pie,regreso] of [[false,false],[false,true],[true,false]]){
 const ancla=q=>{
  const c=red.cerca(q.x,q.z,pie?0:2,220)||red.cerca(q.x,q.z,pie?0:1,420)
  assert.ok(c&&(pie?paraPeaton(c.s):paraAuto(c.s)),q.n||q.nombre)
  return c.l<c.s.l*.5?c.s.a:c.s.b
 }
 const visitados=new Set([ancla(origen)])
 for(const n of visitados)for(const s of n.salidas){
  const valido=pie?paraPeaton(s):paraAuto(s)&&(!(s.flags&1)||n===(regreso?s.b:s.a))
  if(valido)visitados.add(n===s.a?s.b:s.a)
 }
 for(const q of destinos){
  if(q.tramo)assert.ok(paraAuto(q.tramo.s),q.n)
  assert.ok(visitados.has(ancla(q)),q.n||q.nombre)
 }
}
// Verifica el trazado final, incluido el sentido de marcha de cada arista.
for(const id of ['barcelona','tarragona','brisas-del-mar','horizontes','montreal','Senza']){
 const lugar=id==='Senza'?Senza:red.residencias.get(id)
 for(const pie of [true,false]){
  const trazo=ruta(red,origen,lugar,pie)
  assert.ok(trazo.length>1,id)
  for(let i=1;i<trazo.length;i++){
   const a=trazo[i-1],b=trazo[i]
   assert.ok(a.salidas.some(s=>(pie?paraPeaton(s):paraAuto(s))&&
    (s.a===a&&s.b===b||(pie||!(s.flags&1))&&s.a===b&&s.b===a)),id)
  }
 }
}
// Un destino de dirección sobre una calle privada comparte nombre con otra abierta.
const simulada={clase:2,nombre:'Calle 54',a:{x:0,z:0},dx:1,dz:0,l:20}
const cerrada={...simulada,privado:true},abierta={...simulada,a:{x:0,z:7}}
const punto=llegadaDireccion({calles:new Map([[0,[cerrada,abierta]]])},{x:10,z:1,clave:'CL 54 2-1'})
assert.equal(punto.tramo.s,abierta)
console.log({destinos:destinos.length,peatonalesDeParques:parques,recintosConTramos:recintos.size,internos,restringidos})
