// node pruebaMuseoCaribe.mjs /ruta/al/juego/dist
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {resolve} from 'node:path'
import {pathToFileURL} from 'node:url'
const base=process.argv[2]||'./dist'
const url=p=>pathToFileURL(resolve(base,p)).href
const T=await import(url('three.module.min.js'))
const {crearMuseoCaribe,alturaMuseo}=await import(url('barranquilla/museoCaribe.js'))
const {ocupaEdificio}=await import(url('barranquilla/retranqueos.js'))
const {cargar,lotes}=await import(url('barranquilla/geografia.js'))
const {porLugar}=await import(url('barranquilla/sucursales.js'))
const guardar=globalThis.fetch
globalThis.fetch=async path=>new Response(readFileSync(resolve(base,'barranquilla',path)))
const red=await cargar(()=>{})
globalThis.fetch=guardar
const todos=[]
for(const m of red.manzanas.values())if([8,9].includes(m.i)&&[5,6].includes(m.j))todos.push(...lotes(m))
const q=todos.filter(e=>e.osm===790712093)
assert.equal(q.length,1,'El Museo debe figurar una sola vez')
const b=q[0],camara=porLugar.get('museo-caribe')
assert.ok(!todos.some(e=>[42313,42309].includes(e.catastro)),'Solape con construcción de Catastro')
assert.equal(b.h,alturaMuseo)
assert.equal(b.pisos,6)
assert.equal(b.frente,6)
assert.equal(camara.osm,b.osm)
assert.equal(camara.aPie,true)
assert.equal(b.huella.length,20)
const arma=crearMuseoCaribe(T)
const cantidad=[]
for(const detalle of [false,true]){
 const g=arma(b,detalle)
 assert.equal(g.children.length,2)
 const ref=new T.Box3().setFromObject(g)
 assert.ok(Math.abs(ref.max.y-alturaMuseo)<.001)
 let tris=0
 for(const m of g.children){
  const v=m.geometry
  for(const campo of Object.values(v.attributes))assert.ok(campo.array.every(Number.isFinite))
  assert.ok(v.index.array.every(t=>t<v.attributes.position.count))
  assert.equal(v.attributes.color.count,v.attributes.position.count)
  assert.ok(m.material.isMaterial);tris+=v.index.count/3
 }
 cantidad.push(tris)
}
assert.ok(cantidad[0]<cantidad[1]&&cantidad[1]<20000)
assert.equal(arma({...b,osm:0}).children.length,0)
const c=Math.cos(b.a),s=Math.sin(b.a)
const pos=(u,v)=>[b.x+c*u+s*v,b.z-s*u+c*v]
const choca=(u,v,y=0,r=.38)=>ocupaEdificio(b,...pos(u,v),r,y)
assert.ok(!red.agua(camara.x,camara.z))
for(const otro of todos)if(otro.huella)assert.ok(!ocupaEdificio(otro,camara.x,camara.z,.65,0),'Cámara despejada')
for(let v=10.65;v<=44.03;v+=.1)assert.ok(!choca(-2.15,v),'Del centro de la plaza a las puertas')
assert.ok(choca(-2.15,10.15))
for(let u=-15.85;u<15.81;u+=.1)assert.ok(!choca(u,8.85-.4*(u+15.85)/31.66),'Pasaje transversal')
assert.ok(choca(4.09,13.54),'Columna')
assert.ok(choca(-8.8,20.9),'Banco')
assert.ok(!choca(-8.8,20.9,1.6))
assert.ok(!choca(2,14))
assert.ok(choca(2,14,10))
assert.ok(choca(10.8,-8,16))
assert.ok(!choca(10.8,-8,18))
assert.ok(!choca(0,0,26))
const cam=new T.PerspectiveCamera(60,16/9,.1,500)
cam.position.set(camara.x,1.68,camara.z)
cam.lookAt(camara.x+Math.sin(camara.a),1.68-Math.tan(camara.elevacion),camara.z-Math.cos(camara.a))
cam.updateMatrixWorld()
for(const u of [-14.4,10.08])for(const h of [0,alturaMuseo]){
 const [x,z]=pos(u,16.28),v=new T.Vector3(x,h,z).project(cam)
 assert.ok(Math.abs(v.x)<1&&Math.abs(v.y)<1&&v.z<1,'Encuadre de las esquinas frontales')
}
console.log('Museo del Caribe verificado',{mallas:2,triangulos:cantidad,altura:b.h,entrada:camara.id})
