// node source/barranquilla/relieve/prueba_curvas.mjs
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../../../dist/three.module.min.js'
import {instalarTerreno,cota,lejano} from '../../../dist/barranquilla/terreno.js'
import {curvasSuperficie,nivelCurvas} from '../../../dist/barranquilla/curvas.js'
const datos=JSON.parse(gunzipSync(readFileSync(new URL('../../../dist/barranquilla/datos/terreno.bin',import.meta.url))))
assert.ok(datos.corredor?.length>2000)
instalarTerreno(datos)
assert.deepEqual([5,1,.4,.2,.02].map(nivelCurvas),[5,5,10,20,40])
const plano=lejano(T,null),p=plano.attributes.position
let maximo=-Infinity,segmentos=0,juntas=0
const altura=(i,j)=>p.getY(j*433+i)
for(const [x,z] of datos.corredor){
 const u=(x+12800)/64,v=(z+11008)/64,i=Math.floor(u),j=Math.floor(v),s=u-i,t=v-j
 const h=s+t<=1?altura(i,j)*(1-s-t)+s*altura(i+1,j)+t*altura(i,j+1):
  altura(i+1,j+1)*(s+t-1)+(1-s)*altura(i,j+1)+(1-t)*altura(i+1,j)
 maximo=Math.max(maximo,h-cota(x,z))
 if(x%256===0||z%256===0){
  assert.ok(Math.abs(cota(x-.00001,z-.00001)-cota(x+.00001,z+.00001))<.0001)
  juntas++
 }
}
for(const [x0,z0] of [[-4416,88],[-3856,-560]]){
 for(let x=x0-160;x<x0+160;x+=8)for(let z=z0-160;z<z0+160;z+=8){
  curvasSuperficie(x,z,8,cota(x,z),cota(x+8,z),cota(x,z+8),cota(x+8,z+8),5,(m,a,b,u,v)=>{
   segmentos++
   for(const t of [0,.5,1])assert.ok(Math.abs(cota(a+t*(u-a),b+t*(v-b))-m)<.0001,[x,z,m,t,a,b,u,v,cota(a+t*(u-a),b+t*(v-b))].join())
  })
 }
}
console.log({segmentos,juntas,desfaseFondo:maximo})
assert.ok(segmentos>100&&juntas>10)
assert.ok(maximo<0)
