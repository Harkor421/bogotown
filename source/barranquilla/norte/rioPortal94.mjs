// node source/barranquilla/norte/rioPortal94.mjs
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../../../dist/three.module.min.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'

import {rioPortal94} from '../../../dist/barranquilla/rioPortal94.js'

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

instalarTerreno(leer('terreno'))

// Suma las caras superiores de cada extrusión, no su caja envolvente.
function cubierta(o){
 const a=o.geometry.attributes.position
 let area=0
 for(let j=0;j<a.count;j+=3){
  const [p,q,r]=[0,1,2].map(k=>new T.Vector3().fromBufferAttribute(a,j+k))
  const n=q.sub(p).cross(r.sub(p))
  if(n.y>0)area+=n.y*.5
 }
 return area
}
const areas=[321.045,279.37,224.42]
const niveles=[[12.48,4],[12.48,4],[9.36,3]]
assert.equal(rioPortal94.length,3)
assert.equal(new Set(rioPortal94.map(q=>q.id)).size,3)
for(const detalle of [false,true]){
 const barrio=new T.Group(),rayos=[]
 let total=0
 for(const [i,q] of rioPortal94.entries()){
  const grupo=new T.Group(),alturas=niveles[i]
  assert.equal(q.alturaJuego,alturas[0])
  assert.equal(q.pisosJuego,alturas[1])
  const d=tallerUrbano(-11,-5,detalle)
  q.dibujar(d)
  for(const o of d.terminar().children.slice()){
   if(o.isInstancedMesh){
    total+=o.count
    assert.ok(o.instanceMatrix.array.every(Number.isFinite))
   }
   grupo.add(o)
  }
  const cuerpo=grupo.children.find(o=>o.name===q.id+' · planta')
  assert.ok(Math.abs(cubierta(cuerpo)-areas[i])<.001)
  barrio.add(grupo)
  const calle={origen:[q.x,q.z],ojo:[q.x,1.6,q.z],rumbo:q.a,inclinacion:q.elevacion}
  for(const c of [calle,...q.perspectivas])rayos.push([grupo,c])
 }
 assert.ok(total>490&&total<1200)
 assert.equal(rayos.length,8)
 barrio.updateMatrixWorld(true)
 for(const [grupo,c] of rayos){
  const [x,y,z]=c.ojo,origen=new T.Vector3(x,cota(...c.origen)+y,z)
  const eje=new T.Vector3(Math.sin(c.rumbo),-Math.tan(c.inclinacion),-Math.cos(c.rumbo)).normalize()
  const hit=new T.Raycaster(origen,eje,.01,69).intersectObject(barrio,true)[0]
  assert.ok(hit&&hit.object.parent===grupo)
  if(c.vista!=='jardin')continue
  const cam=new T.PerspectiveCamera(c.campo,1000/562,.01,68)
  cam.position.copy(origen)
  cam.lookAt(origen.clone().add(eje))
  cam.updateMatrixWorld(true)
  const [cx,cz]=c.origen,a=Math.atan2(2.2,-18.3)
  for(const [u,v,x0,y0] of [[-.877,2.476,300,40],[2.574,2.476,722,40],[-.877,.36,300,291]]){
   const p=new T.Vector3(cx+u*Math.cos(a)+16.918*Math.sin(a),cota(cx,cz)+v,cz-u*Math.sin(a)+16.918*Math.cos(a))
   p.project(cam)
   const x=(1+p.x)*500,y=(1-p.y)*281
   assert.ok(Math.abs(x-x0)<52&&Math.abs(y-y0)<52,[x,y].join('/'))
  }
 }
}
console.log('Eje de la 94 · tres plantas y ocho vistas con el jardín de la 52B')
