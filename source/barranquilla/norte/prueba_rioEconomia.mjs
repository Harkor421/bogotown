// Prueba de calle, altura y encuadre de la esquina de la 82 con la 57.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../../../dist/three.module.min.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {contorno,leerHuellas,ocupa} from '../../../dist/barranquilla/huellas.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
import {rioEconomia} from '../../../dist/barranquilla/rioEconomia.js'
import {rioTrasCatalunya} from '../../../dist/barranquilla/rioTrasCatalunya.js'

function leer(nombre){
 const url=new URL('../../../dist/barranquilla/datos/'+nombre+'.bin',import.meta.url)
 const bytes=gunzipSync(readFileSync(url))
 return new Uint8Array(bytes).buffer
}
const abrir=n=>JSON.parse(new TextDecoder().decode(leer(n)))
instalarTerreno(abrir('terreno'))
globalThis.document={createElement:()=>({getContext:()=>new Proxy({},{get:(o,k)=>o[k]??(()=>{})})})}

const placas=abrir('numeracion')
const manzanas=new Map(),d=new DataView(leer('casas7'))
for(let k=0;k<d.byteLength;){
 const i=d.getInt8(k++),j=d.getInt8(k++),n=d.getUint16(k,true)
 manzanas.set(i*1000+j,{i,j,n})
 k+=2+11*n
}
leerHuellas(leer('huellas7'),manzanas)
const plantas=new Map()
for(const k of [-6004,-6005,-5004,-5005]){
 const m=manzanas.get(k)
 if(!m)continue
 for(const j of m.inicios){
  const p=contorno(m,j)
  if(p)plantas.set(m.contornos.getUint32(j,true),p)
 }
}
const destinos=[...rioEconomia,rioTrasCatalunya[0]]
const ids=[562640474,697240955,697240954,697240953,697240952,697240956]
for(const [i,q] of destinos.entries()){
 const [x,z]=q.ocultar[0]
 assert.ok(ocupa(plantas.get(ids[i]),x,z,0))
}
assert.ok([2,3].includes(abrir('pisos')[ids[0]])) // Original o capa ya corregida.
assert.equal(destinos[0].pisosJuego,3)
assert.equal(abrir('pisos_bajos')[ids[4]],4)
for(const [i,v,n,r] of [[0,'CL 82','57-15',2.1],[1,'KR 57','82-34',0],
 [2,'CL 82','57-41',6.5],[4,'CL 82','57-61',7.06]]){
 const [x,z]=placas[v][n]
 assert.ok(ocupa(plantas.get(ids[i]),x/10,z/10,r),n)
}

