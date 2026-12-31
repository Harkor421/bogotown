// La 49C desde el lote. Contraste con el patio de la 49D.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../../../dist/three.module.min.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {contorno,leerHuellas,ocupa} from '../../../dist/barranquilla/huellas.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
import {villaLote49C} from '../../../dist/barranquilla/villaLote49C.js'
import {villaBulevar} from '../../../dist/barranquilla/villaBulevar.js'
import {villaHuesca} from '../../../dist/barranquilla/villaHuesca.js'
import {villaGaleriaAltos} from '../../../dist/barranquilla/villaGaleriaAltos.js'
import {villaCassandra} from '../../../dist/barranquilla/villaCassandra.js'
import {villaTeresita} from '../../../dist/barranquilla/villaTeresita.js'
import {villaPatios49D} from '../../../dist/barranquilla/villaPatios49D.js'
import {villaCasas49D} from '../../../dist/barranquilla/villaCasas49D.js'
import {villaCelosia49D} from '../../../dist/barranquilla/villaCelosia49D.js'
import {villa48Altos} from '../../../dist/barranquilla/villa48Altos.js'
import {villaTramo49c} from '../../../dist/barranquilla/villaTramo49c.js'
import {villaEntreCarreras} from '../../../dist/barranquilla/villaEntreCarreras.js'
import {altosVilla} from '../../../dist/barranquilla/altosVilla.js'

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
for(const [via,n] of [['KR 49C','102-54'],['KR 49C','102-64'],['KR 49C','102-84'],['KR 49C','102-155']])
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
const ids=[[751884082],[751899924],[751899943],[751899944],[751899950],[751899951],[751899955],[751918062],[751884089],[751892506]]
const placa=placas['KR 49C']['102-64'].map(n=>n*.1)
assert.equal(placa[0],-3944.8)
assert.equal(placa[1],-1156)
for(const [i,q] of villaLote49C.entries()){
 assert.equal(q.ocultar.length,ids[i].length)
 for(const [j,id] of ids[i].entries()){
  const p=plantas.get(id)
  assert.ok(p,'falta '+id)
  assert.ok(ocupa(p,...q.ocultar[j],0),'centro '+id)
 }
}
const vias=[[-3885.4,-1105.5,-3921.5,-1038.1,3],
 [-3984.8,-1157.3,-3885.4,-1105.5,3.35],
 [-3885.4,-1105.5,-3858.8,-1094.3,3.35],
 [-3881.1,-1114.2,-3885.4,-1105.5,3],
 [-3881.1,-1114.2,-4030.9,-1191.8,3.35],
 [-3857.4,-1105.2,-3881.1,-1114.2,3.35],
 [-3846,-1186,-3881.1,-1114.2,3],
 [-3858.8,-1094.3,-3846.5,-1092.5,3.35],
 [-4035,-1183.4,-3984.8,-1157.3,3.35],
 [-4060.7,-1200.9,-4035,-1183.4,3.35],
 [-4030.9,-1191.8,-4051.3,-1206.2,3.35],
 [-4010.6,-1151,-4011.5,-1150.6,2.15],
 [-4011.5,-1150.6,-4025.5,-1125.9,2.15],
 [-3993.4,-1141.4,-4010.6,-1151,2.15],
 [-4100,-1181.8,-4069.7,-1185.8,2.15],
 [-3985.5,-1155.6,-3992.2,-1142.2,2.15],
 [-3992.2,-1142.2,-3993.4,-1141.4,2.15],
 [-3984.8,-1157.3,-3985.5,-1155.6,2.15],
 [-3928.3,-1220.8,-3933.3,-1210.2,2.15],
 [-4051.3,-1206.2,-4060.7,-1200.9,3],
 [-4051.3,-1206.2,-4062.7,-1218.7,3.35],
 [-4062.7,-1218.7,-4071.6,-1234.6,3.35],
 [-4060.7,-1200.9,-4107.4,-1193.7,3],
 [-4070.7,-1211.6,-4060.7,-1200.9,3.35],
 [-3827.8,-1092.3,-3782.5,-1098.2,3.35],
 [-3782.5,-1098.2,-3766.8,-1099.5,3.35],
 [-3782.8,-1108.6,-3809,-1105.8,3.35],
 [-3809,-1105.8,-3837.3,-1102.9,3.35],
 [-3772.8,-1110.2,-3782.8,-1108.6,3.35],
 [-3766.8,-1099.5,-3757.5,-1099,3.35],
 [-3846.5,-1092.5,-3827.8,-1092.3,3.35],
 [-3763.1,-1110.5,-3772.8,-1110.2,3.35],
 [-3757.5,-1099,-3746.2,-1096.9,3.35],
 [-3746.2,-1096.9,-3731.3,-1091.7,3.35],
 [-3755.3,-1110,-3763.1,-1110.5,3.35],
 [-3747.1,-1108.7,-3755.3,-1110,3.35],
 [-3736.7,-1105.9,-3747.1,-1108.7,3.35],
 [-3731.3,-1091.7,-3691.7,-1075,3.35],
 [-3686.9,-1085,-3736.7,-1105.9,3.35]]
