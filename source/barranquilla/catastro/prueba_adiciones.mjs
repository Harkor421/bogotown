// Comprueba la integración en memoria. Acepta el cargador anterior o el ampliado.
import assert from 'node:assert/strict'
import {readFileSync,readdirSync} from 'node:fs'
import {gunzipSync,gzipSync} from 'node:zlib'
import {resolve,join} from 'node:path'
import {pathToFileURL} from 'node:url'
const datos=resolve(process.argv[2])
const bin=readFileSync(resolve(process.argv[3]))
const modulo=n=>import(pathToFileURL(join(datos,'../'+n+'.js')))
const {cargar,lotes}=await modulo('geografia')
const {visita,codigo}=await modulo('visita')
const tabla=JSON.parse(gunzipSync(bin))
const nuevas=new Map()
for(const [celda,lista] of Object.entries(tabla))for(const fila of lista){
 const id=fila[0]
 assert(!nuevas.has(id)&&fila.length===9)
 nuevas.set(id,{celda:Number(celda),fila})
}
const integrado=readFileSync(join(datos,'../geografia.js'),'utf8').includes('adiciones_305')
globalThis.BAQ_DATOS=Object.fromEntries(readdirSync(datos).filter(f=>f.endsWith('.bin')).map(f=>
 [f.slice(0,-4),readFileSync(join(datos,f)).toString('base64')]))
if(integrado)globalThis.BAQ_DATOS.adiciones_305=bin.toString('base64')
else{
 const complemento=JSON.parse(gunzipSync(readFileSync(join(datos,'complemento.bin'))))
 for(const [celda,lista] of Object.entries(tabla))complemento[celda]=[...complemento[celda]||[],...lista]
 globalThis.BAQ_DATOS.complemento=gzipSync(JSON.stringify(complemento)).toString('base64')
}
const red=await cargar(()=>{})
delete globalThis.BAQ_DATOS
const verificadas=new Set()
let total=0
for(const [k,m]of red.manzanas)for(const b of lotes(m)){
 total++
 const dato=nuevas.get(b.catastro)
 if(!dato)continue
 const {celda,fila}=dato
 const [id,n,x,z,w,d,a,frente,p]=fila
 assert.equal(k,celda)
 assert(!verificadas.has(id)&&!b.especial&&!b.pieza)
 assert.deepEqual([b.x,b.z,b.w,b.d,b.a,b.pisos,b.h,b.frente],[x*.1,z*.1,w*.1,d*.1,a*Math.PI/256,n,3.12*n,frente])
 assert.deepEqual(b.huella,Float32Array.from(p,q=>q*.1))
 const posicion=visita(red,codigo(k,b))
 assert(posicion?.aPie&&Number.isFinite(posicion.x+posicion.z+posicion.a))
 verificadas.add(id)
}
assert.equal(nuevas.size,verificadas.size)
console.log({integrado,total,nuevas:verificadas.size})
