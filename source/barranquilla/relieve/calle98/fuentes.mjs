// Verificación sin red por defecto. Descarga de recortes solo con directorio nuevo explícito.
import fs from 'node:fs'
import path from 'node:path'
import {fileURLToPath} from 'node:url'
import {gunzipSync,gzipSync} from 'node:zlib'
import {createHash} from 'node:crypto'
import {execFileSync} from 'node:child_process'
import {setTimeout as pausa} from 'node:timers/promises'
import assert from 'node:assert/strict'
const propio=fileURLToPath(new URL('.',import.meta.url))
const carpeta=process.argv[2]?path.resolve(process.argv[2]):propio
const tabla=JSON.parse(fs.readFileSync(path.join(propio,'granulos.json')))
for(const fila of tabla){
 const ruta=path.join(carpeta,fila.archivo)
 const [minx,maxx,miny,maxy]=fila.bbox
 const url='https://openaltimetry.earthdatacloud.nasa.gov/data/api/icesat2/atl03?date='+fila.fecha+'&trackId='+fila.rgt+
  '&minx='+minx+'&maxx='+maxx+'&miny='+miny+'&maxy='+maxy+'&photonConfidence=high&outputFormat=csv'
 const previo=fs.existsSync(ruta)
 if(!previo&&!process.argv[2])throw Error('Falta el recorte '+ruta)
 const datos=previo?gunzipSync(fs.readFileSync(ruta)):
  execFileSync('curl',['-fsSL','--max-time','70','--max-filesize','4800000',url],{maxBuffer:4900000})
 assert.equal(createHash('sha256').update(datos).digest('hex'),fila.sha256,url)
 if(!previo){
  fs.mkdirSync(path.dirname(ruta),{recursive:true})
  fs.writeFileSync(ruta,gzipSync(datos,{level:9}),{flag:'wx'})
  await pausa(1700)
 }
 console.log(fila.granulo,fila.fotones)
}
