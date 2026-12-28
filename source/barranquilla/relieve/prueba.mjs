// Prueba local de malla y movimiento en ambos sentidos de la misma loma.
import {readFileSync,readdirSync} from 'node:fs'
import {cargar} from '../../../dist/barranquilla/geografia.js'
import {puntoCalle,salidaAuto} from '../../../dist/barranquilla/callejero.js'
import {centroCarril} from '../../../dist/barranquilla/trafico.js'
import {gunzipSync} from 'node:zlib'
import {strict as assert} from 'node:assert'
import * as T from '../../../dist/three.module.min.js'
import {instalarTerreno,cota,rasante,superficie} from '../../../dist/barranquilla/terreno.js'
import {mover} from '../../../dist/barranquilla/dinamica.js'
const bytes=readFileSync(new URL('../../../dist/barranquilla/datos/terreno.bin',import.meta.url))
const datos=JSON.parse(gunzipSync(bytes))
instalarTerreno(datos)
assert.equal(datos.ancho,601)
assert.equal(datos.filas,753)
const x=-3852.43,z=-560.85,a=2.92204
assert.ok(Math.abs(cota(x,z)-84.8)<.5)
assert.ok(rasante(x,z,a,9)>.13&&rasante(x,z,a+Math.PI,9)<-.13)
let mediciones=0
for(const [i,j] of [[-16,-3],[-15,-3],[-16,-2],[4,4],[8,6],[0,0],[-21,-9]]){
 const p=superficie(T,null,null,i,j).attributes.position
 const X=i*256+128,Z=j*256+128
 for(let n=0;n<p.count;n++){
  const u=p.getX(n)+X,v=p.getZ(n)+Z
  assert.ok(Math.abs(cota(u,v)-p.getY(n))<.00002)
  if(n%33===0||Math.floor(n/33)===0)assert.ok(Math.abs(cota(u-.00001,v-.00001)-p.getY(n))<.0001)
  mediciones++
 }
}
const libre={bloqueo:()=>false,choque:()=>false}
const dir=new URL('../../../dist/barranquilla/datos/',import.meta.url)
globalThis.BAQ_DATOS=Object.fromEntries(readdirSync(dir).filter(f=>f.endsWith('.bin')).map(f=>[f.slice(0,-4),readFileSync(new URL(f,dir)).toString('base64')]))
const red=await cargar(()=>{})
const inicio=puntoCalle(red,'15047_1064'),opuesto=salidaAuto(red,inicio,true)
assert.equal(opuesto.s.id,41840)
assert.ok(Math.abs(opuesto.l-27.5)<.06)
assert.equal(salidaAuto(red,puntoCalle(red,'302_58'),true).s.id,34059)
assert.equal(salidaAuto(red,puntoCalle(red,'14053_94'),true).dir,-1)
assert.equal(salidaAuto({segmentos:[inicio.s]},inicio,true),inicio)
function probar(c){
 const d=centroCarril(c.s)
 const q={x:c.x+Math.cos(c.a)*d,z:c.z+Math.sin(c.a)*d,a:c.a,tipo:'auto',v:0,y:0,giro:0,salto:0,cabeceo:0,inclinacion:0}
 const inicial=cota(q.x,q.z)
 for(let i=0;i<180;i++)mover(q,.01,{KeyW:1},libre,libre)
 return {kmh:q.v*3.6,inicial,altitud:cota(q.x,q.z)}
}
const subida=probar(inicio),bajada=probar(puntoCalle(red,'41840_275'))
assert.ok(subida.altitud>subida.inicial&&bajada.altitud<bajada.inicial)
assert.ok(bajada.kmh>subida.kmh+3)
console.log({mediciones,subida,bajada})
