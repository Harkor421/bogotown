// node source/barranquilla/norte/rioHoteles52.mjs
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../../../dist/three.module.min.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'

import {riomarFotos} from '../../../dist/barranquilla/riomarFotos.js'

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

const dos=['riomar-casa-nico','riomar-boutique-m'].map(id=>riomarFotos.find(q=>q.id===id))
instalarTerreno(leer('terreno'))

// Puntos de la lámina grande de Casa Nico y de la puerta de Boutique M.
// Cada fila contiene x, altura y z locales, y la posición en la foto.
const nico=[
 [-3.402,0.796,-0.093,388,568],
 [-1.235,3.058,-0.093,555,388],
 [-4.591,3.602,1.866,261,300],
 [-0.221,3.602,1.866,662,300],
 [-2.422,4.932,1.766,464,185],
 [-2.422,4.097,1.711,464,253],
 [-7.777,5.645,-4.638,228,307],
 [-10.03,5.515,-4.733,109,313],
 [-7.777,4.481,-4.734,224,359],
 [-2.416,0.209,4.167,450,739],
 [1.589,2.924,-0.062,762,393],
 [1.62,2.762,-0.124,762,420]
]
const boutique=[
 [0.86,1.145,-0.162,303,311],
 [4.268,1.145,-0.162,524,311],
 [1.996,3.595,-0.162,375,149],
 [3.132,4.837,-0.162,448,69],
 [0.364,2.613,0.468,255,207],
 [8.203,4.955,-4.87,629,141],
 [8.203,6.286,-4.631,629,95],
 [0.434,0.161,2.551,175,437],
 [4.478,0.161,2.551,647,437],
 [4.434,2.237,0.467,543,233]
]
function comprobar(c,origen,eje,ancho,alto,angulo,puntos){
 const cam=new T.PerspectiveCamera(c.campo,ancho/alto,.01,90)
 cam.position.copy(origen)
 cam.lookAt(origen.clone().add(eje))
 cam.updateMatrixWorld(true)
 const [x,z]=c.origen,h=cota(x,z),C=Math.cos(angulo),S=Math.sin(angulo)
 for(const [u,y,v,X,Y] of puntos){
  const p=new T.Vector3(x+C*u+S*v,h+y,z-S*u+C*v).project(cam)
  const distancia=Math.hypot(ancho*.5*(1+p.x)-X,alto*.5*(1-p.y)-Y)
  assert.ok(p.z<1&&distancia<16,c.vista+' '+X+','+Y+' a '+distancia+' px')
 }
}
for(const detalle of [false,true]){
 const barrio=new T.Group(),rayos=[]
 for(const [i,q] of dos.entries()){
  assert.equal(q.ocultar.length,1)
  assert.equal(q.ocultar[0][0],[-2633.4,-2657][i])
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
  assert.ok(instancias>(detalle?110:15)&&instancias<(detalle?280:85))
  const pared=grupo.children.find(g=>g.userData.rotulos)
  assert.equal(!!pared,detalle)
  if(detalle)assert.ok(pared.geometry.attributes.position.count>=(i===0?12:4))
  barrio.add(grupo)
  const calle={origen:[q.x,q.z],ojo:[q.x,1.6,q.z],rumbo:q.a,inclinacion:q.elevacion}
  const vistas=new Set(q.perspectivas.map(v=>v.vista))
  assert.equal(vistas.size,q.perspectivas.length)
  for(const c of [calle,...q.perspectivas]){
   if(c.vista)assert.ok(c.campo>=30&&c.campo<=95)
   rayos.push([grupo,c])
  }
 }
 assert.equal(rayos.length,6)
 barrio.updateMatrixWorld(true)
 for(const [grupo,c] of rayos){
  const [x,y,z]=c.ojo,origen=new T.Vector3(x,cota(...c.origen)+y,z)
  const eje=new T.Vector3(Math.sin(c.rumbo),-Math.tan(c.inclinacion),-Math.cos(c.rumbo)).normalize()
  const hit=new T.Raycaster(origen,eje,.01,69).intersectObject(barrio,true)[0]
  assert.ok(hit&&hit.distance>.4&&hit.object.parent===grupo,c.vista)
  if(c.vista==='puerta')comprobar(c,origen,eje,768,512,2.974,boutique)
  if(c.vista==='escalones')comprobar(c,origen,eje,1000,750,-3.126,nico)
 }
}
console.log('Riomar · Casa Nico, Boutique M y sus dos vecinas, seis vistas y 22 puntos de comparación')
