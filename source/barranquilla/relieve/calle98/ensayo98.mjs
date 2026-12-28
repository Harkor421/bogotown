import fs from 'node:fs'
import path from 'node:path'
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {fileURLToPath} from 'node:url'
const propio=fileURLToPath(new URL('.',import.meta.url))
const D=path.resolve(process.argv[2]||path.resolve(propio,'../../../../dist/barranquilla'))
const {archivo,cargar,celdas,lotes}=await import(D+'/geografia.js')
const {instalarTerreno,cota,rasante}=await import(D+'/terreno.js')
globalThis.fetch=async f=>new Response(fs.readFileSync(path.resolve(D,f)))
const red=await cargar(()=>{})
const base=await archivo('terreno')
const {sin,cos,hypot,atan2,min,max,abs,round}=Math
import {ajuste98 as ajuste,verticesCalle98} from './corredor98.mjs'
const filas=verticesCalle98()
assert.equal(filas.length,3431)
for(const [x,z] of filas)assert(!red.agua(x,z))
for(const [x,z] of base.terrazas)for(const i of [-8,0,8])for(const j of [-8,0,8])assert.equal(ajuste(x+i,z+j),0)
const corr=base.corredor.filter(([x,z])=>!ajuste(x,z))
const vieja={...base,corredor:corr},nueva={...base,corredor:[...corr,...filas]}
const muestras=[]
for(const s of red.segmentos){
 if(s.clase<1||s.clase>4||hypot(s.a.x+3199,s.a.z+1134)>440+s.l)continue
 const N=Math.ceil(s.l/2)
 for(let k=0;k<=N;k++){
 const t=k*s.l/N,x=s.a.x+t*s.dx,z=s.a.z+t*s.dz
 if(!ajuste(x,z)&&!ajuste(x+14,z+14)&&!ajuste(x+14,z-14)&&!ajuste(x-14,z+14)&&!ajuste(x-14,z-14))continue
 muestras.push({via:s.nombre||'accesos',id:s.id,a:atan2(s.dx,-s.dz),x,z})
 }
}
const medir=d=>{
 instalarTerreno(d)
 const p=muestras.map(({x,z,a})=>[cota(x,z),100*rasante(x,z,a,9),100*rasante(x,z,a,2),100*rasante(x,z,a+Math.PI/2,3),100*(rasante(x+2*sin(a),z-2*cos(a),a,2)-rasante(x-2*sin(a),z+2*cos(a),a,2))])
 return p
}
const u=medir(vieja),v=medir(nueva),vias={}
for(const [i,{via,id,x,z}] of muestras.entries()){
 const p=vias[via]??={id:new Set(),n:0,antes:[0,0,0,0],despues:[0,0,0,0],delta:[0,0,0,0]}
 p.id.add(id);p.n++
 for(let k=0;k<4;k++){
  p.antes[k]=max(p.antes[k],abs(u[i][k+1]))
  p.despues[k]=max(p.despues[k],abs(v[i][k+1]))
  p.delta[k]=max(p.delta[k],abs(v[i][k+1]-u[i][k+1]))
 }
}
for(const g of Object.values(vias))g.id=[...g.id]
const leer=n=>JSON.parse(fs.readFileSync(path.join(propio,n+'.json')))
const controles=leer('cruces').cruces.filter(q=>q.disD<.8&&ajuste(q.x,q.z))
const perfil=leer('perfil')
const testigos=leer('testigos')
const edificios=[]
celdas(-3199,-1134,540,k=>{
 for(const b of lotes(red.manzanas.get(k))){
  if(!b.huella||hypot(b.x+3199,b.z+1134)>370+b.w+b.d)continue
  edificios.push(b)
 }
})
function revisar(){
 const reflejos=controles.map(t=>cota(t.x,t.z))
 const puntos=testigos.map(([,id,x,z])=>cota(x,z))
 const r=edificios.map(b=>{
  const p=b.huella,h=cota(b.x,b.z)
  let lo=h,hi=h
  for(let i=0;i<p.length;i+=2){
   const y=cota(p[i],p[i+1]);lo=min(lo,y);hi=max(hi,y)
  }
  return [h,h-lo,hi-h,hi-h>b.h-1.4]
 })
 const alturas=perfil.map(t=>cota(t.x,t.z))
 return {reflejos,puntos,r,alturas}
}
instalarTerreno(vieja)
const a=revisar()
instalarTerreno(nueva)
const b=revisar()
for(const [i,t] of controles.entries()){
 t.ajuste=b.reflejos[i]-a.reflejos[i];t.residuo=t.delta+t.ajuste
}
for(const [i,t] of perfil.entries())t.prueba=b.alturas[i]
const puntos=testigos.map(([tipo,id,x,z,h],i)=>({tipo,id,x,z,h,antes:a.puntos[i],despues:b.puntos[i]}))
assert.deepEqual(a.puntos,b.puntos)
const viviendas={examinadas:edificios.length,cotaAlterada:a.r.filter((q,i)=>abs(q[0]-b.r[i][0])>.001).length,
 antes:a.r.filter(q=>q[3]).length,despues:b.r.filter(q=>q[3]).length,
 nuevos:edificios.map((q,i)=>!a.r[i][3]&&b.r[i][3]?[q.osm||q.catastro,q.x,q.z,q.h,a.r[i][2],b.r[i][2]]:null).filter(Boolean)}
assert(abs(vias['Carrera 51'].antes[0]-vias['Carrera 51'].despues[0])<.01)
assert.equal(controles.filter(t=>t.margen===5.5&&t.via==='Calle 98'&&abs(t.residuo)<2).length,2)
const sha256= createHash('sha256').update(fs.readFileSync(path.join(D,'datos/terreno.bin'))).digest('hex')
console.log(JSON.stringify({sha256,vertices:filas.length,n:muestras.length,vias,controles,perfil,puntos,viviendas},(k,v)=>typeof v==='number'?+v.toFixed(4):v,2))
