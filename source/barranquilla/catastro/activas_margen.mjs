// Solo muta una copia en memoria del mapa. Antes o después de instalar la capa.
import {readFileSync, writeFileSync, readdirSync} from 'node:fs'
import {join, resolve} from 'node:path'
import {pathToFileURL} from 'node:url'
import {gzipSync, gunzipSync} from 'node:zlib'
import assert from 'node:assert/strict'

const ruta=resolve(process.argv[2])
const modulo=nombre=>import(pathToFileURL(join(ruta,'../'+nombre+'.js')))
const {cargar,lotes}=await modulo('geografia')
const {porLugar}=await modulo('sucursales')
const {frentesOverture}=await modulo('frentesOverture')
const propias=new Set([...porLugar.values()].map(q=>q.osm).filter(Boolean))
for(const [osm] of frentesOverture)propias.add(osm)
globalThis.BAQ_DATOS=Object.fromEntries(readdirSync(ruta)
 .filter(f=>f.endsWith('.bin')&&!f.startsWith('miniaturas')).map(f=>
 [f.slice(0,-4),readFileSync(join(ruta,f)).toString('base64')]))
globalThis.BAQ_DATOS.pisos_margen=gzipSync('{}').toString('base64')
const red=await cargar(()=>{})
for(const m of red.manzanas.values())m.cuerpos=m.pisosAltos=null
delete globalThis.BAQ_DATOS
const activas=new Set()
for(const m of red.manzanas.values())for(const b of lotes(m)){
 if(!b.osm||b.catastro||b.retranqueos||b.especial||b.parcela||b.perfil||b.pisosRevisados||
    b.ficha?.nombre||b.censo||b.oficina||propias.has(b.osm))continue
 assert(!activas.has(b.osm))
 activas.add(b.osm)
}
writeFileSync(process.argv[3],JSON.stringify([...activas].sort((a,b)=>a-b)))
if(process.argv[4]){
 const pisos=JSON.parse(gunzipSync(readFileSync(process.argv[4])))
 let unidades
 const vistos=new Set()
 for(const m of red.manzanas.values()){
  for(const b of lotes(m))if(pisos[b.osm]){
   assert(activas.has(b.osm)&&!b.pisos&&!b.ficha?.altura&&!vistos.has(b.osm))
   assert(Number.isInteger(pisos[b.osm])&&pisos[b.osm]>=1&&pisos[b.osm]<=2)
   vistos.add(b.osm)
  }
  // Antes de instalar la nueva clave, usar otra capa disjunta como transporte.
  if('pisosMargen' in m)m.pisosMargen=pisos
  else if(m.unidades)m.unidades=unidades??={...m.unidades,...pisos}
  for(const b of lotes(m))if(pisos[b.osm]){
   assert.equal(b.pisos,pisos[b.osm])
   assert.equal(b.h,3.12*b.pisos)
  }
 }
 assert.equal(vistos.size,Object.keys(pisos).length)
 console.log('Vías activas sin fuente previa',vistos.size)
}
