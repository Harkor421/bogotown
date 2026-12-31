// La carrera 50 frente a Santoral, desde la 108 hacia la 110.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../../../dist/three.module.min.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {contorno,leerHuellas,ocupa} from '../../../dist/barranquilla/huellas.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
import {villaFrente50} from '../../../dist/barranquilla/villaFrente50.js'
import {villasPatios} from '../../../dist/barranquilla/villasPatios.js'
import {villaSolar109} from '../../../dist/barranquilla/villaSolar109.js'

function leer(nombre){
 const url=new URL('../../../dist/barranquilla/datos/'+nombre+'.bin',import.meta.url)
 const bytes=gunzipSync(readFileSync(url))
 return new Uint8Array(bytes).buffer
}
const abrir=n=>JSON.parse(new TextDecoder().decode(leer(n)))
instalarTerreno(abrir('terreno'))
// Inicio de la prueba
globalThis.document={createElement:()=>({getContext:()=>new Proxy({},{get:(o,k)=>o[k]??(()=>({addColorStop(){},data:[]}))})})}

const placas=abrir('numeracion')
for(const s of ['109-17','109-33'])assert.ok(placas['KR 50'][s])
assert.ok(placas['CL 109']['49E-87'])
const plantas=new Map()
for(const sector of [3,4]){
 const manzanas=new Map(),d=new DataView(leer('casas'+sector))
 for(let k=0;k<d.byteLength;){
  const i=d.getInt8(k++),j=d.getInt8(k++),n=d.getUint16(k,true)
  manzanas.set(i*1000+j,{i,j,n})
  k+=2+11*n
 }
 leerHuellas(leer('huellas'+sector),manzanas)
 for(const k of [-17007,-17006,-17005,-16007,-16006,-16005]){
  const m=manzanas.get(k)
  if(!m)continue
  for(const j of m.inicios){
   const p=contorno(m,j)
   if(p)plantas.set(m.contornos.getUint32(j,true),p)
  }
 }
}
const ids=[[707107797],[707107807,707107806],[707107808]]
for(const [i,q] of villaFrente50.entries()){
 assert.equal(q.ocultar.length,ids[i].length)
 for(const [j,id] of ids[i].entries()){
  const p=plantas.get(id)
  assert.ok(p,'falta '+id)
  assert.ok(ocupa(p,...q.ocultar[j],0),'centro '+id)
 }
}
function ajuste(p,muros){
 let comun=0,union=0
 const X=p.filter((_,k)=>!(k%2)),Z=p.filter((_,k)=>k%2)
 for(let x=Math.min(...X)-1;x<=Math.max(...X)+1;x+=.2)
 for(let z=Math.min(...Z)-1;z<=Math.max(...Z)+1;z+=.2){
  const a=ocupa(p,x,z,0),b=muros.some(t=>ocupa(t,x,z,0))
  if(a||b)union++
  if(a&&b)comun++
 }
 return comun/union
}

const vias=[[-4176.3,-1547.8,-4250.9,-1583.3,3],[-4131.7,-1526.7,-4169.9,-1544.7,3],
 [-4169.9,-1544.7,-4176.3,-1547.8,3],[-4232.6,-1432.8,-4176.3,-1547.8,3],
 [-4249.2,-1578.4,-4182.5,-1545.5,1],[-4182.5,-1545.5,-4235.4,-1438.3,1]]
function libre(x,z,[a,b,c,d,r]){
 const m=c-a,n=d-b,t=Math.max(0,Math.min(1,((x-a)*m+(z-b)*n)/(m*m+n*n)))
 return Math.hypot(x-a-m*t,z-b-n*t)-r
}
for(const q of villaFrente50)
 for(const v of vias)if(v[4]>1)assert.ok(libre(q.x,q.z,v)>.94,q.id+' sobre la calzada')

