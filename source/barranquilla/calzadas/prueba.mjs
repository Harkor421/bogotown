// Ejecutar desde la raíz con node source/barranquilla/calzadas/prueba.mjs
import assert from 'node:assert/strict'
import * as T from '../../../dist/three.module.min.js'
import {seleccionarCalzada,huecos,visitasPavimento,relieve,cotaHueco,fondoLejano} from '../../../dist/barranquilla/pavimento.js'
import {contactos,postura,rodar,cotaVial} from '../../../dist/barranquilla/suspension.js'
import {mover} from '../../../dist/barranquilla/dinamica.js'
import {alturaDrenaje,drenajes} from '../../../dist/barranquilla/drenajes.js'
import {crearVehiculo} from '../../../dist/barranquilla/vehiculos.js'
const {floor,abs,min,max}=Math
assert.equal(relieve(T,null,0,0),null)
const fondo=fondoLejano(T)
const pos=fondo.attributes.position
for(let i=0;i<pos.count;i++)assert.ok(pos.getY(i)<=-.0749)
const libre={bloqueo:()=>false,choque:()=>false}
const perfil=tipo=>({x:0,z:0,tipo,a:0,v:0,y:0,giro:0,salto:0,cabeceo:0,inclinacion:0})
for(const b of huecos){
 seleccionarCalzada(b.id)
 const i=floor(b.x/256),j=floor(b.z/256)
 const geo=relieve(T,null,i,j)
 assert.ok(geo&&geo.index.count>15000)
 const p=geo.attributes.position,uv=geo.attributes.uv
 let minimo=0
 for(let k=0;k<p.count;k++){
  const x=p.getX(k),y=p.getY(k),z=p.getZ(k)
  assert.ok(Number.isFinite(x+y+z))
  assert.ok(Math.abs(y-cotaHueco(x+i*256+128,z+j*256+128))<.0004)
  assert.ok(abs(uv.getX(k)-(x+128)/256)<.00001&&abs(uv.getY(k)-(128-z)/256)<.00001)
  minimo=min(minimo,y)
 }
 assert.ok(minimo<-.07&&minimo>=-b.h-.001)
 assert.ok(cotaHueco(b.x,b.z)<-.06)
 assert.equal(cotaHueco(b.x+2,b.z),0)
 const pie={...perfil('pie'),x:b.x,z:b.z}
 for(let j=0;j<28;j++)mover(pie,.01,{},libre,libre)
 assert.equal(pie.y,cotaVial(pie.x,pie.z))
 const q=visitasPavimento.find(t=>t.id===b.id).conduciendo
 const p1={...perfil('auto'),...q,v:8},referencia={...p1,x:p1.x+160}
 const par={chasis:0,rueda:0,inclinacion:0}
 for(let n=0;n<470;n++){
  for(const p of [p1,referencia])mover(p,.01,{KeyW:1},libre,libre)
  const e=postura(p1)
  par.chasis=min(par.chasis,e.y);par.rueda=min(par.rueda,...e.ruedas);par.inclinacion=max(par.inclinacion,abs(e.balanceo))
 }
 console.log(b.id,{minimo,...par,perdida:referencia.v-p1.v})
 assert.ok(par.rueda<-.012&&par.chasis<-.001&&par.inclinacion>.001)
 assert.ok(referencia.v-p1.v>.01)
 assert.equal(postura(p1).y,0)
 for(const tipo of ['moto','bici','taxi','bus','auto']){
  const a=contactos(tipo,b.x,b.z,1)
  assert.ok(Number.isFinite(a.y+a.cabeceo+a.balanceo))
  const t={...perfil(tipo),x:b.x,z:b.z,v:48}
  rodar(t,.015,t.x-.6,t.z)
  assert.ok(Number.isFinite(t.v))
 }
}
let puntos=0
for(const i of [6,7])drenajes({cuadro(...caras){
 for(const [x,y,z] of caras.slice(0,4)){
  if(z<927||y<.023)continue
  assert.ok(Math.abs(y-alturaDrenaje(x,z))<.00001)
  puntos++
 }
},barra(){},caja(){}},i,3)
assert.ok(puntos>=85)
globalThis.document={createElement:()=>({getContext:()=>new Proxy({},{get:()=>()=>({addColorStop(){}})})})}
for(const tipo of ['auto','taxi','bus']){
 const g=crearVehiculo(T,tipo,0x123456,true)
 const ruedas=g.children.filter(o=>o.userData.eje)
 assert.equal(ruedas.length,4)
 const estado={y:-.017,balanceo:.016,cabeceo:.019,ruedas:[-.085,0,0,.01]}
 g.userData.apoyo(estado,1)
 g.position.y=estado.y;g.rotation.set(estado.cabeceo,0,estado.balanceo,'YXZ')
 g.updateMatrixWorld(true)
 for(const r of ruedas){
  const [x,radio,z,i]=r.userData.eje
  const posicion=new T.Vector3().setFromMatrixPosition(r.matrixWorld)
  assert.ok(abs(posicion.y-radio-estado.ruedas[i])<.0005)
 }
}
console.log('Geometría y apoyos verificados')
