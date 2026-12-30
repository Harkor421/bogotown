// Diez plantas junto a Villa Carmen y las cámaras de la carrera 48.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../../../dist/three.module.min.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {contorno,leerHuellas,ocupa} from '../../../dist/barranquilla/huellas.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
import {villaCarmen} from '../../../dist/barranquilla/villaCarmen.js'
import {villaPatio98} from '../../../dist/barranquilla/villaPatio98.js'

function leer(nombre){
 const url=new URL('../../../dist/barranquilla/datos/'+nombre+'.bin',import.meta.url)
 const bytes=gunzipSync(readFileSync(url))
 return new Uint8Array(bytes).buffer
}
const abrir=n=>JSON.parse(new TextDecoder().decode(leer(n)))
instalarTerreno(abrir('terreno'))
// Inicio de la prueba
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
const ids=[[752990373],[751868641],[751630065,751630066,751630067,751630068],[751630072,751630071,751630070,751630069]]
const niveles={...abrir('pisos_bajos'),...abrir('pisos')}
const [x,z]=placas['KR 47']['98-10']
assert.ok(ocupa(plantas.get(752990373),x/10,z/10,0))
for(const [i,q] of villaPatio98.entries()){
 assert.equal(q.ocultar.length,ids[i].length)
 for(const [k,[x,z]] of q.ocultar.entries()){
  const id=ids[i][k]
  assert.ok(ocupa(plantas.get(id),x,z,0),q.id+' '+id)
  if([752990373,751868641,751630066,751630067,751630069].includes(id))assert.equal(niveles[id],2)
 }
}
const previos=villaPatio98.map(()=>0)
const vec=new T.Vector3(),mat=new T.Matrix4()
for(const detalle of [false,true]){
 const calle=new T.Group()
 for(const [i,q] of villaPatio98.entries()){
  const [cx,cz]=q.ocultar[0]
  const vecinas=[...plantas].filter(([id,p])=>ocupa(p,cx,cz,49))
  let n=0
  for(const x of [-14,-13])for(const z of [-4,-3]){
   const d=tallerUrbano(x,z,detalle)
   q.dibujar(d)
   const g=d.terminar()
   g.name=q.id;calle.add(g)
   for(const obj of g.children){
    const geo=obj.geometry.attributes.position
    if(!obj.isInstancedMesh)continue
    n+=obj.count
    assert.ok(obj.instanceMatrix.array.every(Number.isFinite))
    if(obj.instanceColor)assert.ok(obj.instanceColor.array.every(Number.isFinite))
    for(let j=0;j<obj.count;j++){
     obj.getMatrixAt(j,mat)
     let propia=null
     for(let k=0;k<geo.count;k++){
      vec.fromBufferAttribute(geo,k).applyMatrix4(mat)
      for(const [id,p] of vecinas)if(ocupa(p,vec.x,vec.z,0)){
       assert.ok(ids[i].includes(id),q.id+' invade '+id+' '+[vec.x,vec.z])
       assert.ok(!propia||propia===id,q.id+' toca dos plantas')
       propia=id
      }
     }
    }
   }
  }
  assert.ok(n>previos[i]&&n<1000,q.id)
  previos[i]=n
 }
 calle.updateMatrixWorld()
 const carmen=villaCarmen[0]
 for(const i of [-14,-13])for(const j of [-4,-3]){
  const d=tallerUrbano(i,j,detalle)
  carmen.dibujar(d)
  const g=d.terminar()
  g.name=carmen.id
  calle.add(g)
 }
 calle.updateMatrixWorld()
 const t=carmen.perspectivas.find(p=>p.vista==='patio'),[cx,h,cz]=t.ojo
 const cam=new T.PerspectiveCamera(t.campo,4/3,.03,95)
 cam.position.set(cx,cota(...t.origen)+h,cz)
 cam.rotation.order='YXZ';cam.rotation.x=-t.inclinacion;cam.rotation.y=-t.rumbo;cam.updateMatrixWorld()
 // La foto vecina solo permite comprobar la posición relativa. La banda
 // entre las dos líneas de visión es demasiado estrecha para identificar
 // el acceso del jardín o confirmar un nombre.
 const r=new T.Raycaster()
 for(const [u,v,id] of [[626,406,'villa-carmen'],[650,406,'villa-jardin-47-98'],[670,424,'villa-jardin-47-98']]){
  r.setFromCamera(new T.Vector2(u/500-1,1-v/375),cam)
  const primerImpacto=r.intersectObject(calle,true)[0]
  assert.equal(primerImpacto?.object.parent.name,id)
 }
 let visitas=0
 for(const [i,q] of villaPatio98.entries()){
  const inicio={vista:'inicio',origen:[q.x,q.z],ojo:[q.x,1.65,q.z],rumbo:q.a,inclinacion:q.elevacion}
  for(const v of [inicio,...q.perspectivas]){
   const [x,h,z]=v.ojo,o=new T.Vector3(x,cota(...v.origen)+h,z)
   for(const [id,p] of plantas)
    assert.ok(!ocupa(p,x,z,.53),q.id+' '+v.vista+' '+id)
   const dir=new T.Vector3(Math.sin(v.rumbo),-Math.tan(v.inclinacion),-Math.cos(v.rumbo)).normalize()
   const golpe=new T.Raycaster(o,dir,.03,69).intersectObject(calle,true)[0]
   assert.ok(golpe&&golpe.distance>1,q.id+' '+v.vista)

   assert.equal(golpe.object.parent.name,q.id)
   visitas++
  }
 }
 console.log(detalle?'Cercanía':'Distancia media',previos.join(' / '),visitas,'vistas')
}
