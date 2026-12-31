// Desde la raíz, node source/barranquilla/norte/villaAcera104.mjs
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {Group,Raycaster,PerspectiveCamera} from '../../../dist/three.module.min.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
import {villaAcera104} from '../../../dist/barranquilla/villaAcera104.js'
import {villaPatio103} from '../../../dist/barranquilla/villaPatio103.js'
import {villaDosFrentes} from '../../../dist/barranquilla/villaDosFrentes.js'
import {villaVecinas100} from '../../../dist/barranquilla/villaVecinas100.js'
import {villaEquus} from '../../../dist/barranquilla/villaEquus.js'
import {villaCalle102} from '../../../dist/barranquilla/villaCalle102.js'
instalarTerreno(JSON.parse(gunzipSync(readFileSync(new URL('../../../dist/barranquilla/datos/terreno.bin',import.meta.url)))))
globalThis.document={createElement:()=>({getContext:()=>new Proxy({
 measureText:t=>({width:String(t).length*10}),createRadialGradient:()=>({addColorStop(){}}),createLinearGradient:()=>({addColorStop(){}})
},{get:(obj,k)=>obj[k]??(()=>{})})})}

const sitios=villaAcera104
const vecinos=[...villaPatio103,...villaDosFrentes,...villaVecinas100,...villaEquus,...villaCalle102]
 .filter(q=>Math.hypot(q.x+3872,q.z+1358)<86)
const ids=new Set(sitios.map(q=>q.id)),centros=new Set(sitios.map(q=>q.ocultar[0].join()))
assert.equal(ids.size,5)
assert.equal(centros.size,5)
assert.equal(sitios.filter(q=>!q.pisosJuego).length,0)
assert.equal(sitios.filter(q=>q.pisosJuego===2).length,5)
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
   if(v.vista==='cuatro-104'){
    const visibles=new Set()
    for(const y of [-.2,-.08,0,.13])for(let i=-34;i<=34;i++)visibles.add(primero(i/34,y)?.object.parent.name)
    for(const j of [1,2,3,4])assert.ok(visibles.has('villa-104-cuatro-'+j),clave+' · '+j)
   }
  }
 }
 assert.equal(visitas,13)
 console.log('Casas entre la 103 y la 104',detalle?'cerca':'media distancia',visitas,'vistas verificadas')
}
