// node source/barranquilla/norte/prueba_cancha51B.mjs
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {Vector3,Raycaster,PerspectiveCamera} from '../../../dist/three.module.min.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
import {prepararSectores} from '../../../dist/barranquilla/sectores.js'
import {punto51B,dibujarCancha51B,vistasCancha51B} from '../../../dist/barranquilla/cancha51B.js'
import {buenaFotos} from '../../../dist/barranquilla/buenaFotos.js'
import {conjuntos99} from '../../../dist/barranquilla/conjuntos99.js'
import {laCastellana} from '../../../dist/barranquilla/laCastellana.js'
const leer=n=>JSON.parse(gunzipSync(readFileSync(new URL('../../../dist/barranquilla/datos/'+n+'.bin',import.meta.url))))
instalarTerreno(leer('terreno'))
// Inicio de la prueba
globalThis.document={createElement:()=>({getContext:()=>new Proxy({
 measureText:t=>({width:String(t).length*10}),createRadialGradient:()=>({addColorStop(){}}),createLinearGradient:()=>({addColorStop(){}})
},{get:(obj,k)=>obj[k]??(()=>{})})})}

const base=leer('base')
const areas=base.zonas.map(([t,p])=>({t,p:p.map(n=>n*.1)}))
const red={areas:new Map([[-13005,areas]]),residencias:new Map,suelos:new Map,
 calles:new Map,cerca:()=>null,barrio:()=>'Villa Santos'}
const sector=prepararSectores(red,{parques:[],limites:[]})
assert.equal(red.parques.size,1)
const destino=red.parques.get('parque-villa-51b')
assert.equal(destino.perspectivas.length,6)
assert.ok(!sector.bloqueo(destino.x,destino.z,.33,0,'pie'))
const bloqueado=(u,v,tipo='pie')=>sector.bloqueo(...punto51B(u,v),.33,0,tipo)
assert.ok(bloqueado(0,0,'auto')&&!bloqueado(0,0))
for(const s of [-1,1]){
 assert.ok(bloqueado(s*14.95,0))
 assert.ok(bloqueado(s*12.82,1.5)&&!bloqueado(s*12.82,0))
}
assert.ok(bloqueado(-14.41,14.99)&&bloqueado(-12.63,9.46))
assert.ok(!bloqueado(-1.85,11.86)&&!bloqueado(0,-8.47))
let maxima=0,calzada=0,muestras=0
const cantidad=base.n
for(let k=0;k<cantidad;k++)for(const [clase,,nombre,,p] of leer('vias'+k)){
 for(let j=2;j<p.length;j+=2){
  const [x,z,a,b]=p.slice(j-2,j+2).map(t=>t*.1)
  if(Math.min(Math.hypot(x+3320.9,z+1242.5),Math.hypot(a+3320.9,b+1242.5))>74)continue
  const largo=Math.hypot(a-x,b-z)
  for(let t=0;t<largo-1;t+=.125){
   const X=x+t*(a-x)/largo,Z=z+t*(b-z)/largo
   if(Math.hypot(X+3320.9,Z+1242.5)>43)continue
   const h=Math.abs(cota(X,Z)-cota(X+(a-x)/largo,Z+(b-z)/largo))
   if(clase)calzada=Math.max(calzada,h)
   else maxima=Math.max(maxima,h)
   assert.ok(!sector.bloqueo(X,Z,.33,0,'pie'),'Camino ocupado '+nombre)
   muestras++
  }
 }
}
assert.ok(muestras>1000&&calzada<.06&&maxima<.101)
console.log('Muestras y pendientes máximas en vías y caminos',muestras,calzada,maxima)
const refs=[[-14.95,3.1,8.19,330,334],[-14.95,3.1,5.46,230,345],[-14.95,3.1,2.73,148,357],[-14.95,3.1,0,80,365],
 [12.82,0,-1.5,674,467],[12.82,0,1.5,735,469],[12.82,2.04,-1.5,674,426],[12.82,2.04,1.5,735,426],
 [11.58,3.76,0,690,386],[-11.58,3.76,0,235,348],[-12.82,0,1.5,214,505],[-12.82,2.04,1.5,217,409]]
