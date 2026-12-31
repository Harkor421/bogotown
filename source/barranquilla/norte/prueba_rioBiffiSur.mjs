import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../../../dist/three.module.min.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {contorno,leerHuellas,ocupa} from '../../../dist/barranquilla/huellas.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
import {rioBiffi} from '../../../dist/barranquilla/rioBiffi.js'
import {rioQuioscos} from '../../../dist/barranquilla/rioQuioscos.js'
import {riomarFotos} from '../../../dist/barranquilla/riomarFotos.js'
import {rioBiffiSur} from '../../../dist/barranquilla/rioBiffiSur.js'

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
for(const sector of [7]){
 const manzanas=new Map(),d=new DataView(leer('casas'+sector))
 for(let k=0;k<d.byteLength;){
  const i=d.getInt8(k++),j=d.getInt8(k++),n=d.getUint16(k,true)
  manzanas.set(i*1000+j,{i,j,n})
  k+=2+11*n
 }
 leerHuellas(leer('huellas'+sector),manzanas)
 for(const k of [-8005,-8004,-7005,-7004]){
  const m=manzanas.get(k)
  if(!m)continue
  for(const j of m.inicios){
   const p=contorno(m,j)
   if(p)plantas.set(m.contornos.getUint32(j,true),p)
  }
 }
}
const ids=[696672680,696672681,696672682,696672683,696672684,743457538,24486]
const cat=abrir('complemento')[-8004].find(r=>r[0]===24486)
plantas.set(24486,cat[8].map(v=>v*.1))
const previos=rioBiffiSur.map(()=>0)
const vec=new T.Vector3(),mat=new T.Matrix4()
for(const detalle of [false,true]){
 const calle=new T.Group()
 for(const [i,q] of rioBiffiSur.entries()){
  const [cx,cz]=q.ocultar[0],principal=ids[i]
  const vecinas=[...plantas].filter(([id,p])=>id!==principal&&
   !q.ocultar.some(([x,z])=>ocupa(p,x,z,0))&&ocupa(p,cx,cz,49))
  let n=0
  for(const x of [-8,-7])for(const z of [-5,-4]){
   const d=tallerUrbano(x,z,detalle)
   q.dibujar(d)
   const g=d.terminar()
   calle.add(g)
   for(const obj of g.children){
    const geo=obj.geometry.attributes.position
    if(!obj.isInstancedMesh)continue
    n+=obj.count
    assert.ok(obj.instanceMatrix.array.every(Number.isFinite))
    if(obj.instanceColor)assert.ok(obj.instanceColor.array.every(Number.isFinite))
    for(let j=0;j<obj.count;j++){
     obj.getMatrixAt(j,mat)
     for(let k=0;k<geo.count;k++){
      vec.fromBufferAttribute(geo,k).applyMatrix4(mat)
      for(const [id,p] of vecinas)
       assert.ok(!ocupa(p,vec.x,vec.z,0),q.id+' invade '+id+' '+[vec.x,vec.z])
     }
    }
   }
  }
  assert.ok(n>previos[i]&&n<740,q.id)
  previos[i]=n
 }
 // Las vistas deben seguir libres con los modelos que rodean los siete piezas.
 const contiguos=[...rioBiffi,...rioQuioscos,riomarFotos.find(q=>q.id==='riomar-biffi')]
 for(const x of [-8,-7])for(const z of [-5,-4]){
  const d=tallerUrbano(x,z,detalle)
  for(const q of contiguos)q.dibujar(d)
  calle.add(d.terminar())
 }
 calle.updateMatrixWorld()
 let visitas=0
 for(const [i,q] of rioBiffiSur.entries()){
  const inicio={vista:'inicio',origen:[q.x,q.z],ojo:[q.x,1.65,q.z],rumbo:q.a,inclinacion:q.elevacion}
  for(const v of [inicio,...q.perspectivas]){
   const [x,h,z]=v.ojo,o=new T.Vector3(x,cota(...v.origen)+h,z)
   for(const [id,p] of plantas)
    assert.ok((!ocupa(p,x,z,.53)||(id===ids[i]&&q.pasoCubierto?.(x,z,.35))),q.id+' '+v.vista+' '+id)
   const dir=new T.Vector3(Math.sin(v.rumbo),-Math.tan(v.inclinacion),-Math.cos(v.rumbo)).normalize()
   const golpe=new T.Raycaster(o,dir,.03,69).intersectObject(calle,true)[0]
   assert.ok(golpe&&golpe.distance>1,q.id+' '+v.vista)
   const a=golpe.point
   assert.ok(ocupa(plantas.get(ids[i]),a.x,a.z,1.38),q.id+' '+v.vista+' '+[a.x,a.z])
   visitas++
  }
 }
 const cambio=(i,a)=>(u,v)=>{
  const [x,z]=rioBiffiSur[i].ocultar[0]
  return [x+Math.cos(a)*u+Math.sin(a)*v,z-Math.sin(a)*u+Math.cos(a)*v]
 }
 function vertical(i,f,u,v){
  const [x,z]=f(u,v),h=cota(...rioBiffiSur[i].ocultar[0])
  const rayo=new T.Raycaster(new T.Vector3(x,h+18,z),new T.Vector3(0,-1,0),.02,25)
  return rayo.intersectObject(calle,true).map(o=>o.point.y-h)
 }
 const g=cambio(2,-.475),r=cambio(5,.6165),a=cambio(6,-.166)
 const paso=rioBiffiSur[2].pasoCubierto,abierto=rioBiffiSur[5].pasoCubierto
 assert.ok(paso(...g(0,-3.99),.34))
 assert.ok(!paso(...g(2.632,-4.896),.34))
 assert.ok(!paso(...g(-2.632,-2.93),.34))
 assert.ok(abierto(...r(0,0),.35))
 assert.ok(!abierto(...r(2.85,3.19),.35))
 assert.ok(!abierto(...r(1.667,4.519),.35))
 assert.ok(Math.abs(vertical(5,r,.12,.13)[0]-4.81)<.06)
 assert.ok(Math.abs(vertical(6,a,-2,4.6)[0]-3.12)<.015)
 assert.ok(vertical(6,a,2,4.6).length===0)
 let ant
 for(let j=0;j<5;j++){
  const nivel=vertical(2,g,-5.292,-21.108-j*.52)[0]
  assert.ok(Number.isFinite(nivel))
  if(j)assert.ok(Math.abs(nivel-ant-.209)<.003)
  ant=nivel
 }
 assert.equal(visitas,17)
 console.log(detalle,...previos,visitas)
}
