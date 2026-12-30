// Edificios de cuatro pisos de las carreras 48 y 49C y calles 98 y 99.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../../../dist/three.module.min.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {contorno,leerHuellas,ocupa} from '../../../dist/barranquilla/huellas.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
import {villaOccidente} from '../../../dist/barranquilla/villaOccidente.js'
import {villa49C96} from '../../../dist/barranquilla/villa49C96.js'

function leer(nombre){
 const url=new URL('../../../dist/barranquilla/datos/'+nombre+'.bin',import.meta.url)
 const bytes=gunzipSync(readFileSync(url))
 return new Uint8Array(bytes).buffer
}
const abrir=n=>JSON.parse(new TextDecoder().decode(leer(n)))
instalarTerreno(abrir('terreno'))
globalThis.document={createElement:()=>({getContext:()=>new Proxy({},{get:(o,k)=>o[k]??(()=>{})})})}

const placas=abrir('numeracion')
assert.ok(placas['KR 48']['96A-65']&&placas['KR 49C']['96A-110'])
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
const ids=[683780542,751615020,751642932,751630086,751630094]
const elixir=villaOccidente.find(q=>q.id==='villa-elixir')
const placa=(via,n)=>placas[via][n].map(x=>x*.1)
assert.ok(ocupa(plantas.get(751642947),...placa('KR 48','96A-68'),0))
assert.ok(ocupa(plantas.get(751615022),...placa('KR 49C','96A-110'),0))
assert.ok(!ocupa(plantas.get(751615020),...placa('KR 49C','96A-110'),18))
const centros=villa49C96.map(q=>q.ocultar[0])
const niveles={...abrir('pisos_bajos'),...abrir('pisos')},perfiles=abrir('retranqueos')
for(const [i,[x,z]] of centros.entries()){
 assert.ok(ocupa(plantas.get(ids[i]),x,z,0))
 assert.equal(niveles[ids[i]]??perfiles[ids[i]][0],4)
 assert.equal(villa49C96[i].pisosJuego,4)
 assert.equal(villa49C96[i].alturaJuego,12.48)
}

// Coordenadas del alzado relativas a la puerta y píxeles en la
// fotografía de 1000 × 750. La prueba no descarga la fotografía.
const foto=[
 [-0.662,0.654,0,572,665],
 [0.662,0.654,0,681,689],
 [-0.662,3.083,0,572,474],
 [0.662,3.083,0,660,466],
 [0,3.247,0,612,459],
 [-1.919,0.654,0,494,647],
 [-1.919,3.556,0,502,460],
 [1.766,3.556,0,746,417],
 [1.766,0.654,0,818,709],
 [-2.144,3.597,1.25,438,434],
 [-1.723,4.39,1.246,468,376],
 [0.854,4.39,1.246,631,321],
 [-1.723,5.117,1.25,465,336],
 [0.854,5.117,1.25,621,278],
 [-1.723,7.256,1.246,489,236],
 [0.854,7.256,1.246,616,160],
 [-1.723,7.983,1.25,488,205],
 [0.854,7.983,1.25,623,127],
 [-1.723,10.122,1.246,498,141],
 [0.854,10.122,1.246,596,58],
 [1.184,4.39,1.246,660,309],
 [3.244,4.39,1.246,878,231],
 [-3.75,3.612,1.7,349,437],
 [-2.16,4.73,1.7,438,358],
 [-0.435,4.007,1.264,544,374]
]
function revisarAlzado(calle,q,d){
 const v=q.perspectivas.find(k=>k.vista==='balcones')
 const [x,h,z]=v.ojo,o=new T.Vector3(x,cota(...v.origen)+h,z)
 const cam=new T.PerspectiveCamera(v.campo,4/3,.03,250)
 cam.position.copy(o)
 cam.rotation.order='YXZ'
 cam.rotation.y=-v.rumbo
 cam.rotation.x=-v.inclinacion
 cam.updateMatrixWorld()
 const [X,Z]=v.origen,A=-q.a,C=Math.cos(A),S=Math.sin(A)
 const punto=(u,y,b)=>new T.Vector3(X+(u-3.096)*C+(b+5.978)*S,cota(X,Z)+y,Z-(u-3.096)*S+(b+5.978)*C)
 const ver=(ojo,p)=>{
  const r=p.clone().sub(ojo),l=r.length()
  const t=new T.Raycaster(ojo,r.normalize(),.03,l+1).intersectObject(calle,true)[0]
  assert.ok(t,'Rayo sin impacto')
  return [t.distance-l,t.object.name]
 }
 let e=0
 for(const [u,y,b,U,V] of foto){
  const p=punto(u,y,b),r=p.clone().project(cam)
  const dist=Math.hypot(500*(1+r.x)-U,375*(1-r.y)-V)
  const [dif,n]=ver(o,p)
  assert.ok(Math.abs(dif)<.52,[U,V,dif,n])
  e+=dist*dist
  assert.ok(dist<25)
 }
 const rms=Math.sqrt(e/foto.length)
 console.log('Laura Patricia, error RMS en píxeles',rms.toFixed(2))
 assert.ok(rms<13)
 if(d){
  const p=punto(-.435,4.007,1.264)
  for(const ojo of [o,new T.Vector3(q.x,cota(q.x,q.z)+1.65,q.z)]){
   const [delta,n]=ver(ojo,p)
   assert.ok(Math.abs(delta)<.005)
   assert.equal(n,'Paños de fachada')
  }
 }
}

