// Comprueba todas las claves y accesos con el grafo que realmente carga el juego.
import assert from 'node:assert/strict'
import {readFileSync,readdirSync} from 'node:fs'
import {lotes,cargar,lugares} from '../../../dist/barranquilla/geografia.js'
import {porDireccion,porCenso,llegadaDireccion,claveDireccion,numeroVisible} from '../../../dist/barranquilla/direcciones.js'
import {codigo} from '../../../dist/barranquilla/visita.js'
import {porLugar} from '../../../dist/barranquilla/sucursales.js'
import {detalleCasa} from '../../../dist/barranquilla/casas.js'
import {edificioCentro} from '../../../dist/barranquilla/frentesCentro.js'
import {alturaBarrioAbajo} from '../../../dist/barranquilla/barrioAbajo.js'
import {alturaRosario} from '../../../dist/barranquilla/rosario.js'
const dir=new URL('../../../dist/barranquilla/datos/',import.meta.url)
globalThis.BAQ_DATOS=Object.fromEntries(readdirSync(dir).filter(f=>f.endsWith('.bin')).map(f=>[f.slice(0,-4),readFileSync(new URL(f,dir)).toString('base64')]))
const red=await cargar(()=>{})
delete globalThis.BAQ_DATOS
for(const dir of ['Cra. 53 No. 48-154','Carrera 53 #48-154','Kr 53 48 154'])assert.equal(claveDireccion(dir),'KR 53 48-154')
for(const mal of ['Calle 22','40','KR 54 47-73 local 2','Calle 53 #50-14','Calle 1 #999-999','KR1 __proto__'])assert.equal(porDireccion(red,mal),undefined)
let inscritas=0
function inscribir(u,y,d,n,paso){assert.ok(Number.isFinite(u+y+d+paso)&&paso*n.length<=.611&&n.length>=3);inscritas++}
let vias=0,accesos=0,nucleo=0,comerciales=0,casas=0,placas=0,detallados=0
const muestra=new Map(),nada=()=>{},situar=process.argv.includes('--coordenadas')
for(const [eje,tabla] of Object.entries(red.numeracion))for(const n in tabla){
 const k=eje+' '+n
 const q=porDireccion(red,numeroVisible(k))
 assert.equal(q?.clave,k)
 const p=llegadaDireccion(red,q)
 assert.ok(p&&Math.hypot(p.x-q.x,p.z-q.z)<38.15&&Number.isFinite(p.a),k)
 vias++
}
for(const num of red.censo.keys()){
 const q=porCenso(red,num)
 const p=llegadaDireccion(red,q)
 assert.ok(Number.isFinite(p.a+p.x+p.z))
 assert.equal(porDireccion(red,q.clave).x,q.x)
 assert.equal(porDireccion(red,q.clave).z,q.z)
 if(q.rotulo)assert.equal(red.numeros.get(q.rotulo)[6],num)
}
for(const [k,m] of red.manzanas)for(const b of lotes(m)){
 const {osm:id,frente:j,huella:p,ficha:f,materiales:r}=b
 if(edificioCentro(id)||alturaBarrioAbajo(id)||alturaRosario(id))detallados++
 if(m.nucleo?.[id]){
  assert.ok(!m.unidades[id]&&!m.bajos[id]&&!m.pisos[id]&&!m.perfiles[id]&&!f?.altura&&!f?.pisos)
  assert.equal(b.h,3.12*m.nucleo[id]);nucleo++
 }
 const a=j*2,c=(a+2)%p.length,l=Math.hypot(p[a]-p[c],p[a+1]-p[c+1])
 if(b.numeracion){
  const q=b.numeracion
  assert.equal(q[0],id);assert.equal(q[1],j)
  assert.ok(!f?.nombre&&q[4]>0&&q[4]/10<l)
  const loc=porDireccion(red,q[2])
  const t=q[4]*.1/l
  assert.ok(Math.hypot(p[a]*(1-t)+p[c]*t-loc.x,p[a+1]*(1-t)+p[c+1]*t-loc.z)<=1.86)
  accesos++
  if(b.censo){assert.equal(b.censo[8],id);assert.equal(q[5],1);comerciales++}
 }
 if(b.tipo!=='casa'||f?.nombre||edificioCentro(id)||alturaBarrioAbajo(id)||alturaRosario(id)||b.parcela)continue
 const pisos=b.pisos||Math.max(1,Math.round(b.h/3.2))
 const pared=f?.material==='brick'||r?.[2]===5&&r?.[4]===1||f?.material==='metal'?25:1
 if(detalleCasa(b,l,pisos,b.h/pisos,nada,nada,0xffffff,pared,inscribir)){
  casas++
  if(situar)console.log(JSON.stringify([b.x,b.z,b.numeracion?.[5]===1,pisos]))
  if(b.numeracion?.[5]===1){
   placas++
   const barrio=red.barrio(b.x,b.z)
   if(!muestra.has(barrio)&&l>=7.2&&l<=10.8)muestra.set(barrio,[codigo(k,b),b.numeracion[2],pisos])
  }
 }
}
assert.equal(inscritas,placas)
assert.equal(vias,164753);assert.equal(red.censo.size,542)
assert.equal(comerciales,43);assert.equal(nucleo,3079);assert.equal(accesos,45353)
for(const [id,q] of porLugar)if(q.ref)assert.ok(red.fotos.some(f=>f.id===q.ref&&f.visita===id),id)
for(const f of red.fotos.filter(f=>f.visita))assert.ok(porLugar.has(f.visita)||lugares.some(q=>q[0]===f.visita),f.visita)
assert.equal(placas,37262)
assert.equal(detallados,21)
if(!situar)console.log({vias,accesos,nucleo,comerciales,casas,placas,detallados})
if(process.argv.includes('--muestra'))for(const [b,t] of muestra)console.log(b,...t)

