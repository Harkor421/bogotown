// Prueba de la capa de conjuntos y parques con las mallas reales y el terreno activado.
// No se abre un navegador. El lienzo solo permite generar atlas y rótulos en memoria.
import assert from 'node:assert/strict'
import {readdirSync,readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../../../dist/three.module.min.js'
import {cargar,lotes} from '../../../dist/barranquilla/geografia.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'

import {ocupa} from '../../../dist/barranquilla/huellas.js'

function lienzo(){
 const c={width:256,height:256},grad={addColorStop(){}}
 const g=new Proxy({canvas:c,createLinearGradient:()=>grad,createRadialGradient:()=>grad,
  createPattern:()=>grad,measureText:t=>({width:String(t).length*10}),
  createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)})},{get:(a,b)=>a[b]??(()=>{})})
 c.getContext=()=>g
 return c
}
globalThis.document={createElement:lienzo}
const dir=new URL('../../../dist/barranquilla/datos/',import.meta.url)
const leer=n=>JSON.parse(gunzipSync(readFileSync(new URL(n+'.bin',dir))))

instalarTerreno(leer('terreno'))
globalThis.BAQ_DATOS=Object.fromEntries(readdirSync(dir).filter(f=>f.endsWith('.bin')).map(f=>
 [f.slice(0,-4),readFileSync(new URL(f,dir)).toString('base64')]))