const bal=[[-3142.7,-1544.8,338,264],[-3133.8,-1607.4,282,292]]
const nivel=cota(...punto51B(0,0))
const en=(x,z,h)=>new Vector3(x,h,z)
const local=(u,h,v)=>en(...punto51B(u,v),nivel+h)
const camara=t=>{
 const c=new PerspectiveCamera(t.campo,1000/667,.04,600)
 c.position.set(t.ojo[0],nivel+t.ojo[1],t.ojo[2])
 c.rotation.set(-t.inclinacion,-t.rumbo,0,'YXZ')
 c.updateMatrixWorld(true)
 return c
}
const vistas=vistasCancha51B().slice(0,3),cam=camara(vistas[0])
const puntos=refs.map(([u,h,v,x,y])=>[local(u,h,v),x,y])
for(const [x,z,i,j] of bal)puntos.push([en(x,z,cota(x,z)+66.1),i,j])
let errores=0
for(const [q,x,y] of puntos){
 const p=q.clone().project(cam)
 errores+=((p.x+1)*500-x)**2+((1-p.y)*333.5-y)**2
}
assert.ok(Math.sqrt(errores/puntos.length)<6.2)
for(let i=-15;i<=15;i+=.5)for(let j=-8;j<=8;j+=.5){
 assert.ok(Math.abs(cota(...punto51B(i,j))-nivel)<.001)
}
console.log('Cancha 51B · RMS en 1000 × 667',Math.sqrt(errores/puntos.length))
for(const cerca of [false,true]){
 function grupo(nombre,celdas,dibujar){
  return celdas.map(([i,j])=>{
   const d=tallerUrbano(i,j,cerca)
   dibujar(d)
   const g=d.terminar()
   if(!g)return
   g.name=nombre
   g.updateMatrixWorld(true)
   return g
  }).filter(Boolean)
 }
 const pista=grupo('pista',[[-13,-5],[-14,-5]],dibujarCancha51B)
 const balcones=grupo('balcones',[[-13,-6],[-13,-7]],buenaFotos[0].dibujar)
 const casas=grupo('casas',[[-13,-6],[-14,-6]],d=>{
  const sinAutos={...d,estacionado(){}}
  laCastellana[0].dibujar(sinAutos)
  conjuntos99[0].dibujar(sinAutos)
 })
 const escena=[...pista,...balcones,...casas]

 const instancias=pista.flatMap(g=>g.children).reduce((n,t)=>n+(t.count??1),0)
 assert.ok(instancias>100&&instancias<810)
 for(const v of vistas){
  const c=camara(v),r=new Raycaster()
  assert.ok(!sector.bloqueo(c.position.x,c.position.z,.33,0,'pie'))
  if(v.vista==='balcones')continue
  r.setFromCamera({x:0,y:0},c)
  const hit=r.intersectObjects(escena,true)[0]
  assert.ok(hit&&hit.distance>4.5&&hit.distance<8&&pista.includes(hit.object.parent))
 }
 // El rayo a cada azotea debe llegar a una torre distinta. Algunos
 // puntos de las porterías se ven a través de la malla romboidal.
 for(const i of [0,1,2,4,5,6,7,8,12,13]){
  const q=puntos[i][0],dir=q.clone().sub(cam.position)
  const hit=new Raycaster(cam.position,dir.clone().normalize()).intersectObjects(escena,true)[0]
  if(i<12)assert.ok(hit&&Math.abs(hit.distance-dir.length())<.15&&pista.includes(hit.object.parent))
  else{
   assert.ok(hit&&balcones.includes(hit.object.parent))
   assert.ok(hit.distance>345&&hit.distance<445)
   assert.ok(Math.abs(hit.point.z-bal[i-12][1])<19)
  }
 }
 // Ranura y remate del testero de Vizcaya, esquina común, costado
 // y vuelo de La Castellana. No se requiere ver a través de las palmas.
 for(const [x,z,a,u,h,v] of [
  [-3302.6,-1296,-1.59534,6.316,5.233,2.694],
  [-3302.6,-1296,-1.59534,6.5,6.237,2.694],
  [-3297.4,-1282.8,-.1128,-.273,5.32,-.3],
  [-3277.4,-1295,1.53398,-6.33,4.657,-3.74],
  [-3277.4,-1295,1.53398,-6.674,6.47,-2.694]]){
  const q=en(x+Math.cos(a)*u+Math.sin(a)*v,z-Math.sin(a)*u+Math.cos(a)*v,cota(x,z)+h)
  const dir=q.clone().sub(cam.position)
  const hit=new Raycaster(cam.position,dir.clone().normalize()).intersectObjects(escena,true)[0]
  assert.ok(hit&&casas.includes(hit.object.parent)&&Math.abs(hit.distance-dir.length())<.17)
 }
 console.log(cerca?'Cerca':'Distancia intermedia',instancias)
}
