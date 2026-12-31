import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../../../dist/three.module.min.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {contorno,leerHuellas,ocupa} from '../../../dist/barranquilla/huellas.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
import {rioPentium} from '../../../dist/barranquilla/rioPentium.js'
import {rioPatios84} from '../../../dist/barranquilla/rioPatios84.js'
import {rioPatios86} from '../../../dist/barranquilla/rioPatios86.js'
import {rioFondos87} from '../../../dist/barranquilla/rioFondos87.js'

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
 for(const k of [-8006,-8005,-7005,-7006]){
  const m=manzanas.get(k)
  if(!m)continue
  for(const j of m.inicios){
   const p=contorno(m,j)
   if(p)plantas.set(m.contornos.getUint32(j,true),p)
  }
 }
}
const ids=[696671579,674745618,674745620,675181310,675181313,675181314,295304]
for(const f of ['adiciones_305','complemento']){
 const mapa=abrir(f)
 for(const j of [-8005,-8006])for(const r of mapa[j]??[])plantas.set(r[0],r[8].map(v=>v*.1))
}
const previos=rioFondos87.map(()=>0)
const vec=new T.Vector3(),mat=new T.Matrix4()
for(const detalle of [false,true]){
 const calle=new T.Group()
 for(const [i,q] of rioFondos87.entries()){
  const [cx,cz]=q.ocultar[0],principal=ids[i]
  const vecinas=[...plantas].filter(([id,p])=>id!==principal&&
   !q.ocultar.some(([x,z])=>ocupa(p,x,z,0))&&ocupa(p,cx,cz,49))
  let n=0
  for(const x of [-8,-7])for(const z of [-6,-5]){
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
  assert.ok(n>previos[i]&&n<340,q.id)
  previos[i]=n
 }
 // Las vistas deben seguir libres con los modelos que rodean los siete bloques.
 const contiguos=[...rioPentium,...rioPatios84,...rioPatios86]
 for(const x of [-8,-7])for(const z of [-6,-5]){
  const d=tallerUrbano(x,z,detalle)
  for(const q of contiguos)q.dibujar(d)
  calle.add(d.terminar())
 }
 calle.updateMatrixWorld()
 let visitas=0
 for(const [i,q] of rioFondos87.entries()){
  const inicio={vista:'inicio',origen:[q.x,q.z],ojo:[q.x,1.65,q.z],rumbo:q.a,inclinacion:q.elevacion}
  for(const v of [inicio,...q.perspectivas]){
   const [x,h,z]=v.ojo,o=new T.Vector3(x,cota(...v.origen)+h,z)
   for(const [id,p] of plantas)
    assert.ok(!ocupa(p,x,z,.53),q.id+' '+v.vista+' '+id)
   const dir=new T.Vector3(Math.sin(v.rumbo),-Math.tan(v.inclinacion),-Math.cos(v.rumbo)).normalize()
   const golpe=new T.Raycaster(o,dir,.03,69).intersectObject(calle,true)[0]
   assert.ok(golpe&&golpe.distance>1,q.id+' '+v.vista)
   const a=golpe.point
   assert.ok(ocupa(plantas.get(ids[i]),a.x,a.z,1.38),q.id+' '+v.vista+' '+[a.x,a.z])
   visitas++
  }
 }
 for(const [i,q] of rioFondos87.entries()){
  const [x,z]=q.ocultar[0],h=q.alturaJuego
  const c=cota(x,z),o=new T.Vector3(x,c+h+12,z)
  assert.equal(q.pisosJuego,i===6?1:0)
  assert.ok(ocupa(plantas.get(ids[i]),x,z,0))
  const cenit=new T.Raycaster(o,new T.Vector3(0,-1,0))
  const cubierta=cenit.intersectObject(calle,true)[0]
  assert.ok(cubierta&&Math.abs(cubierta.point.y-c-h)<.055,q.id+' alto')
  if(i<3||i>5)continue
  // Desde el panorama de Duville, Pentium se interpone en las tres visuales.
  const camara=new T.Vector3(-1300.62,117.06,-1337.54)
  const destino=new T.Vector3(x,c+h,z)
  const rayo=new T.Raycaster(camara,destino.clone().sub(camara).normalize())
  const impacto=rayo.intersectObject(calle,true)[0]
  assert.ok(impacto&&impacto.distance<camara.distanceTo(destino)-15,q.id+' oculto')
  assert.ok(ocupa(plantas.get(674745628),impacto.point.x,impacto.point.z,1.15),q.id+' Pentium')
 }
 // El tejadillo de la foto de la SAE queda entre x 110 y 230 en 750 × 1000.
 // Las tres plantas quedan más a la izquierda. Se compara con todos sus vértices.
 const v=rioPentium[0].perspectivas.find(v=>v.vista==='piscina')
 const [x,y,z]=v.ojo,o=new T.Vector3(x,cota(...v.origen)+y,z)
 const f=500/Math.tan(v.campo*Math.PI/360)
 const dir=new T.Vector3(Math.sin(v.rumbo),-Math.tan(v.inclinacion),-Math.cos(v.rumbo)).normalize()
 const der=dir.clone().cross(new T.Vector3(0,1,0)).normalize()
 for(const i of [3,4,5]){
  const q=rioFondos87[i],p=plantas.get(ids[i])
  for(let k=0;k<p.length;k+=2){
   const m=new T.Vector3(p[k],q.alturaJuego+cota(...q.ocultar[0]),p[k+1]).sub(o)
   assert.ok(m.dot(dir)>0&&375+f*m.dot(der)/m.dot(dir)<65,q.id+' proyección')
  }
 }
 assert.equal(visitas,14)
 console.log(detalle,...previos,visitas)
}
