import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../../../dist/three.module.min.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {contorno,leerHuellas,ocupa} from '../../../dist/barranquilla/huellas.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
import {rioCuatro} from '../../../dist/barranquilla/rioCuatro.js'
import {rioPortadas} from '../../../dist/barranquilla/rioPortadas.js'
import {rioPatios84} from '../../../dist/barranquilla/rioPatios84.js'
import {rioEntrePatios} from '../../../dist/barranquilla/rioEntrePatios.js'

function leer(nombre){
 const url=new URL('../../../dist/barranquilla/datos/'+nombre+'.bin',import.meta.url)
 const bytes=gunzipSync(readFileSync(url))
 return new Uint8Array(bytes).buffer
}
const abrir=n=>JSON.parse(new TextDecoder().decode(leer(n)))
instalarTerreno(abrir('terreno'))
globalThis.document={createElement:()=>({getContext:()=>new Proxy({},{get:(o,k)=>o[k]??(()=>{})})})}

const plantas=new Map()
for(const sector of [7]){
 const manzanas=new Map(),d=new DataView(leer('casas'+sector))
 for(let k=0;k<d.byteLength;){
  const i=d.getInt8(k++),j=d.getInt8(k++),n=d.getUint16(k,true)
  manzanas.set(i*1000+j,{i,j,n})
  k+=2+11*n
 }
 leerHuellas(leer('huellas'+sector),manzanas)
 for(const k of [-7006,-6006,-7005]){
  const m=manzanas.get(k)
  if(!m)continue
  for(const j of m.inicios){
   const p=contorno(m,j)
   if(p)plantas.set(m.contornos.getUint32(j,true),p)
  }
 }
}
const ids=[675002176,675002179,675002181]
for(const [i,q] of rioEntrePatios.entries()){
 assert.ok(ocupa(plantas.get(ids[i]),...q.ocultar[0],0))
 assert.equal(q.alturaJuego,[3.33,6,3.33][i])
 assert.equal(q.pisosJuego,0)
}
const previos=rioEntrePatios.map(()=>0)
const vec=new T.Vector3(),mat=new T.Matrix4()
for(const detalle of [false,true]){
 const calle=new T.Group()
 const via=new T.Line3(new T.Vector3(-1713.5,0,-1488.5),new T.Vector3(-1616.6,0,-1415.1))
 let margen=Infinity
 for(const [i,q] of rioEntrePatios.entries()){
  const [cx,cz]=q.ocultar[0],principal=ids[i]
  const vecinas=[...plantas].filter(([id,p])=>id!==principal&&
   !q.ocultar.some(([x,z])=>ocupa(p,x,z,0))&&ocupa(p,cx,cz,49))
  let n=0
  for(const x of [-7,-6])for(const z of [-6,-5]){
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
      if(i===0){
       const v=vec.clone().setY(0)
       margen=Math.min(margen,v.distanceTo(via.closestPointToPoint(v,true,new T.Vector3()))-3.35)
      }
      for(const [id,p] of vecinas)
       assert.ok(!ocupa(p,vec.x,vec.z,0),q.id+' invade '+id+' '+[vec.x,vec.z])
     }
    }
   }
  }
  assert.ok(n>previos[i]&&n<340,q.id)
  previos[i]=n
 }
 // Las vistas deben seguir libres con los modelos que rodean los seis lotes.
 const contiguos=[rioPortadas[0],...rioCuatro.slice(2),...rioPatios84]
 for(const x of [-7,-6])for(const z of [-6,-5]){
  const d=tallerUrbano(x,z,detalle)
  for(const q of contiguos)q.dibujar(d)
  calle.add(d.terminar())
 }
 calle.updateMatrixWorld()
 let visitas=0
 for(const [i,q] of rioEntrePatios.entries()){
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
 const ocre=rioCuatro[2],x0=-1300.62,z0=-1337.54
 const origen=new T.Vector3(x0,117.06,z0)
 const [x,z]=rioEntrePatios[0].ocultar[0]
 const rayo=new T.Raycaster(origen,new T.Vector3(x,cota(x,z)+3.33,z).sub(origen).normalize())
 const hit=rayo.intersectObject(calle,true)[0]
 assert.ok(hit&&ocupa(plantas.get(674747718),hit.point.x,hit.point.z,.4))
 const [x1,z1]=ocre.ocultar[0]
 assert.ok(ocupa(plantas.get(674747718),x1,z1,0))
 assert.ok(margen>.32&&margen<.39,'margen '+margen)
 for(const [u,v,h] of [[-2.9,5,0],[1.62,5.87,6],[-3.98,-3.22,6]]){
  const [x,z]=rioEntrePatios[1].ocultar[0],a=-.5271
  const e=new T.Vector3(x+u*Math.cos(a)+v*Math.sin(a),cota(x,z)+12,z-u*Math.sin(a)+v*Math.cos(a))
  const golpe=new T.Raycaster(e,new T.Vector3(0,-1,0)).intersectObject(calle,true)[0]
  if(h)assert.ok(golpe&&Math.abs(golpe.point.y-cota(x,z)-h)<.006)
  else assert.ok(!golpe)
 }
 console.log(detalle?'Cerca':'Lejos',previos.join(' / '),visitas,'encuadres')
}
