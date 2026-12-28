import fs from 'node:fs'
import path from 'node:path'
import {execFileSync} from 'node:child_process'
import {setTimeout as pausa} from 'node:timers/promises'
import {fileURLToPath} from 'node:url'
import {ajuste98} from './corredor98.mjs'
const propio=fileURLToPath(new URL('.',import.meta.url))
const D=path.resolve(process.argv[2]||path.resolve(propio,'../../../../dist/barranquilla'))
globalThis.fetch=async f=>new Response(fs.readFileSync(path.resolve(D,f)))
const {archivo,cargar}=await import(D+'/geografia.js')
const {instalarTerreno,cota}=await import(D+'/terreno.js')
const red=await cargar(()=>{});const datosBase=await archivo('terreno')
datosBase.corredor=datosBase.corredor.filter(([x,z])=>!ajuste98(x,z))
instalarTerreno(datosBase)
const filas=[]
for(const [via,ids] of [['Carrera 51',[64371,64372,64373,64374,64375,64376]],['Calle 98',[118613,118614,46377,46378,46379,46380]]]){
 let t=0
 for(const id of ids){
  const s=red.segmentos[id],n=Math.ceil(s.l/25)
  for(let i=0;i<n;i++){
   const x=s.a.x+i/n*s.l*s.dx,z=s.a.z+i/n*s.l*s.dz
   filas.push({via,id,t:t+s.l*i/n,x,z,motor:cota(x,z)})
  }
  t+=s.l
 }
 const {x,z}=red.segmentos[ids.at(-1)].b
 filas.push({via,id:ids.at(-1),t,x,z,motor:cota(x,z)})
}
for(const [id,x,z]of [[46379,-3240.113,-1054.038],[118614,-3158.22,-1213.324],[64372,-3254.879,-1205.578],[64374,-3152.11,-1152.07],[46108,-1677.938,-872.711],[122537,-3161.82,-245.434],[15947,-2418.608,99.933]]){
 filas.push({via:'Cruce',id,t:0,x,z,motor:cota(x,z)})
}
const locs=filas.map(({x,z})=>(11-z/110615).toFixed(7)+','+(x/109288-74.8).toFixed(7)).join('|')
const ond08=JSON.parse(fs.readFileSync(path.join(propio,'geoid.json')))
const ond96=[[-10.959841,-10.870068],[-8.866911,-8.979834],[-7.463253,-7.964283]]
function ondular(grid,u,v){
 const i=Math.floor(u),j=Math.floor(v)
 const y=k=>grid[k][i]*(1+i-u)+grid[k][i+1]*(u-i)
 return y(j)*(1+j-v)+y(j+1)*(v-j)
}
for(const p of filas){
 const a=p.x/109288+105.2,b=79+p.z/110615
 p.N96menosN08=ondular(ond96,a*4-420,b*4-315)-ondular(ond08,a*24-2523,b*24-1895)
}

for(const set of ['srtm30m','aster30m']){
 const url='https://api.opentopodata.org/v1/'+set+'?interpolation=bilinear&locations='+encodeURIComponent(locs)
 const fichero=path.join(propio,set+'.json')
 if(!fs.existsSync(fichero)){
  const datos=execFileSync('curl',['--max-time','45','-fsSL','--max-filesize','100000',url])
  if(JSON.parse(datos).status!=='OK')throw Error('Fallo al obtener alturas')
  fs.writeFileSync(fichero,datos)
  await pausa(1700)
 }
 const d=JSON.parse(fs.readFileSync(fichero))
 for(const [i,f]of filas.entries()){
  const q=d.results[i]
  if(Math.abs((q.location.lng+74.8)*109288-f.x)>.02||Math.abs((11-q.location.lat)*110615-f.z)>.02)throw Error('Coordenadas cambiadas')
  f[set]=q.elevation
  f[set+'_08']=f[set]+f.N96menosN08
 }
}
console.log(JSON.stringify(filas,(k,v)=>typeof v==='number'?+v.toFixed(3):v,2))
