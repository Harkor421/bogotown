// Silver Tower y once plantas vecinas de las calles 103 a 105.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../../../dist/three.module.min.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {contorno,leerHuellas,ocupa} from '../../../dist/barranquilla/huellas.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
import {villaTeresita} from '../../../dist/barranquilla/villaTeresita.js'
import {villaDosFrentes} from '../../../dist/barranquilla/villaDosFrentes.js'
import {villaVecinas100} from '../../../dist/barranquilla/villaVecinas100.js'
import {villaBalaustres} from '../../../dist/barranquilla/villaBalaustres.js'
import {villaEquus} from '../../../dist/barranquilla/villaEquus.js'
import {villaTejas106} from '../../../dist/barranquilla/villaTejas106.js'
import {villaCubiertas105} from '../../../dist/barranquilla/villaCubiertas105.js'
import {villaPatio103} from '../../../dist/barranquilla/villaPatio103.js'
import {villaAlpha} from '../../../dist/barranquilla/villaAlpha.js'
import {villa49Edificios} from '../../../dist/barranquilla/villa49Edificios.js'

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
for(const [via,n] of [['CL 103','49E-9'],['CL 104','49E-89'],['CL 105','49E-30'],
 ['CL 105','49E-50'],['CL 105','49E-90']])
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
const ids=[[751936437],[751936434],[751936435],[751936425,751936431],[751936423,751936424],[751936428,751936426,751936427],[751936429,751936430]]
for(const [i,q] of villaDosFrentes.entries()){
 assert.equal(q.ocultar.length,ids[i].length)
 for(const [j,id] of ids[i].entries()){
  const p=plantas.get(id)
  assert.ok(p,'falta '+id)
  assert.ok(ocupa(p,...q.ocultar[j],0),'centro '+id)
 }
}
// Punto aproximado a partir de las distancias al marcador del directorio.
// Se proyecta sobre el lindero de la 49E y no se toma por una puerta.
const mx=-3943.95,mz=-1310.2
for(const [x,z,d] of [[-3905.5,-1296.3,41],[-3882.6,-1288.7,65],[-3932.8,-1394.2,85],[-3942,-1315.1,5]])
 assert.ok(Math.abs(Math.hypot(mx-x,mz-z)-d)<.5)
assert.ok(ocupa(plantas.get(751936437),mx,mz,.15))
assert.equal(villaDosFrentes[0].pisosJuego,11)
assert.equal(villaDosFrentes[0].alturaJuego,35.28)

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

const vias=[[-3875.4,-1404.4,-3935.6,-1433.1,3],
 [-3875.4,-1404.4,-3927.2,-1286.4,3],
 [-3821.9,-1378.9,-3875.4,-1404.4,3],
 [-3835.1,-1500.2,-3875.4,-1404.4,3],
 [-3935.6,-1433.1,-3990.2,-1316.3,3],
 [-3823.8,-1374.5,-3873.7,-1261,3],
 [-3927.2,-1286.4,-3873.7,-1261,3],
 [-3873.7,-1261,-3821.4,-1236.2,3],
 [-3990.2,-1316.3,-3927.2,-1286.4,3]]
function libre(x,z,[a,b,c,d,r]){
 const m=c-a,n=d-b,t=Math.max(0,Math.min(1,((x-a)*m+(z-b)*n)/(m*m+n*n)))
 return Math.hypot(x-a-m*t,z-b-n*t)-r
}
for(const q of villaDosFrentes)
 for(const v of vias)if(v[4]>1)assert.ok(libre(q.x,q.z,v)>.94,q.id+' sobre la calzada')

