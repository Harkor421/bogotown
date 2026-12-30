// Villa Carmen en la carrera 47 y su encuadre desde el patio.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../../../dist/three.module.min.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {contorno,leerHuellas,ocupa} from '../../../dist/barranquilla/huellas.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
import {villaCarmen} from '../../../dist/barranquilla/villaCarmen.js'

function leer(nombre){
 const url=new URL('../../../dist/barranquilla/datos/'+nombre+'.bin',import.meta.url)
 const bytes=gunzipSync(readFileSync(url))
 return new Uint8Array(bytes).buffer
}
const abrir=n=>JSON.parse(new TextDecoder().decode(leer(n)))
instalarTerreno(abrir('terreno'))
globalThis.document={createElement:()=>({getContext:()=>new Proxy({},{get:(o,k)=>o[k]??(()=>{})})})}

const placas=abrir('numeracion')
assert.ok(placas['KR 47']['98-10']&&placas['KR 47']['98-60'])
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
const ids=[751630051]
const centros=villaCarmen.map(q=>q.ocultar[0])
const niveles={...abrir('pisos_bajos'),...abrir('pisos')}
for(const [i,[x,z]] of centros.entries()){
 assert.ok(ocupa(plantas.get(ids[i]),x,z,0))
 assert.equal(niveles[ids[i]],4)
 assert.equal(villaCarmen[i].pisosJuego,4)
 assert.equal(villaCarmen[i].alturaJuego,12.48)
}
const previos=villaCarmen.map(()=>0)
const vec=new T.Vector3(),mat=new T.Matrix4()
for(const detalle of [false,true]){
 const calle=new T.Group()
 for(const [i,q] of villaCarmen.entries()){
  const [cx,cz]=q.ocultar[0],principal=ids[i]
  const vecinas=[...plantas].filter(([id,p])=>id!==principal&&
   !q.ocultar.some(([x,z])=>ocupa(p,x,z,0))&&ocupa(p,cx,cz,49))
  let n=0
  for(const x of [-14,-13])for(const z of [-4,-3]){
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
  assert.ok(n>previos[i]&&n<1000,q.id)
  previos[i]=n
 }
 calle.updateMatrixWorld()
 let visitas=0
 for(const [i,q] of villaCarmen.entries()){
  const inicio={vista:'inicio',origen:[q.x,q.z],ojo:[q.x,1.65,q.z],rumbo:q.a,inclinacion:q.elevacion}
  for(const v of [inicio,...q.perspectivas]){
   const [x,h,z]=v.ojo,o=new T.Vector3(x,cota(...v.origen)+h,z)
   for(const [id,p] of plantas)
    assert.ok(!ocupa(p,x,z,.53),q.id+' '+v.vista+' '+id)
   const dir=new T.Vector3(Math.sin(v.rumbo),-Math.tan(v.inclinacion),-Math.cos(v.rumbo)).normalize()
   const golpe=new T.Raycaster(o,dir,.03,69).intersectObject(calle,true)[0]
   assert.ok(golpe&&golpe.distance>1,q.id+' '+v.vista)
   const a=golpe.point
   const dx=a.x-q.edificio.x,dz=a.z-q.edificio.z,A=-q.a
   const u=dx*Math.cos(A)-dz*Math.sin(A),b=dx*Math.sin(A)+dz*Math.cos(A)
   if(v.vista==='patio')assert.ok(Math.abs(u-5.398)<.21&&b>7&&b<8.5)
   else if(v.vista==='alas')assert.ok(b<-3&&b>-4.4)
   else assert.ok(Math.abs(u+2.623)<.17&&Math.abs(b-9.665)<.141)
   visitas++
  }
 }
 if(detalle){
  const q=villaCarmen[0],o=new T.Vector3(q.x,cota(q.x,q.z)+1.65,q.z)
  const panel=calle.getObjectByName('Paños de fachada')
  assert.ok(panel)
  const p=panel.geometry.attributes.position
  const t=new T.Vector3().fromBufferAttribute(p,0).add(new T.Vector3().fromBufferAttribute(p,2)).multiplyScalar(.5)
  // Reproyección del letrero y la esquina en la foto de 1000 × 750.
  const v=q.perspectivas.find(v=>v.vista==='patio')
  const [x,y,z]=v.ojo,cam=new T.PerspectiveCamera(v.campo,4/3,.01,120)
  cam.position.set(x,cota(...v.origen)+y,z)
  cam.rotation.order='YXZ'
  cam.rotation.y=-v.rumbo
  cam.rotation.x=-v.inclinacion
  cam.updateMatrixWorld()
  let err=0
  function comprobar(p,u,v){
   const a=p.clone().project(cam),e=Math.hypot((1+a.x)*500-u,(1-a.y)*375-v)
   assert.ok(e<15,'error en píxeles '+e)
   err+=e*e
  }
  for(const [i,u,b] of [[0,213,441],[1,416,446],[2,416,414],[3,213,389]])
   comprobar(new T.Vector3().fromBufferAttribute(p,i),u,b)
  const A=-q.a,[X,Z]=v.origen
  const a=X+5.398*Math.cos(A)+10.752*Math.sin(A),b=Z-5.398*Math.sin(A)+10.752*Math.cos(A)
  for(const [h,u,f] of [[12.48,566,179],[10.759,575,231],[7.831,584,303],[4.903,584,383],[1.985,588,463]])
   comprobar(new T.Vector3(a,cota(X,Z)+h,b),u,f)
  assert.ok(Math.sqrt(err/9)<10)
  console.log('RMS en píxeles del encuadre de patio',Math.sqrt(err/9).toFixed(2))
  const dir=t.clone().sub(o),l=dir.length()
  assert.ok(Math.cos(Math.atan2(dir.x,-dir.z)-q.a)>Math.cos(20*Math.PI/180))
  assert.ok(Math.abs(Math.asin(dir.y/l)+q.elevacion)<21*Math.PI/180)
  assert.ok(!new T.Raycaster(o,dir.normalize(),.1,l-.005).intersectObject(calle,true).length)
 }
 console.log(detalle?'Cercanía':'Distancia media',previos.join(' / '),visitas,'vistas')
}