const previos=destinos.map(()=>0)
const vec=new T.Vector3(),mat=new T.Matrix4()
for(const detalle of [false,true]){
 const calle=new T.Group(),rotulos=[]
 for(const [i,q] of destinos.entries()){
  let n=0
  const [cx,cz]=q.ocultar[0]
  const vecinas=[...plantas].filter(([id,p])=>id!==ids[i]&&ocupa(p,cx,cz,39))
  for(let x=-6;x<=-5;x++)for(let z=-5;z<=-4;z++){
   const d=tallerUrbano(x,z,detalle)
   q.dibujar(d)
   const g=d.terminar()
   calle.add(g)
   for(const obj of g.children){
    const geo=obj.geometry.attributes.position
    if(obj.name==='Paños de fachada')
     for(let k=0;k<geo.count;k+=4)
      rotulos.push(new T.Vector3().fromBufferAttribute(geo,k)
       .add(new T.Vector3().fromBufferAttribute(geo,k+2)).multiplyScalar(.5))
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
  assert.ok(n>previos[i]&&n<2000,q.id)
  previos[i]=n
 }
 calle.updateMatrixWorld()
 assert.equal(rotulos.length,detalle?5:0)
 for(const [i,q] of destinos.entries()){
  const inicio={vista:'inicio',origen:[q.x,q.z],ojo:[q.x,1.65,q.z],rumbo:q.a,inclinacion:q.elevacion}
  for(const v of [inicio,...q.perspectivas]){
   const [x,h,z]=v.ojo,o=new T.Vector3(x,cota(...v.origen)+h,z)
   for(const [id,p] of plantas)assert.ok(!ocupa(p,x,z,.59),q.id+' '+v.vista+' '+id)
   const dir=new T.Vector3(Math.sin(v.rumbo),-Math.tan(v.inclinacion),-Math.cos(v.rumbo)).normalize()
   const golpe=new T.Raycaster(o,dir,.03,75).intersectObject(calle,true)[0]
   assert.ok(golpe&&golpe.distance>1,q.id+' '+v.vista)
   const a=golpe.point
   assert.ok(ocupa(plantas.get(ids[i]),a.x,a.z,i===5?2.26:1.19),q.id+' '+v.vista+' '+[a.x,a.z])
   if(detalle&&i===0&&(v.vista==='inicio'||v.vista==='costado'))
    assert.equal(golpe.object.name,'Paños de fachada')
  }
  if(i===5)continue
  const [x,z]=q.ocultar[0],r=new T.Raycaster(new T.Vector3(x,cota(x,z)+18,z),new T.Vector3(0,-1,0))
  const alto=r.intersectObject(calle,true)[0].point.y-cota(x,z)
  assert.ok(Math.abs(alto-q.alturaJuego)<.004,q.id+' '+alto)
 }
 // La toma publicada apunta al suelo. La vista jugable levanta el encuadre.
 const v=destinos[0].perspectivas[0]
 const [x,y,z]=v.ojo
 const cam=new T.PerspectiveCamera(60.1,1000/752,.03,190)
 cam.position.set(x,y+cota(...v.origen),z)
 cam.lookAt(x+Math.sin(v.rumbo),cam.position.y-Math.tan(.25457),z-Math.cos(v.rumbo))
 cam.rotateZ(.04713)
 cam.updateMatrixWorld()
 const foto=p=>{const a=p.clone().project(cam);return [(1+a.x)*500,(1-a.y)*376]}
 function comprobar(q,u,h,t,px,py,r){
  const [x,z]=q.ocultar[0],a=-q.a
  const p=new T.Vector3(x+u*Math.cos(a)+t*Math.sin(a),cota(x,z)+h,z-u*Math.sin(a)+t*Math.cos(a))
  const [cx,cy]=foto(p)
  assert.ok(Math.hypot(px-cx,py-cy)<r,q.id+' '+[cx,cy])
 }
 const [local,anexo]=destinos
 comprobar(local,-9.368,9.36,5.413,533,36,6)
 comprobar(local,-9.368,9.36,-5.413,361,59,6)
 comprobar(local,9.45,9.36,5.413,699,101,8)
 for(const [u,x,y] of [[1.344,248,118],[5.407,291,115],[8.983,331,109]])
  comprobar(anexo,u,6.642,9.423,x,y,6)
 // El chaflán proyecta dos ventanas de Diplomat detrás de la cubierta.
 const torre=destinos[5],a=.739-Math.PI/2
 const th=11.782+3.967*Math.cos(a)+.391*Math.sin(a)
 const tv=2.026-3.967*Math.sin(a)+.391*Math.cos(a)
 for(const [h,y] of [[14.136,54],[17.178,12]]){
  const [x,z]=torre.ocultar[0]
  const p=new T.Vector3(x+th*Math.cos(.44)-tv*Math.sin(.44),cota(x,z)+h,z+th*Math.sin(.44)+tv*Math.cos(.44))
  const [u,v]=foto(p)
  assert.ok(Math.hypot(243-u,y-v)<12)
 }
 if(detalle)for(const [x,y] of [[606,209],[475,203]]){
  assert.ok(rotulos.some(p=>{const [u,v]=foto(p);return Math.hypot(x-u,y-v)<9}),x)
 }
 console.log(detalle?'Cercanía':'Distancia media',previos.join(' / '),'instancias')
}