function libre(x,z,[a,b,c,d,r]){
 const m=c-a,n=d-b,t=Math.max(0,Math.min(1,((x-a)*m+(z-b)*n)/(m*m+n*n)))
 return Math.hypot(x-a-m*t,z-b-n*t)-r
}
for(const q of villaLote49C)
 for(const v of vias)if(v[4]>1)assert.ok(libre(q.x,q.z,v)>.94,q.id+' sobre la calzada')

// La abertura del solar se mantiene libre en ambos sentidos.
const solar=villaLote49C.find(q=>q.id==='villa-solar-64')
assert.equal(solar.solidos.length,solar.altosSolidos.length)
for(const [j,p] of solar.solidos.entries()){
 assert.ok(solar.altosSolidos[j]>0)
 for(let i=0;i<p.length;i+=2){
  const k=(i+2)%p.length
  for(let n=0;n<=25;n++){
   const x=p[i]+(p[k]-p[i])*n/25,z=p[i+1]+(p[k+1]-p[i+1])*n/25
   for(const v of vias)assert.ok(libre(x,z,v)>.31)
   for(const id of [751899950,751918062,751899947])assert.ok(!ocupa(plantas.get(id),x,z,0),'cierre contra '+id)
  }
 }
}
for(let i=0;i<=92;i++){
 const a=-.443,u=-.28,v=3.2-.35*i
 const x=placa[0]+u*Math.cos(a)+v*Math.sin(a),z=placa[1]-u*Math.sin(a)+v*Math.cos(a)
 for(const p of solar.solidos)assert.ok(!ocupa(p,x,z,.61),'paso por el 102-64')
}
const antiguas=[...villaBulevar,...villaHuesca,...villaGaleriaAltos,...villaCassandra,...villaTeresita,...villaPatios49D,...villaCasas49D,...villaCelosia49D,...villa48Altos,...villaTramo49c,...villaEntreCarreras,...altosVilla].filter(q=>q.dibujar)
assert.equal(new Set([...antiguas,...villaLote49C].map(q=>q.id)).size,antiguas.length+ids.length)
const previos=villaLote49C.map(()=>0)
const vec=new T.Vector3(),mat=new T.Matrix4()
for(const detalle of [false,true]){
 const calle=new T.Group()
 for(const [i,q] of villaLote49C.entries()){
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
     const planta=i===1?[-4035.344,-1177.77,-4046.6,-1157.3,-4037.4,-1152.3,-4026.144,-1172.77]:plantas.get(ids[i][0])
     const esquinas=new Set()
     for(let k=0;k<geo.count;k++){
      vec.fromBufferAttribute(geo,k).applyMatrix4(obj.matrix)
      for(const v of vias)assert.ok(libre(vec.x,vec.z,v)>.21,q.id+' muro sobre vía')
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
   assert.ok(!villaLote49C.some(t=>t.id===g?.object.parent.name),q.id+' '+v.vista)
  }
 }
 // El rayo central de la toma del solar da en su tapia trasera.
 // Las visuales altas deben alcanzar la antigua hilera sobre la 49D.
 const foto=solar.perspectivas.find(v=>v.vista==='solar')
 const [ox,oh,oz]=foto.ojo
 const o=new T.Vector3(ox,cota(...foto.origen)+oh,oz)
 const hFoto=374
 function punto(x,y,z,q,a=-.443){
  const [cx,cz]=q
  return new T.Vector3(cx+cos(a)*x+sin(a)*z,cota(cx,cz)+y,cz-sin(a)*x+cos(a)*z)
 }
 const puntoSolar=(x,y,z)=>punto(x,y,z,placa)
 const A=Math.atan2(116,-220.9)
 const origenHilera=punto(88.046,0,-25.904,[-3846,-1186],A)
 const hilera=(x,y,z)=>punto(x,y,z,[origenHilera.x,origenHilera.z],A)
 function comprobar(obj,id,px,py){
  const d=obj.clone().sub(o)
  const {rumbo:r,inclinacion:b}=foto
  const hor=sin(r)*d.x-cos(r)*d.z
  const esc=hFoto/(cos(b)*hor-sin(b)*d.y)
  const u=200+esc*(cos(r)*d.x+sin(r)*d.z)
  const v=100-esc*(cos(b)*d.y+sin(b)*hor)
  const D=d.length()
  const hit=new T.Raycaster(o,d.normalize(),.015,D+.12).intersectObject(calle,true)[0]
  assert.ok(Math.hypot(u-px,v-py)<6,id+' proyección')
  assert.ok(hit&&hit.object.parent.name===id&&Math.abs(D-hit.distance)<.35,id+' oclusión')
 }
 comprobar(puntoSolar(-1.887,2.746,-5.555),solar.id,131,25)
 comprobar(puntoSolar(1.259,.143,-5.556),solar.id,268,137)
 comprobar(puntoSolar(-3.321,2.920,-4.94),solar.id,59,9)
 comprobar(puntoSolar(.112,3.552,-33.12),solar.id,198,69)
 comprobar(punto(-6.761,5.737,-8.157,solar.ocultar[0],-.447464),solar.id,314,28)
 const izq=villaLote49C.find(q=>q.id==='villa-costado-84')
 comprobar(punto(7.235,6.196,-12.034,izq.ocultar[0],-.442773),izq.id,143,35)
 const id='villa-49d-fondo'
 comprobar(hilera(-18.961,6.103,-8.786),id,251,48)
 comprobar(hilera(-13.762,8.118,-4.433),id,206,34)
 comprobar(hilera(-12.263,4.627,-8.928),id,188,61)
 comprobar(hilera(-9.015,4.741,-9.313),id,158,60)
 comprobar(hilera(-15.128,4.741,-9.313),id,214,60)
 for(const q of villaPatios49D.filter(q=>q.id.startsWith('villa-49d-')&&q.perspectivas)){
  for(const v of q.perspectivas){
   const [x,h,z]=v.ojo,o=new T.Vector3(x,cota(...v.origen)+h,z)
   const d=new T.Vector3(sin(v.rumbo),-Math.tan(v.inclinacion),-cos(v.rumbo)).normalize()
   const g=new T.Raycaster(o,d,.03,69).intersectObject(calle,true)[0]
   const meta=v.vista==='calle'?id:v.vista==='balcon'?'villa-49d-85':q.id
   assert.equal(g?.object.parent.name,meta)
  }
 }
 let visitas=0
 for(const q of villaLote49C){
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
