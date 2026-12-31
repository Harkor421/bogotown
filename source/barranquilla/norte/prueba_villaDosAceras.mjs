// Carrera 48 entre las calles 98 y 99.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../../../dist/three.module.min.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {contorno,leerHuellas,ocupa} from '../../../dist/barranquilla/huellas.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
import {villa49C96} from '../../../dist/barranquilla/villa49C96.js'
import {villaDosAceras} from '../../../dist/barranquilla/villaDosAceras.js'
import {villaGemelas48} from '../../../dist/barranquilla/villaGemelas48.js'
import {villaPatio98} from '../../../dist/barranquilla/villaPatio98.js'
import {villaCarmen} from '../../../dist/barranquilla/villaCarmen.js'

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
assert.ok(placas['KR 48']['96A-65'])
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
const ids=[[63],[62,61],[60,59],[84,76],[85],[81],[82,83],[80],[93]].map(a=>a.map(n=>751630000+n))
const niveles={...abrir('pisos_bajos'),...abrir('pisos')}
for(const [i,q] of villaDosAceras.entries()){
 assert.equal(q.ocultar.length,ids[i].length)
 for(const [k,id] of ids[i].entries()){
  assert.ok(ocupa(plantas.get(id),...q.ocultar[k],0))
  const j=id-751630000
  if(j!==59)assert.equal(niveles[id],j===80?3:[63,76,82,83,84].includes(j)?1:2)
 }
}
const centro=[-3421.6,-834.6],A=Math.PI-Math.atan2(7.1,14.7),C=Math.cos(A),S=Math.sin(A)
const mundo=(u,v)=>[centro[0]+u*C+v*S,centro[1]-u*S+v*C]
assert.ok(ocupa(plantas.get(751630059),-3469.25,-852.1,0))
for(const [num,id] of [[28,84],[44,85],[60,81],[78,83],[94,80],[110,93],[77,63],[93,62],[109,60]]){
 const [x,z]=placas['KR 48']['98-'+num].map(x=>x*.1)
 const v=num%2?-.1:.1
 let primera
 for(let j=0;j<240&&!primera;j++){
  for(const n of ids.flat())if(ocupa(plantas.get(n),x+S*v*j,z+C*v*j,0))primera=n
 }
 assert.equal(primera,751630000+id)
}

