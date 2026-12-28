import fs from 'node:fs'
import path from 'node:path'
import {fileURLToPath} from 'node:url'
import {gunzipSync} from 'node:zlib'
const propio=fileURLToPath(new URL('.',import.meta.url))
const D=path.resolve(process.argv[2]||path.resolve(propio,'../../../../dist/barranquilla'))
import {ajuste98} from './corredor98.mjs'
const {lotes,celdas,cargar,archivo}=await import(D+'/geografia.js')
const {instalarTerreno,cota}=await import(D+'/terreno.js')
const {ocupa}=await import(D+'/huellas.js')
globalThis.fetch=async f=>new Response(fs.readFileSync(path.resolve(D,f)))
const red=await cargar(()=>{})
const datos=await archivo('terreno')
datos.corredor=datos.corredor.filter(([x,z])=>!ajuste98(x,z))
instalarTerreno(datos)
const grid=JSON.parse(fs.readFileSync(path.join(propio,'geoid.json')))
const {floor,abs,hypot,max,min}=Math
const cache=new Map()
function edificios(x,z,m=8){
 let hay=false
 celdas(x,z,190,k=>{
  if(!cache.has(k))cache.set(k,lotes(red.manzanas.get(k)))
  if(hay)return
  for(const b of cache.get(k)){
   if(!b.huella||abs(b.x-x)>b.w+b.d+m||abs(b.z-z)>b.w+b.d+m)continue
   if(ocupa(b.huella,x,z,m)){hay=true;return}
  }
 })
 return hay
}
function geoid(lat,lon){
 const px=(lon+180)*24-2523,py=(90-lat)*24-1895,x=floor(px),y=floor(py)
 if(!(x>=0&&y>=0&&x<2&&y<2))throw Error('Fuera del fragmento de EGM2008')
 const fila=i=>grid[i][x]*(1+x-px)+grid[i][x+1]*(px-x)
 return fila(y)*(1+y-py)+fila(y+1)*(py-y)
}
const med=a=>{if(!a.length)return null;const b=a.slice().sort((q,r)=>q-r);return (b[floor(a.length/2)]+b[floor((a.length-1)/2)])*.5}
const grupos=new Map()
const todos=[]
for(const observaciones of [path.join(propio,'obs'),path.join(propio,'control')])for(const fichero of fs.readdirSync(observaciones).filter(s=>s.endsWith('.csv.gz')).sort()){
 const csv=gunzipSync(fs.readFileSync(path.join(observaciones,fichero))).toString().trim().split(/\r?\n/).slice(1)
 for(const linea of csv){
  const [haz,lat,lon,h,c]=linea.split(',')
  if(+c!==4||abs(+h)>1000)continue
  const x=(+lon+74.8)*109288,z=(11-lat)*110615,H=h-geoid(lat,+lon),motor=cota(x,z)
  const b=red.cerca(x,z,1,23),s=b?.s
  const q={haz,fecha:fichero.slice(0,10),x,z,H,motor,delta:motor-H,margen:b?s.an/2-b.d:-100,via:s?.nombre,id:s?.id,an:s?.an}
  todos.push(q)
  if(!q.via||s.flags&2||q.margen<1||motor<53||red.agua(x,z)||edificios(x,z))continue
  let k=[q.fecha,q.haz,q.via].join('_')
  if(!grupos.has(k))grupos.set(k,[])
  grupos.get(k).push(q)
 }
}
const cruces=[]
for(let grupo of grupos.values()){
 grupo.sort((a,b)=>a.z-b.z)
 let tramos=[]
 for(const p of grupo){
  const f=tramos.at(-1)
  if(!f||p.z>f.at(-1).z+6)tramos.push([p])
  else f.push(p)
 }
 for(const tramo of tramos){
  for(const margen of [1,3,5.5]){
   const pp=tramo.filter(p=>p.margen>=margen)
   const metros=[...new Set(pp.map(p=>floor(p.z)))].map(k=>pp.filter(p=>floor(p.z)===k))
   if(metros.length<3)continue
   const campo=c=>metros.map(l=>med(l.map(p=>p[c]))),m=c=>med(campo(c)),r=c=>max(...campo(c))-min(...campo(c))
   const t=pp[floor(pp.length/2)]
   cruces.push({fecha:t.fecha,haz:t.haz,id:t.id,via:t.via,n:pp.length,metros:metros.length,x:m('x'),z:m('z'),margen,an:t.an,motor:m('motor'),H:m('H'),delta:m('delta'),disH:r('H'),disD:r('delta')})
  }
 }
}
console.log(JSON.stringify({total:todos.length,cruces},(k,v)=>typeof v==='number'?+v.toFixed(3):v,2))