const red=await cargar(()=>{})
delete globalThis.BAQ_DATOS
import {writeFileSync} from 'node:fs'
import {codigo} from '../../../dist/barranquilla/visita.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
// Los puntos son cámaras del paseo virtual. Se calculan una vez, fuera
// del navegador. No contienen fotografías ni identifican residentes.
const destino=new URL('../../../dist/barranquilla/vistasPatio.js',import.meta.url)
const {min,max,abs,sin,cos,atan2,hypot}=Math
const decimal=x=>Math.round(x*100)/100
const nombres=new Set([
 'buena-vizcaya','buena-alameda-casas','villa-altos','buena-la-castellana',
 'villa-quintas-bellavista','villa-santoral','villa-castelo','riomar-encanto',
 'villa-petropolis','villa-rincon-parque','buena-reserva','riomar-altos-59','riomar-cayenas-96','riomar-villa-margarita','riomar-patio-64b','villa-hilera-49c'
])
const piezas=new Map(),ocupacion=new Map()
for(const [k,m] of red.manzanas){
 if(m.i>0||m.i< -23||m.j>3||m.j< -15)continue
 for(const b of lotes(m)){
  if(!b.huella)continue
  const r=red.sectores.en(b.x,b.z)
  if(!r?.residencia)continue
  if(!ocupacion.has(r))ocupacion.set(r,[])
  ocupacion.get(r).push(b)
  const q=red.modeloNorte(b)
  if(!nombres.has(q?.id))continue
  if(!piezas.has(q))piezas.set(q,[])
  piezas.get(q).push({b,r,id:codigo(k,b)})
 }
}
// Frecuencia de 1,25 m con tres posiciones laterales. Se mantiene
// dentro del ancho registrado de la vía, sin añadir atajos sobre jardines o garajes.
function muestras(r){
 const puntos=[],otras=ocupacion.get(r)
 // Cuando solo se conocen las hileras se recorre el eje pavimentado
 // dibujado en el modelo. Es una senda estimada fuera del grafo vial.
 for(const [x,z,X,Z] of r.paseos||[]){
  const n=Math.ceil(hypot(X-x,Z-z)/.61)
  for(let j=0;j<=n;j++){
   const u=decimal(x+(X-x)*j/n),v=decimal(z+(Z-z)*j/n)
   if(red.sectores.en(u,v)!==r||red.sectores.bloqueo(u,v,.6,0,'pie'))continue
   if(!otras.some(b=>ocupa(b.huella,u,v,.89)))puntos.push({x:u,z:v})
  }
 }
 for(const s of red.segmentos){
  if(!s.privado||s.soloBus||!s.l||!ocupa(r.contorno,(s.a.x+s.b.x)*.5,(s.a.z+s.b.z)*.5,0))continue
  const n=Math.ceil(s.l/1.25)
  for(const v of [0,-1.53,1.53])for(let j=0;j<=n;j++){
   if(abs(v)>s.an*.5-.4)continue
   const x=decimal(s.a.x+(s.b.x-s.a.x)*j/n-v*(s.b.z-s.a.z)/s.l),z=decimal(s.a.z+(s.b.z-s.a.z)*j/n+v*(s.b.x-s.a.x)/s.l)
   if(red.sectores.en(x,z)!==r||red.sectores.bloqueo(x,z,.6,0,'pie'))continue
   if(otras.some(b=>ocupa(b.huella,x,z,.89)))continue
   puntos.push({x,z})
  }
 }
 return puntos
}
function preparar(q){
 const piezas=[],rumbo=[]
 for(let i=Math.floor((q.x-q.radio)/256);i<=Math.floor((q.x+q.radio)/256);i++)
 for(let j=Math.floor((q.z-q.radio)/256);j<=Math.floor((q.z+q.radio)/256);j++){
  const d=tallerUrbano(i,j,true)
  const orientar=d.orientar
  d.orientar=(x,z,a=0)=>{if(x&&z)rumbo.push([x,z,a]);orientar(x,z,a)}
  q.dibujar(d)
  for(const m of d.terminar().children)if(m.isInstancedMesh)piezas.push(m)
 }
 return {piezas,rumbo}
}
function posicion(b,r,puntos,mallas){
 const opciones=[]
 // La última casa de la hilera se asoma a una curva estrecha del tramo
 // privado. El control de colisión y el rayo siguen siendo obligatorios.
 // El andén de Las Cayenas deja 2,5 m hasta los antejardines.
 const distanciaMinima=r.residencia===-960059056?1.86:b.osm===675166472?2.01:2.56
 const normal=mallas.rumbo.find(([x,z])=>hypot(b.x-x,b.z-z)<.24)?.[2]
 for(const {x,z} of puntos){
  const dx=b.x-x,dz=b.z-z,l=hypot(dx,dz)
  if(l<4.3||l>31)continue
  const a=atan2(dx,-dz)
  const alineacion=normal==null?0:-(sin(normal)*dx+cos(normal)*dz)/l
  if(normal!=null&&alineacion<.43)continue
  // Distancia al borde real y primera planta en la línea de visión.
  let d=0
  while(d<l&&!ocupa(b.huella,x+dx*d/l,z+dz*d/l,.035))d+=.34
  if(d<distanciaMinima||d>=l||d>19.5)continue
  const nota=abs(d-max(6.4,min(12,b.h*1.13)))+6.85*(1-alineacion)
  opciones.push({x,z,a,d,nota,l})
 }
 for(const o of opciones.sort((a,b)=>a.nota-b.nota)){
  const {x,z,a,d,l}=o,ux=sin(a),uz=-cos(a)
  let libre=true
  for(let t=.5;t<d-.19;t+=.44){
   const u=x+t*ux,v=z+t*uz
   if(red.sectores.bloqueo(u,v,.14,0,'pie')||
    ocupacion.get(r).some(p=>p!==b&&ocupa(p.huella,u,v,.23))){libre=false;break}
  }
  if(!libre)continue
  const ojo=new T.Vector3(x,cota(x,z)+1.65,z)
  const altura=r.residencia===677562759?3.81:min(3.88,max(1.85,(r.interiorPeatonal?r.edificio.h:b.h)*.42))
  const angulo=max(.03,min(.47,atan2(cota(b.x,b.z)+altura-ojo.y,d)))
  const rayo=new T.Raycaster(ojo,new T.Vector3(ux,Math.tan(angulo),uz).normalize(),.06,l+1)
  const hit=rayo.intersectObjects(mallas.piezas,false)[0]
  if(!hit||hit.distance<distanciaMinima-.11||!ocupa(b.huella,hit.point.x,hit.point.z,.94))continue
  return [x,z,+a.toFixed(5),+(-angulo).toFixed(4)]
 }
}
const salida=[],conjuntos={}
for(const [q,lista] of piezas){
 const r=lista[0].r,puntos=muestras(r),mallas=preparar(q)
 let n=0
 for(const {b,id} of lista){
  // Se omiten casetas y cubiertas que aparecen en la vista de acceso.
  if([677169760,675053156,707107811,751602085].includes(b.osm)||min(b.w,b.d)<2.38)continue
  const p=posicion(b,r,puntos,mallas)
  if(!p)continue
  salida.push([id,p]);n++
 }
 if(n)conjuntos[r.residencia]=[q.id,n]
 console.log(q.id,n,'de',lista.length)
}
salida.sort(([a],[b])=>a<b?-1:1)
assert.equal(new Set(salida.map(([id])=>id)).size,salida.length)
assert.ok(salida.length>=350)
const js='// Generado por source/barranquilla/norte/vistasPatio.mjs. Metros y radianes.\nexport const vistasPatio={\n'+salida.map(([id,p])=>' '+JSON.stringify(id)+':'+JSON.stringify(p)).join(',\n')+'\n}\nexport const vistasPorConjunto='+JSON.stringify(conjuntos,null,1)+'\n'
if(process.argv.includes('--revisar'))assert.equal(readFileSync(destino,'utf8'),js)
else writeFileSync(destino,js)
console.log('Vistas de vivienda',salida.length)