// Paños, ventanas y hastiales del #98-59 C2 en la segunda foto
// de Ciencuadras. Este encuadre mide las posiciones aparentes desde
// la acera. No se conoce la focal ni la orientación de la cámara real.
const puntos=[
 [0,1.6023,17.818,285,299],
 [0,-0.5027,17.818,292,455],
 [5.09,1.5919,17.818,609,323],
 [5.09,-0.5131,17.818,603,446],
 [8.69,1.5528,17.818,748,333],
 [8.69,-0.5522,17.818,744,444],
 [2.612,6.922,10.716,437,151],
 [2.612,3.95,10.527,435,252],
 [2.612,4.685,10.527,435,231],
 [6.678,5.234,11.07,546,230],
 [0.008,2.605,11.309,333,274],
 [5.251,2.605,11.309,514,299]
]
function foto(calle,v,o){
 const cam=new T.PerspectiveCamera(v.campo,4/3,.03,120)
 cam.position.copy(o)
 cam.rotation.order='YXZ'
 cam.rotation.y=-v.rumbo
 cam.rotation.x=-v.inclinacion
 cam.updateMatrixWorld()
 let e=0
 for(const [u,h,z,U,V] of puntos){
  const [x,b]=mundo(u,z),p=new T.Vector3(x,cota(...centro)+h,b)
  const r=p.project(cam),d=Math.hypot((1+r.x)*512-U,(1-r.y)*384-V)
  assert.ok(d<22)
  e+=d*d
 }
 const rms=Math.sqrt(e/puntos.length)
 console.log('RMS C2',rms.toFixed(2),'px')
 assert.ok(rms<13)
 // En la esquina derecha se comprueba que la basa y la lámpara
 // añadidas se ven desde la calle, fuera de la reja de la casa 2.
 for(const [u,h,U,V] of [[12.075,.301,868,409],[16.641,2.494,1003,314],[14.854,2.052,954,334]]){
  const [x,z]=mundo(u,17.866)
  const p=new T.Vector3(x,cota(x,z)+h,z),l=p.distanceTo(o),r=p.clone().project(cam)
  const v=new T.Raycaster(o,p.clone().sub(o).normalize(),.01,l+1).intersectObject(calle,true)[0]
  assert.equal(v?.object.parent.name,'villa-reja-48-77')
  assert.ok(Math.abs(v.distance-l)<.21)
  assert.ok(Math.hypot((1+r.x)*512-U,(1-r.y)*384-V)<7)
 }
}
function vecinas(calle){
 const q=villaGemelas48[0],s=villaDosAceras[0].solidos[0]
 // Eje de la 48 en este tramo. El juego reserva 3,2 m a cada lado.
 const margen=(x,z)=>Math.abs((-143.6)*(z+828)+69.2*(x+3351.2))/Math.hypot(143.6,69.2)-3.2
 for(let j=0;j<4;j++){
  for(let k=0;k<=100;k++){
   const n=(j+1)%4,X=s[2*j]+(s[2*n]-s[2*j])*k*.01,Z=s[2*j+1]+(s[2*n+1]-s[2*j+1])*k*.01
   assert.ok(margen(X,Z)>3)
   for(const p of q.solidos)assert.ok(!ocupa(p,X,Z,0))
   for(const p of plantas.values())assert.ok(!ocupa(p,X,Z,0))
  }
 }
 const visit=(t,v)=>{
  const [x,h,z]=v.ojo,o=new T.Vector3(x,cota(...v.origen)+h,z)
  const dir=new T.Vector3(Math.sin(v.rumbo),-Math.tan(v.inclinacion),-Math.cos(v.rumbo)).normalize()
  const golpe=new T.Raycaster(o,dir,.01,69).intersectObject(calle,true)[0]
  assert.equal(golpe?.object.parent.name,t.id)
  assert.ok(!ocupa(s,x,z,.43))
 }
 for(const t of [q,...villaCarmen]){
  visit(t,{ojo:[t.x,1.65,t.z],origen:[t.x,t.z],rumbo:t.a,inclinacion:t.elevacion||0})
  for(const v of t.perspectivas)visit(t,v)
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

const previos=villaDosAceras.map(()=>0)
const vec=new T.Vector3(),mat=new T.Matrix4()
for(const detalle of [false,true]){
 const calle=new T.Group()
 for(const [i,q] of villaDosAceras.entries()){
  const [cx,cz]=q.ocultar[0]
  const vecinas=[...plantas].filter(([id,p])=>ocupa(p,cx,cz,49))
  const bases=new Map()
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
     const m=mat.elements
     if(m[5]>4&&Math.hypot(m[8],m[10])>2&&Math.hypot(m[0],m[2])>2){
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
 for(const q of [...villaGemelas48,...villaPatio98,...villaCarmen,...villa49C96]){
  for(const i of [-14,-13])for(const j of [-4,-3]){
   const d=tallerUrbano(i,j,detalle)
   q.dibujar(d)
   const g=d.terminar()
   g.name=q.id
   calle.add(g)
  }
 }
 calle.updateMatrixWorld()
 vecinas(calle)
 let visitas=0
 for(const q of villaDosAceras){
  const inicio={vista:'inicio',origen:[q.x,q.z],ojo:[q.x,1.65,q.z],rumbo:q.a,inclinacion:q.elevacion}
  for(const v of [inicio,...q.perspectivas]){
   const [x,h,z]=v.ojo,o=new T.Vector3(x,cota(...v.origen)+h,z)
   for(const s of [...villaGemelas48[0].solidos,...villaDosAceras[0].solidos])assert.ok(!ocupa(s,x,z,.43))
   for(const [id,p] of plantas)
    assert.ok(!ocupa(p,x,z,.53),q.id+' '+v.vista+' '+id)
   const dir=new T.Vector3(Math.sin(v.rumbo),-Math.tan(v.inclinacion),-Math.cos(v.rumbo)).normalize()
   const golpe=new T.Raycaster(o,dir,.03,69).intersectObject(calle,true)[0]
   assert.ok(golpe&&golpe.distance>1,q.id+' '+v.vista)
   // La cámara de comparación apunta a C2. El resto, incluida la llegada a pie, al modelo visitado.
   assert.equal(golpe.object.parent.name,v.vista==='vecina'?'villa-48-gemelas':q.id)
   if(v.vista==='vecina')foto(calle,v,o)
   visitas++
  }
 }
 console.log(detalle?'Cercanía':'Distancia media',previos.join(' / '),visitas,'vistas')
}
