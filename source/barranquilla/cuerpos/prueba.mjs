// Ejecutar desde la raíz con node source/barranquilla/cuerpos/prueba.mjs
import assert from 'node:assert/strict'
import {readFileSync,readdirSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../../../dist/three.module.min.js'
import {cargar,lotes} from '../../../dist/barranquilla/geografia.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {silueta,ocupaEdificio} from '../../../dist/barranquilla/retranqueos.js'
import {ocupa} from '../../../dist/barranquilla/huellas.js'
import {crearFachadas} from '../../../dist/barranquilla/fachadas.js'
const d=new URL('../../../dist/barranquilla/datos/',import.meta.url)
const leer=n=>JSON.parse(gunzipSync(readFileSync(new URL(n+'.bin',d))))
globalThis.BAQ_DATOS=Object.fromEntries(readdirSync(d).filter(f=>f.endsWith('.bin')&&!f.startsWith('miniaturas')).map(f=>
 [f.slice(0,-4),readFileSync(new URL(f,d)).toString('base64')]))
instalarTerreno(leer('terreno'))
const red=await cargar(()=>{}),tabla=leer('cuerpos')
const contexto=new Proxy({measureText:s=>({width:7*s.length})},{get:(o,k)=>o[k]??(()=>contexto)})
globalThis.document={createElement:()=>({getContext:()=>contexto})}
const fachadas=crearFachadas(T)
const vistos=new Set()
let nuevos=0,plantas=0,anillos=0,cubiertas=0,terrazas=0,campos=0
function area(p){
 let a=0
 for(let j=0;j<p.length;j+=2){
  const k=(j+2)%p.length
  a+=p[j+1]*p[k]-p[j]*p[k+1]
 }
 return .5*a
}
function comprobar(b,detalle){
 const modelo=fachadas.crear([b],detalle)
 const niveles=[{h:b.retranqueos?.[0]?.y||b.h,anillos:[b.huella]},...b.retranqueos||[]]
 for(const [k,t] of niveles.entries())for(const p of t.anillos){
  const y=cota(b.x,b.z)+(b.y||0)+t.h
  const borde=new Set()
  for(let j=0;j<p.length;j+=2)borde.add(p[j]+' '+p[j+1])
  let suma=0
  modelo.traverse(m=>{
   if(!m.isMesh)return
   const pos=m.geometry.attributes.position,ii=m.geometry.index?.array
   assert(pos.array.every(Number.isFinite))
   if(!ii)return
   const ok=i=>Math.abs(pos.getY(i)-y)<.0006&&borde.has(pos.getX(i)+' '+pos.getZ(i))
   for(let j=0;j<ii.length;j+=3){
    const [a,c,d]=[ii[j],ii[j+1],ii[j+2]]
    if(!ok(a)||!ok(c)||!ok(d))continue
    const v=(pos.getZ(c)-pos.getZ(a))*(pos.getX(d)-pos.getX(a))-(pos.getX(c)-pos.getX(a))*(pos.getZ(d)-pos.getZ(a))
    assert(v>0)
    suma+=v/2
    if(v>.01){
     const x=(pos.getX(a)+pos.getX(c)+pos.getX(d))/3,z=(pos.getZ(a)+pos.getZ(c)+pos.getZ(d))/3
     assert.ok(ocupaEdificio(b,x,z,0,t.h-.01))
    }
   }
  })
  assert.ok(Math.abs(suma-area(p))<.005,b.osm+' cuerpo '+k+' cubre '+suma+' de '+area(p))
  cubiertas++
 }
}
for(const m of red.manzanas.values()){
 const ahora=lotes(m)
 if(!ahora.some(b=>tabla[b.osm]))continue
 const anterior=lotes({...m,cuerpos:null})
 assert.equal(ahora.length,anterior.length)
 for(const [i,b] of ahora.entries()){
  const valores=tabla[b.osm]
  if(!valores)continue
  const antes=anterior[i]
  assert(!vistos.has(b.osm)&&!m.perfiles?.[b.osm]&&!b.sucursal&&!b.perfil&&!b.ficha?.pisos&&!b.ficha?.altura)
  vistos.add(b.osm)
  for(const k of ['osm','x','z','huella','frente','w','d','a','numeracion','materiales'])assert.deepEqual(b[k],antes[k])
  assert.equal(antes.pisos||0,valores[1])
  assert.equal(b.pisos,valores[0])
  assert.equal(b.h,3.12*b.pisos)
  if(!antes.pisos)nuevos++
  else assert.equal(antes.h,b.h)
  if(b.numeracion)campos++
  let nivel=1,apoyo=[b.huella]
  if(b.retranqueos)terrazas++
  for(const t of b.retranqueos||[]){
   assert(t.desde>nivel&&t.hasta>=t.desde&&t.hasta<=b.pisos)
   plantas++
   for(const p of t.anillos){
    assert(area(p)>7.94)
    for(let j=0;j<p.length;j+=2)assert(apoyo.some(g=>ocupa(g,p[j],p[j+1],.003)))
    anillos++
   }
   nivel=t.hasta;apoyo=t.anillos
  }
  assert.equal(silueta(b).length,1+valores.slice(2).reduce((n,t)=>n+t.length-1,0))
  assert.ok(!ocupaEdificio(b,b.x,b.z,0,b.h+.01))
  comprobar(b,false)
  comprobar(b,true)
 }
}
assert.equal(vistos.size,Object.keys(tabla).length)
assert.deepEqual([vistos.size,nuevos,terrazas,plantas,anillos],[1073,1001,148,150,156])
assert.equal(cubiertas,2*(vistos.size+anillos))
console.log({lotes:vistos.size,nuevos,terrazas,plantas,anillos,cubiertas,conNumeracion:campos})
