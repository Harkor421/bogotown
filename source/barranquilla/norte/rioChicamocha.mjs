// node source/barranquilla/norte/rioChicamocha.mjs
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../../../dist/three.module.min.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
import {rioChicamocha} from '../../../dist/barranquilla/rioChicamocha.js'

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

assert.equal(rioChicamocha.length,3)
assert.equal(rioChicamocha[0].tipoJuego,'comercio')
assert.equal(rioChicamocha[1].solidos.length,2)
for(const [j,q] of rioChicamocha.entries()){
 assert.equal(q.ocultar.length,1)
 assert.equal(q.pisosJuego,j===2?0:2)
 assert.equal(q.alturaJuego,j===2?3.33:6.24)
}
const ejes=[]
for(let i=0;i<leer('base').n;i++){
 for(const [clase,ancho,,,p] of leer('vias'+i)){
  for(let j=0;j<p.length-2;j+=2){
   const x=p[j]*.1,z=p[j+1]*.1,u=p[j+2]*.1-x,v=p[j+3]*.1-z,h=Math.hypot(u,v)
   if(h&&Math.hypot(x+2308,z+1630)<h+50)ejes.push([clase,ancho*.05,x,z,u/h,v/h,h])
  }
 }
}
for(const detalle of [false,true]){
 const g=new T.Group(),m=new T.Matrix4,p=new T.Vector3
 // La casa de la esquina cruza el límite de dos celdas.
 for(const i of [-10,-9]){
  const d=tallerUrbano(i,-7,detalle)
  for(const q of rioChicamocha)q.dibujar(d)
  for(const h of d.terminar().children.slice())g.add(h)
 }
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
 assert.ok(n>133&&n<353)
 assert.ok(borde[0]>1.18&&borde[1]>.99)
 const rayos=rioChicamocha.flatMap(q=>[
  {ojo:[q.x,1.6,q.z],origen:[q.x,q.z],rumbo:q.a,inclinacion:q.elevacion},
  ...q.perspectivas
 ])
 assert.equal(rayos.length,8)
 for(const [j,r] of rayos.entries()){
  const [x,y,z]=r.ojo,o=new T.Vector3(x,cota(...r.origen)+y,z)
  const eje=new T.Vector3(Math.sin(r.rumbo),-Math.tan(r.inclinacion),-Math.cos(r.rumbo)).normalize()
  const hit=new T.Raycaster(o,eje,.01,26).intersectObject(g,true)[0]
  const esperado=[14.815,7.73,detalle?17.69:18.73,9.524,14.027,10.39,16.194,10.21]
  assert.ok(hit&&Math.abs(hit.distance-esperado[j])<.13,'vista '+j)
 }
}
console.log('Calle 94 · retiro, ocho vistas y vuelta de la cerca hasta la carrera 57')
