// Descarga opcional. Los recortes ya incluidos bastan para ejecutar contraste.mjs sin red.
import fs from 'node:fs'
import path from 'node:path'
import {execFileSync} from 'node:child_process'
import {createHash} from 'node:crypto'
import {gzipSync,gunzipSync} from 'node:zlib'
import {setTimeout as esperar} from 'node:timers/promises'
const carpeta=process.argv[2]
if(!carpeta)throw Error('Indique la carpeta para los recortes.')
fs.mkdirSync(carpeta,{recursive:true})
const tabla=JSON.parse(fs.readFileSync(new URL('./granulos.json',import.meta.url)))
for(const q of tabla)for(const [nivel,nombre] of [['03','fotones'],['08','perfil']]){
 const id=q.rgt+'_'+q.fecha
 const ruta=path.join(carpeta,nombre+'-'+id+'.csv.gz')
 const url='https://openaltimetry.earthdatacloud.nasa.gov/data/api/icesat2/atl'+nivel+'?date='+q.fecha+'&trackId='+q.rgt+
  '&minx=-74.846&maxx=-74.825&miny=10.994&maxy=11.012'+(nivel==='03'?'&photonConfidence=high':'')+'&outputFormat=csv'
 const existe=fs.existsSync(ruta)
 const csv=existe?gunzipSync(fs.readFileSync(ruta)):execFileSync('curl',['--max-time','90','-fsSL','--max-filesize','3200000',url],{maxBuffer:3300000})
 const sha=createHash('sha256').update(csv).digest('hex')
 console.log(id,'ATL'+nivel,sha)
 if(sha!==q['sha256_csv_'+nivel])throw Error('El CSV no coincide con el corte documentado. Revisar versión y formato en '+url)
 if(!existe){
  fs.writeFileSync(ruta,gzipSync(csv,{level:9}),{flag:'wx'})
  await esperar(1300)
 }
}
