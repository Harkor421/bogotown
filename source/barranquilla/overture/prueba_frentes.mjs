import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {resolve} from 'node:path'
import {pathToFileURL} from 'node:url'
import {gunzipSync} from 'node:zlib'
const ruta=resolve(process.argv[2])
const {cargar,lotes}=await import(pathToFileURL(resolve(ruta,'geografia.js')))
const {frentesOverture}=await import(pathToFileURL(resolve(process.argv[3]||ruta+'/frentesOverture.js')))
globalThis.fetch=async archivo=>{
 if(!/^\.\/datos\/[\w-]+\.bin$/.test(archivo)) throw Error('Archivo fuera de los datos compilados')
 return new Response(await readFile(resolve(ruta,archivo)))
}
const red=await cargar(()=>{})
const original=JSON.parse(gunzipSync(await readFile(resolve(ruta,'datos/base.bin'))))
const lista=JSON.parse(await readFile(new URL('auditoria_frentes.json',import.meta.url),'utf8'))
const elegidos=new Map(frentesOverture.map(r=>[r[0],r]))
const vistos=new Set
assert.equal(lista.seleccion.length,elegidos.size)
assert.equal(frentesOverture.length,elegidos.size)
assert.equal(new Set(frentesOverture.map(r=>r[1])).size,elegidos.size)
for(const m of red.manzanas.values()){
 for(const b of lotes(m)){
  if(!elegidos.has(b.osm))continue
  const [osm,id,giro,frente]=elegidos.get(b.osm)
  const puntos=red.comercios.filter(p=>p[3]===id)
  assert.equal(puntos.length,1)
  const local=puntos[0],q=lista.seleccion.find(r=>r.oid===osm)
  assert(q&&!vistos.has(osm)&&!original.fichas?.[osm]?.nombre)
  assert.equal(q.gers,id)
  assert.equal(q.nombre,local[0])
  assert.equal(q.direccion,local[5])
  assert.equal(q.x,local[1])
  assert.equal(q.z,local[2])
  assert.equal(q.frente,frente)
  assert.equal(b.frente,frente)
  assert.equal(b.ficha?.nombre,local[0]);assert.equal(b.ficha?.giro,giro)
  const p=b.huella,i=2*frente,j=(i+2)%p.length
  assert(i>=0&&i<p.length)
  const x=(p[i]+p[j])/2,z=(p[i+1]+p[j+1])/2
  const dx=p[j]-p[i],dz=p[j+1]-p[i+1],l=Math.hypot(dx,dz)
  const ax=q.centro_via[0]-x,az=q.centro_via[1]-z
  assert(Math.hypot(x-q.centro_frente[0],z-q.centro_frente[1])<.02)
  assert(l>12&&Math.abs(l-q.ancho)<.06)
  assert((az*dx-ax*dz)/(Math.hypot(ax,az)*l)>.99)
  assert(Math.hypot(local[1]*.1-q.x*.1,local[2]*.1-q.z*.1)<.001)
  console.log(osm,q.nombre,'frente',frente,'longitud',l.toFixed(2),'tipo',b.tipo)
  vistos.add(osm)
 }
}
assert.equal(vistos.size,elegidos.size)
