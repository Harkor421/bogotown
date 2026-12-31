// Esquinas entre la 105 y 106 y cubierta de la carrera 50.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../../../dist/three.module.min.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {contorno,leerHuellas,ocupa} from '../../../dist/barranquilla/huellas.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
import {villaEsquinas105} from '../../../dist/barranquilla/villaEsquinas105.js'
import {villaLoft109} from '../../../dist/barranquilla/villaLoft109.js'
import {villaTower19} from '../../../dist/barranquilla/villaTower19.js'
import {villaFrente50} from '../../../dist/barranquilla/villaFrente50.js'
import {villaTiendas} from '../../../dist/barranquilla/villaTiendas.js'
import {villaFrentes} from '../../../dist/barranquilla/villaFrentes.js'
import {villaCubiertas105} from '../../../dist/barranquilla/villaCubiertas105.js'
import {villaTejas106} from '../../../dist/barranquilla/villaTejas106.js'
import {villaBalaustres} from '../../../dist/barranquilla/villaBalaustres.js'
import {villasPatios} from '../../../dist/barranquilla/villasPatios.js'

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
for(const [via,n] of [['CL 105','49E-29'],['CL 106','49E-75'],['KR 50','105-23'],['KR 49E','105E-26']])
 assert.ok(placas[via][n],via+' '+n)
const plantas=new Map()
for(const sector of [3,4]){
 const manzanas=new Map(),d=new DataView(leer('casas'+sector))
 for(let k=0;k<d.byteLength;){
  const i=d.getInt8(k++),j=d.getInt8(k++),n=d.getUint16(k,true)
  manzanas.set(i*1000+j,{i,j,n})
  k+=2+11*n
 }
 leerHuellas(leer('huellas'+sector),manzanas)
 for(const k of [-17007,-17006,-17005,-16007,-16006,-16005,-15007,-15006,-15005]){
  const m=manzanas.get(k)
  if(!m)continue
  for(const j of m.inicios){
   const p=contorno(m,j)
   if(p)plantas.set(m.contornos.getUint32(j,true),p)
  }
 }
}
const ids=[[1244655647],[703270348],[703270349],[703270350],[706644911],[706644912],[751942761],[751942762],[751942763],[751951945],[1244655638]]
const placa=(v,n)=>placas[v][n].map(x=>x*.1)
assert.ok(ocupa(plantas.get(703270348),...placa('KR 50','105-23'),0))
assert.ok(ocupa(plantas.get(751942763),...placa('KR 49E','105E-26'),0))
// Las cuatro consultas comparten estos seis orígenes. Cada terna
// compara el ajuste métrico de un marcador con el polígono indicado.
const puestos=[[-4012,-1398],[-4035,-1456],[-4069,-1426],[-3953,-1327],[-3971,-1387],[-4018,-1333]]
for(const [id,x,z,dentro,distancias] of [
 [751942762,-3991.79,-1359.01,true,[44,106,102,50,35,37]],
 [751942763,-3995.28,-1349.96,true,[51,113,106,48,44,28]],
 [1244655638,-4032.67,-1415.39,false,[27,41,38,119,68,84]],
 [706644911,-4032.20,-1441.32,false,[48,15,40,139,82,109]]
]){
 for(const [i,[u,v]] of puestos.entries())
  assert.ok(Math.abs(Math.hypot(u-x,v-z)-distancias[i])<1.2,id+' distancia '+i)
 assert.equal(!!ocupa(plantas.get(id),x,z,0),dentro)
}
for(const [i,q] of villaEsquinas105.entries()){
 assert.equal(q.ocultar.length,ids[i].length)
 for(const [j,id] of ids[i].entries()){
  const p=plantas.get(id)
  assert.ok(p,'falta '+id)
  assert.ok(ocupa(p,...q.ocultar[j],0),'centro '+id)
 }
}
const vias=[[-4249.2,-1578.4,-4182.5,-1545.5,1],
 [-4176.3,-1547.8,-4250.9,-1583.3,3],
 [-4262.5,-1538.8,-4249.2,-1578.4,1],
 [-3935.6,-1433.1,-3989.5,-1458.5,3],
 [-3935.6,-1433.1,-3990.2,-1316.3,3],
 [-3875.4,-1404.4,-3935.6,-1433.1,3],
 [-3888.7,-1535.5,-3935.6,-1433.1,3],
 [-4000.6,-1464,-4053.6,-1346.4,3.35],
 [-4040.3,-1340.3,-3989.5,-1458.5,3.35],
 [-4000.6,-1464,-4052,-1488.6,3],
 [-3989.5,-1458.5,-4000.6,-1464,3],
 [-3950.1,-1576,-4000.6,-1464,3.35],
 [-4045.2,-1491.9,-4003.1,-1472.2,1],
 [-4003.1,-1472.2,-3952.9,-1576.3,1],
 [-4040.3,-1340.3,-3990.2,-1316.3,3],
 [-3990.2,-1316.3,-3927.2,-1286.4,3]]
function libre(x,z,[a,b,c,d,r]){
 const m=c-a,n=d-b,t=Math.max(0,Math.min(1,((x-a)*m+(z-b)*n)/(m*m+n*n)))
 return Math.hypot(x-a-m*t,z-b-n*t)-r
}
for(const q of villaEsquinas105)
 for(const v of vias)if(v[4]>1)assert.ok(libre(q.x,q.z,v)>.94,q.id+' sobre la calzada')

