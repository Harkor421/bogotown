// Interior de manzana y terraza vecina.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../../../dist/three.module.min.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {contorno,leerHuellas,ocupa} from '../../../dist/barranquilla/huellas.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
import {villaOccidente} from '../../../dist/barranquilla/villaOccidente.js'
import {villaTrasElixir} from '../../../dist/barranquilla/villaTrasElixir.js'

function leer(nombre){
 const url=new URL('../../../dist/barranquilla/datos/'+nombre+'.bin',import.meta.url)
 const bytes=gunzipSync(readFileSync(url))
 return new Uint8Array(bytes).buffer
}
const abrir=n=>JSON.parse(new TextDecoder().decode(leer(n)))
instalarTerreno(abrir('terreno'))
globalThis.document={createElement:()=>({getContext:()=>new Proxy({},{get:(o,k)=>o[k]??(()=>{})})})}

const placas=abrir('numeracion')
assert.ok(placas['KR 48']['96A-68']&&placas['KR 49C']['96A-65'])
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
const ids=[751642951]
const elixir=villaOccidente.find(q=>q.id==='villa-elixir')
const placa=(via,n)=>placas[via][n].map(x=>x*.1)
assert.ok(ocupa(plantas.get(751642947),...placa('KR 48','96A-68'),0))
assert.ok(!ocupa(plantas.get(ids[0]),...placa('KR 48','96A-68'),8))
assert.ok(!ocupa(plantas.get(ids[0]),...placa('KR 49C','96A-65'),28))
const centros=villaTrasElixir.map(q=>q.ocultar[0])
const niveles={...abrir('pisos_bajos'),...abrir('pisos')},perfiles=abrir('retranqueos')
for(const [i,[x,z]] of centros.entries()){
 assert.ok(ocupa(plantas.get(ids[i]),x,z,0))
 assert.equal(niveles[ids[i]]??perfiles[ids[i]][0],3)
 assert.equal(villaTrasElixir[i].pisosJuego,3)
 assert.equal(villaTrasElixir[i].alturaJuego,9.36)
}
const previos=villaTrasElixir.map(()=>0)
const vec=new T.Vector3(),mat=new T.Matrix4()
for(const detalle of [false,true]){
 const calle=new T.Group()
 for(const x of [-14,-13]){
  const d=tallerUrbano(x,-4,detalle)
  elixir.dibujar(d)
  calle.add(d.terminar())
 }
 for(const [i,q] of villaTrasElixir.entries()){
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
     // Los muros enteros son prismas de más de 9 m de alto y medio
     // metro de fondo. Medir la base ya transformada al mundo del juego.
     if(mat.elements[5]>9&&Math.hypot(mat.elements[8],mat.elements[10])>.5){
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
 const p=elixir.perspectivas.find(v=>v.vista==='solario')
 const [ex,ey,ez]=p.ojo,cam=new T.Vector3(ex,ey+cota(...p.origen),ez)
 const q0=villaTrasElixir[0],A=-q0.a
 for(const [a,px,py] of [[2.334,293,14],[3.556,321,13]]){
  const {x,z}=q0.edificio
  const destino=new T.Vector3(x-a*Math.cos(A)-7.105*Math.sin(A),8.871+cota(x,z),
   z+a*Math.sin(A)-7.105*Math.cos(A))
  const delta=destino.clone().sub(cam)
  // Encuadre oblicuo de la foto de 333 × 500 px desde el solario.
  const {x:X,y:Y,z:Z}=delta,r=p.rumbo,i=-p.inclinacion
  const u=X*Math.cos(r)+Z*Math.sin(r),f=X*Math.sin(r)-Z*Math.cos(r)
  const v=f*Math.sin(i)-Y*Math.cos(i),t=f*Math.cos(i)+Y*Math.sin(i)
  const k=250/Math.tan(p.campo*Math.PI/360)
  assert.ok(t>0&&Math.hypot(166.5+k*u/t-px,250+k*v/t-py)<10)
  const rayo=new T.Raycaster(cam,delta.normalize(),.02,75)
  const impacto=rayo.intersectObject(calle,true)[0]
  assert.ok(impacto&&impacto.point.distanceTo(destino)<.03)
 }
 let visitas=0
 for(const [i,q] of villaTrasElixir.entries()){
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
   if(v.vista==='inicio')assert.ok(Math.abs(b-8.83)<.01&&y>3)
   else if(v.vista==='planta')assert.ok(Math.abs(y-9.36)<.002)
   else assert.ok(Math.abs(u+2.334)<.11&&Math.abs(y-8.871)<.02&&b< -7.09)
   visitas++
  }
 }
 console.log(detalle?'Cercanía':'Distancia media',previos.join(' / '),visitas,'vistas')
}
