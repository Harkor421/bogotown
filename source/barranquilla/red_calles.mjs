// Escribe un segmento por línea, con la misma numeración que recibe el motor.
import {readdirSync,readFileSync} from 'node:fs'
import {once} from 'node:events'
import {cargar} from '../../dist/barranquilla/geografia.js'
import {transitable,estacion,avanzar,puntoCalle} from '../../dist/barranquilla/callejero.js'
import assert from 'node:assert/strict'
const dir=new URL('../../dist/barranquilla/datos/',import.meta.url)
globalThis.BAQ_DATOS=Object.fromEntries(readdirSync(dir).filter(f=>f.endsWith('.bin')).map(f=>
 [f.slice(0,-4),readFileSync(new URL(f,dir)).toString('base64')]))
const red=await cargar(()=>{})
delete globalThis.BAQ_DATOS
assert.equal(puntoCalle(red,'-2_12'),undefined)
assert.equal(puntoCalle(red,'123456789_1'),undefined)
const dm=v=>Math.round(v*10)
for(const s of red.segmentos)if(transitable(s)){
 const q=estacion(s,s.l/2)
 const r=puntoCalle(red,s.id+'_'+dm(q.l))
 assert.ok(Math.hypot(q.x-r.x,q.z-r.z)<.051)
 for(const d of [12,-12]){
  const v=avanzar(q,d)
  assert.ok(transitable(v.s)&&Number.isFinite(v.a)&&Math.hypot(q.x-v.x,q.z-v.z)<12.001)
 }
 const linea=JSON.stringify([s.id,s.nombre||'',s.clase,dm(s.a.x),dm(s.a.z),dm(s.b.x),dm(s.b.z)])+'\n'
 if(!process.stdout.write(linea))await once(process.stdout,'drain')
}