const previos=villaFrente50.map(()=>0)
const vec=new T.Vector3(),mat=new T.Matrix4()
for(const detalle of [false,true]){
 const calle=new T.Group()
 for(const [i,q] of villaFrente50.entries()){
  const [cx,cz]=q.ocultar[0]
  const vecinas=[...plantas].filter(([id,p])=>ocupa(p,cx,cz,52))
  const bases=new Map()
  let n=0
  for(const x of [-17,-16])for(const z of [-7,-6,-5]){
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
     const m=mat.elements
     if(m[5]>4.12&&Math.hypot(m[8],m[10])>1&&Math.hypot(m[0],m[2])>2){
      const p=[]
      for(const [u,v] of [[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]]){
       vec.set(u,0,v).applyMatrix4(mat)
       p.push(vec.x,vec.z)
      }
      const num=ids[i].find(k=>ocupa(plantas.get(k),m[12],m[14],0))
      assert.ok(num)
      if(!bases.has(num))bases.set(num,[])
      bases.get(num).push(p)
     }
     let propia=null
     for(let k=0;k<geo.count;k++){
      vec.fromBufferAttribute(geo,k).applyMatrix4(mat)
      for(const v of vias)assert.ok(libre(vec.x,vec.z,v)>.21,q.id+' en el paso')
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
  for(const num of ids[i]){
   const coef=ajuste(plantas.get(num),bases.get(num))
   if(detalle)console.log(num,(100*coef).toFixed(2))
   assert.ok(coef>.98,num+' '+coef)
  }
 }
 for(const q of [...villasPatios,...villaSolar109]){
  for(const i of [-17,-16])for(const j of [-7,-6,-5]){
   const d=tallerUrbano(i,j,detalle)
   q.dibujar(d)
   const g=d.terminar()
   g.name=q.id
   calle.add(g)
  }
 }
 calle.updateMatrixWorld()
 // Ajustes de abril y agosto sobre las hileras y vasos de los vecinos.
 // El ajuste de mayo ya figura en la ficha de Villa Castelo y Santoral.
 const fotos=[
  [-4167.068,155.396,-1865.209,2.746025,.655558,537.949,768,512,-.010208],
  [-4158.62,148.08,-1852.2,2.771,.679,739,1000,667,0],
  [-4176.83,151.016,-1877.359,2.723122,.606609,564.123,768,512,-.024846]
 ]
 const {sin,cos}=Math
 for(const [i,[u,v,h,pix]] of [
  [0,[0,0,9.356,[[600,61],[816,32],[602,59]]]],
  [1,[.313,3.306,6.797,[[677,80],[937,65],[683,81]]]]
 ]){
  const q=villaFrente50[i],[x,z]=q.ocultar[0],a=i?2.710996:2.676435
  const blanco=new T.Vector3(x+cos(a)*u+sin(a)*v,cota(x,z)+h,z-sin(a)*u+cos(a)*v)
  for(const [j,[ox,oy,oz,rumb,inc,f,W,H,giro]] of fotos.entries()){
   const ojo=new T.Vector3(ox,oy,oz)
   const d=blanco.clone().sub(ojo),D=d.length()
   const eje=sin(rumb)*d.x-cos(rumb)*d.z,lado=cos(rumb)*d.x+sin(rumb)*d.z
   const vertical=cos(inc)*d.y+sin(inc)*eje
   const escala=f/(cos(inc)*eje-sin(inc)*d.y)
   const px=W*.5+escala*(cos(giro)*lado+sin(giro)*vertical)
   const py=H*.5+escala*(sin(giro)*lado-cos(giro)*vertical)
   const [cu,cv]=pix[j]
   assert.ok(Math.hypot(px-cu,py-cv)<(j===1?21:9),q.id+' foto '+j)
   const ray=new T.Raycaster(ojo,d.normalize(),.001,D+1)
   const t=ray.intersectObject(calle,true)[0]
   assert.ok(t&&t.object.parent.name===q.id&&Math.abs(D-t.distance)<.22,
    q.id+' cubierta obstruida '+j)
  }
 }
 let visitas=0
 for(const q of villaFrente50){
  const inicio={vista:'inicio',origen:[q.x,q.z],ojo:[q.x,1.65,q.z],rumbo:q.a,inclinacion:q.elevacion}
  for(const v of [inicio,...q.perspectivas]){
   const [x,h,z]=v.ojo,o=new T.Vector3(x,cota(...v.origen)+h,z)
   for(const [id,p] of plantas)
    assert.ok(!ocupa(p,x,z,.53),q.id+' '+v.vista+' '+id)
   const dir=new T.Vector3(Math.sin(v.rumbo),-Math.tan(v.inclinacion),-Math.cos(v.rumbo)).normalize()
   const golpe=new T.Raycaster(o,dir,.03,69).intersectObject(calle,true)[0]
   assert.ok(golpe&&golpe.distance>1,q.id+' '+v.vista)
   assert.ok(golpe.object.parent.name===q.id,q.id+' '+v.vista+' encontró '+golpe.object.parent.name)
   
   visitas++
  }
 }
 console.log(detalle?'Cercanía':'Distancia media',previos.join(' / '),visitas,'vistas')
}
