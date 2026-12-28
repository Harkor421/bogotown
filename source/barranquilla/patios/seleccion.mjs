// Exportar únicamente el frente y la identificación de los lotes ordinarios.
// Los ficheros de evidencias no incluyen direcciones o residentes.
import {createWriteStream,readFileSync,readdirSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {once} from 'node:events'
import {cargar,lotes} from '../../../dist/barranquilla/geografia.js'
import {alturaHotel} from '../../../dist/barranquilla/hotelesColombia.js'
import {esTorre} from '../../../dist/barranquilla/torres.js'
import {alturaRosario} from '../../../dist/barranquilla/rosario.js'
import {alturaBarrioAbajo} from '../../../dist/barranquilla/barrioAbajo.js'
import {alturaCentro} from '../../../dist/barranquilla/calle30.js'
import {edificioCentro} from '../../../dist/barranquilla/frentesCentro.js'
import {alturaOtro} from '../../../dist/barranquilla/masCentros.js'
import {porOsm} from '../../../dist/barranquilla/sucursales.js'
import {formatoTienda} from '../../../dist/barranquilla/supermercados.js'
import {esLocal} from '../../../dist/barranquilla/locales.js'
const dir=new URL('../../../dist/barranquilla/datos/',import.meta.url)
globalThis.BAQ_DATOS=Object.fromEntries(readdirSync(dir).filter(f=>f.endsWith('.bin')).map(f=>
 [f.slice(0,-4),readFileSync(new URL(f,dir)).toString('base64')]))
const red=await cargar(()=>{})
// Trabajar en el estado que precede al recorte de las plantas y a los
// acabados posteriores. Evita que los datos generados alteren su entrada.
red.accesos=new Map(JSON.parse(gunzipSync(readFileSync(new URL('accesos.bin',dir))))
 .map(([id,,frente])=>[id,{frente}]))
for(const m of red.manzanas.values())Object.assign(m,{patios:null,pisosMargen:null,cuerpos:null,pisosAltos:null,sucursalesCalle:null,accesos:red.accesos})
const salida=createWriteStream(process.argv[2])
salida.write('osm,frente,pisos,altura,anclaje,celda\n')
let n=0
for(const [k,m] of red.manzanas)for(const b of lotes(m)){
 const id=b.osm
 if(id!==624138795&&(!id||b.especial||b.parcela||b.oficina||b.perfil||b.ficha?.techo||b.retranqueos||
    alturaCentro(id)||edificioCentro(id)||alturaRosario(id)||alturaBarrioAbajo(id)||alturaHotel(id)||
    esLocal(id)||esTorre(id)||alturaOtro(id)||formatoTienda(b)||porOsm.has(id)||
    [790712093,697040425,1089191676].includes(id)))continue
 const anclaje=!!(b.censo||b.ficha?.nombre||b.numeracion||red.accesos.get(id))
 const linea=[id,b.frente,b.pisos||0,b.h.toFixed(2),+anclaje,k].join(',')+'\n'
 if(!salida.write(linea))await once(salida,'drain')
 n++
}
salida.end()
console.log(n,'plantas generales')
