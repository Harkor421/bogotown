import fs from 'node:fs'
import {gunzipSync}from'node:zlib'
if(!process.argv[2])throw Error('Uso: node huellas.mjs /ruta/absoluta/juego/dist/barranquilla')
const path=process.argv[2]+'/'
const {cargar,lotes}=await import(path+'geografia.js')
const {cota,instalarTerreno}=await import(path+'terreno.js')
globalThis.fetch=async url=>new Response(fs.readFileSync(path+'datos/'+String(url).split('/').pop()))
const red=await cargar(()=>{})
instalarTerreno(JSON.parse(gunzipSync(fs.readFileSync(path+'datos/terreno.bin'))))
const result={},lista=[]
let peor,otro,extrema=0,mayor=0
for(const [k,m]of red.manzanas){
 for(const b of lotes(m)){
  const p=b.huella
  if(!p)continue
  const c=cota(b.x,b.z),h=b.h
  let bajo=c,alto=-Infinity
  for(let j=0;j<p.length;j+=2){
   const y=cota(p[j],p[j+1]);bajo=Math.min(y,bajo);alto=Math.max(y,alto)
  }
  if(!Number.isFinite(bajo+alto+c))throw Error('invalido')
  const r=[b.osm,b.catastro,b.especial,b.pieza,b.x,b.z,c,c-bajo,alto-c,h,b.tipo]
  if(c-bajo>extrema){extrema=c-bajo;peor=r}
  if(alto-c>mayor){mayor=alto-c;otro=r}
  const contar=k=>result[k]=(result[k]||0)+1
  contar('total')
  if(c-bajo>.075)contar('base')
  if(c-bajo>.62)contar('elevada')
  if(alto-c>h-.8)contar('sumergida')
  if(alto>c+h-1.4)contar('margen')
  if(b.especial||bajo<c-1.2||alto>c+1.2||alto>c+h-1.4)lista.push(r)
 }
}
console.log(result,'extremos',peor,otro)
console.log(lista.filter(r=>r[2]).map(([,c,n,p,x,z,y,d,h])=>[n,c,p,Math.round(d*10)/10,Math.round(h*10)/10]))
fs.writeFileSync('laderas.json',JSON.stringify(lista.sort((a,b)=>b[7]-a[7])))

fs.writeFileSync('corregidos.json',JSON.stringify(lista.filter(a=>a[8]>a[9]-1.4),null,1))
