// Tres bloques de cuatro plantas y la casa baja en la 59B.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../../../dist/three.module.min.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {contorno,leerHuellas,ocupa} from '../../../dist/barranquilla/huellas.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
import {rioFila58} from '../../../dist/barranquilla/rioFila58.js'
import {rioNati} from '../../../dist/barranquilla/rioNati.js'
import {rioPortadas} from '../../../dist/barranquilla/rioPortadas.js'
import {rioTejas59B} from '../../../dist/barranquilla/rioTejas59B.js'
import {rioAzoteas85} from '../../../dist/barranquilla/rioAzoteas85.js'
import {rioPatios59B} from '../../../dist/barranquilla/rioPatios59B.js'
import {rioPatios57} from '../../../dist/barranquilla/rioPatios57.js'
import {rioDuville84} from '../../../dist/barranquilla/rioDuville84.js'
import {rioCuatro} from '../../../dist/barranquilla/rioCuatro.js'

function leer(nombre){
 const url=new URL('../../../dist/barranquilla/datos/'+nombre+'.bin',import.meta.url)
 const bytes=gunzipSync(readFileSync(url))
 return new Uint8Array(bytes).buffer
}
const abrir=n=>JSON.parse(new TextDecoder().decode(leer(n)))
instalarTerreno(abrir('terreno'))
globalThis.document={createElement:()=>({getContext:()=>new Proxy({},{get:(o,k)=>o[k]??(()=>{})})})}

const placas=abrir('numeracion')
const plantas=new Map()
for(const sector of [7,8]){
 const manzanas=new Map(),d=new DataView(leer('casas'+sector))
 for(let k=0;k<d.byteLength;){
  const i=d.getInt8(k++),j=d.getInt8(k++),n=d.getUint16(k,true)
  manzanas.set(i*1000+j,{i,j,n})
  k+=2+11*n
 }
 leerHuellas(leer('huellas'+sector),manzanas)
 for(const k of [-7006,-7005,-6006,-6005,-5006,-5005]){
  const m=manzanas.get(k)
  if(!m)continue
  for(const j of m.inicios){
   const p=contorno(m,j)
   if(p)plantas.set(m.contornos.getUint32(j,true),p)
  }
 }
}
const ids=[697242591,675205031,674747718,675003478]
const centros=rioCuatro.map(q=>q.ocultar[0])
const niveles={...abrir('pisos_bajos'),...abrir('pisos')}
for(const [i,[x,z]] of centros.entries()){
 assert.ok(ocupa(plantas.get(ids[i]),x,z,0))
 assert.equal(niveles[ids[i]]||0,i===3?0:4)
 assert.equal(rioCuatro[i].pisosJuego,i===3?0:4)
 assert.equal(rioCuatro[i].alturaJuego,i===3?6.48:12.48)
}
// El 59-41 queda en dirección a Turín. Los puntos de la 59B y de la 58
// no se pueden usar como placas de estas plantas.
for(const [i,via,numero] of [[0,'CL 84','59-41'],[1,'KR 58','85-48'],
 [2,'KR 59B','85-100'],[2,'KR 59B','85-136']]){
 const [x,z]=placas[via][numero]
 assert.ok(!ocupa(plantas.get(ids[i]),x/10,z/10,0))
}
const previos=rioCuatro.map(()=>0)
const vec=new T.Vector3(),mat=new T.Matrix4()
for(const detalle of [false,true]){
 const calle=new T.Group()
 for(const [i,q] of rioCuatro.entries()){
  const [cx,cz]=q.ocultar[0],principal=ids[i]
  const vecinas=[...plantas].filter(([id,p])=>id!==principal&&
   !q.ocultar.some(([x,z])=>ocupa(p,x,z,0))&&ocupa(p,cx,cz,49))
  let n=0
  for(const x of [-7,-6,-5])for(const z of [-6,-5]){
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
  assert.ok(n>previos[i]&&n<240,q.id)
  previos[i]=n
 }
 // Comprobar el primer impacto contra los modelos contiguos.
 const contiguos=[...rioDuville84,...rioNati,...rioFila58,...rioPatios57,
  ...rioTejas59B,...rioPortadas,...rioAzoteas85,...rioPatios59B]
 for(const x of [-7,-6,-5])for(const z of [-6,-5]){
  const d=tallerUrbano(x,z,detalle)
  for(const q of contiguos)q.dibujar(d)
  calle.add(d.terminar())
 }
 calle.updateMatrixWorld()
 let visitas=0
 for(const [i,q] of rioCuatro.entries()){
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
 // Rayos desde las posiciones estimadas de las panorámicas de Duville.
 // T1 es el paño de cubierta separado de Turín y del bloque gris.
 // T3 comprueba el nivel superior y las dos crujías bajas delante de él.
 for(const [i,u,v,h] of [[0,0,0,12.48],[0,4,1.8,12.48],[0,-3.2,2,12.48],
   [2,6.86,5.09,11.141],[2,6.86,-1.641,11.141],[2,6.86,-4.626,11.141],
   [3,2.4,9.853,6.48],[3,-1.575,-10.8,6.48]]){
  const [x,z]=centros[i],A=-rioCuatro[i].a
  const p=new T.Vector3(x+u*Math.cos(A)+v*Math.sin(A),cota(x,z)+h,z-u*Math.sin(A)+v*Math.cos(A))
  const o=i===0?new T.Vector3(-1377.589,117.7,-1299.17):new T.Vector3(-1300.62,117.06,-1337.54)
  const r=new T.Raycaster(o,p.clone().sub(o).normalize())
  const golpe=r.intersectObject(calle,true)[0]
  assert.ok(golpe&&golpe.point.distanceTo(p)<.28,'Panorama '+i+' '+[u,v]+' '+golpe?.point.distanceTo(p))
 }
 // Mantener el encuentro con el bloque gris y los dos quiebres del fondo.
 for(const [i,u,v,altura] of [[0,.24,-3.8,12.48],[0,6,3.73,12.48],
   [1,-7.614,3,12.48],[1,1.1,-4.712,12.48],[1,4.25,-7.1,12.48],
   [1,-7.321,-3.8,0],[1,.13,-6.553,0],[2,6.622,6.534,12.48],[2,-6,-7,12.48],
   [3,3.87,1,6.48],[3,3.77,-3,0],[3,-2.121,-13.9,6.48],[3,-4.811,4.631,6.48]]){
  const q=rioCuatro[i],[x,z]=centros[i],y=cota(x,z),A=-q.a
  const X=x+u*Math.cos(A)+v*Math.sin(A),Z=z-u*Math.sin(A)+v*Math.cos(A)
  assert.equal(ocupa(plantas.get(ids[i]),X,Z,0),altura>0)
  const r=new T.Raycaster(new T.Vector3(X,y+18,Z),new T.Vector3(0,-1,0))
  const golpe=r.intersectObject(calle,true)[0]
  if(!altura)assert.ok(!golpe)
  else assert.ok(golpe&&Math.abs(golpe.point.y-y-altura)<.024,'altura '+[X,Z,altura])
 }
 console.log(detalle?'Cercanía':'Distancia media',previos.join(' / '),visitas,'vistas')
}
