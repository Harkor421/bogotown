// Escalonar solo los dos espacios interiores. No ajustar la calle perimetral.
import {readFileSync,writeFileSync} from 'node:fs'
import {gunzipSync,gzipSync} from 'node:zlib'
import assert from 'node:assert/strict'
import {cota,instalarTerreno} from '../../../dist/barranquilla/terreno.js'
import {canchaFirenze,piscinaFirenze,localFirenze} from '../../../dist/barranquilla/patioFirenze.js'
const url=new URL('../../../dist/barranquilla/datos/terreno.bin',import.meta.url)
const datos=JSON.parse(gunzipSync(readFileSync(url)))
const anteriores=datos.firenze
delete datos.firenze
instalarTerreno(datos)
const cambios=[]
for(const f of [canchaFirenze,piscinaFirenze]){
 const puntos=[],fijos=[]
 for(let x=-3866;x<=-3820;x+=2)for(let z=-30;z<=74;z+=2){
  const [u,v]=localFirenze(f,x,z)
  const d=Math.hypot(Math.max(0,Math.abs(u)-f.l/2-2.1),Math.max(0,Math.abs(v)-f.w/2-2.1))
  if(d>=6)continue
  assert.ok(x<-3830||z<15)
  assert.ok(!datos.terrazas.some(([X,Z])=>X===x&&Z===z))
  puntos.push([x,z,cota(x,z),d])
  if(!d)fijos.push(cota(x,z))
 }
 const lo=Math.min(...fijos),hi=Math.max(...fijos)
 const nivel=Math.round((lo+hi)*500)
 assert.ok(hi-lo<4.8)
 for(const [x,z,h,d] of puntos){
  const t=d/6
  cambios.push([x,z,Math.round(nivel+(h*1000-nivel)*t*t*(3-2*t))])
 }
 console.log({x:f.x,z:f.z,lo,hi,nivel,cambios:puntos.length})
}
datos.firenze=cambios
instalarTerreno(datos)
for(const f of [canchaFirenze,piscinaFirenze]){
 let n=0
 for(let x=-3866;x<-3820;x+=.2)for(let z=-30;z<74;z+=.2){
  const [u,v]=localFirenze(f,x,z)
  if(Math.abs(u)>f.l*.5||Math.abs(v)>f.w*.5)continue
  assert(Math.abs(cota(x,z)-cota(f.x,f.z))<.0001)
  n++
 }
 assert(n>3000)
}
if(process.argv.includes('--aplicar'))writeFileSync(url,gzipSync(JSON.stringify(datos),{level:9}))
else assert.deepEqual(anteriores,cambios)
