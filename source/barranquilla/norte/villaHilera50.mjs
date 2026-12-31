// Desde la raíz, node source/barranquilla/norte/villaHilera50.mjs
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {Group,Raycaster,PerspectiveCamera} from '../../../dist/three.module.min.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
import {alamedaCasas} from '../../../dist/barranquilla/alamedaCasas.js'
import {villaCastilla} from '../../../dist/barranquilla/villaCastilla.js'
import {castillaVieja} from '../../../dist/barranquilla/castillaVieja.js'
import {villaMas} from '../../../dist/barranquilla/villaMas.js'
import {villaCuatro} from '../../../dist/barranquilla/villaCuatro.js'
import {villaAcera50} from '../../../dist/barranquilla/villaAcera50.js'
import {villaEsquinas98} from '../../../dist/barranquilla/villaEsquinas98.js'
import {villaPista} from '../../../dist/barranquilla/villaPista.js'
import {villaGradas} from '../../../dist/barranquilla/villaGradas.js'
import {villaHilera50} from '../../../dist/barranquilla/villaHilera50.js'
instalarTerreno(JSON.parse(gunzipSync(readFileSync(new URL('../../../dist/barranquilla/datos/terreno.bin',import.meta.url)))))
globalThis.document={createElement:()=>({getContext:()=>new Proxy({
 measureText:t=>({width:String(t).length*10}),createRadialGradient:()=>({addColorStop(){}}),createLinearGradient:()=>({addColorStop(){}})
},{get:(obj,k)=>obj[k]??(()=>{})})})}

const sitios=villaHilera50
const vecinos=[...alamedaCasas,...villaCastilla,...castillaVieja,...villaMas,...villaCuatro,
 ...villaAcera50,...villaEsquinas98,...villaPista.filter(q=>q.id!=='villa-cujavante'),...villaGradas]
const ids=new Set(sitios.map(q=>q.id)),centros=new Set(sitios.map(q=>q.ocultar[0].join()))
assert.equal(ids.size,15)
assert.equal(centros.size,15)
assert.equal(sitios.filter(q=>!q.pisosJuego).length,5)
assert.equal(sitios.filter(q=>q.pisosJuego===1).length,1)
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
   if(v.vista==='hilera-50'||v.vista==='pareja-50'||v.vista==='pasaje-51'){
    const grupo=v.vista==='hilera-50'?'villa-50-98':v.vista==='pareja-50'?'villa-angela-':'villa-51-98-'
    const visibles=new Set()
    for(let i=-20;i<=20;i++){
     const id=primero(i/20,0)?.object.parent.name
     if(id?.startsWith(grupo))visibles.add(id)
    }
    assert.equal(visibles.size,v.vista==='hilera-50'?5:2,clave)
   }
  }
 }
 assert.equal(visitas,33)
 console.log('Hilera sobre la 50',detalle?'cerca':'media distancia',visitas,'vistas verificadas')
}
