// node source/barranquilla/prueba_plaza.mjs /ruta/a/dist
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {resolve} from 'node:path'
import {pathToFileURL} from 'node:url'
const base=resolve(process.argv[2]||'dist','barranquilla')
const src=p=>import(pathToFileURL(resolve(base,p)))
const {cargar,archivo,lotes}=await src('geografia.js')
const {instalarTerreno,cota}=await src('terreno.js')
const {alzadoPlaza}=await src('miramarPlaza.js')
const {ocupa}=await src('huellas.js')
const {visita,codigo}=await src('visita.js')
globalThis.fetch=async path=>new Response(readFileSync(resolve(base,path)))
instalarTerreno(await archivo('terreno'))
const red=await cargar(()=>{})
const vias=red.segmentos.filter(({a})=>Math.hypot(a.x+4495,a.z+770)<295)
const formas=[...red.manzanas.values()].filter(m=>Math.abs(m.i+18)<3&&Math.abs(m.j+3)<3)
 .flatMap(m=>lotes(m)).filter(b=>b.huella&&Math.hypot(b.x+4495,b.z+770)<211)
const plaza=formas.filter(b=>b.plazaMiramar)
assert.equal(plaza.length,3)
function margen(X,Z){
 let M=Infinity
 for(const {a,b,an} of vias){
  const U=b.x-a.x,V=b.z-a.z,k=Math.max(0,Math.min(1,((X-a.x)*U+(Z-a.z)*V)/(U*U+V*V||1)))
  M=Math.min(M,Math.hypot(X-a.x-k*U,Z-a.z-k*V)-an/2)
 }
 return M
}
const planos=new Set()
for(const b of plaza){
 const k=b.osm===1577244812?-18004:-18003,id=codigo(k,b)
 const perfil=lotes(red.manzanas.get(k),true,true).find(q=>q.osm===b.osm)
 assert.equal(perfil.h,b.h)
 assert.equal(perfil.pisos,b.pisos)
 const r=visita(red,id)
 assert(r.aPie)
 const distancia=margen(r.x,r.z)
 assert.ok(distancia>.75)
 for(const c of formas)assert.ok(!ocupa(c.huella,r.x,r.z,.78))
 const cy=cota(b.x,b.z)+b.y
 planos.add(cy.toFixed(3))
 let A=0
 for(let j=0;j<b.huella.length;j+=2){
  const t=(j+2)%b.huella.length
  A+=(b.huella[j]*b.huella[t+1]-b.huella[t]*b.huella[j+1])/2
 }
 assert(A<0)
 console.log(id,{pisos:b.pisos,h:b.h,area:+(-A).toFixed(2),x:r.x,z:r.z,a:+r.a.toFixed(5),e:r.elevacion,margenVia:+distancia.toFixed(2)})
 for(const detalle of [false,true]){
  let n=0,cubierta=0
  const avisos=[]
  const marco=(a,b,c,d)=>assert.ok(Math.abs(Math.hypot(c,d)-1)<1e-6)
  const plano=(...p)=>{assert.ok(p.every(Number.isFinite));n+=2}
  const caja=(...p)=>{
   assert.ok(p.slice(0,8).every(Number.isFinite))
   const [u,y,d,w,h,f]=p
   assert.ok(w>0&&h>0&&f>0)
   n+=p[8]?12:10
  }
  const techo=pieza=>{assert.equal(pieza.huella,b.huella);n+=pieza.huella.length/2-2;cubierta++}
  alzadoPlaza(b,detalle,marco,plano,caja,techo,cy,avisos)
  assert.equal(cubierta,1)
  console.log(' ',detalle?'cerca':'lejos',n,avisos.map(v=>v.nombre).join(' · '))
 }
}
assert.equal(planos.size,1)
let muestras=0
for(let x=-4528.11;x<-4455;x+=.35)for(let z=-802.22;z<-737;z+=.35){
 const edificios=plaza.filter(b=>ocupa(b.huella,x,z,0))
 assert.ok(edificios.length<2,'solape '+x+' '+z)
 if(edificios.length){
  for(const f of formas)if(!f.plazaMiramar)assert.ok(!ocupa(f.huella,x,z,0),'otro edificio sobre '+x+' '+z)
  muestras++
 }
}
assert(!plaza.some(b=>ocupa(b.huella,-4495.24,-756.32,1)))
console.log(muestras,'muestras interiores sin solapamiento. Patio central libre. Cota compartida',...planos)
