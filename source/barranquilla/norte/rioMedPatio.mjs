// node source/barranquilla/norte/rioMedPatio.mjs
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../../../dist/three.module.min.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'

import {rioEje} from '../../../dist/barranquilla/rioEje.js'
import {rioSur} from '../../../dist/barranquilla/rioSur.js'

function lienzo(){
 const c={width:256,height:256},grad={addColorStop(){}}
 const g=new Proxy({canvas:c,createLinearGradient:()=>grad,createRadialGradient:()=>grad,
  createPattern:()=>grad,measureText:t=>({width:String(t).length*10}),
  createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)})},{get:(a,b)=>a[b]??(()=>{})})
 c.getContext=()=>g
 return c
}
globalThis.document={createElement:lienzo}
const dir=new URL('../../../dist/barranquilla/datos/',import.meta.url)
const leer=n=>JSON.parse(gunzipSync(readFileSync(new URL(n+'.bin',dir))))

const dos=[rioEje.find(q=>q.id==='riomar-med-94'),rioSur.find(q=>q.id==='riomar-bariloche')]
instalarTerreno(leer('terreno'))

// La foto 769908541 de la galería del hotel abarca ambas plantas.
// Cotejamos dos esquinas, la cubierta, huecos, equipo y tres barandas.
// Los errores admisibles son de encuadre, no tolerancias de levantamiento.
function compararPatio(c,origen,eje){
 const cam=new T.PerspectiveCamera(c.campo,1000/732,.01,120)
 cam.position.copy(origen)
 cam.lookAt(origen.clone().add(eje))
 cam.updateMatrixWorld(true)
 function cotejar(q,a,puntos){
  const [x,z]=q.ocultar[0]
  for(const [u,y,v,x0,y0] of puntos){
   const pt=new T.Vector3(x+Math.cos(a)*u+Math.sin(a)*v,cota(x,z)+y,z-Math.sin(a)*u+Math.cos(a)*v)
   pt.project(cam)
   const error=Math.hypot(500*(1+pt.x)-x0,366*(1-pt.y)-y0)
   assert.ok(pt.z<1&&error<23,q.id+' '+x0+','+y0+' a '+error+' px')
  }
 }
 cotejar(dos[0],-2.12405,[
  [5.8,0,-8,581,439],[5.8,6.24,-8,578,245],[3.581,3.554,-18.683,265,279],
  [4.931,2.48,-7.994,592,362],[2.883,1.967,-8.008,671,380],[-2.268,1.903,-8.008,892,395],
  [-.696,4.404,-8.207,818,274],[.639,4.647,-8.008,765,283],[3.502,4.664,-8.008,662,293],
  [4.851,6.479,-7.341,642,237]
 ])
 cotejar(dos[1],-2.135,[
  [-5.39,6.566,-7.919,361,248],[-5.39,6.566,-1.255,506,264],[-5.39,6.566,3.223,564,270]
 ])
}
for(const detalle of [false,true]){
 const barrio=new T.Group(),rayos=[]
 for(const [i,q] of dos.entries()){
  assert.equal(q.ocultar.length,1)
  assert.equal(q.edificio.h,[6.24,15.6][i])
  const grupo=new T.Group(),d=tallerUrbano(-11,-5,detalle)
  let instancias=0
  q.dibujar(d)
  for(const o of d.terminar().children.slice()){
   if(o.isInstancedMesh){
    instancias+=o.count
    assert.ok(o.instanceMatrix.array.every(Number.isFinite))
    assert.ok(o.instanceColor.array.every(Number.isFinite))
   }
   assert.ok(o.geometry.attributes.position.array.every(Number.isFinite))
   grupo.add(o)
  }
  assert.ok(instancias>(detalle?850:290)&&instancias<(detalle?1550:600))
  const damero=grupo.children.find(g=>g.name==='Med 94 · damero')
  if(i===0){
   assert.equal(damero.geometry.attributes.color.count,38*40*6)
   const cubierta=grupo.children.find(g=>g.name==='Med 94 · cubierta de cuatro aguas')
   assert.equal(cubierta.geometry.attributes.position.count,24)
  }
  const pared=grupo.children.find(g=>g.userData.rotulos)
  assert.equal(!!pared,detalle)
  if(detalle)assert.ok(pared.geometry.attributes.position.count>=(i===0?28:4))
  barrio.add(grupo)
  const calle={origen:[q.x,q.z],ojo:[q.x,1.6,q.z],rumbo:q.a,inclinacion:q.elevacion}
  const vistas=new Set(q.perspectivas.map(v=>v.vista))
  assert.equal(vistas.size,q.perspectivas.length)
  for(const c of [calle,...q.perspectivas]){
   if(c.vista)assert.ok(c.campo>=30&&c.campo<=95)
   rayos.push([grupo,c])
  }
 }
 assert.equal(rayos.length,9)
 barrio.updateMatrixWorld(true)
 for(const [grupo,c] of rayos){
  const [x,y,z]=c.ojo,origen=new T.Vector3(x,cota(...c.origen)+y,z)
  const eje=new T.Vector3(Math.sin(c.rumbo),-Math.tan(c.inclinacion),-Math.cos(c.rumbo)).normalize()
  const hit=new T.Raycaster(origen,eje,.01,69).intersectObject(barrio,true)[0]
  assert.ok(hit&&hit.distance>.4&&hit.object.parent===grupo,c.vista)
  if(c.vista==='patio')compararPatio(c,origen,eje)
  if(c.vista==='balcones')assert.ok(hit.distance>17&&hit.distance<29)
 }
}
console.log('Riomar · Med Suites 94 y Bariloche, nueve vistas y trece puntos contrastados en el patio')
