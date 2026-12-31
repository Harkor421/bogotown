// Seis plantas en el sector de El Crisol.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../../../dist/three.module.min.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {contorno,leerHuellas,ocupa} from '../../../dist/barranquilla/huellas.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
import {villa49C96} from '../../../dist/barranquilla/villa49C96.js'
import {villaCrisol} from '../../../dist/barranquilla/villaCrisol.js'
import {villaRetiro47} from '../../../dist/barranquilla/villaRetiro47.js'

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
const ids=[[751642926,751642925,751642923,751642924,751642927,751642928]]
const niveles={...abrir('pisos_bajos'),...abrir('pisos')}
const q=villaCrisol[0]
assert.equal(q.ocultar.length,6)
for(const [k,id] of ids[0].entries()){
 assert.ok(ocupa(plantas.get(id),...q.ocultar[k],0))
 if(id!==751642924)assert.equal(niveles[id],1)
}
for(const [x,z] of [[-3253.45,-831.55],[-.0297726*109287,-.007517*110611]])
 assert.ok(ocupa(plantas.get(751642926),x,z,0))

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

const previos=villaCrisol.map(()=>0)
const vec=new T.Vector3(),mat=new T.Matrix4()
for(const detalle of [false,true]){
 const calle=new T.Group()
 for(const [i,q] of villaCrisol.entries()){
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
 for(const q of [...villaRetiro47,...villa49C96]){
  for(const i of [-14,-13])for(const j of [-4,-3]){
   const d=tallerUrbano(i,j,detalle)
   q.dibujar(d)
   const g=d.terminar()
   g.name=q.id
   calle.add(g)
  }
 }
 calle.updateMatrixWorld()
 let visitas=0
 for(const q of villaCrisol){
  const inicio={vista:'inicio',origen:[q.x,q.z],ojo:[q.x,1.65,q.z],rumbo:q.a,inclinacion:q.elevacion}
  for(const v of [inicio,...q.perspectivas]){
   const [x,h,z]=v.ojo,o=new T.Vector3(x,cota(...v.origen)+h,z)
   for(const [id,p] of plantas)
    assert.ok(!ocupa(p,x,z,.53),q.id+' '+v.vista+' '+id)
   const dir=new T.Vector3(Math.sin(v.rumbo),-Math.tan(v.inclinacion),-Math.cos(v.rumbo)).normalize()
   const golpe=new T.Raycaster(o,dir,.03,69).intersectObject(calle,true)[0]
   assert.ok(golpe&&golpe.distance>1,q.id+' '+v.vista)
   assert.equal(golpe.object.parent.name,q.id)
   console.log(v.vista,golpe.distance.toFixed(1))
   visitas++
  }
 }
 console.log(detalle?'Cercanía':'Distancia media',previos.join(' / '),visitas,'vistas')
}
