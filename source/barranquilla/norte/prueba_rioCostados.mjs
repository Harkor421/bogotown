import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../../../dist/three.module.min.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {contorno,leerHuellas,ocupa} from '../../../dist/barranquilla/huellas.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'

import {rioCostados} from '../../../dist/barranquilla/rioCostados.js'
import {rioBalcones} from '../../../dist/barranquilla/rioBalcones.js'

function leer(nombre){
 const url=new URL('../../../dist/barranquilla/datos/'+nombre+'.bin',import.meta.url)
 const bytes=gunzipSync(readFileSync(url))
 return new Uint8Array(bytes).buffer
}
const abrir=n=>JSON.parse(new TextDecoder().decode(leer(n)))
instalarTerreno(abrir('terreno'))
function lienzo(){
 const c={width:256,height:256},grad={addColorStop(){}}
 const g=new Proxy({canvas:c,createLinearGradient:()=>grad,createRadialGradient:()=>grad,
  createPattern:()=>grad,measureText:t=>({width:String(t).length*10}),
  createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)})},{get:(a,b)=>a[b]??(()=>{})})
 c.getContext=()=>g
 return c
}
globalThis.document={createElement:lienzo}


const plantas=new Map()
for(const sector of [6]){
 const manzanas=new Map(),d=new DataView(leer('casas'+sector))
 for(let k=0;k<d.byteLength;){
  const i=d.getInt8(k++),j=d.getInt8(k++),n=d.getUint16(k,true)
  manzanas.set(i*1000+j,{i,j,n})
  k+=2+11*n
 }
 leerHuellas(leer('huellas'+sector),manzanas)
 for(const k of [-9007,-9008,-10007,-10008]){
  const m=manzanas.get(k)
  if(!m)continue
  for(const j of m.inicios){
   const p=contorno(m,j)
   if(p)plantas.set(m.contornos.getUint32(j,true),p)
  }
 }
}
const edificio=rioCostados.find(q=>q.id==='riomar-orsomarso')
const dinamarca=rioBalcones.find(q=>q.id==='riomar-dinamarca')
const frente=edificio.perspectivas.find(q=>q.vista==='frente')
const [X,Z]=edificio.ocultar[0]
const contiguos=[...plantas].filter(([id,p])=>id!==674612040&&ocupa(p,X,Z,70))
assert.equal(edificio.alturaJuego,15.6)
assert.equal(edificio.pisosJuego,5)
assert.ok(ocupa(plantas.get(674612040),X,Z,0))
const angulo=2.476,C=Math.cos(angulo),S=Math.sin(angulo)
const punto=(x,y,z)=>new T.Vector3(X+C*x+S*z,y+cota(X,Z),Z-S*x+C*z)
const [x,h,z]=frente.ojo,o=new T.Vector3(x,h+cota(...frente.origen),z)
const dir=new T.Vector3(Math.sin(frente.rumbo),-Math.tan(frente.inclinacion),-Math.cos(frente.rumbo)).normalize()
const der=dir.clone().cross(new T.Vector3(0,1,0)).normalize(),arriba=der.clone().cross(dir)
const f=768/Math.tan(frente.campo*Math.PI/360)
assert.ok(Math.hypot(x-edificio.x,z-edificio.z)<edificio.radio)
assert.ok(frente.campo>=30&&frente.campo<=95)
for(const [id,p] of plantas)assert.ok(!ocupa(p,x,z,.57),id)
const vec=new T.Vector3(),mat=new T.Matrix4()
let bajo=0
for(const detalle of [false,true]){
 const ciudad=new T.Group()
 let n=0,alto=false,plumas=false
 const via=new T.Line3(punto(-11.61,0,28.44).setY(0),punto(48.43,0,24.28).setY(0))
 const borde=new T.Vector3()
 let margen=1e6
 for(const i of [-10,-9,-8])for(const j of [-8,-7]){
  for(const q of [edificio,dinamarca]){
   const d=tallerUrbano(i,j,detalle)
   q.dibujar(d)
   const g=d.terminar()
   g.updateMatrixWorld(true)
   ciudad.add(g)
   if(q!==edificio)continue
   for(const obj of g.children){
    const geo=obj.geometry.attributes.position
    if(obj.name==='Orsomarso · seis palmas')plumas=true
    if(obj.isInstancedMesh){
     n+=obj.count
     assert.ok(obj.instanceMatrix.array.every(Number.isFinite))
     if(obj.instanceColor)assert.ok(obj.instanceColor.array.every(Number.isFinite))
    }
    for(let k=0;k<(obj.isInstancedMesh?obj.count:1);k++){
     if(obj.isInstancedMesh)obj.getMatrixAt(k,mat)
     else mat.copy(obj.matrixWorld)
     if(mat.elements[5]>12&&Math.abs(mat.elements[13]+mat.elements[5]/2-cota(X,Z)-15.03)<.04)alto=true
     for(let l=0;l<geo.count;l++){
      vec.fromBufferAttribute(geo,l).applyMatrix4(mat)
      assert.ok(Number.isFinite(vec.y))
      for(const [id,p] of contiguos)assert.ok(!ocupa(p,vec.x,vec.z,0),'Invade '+id)
      vec.setY(0)
      margen=Math.min(margen,vec.distanceTo(via.closestPointToPoint(vec,true,borde))-3)
     }
    }
   }
  }
 }
 assert.ok(alto&&n>bajo&&n<870)
 assert.equal(plumas,detalle)
 bajo=n
 assert.ok(margen>.83,margen)
 ciudad.updateMatrixWorld(true)
 // Puntos en la fotografía de 1152 por 1536. Los cinco primeros
 // corresponden al testero, el resto al acceso y a las terrazas.
 let mayor=0
 for(const [u,t,v,i,j] of [
  [-6.58,15.1,12.8,186,155],[-6.58,3.7,12.8,172,898],[.1,15.6,13.612,606,103],
  [6.31,15.6,13.56,1000,139],[6.31,1.38,13.56,1124,1047],
  [-4.674,1.38,16.312,295,1058],[-4.674,-.31,20.77,287,1247],
  [-4.701,3.56,14.006,302,898],[-4.701,8.724,14.006,311,531],
  [-3.241,3.293,13.508,407,923],[-1.158,1.884,22.541,724,975]
 ]){
  const p=punto(u,t,v).sub(o),k=f/p.dot(dir)
  const error=Math.hypot(576+k*p.dot(der)-i,768-k*p.dot(arriba)-j)
  mayor=Math.max(mayor,error)
  assert.ok(error<51,'Control '+i+' '+j+' '+error)
 }
 for(const [u,y,v] of [[-3.241,3.293,13.508],[-4.701,3.956,14.006],[-4.701,9.124,14.006],
  [-4.52,.657,17.985],[-4.073,12.984,12.941]]){
  const objetivo=punto(u,y,v),r=new T.Raycaster(o,objetivo.clone().sub(o).normalize(),.02,55)
  const hit=r.intersectObject(ciudad,true)[0]
  assert.ok(hit&&hit.point.distanceTo(objetivo)<.453,[u,y,v,hit?.point.distanceTo(objetivo)])
 }
 console.log(detalle,n,margen,mayor)
}
