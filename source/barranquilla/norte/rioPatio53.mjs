// node source/barranquilla/norte/rioPatio53.mjs
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../../../dist/three.module.min.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
import {rioPatio53} from '../../../dist/barranquilla/rioPatio53.js'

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

const [q]=rioPatio53
assert.equal(q.ocultar.length,1)
assert.equal(q.pisosJuego,0)
assert.equal(q.alturaJuego,6)
const ejes=[]
for(let i=0;i<leer('base').n;i++){
 for(const [clase,ancho,,,p] of leer('vias'+i)){
  for(let j=0;j<p.length-2;j+=2){
   const x=p[j]*.1,z=p[j+1]*.1,u=p[j+2]*.1-x,v=p[j+3]*.1-z,h=Math.hypot(u,v)
   if(h&&Math.hypot(x+2396,z+1368)<h+50)ejes.push([clase,ancho*.05,x,z,u/h,v/h,h])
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
 assert.ok(n>175&&n<675)
 assert.ok(borde[0]>.97&&borde[1]>2.12)
 const rayos=[
  {ojo:[q.x,1.6,q.z],origen:[q.x,q.z],rumbo:q.a,inclinacion:q.elevacion},
  ...q.perspectivas
 ]
 assert.equal(rayos.length,7)
 for(const [j,r] of rayos.entries()){
  const [x,y,z]=r.ojo,o=new T.Vector3(x,cota(...r.origen)+y,z)
  const eje=new T.Vector3(Math.sin(r.rumbo),-Math.tan(r.inclinacion),-Math.cos(r.rumbo)).normalize()
  const hit=new T.Raycaster(o,eje,.01,26).intersectObject(g,true)[0]
  const distancias=detalle?[8.993,12.291,11.938,4.19,3.322,3.911,2.377]:[8.993,12.291,11.938,4.241,3.778,5.288,6.912]
  assert.ok(hit&&Math.abs(hit.distance-distancias[j])<.18)
  assert.ok(o.y-cota(o.x,o.z)>1.38)
  if(!j)continue
  const suelo=new T.Raycaster(o,new T.Vector3(0,-1,0),.01,3).intersectObject(g,true)[0]
  assert.ok(suelo&&suelo.point.y>cota(o.x,o.z)+.012,'Suelo de '+r.vista)
 }
 const [cx,cz]=q.ocultar[0],angulo=Math.atan2(-7.4,10.9)
 const C=Math.cos(angulo),S=Math.sin(angulo),h=cota(cx,cz)
 const punto=(u,y,v)=>new T.Vector3(cx+u*C+v*S,h+y,cz-u*S+v*C)
 const vista=q.perspectivas[0]
 const cam=new T.PerspectiveCamera(vista.campo,.75,.01,60)
 cam.position.copy(punto(4.825,1.385,-12.071))
 cam.lookAt(cam.position.clone().add(new T.Vector3(Math.sin(vista.rumbo),-Math.tan(vista.inclinacion),-Math.cos(vista.rumbo))))
 cam.updateMatrixWorld(true)
 // Cuatro rasgos en la toma vertical de 750 × 1000 de la rayuela.
 for(const [u,y,v,x,z] of [[-5.387,2.94,-9.08,143,180],[-5.387,.58,-9.08,161,480],[-5.49,2.69,-11.891,525,217],[-1.8,0,-11.849,511,650]]){
  const p=punto(u,y,v).project(cam)
  assert.ok(Math.abs((1+p.x)*375-x)<39&&Math.abs((1-p.y)*500-z)<39)
 }
 for(const [u,v] of [[4.825,-12.071],[-4.81,-10.817],[1.979,-14.562]]){
  const pos=punto(u,2.601,v)
  const techo=new T.Raycaster(pos,new T.Vector3(0,1,0),.01,1.27).intersectObject(g,true)[0]
  assert.ok(techo&&techo.point.y>h+2.82)
 }
}
console.log('Project House · siete vistas, proyección de rayuela, terreno, cubiertas y vía')
