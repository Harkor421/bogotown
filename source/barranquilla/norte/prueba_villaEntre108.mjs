// Dieciséis plantas contiguas de las calles 107 a 110, Villa Santos.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../../../dist/three.module.min.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {contorno,leerHuellas,ocupa} from '../../../dist/barranquilla/huellas.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
import {villaEntre108} from '../../../dist/barranquilla/villaEntre108.js'
import {villaSolar109} from '../../../dist/barranquilla/villaSolar109.js'
import {villaEsquina109} from '../../../dist/barranquilla/villaEsquina109.js'
import {villaPatio109} from '../../../dist/barranquilla/villaPatio109.js'
import {villaLemans} from '../../../dist/barranquilla/villaLemans.js'
import {villa49Edificios} from '../../../dist/barranquilla/villa49Edificios.js'
import {villaSalon108} from '../../../dist/barranquilla/villaSalon108.js'
import {villaSantos110} from '../../../dist/barranquilla/villaSantos110.js'
import {villaFrente50} from '../../../dist/barranquilla/villaFrente50.js'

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
for(const [via,n] of [['CL 110','49E-42'],['CL 109','49E-11'],['CL 109','49E-27'],
 ['CL 108','49E-76'],['CL 108','49E-90'],['KR 49E','108-34'],['KR 49E','108-42']])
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
 for(const k of [-17007,-17006,-17005,-16007,-16006,-16005]){
  const m=manzanas.get(k)
  if(!m)continue
  for(const j of m.inicios){
   const p=contorno(m,j)
   if(p)plantas.set(m.contornos.getUint32(j,true),p)
  }
 }
}
const ids=[[707107802],[707107798],[707107799,707107800],[707107789],[707107795,707107786,707107796],[707107791],[707107778],[707107775,707107776,703270635],[707107781,707107782,707107780]]
for(const [i,q] of villaEntre108.entries()){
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

const vias=[[-4273.8,-1497.8,-4262.5,-1538.8,1],
 [-4274.7,-1457.7,-4273.8,-1497.8,1],
 [-4278.5,-1499.3,-4266.7,-1540.2,3],
 [-4279.1,-1454.9,-4278.5,-1499.3,3],
 [-4235.4,-1438.3,-4274.7,-1457.7,1],
 [-4274.8,-1452.9,-4232.6,-1432.8,3],
 [-4274.8,-1452.9,-4274.7,-1457.7,1],
 [-4279.1,-1454.9,-4274.8,-1452.9,3],
 [-4235.1,-1329.3,-4274.8,-1452.9,1],
 [-4239.6,-1328.9,-4279.1,-1454.9,3],
 [-4290.7,-1447.7,-4293.5,-1465.4,3.35],
 [-4182.5,-1545.5,-4235.4,-1438.3,1],
 [-4232.6,-1432.8,-4176.3,-1547.8,3],
 [-4232.6,-1432.8,-4167.5,-1400.8,3],
 [-4111.3,-1516.9,-4167.5,-1400.8,3],
 [-4108.6,-1372.7,-4052,-1488.6,3]]
function libre(x,z,[a,b,c,d,r]){
 const m=c-a,n=d-b,t=Math.max(0,Math.min(1,((x-a)*m+(z-b)*n)/(m*m+n*n)))
 return Math.hypot(x-a-m*t,z-b-n*t)-r
}
for(const q of villaEntre108)
 for(const v of vias)if(v[4]>1)assert.ok(libre(q.x,q.z,v)>.94,q.id+' sobre la calzada')

const previos=villaEntre108.map(()=>0)
const vec=new T.Vector3(),mat=new T.Matrix4()
for(const detalle of [false,true]){
 const calle=new T.Group()
 for(const [i,q] of villaEntre108.entries()){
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
     if(m[5]>3.81&&Math.hypot(m[8],m[10])>1&&Math.hypot(m[0],m[2])>2){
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
 for(const q of [...villaSolar109,...villaEsquina109,...villaPatio109,...villaLemans,...villa49Edificios,...villaSalon108,...villaSantos110,...villaFrente50]){
  for(const i of [-17,-16])for(const j of [-7,-6,-5]){
   const d=tallerUrbano(i,j,detalle)
   q.dibujar(d)
   const g=d.terminar()
   g.name=q.id
   calle.add(g)
  }
 }
 calle.updateMatrixWorld()
 // Misma perspectiva que en la ficha del solar, en coordenadas 979 × 734.
 // Los tres rayos intermedios atraviesan un hueco en la escena anterior.
 const ocular=new T.Vector3(-4202.363,48.841,-1503.58)
 const {sin,cos}=Math,rumbo=-1.58966,t=.14474,giro=-.07088
 for(const [X,Y] of [[499,296],[507,296],[519,296],[531,296],[563,294],[580,289],[622,286]]){
  const u=(X-489.5)/326.78,v=(Y-367)/326.78
  const r=cos(giro)*u+sin(giro)*v,w=sin(giro)*u-cos(giro)*v
  const z=cos(t)+sin(t)*w
  const dir=new T.Vector3(cos(rumbo)*r+sin(rumbo)*z,-sin(t)+cos(t)*w,
   sin(rumbo)*r-cos(rumbo)*z).normalize()
  const golpes=new T.Raycaster(ocular,dir,.001,70).intersectObject(calle,true)
  const primer=golpes[0]
  assert.ok(primer&&primer.distance>33,'solar '+X)
  if(X<524){
   assert.equal(primer.object.parent.name,'villa-banda-110')
   const anterior=golpes.find(g=>g.object.parent.name!=='villa-banda-110')
   assert.ok(!anterior||anterior.distance>48,'ya ocupado '+X)
  }else assert.equal(primer.object.parent.name,'villa-solar-109')
 }
 // Las cámaras de los otros edificios se conservan, incluso si miran
 // hacia el cielo. Ninguna debe encontrar una de las nuevas mallas delante.
 for(const q of [...villaSolar109,...villaEsquina109,...villaPatio109,...villaLemans,
  ...villa49Edificios,...villaSalon108,...villaSantos110,...villaFrente50]){
  const inicio={vista:'inicio',origen:[q.x,q.z],ojo:[q.x,1.65,q.z],rumbo:q.a,inclinacion:q.elevacion}
  for(const v of [inicio,...(detalle?q.perspectivas||[]:[])]){
   const [x,h,z]=v.ojo,o=new T.Vector3(x,cota(...v.origen)+h,z)
   const dir=new T.Vector3(sin(v.rumbo),-Math.tan(v.inclinacion),-cos(v.rumbo)).normalize()
   const g=new T.Raycaster(o,dir,.03,69).intersectObject(calle,true)[0]
   assert.ok(!villaEntre108.some(t=>t.id===g?.object.parent.name),q.id+' '+v.vista)
  }
 }
 let visitas=0
 for(const q of villaEntre108){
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
