import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../../../dist/three.module.min.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {contorno,leerHuellas,ocupa} from '../../../dist/barranquilla/huellas.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'

import {rioSoho} from '../../../dist/barranquilla/rioSoho.js'
import {rioClinica53} from '../../../dist/barranquilla/rioClinica53.js'
import {rioEsquinasBosques} from '../../../dist/barranquilla/rioEsquinasBosques.js'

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
 for(const k of [-11006,-10006,-10007,-11007]){
  const m=manzanas.get(k)
  if(!m)continue
  for(const j of m.inicios){
   const p=contorno(m,j)
   if(p)plantas.set(m.contornos.getUint32(j,true),p)
  }
 }
}
const soho=rioSoho[0],clinic=rioClinica53[0]
const mar=rioEsquinasBosques.find(q=>q.id==='riomar-mar-plata')
const obras=[[soho,674225221,-.427],[clinic,682931720,-.100781],[mar,682931721,-2.237]]
function punto(q,x,y,z){
 const [X,Z]=[q.edificio.x,q.edificio.z],a=obras.find(o=>o[0]===q)[2]
 return new T.Vector3(X+x*Math.cos(a)+z*Math.sin(a),y+cota(X,Z),Z-x*Math.sin(a)+z*Math.cos(a))
}
function camara(q,vista){
 const f=q.perspectivas.find(r=>r.vista===vista)
 const [x,y,z]=f.ojo
 assert.ok(Math.hypot(x-q.x,z-q.z)<q.radio)
 assert.ok(f.campo>=30&&f.campo<=95)
 for(const p of plantas.values())assert.ok(!ocupa(p,x,z,.33),q.id+' '+vista)
 const o=new T.Vector3(x,y+cota(...f.origen),z)
 assert.ok(o.y>cota(x,z)+.84)
 const dir=new T.Vector3(Math.sin(f.rumbo),-Math.tan(f.inclinacion),-Math.cos(f.rumbo)).normalize()
 const der=dir.clone().cross(new T.Vector3(0,1,0)).normalize(),ar=der.clone().cross(dir)
 const lente=240/Math.tan(f.campo*Math.PI/360)
 const proyectar=m=>{
  const v=m.clone().sub(o),k=lente/v.dot(dir)
  assert.ok(k>0)
  return [320+v.dot(der)*k,240-v.dot(ar)*k]
 }
 return {o,dir,proyectar}
}
const foto=camara(soho,'frente'),costado=camara(mar,'clinica')
assert.ok(costado.o.distanceTo(foto.o)<.02)
assert.equal(soho.pisosJuego,6)
assert.equal(soho.edificio.h,20.08)
assert.equal(mar.pisosJuego,4)
const matriz=new T.Matrix4(),vertice=new T.Vector3()
const vias=[
 [[10.48,19.4],[-9.55,22.47]],
 [[-9.55,22.47],[-29.32,27.07]],
 [[-29.32,27.07],[-60.1,36.46]]
].map(ab=>new T.Line3(...ab.map(([x,z])=>punto(soho,x,0,z).setY(0))))
const borde=new T.Vector3()
const previo=new Map()
for(const detalle of [false,true]){
 let menor=Infinity
 const ciudad=new T.Group()
 for(const [q,id] of obras){
  assert.ok(ocupa(plantas.get(id),...q.ocultar[0],0))
  const [x,z]=[q.edificio.x,q.edificio.z]
  const contiguas=[...plantas].filter(([k,p])=>id!==k&&ocupa(p,x,z,50))
  let n=0
  for(const i of [-11,-10])for(const j of [-7,-6]){
   const d=tallerUrbano(i,j,detalle)
   q.dibujar(d)
   const g=d.terminar()
   g.updateMatrixWorld(true)
   ciudad.add(g)
   for(const m of g.children){
    m.userData.qv=id
    const geo=m.geometry.attributes.position
    if(m.isInstancedMesh){
     n+=m.count
     assert.ok(m.instanceMatrix.array.every(Number.isFinite))
     if(m.instanceColor)assert.ok(m.instanceColor.array.every(Number.isFinite))
    }
    for(let k=0;k<(m.isInstancedMesh?m.count:1);k++){
     if(m.isInstancedMesh)m.getMatrixAt(k,matriz)
     else matriz.copy(m.matrixWorld)
     for(let a=0;a<geo.count;a++){
      vertice.fromBufferAttribute(geo,a).applyMatrix4(matriz)
      assert.ok(Number.isFinite(vertice.x+vertice.y+vertice.z))
      for(const [id,p] of contiguas)assert.ok(!ocupa(p,vertice.x,vertice.z,0),q.id+' invade '+id)
      vertice.setY(0)
      for(const v of vias)menor=Math.min(menor,vertice.distanceTo(v.closestPointToPoint(vertice,true,borde))-3.35)
     }
    }
   }
  }
  assert.ok(n>(previo.get(q)||0)&&n<1024,q.id+' '+n)
  previo.set(q,n)
 }
 assert.ok(menor>.8,menor)
 ciudad.updateMatrixWorld(true)
 // Controles manuales en la imagen de 640 × 480. Las tres últimas
 // referencias comprueban el orden relativo de las dos plantas vecinas.
 let maximo=0,suma=0
 const controles=[
  [soho,-2.349,2.944,9.385,270,403],
  [soho,2.661,4.005,10.854,346,340],
  [soho,2.661,7.151,10.854,343,251],
  [soho,2.661,10.297,10.854,337,201],
  [soho,2.661,13.443,10.854,333,161],
  [soho,2.661,16.589,10.854,329,133],
  [soho,2.661,19.826,10.854,325,107],
  [soho,5.619,4.005,9.212,484,327],
  [soho,5.619,13.443,9.212,407,142],
  [soho,5.619,19.826,9.212,385,92],
  [clinic,6.54,6.566,6.77,149,329],
  [mar,.447,12.783,-9.337,62,320],
  [mar,1.951,10.472,-9.106,30,344]
 ]
 for(const [q,u,y,v,m,n] of controles){
  const [i,j]=foto.proyectar(punto(q,u,y,v))
  const e=Math.hypot(i-m,j-n)
  maximo=Math.max(e,maximo)
  suma+=e*e
  assert.ok(e<19,[q.id,u,v,e])
 }
 for(const [q,v] of [[soho,'frente'],[soho,'placa'],[soho,'galeria'],[mar,'clinica']]){
  const {o,dir}=camara(q,v),hit=new T.Raycaster(o,dir,.02,80).intersectObject(ciudad,true)[0]
  assert.equal(hit?.object.userData.qv,q===soho?674225221:682931721)
 }
 for(const [q,id,x,y,z] of [
  [mar,682931721,1.951,10.472,-9.106],
  [mar,682931721,2.3,12.356,-9.337],
  [clinic,682931720,2.67,5.984,6.81],
  [soho,674225221,1.1,5.001,10.814],
  [soho,674225221,1.1,20.561,10.814]
 ]){
  const m=punto(q,x,y,z)
  if(q===mar)for(let s=0;s<101;s++){
   const v=foto.o.clone().lerp(m,s*.01)
   assert.ok(!ocupa(plantas.get(682931722),v.x,v.z,.07))
  }
  const r=new T.Raycaster(foto.o,m.clone().sub(foto.o).normalize(),.02,75)
  const hit=r.intersectObject(ciudad,true)[0]
  assert.equal(hit?.object.userData.qv,id)
  assert.ok(hit.point.distanceTo(m)<.52,[q.id,x,y,z,hit.point.distanceTo(m)])
 }
 console.log(detalle,[...previo.values()],menor,maximo,Math.sqrt(suma/controles.length))
}
