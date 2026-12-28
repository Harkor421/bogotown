// Serializa los anillos que realmente dibuja el juego, incluidos los obstáculos municipales.
import {readFileSync,readdirSync} from 'node:fs'
import {gzipSync} from 'node:zlib'
import {once} from 'node:events'
import {cargar,lotes} from '../../../dist/barranquilla/geografia.js'
import {porOsm} from '../../../dist/barranquilla/sucursales.js'
const dir=new URL('../../../dist/barranquilla/datos/',import.meta.url)
globalThis.BAQ_DATOS=Object.fromEntries(readdirSync(dir).filter(f=>f.endsWith('.bin')).map(f=>
 [f.slice(0,-4),readFileSync(new URL(f,dir)).toString('base64')]))
for(const key of ['numeros','censo'])globalThis.BAQ_DATOS[key]=gzipSync('[]').toString('base64')
const red=await cargar(()=>{})
delete globalThis.BAQ_DATOS
for(const [clave,m] of red.manzanas)for(const b of lotes(m)){
 const id=b.osm||0
 const libre=id&&!porOsm.has(id)&&!b.ficha?.nombre&&!b.especial&&!b.oficina&&!b.parcela&&!red.accesos.has(id)
 const fila=[id,clave,b.frente??0,libre?1:0,Math.round(b.h*10),Array.from(b.huella,x=>Math.round(10*x))]
 if(!process.stdout.write(JSON.stringify(fila)+'\n'))await once(process.stdout,'drain')
}
