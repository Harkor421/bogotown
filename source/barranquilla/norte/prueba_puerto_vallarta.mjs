// node source/barranquilla/norte/prueba_puerto_vallarta.mjs
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../../../dist/three.module.min.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
import {rioVallarta} from '../../../dist/barranquilla/rioVallarta.js'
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

const q=rioVallarta[0]
const [X,Z]=q.ocultar[0],a=-.659
assert.equal(q.id,'riomar-puerto-vallarta')
assert.equal(q.pisosJuego,4)
assert.equal(q.alturaJuego,12.48)
assert.equal(q.perspectivas.length,3)
function punto(u,y,v){
 const x=u-5.18,z=v-7.38
 return new T.Vector3(X+x*Math.cos(a)+z*Math.sin(a),9.54+y+cota(X,Z),Z-x*Math.sin(a)+z*Math.cos(a))
}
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

// Medidas manuales en las fotos de la galería 93392 a 640 × 480.
// X local, cota sobre la tarima, Z local y columna/fila desde arriba.
const frente=[
 [0,0,0,301,294],[0,2.33,0,309,145],
 [-1.632,2.33,0,185,129],[1.697,2.33,1.697,483,139],
 [1.697,0,1.697,464,308],[1.697,2.33,2.264,534,132],
 [1.697,0,2.264,507,325],[.255,0,.255,326,295],
 [1.442,0,1.442,439,306],[0,.65,0,304,256],
 [1.697,.65,1.697,469,264],[-1.632,.65,0,193,271],
 [1.697,.65,2.264,516,274]
]
const lateral=[
 [.255,2.17,.255,137,179],[1.442,2.17,1.442,217,179],
 [1.442,0,1.442,224,267],[.849,.921,.849,184,230],
 [1.697,.65,1.697,233,242],[1.697,.65,2.264,252,242],
 [1.697,2.33,2.264,251,170]
]
const sofa=[
 [-1.632,2.33,0,343,164],[0,2.33,0,411,157],
 [0,.65,0,412,227],[.255,2.17,.255,425,164],
 [.255,0,.255,422,256],[1.442,2.17,1.442,503,155],
 [1.442,0,1.442,499,266],[1.442,.65,1.442,499,233],
 [.849,.921,.849,457,214]
]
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
 assert.ok(n>90&&n<(detalle?340:220))
 const principal={ojo:[q.x,1.65,q.z],origen:[q.x,q.z],campo:60,rumbo:q.a,inclinacion:q.elevacion}
 const visto=toma(principal,640,480).rayo(320,240).intersectObject(grupo,true)[0]
 assert.ok(visto&&visto.distance>7&&visto.distance<17)
 for(const [v,marcas] of [[q.perspectivas[0],frente],[q.perspectivas[1],lateral],[q.perspectivas[2],sofa]]){
  assert.ok(v.campo>=30&&v.campo<=95)
  assert.ok(Math.hypot(v.ojo[0]-q.x,v.ojo[2]-q.z)<q.radio)
  const {o,cam}=toma(v,640,480)
  let s=0
  for(const [u,y,z,col,fila] of marcas){
   const m=punto(u,y,z),p=m.clone().project(cam)
   const error=Math.hypot((p.x+1)*320-col,(1-p.y)*240-fila)
   const ray=new T.Raycaster(o,m.clone().sub(o).normalize(),.05,80)
   const hit=ray.intersectObject(grupo,true)[0]
   assert.ok(hit,v.vista+' marca '+col)
   const distancia=hit.point.distanceTo(m)
   assert.ok(distancia<.16&&error<6,v.vista+' marca '+col+' / '+fila)
   s+=error*error
  }
  const rms=Math.sqrt(s/marcas.length)
  assert.ok(rms<3.35)
  console.log(v.vista,n,'instancias',marcas.length,'marcas',rms.toFixed(2),'px RMS')
 }
}
