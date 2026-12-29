// node --experimental-default-type=module source/barranquilla/miramar/pruebaVillaMarisol.mjs dist
import {resolve} from 'node:path'
import {pathToFileURL} from 'node:url'
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const base=resolve(process.argv[2]||'dist','barranquilla')
const src=f=>import(pathToFileURL(resolve(base,f)))
const T=await src('../three.module.min.js'),{archivo,cargar,lotes}=await src('geografia.js')
const {cota,instalarTerreno}=await src('terreno.js'),{entorno}=await src('entorno.js')
const {crearFachadas}=await src('fachadas.js'),{visita}=await src('visita.js')
globalThis.fetch=async url=>new Response(readFileSync(resolve(base,url)))
function lienzo(){
 const c={width:390,height:390,clientWidth:900,clientHeight:620,replaceChildren(){},append(){}},grad={addColorStop(){}}
 const g=new Proxy({canvas:c,createLinearGradient:()=>grad,createRadialGradient:()=>grad,createPattern:()=>grad,measureText:t=>({width:t.length*10}),
  createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)})},{get:(a,b)=>a[b]??(()=>{})})
 c.getContext=()=>g;return c
}
globalThis.document={createElement:lienzo}
instalarTerreno(await archivo('terreno'))
const red=await cargar(()=>{}),escena=new T.Scene(),cam=new T.PerspectiveCamera()
const mundo=entorno(escena,red,0)
const {mover}=await src('dinamica.js')
const {pisoMarisol,bordeMarisol,visitasMarisol}=await src('villaMarisol.js')
const {ocupaEdificio}=await src('retranqueos.js')
const piezas=lotes(red.manzanas.get(-15004)).filter(b=>b.marisol)
assert.equal(piezas.length,4)
const {abs,hypot,min,max,cos,sin,atan2}=Math
const uv=(u,v)=>[-3726.1-.90704989*u+.42102316*v,-983.9-.42102316*u-.90704989*v]
const area=p=>{
 let A=0
 for(let i=0;i<p.length;i+=2){
  const j=(i+2)%p.length
  A+=p[j]*p[i+1]-p[i]*p[j+1]
 }
 return A/2
}
assert.deepEqual(piezas.map(b=>b.planta310).sort(),[23984,23985,24112,24113])
assert.deepEqual(piezas.flatMap(b=>b.viviendas305).sort(),Array.from({length:8},(_,j)=>220921+j))
for(const b of piezas){
 assert(abs(area(b.huella)-180)<1)
 assert.equal(b.pisos,2)
 assert.equal(b.h,6.24)
 for(const h of b.bajosMarisol)assert(area(h)>61&&area(h)<84)
}
const F=crearFachadas(T),triangulos=[]
let conjunto
for(const detalle of [true,false]){
 const modelo=F.crear(piezas,detalle)
 modelo.updateMatrixWorld(true)
 if(detalle)conjunto=modelo
 let total=0,dibujos=0
 modelo.traverse(o=>{
  if(!o.isMesh)return
  dibujos++
  const g=o.geometry,n=g.attributes.position.count
  for(const a of Object.values(g.attributes))assert(a.array.every(Number.isFinite))
  if(g.index)assert(g.index.array.every(i=>i<n&&i>=0))
  total+=(g.index?.count||n)/3
 })
 assert.equal(dibujos,2)
 assert(total>(detalle?12000:4500)&&total<(detalle?15500:6400))
 triangulos.push(total)
}
const puntos=[]
const unidades=Array.from({length:8},(_,i)=>'villa-marisol-casa-'+(i+1))
for(const id of [...new Set([...visitasMarisol,...unidades]),...piezas.map(b=>'osm_-15004_'+b.osm),'residencia-1244655650']){
 const v=red.residencias.get(id)||visita(red,id)
 assert(v?.aPie&&v.n.includes('Villa Marisol'),id)
 const {x,z,a,elevacion}=v
 mundo.actualizar({...v,tipo:'pie',y:0},cam,0,true)
 const bloqueo=mundo.bloqueo(x,z,.74,0,'pie')
 const ojo=new T.Vector3(x,cota(x,z)+1.6+pisoMarisol(x,z),z)
 const dir=new T.Vector3(sin(a),.05-elevacion,-cos(a)).normalize()
 const hit=new T.Raycaster(ojo,dir,.13,85).intersectObject(conjunto,true)[0]
 assert(!bloqueo,id+' llegada obstruida')
 assert(hit&&hit.distance>(v.unidad48?3:5)&&hit.distance<(v.unidad48?8:16),id+' sin blanco visible')
 puntos.push([id,+hit.distance.toFixed(2)])
}
const v=visita(red,visitasMarisol[0])
mundo.actualizar({...v,tipo:'pie',y:0},cam,0,true)
for(const s of [-1,1]){
 const pie={tipo:'pie',x:v.x,z:v.z,y:0,v:0,salto:0,suelo:()=>0}
 let maxEscalon=0
 for(const [u,t] of [[3.1,14.65],[3.05,12.43],[.61,12.43],[.61,10.69],[s*13.22,10.69],[s*13.22,7.6],[s*13.22,-7.5]]){
  const [x,z]=uv(u,t)
  pie.a=Math.atan2(x-pie.x,pie.z-z)
  const d=hypot(pie.x-x,pie.z-z),n=Math.ceil(d/.05)
  for(let j=0;j<n;j++){
   const q=cota(pie.x,pie.z)+pisoMarisol(pie.x,pie.z)
   mover(pie,d/(3.25*n),{KeyW:1},mundo,{choque:()=>false},()=>{})
   maxEscalon=max(maxEscalon,abs(q-cota(pie.x,pie.z)-pisoMarisol(pie.x,pie.z)))
  }
  assert(hypot(pie.x-x,pie.z-z)<.01,'Paso cerrado '+[u,t,x,z,pie.x,pie.z])
 }
 assert(maxEscalon<.24)
}
assert(bordeMarisol(...uv(5.6,14.61),.33,0))
assert(bordeMarisol(...uv(11.12,5.98),.33,0))
assert(!bordeMarisol(...uv(3.07,14.71),.44,0))
let pasos=0
for(const s of [red.segmentos[42416],red.segmentos[42417]]){
 for(let j=0;j<=s.l;j+=.08)for(const d of [-1.92,0,1.92]){
  const x=s.a.x+s.dx*j-s.dz*d,z=s.a.z+s.dz*j+s.dx*d
  assert.equal(pisoMarisol(x,z),0)
  assert(!bordeMarisol(x,z,1,0))
  assert(!piezas.some(b=>ocupaEdificio(b,x,z,1,0)))
  pasos++
 }
}
F.liberar()
console.log({puntos,triangulos,pasos})
