// Plantas de la carrera 47, la esquina de la 98 y la calle 96A.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../../../dist/three.module.min.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {contorno,leerHuellas,ocupa} from '../../../dist/barranquilla/huellas.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
import {villa49C96} from '../../../dist/barranquilla/villa49C96.js'
import {villaRetiro47} from '../../../dist/barranquilla/villaRetiro47.js'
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
assert.ok(placas['KR 47']['96A-30'])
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
const ids=[[751630074,751630073,751630075],[751642935,751642936,751642934],[751642937],
 [751642929],[751642933],[751874580,751874579,751874578,751874581,751874582]]
const niveles={...abrir('pisos_bajos'),...abrir('pisos')}
const retranqueo=abrir('retranqueos')[751874581]
const placa=(via,n)=>placas[via][n].map(x=>x*.1)
for(const [via,n] of [['KR 48','96A-11'],['CL 96A','47-25']])
 assert.ok(ocupa(plantas.get(751642929),...placa(via,n),0))
for(const [id,n] of [[751630073,'47-37'],[751630074,'47-47'],[751630075,'47-55']]){
 const p=plantas.get(id),[x,z]=placa('CL 98',n)
 assert.ok(ocupa(p,x-9.01,z-4.34,0))
}
for(const [i,q] of villaRetiro47.entries()){
 assert.equal(q.ocultar.length,ids[i].length)
 for(const [k,[x,z]] of q.ocultar.entries()){
  const id=ids[i][k]
  assert.ok(ocupa(plantas.get(id),x,z,0),q.id+' '+id)
  if([751630073,751630074,751630075,751642935,751642936].includes(id))assert.equal(niveles[id],2)
 }
}
assert.equal(retranqueo[0],2)

// Alzado aproximado de la puerta y de las tres molduras en la foto
// de 400 × 200 del aviso 3557073. No se usa para inferir la parcela.
const foto=[
 [-1.095,3.056,0.066,145,123],
 [0.963,3.056,0.066,364,120],
 [-0.822,2.763,0.129,171,150],
 [0.709,2.763,0.129,345,148],
 [-0.663,2.659,0.17,188,160],
 [0.566,2.659,0.17,332,157],
 [-1.189,2.891,0.091,133,139],
 [-1.184,2.56,0.172,134,172],
 [-0.898,3.385,0.856,153,47],
 [0.898,3.385,0.856,387,39],
 [-0.789,3.299,0.798,170,61],
 [0.789,3.299,0.798,374,52],
 [-0.655,3.14,0.718,184,82],
 [0.655,3.14,0.718,354,77]
]
function comprobarDintel(calle,v,A){
 const [x,h,z]=v.ojo,o=new T.Vector3(x,cota(...v.origen)+h,z)
 const cam=new T.PerspectiveCamera(v.campo,2,.03,120)
 cam.position.copy(o)
 cam.rotation.order='YXZ'
 cam.rotation.y=-v.rumbo
 cam.rotation.x=-v.inclinacion
 cam.updateMatrixWorld()
 const [cx,cz]=v.origen,C=Math.cos(A),S=Math.sin(A)
 let e=0
 for(const [u,y,b,U,V] of foto){
  const p=new T.Vector3(cx+(u+.972)*C+(b+6.406)*S,cota(cx,cz)+y,cz-(u+.972)*S+(b+6.406)*C)
  const r=p.clone().project(cam)
  const dist=Math.hypot(200*(1+r.x)-U,100*(1-r.y)-V)
  const dir=p.clone().sub(o),l=dir.length()
  const impacto=new T.Raycaster(o,dir.normalize(),.03,l+1).intersectObject(calle,true)[0]
  assert.ok(impacto&&Math.abs(impacto.distance-l)<.12,'Puerta '+[U,V])
  assert.ok(dist<5)
  e+=dist*dist
 }
 console.log('Puerta de la 96A, error RMS en píxeles',Math.sqrt(e/foto.length).toFixed(2))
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

const previos=villaRetiro47.map(()=>0)
const vec=new T.Vector3(),mat=new T.Matrix4()
for(const detalle of [false,true]){
 const calle=new T.Group()
 for(const [i,q] of villaRetiro47.entries()){
  const [cx,cz]=q.ocultar[0]
  const vecinas=[...plantas].filter(([id,p])=>ocupa(p,cx,cz,49))
  const bases=new Map(),altas=[],esquina=[]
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
     if(m[5]>2.8&&Math.hypot(m[8],m[10])>2&&Math.hypot(m[0],m[2])>2){
      const p=[]
      for(const [u,v] of [[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]]){
       vec.set(u,0,v).applyMatrix4(mat)
       p.push(vec.x,vec.z)
      }
      const num=ids[i].find(k=>ocupa(plantas.get(k),m[12],m[14],0))
      assert.ok(num)
      if(num===751642929&&m[5]<4.18)esquina.push([Math.hypot(m[0],m[2]),Math.hypot(m[8],m[10])])
      if(num===751642929&&Math.abs(m[5]-4.17)<.002){
       assert.ok(Math.abs(Math.hypot(m[0],m[2])-7.699)<.002)
       assert.ok(Math.abs(Math.hypot(m[8],m[10])-11.812)<.002)
      }else if(m[5]<3.1&&num===751874581)altas.push(p)
      else{
       if(!bases.has(num))bases.set(num,[])
       bases.get(num).push(p)
      }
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
  if(ids[i].includes(751642929)){
   assert.equal(esquina.length,2)
   const [baja,alta]=esquina.sort((a,b)=>a[0]-b[0])
   assert.ok(Math.abs(alta[0]-baja[0]-2)<.002)
   assert.ok(Math.abs(alta[1]-baja[1]-1)<.002)
  }
  if(ids[i].includes(751874581)){
   assert.equal(altas.length,2)
   const coef=ajuste(retranqueo[2][1].map(x=>x*.1),altas)
   console.log('Segunda planta en L',(100*coef).toFixed(2))
   assert.ok(coef>.975)
  }
 }
 calle.updateMatrixWorld()
 for(const q of [...villaPatio98,...villa49C96]){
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
 for(const [i,q] of villaRetiro47.entries()){
  const inicio={vista:'inicio',origen:[q.x,q.z],ojo:[q.x,1.65,q.z],rumbo:q.a,inclinacion:q.elevacion}
  for(const v of [inicio,...q.perspectivas]){
   const [x,h,z]=v.ojo,o=new T.Vector3(x,cota(...v.origen)+h,z)
   for(const [id,p] of plantas)
    assert.ok(!ocupa(p,x,z,.53),q.id+' '+v.vista+' '+id)
   const dir=new T.Vector3(Math.sin(v.rumbo),-Math.tan(v.inclinacion),-Math.cos(v.rumbo)).normalize()
   const golpe=new T.Raycaster(o,dir,.03,69).intersectObject(calle,true)[0]
   assert.ok(golpe&&golpe.distance>1,q.id+' '+v.vista)

   assert.equal(golpe.object.parent.name,q.id)
   if(v.vista==='dintel')comprobarDintel(calle,v,1.107728)
   visitas++
  }
 }
 console.log(detalle?'Cercanía':'Distancia media',previos.join(' / '),visitas,'vistas')
}
