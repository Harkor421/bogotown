// node source/barranquilla/norte/rioArcos54.mjs
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../../../dist/three.module.min.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
import {rioArcos54} from '../../../dist/barranquilla/rioArcos54.js'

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

assert.equal(rioArcos54.length,2)
for(const q of rioArcos54){
 assert.equal(q.ocultar.length,1)
 assert.equal(q.pisosJuego,2)
 assert.equal(q.alturaJuego,6.24)
 assert.equal(q.solidos.length,1)
}
const ejes=[]
for(let i=0;i<leer('base').n;i++){
 for(const [clase,ancho,,,p] of leer('vias'+i)){
  for(let j=0;j<p.length-2;j+=2){
   const x=p[j]*.1,z=p[j+1]*.1,u=p[j+2]*.1-x,v=p[j+3]*.1-z,h=Math.hypot(u,v)
   if(h&&Math.hypot(x+2436,z+1472)<h+50)ejes.push([clase,ancho*.05,x,z,u/h,v/h,h])
  }
 }
}
for(const detalle of [false,true]){
 const d=tallerUrbano(-10,-6,detalle)
 for(const q of rioArcos54)q.dibujar(d)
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
   if(objeto.name==='Copas y esculturas')continue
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
 assert.ok(n>140&&n<520)
 assert.ok(borde[0]>.46&&borde[1]>.2)
 const rayos=rioArcos54.flatMap(q=>[
  {ojo:[q.x,1.6,q.z],origen:[q.x,q.z],rumbo:q.a,inclinacion:q.elevacion},
  ...q.perspectivas
 ])
 assert.equal(rayos.length,6)
 for(const [j,r] of rayos.entries()){
  const [x,y,z]=r.ojo,o=new T.Vector3(x,cota(...r.origen)+y,z)
  const eje=new T.Vector3(Math.sin(r.rumbo),-Math.tan(r.inclinacion),-Math.cos(r.rumbo)).normalize()
  const hit=new T.Raycaster(o,eje,.01,26).intersectObject(g,true)[0]
  assert.ok(hit&&Math.abs(hit.distance-[6.84,6.37,7.85,12.56,5.08,18.11][j])<.15,'vista '+j)
  if(j===0&&detalle)assert.equal(hit.object.name,'Paños de fachada')
  if(j===1&&detalle){
   // La placa 91-150 queda por delante del paño y a la vista desde el patio.
   const letras=g.children.find(h=>h.name==='Paños de fachada')
   const centro=new T.Vector3()
   for(let i=0;i<4;i++)centro.add(p.fromBufferAttribute(letras.geometry.attributes.position,i))
   const v=centro.multiplyScalar(.25).sub(o).normalize()
   assert.ok(new T.Raycaster(o,v,.01,6).intersectObject(g,true)[0].object===letras)
  }
 }
}
console.log('Riomar · arcos de la 54, patio, sala y paño de enfrente')
