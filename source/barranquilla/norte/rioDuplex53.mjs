// node source/barranquilla/norte/rioDuplex53.mjs
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../../../dist/three.module.min.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
import {rioDuplex53} from '../../../dist/barranquilla/rioDuplex53.js'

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

const [q]=rioDuplex53
assert.equal(q.ocultar.length,1)
assert.equal(q.pisosJuego,2)
assert.equal(q.alturaJuego,6.24)
const ejes=[]
for(let i=0;i<leer('base').n;i++){
 for(const [clase,ancho,,,p] of leer('vias'+i)){
  for(let j=0;j<p.length-2;j+=2){
   const x=p[j]*.1,z=p[j+1]*.1,u=p[j+2]*.1-x,v=p[j+3]*.1-z,h=Math.hypot(u,v)
   if(h&&Math.hypot(x+2438,z+1390)<h+50)ejes.push([clase,ancho*.05,x,z,u/h,v/h,h])
  }
 }
}
for(const detalle of [false,true]){
 const d=tallerUrbano(-10,-6,detalle)
 q.dibujar(d)
 const g=d.terminar(),m=new T.Matrix4,p=new T.Vector3
 g.updateMatrixWorld(true)
 let n=0
 const borde=[Infinity,Infinity]
 for(const objeto of g.children){
  const a=objeto.geometry.attributes.position
  for(let i=0;i<(objeto.count||1);i++){
   if(objeto.isInstancedMesh){
    objeto.getMatrixAt(i,m);n++
   }else m.copy(objeto.matrixWorld)
   for(let j=0;j<a.count;j++){
    p.fromBufferAttribute(a,j).applyMatrix4(m)
    assert.ok(p.toArray().every(Number.isFinite))
    for(const [clase,r,x,z,u,v,h] of ejes){
     const t=Math.min(h,Math.max(0,(p.x-x)*u+(p.z-z)*v)),k=clase>0?1:0
     borde[k]=Math.min(borde[k],Math.hypot(p.x-x-t*u,p.z-z-t*v)-r)
    }
   }
  }
 }
 assert.ok(n>65&&n<295)
 assert.ok(borde[0]>.07&&borde[1]>1.45)
 const rayos=[
  {ojo:[q.x,1.6,q.z],origen:[q.x,q.z],rumbo:q.a,inclinacion:q.elevacion},
  ...q.perspectivas
 ]
 assert.equal(rayos.length,5)
 for(const [j,r] of rayos.entries()){
  const [x,y,z]=r.ojo,o=new T.Vector3(x,cota(...r.origen)+y,z)
  const eje=new T.Vector3(Math.sin(r.rumbo),-Math.tan(r.inclinacion),-Math.cos(r.rumbo)).normalize()
  const hit=new T.Raycaster(o,eje,.01,26).intersectObject(g,true)[0]
  assert.ok(hit&&Math.abs(hit.distance-[8.584,6.313,4.753,3.469,17.704][j])<.15)
 }
 const [cx,cz]=q.ocultar[0],angulo=Math.atan2(-4,7.6)
 const C=Math.cos(angulo),S=Math.sin(angulo),h=cota(cx,cz)
 const punto=(u,y,v)=>new T.Vector3(cx+u*C+v*S,h+y,cz-u*S+v*C)
 const vista=q.perspectivas.find(c=>c.vista==='pasillo')
 const cam=new T.PerspectiveCamera(vista.campo,2,.01,60)
 cam.position.copy(punto(.034,2.153,-3.613))
 cam.lookAt(cam.position.clone().add(new T.Vector3(Math.sin(vista.rumbo),-Math.tan(vista.inclinacion),-Math.cos(vista.rumbo))))
 cam.updateMatrixWorld(true)
 // El vano y las cuatro hojas conservan sus proporciones a 400 × 200.
 for(const [u,y,v,x,z] of [[2.96,3.214,9.24,122,27],[-.96,1.36,9.34,205,65],[2.1,2.965,9.34,142,29],[-.106,1.619,2.351,194,73]]){
  const p=punto(u,y,v).project(cam)
  assert.ok(Math.abs((1+p.x)*200-x)<7&&Math.abs((1-p.y)*100-z)<7)
 }
 const hacia=punto(2.925,1.972,10.2).sub(cam.position)
 const paso=new T.Raycaster(cam.position,hacia.clone().normalize(),.01,hacia.length())
 assert.equal(paso.intersectObject(g,true).length,0)
 for(const [u,v] of [[.034,-3.613],[-2.94,7.21],[1.084,2.324],[2.96,8.8]]){
  const pos=punto(u,1.161,v)
  const suelo=new T.Raycaster(pos,new T.Vector3(0,-1,0),.01,1).intersectObject(g,true)[0]
  assert.ok(suelo&&suelo.point.y>cota(pos.x,pos.z)+.045)
 }
}
console.log('Dúplex de la 53 · cámara de pasillo, cinco vistas, acceso y pendiente')