const antiguas=[...villaVecinas100,...villaBalaustres,...villaEquus,...villaTejas106,...villaCubiertas105,...villaPatio103,...villaAlpha,...villa49Edificios]
const previos=villaDosFrentes.map(()=>0)
const vec=new T.Vector3(),mat=new T.Matrix4()
for(const detalle of [false,true]){
 const calle=new T.Group()
 for(const [i,q] of villaDosFrentes.entries()){
  const [cx,cz]=q.ocultar[0]
  const vecinas=[...plantas].filter(([id,p])=>ocupa(p,cx,cz,52))
  const bases=new Map()
  let n=0
  for(const x of [-17,-16,-15])for(const z of [-7,-6,-5]){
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
 // Revisar qué cuerpos podrían corresponder a tres fragmentos de fotos.
 // Las pruebas describen la proyección de la maqueta y no identifican
 // automáticamente a los edificios representados en cada imagen.
 function primero(x,y,[X,Y,Z,b,p,f,w,h]){
  const u=(x-w/2)/f,v=(y-h/2)/f,r=cos(p)-sin(p)*v
  const dir=new T.Vector3(cos(b)*u+sin(b)*r,-sin(p)-cos(p)*v,sin(b)*u-cos(b)*r).normalize()
  const rayo=new T.Raycaster(new T.Vector3(X,Y,Z),dir,.01,300)
  return rayo.intersectObject(calle,true)[0]?.object.parent.name
 }
 const balcon=[-3906.273,cota(-3899.7,-1315.6)+4.68,-1315.524,-.694957,.323,558.723,576,768]
 assert.equal(primero(490,160,balcon),'villa-104-piedra')
 assert.equal(primero(540,176,balcon),'villa-104-tres')
 const porton=[-3958.724,cota(-3960.1,-1327.5)+3.218,-1305.061,.156569,.02911,444.876,1000,556]
 assert.equal(primero(726,344,porton),'villa-49e-balaustres')
 if(detalle)assert.equal(primero(960,275,porton),'villa-silver-tower')
 const terraza=[-4106,cota(-4105.2,-1422.4)+11.205,-1419.46,Math.PI/2+1.03,.008,682,979,734]
 assert.equal(primero(44,295,terraza),'villa-equus')
 assert.equal(primero(132,295,terraza),'villa-silver-tower')
 assert.equal(primero(165,295,terraza),'villa-alpha')
 // Panorámica desde La Ría. Se simulan también los tres volúmenes
 // delanteros. La baranda del fotógrafo no pertenece a esta escena.
 const vista=new T.PerspectiveCamera(360/Math.PI*Math.atan(375/429.54762),4/3,.05,500)
 vista.position.set(-4102.85538,97.96054,-1177.78706)
 vista.rotation.set(-.13975072,-1.15565883,0,'YXZ')
 vista.rotateZ(.03354619)
 vista.updateMatrixWorld(true)
 const delante=new T.Group()
 for(const q of villaTeresita)for(const i of [-17,-16])for(const j of [-6,-5]){
  const d=tallerUrbano(i,j,detalle)
  q.dibujar(d)
  const g=d.terminar()
  g.name=q.id
  delante.add(g)
 }
 delante.updateMatrixWorld(true)
 let pruebas=0
 for(const [i,j] of [[363,346],[367,351],[369,358],[365,365],[364,371],[365,378],[385,349],[386,363],[386,371],[386,378]]){
  const ray=new T.Raycaster()
  ray.setFromCamera(new T.Vector2(i/500-1,1-j/375),vista)
  const golpe=ray.intersectObjects([calle,delante],true)[0]
  assert.equal(golpe?.object.parent.name,'villa-silver-tower','Foto de La Ría '+i+' '+j)
  assert.ok(golpe.distance>187&&golpe.distance<226)
  pruebas++
 }
 console.log('Costado de la 49E desde La Ría',pruebas)
 // Las cámaras de los otros edificios se conservan, incluso si miran
 // hacia el cielo. Ninguna debe encontrar una de las nuevas mallas delante.
 for(const q of antiguas){
  const inicio={vista:'inicio',origen:[q.x,q.z],ojo:[q.x,1.65,q.z],rumbo:q.a,inclinacion:q.elevacion}
  for(const v of [inicio,...(detalle?q.perspectivas||[]:[])]){
   const [x,h,z]=v.ojo,o=new T.Vector3(x,cota(...v.origen)+h,z)
   const dir=new T.Vector3(sin(v.rumbo),-Math.tan(v.inclinacion),-cos(v.rumbo)).normalize()
   const g=new T.Raycaster(o,dir,.03,69).intersectObject(calle,true)[0]
   assert.ok(!villaDosFrentes.some(t=>t.id===g?.object.parent.name),q.id+' '+v.vista)
  }
 }
 let visitas=0
 for(const q of villaDosFrentes){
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
