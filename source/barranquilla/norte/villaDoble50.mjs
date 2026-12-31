// Desde la raíz, node source/barranquilla/norte/villaDoble50.mjs
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {Group,Raycaster,PerspectiveCamera} from '../../../dist/three.module.min.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
import {villaDoble50} from '../../../dist/barranquilla/villaDoble50.js'
import {villaCincuenta} from '../../../dist/barranquilla/villaCincuenta.js'
import {villaFrente74} from '../../../dist/barranquilla/villaFrente74.js'
import {villaRetorno49} from '../../../dist/barranquilla/villaRetorno49.js'
import {villaRebeca} from '../../../dist/barranquilla/villaRebeca.js'
import {villaFenix} from '../../../dist/barranquilla/villaFenix.js'
instalarTerreno(JSON.parse(gunzipSync(readFileSync(new URL('../../../dist/barranquilla/datos/terreno.bin',import.meta.url)))))
globalThis.document={createElement:()=>({getContext:()=>new Proxy({
 measureText:t=>({width:String(t).length*10}),createRadialGradient:()=>({addColorStop(){}}),createLinearGradient:()=>({addColorStop(){}})
},{get:(obj,k)=>obj[k]??(()=>{})})})}

const sitios=villaDoble50
const vecinos=[...villaCincuenta,...villaFrente74,...villaRetorno49,...villaRebeca,...villaFenix]
 .filter(q=>Math.hypot(q.x+3150,q.z+1050)<105)
const ids=new Set(sitios.map(q=>q.id)),centros=new Set(sitios.map(q=>q.ocultar[0].join()))
assert.equal(ids.size,8)
assert.equal(centros.size,8)
assert.equal(sitios.filter(q=>!q.pisosJuego).length,4)
assert.equal(sitios.filter(q=>q.pisosJuego===2).length,4)
const ray=new Raycaster()
function toma(q,v){
 const [x,h,z]=v.ojo
 assert.ok(Math.hypot(x-q.x,z-q.z)<q.radio,q.id)
 const cam=new PerspectiveCamera(v.campo,4/3,.01,170)
 cam.position.set(x,h+cota(...v.origen),z)
 cam.rotation.set(-v.inclinacion,-v.rumbo,0,'YXZ')
 cam.updateMatrixWorld()
 return cam
}
const cuentas=new Map()
for(const detalle of [false,true]){
 const grupo=new Group()
 let visitas=0
 for(const q of [...sitios,...vecinos]){
  const g=new Group(),{x,z,radio,id}=q
  g.name=id
  grupo.add(g)
  let n=0
  for(let i=Math.floor((x-radio)/256);i<=Math.floor((x+radio)/256);i++)
  for(let j=Math.floor((z-radio)/256);j<=Math.floor((z+radio)/256);j++){
   const d=tallerUrbano(i,j,detalle)
   q.dibujar(d)
   for(const o of [...d.terminar().children]){
    if(o.isInstancedMesh){
     assert.ok(o.instanceMatrix.array.every(Number.isFinite),id)
     n+=o.count
    }
    assert.ok(o.geometry.attributes.position.array.every(Number.isFinite),id)
    g.add(o)
   }
  }
  if(ids.has(id))assert.ok(n>0&&n<310&&(!detalle||n>cuentas.get(id)),id)
  cuentas.set(id,n)
 }
 grupo.updateMatrixWorld()
 for(const q of sitios){
  const calle={vista:'entrada',origen:[q.x,q.z],ojo:[q.x,1.65,q.z],
   campo:55,rumbo:q.a,inclinacion:q.elevacion}
  for(const v of [calle,...q.perspectivas]){
   const cam=toma(q,v),clave=q.id+' · '+v.vista
   function primero(x,y){
    ray.setFromCamera({x,y},cam)
    return ray.intersectObject(grupo,true)[0]
   }
   const centro=primero(0,0)
   assert.ok(centro&&centro.object.parent.name===q.id&&centro.distance<60,clave)
   visitas++
   if(v.vista==='placas-50'||v.vista==='parejas'){
    const fila=v.vista==='placas-50'?['96a-75','96a-91','96a-105']
     :['96a-casa-central','96a-casa-final','patio-doble','patio-bajo','franja-59','patio-59']
    const visibles=new Set()
    for(let j=-7;j<=7;j++)for(let i=-18;i<=18;i++){
     const nombre=primero(i/18,j/10)?.object.parent.name
     if(nombre)visibles.add(nombre)
    }
    for(const id of fila)assert.ok(visibles.has('villa-50-'+id),clave+' · '+id)
   }
  }
 }
 assert.equal(visitas,18)
 console.log('Las dos hileras de la carrera 50',detalle?'cerca':'media distancia',visitas,'vistas verificadas')
}
