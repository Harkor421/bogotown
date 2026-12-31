// Bifamiliares de la 102, casas de la 103 y la 104.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../../../dist/three.module.min.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {contorno,leerHuellas,ocupa,ajustarPlanta} from '../../../dist/barranquilla/huellas.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
import {villaCuadra103} from '../../../dist/barranquilla/villaCuadra103.js'
import {villaPeniel} from '../../../dist/barranquilla/villaPeniel.js'
import {villaApartamentos} from '../../../dist/barranquilla/villaApartamentos.js'
import {villaFrentes} from '../../../dist/barranquilla/villaFrentes.js'
import {villaTejas103} from '../../../dist/barranquilla/villaTejas103.js'
import {villaGalicia} from '../../../dist/barranquilla/villaGalicia.js'
import {villaLatitud} from '../../../dist/barranquilla/villaLatitud.js'
import {villaBuhardillas} from '../../../dist/barranquilla/villaBuhardillas.js'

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
for(const [via,n] of [['CL 103','50-15'],['CL 104','50-58']])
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
const ids=[[678022379],[751953595],[751953596],[751953597],[678023892],[678023890],[678023891],[678023893],[678023894],[678023895],[751956995],[751956997]]
// La capa 310 corrige las dos escotaduras y el patio del fondo.
const patios=abrir('patios')
for(const id of [678023892,751956995]){
 const b={huella:plantas.get(id)}
 assert.ok(b.huella&&patios[id])
 ajustarPlanta(b,patios[id])
 assert.equal(b.huella.length,28)
 plantas.set(id,b.huella)
}
for(const [i,q] of villaCuadra103.entries()){
 assert.equal(q.ocultar.length,ids[i].length)
 for(const [j,id] of ids[i].entries()){
  const p=plantas.get(id)
  assert.ok(p,'falta '+id)
  assert.ok(ocupa(p,...q.ocultar[j],0),'centro '+id)
 }
}
const vias=[[-3835.1,-1500.2,-3875.4,-1404.4,3],
 [-3821.9,-1378.9,-3875.4,-1404.4,3],
 [-3875.4,-1404.4,-3935.6,-1433.1,3],
 [-3875.4,-1404.4,-3927.2,-1286.4,3],
 [-3829.8,-1511.7,-3835.1,-1500.2,1],
 [-3883.3,-1547.4,-3829.8,-1511.7,1],
 [-3829.8,-1511.7,-3778.2,-1476,1],
 [-3930.9,-1584.9,-3719.2,-1443.5,3.35],
 [-3722.1,-1437.7,-3764.5,-1351.6,3],
 [-3783.1,-1465.9,-3819.3,-1384.8,3],
 [-3819.3,-1384.8,-3819.8,-1383.5,3],
 [-3819.8,-1383.5,-3821.9,-1378.9,3],
 [-3764.5,-1351.6,-3821.9,-1378.9,3],
 [-3821.9,-1378.9,-3823.8,-1374.5,3],
 [-3823.8,-1374.5,-3873.7,-1261,3],
 [-3778.2,-1476,-3722.1,-1437.7,1],
 [-3712.3,-1452.3,-3927.6,-1592,3.35]]
function libre(x,z,[a,b,c,d,r]){
 const m=c-a,n=d-b,t=Math.max(0,Math.min(1,((x-a)*m+(z-b)*n)/(m*m+n*n)))
 return Math.hypot(x-a-m*t,z-b-n*t)-r
}
for(const q of villaCuadra103)
 for(const v of vias)if(v[4]>1)assert.ok(libre(q.x,q.z,v)>.94,q.id+' sobre la calzada')

const antiguas=[...villaApartamentos,...villaFrentes,...villaTejas103,...villaGalicia,...villaLatitud,...villaBuhardillas,...villaPeniel].filter(q=>q.dibujar)
const previos=villaCuadra103.map(()=>0)
const vec=new T.Vector3(),mat=new T.Matrix4()
for(const detalle of [false,true]){
 const calle=new T.Group()
 for(const [i,q] of villaCuadra103.entries()){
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
   assert.ok(!villaCuadra103.some(t=>t.id===g?.object.parent.name),q.id+' '+v.vista)
  }
 }
 let visitas=0
 for(const q of villaCuadra103){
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
