// Desde la raíz, node source/barranquilla/norte/villaVuelta98.mjs
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {Group,Raycaster,PerspectiveCamera} from '../../../dist/three.module.min.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
import {villaVuelta98} from '../../../dist/barranquilla/villaVuelta98.js'
instalarTerreno(JSON.parse(gunzipSync(readFileSync(new URL('../../../dist/barranquilla/datos/terreno.bin',import.meta.url)))))
globalThis.document={createElement:()=>({getContext:()=>new Proxy({
 measureText:t=>({width:String(t).length*10}),createLinearGradient:()=>({addColorStop(){}})
},{get:(obj,k)=>obj[k]??(()=>{})})})}

const sitios=villaVuelta98
const ids=new Set(sitios.map(q=>q.id)),centros=new Set(sitios.map(q=>q.ocultar[0].join()))
assert.equal(ids.size,20)
assert.equal(centros.size,20)
assert.equal(sitios.filter(q=>!q.pisosJuego).length,7)
assert.equal(sitios.filter(q=>q.pisosJuego===1).length,4)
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
 for(const q of sitios){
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
  assert.ok(n>0&&n<310&&(!detalle||n>cuentas.get(id)),id)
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
   if(v.vista==='sala-37'){
    assert.ok(centro.distance>7&&centro.distance<9,clave)
    if(detalle){
     const mesa=primero(-.803,-.455),consola=primero(.68,-.25)
     assert.ok(mesa.distance<4.4&&consola.distance<4.4,clave)
    }
   }
   if(v.vista==='curva-49c'){
    const frente=new Set()
    for(let i=-19;i<=19;i++){
     const id=primero(i/20,0)?.object.parent.name
     if(id?.startsWith('villa-v98-curva-'))frente.add(id)
    }
    assert.equal(frente.size,5,clave)
   }
  }
 }
 assert.equal(visitas,43)
 console.log('Vuelta de la 98',detalle?'cerca':'media distancia',visitas,'vistas verificadas')
}
