import assert from 'node:assert/strict'
import {readdirSync,readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../../../dist/three.module.min.js'
import {cargar,lotes} from '../../../dist/barranquilla/geografia.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'

import {ocupa} from '../../../dist/barranquilla/huellas.js'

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
import {pistas} from '../../../dist/barranquilla/pistasRaquetas.js'
import {pintarRaquetas} from '../../../dist/barranquilla/buenaMas.js'
const parque=[...red.parques.values()].find(q=>q.parque===405245846)
assert.equal(pistas.length,10)
let lineas=0,nombres=0
pintarRaquetas({...lienzo().getContext(),save(){},restore(){},translate(){},rotate(){},fillRect(){lineas++},fillText(){nombres++}},parque.objetos)
assert.equal(nombres,2)
assert.equal(lineas,130)
let muestras=0
for(const [j,[x,z,a]] of pistas.entries()){
 const obj=parque.objetos.find(q=>q[7]===669864564+j)
 assert.ok(Math.hypot(x-obj[2],z-obj[3])<.1)
 const c=Math.cos(a),s=Math.sin(a),base=cota(x,z)
 for(let i=-11;i<=11;i++)for(let k=-24;k<=24;k++){
  const u=i*.5,v=k*.5
  const h=cota(x+u*c+v*s,z-u*s+v*c)
  assert.ok(Math.abs(h-base)<.002,'Pista '+(j+1)+' · '+u+' '+v+' '+(h-base))
  muestras++
 }
}
for(const id of ['buena-raquetas','buena-tenis']){
 const q=red.norte.get(id)
 assert.ok(q&&!red.sectores.bloqueo(q.x,q.z,.51,0,'pie'))
}
console.log({canchas:pistas.length,muestras,lineas,nombres})
