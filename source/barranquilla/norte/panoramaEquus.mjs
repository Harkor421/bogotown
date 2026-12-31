// Desde la raíz, node source/barranquilla/norte/panoramaEquus.mjs
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {Group,Vector3,Box3,Raycaster,PerspectiveCamera} from '../../../dist/three.module.min.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
import {villaDos} from '../../../dist/barranquilla/villaDos.js'
import {villaFrentes} from '../../../dist/barranquilla/villaFrentes.js'
import {villaApartamentos} from '../../../dist/barranquilla/villaApartamentos.js'
import {villaEquus} from '../../../dist/barranquilla/villaEquus.js'
import {villaCalle102} from '../../../dist/barranquilla/villaCalle102.js'
instalarTerreno(JSON.parse(gunzipSync(readFileSync(new URL('../../../dist/barranquilla/datos/terreno.bin',import.meta.url)))))
globalThis.document={createElement:()=>({getContext:()=>new Proxy({
 measureText:t=>({width:String(t).length*10}),createRadialGradient:()=>({addColorStop(){}}),createLinearGradient:()=>({addColorStop(){}})
},{get:(obj,k)=>obj[k]??(()=>{})})})}

const sitios=[...villaEquus,...villaFrentes,...villaApartamentos,...villaDos,...villaCalle102]
 .filter(q=>Math.hypot(q.ocultar[0][0]+3815,q.ocultar[0][1]+1322)<115)
const eq=villaEquus[0],antilia=villaFrentes.find(q=>q.id==='villa-antilia')
assert.equal(antilia.pisosJuego,10)
assert.equal(eq.pisosJuego,12)
const camara=eq.perspectivas.find(v=>v.vista==='balcon-103')
const aspecto=550/734
const campo=Math.max(camara.campo+12*(1-aspecto),Math.min(105,360/Math.PI*Math.atan(camara.encuadre/aspecto)))
const cam=new PerspectiveCamera(campo,aspecto,.015,300)
const ray=new Raycaster()
function colocar({ojo,origen,rumbo,inclinacion}){
 cam.position.set(ojo[0],cota(...origen)+ojo[1],ojo[2])
 cam.rotation.set(-inclinacion,-rumbo,0,'YXZ')
 cam.updateMatrixWorld(true)
}
colocar(camara)
const soho=[-3789.29,-1323.56,1.129],danges=[-3779,-1422.1,-2.036]
const ant=[-3779.553,-1383.566,1.142848]
function pixel([x,z,a],u,y,v){
 const p=new Vector3(x+u*Math.cos(a)+v*Math.sin(a),cota(x,z)+y,
  z-u*Math.sin(a)+v*Math.cos(a)).project(cam)
 return [490+275*p.x,367-367*p.y]
}
// Imagen de 979 por 734 con márgenes blancos laterales de unos 215 px.
// La línea de techo de Antilia se dejó fuera del ajuste.
let suma=0
const control=[
 [soho,-13,38,-14,558,253],[soho,-13,38,0,598,258],
 [soho,11.6,38,-14,485,263],[soho,-22,26.05,-12.6,596,316],
 [soho,-22,26,-3.11,621,318],[soho,-13,26,-12.6,563,314],
 [danges,-10,35,9,298,274],[danges,10,35,-8.3,355,273]
]
for(const [torre,u,h,v,x,z] of control){
 const [a,b]=pixel(torre,u,h,v)
 const error=Math.hypot(a-x,b-z)
 assert.ok(error<7,'Fuera de la banda de control')
 suma+=error**2
}
console.log('Error RMS en ocho referencias',Math.sqrt(suma/control.length).toFixed(2),'px')
for(const v of [-12,-7,4,10]){
 const [,y]=pixel(ant,-9,31.52,v)
 assert.ok(y>285&&y<290)
 assert.ok(pixel(ant,-9,37.8,v)[1]<272)
}
for(const detalle of [false,true]){
 const grupo=new Group()
 for(const q of sitios){
  const g=new Group()
  g.name=q.id
  for(const i of [-16,-15])for(const j of [-6,-5]){
   const d=tallerUrbano(i,j,detalle)
   q.dibujar(d)
   for(const o of [...d.terminar().children]){
    assert.ok(o.geometry.attributes.position.array.every(Number.isFinite),q.id)
    if(o.isInstancedMesh)assert.ok(o.instanceMatrix.array.every(Number.isFinite),q.id)
    g.add(o)
   }
  }
  grupo.add(g)
 }
 grupo.updateMatrixWorld(true)
 const h=new Box3().setFromObject(grupo.getObjectByName('villa-antilia')).max.y-cota(...antilia.ocultar[0])
 assert.ok(Math.abs(h-31.52)<.02,'Cota del remate')
 function primero(x,y){
  ray.setFromCamera({x:(x-490)/275,y:(367-y)/367},cam)
  return ray.intersectObject(grupo,true).find(t=>t.object.name!=='Cristal claro')
 }
 colocar(camara)
 const puntos=[
  [242,249,'equus'],[330,438,'equus'],[590,548,'equus'],
  [318,297,'danges'],[407,309,'antilia'],
  [548,317,'soho-102'],[535,289,'soho-102'],[490,367,'soho-102'],
  [615,435,'102-junto-soho'],[647,446,'102-junto-soho'],
  [633,475,'103-tres'],[699,500,'103-tres'],[711,508,'103-tres']
 ]
 for(const [x,y,id] of puntos){
  const t=primero(x,y)
  assert.ok(t&&t.object.parent.name==='villa-'+id,id+' · '+x+','+y)
  if(x===699||x===711)assert.equal(t.object.name,'Toldo rojo del patio')
 }
 let total=0
 for(const q of sitios){
  const llegada={ojo:[q.x,1.65,q.z],origen:[q.x,q.z],rumbo:q.a,inclinacion:q.elevacion}
  for(const p of [llegada,...q.perspectivas||[]]){
   // La terraza de Soho mira a la calle y el balcón ya se comprobó arriba.
   if(p===camara||p.vista==='terraza')continue
   colocar(p)
   assert.equal(primero(490,367)?.object.parent.name,q.id,q.id+' · '+p.vista)
   total++
  }
 }
 console.log(detalle?'Cerca':'Media distancia',puntos.length,'puntos del balcón y',total,'vistas vecinas')
}
