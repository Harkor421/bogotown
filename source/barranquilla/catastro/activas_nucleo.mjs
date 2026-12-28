// Revisar la selección contra modelos y fachadas activos. Solo modifica la copia en memoria.
import {readFileSync, writeFileSync, readdirSync} from 'node:fs'
import {join, resolve} from 'node:path'
import {pathToFileURL} from 'node:url'
import {gzipSync, gunzipSync} from 'node:zlib'
import assert from 'node:assert/strict'

const ruta = resolve(process.argv[2])
const modulo = nombre => import(pathToFileURL(join(ruta, '../' + nombre + '.js')))
const {cargar, lotes} = await modulo('geografia')
const {porLugar} = await modulo('sucursales')
const {frentesOverture} = await modulo('frentesOverture')
const propias = new Set([...porLugar.values()].map(q => q.osm).filter(Boolean))
for (const [osm] of frentesOverture) propias.add(osm)
globalThis.BAQ_DATOS = Object.fromEntries(readdirSync(ruta).filter(f => f.endsWith('.bin')).map(f =>
  [f.slice(0, -4), readFileSync(join(ruta,f)).toString('base64')]))
globalThis.BAQ_DATOS.pisos_extra = gzipSync('{}').toString('base64')
const red = await cargar(() => {})
delete globalThis.BAQ_DATOS
const activas = new Set()
for (const m of red.manzanas.values()) {
  for (const b of lotes(m)) {
    if (!b.osm || b.catastro || b.retranqueos || b.especial || b.parcela ||
      b.ficha?.nombre || propias.has(b.osm)) continue
    assert(!activas.has(b.osm))
    activas.add(b.osm)
  }
}
writeFileSync(process.argv[3], JSON.stringify([...activas].sort((a,b) => a-b)))
console.log('Huellas genéricas activas', activas.size)
if (process.argv[4]) {
  const pisos = JSON.parse(gunzipSync(readFileSync(process.argv[4])))
  let verificadas = 0
  let unidades
  for (const m of red.manzanas.values()) {
    if (!unidades) unidades = {...m.unidades}
    for (const b of lotes(m)) if (pisos[b.osm]) {
      assert(activas.has(b.osm))
      assert(!b.pisos)
      unidades[b.osm] = pisos[b.osm]
    }
    m.unidades = unidades
    for (const b of lotes(m)) if (pisos[b.osm]) {
      assert.equal(b.pisos, pisos[b.osm])
      assert.equal(b.h, b.pisos * 3.12)
      verificadas++
    }
  }
  assert.equal(verificadas, Object.keys(pisos).length)
  console.log('Pisos extra verificados en memoria', verificadas)
}
