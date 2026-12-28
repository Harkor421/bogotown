import fs from 'node:fs'
import assert from 'node:assert/strict'
const {paraderos,tipoPalma}=await import(process.argv[2]+'/paraderos.js')
const {paradas,tiposHoja}=await import(process.argv[2]+'/puntosParadero.js')
const path=process.argv[2]+'/'
const {cargar,lotes}=await import(path+'geografia.js')
globalThis.fetch=async url=>new Response(fs.readFileSync(path+'datos/'+String(url).split('/').pop()))
const r=await cargar(()=>{})
const mobiliario=fs.readFileSync(path+'mobiliario.js','utf8').replaceAll("from './","from '"+path).replace("from '../three","from '"+path+"../three").replace('function limites(','export function limites(')
fs.writeFileSync('testLocal.mjs',mobiliario)
const {limites}=await import('./testLocal.mjs')
const {floor,hypot}=Math
const sim={cuadro(){},caja(){},barra(){}}
let n=0,delta=0,max=0,F=0,B=0,P=0
const sal=[]
const K=new Set(paradas.map(([,x,z])=>floor(x/2560)*1000+floor(z/2560)))
for(const k of K){
 const i=Math.round(k/1000),j=k-i*1000
 const libre=limites(r,i,j,lotes(r.manzanas.get(k)),r.calles.get(k)||[])
 const usados=[]
 const reservar=(x,z,d,a)=>{
  if(!libre(x,z,a)||usados.some(([u,v,p])=>hypot(x-u,z-v)<d+p))return false
  usados.push([x,z,d]);return true
 }
 paraderos(k,r,libre,reservar,sim,sim,()=>{},(id,q)=>{
  const {x,z,dx,dz,f,ancho,fondo}=q
  const [,X,Z,flags,name,ref]=paradas.find(a=>a[0]===id)
  const d=hypot(x-X/10,z-Z/10)
  assert(d<=1.751&&(f&~flags)===0)
  assert(!sal.some(a=>hypot(a.x-x,a.z-z)<1.2))
  sal.push({id,...q,name,ref})
  n++;if(d>.001)delta++
  max=Math.max(max,d)
  if(f&1)F++;if(f&2)B++;if(f&4)P++
 })
}
for(const [,x,z,p]of tiposHoja)assert(tipoPalma(x*.1,z*.1,!p)===!!p)
console.log({n,delta,max,F,B,P,tipos:tiposHoja.length})
console.log(sal.filter(q=>q.f===7&&q.escala===1).map(q=>q.id+' '+q.name+' '+q.ref).slice(0,10))
fs.writeFileSync('implantacion.json',JSON.stringify(sal))
