// node source/barranquilla/norte/prueba_descargas.mjs
import assert from 'node:assert/strict'
import {gzipSync} from 'node:zlib'
import {archivo} from '../../../dist/barranquilla/geografia.js'

const ok=gzipSync('{"n":42}'),bin=gzipSync(Uint8Array.of(34,56))
const peticiones=[],anterior=globalThis.fetch,espera=globalThis.setTimeout
const host=globalThis.location
try{
 globalThis.setTimeout=(f,t,...args)=>espera(f,t<18000?0:t,...args)
 const raiz='Harkor421/bogotown/'+'f'.repeat(40)+'/dist/barranquilla/'
 globalThis.location=new URL('https://raw.githack.com/'+raiz+'index.html?lugar=villa-piacenza')
 globalThis.fetch=async(url,op)=>{
  peticiones.push([url,op.cache])
  return [new Response('pausa',{status:503}),new Response('error HTML'),new Response(ok.subarray(0,-4)),new Response(ok)][peticiones.length-1]
 }
 assert.deepEqual(await archivo('base'),{n:42})
 const ruta='./datos/base.bin',respaldo='https://raw.githubusercontent.com/'+raiz+'datos/base.bin'
 assert.deepEqual(peticiones,[[ruta,'default'],[respaldo,'default'],[ruta,'reload'],[respaldo,'reload']])
 globalThis.location=new URL('https://localhost/juego/')
 let n=0,tope=0,llamadas=0
 globalThis.fetch=async url=>{
  llamadas++;tope=Math.max(tope,++n)
  await new Promise(r=>espera(r,1));n--
  if(!url.startsWith('./datos/'))throw Error(url)
  return new Response(bin)
 }
 const lotes=await Promise.all(Array.from({length:40},(_,j)=>archivo('casas'+j)))
 for(const parte of lotes)assert.deepEqual([...new Uint8Array(parte)],[34,56])
 assert.equal(tope,8)
 assert.equal(llamadas,40)
 let fallos=0
 globalThis.fetch=async(url)=>{
  assert.equal(url,'./datos/huellas1.bin')
  fallos++;throw Error('sin conexión')
 }
 await assert.rejects(archivo('huellas1'),/Mapa incompleto · huellas1/)
 assert.equal(fallos,4)
 globalThis.BAQ_DATOS={base:ok.toString('base64')}
 assert.deepEqual(await archivo('base'),{n:42})
 assert.equal(fallos,4)
 console.log('Respaldo del mismo commit, rechazo de archivos cortados, límite de descargas y modo local comprobados')
}finally{
 globalThis.setTimeout=espera
 globalThis.fetch=anterior
 if(host)globalThis.location=host
 else delete globalThis.location
 delete globalThis.BAQ_DATOS
}
