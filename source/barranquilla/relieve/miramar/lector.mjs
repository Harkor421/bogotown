import fs from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {pathToFileURL} from 'node:url'
import {resolve} from 'node:path'
const raiz=process.argv[2]
const {cota,instalarTerreno}=await import(pathToFileURL(resolve(raiz,'terreno.js')).href)
instalarTerreno(JSON.parse(gunzipSync(fs.readFileSync(resolve(raiz,'datos','terreno.bin')))))
const tabla=JSON.parse(fs.readFileSync('muestra.json'))
for(const q of tabla){
 const {x,z}=q
 q.motor=cota(x,z);q.delta=q.motor-q.cota
 const vecinas=Array.from({length:36},(_,j)=>cota(x+5*Math.cos(j*.174533),z+5*Math.sin(j*.174533)))
 q.amplitud=Math.max(...vecinas)-Math.min(...vecinas)
 console.log(q.id,q.u.toFixed(0),q.v.toFixed(0),q.cota,q.motor.toFixed(1),q.delta.toFixed(1),q.amplitud.toFixed(1))
}
fs.writeFileSync('elevaciones.json',JSON.stringify(tabla))
