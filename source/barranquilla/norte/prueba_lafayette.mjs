// node source/barranquilla/norte/prueba_lafayette.mjs
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../../../dist/three.module.min.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
import {rioLafayette} from '../../../dist/barranquilla/rioLafayette.js'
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

const q=rioLafayette[0]
const {x:X,z:Z}=q.edificio
assert.equal(q.pisosJuego,3)
assert.equal(q.alturaJuego,9.36)
assert.ok(Math.abs(q.edificio.ancho-54.748)<.001)
function toma(v,w,h){
 const [x,y,z]=v.ojo
 const o=new T.Vector3(x,y+cota(...v.origen),z)
 const d=new T.Vector3(Math.sin(v.rumbo),-Math.tan(v.inclinacion),-Math.cos(v.rumbo)).normalize()
 const cam=new T.PerspectiveCamera(v.campo,w/h,.02,260)
 cam.position.copy(o)
 cam.lookAt(o.clone().add(d))
 cam.updateMatrixWorld(true)
 const rayo=(u,v)=>new T.Raycaster(o,new T.Vector3(u*2/w-1,1-v*2/h,.5).unproject(cam).sub(o).normalize(),.05,255)
 return {cam,o,rayo}
}


// El punto de referencia no determina la posición de la puerta.
const testigos=[[-2134,-1894,15],[-2158,-1873,46],[-2113,-1915,18],[-2160,-1915,43]]
const pin=[-2119.975,-1898.67]
for(const [x,z,r] of testigos)assert.ok(Math.abs(Math.hypot(x-pin[0],z-pin[1])-r)<.85)
const principal={ojo:[q.x,1.65,q.z],origen:[q.x,q.z],campo:60,rumbo:q.a,inclinacion:q.elevacion}
for(const detalle of [false,true]){
 const grupo=new T.Group()
 for(let j=-9;j<=-8;j++)for(let k=-8;k<=-7;k++){
  const d=tallerUrbano(j,k,detalle)
  q.dibujar(d)
  for(const o of d.terminar().children.slice()){
   for(const att of Object.values(o.geometry.attributes))assert.ok(att.array.every(Number.isFinite))
   if(o.isInstancedMesh)assert.ok(o.instanceMatrix.array.every(Number.isFinite))
   grupo.add(o)
  }
 }
 grupo.updateMatrixWorld(true)
 const n=grupo.children.reduce((s,o)=>s+(o.count||0),0)
 assert.ok(n>150&&n<(detalle?480:325))
 const planta=grupo.children.find(m=>m.name==='riomar-lafayette · planta')
 assert.ok(planta)
 function cubierta(x,z){
  const r=new T.Raycaster(new T.Vector3(x,cota(X,Z)+25,z),new T.Vector3(0,-1,0))
  const h=r.intersectObject(planta)[0]
  return h?h.point.y-cota(X,Z):null
 }
 assert.ok(cubierta(X,Z)===null,'El centro cae en un entrante del contorno')
 for(const p of [q.ocultar[0],pin])assert.ok(Math.abs(cubierta(...p)-q.alturaJuego)<.01)
 for(const v of [principal,...q.perspectivas]){
  assert.ok(v.campo>=30&&v.campo<=95)
  assert.ok(Math.hypot(v.ojo[0]-q.x,v.ojo[2]-q.z)<q.radio)
  const {rayo}=toma(v,640,480)
  const visto=rayo(320,240).intersectObject(grupo,true)[0]
  assert.ok(visto&&visto.distance>5&&visto.distance<85)
 }
 console.log(q.id,detalle?'cerca':'media',n,'instancias')
}
