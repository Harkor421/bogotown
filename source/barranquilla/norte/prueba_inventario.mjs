import assert from 'node:assert/strict'
import {readdirSync,readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {cargar} from '../../../dist/barranquilla/geografia.js'
import {instalarTerreno} from '../../../dist/barranquilla/terreno.js'

function lienzo(){
 const c={width:256,height:256},grad={addColorStop(){}}
 const g=new Proxy({canvas:c,createLinearGradient:()=>grad,createRadialGradient:()=>grad,
  createPattern:()=>grad,measureText:t=>({width:String(t).length*10}),
  createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)})},{get:(a,b)=>a[b]??(()=>{})})
 c.getContext=()=>g
 return c
}
globalThis.document={createElement:lienzo}
const dir=new URL('../../../dist/barranquilla/datos/',import.meta.url)
const leer=n=>JSON.parse(gunzipSync(readFileSync(new URL(n+'.bin',dir))))

instalarTerreno(leer('terreno'))
globalThis.BAQ_DATOS=Object.fromEntries(readdirSync(dir).filter(f=>f.endsWith('.bin')).map(f=>
 [f.slice(0,-4),readFileSync(new URL(f,dir)).toString('base64')]))
const red=await cargar(()=>{})
delete globalThis.BAQ_DATOS
import {inventarioNorte,zonas} from '../../../dist/barranquilla/inventarioNorte.js'
import {writeFileSync} from 'node:fs'
const casas=inventarioNorte(red)
for(const barrio of zonas){
 const grupo=casas.filter(q=>q.barrio===barrio)
 assert.ok(grupo.length>150,barrio)
 console.log(barrio,grupo.length,'con nombre asociado',grupo.filter(q=>q.nombre).length,'con modelo del norte',grupo.filter(q=>q.modelo).length)
}
for(const q of casas){
 assert.ok(Number.isFinite(q.alto+q.x+q.z)&&!q.enlace.includes('NaN'),q.id)
 assert.ok(!q.modelo||red.norte.has(q.modelo))
}
assert.equal(new Set(casas.map(q=>q.id)).size,casas.length)
console.log('Total',casas.length,'con material',casas.filter(q=>q.material.length).length)
import {informe} from './cobertura.mjs'
const ruta=new URL('./COBERTURA.md',import.meta.url)
const contenido=informe(casas,zonas,red)
if(process.argv[2]==='--cobertura')writeFileSync(ruta,contenido)
else if(!process.argv[2])assert.equal(readFileSync(ruta,'utf8'),contenido,'Revisar cobertura antes de publicar')
else writeFileSync(process.argv[2],JSON.stringify(casas))
