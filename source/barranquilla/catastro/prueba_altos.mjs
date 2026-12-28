// Node 20+ con la raíz del juego ya parcheada.
import assert from 'node:assert/strict'
import {readFileSync, readdirSync} from 'node:fs'
import {resolve} from 'node:path'
import {pathToFileURL} from 'node:url'
import {gunzipSync} from 'node:zlib'
const raiz=process.argv[2]?pathToFileURL(resolve(process.argv[2])+'/'):new URL('../../../',import.meta.url)
const dir=new URL('dist/barranquilla/',raiz),datos=new URL('datos/',dir)
const cargarJS=n=>import(new URL(n+'.js',dir))
const {cargar,lotes}=await cargarJS('geografia')
const {ocupaEdificio,silueta}=await cargarJS('retranqueos')
const {instalarTerreno,cota}=await cargarJS('terreno')
const leer=n=>JSON.parse(gunzipSync(readFileSync(new URL(n+'.bin',datos))))
instalarTerreno(leer('terreno'))
const tabla=leer('pisos_altos')
assert.equal(Object.keys(tabla).length,16)
assert.equal(tabla[697240430],13)
assert.equal(tabla[696639467],9)
assert.equal(tabla[684803947],undefined)
for(const id of [684803946,684803948])assert.equal(tabla[id],11)
for(const id of [1463463000,1463463001,1463463002])assert.equal(tabla[id],10)
globalThis.BAQ_DATOS=Object.fromEntries(readdirSync(datos).filter(f=>f.endsWith('.bin')&&!f.startsWith('miniaturas'))
 .map(f=>[f.slice(0,-4),readFileSync(new URL(f,datos)).toString('base64')]))
const red=await cargar(()=>{})
delete globalThis.BAQ_DATOS
const T=await import(new URL('../three.module.min.js',dir))
const {crearFachadas}=await cargarJS('fachadas')
const ctx=new Proxy({measureText:s=>({width:String(s).length*7})},{get:(o,k)=>o[k]??(()=>ctx)})
globalThis.document={createElement:()=>({getContext:()=>ctx})}
const fachadas=crearFachadas(T)
let edificios=0, mallas=0, cubiertas=0, pruebas=0
const vistos=new Set()
function cubierta(b,detalle){
 const grupo=fachadas.crear([b],detalle)
 const techo=cota(b.x,b.z)+(b.y||0)+b.h
 const p=b.huella, nodos=new Set()
 let area=0,suma=0,interior
 for(let i=0;i<p.length;i+=2){
  const j=(i+2)%p.length
  area+=(p[i+1]*p[j]-p[i]*p[j+1])/2
  nodos.add(p[i]+' '+p[i+1])
 }
 assert(area>0)
 grupo.traverse(m=>{
  if(!m.isMesh)return
  mallas++
  const pos=m.geometry.attributes.position,ind=m.geometry.index?.array
  assert(pos.array.every(Number.isFinite))
  if(!ind)return
  const valida=i=>Math.abs(pos.getY(i)-techo)<.001&&nodos.has(pos.getX(i)+' '+pos.getZ(i))
  for(let j=0;j<ind.length;j+=3){
   const i=ind[j],k=ind[j+1],l=ind[j+2]
   if(!valida(i)||!valida(k)||!valida(l))continue
   const v=(pos.getZ(k)-pos.getZ(i))*(pos.getX(l)-pos.getX(i))-(pos.getX(k)-pos.getX(i))*(pos.getZ(l)-pos.getZ(i))
   assert(v>0)
   suma+=v/2
   if(!interior||v>interior[2])interior=[(pos.getX(k)+pos.getX(i)+pos.getX(l))/3,(pos.getZ(k)+pos.getZ(i)+pos.getZ(l))/3,v]
  }
 })
 assert(Math.abs(suma-area)<.005,`Cubierta ${b.osm} de ${suma} frente a ${area} m²`)
 const [x,z]=interior
 assert(ocupaEdificio(b,x,z,0,b.h-.01)&&!ocupaEdificio(b,x,z,0,b.h+.01))
 cubiertas++
}
for(const m of red.manzanas.values()){
 const activos=lotes(m)
 const previos=lotes({...m,pisosAltos:null})
 assert.equal(activos.length,previos.length)
 for(const [i,b]of activos.entries()){
  edificios++
  const antes=previos[i]
  assert.equal(b.osm,antes.osm)
  const n=tabla[b.osm]
  if(!n){
   assert.equal(b.h,antes.h)
   assert.equal(b.pisos,antes.pisos)
   continue
  }
  assert(!vistos.has(b.osm)&&!antes.pisos&&!antes.ficha?.altura)
  vistos.add(b.osm)
  assert(!b.especial&&!b.perfil&&!b.retranqueos&&!b.huecos&&!b.censo&&!b.parcela)
  assert(n>=5&&Number.isInteger(n))
  assert.equal(b.pisos,n)
  assert.equal(b.tipo,'torre')
  assert.equal(b.h,n*3.12)
  assert(b.h>=antes.h+6)
  for(const k of ['x','z','w','d','a','huella','frente','materiales'])assert.deepEqual(b[k],antes[k])
  for(const lejos of [true,false]){
   const r=lotes(m,lejos,true).filter(q=>q.osm===b.osm)
   assert.equal(r.length,1)
   assert.equal(silueta(r[0])[0].h,b.h)
   cubierta(b,!lejos)
   pruebas++
  }
 }
}
assert.equal(vistos.size,Object.keys(tabla).length)
console.log({edificios,alturas: vistos.size,pruebas,mallas,cubiertas})
