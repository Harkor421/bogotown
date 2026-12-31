// Desde la raíz, node source/barranquilla/norte/villaPatios48.mjs
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {Group,Raycaster,PerspectiveCamera} from '../../../dist/three.module.min.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
import {villaPatios48} from '../../../dist/barranquilla/villaPatios48.js'
import {villaCrisol} from '../../../dist/barranquilla/villaCrisol.js'
import {villa49C96} from '../../../dist/barranquilla/villa49C96.js'
import {villaTrasElixir} from '../../../dist/barranquilla/villaTrasElixir.js'
import {villaOccidente} from '../../../dist/barranquilla/villaOccidente.js'
instalarTerreno(JSON.parse(gunzipSync(readFileSync(new URL('../../../dist/barranquilla/datos/terreno.bin',import.meta.url)))))
globalThis.document={createElement:()=>({getContext:()=>new Proxy({
 measureText:t=>({width:String(t).length*10}),createRadialGradient:()=>({addColorStop(){}}),createLinearGradient:()=>({addColorStop(){}})
},{get:(obj,k)=>obj[k]??(()=>{})})})}

const sitios=villaPatios48
const vecinos=[...villaCrisol,...villa49C96,...villaTrasElixir,...villaOccidente]
 .filter(q=>Math.hypot(q.x+3228,q.z+890)<95)
const ids=new Set(sitios.map(q=>q.id)),centros=new Set(sitios.map(q=>q.ocultar[0].join()))
assert.equal(ids.size,10)
assert.equal(centros.size,10)
assert.equal(sitios.filter(q=>!q.pisosJuego).length,4)
assert.equal(sitios.filter(q=>q.pisosJuego===1).length,3)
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
   if(v.vista==='tres-placas'||v.vista==='pasillo'){
    const fila=v.vista==='tres-placas'?['49c-96a-83','49c-96a-65','49c-96a-47']
     :['48-corredor','48-crisol-este','48-crisol-oeste']
    const visibles=new Set()
    for(const y of [0,-.12,-.21,-.31])for(let i=-30;i<=30;i++)visibles.add(primero(i/30,y)?.object.parent.name)
    for(const id of fila)assert.ok(visibles.has('villa-'+id),clave+' · '+id)
   }
  }
 }
 assert.equal(visitas,23)
 console.log('Casas de la 48 hacia la 49C',detalle?'cerca':'media distancia',visitas,'vistas verificadas')
}