const previos=villa49C96.map(()=>0)
const vec=new T.Vector3(),mat=new T.Matrix4()
for(const detalle of [false,true]){
 const calle=new T.Group()
 for(const x of [-14,-13]){
  const d=tallerUrbano(x,-4,detalle)
  elixir.dibujar(d)
  calle.add(d.terminar())
 }
 for(const [i,q] of villa49C96.entries()){
  const [cx,cz]=q.ocultar[0],principal=ids[i]
  const vecinas=[...plantas].filter(([id,p])=>id!==principal&&
   !q.ocultar.some(([x,z])=>ocupa(p,x,z,0))&&ocupa(p,cx,cz,49))
  const muros=[]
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
     // Los muros enteros son prismas de más de 12 m de alto y medio
     // metro de fondo. Medir la base ya transformada al mundo del juego.
     if(mat.elements[5]>12&&Math.hypot(mat.elements[8],mat.elements[10])>.5){
      const base=[]
      for(const [u,v] of [[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]]){
       vec.set(u,0,v).applyMatrix4(mat)
       base.push(vec.x,vec.z)
      }
      muros.push(base)
     }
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
  let union=0,comun=0
  const p=plantas.get(principal)
  for(let j=-88;j<=88;j++)for(let l=-88;l<=88;l++){
   const x=q.edificio.x+j*.25,z=q.edificio.z+l*.25
   const a=ocupa(p,x,z,0),b=muros.some(r=>ocupa(r,x,z,0))
   if(a||b)union++
   if(a&&b)comun++
  }
  console.log(q.id,muros.length,'cuerpos',(100*comun/union).toFixed(2),'% de intersección sobre unión')
  assert.ok(comun/union>.985,q.id+' '+comun/union)
 }
 calle.updateMatrixWorld()
 revisarAlzado(calle,villa49C96[3],detalle)
 let visitas=0
 for(const [i,q] of villa49C96.entries()){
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
   const y=a.y-cota(q.edificio.x,q.edificio.z)
   if(v.vista==='planta')assert.ok(Math.abs(y-12.48)<.002)
   else if(v.vista==='inicio')assert.ok(Math.abs(b-[.092,8.88,11.62,5.76,.65][i])<.21&&y>3)
   else if(i===0)assert.ok(b<.3&&y>.96&&y<1.1)
   else if(i===1)assert.ok(Math.abs(b-8.788)<.01)
   else if(i===2)assert.ok(Math.abs(u-3.969)<.01)
   else if(v.vista==='balcones')assert.ok(Math.abs(b-7.228)<.01&&y>4&&y<4.42)
   else if(i===3)assert.ok(Math.abs(b-7.302)<.01)
   else assert.ok(u>10.66&&u<10.85)
   visitas++
  }
 }
 console.log(detalle?'Cercanía':'Distancia media',previos.join(' / '),visitas,'vistas')
}
