// Verifica qué identificadores del binario quedan activos tras aplicar las sustituciones especiales.
import {join,resolve} from 'node:path'
import {pathToFileURL} from 'node:url'
import {readFileSync,readdirSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import assert from 'node:assert/strict'

const dir=resolve(process.argv[2])
const bin=readFileSync(resolve(process.argv[3]))
const {cargar,lotes}=await import(pathToFileURL(join(dir,'../geografia.js')))
const {osm,catastro}=JSON.parse(gunzipSync(bin))
const claves=new Map([...osm.map(r=>['osm'+r[0],r]),...catastro.map(r=>['catastro'+r[0],r])])
assert.equal(claves.size,osm.length+catastro.length)
globalThis.BAQ_DATOS=Object.fromEntries(readdirSync(dir).filter(f=>f.endsWith('.bin')).map(f=>
 [f.slice(0,-4),readFileSync(join(dir,f)).toString('base64')]))
globalThis.BAQ_DATOS.materiales=bin.toString('base64')
const red=await cargar(()=>{})
delete globalThis.BAQ_DATOS
let activas=0,cubierta=0,muro=0,revestimiento=0
for (const m of red.manzanas.values()) for (const b of lotes(m)) {
  if(!b.materiales)continue
  const clave=b.osm?'osm'+b.osm:'catastro'+b.catastro
  assert.deepEqual(b.materiales,claves.get(clave))
  claves.delete(clave)
  activas++
  if(b.materiales[1])cubierta++
  if(b.materiales[2])muro++
  if(b.materiales[4])revestimiento++
}
console.log({activas,cubierta,muro,revestimiento,fuera:[...claves.keys()]})