const antiguas=[...villaLoft109,...villaTower19,...villaFrente50,...villaTiendas,...villaFrentes,...villaCubiertas105,...villaTejas106,...villaBalaustres,...villasPatios].filter(q=>q.dibujar)
assert.equal(new Set([...antiguas,...villaEsquinas105].map(q=>q.id)).size,antiguas.length+ids.length)
const previos=villaEsquinas105.map(()=>0)
const vec=new T.Vector3(),mat=new T.Matrix4()
for(const detalle of [false,true]){
 const calle=new T.Group()
 for(const [i,q] of villaEsquinas105.entries()){
  const [cx,cz]=q.ocultar[0]
  const vecinas=[...plantas].filter(([id,p])=>ocupa(p,cx,cz,52))
  let n=0,volumen=0
  for(const x of [-17,-16,-15])for(const z of [-7,-6,-5]){
   const d=tallerUrbano(x,z,detalle)
   q.dibujar(d)
   const g=d.terminar()
   g.name=q.id;calle.add(g)
   for(const obj of g.children){
    const geo=obj.geometry.attributes.position
    if(!obj.isInstancedMesh){
     obj.updateMatrix()
     const planta=plantas.get(ids[i][0])
     const esquinas=new Set()
     for(let k=0;k<geo.count;k++){
      vec.fromBufferAttribute(geo,k).applyMatrix4(obj.matrix)
      assert.ok(ocupa(plantas.get(ids[i][0]),vec.x,vec.z,.01),obj.name+' '+[vec.x,vec.z])
      assert.ok(Number.isFinite(vec.y))
      for(let k=0;k<planta.length;k+=2)
       if(Math.hypot(vec.x-planta[k],vec.z-planta[k+1])<.001)esquinas.add(k)
     }
     assert.equal(esquinas.size*2,planta.length)
     volumen++
     continue
    }
    n+=obj.count
    assert.ok(obj.instanceMatrix.array.every(Number.isFinite))
    if(obj.instanceColor)assert.ok(obj.instanceColor.array.every(Number.isFinite))
    for(let j=0;j<obj.count;j++){
     obj.getMatrixAt(j,mat)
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
  assert.equal(volumen,1)
  assert.ok(n>previos[i]&&n<1000,q.id)
  previos[i]=n
 }
 for(const q of antiguas){
  for(const i of [-17,-16,-15])for(const j of [-7,-6,-5]){
   const d=tallerUrbano(i,j,detalle)
   q.dibujar(d)
   const g=d.terminar()
   g.name=q.id
   calle.add(g)
  }
 }
 calle.updateMatrixWorld()
 const {sin,cos}=Math
 // Las cámaras de los otros edificios se conservan, incluso si miran
 // hacia el cielo. Ninguna debe encontrar una de las nuevas mallas delante.
 for(const q of antiguas){
  const inicio={vista:'inicio',origen:[q.x,q.z],ojo:[q.x,1.65,q.z],rumbo:q.a,inclinacion:q.elevacion}
  for(const v of [inicio,...(detalle?q.perspectivas||[]:[])]){
   const [x,h,z]=v.ojo,o=new T.Vector3(x,cota(...v.origen)+h,z)
   const dir=new T.Vector3(sin(v.rumbo),-Math.tan(v.inclinacion),-cos(v.rumbo)).normalize()
   const g=new T.Raycaster(o,dir,.03,69).intersectObject(calle,true)[0]
   assert.ok(!villaEsquinas105.some(t=>t.id===g?.object.parent.name),q.id+' '+v.vista)
  }
 }
 // Ajustes de abril y agosto sobre las hileras y vasos de los vecinos.
 const fotos=[
  [-4167.068,155.396,-1865.209,2.746025,.655558,537.949,768,512,-.010208],
  [-4176.83,151.016,-1877.359,2.723122,.606609,564.123,768,512,-.024846]
 ]

 // Cumbrera, extremo de alero y paño de sombra a izquierda y derecha.
 const q=villaEsquinas105[0],[x,z]=q.ocultar[0],a=2.74307
 assert.equal(q.pisosJuego,2)
 assert.equal(q.alturaJuego,7.34)
 for(const [u,v,h,pix] of [
  [0,2.371,7.34,[[727,89],[732,89]]],
  [-3.824,6.279,6.14,[[714,94],[718,94]]],
  [-1.802,6.308,4.407,[[717,97],[720,97]]],
  [2.977,6.308,4.407,[[727,100],[733,100]]],
  [-1.802,6.308,1.341,[[717,104],[722,104]]]
 ]){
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
   assert.ok(Math.hypot(px-cu,py-cv)<4,q.id+' foto '+j)
   const ray=new T.Raycaster(ojo,d.normalize(),.001,D+1)
   const t=ray.intersectObject(calle,true)[0]
   assert.ok(t&&t.object.parent.name===q.id&&Math.abs(D-t.distance)<.08,
    q.id+' cubierta obstruida '+j)
  }
 }
 let visitas=0
 for(const q of villaEsquinas105){
  const inicio={vista:'inicio',origen:[q.x,q.z],ojo:[q.x,1.65,q.z],rumbo:q.a,inclinacion:q.elevacion}
  const pie=new T.Vector3(q.x,cota(q.x,q.z)+1.65,q.z)
  assert.ok([0,.082,.21].some(y=>{
   const dir=new T.Vector3(sin(q.a),y,-cos(q.a)).normalize()
   const primera=new T.Raycaster(pie,dir,.1,95).intersectObject(calle,true)[0]
   return primera?.object.parent.name===q.id
  }),q.id+' inicio a pie')
  for(const v of [inicio,...q.perspectivas]){
   const [x,h,z]=v.ojo,o=new T.Vector3(x,cota(...v.origen)+h,z)
   assert.ok(h>0&&h<160&&Math.hypot(x-q.x,z-q.z)<q.radio&&Math.hypot(x-v.origen[0],z-v.origen[1])<120)
   assert.ok(Math.abs(v.inclinacion)<1.4&&(!v.campo||(v.campo>=30&&v.campo<=95)))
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
