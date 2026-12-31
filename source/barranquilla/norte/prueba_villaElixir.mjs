// Comparación de los antepechos de Casa Elixir con las dos fotos de la ficha.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../../../dist/three.module.min.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {contorno,leerHuellas,ocupa} from '../../../dist/barranquilla/huellas.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
import {villaOccidente} from '../../../dist/barranquilla/villaOccidente.js'
const foco=villaOccidente.filter(q=>q.id==='villa-elixir')
assert.equal(foco.length,1)

function leer(nombre){
 const url=new URL('../../../dist/barranquilla/datos/'+nombre+'.bin',import.meta.url)
 const bytes=gunzipSync(readFileSync(url))
 return new Uint8Array(bytes).buffer
}
const abrir=n=>JSON.parse(new TextDecoder().decode(leer(n)))
instalarTerreno(abrir('terreno'))
globalThis.document={createElement:()=>({getContext:()=>new Proxy({},{get:(o,k)=>o[k]??(()=>{})})})}

const placas=abrir('numeracion')
assert.ok(placas['KR 48']['96A-68'])
const plantas=new Map()
for(const sector of [4,5]){
 const manzanas=new Map(),d=new DataView(leer('casas'+sector))
 for(let k=0;k<d.byteLength;){
  const i=d.getInt8(k++),j=d.getInt8(k++),n=d.getUint16(k,true)
  manzanas.set(i*1000+j,{i,j,n})
  k+=2+11*n
 }
 leerHuellas(leer('huellas'+sector),manzanas)
 for(const k of [-14004,-14003,-13004,-13003]){
  const m=manzanas.get(k)
  if(!m)continue
  for(const j of m.inicios){
   const p=contorno(m,j)
   if(p)plantas.set(m.contornos.getUint32(j,true),p)
  }
 }
}
const q=foco[0],p=plantas.get(751642947)
assert.ok(ocupa(p,...q.ocultar[0],0))
assert.ok(ocupa(p,...placas['KR 48']['96A-68'].map(v=>v*.1),0))
assert.equal(q.pisosJuego,3)
assert.equal(q.alturaJuego,9.45)
const [cx,cz]=q.ocultar[0],base=cota(cx,cz),a=-.463648
const vecinos=[...plantas].filter(([id,p])=>id!==751642947&&ocupa(p,cx,cz,48))
const fotos={
 frente:[500,375,3,[
  [-5.357,9.117,2.244,172,103],
  [-3.44,9.45,2.531,215,91],
  [-0.192,9.45,2.531,296,91],
  [5.536,8.765,2.125,442,106],
  [5.551,2.175,2.029,443,267],
  [-10.126,3.1,4.222,37,247],
  [-10.126,1.635,4.222,37,286],
  [-3.321,3.735,1.931,218,230],
  [2.329,3.735,1.931,359,232],
  [-10.126,5.111,2.904,56,196],
  [-3.48,5.111,2.904,214,197],
  [-3.661,6.837,2.789,209,153],
  [-0.479,6.837,2.789,290,153]
 ]],
 solario:[333,500,20,[
  [-10.126,5.111,2.904,68,342],
  [-3.48,5.111,2.904,304,289],
  [-10.126,3.1,4.222,114,424],
  [-3.95,3.1,4.222,323,367],
  [-10.126,1.635,4.222,129,481],
  [-3.95,1.635,4.222,326,420],
  [-7.5,6.06,1.277,174,262],
  [-4.774,6.06,1.276,284,235]
 ]]
}
const vec=new T.Vector3(),mat=new T.Matrix4()
// Las cámaras del interior y la pérgola pueden quedar en la planta propia.
// Se comprueba el volumen visible y la separación de las paredes en 3D.
const nuevas={umbral:7.86,recepcion:6.97,galeria:6.99,escalera:7.31,comedor:5.47,pergola:4.9}
for(const k of Object.keys(nuevas))assert.equal(q.perspectivas.filter(v=>v.vista===k).length,1)
for(const detalle of [false,true]){
 const calle=new T.Group(),vertices=[]
 let n=0
 for(const x of [-14,-13])for(const z of [-4,-3]){
  const d=tallerUrbano(x,z,detalle)
  q.dibujar(d)
  const g=d.terminar()
  calle.add(g)
  for(const obj of g.children){
   if(!obj.isInstancedMesh)continue
   const geo=obj.geometry.attributes.position
   n+=obj.count
   assert.ok(obj.instanceMatrix.array.every(Number.isFinite))
   for(let j=0;j<obj.count;j++){
    obj.getMatrixAt(j,mat)
    for(let k=0;k<geo.count;k++){
     vec.fromBufferAttribute(geo,k).applyMatrix4(mat)
     if(obj.name==='Cerramientos y mobiliario')vertices.push(vec.clone())
     for(const [id,p] of vecinos)assert.ok(!ocupa(p,vec.x,vec.z,0),'invade '+id)
    }
   }
  }
 }
 assert.ok(n>150&&n<1000)
 calle.updateMatrixWorld()
 const inicio={vista:'inicio',origen:[q.x,q.z],ojo:[q.x,1.65,q.z],rumbo:q.a,inclinacion:q.elevacion}
 for(const v of [inicio,...q.perspectivas]){
  const [x,h,z]=v.ojo,o=new T.Vector3(x,cota(...v.origen)+h,z)
  for(const [id,p] of plantas){
   if(v.vista in nuevas&&id===751642947)continue
   assert.ok(!ocupa(p,x,z,.53),v.vista+' '+id)
  }
  const dir=new T.Vector3(Math.sin(v.rumbo),-Math.tan(v.inclinacion),-Math.cos(v.rumbo)).normalize()
  const rayos=new T.Raycaster(o,dir,.03,69).intersectObject(calle,true),golpe=rayos[0]
  assert.ok(golpe&&golpe.distance>1,v.vista)
  if(v.vista in nuevas){
   if(!detalle)continue
   if(v.vista==='umbral')assert.equal(golpe.object.name,'Cristal claro')
   const fondo=rayos.find(r=>r.object.name!=='Cristal claro')
   assert.ok(Math.abs(fondo.distance-nuevas[v.vista])<.08,v.vista+' perdió su punto de mira')
   for(let i=0;i<3;i++)for(const s of [-1,1]){
    const eje=new T.Vector3().setComponent(i,s)
    assert.equal(new T.Raycaster(o,eje,.005,.19).intersectObject(calle,true).length,0,v.vista)
   }
   continue
  }
  if(v===inicio)continue
  const [w,l,limite,controles]=fotos[v.vista]
  const cam=new T.PerspectiveCamera(v.campo,w/l,.02,80)
  cam.position.copy(o)
  cam.rotation.order='YXZ'
  cam.rotation.y=-v.rumbo
  cam.rotation.x=-v.inclinacion
  cam.updateMatrixWorld()
  let suma=0
  for(const [u,y,b,U,V] of controles){
   const s=new T.Vector3(cx+u*Math.cos(a)+b*Math.sin(a),base+y,cz-u*Math.sin(a)+b*Math.cos(a))
   const t=vertices.find(m=>m.distanceTo(s)<.003)
   assert.ok(t,'falta el vértice '+[u,y,b])
   const r=t.clone().project(cam)
   suma+=((1+r.x)*w*.5-U)**2+((1-r.y)*l*.5-V)**2
  }
  const rms=Math.sqrt(suma/controles.length)
  assert.ok(rms<limite,v.vista+' '+rms)
  console.log(n,'instancias',v.vista,controles.length,'puntos',rms.toFixed(2),'px RMS')
 }
}
