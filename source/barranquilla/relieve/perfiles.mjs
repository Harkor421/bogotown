// Perfiles de la galería. Muestrear el eje vial y mantener el mismo sentido.
import {readFileSync,readdirSync,writeFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {cargar} from '../../../dist/barranquilla/geografia.js'
import {instalarTerreno,cota,rasante} from '../../../dist/barranquilla/terreno.js'
import {avanzar,puntoCalle} from '../../../dist/barranquilla/callejero.js'
import {strict as assert} from 'node:assert'
const dir=new URL('../../../dist/barranquilla/datos/',import.meta.url)
globalThis.BAQ_DATOS=Object.fromEntries(readdirSync(dir).filter(f=>f.endsWith('.bin')).map(f=>
 [f.slice(0,-4),readFileSync(new URL(f,dir)).toString('base64')]))
instalarTerreno(JSON.parse(gunzipSync(readFileSync(new URL('terreno.bin',dir)))))
const red=await cargar(()=>{})
const series=[]
for(const [id,inicio] of Object.entries({subida:'15047_1064',bajada:'41840_275',carrera43a:'14053_94',calle99b:'34059_79',carrera44b:'13990_59',avenida46:'68904_87'})){
 const q=puntoCalle(red,inicio),puntos=[]
 for(let i=0;i<=120;i++){
  const p=avanzar(q,i)
  if(p.s.nombre!==q.s.nombre||p.dir<0&&(p.s.flags&5))break
  const y=+cota(p.x,p.z).toFixed(2),pendiente=+(rasante(p.x,p.z,p.a,9)*100).toFixed(1)
  const pos=p.s.id+'_'+Math.round(p.l*10)
  const prueba=puntoCalle(red,pos)
  assert.ok(prueba&&Math.hypot(prueba.x-p.x,prueba.z-p.z)<.051)
  puntos.push([i,y,pendiente,pos,p.dir])
 }
 console.log(id,puntos.length,puntos[0],puntos.at(-1))
 series.push({id,inicio,via:q.s.nombre,puntos})
}
writeFileSync(new URL('perfiles.json',import.meta.url),JSON.stringify(series)+'\n')
