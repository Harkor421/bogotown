// Exportar únicamente el frente y la identificación de los lotes ordinarios.
// Los ficheros de evidencias no incluyen direcciones o residentes.
import {createWriteStream,readFileSync,readdirSync} from 'node:fs'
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
// La máscara excluye las excepciones visuales. Los niveles OSM se reservan
// como testigos. La geometría de los frentes y los rótulos no cambia.
for(const m of red.manzanas.values())m.cuerpos=m.pisosAltos=null
const salida=createWriteStream(process.argv[2])
salida.write('osm,frente,pisos,altura,ref,celda,tipo,reserva,principal,numerada\n')
let n=0
for(const [k,m] of [...red.manzanas].sort(([a],[b])=>a-b))for(const b of lotes(m)){
 const id=b.osm
 if(!id||id===1463463004||[1577244812,1577244813,1577244814,624138795].includes(id))continue
 const especial=b.especial||b.parcela||b.oficina||b.perfil||b.ficha?.techo||m.perfiles?.[id]||b.retranqueos||b.planta310||b.pisosRevisados||
    alturaCentro(id)||edificioCentro(id)||alturaRosario(id)||alturaBarrioAbajo(id)||alturaHotel(id)||
    esLocal(id)||esTorre(id)||alturaOtro(id)||formatoTienda(b)||porOsm.has(id)||
    [790712093,697040425,1089191676].includes(id)||b.sucursal||b.censo||b.ficha?.nombre
 const ref=b.ficha?.pisos||0
 if(especial&&!ref)continue
 const principal=!!(m.bajos?.[id]||m.unidades?.[id]||m.nucleo?.[id]||m.pisosMargen?.[id])
 const linea=[id,b.frente,b.pisos||0,b.h.toFixed(2),ref,k,b.tipo,+(!!especial||!!b.ficha?.altura||!!ref),+principal,+(!!b.numeracion)].join(',')+'\n'
 if(!salida.write(linea))await once(salida,'drain')
 n++
}
salida.end()
console.log(n,'plantas y controles')
