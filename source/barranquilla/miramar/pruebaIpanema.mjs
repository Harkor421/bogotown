// node --experimental-default-type=module source/barranquilla/miramar/pruebaIpanema.mjs dist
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
const {pisoIpanema,bordeIpanema,visitasIpanema}=await src('ipanema.js')
const {ocupaEdificio}=await src('retranqueos.js')

const piezas=[-15004,-14004].flatMap(k=>lotes(red.manzanas.get(k)).filter(b=>b.ipanema))
assert.equal(piezas.length,2)
const {abs,hypot,min,max,cos,sin,atan2}=Math
const uv=(u,v)=>[-3589.4908849-.8906199*u+.45474849*v,-915.70112414-.45474849*u-.8906199*v]
const area=p=>{
 let A=0
 for(let i=0;i<p.length;i+=2){
  const j=(i+2)%p.length
  A+=p[j]*p[i+1]-p[i]*p[j+1]
 }
 return A/2
}
assert.deepEqual(piezas.map(b=>b.planta310).sort(),[23712,23713])
assert.deepEqual(piezas.flatMap(b=>b.viviendas305).sort(),Array.from({length:6},(_,j)=>217231+j))
for(const b of piezas){
 assert(abs(area(b.huella)-186.65)<.33)
 assert.equal(b.huella.length,28)
 assert.equal(b.pisos,2)
 assert.equal(b.h,6.24)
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
 assert.equal(dibujos,1)
 assert(total>(detalle?12000:2400)&&total<(detalle?16400:3900))
 triangulos.push(total)
}
const puntos=[]
const unidades=Array.from({length:6},(_,i)=>'ipanema-casa-'+(i+1))
for(const id of [...new Set([...visitasIpanema,...unidades]),'osm_-15004_674278658','osm_-14004_674278660']){
 const v=red.residencias.get(id)||visita(red,id)
 assert(v?.aPie&&v.n.includes('Ipanema'),id)
 const {x,z,a,elevacion}=v
 mundo.actualizar({...v,tipo:'pie',y:0},cam,0,true)
 const bloqueo=mundo.bloqueo(x,z,.74,0,'pie')
 const ojo=new T.Vector3(x,cota(x,z)+1.6+pisoIpanema(x,z),z)
 const dir=new T.Vector3(sin(a),.05-elevacion,-cos(a)).normalize()
 const hit=new T.Raycaster(ojo,dir,.13,85).intersectObject(conjunto,true)[0]
 assert(!bloqueo,id+' llegada obstruida')
 assert(hit&&hit.distance>4&&hit.distance<32,id+' sin blanco visible')
 puntos.push([id,+hit.distance.toFixed(2)])
}
const v=visita(red,visitasIpanema[0])
mundo.actualizar({...v,tipo:'pie',y:0},cam,0,true)
const puertas=[]
for(const b of piezas){
 const s=b.ipanema,p=b.huella
 for(const j of s>0?[13,9,5]:[10,6,2]){
  const i=j*2,k=(i+2)%p.length,dx=p[k]-p[i],dz=p[k+1]-p[i+1],L=hypot(dx,dz)
  const m=s===1?.656:L-.656
  const punto=t=>[p[i]+(m*dx-t*dz)/L,p[i+1]+(m*dz+t*dx)/L]
  puertas.push(punto(.48))
  const pie={tipo:'pie',x:v.x,z:v.z,y:0,v:0,salto:0,suelo:()=>0}
  let maxEscalon=0
  for(const [x,z] of [uv(1.15,16.28),uv(.6,12.42),punto(4.44),punto(.48)]){
   pie.a=atan2(x-pie.x,pie.z-z)
   const d=hypot(pie.x-x,pie.z-z),n=Math.ceil(d/.05)
   for(let i=0;i<n;i++){
    const q=cota(pie.x,pie.z)+pisoIpanema(pie.x,pie.z)
    mover(pie,d/(3.25*n),{KeyW:1},mundo,{choque:()=>false},()=>{})
    maxEscalon=max(maxEscalon,abs(q-cota(pie.x,pie.z)-pisoIpanema(pie.x,pie.z)))
   }
   assert(hypot(pie.x-x,pie.z-z)<.01,'Paso cerrado '+[s,j,x,z,pie.x,pie.z])
  }
  assert(maxEscalon<.245)
  assert(ocupaEdificio(b,...punto(.18),.35,0))
 }
}
assert(bordeIpanema(...uv(5.97,15.09),.33,0))
assert(bordeIpanema(...uv(-3.8,16.17),.33,0))
assert(!bordeIpanema(...uv(.75,16.28),.94,0))
let pasos=0
const s=red.segmentos[97410]
assert.equal(s.an,4.3)
for(let j=0;j<=s.l;j+=.08)for(const d of [-1.15,0,1.15]){
 const x=s.a.x+s.dx*j-s.dz*d,z=s.a.z+s.dz*j+s.dx*d
 assert.equal(pisoIpanema(x,z),0)
 assert(!bordeIpanema(x,z,1,0))
 assert(!piezas.some(b=>ocupaEdificio(b,x,z,1,0)))
 pasos++
}
F.liberar()
console.log({puntos,triangulos,pasos,viviendas:puertas.length})
