// Alhambra, Riomar. Vistas al garaje y la fachada posterior de Vitra 57 según la SAE.
import assert from 'node:assert/strict'
import * as T from '../../../dist/three.module.min.js'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
import {rioBalcones} from '../../../dist/barranquilla/rioBalcones.js'
import {rioMas} from '../../../dist/barranquilla/rioMas.js'
import {rioPatios86} from '../../../dist/barranquilla/rioPatios86.js'
import {rioPatios94} from '../../../dist/barranquilla/rioPatios94.js'
const url=new URL('../../../dist/barranquilla/datos/terreno.bin',import.meta.url)
instalarTerreno(JSON.parse(gunzipSync(readFileSync(url))))
globalThis.document={createElement:()=>({getContext:()=>new Proxy({},{get:(o,k)=>o[k]??(()=>({addColorStop(){},data:[]}))})})}
const frentes=[
 rioBalcones.find(q=>q.id==='riomar-alhambra'),rioMas.find(q=>q.id==='riomar-vitra-57'),
 rioPatios94.find(q=>q.id==='riomar-cl90-lote-675016339'),
 rioPatios86.find(q=>q.id==='riomar-kr58-90-35'),
 rioPatios86.find(q=>q.id==='riomar-kr58-lote-674744519')
]
const [casa,torre,vecino]=frentes
assert.equal(casa.solidos.length,5)
assert.ok(casa.solidos.every((p,i)=>p.length===8&&casa.altosSolidos[i]>2))
const sala=casa.perspectivas.find(v=>v.vista==='sala')
const garaje=casa.perspectivas.find(v=>v.vista==='garaje')
function rayo(v,u,y,w,h){
 const [x,H,z]=v.ojo
 const origen=new T.Vector3(x,H+cota(...v.origen),z)
 const eje=new T.Vector3(Math.sin(v.rumbo),-Math.tan(v.inclinacion),-Math.cos(v.rumbo)).normalize()
 const derecha=new T.Vector3(-eje.z,0,eje.x).normalize()
 const arriba=new T.Vector3().crossVectors(derecha,eje)
 const k=2*Math.tan(v.campo*Math.PI/360)/h
 eje.addScaledVector(derecha,(u-w*.5)*k).addScaledVector(arriba,(h*.5-y)*k)
 return new T.Raycaster(origen,eje.normalize(),.015,121)
}
for(const detalle of [false,true]){
 const g=new T.Group()
 let total=0
 for(const q of frentes){
  const [x,z]=q.ocultar[0]
  for(let i=Math.floor((x-36)/256);i<=Math.floor((x+36)/256);i++)
  for(let j=Math.floor((z-36)/256);j<=Math.floor((z+36)/256);j++){
   const t=tallerUrbano(i,j,detalle)
   q.dibujar(t)
   const c=t.terminar()
   c.name=q.id
   for(const o of c.children){
    if(o.isInstancedMesh){
     assert.ok(o.instanceMatrix.array.every(Number.isFinite))
     if(q===casa||q===torre)total+=o.count
    }else assert.ok(o.geometry.attributes.position.array.every(Number.isFinite))
   }
   g.add(c)
  }
 }
 g.updateMatrixWorld(true)
 for(const q of [casa,torre]){
  const llegada={ojo:[q.x,1.65,q.z],origen:[q.x,q.z],rumbo:q.a,inclinacion:q.elevacion,campo:63}
  for(const v of [llegada,...(q.perspectivas||[])]){
   assert.ok(v.campo>=30&&v.campo<=95)
   assert.ok(Math.hypot(v.ojo[0]-q.x,v.ojo[2]-q.z)<q.radio)
   const p=rayo(v,500,375,1000,750).intersectObject(g,true)[0]
   assert.equal(p?.object.parent.name,q.id)
   assert.ok(p.distance>1.6&&p.distance<45)
  }
  if(detalle&&q===casa){
   const [x,y,z]=llegada.ojo,o=new T.Vector3(x,y+cota(x,z),z)
   const placa=new T.Vector3(-2019.263,4.263+cota(...casa.ocultar[0]),-1518.06)
   const dir=placa.clone().sub(o).normalize()
   const cartel=new T.Raycaster(o,dir,.02,40).intersectObject(g,true)[0]
   assert.ok(cartel?.object.userData.rotulos,'La placa se oculta tras '+cartel?.object.name)
  }
 }
 // Ventanales y columna final de Vitra 57 a través del vano de Alhambra.
 for(const [u,y,dist,tono] of [
  [132,385,73.47,0xfbf9f4],[162,377,72.66,0x47637a],[239,386,71.06,0x47637a],
  [289,423,70.24,0x47637a],[325,427,69.81,0x374f67],[321,385,69.9,0x374f67],
  [358,428,69.64,0xfbf9f4],[365,410,69.59,0xfbf9f4]
 ]){
  const p=rayo(sala,u,y,1000,750).intersectObject(g,true)[0]
  assert.equal(p?.object.parent.name,torre.id)
  assert.ok(Math.abs(p.distance-dist)<.22)
  const color=new T.Color()
  p.object.getColorAt(p.instanceId,color)
  assert.equal(color.getHex(),tono)
 }
 for(const [v,w,h,puntos] of [
  [sala,1000,750,[[194,400,8.01],[356,537,10.93],[500,375,10.02],[650,475,8.44],
   [518,89,3.16],[894,321,6.65],[873,488,5.73],[480,607,6.9]]],
  [garaje,750,1000,[[375,500,9.72],[485,656,10.35],[503,700,10.45],[520,582,10.31],
   [412,812,6.65],[503,876,5.39],[699,503,7.36],[654,622,9.12]]]
 ]){
  for(const [u,y,dist] of puntos){
   const p=rayo(v,u,y,w,h).intersectObject(g,true)[0]
   assert.equal(p?.object.parent.name,casa.id)
   assert.ok(Math.abs(p.distance-dist)<.22,[v.vista,u,y,p.distance].join(' '))
  }
 }
 // Al otro lado de la rampa el testero arena con antepechos verdes solo
 // se ve a la derecha del encuadre. El vano, el derrame y el zócalo no
 // deben quedar tapados por la jardinera ni por las paredes del garaje.
 const lateral=vecino.perspectivas.find(v=>v.vista==='lateral')
 assert.ok(lateral.ojo.every((x,j)=>x===garaje.ojo[j]))
 assert.ok(lateral.origen.every((x,j)=>x===garaje.origen[j]))
 assert.ok(Math.hypot(lateral.ojo[0]-vecino.x,lateral.ojo[2]-vecino.z)<vecino.radio)
 assert.equal(rayo(lateral,375,500,750,1000).intersectObject(g,true)[0]?.object.parent.name,vecino.id)
 for(const [u,y,dist,tono] of [
  [613,85,14.83,0x23443e],[618,171,14.47,0x4a443c],[619,225,13.56,0xe7ceb4],
  [637,315,12.41,0x23443e],[671,277,10.84,0xd3b595],[711,261,10.42,0xd3b595],
  [686,58,11.86,0x4a443c],[701,359,10.18,0x4a443c]
 ]){
  const p=rayo(garaje,u,y,750,1000).intersectObject(g,true)[0]
  assert.equal(p?.object.parent.name,vecino.id)
  assert.ok(Math.abs(p.distance-dist)<.23)
  const color=new T.Color()
  p.object.getColorAt(p.instanceId,color)
  assert.equal(color.getHex(),tono)
 }
 const suelo=g.getObjectByName('Alhambra · suelo del estar')
 assert.equal(!!suelo,detalle)
 if(suelo){
  const p=rayo(sala,480,607,1000,750).intersectObject(g,true)[0]
  assert.equal(suelo,p.object)
  const Y=cota(...sala.origen)+15.534
  assert.ok(Math.abs(Y-p.point.y)<.001)
  const atributo=n=>suelo.geometry.getAttribute(n),tam=atributo('tamPiso')
  // Hacer rebotar un rayo del ojo a cada vano real. La prueba falla si
  // se rota el piso sin intercambiar a su vez las dimensiones o las luces.
  const ojo=rayo(sala,500,375,1000,750).ray.origin
  const eje=.81-.744927
  for(const [lado,u,v] of [['puertaX',-2.704,7.162],['puertaZ',-5.608,.916]]){
   const marco=atributo(lado),enX=lado==='puertaX'
   const hueco=ojo.clone().set(ojo.x+Math.cos(eje)*u+Math.sin(eje)*v,Y+.857,
    ojo.z-Math.sin(eje)*u+Math.cos(eje)*v)
   const virtual=hueco.clone()
   virtual.y=2*Y-hueco.y
   const espejo=new T.Raycaster(ojo,virtual.sub(ojo).normalize(),.001,32)
   const r=espejo.intersectObject(g,true)[0]
   assert.equal(r.object,suelo)
   const giro=espejo.ray.direction.clone()
   giro.y*=-1
   const hasta=r.point.distanceTo(hueco)
   const fin=r.point.clone().addScaledVector(giro,hasta)
   assert.ok(fin.distanceTo(hueco)<.001)
   const local=suelo.worldToLocal(fin)
   const borde=enX?local.x:local.z,alto=enX?tam.getX(0):tam.getY(0)
   assert.ok(Math.abs(borde+alto*.5)<.001)
   const medio=enX?local.z:local.x
   assert.ok(marco.getX(0)<medio&&medio<marco.getZ(0))
   assert.ok(marco.getY(0)<local.y&&local.y<marco.getW(0))
   const reflejo=new T.Raycaster(r.point,giro,.01,hasta+.02)
   assert.equal(reflejo.intersectObject(g,true).length,0)
  }
 }
 console.log(detalle?'Cerca':'Media',total,'instancias de Alhambra y Vitra. Con el vecino de la rampa, 32 rayos de referencia.')
}
