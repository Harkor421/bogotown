// La malla de 64 m rellena el horizonte. Impedir que atraviese la de 8 m
// en cambios de rasante manteniendo intacto el plano de conducción.
import {readFileSync,writeFileSync} from 'node:fs'
import {gunzipSync,gzipSync} from 'node:zlib'
import assert from 'node:assert/strict'
import * as T from '../../../dist/three.module.min.js'
import {cota,celdaRefinada,instalarTerreno,lejano,limitesTerreno} from '../../../dist/barranquilla/terreno.js'
const archivo=new URL('../../../dist/barranquilla/datos/terreno.bin',import.meta.url)
const datos=JSON.parse(gunzipSync(readFileSync(archivo)))
if(process.argv.includes('--aplicar'))delete datos.fondo
function medir(){
 instalarTerreno(datos)
 const p=lejano(T,null).attributes.position
 const [o,n,e,s]=limitesTerreno(),ajustes=new Map()
 let maximo=-Infinity,invasiones=0,muestras=0
 const corregir=(id,cm)=>ajustes.set(id,Math.max(cm,ajustes.get(id)||0))
 function punto(x,z){
  const u=(x+12800)/64,v=(z+11008)/64,i=Math.floor(u),j=Math.floor(v)
  const a=u-i,b=v-j,k=i+j*433
  const h=a+b<=1?p.getY(k)*(1-a-b)+a*p.getY(k+1)+b*p.getY(k+433):
   p.getY(k+434)*(a+b-1)+(1-a)*p.getY(k+433)+(1-b)*p.getY(k+1)
  const dif=h-cota(x,z)
  maximo=Math.max(maximo,dif)
  muestras++
  if(dif>0)invasiones++
  if(dif<=-.2)return
  // Bajar todos los vértices con peso positivo. Se usa la mayor corrección
  // que pide cada triángulo vecino, sin sumar dos veces en las juntas.
  const cm=Math.ceil((dif+.2)*100)
  if(a+b<1)corregir(k,cm)
  if(a+b>1)corregir(k+434,cm)
  if(a>0)corregir(k+1,cm)
  if(b>0)corregir(k+433,cm)
 }
 for(let x=o;x<=e;x+=8)for(let z=n;z<=s;z+=8){
  punto(x,z)
  if(celdaRefinada(x,z))for(let u=0;u<=6;u+=2)for(let v=0;v<=6;v+=2)if(u||v)punto(x+u,z+v)
 }
 console.log({muestras,invasiones,maximo,vertices:ajustes.size})
 return {ajustes,maximo}
}
if(process.argv.includes('--aplicar')){
 datos.fondo=[...medir().ajustes]
 const salida=medir()
 assert.ok(salida.maximo<-.1999)
 writeFileSync(archivo,gzipSync(JSON.stringify(datos),{level:9}))
}else assert.ok(medir().maximo<-.1999)
