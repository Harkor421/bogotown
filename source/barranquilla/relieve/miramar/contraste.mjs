import fs from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {pathToFileURL} from 'node:url'
import {resolve} from 'node:path'
const raiz=process.argv[2]
const {cota,instalarTerreno}=await import(pathToFileURL(resolve(raiz,'terreno.js')).href)
const datos=JSON.parse(gunzipSync(fs.readFileSync(resolve(raiz,'datos','terreno.bin'))))
const cm=new Uint16Array(Uint8Array.from(Buffer.from(datos.cm,'base64')).buffer)
const {i,j,valores}=JSON.parse(fs.readFileSync('variantes.json'))
const tabla=JSON.parse(fs.readFileSync('muestra.json'))
const gps=JSON.parse(fs.readFileSync('control.json')).find(r=>r.id==='GPS1')
const media=x=>x.reduce((a,b)=>a+b,0)/x.length
const mediaabs=x=>media(x.map(Math.abs))
const salida=[]
for(const [tipo,v]of valores){
 for(let r=0;r<v.length;r++)for(let q=0;q<v[r].length;q++)cm[i+q+(r+j)*datos.ancho]=v[r][q]
 instalarTerreno({...datos,cm:Buffer.from(cm.buffer).toString('base64')})
 const f={tipo},a={}
 for(const {x,z,cota:h,grupo}of tabla)(a[grupo]??=[]).push(cota(x,z)-h)
 for(const [grupo,r]of Object.entries(a)){
  f[grupo]=mediaabs(r)
  f['sesgo_'+grupo]=media(r)
 }
 f.GPS1=cota(gps.x,gps.z)-gps.observado
 salida.push(f)
}
console.table(salida.map(q=>Object.fromEntries(Object.entries(q).map(([k,v])=>[k,typeof v==='number'?+v.toFixed(3):v]))))
fs.writeFileSync('sensibilidad.json',JSON.stringify(salida,null,1))
