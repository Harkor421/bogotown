// node source/barranquilla/norte/rioDenver.mjs
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../../../dist/three.module.min.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
import {rioDenver} from '../../../dist/barranquilla/rioDenver.js'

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

const [q]=rioDenver
assert.deepEqual(q.ocultar,[[-2495.2,-1327.7]])
assert.equal(q.pisosJuego,4)
assert.equal(q.alturaJuego,12.48)
const ejes=[]
for(let i=0;i<leer('base').n;i++){
 for(const [clase,ancho,,,p] of leer('vias'+i)){
  for(let j=0;j<p.length-2;j+=2){
   const x=p[j]*.1,z=p[j+1]*.1,u=p[j+2]*.1-x,v=p[j+3]*.1-z,h=Math.hypot(u,v)
   if(h&&Math.hypot(x+2505,z+1328)<h+50)ejes.push([clase,ancho*.05,x,z,u/h,v/h,h])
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
 assert.ok(n>490&&n<1500)
 assert.ok(borde[0]>.63&&borde[1]>3.76)
 const rayos=[
  {ojo:[q.x,1.6,q.z],origen:[q.x,q.z],rumbo:q.a,inclinacion:q.elevacion},
  ...q.perspectivas
 ]
 assert.equal(rayos.length,9)
 for(const [j,r] of rayos.entries()){
  const [x,y,z]=r.ojo,o=new T.Vector3(x,cota(...r.origen)+y,z)
  const eje=new T.Vector3(Math.sin(r.rumbo),-Math.tan(r.inclinacion),-Math.cos(r.rumbo)).normalize()
  const hit=new T.Raycaster(o,eje,.01,81).intersectObject(g,true)[0]
  const distancias=detalle?[29.462,56.627,3.818,3.462,2.972,4.923,3.2,2.924,4.431]:[29.462,56.627,5.423,5.977,3.061,6.029,3.509,4.127,6.077]
  assert.ok(hit&&Math.abs(hit.distance-distancias[j])<.18)
  assert.ok(o.y-cota(o.x,o.z)>1.38)
  if(j<2)continue
  const suelo=new T.Raycaster(o,new T.Vector3(0,-1,0),.01,3).intersectObject(g,true)[0]
  assert.ok(suelo&&suelo.point.y>cota(...r.origen)+6.34,'Suelo de '+r.vista)
 }
 const planta=g.children.find(o=>o.name===q.id+' · planta')
 const a=planta.geometry.attributes.position
 let area=0
 for(let j=0;j<a.count;j+=3){
  const [p,u,v]=[0,1,2].map(k=>new T.Vector3().fromBufferAttribute(a,j+k))
  area+=Math.max(0,u.sub(p).cross(v.sub(p)).y*.5)
 }
 assert.ok(Math.abs(area-1008.99)<.003,area)
 const {x,z}=q.edificio,h=cota(x,z)
 const [aX,aZ]=q.ocultar[0]
 const vertical=new T.Raycaster(new T.Vector3(aX,h+21,aZ),new T.Vector3(0,-1,0),0,14)
 assert.ok(vertical.intersectObject(planta,true).length,'Punto de reemplazo sobre Denver')
 // El vacío central sigue al aire libre hasta el testero. Los dos
 // extremos de la U conservan sus propios retiros y sus cuatro niveles.
 for(const [u,v,cubierto] of [[-1,8,false],[-.8,-3,false],[-12.9,14.3,true],[7.9,13.6,true],[-13,15.51,false],[8,15,false]]){
  const origen=new T.Vector3(x+u,h+21,z+v)
  const r=new T.Raycaster(origen,new T.Vector3(0,-1,0),0,14)
  assert.equal(!!r.intersectObject(planta,true).length,cubierto)
 }
}
console.log('Denver · 32 lados, dos retiros, cota interior y nueve perspectivas')
