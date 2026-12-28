import {readFileSync,writeFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import assert from 'node:assert/strict'
import {destinosComerciales} from '../../../dist/barranquilla/destinos.js'
import {claveMarca} from '../../../dist/barranquilla/marcas.js'
const f=process.argv[2]||new URL('../../../dist/barranquilla/datos/marcas.bin',import.meta.url)
const datos=JSON.parse(gunzipSync(readFileSync(f)))
const claves=new Set(Object.keys(datos))
for(const k of ['mcdonalds','kfc','adidasoriginals','dollarcity','totto','zara','exito'])assert.ok(claves.has(k))
for(const k of claves)assert.ok(/^data:image\/(png|svg\+xml|jpeg|webp);base64,/.test(datos[k]))
for(const [n,k] of [['Postres McDonald’s','mcdonalds'],['Supertiendas Olímpica','olimpica'],['Dunkin’ Donuts','dunkin'],['H&M','hm'],['Levi’s','levis'],['D1 casa','d1'],['Arauca',undefined],['Éxitos',undefined],['Adidas Originals','adidasoriginals'],[undefined,undefined],[null,undefined]]){
 assert.equal(claveMarca(n,claves),k)
}
const locales={},usadas=new Set(),accesos={}
const filas=['centro,local,acceso,clave gráfica del modelo']
for(const {id,n,acceso} of destinosComerciales){
 const k=claveMarca(n,claves),marca=claves.has(k)&&(id!=='americano'||k==='jumbo')
 const a=locales[id]??={total:0,conLogo:0}
 a.total++
 if(marca){usadas.add(k);a.conLogo++}
 filas.push([id,'"'+n.replaceAll('"','""')+'"',acceso,marca?k:''].join(','))
 accesos[acceso]=(accesos[acceso]||0)+1
}
assert.equal(filas.length,337)
console.log(claves.size,usadas.size,locales,accesos,'otras marcas',[...claves].filter(k=>!usadas.has(k)))
if(process.argv[3])writeFileSync(process.argv[3],'\ufeff'+filas.join('\n')+'\n')
