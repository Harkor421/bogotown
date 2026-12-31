// Diez plantas en la calle 99 y las carreras 47 y 48.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../../../dist/three.module.min.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {contorno,leerHuellas,ocupa} from '../../../dist/barranquilla/huellas.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
import {villaCostado99} from '../../../dist/barranquilla/villaCostado99.js'
import {villaCastellana99} from '../../../dist/barranquilla/villaCastellana99.js'
import {villaPatios47} from '../../../dist/barranquilla/villaPatios47.js'
import {villaCinco99} from '../../../dist/barranquilla/villaCinco99.js'
import {villaPlantas48} from '../../../dist/barranquilla/villaPlantas48.js'
import {villaDosAceras} from '../../../dist/barranquilla/villaDosAceras.js'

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
for(const s of ['99-52','99-76','99-120'])assert.ok(placas['KR 47'][s])
assert.ok(placas['KR 48']['99-52'])
const plantas=new Map()
for(const sector of [4,5]){
 const manzanas=new Map(),d=new DataView(leer('casas'+sector))
 for(let k=0;k<d.byteLength;){
  const i=d.getInt8(k++),j=d.getInt8(k++),n=d.getUint16(k,true)
  manzanas.set(i*1000+j,{i,j,n})
  k+=2+11*n
 }
 leerHuellas(leer('huellas'+sector),manzanas)
 for(const k of [-15004,-15003,-14004,-14003,-13004,-13003]){
  const m=manzanas.get(k)
  if(!m)continue
  for(const j of m.inicios){
   const p=contorno(m,j)
   if(p)plantas.set(m.contornos.getUint32(j,true),p)
  }
 }
}
const ids=[[674278677],[751630057],[751570673,751570674],[674278674,674278676,674278672],[751570666,674278670,751570669]]
for(const [i,q] of villaCostado99.entries()){
 assert.equal(q.ocultar.length,ids[i].length)
 for(const [j,id] of ids[i].entries()){
  const p=plantas.get(id)
  assert.ok(p,'falta '+id)
  assert.ok(ocupa(p,...q.ocultar[j],0),'centro '+id)
 }
}
assert.ok(ocupa(plantas.get(674278677),-3528.9,-857,0))
// En la panorámica de Sunset las diez plantas quedan detrás o a la izquierda
// del encuadre 4:3 aun al probar la cubierta y la base de cada vértice.
const ang=-1.899,pitch=.056,alto=cota(-3619.9,-1016.9)+35.289
const limite=4/3*Math.tan(55.498*Math.PI/360)
for(const id of ids.flat()){
 const p=plantas.get(id)
 for(let i=0;i<p.length;i+=2){
  const x=p[i]+3629.318,z=p[i+1]+1029.928,lado=Math.cos(ang)*x+Math.sin(ang)*z
  const eje=Math.sin(ang)*x-Math.cos(ang)*z
  for(const h of [-4,12]){
   const y=cota(p[i],p[i+1])+h-alto
   assert.ok(-lado>limite*(Math.cos(pitch)*eje-Math.sin(pitch)*y),String(id))
  }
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

// Intervalos de los ejes que pasan por estos cinco frentes, con su semiancho.
const vias=[[-3527.4,-828.6,-3692.7,-911.7,3.35],[-3525.2,-833.4,-3690.7,-915.9,1],
 [-3525.2,-833.4,-3494.8,-897.2,3.2],[-3494.8,-897.2,-3579.9,-938.2,3],
 [-3579.9,-938.2,-3663.8,-979.5,3]]
function libre(x,z,[a,b,c,d,r]){
 const m=c-a,n=d-b,t=Math.max(0,Math.min(1,((x-a)*m+(z-b)*n)/(m*m+n*n)))
 return Math.hypot(x-a-m*t,z-b-n*t)-r
}
for(const q of villaCostado99)
 for(const v of vias)if(v[4]>1)assert.ok(libre(q.x,q.z,v)>.94,q.id+' sobre la calzada')

const previos=villaCostado99.map(()=>0)
const vec=new T.Vector3(),mat=new T.Matrix4()
for(const detalle of [false,true]){
 const calle=new T.Group()
 for(const [i,q] of villaCostado99.entries()){
  const [cx,cz]=q.ocultar[0]
  const vecinas=[...plantas].filter(([id,p])=>ocupa(p,cx,cz,52))
  const bases=new Map()
  let n=0
  for(const x of [-15,-14,-13])for(const z of [-4,-3]){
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
     if(m[5]>4&&Math.hypot(m[8],m[10])>1&&Math.hypot(m[0],m[2])>2){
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
 for(const q of [...villaCastellana99,...villaPatios47,...villaCinco99,...villaPlantas48,...villaDosAceras]){
  for(const i of [-15,-14,-13])for(const j of [-4,-3]){
   const d=tallerUrbano(i,j,detalle)
   q.dibujar(d)
   const g=d.terminar()
   g.name=q.id
   calle.add(g)
  }
 }
 calle.updateMatrixWorld()
 let visitas=0
 for(const q of [...villaCostado99,...villaCastellana99,...villaCinco99,...villaPlantas48,villaDosAceras.find(p=>p.id==='villa-fondo-48-109')]){
  const inicio={vista:'inicio',origen:[q.x,q.z],ojo:[q.x,1.65,q.z],rumbo:q.a,inclinacion:q.elevacion}
  for(const v of [inicio,...q.perspectivas]){
   const [x,h,z]=v.ojo,o=new T.Vector3(x,cota(...v.origen)+h,z)
   if(villaCostado99.includes(q))for(const [id,p] of plantas)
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
