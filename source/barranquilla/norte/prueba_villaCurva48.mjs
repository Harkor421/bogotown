// La 98 y el retorno de la carrera 48.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../../../dist/three.module.min.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {contorno,leerHuellas,ocupa} from '../../../dist/barranquilla/huellas.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
import {villaCurva48} from '../../../dist/barranquilla/villaCurva48.js'
import {villaMarsellesa} from '../../../dist/barranquilla/villaMarsellesa.js'
import {villaOccidente} from '../../../dist/barranquilla/villaOccidente.js'
import {villa49C96} from '../../../dist/barranquilla/villa49C96.js'
import {villaCrisol} from '../../../dist/barranquilla/villaCrisol.js'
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
for(const s of ['96A-68','96A-84','96A-96'])assert.ok(placas['KR 48'][s])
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
const ids=[[751642940],[751642944],[751642931],[751642938,751642930],[751642939],[751642945],[751642946,751642941],[751642942,751642943],[751642920]]
for(const [i,q] of villaCurva48.entries()){
 assert.equal(q.ocultar.length,ids[i].length)
 for(const [j,id] of ids[i].entries()){
  const p=plantas.get(id)
  assert.ok(p,'falta '+id)
  assert.ok(ocupa(p,...q.ocultar[j],0),'centro '+id)
 }
}
const patios=villaCurva48[0].solidos
assert.ok(ocupa(patios[0],...placas['KR 48']['96A-84'].map(n=>n/10),0))
assert.ok(!ocupa(patios[0],...placas['KR 48']['96A-68'].map(n=>n/10),0))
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

// Intervalos de los ejes que pasan por estas fachadas, con su semiancho.
const vias=[
 [-3327.7,-876.7,-3351.2,-828,3.35],
 [-3318.6,-896.6,-3327.7,-876.7,3.35],
 [-3327.7,-876.7,-3291.7,-861.2,1],
 [-3406.2,-944.4,-3318.6,-896.6,3.35],
 [-3290.9,-954.4,-3318.6,-896.6,3.35],
 [-3351.2,-828,-3494.8,-897.2,3.2],
 [-3351.2,-828,-3366,-797.9,3.35],
 [-3288.6,-855,-3285.2,-850.3,3.2],
 [-3288.2,-859.7,-3288.6,-855,3.2],
 [-3285.2,-850.3,-3278.9,-846.3,3.2],
 [-3291.7,-861.2,-3288.2,-859.7,1],
 [-3283,-863.9,-3288.2,-859.7,3.2],
 [-3278.9,-846.3,-3270.9,-843.1,3.2],
 [-3270.9,-843.1,-3263.8,-843.9,3.2],
 [-3275.9,-864,-3283,-863.9,3.2],
 [-3263.8,-843.9,-3258.5,-847.6,3.2],
 [-3263,-858.5,-3275.9,-864,3.2],
 [-3258.5,-847.6,-3259.9,-853.9,3.2],
 [-3197.3,-820,-3258.5,-847.6,3.2],
 [-3259.9,-853.9,-3263,-858.5,3.2]
]
function libre(x,z,[a,b,c,d,r]){
 const m=c-a,n=d-b,t=Math.max(0,Math.min(1,((x-a)*m+(z-b)*n)/(m*m+n*n)))
 return Math.hypot(x-a-m*t,z-b-n*t)-r
}
for(const q of villaCurva48)
 for(const v of vias)if(v[4]>1)assert.ok(libre(q.x,q.z,v)>.94,q.id+' sobre la calzada')

function comparar(calle,v,o,detalle){
 const cam=new T.PerspectiveCamera(v.campo,960/660,.02,89)
 cam.position.copy(o)
 cam.rotation.order='YXZ'
 cam.rotation.y=-v.rumbo
 cam.rotation.x=-v.inclinacion
 cam.updateMatrixWorld()
 const a=-.463648,[X,Z]=v.origen,y0=cota(X,Z),ray=new T.Raycaster()
 const puntos=[]
 if(detalle){
  for(const g of calle.children.filter(g=>g.name===villaCurva48[0].id||g.name==='villa-elixir')){
   for(const obj of g.children){
    if(!obj.isInstancedMesh||obj.name!=='Cerramientos y mobiliario')continue
    const m=new T.Matrix4(),a=obj.geometry.attributes.position
    for(let i=0;i<obj.count;i++){
     obj.getMatrixAt(i,m)
     for(let j=0;j<a.count;j++)puntos.push(new T.Vector3().fromBufferAttribute(a,j).applyMatrix4(m))
    }
   }
  }
 }
 const blanco=[
  [-15.063,4.9945,4.3815,188,329],[-15.052,3.7665,4.397,188,366],
  [-11.5085,6.2275,4.3915,257,290],[-11.515,4.9945,4.3815,251,325],
  [-11.522,3.7665,4.397,254,366]
 ]
 const hotel=[
  [-5.357,9.117,2.244,459,183],
  [-3.44,9.45,2.531,511,156],
  [-0.192,9.45,2.531,625,141],
  [5.536,8.765,2.125,885,128],
  [5.551,2.175,2.029,881,398],
  [-10.126,3.1,4.222,296,399],
  [-10.126,1.635,4.222,296,449],
  [-3.321,3.735,1.931,519,358],
  [2.329,3.735,1.931,744,348],
  [-10.126,5.111,2.904,316,333],
  [-3.48,5.111,2.904,518,316],
  [-3.661,6.837,2.789,520,258],
  [-0.479,6.837,2.789,617,240],
  [-0.192,8.158,2.531,625,189],
  [5.536,7.721,2.125,887,171],
  [5.551,4.479,2.029,883,308],
  [-3.321,2.485,1.931,519,408],
  [2.329,2.485,1.931,744,400]
 ]
 for(const [lista,limite] of [[hotel,12],[blanco,9]]){
  let suma=0
  for(const [u,y,w,x,z] of lista){
   const t=new T.Vector3(X+u*Math.cos(a)+w*Math.sin(a),y0+y,Z-u*Math.sin(a)+w*Math.cos(a))
   if(detalle)assert.ok(puntos.some(v=>v.distanceTo(t)<.003),'control sin vértice '+[u,y,w])
   const p=t.project(cam)
   suma+=((1+p.x)*480-x)**2+((1-p.y)*330-z)**2
  }
  const rms=Math.sqrt(suma/lista.length)
  assert.ok(rms<limite,lista.length+' puntos '+rms)
  if(detalle)console.log(lista.length,'controles, error en px',rms.toFixed(2))
 }
 for(const [x,y] of [[197,309],[210,345],[228,386]]){
  ray.setFromCamera({x:x/480-1,y:1-y/330},cam)
  const impacto=ray.intersectObject(calle,true)[0]
  assert.ok(impacto,'sin impacto '+x)
  assert.equal(impacto.object.parent.name,villaCurva48[0].id)
 }
}
const previos=villaCurva48.map(()=>0)
const vec=new T.Vector3(),mat=new T.Matrix4()
for(const detalle of [false,true]){
 const calle=new T.Group()
 for(const [i,q] of villaCurva48.entries()){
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
     if(m[5]>4&&Math.hypot(m[8],m[10])>1&&Math.hypot(m[0],m[2])>1){
      const p=[]
      for(const [u,v] of [[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]]){
       vec.set(u,0,v).applyMatrix4(mat)
       p.push(vec.x,vec.z)
      }
      const num=ids[i].find(k=>ocupa(plantas.get(k),m[12],m[14],0))
      // La prolongación blanca va por delante del contorno y tiene su propio sólido.
      if(num){
       if(!bases.has(num))bases.set(num,[])
       bases.get(num).push(p)
      }else assert.ok(i===0&&ocupa(patios[0],m[12],m[14],0),q.id+' origen '+[m[12],m[14]])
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
 for(const q of [...villaMarsellesa,...villaOccidente,...villa49C96,...villaCrisol,...villaRetiro47,...villaPatio98]){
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
 for(const q of [...villaCurva48,...villaMarsellesa,villaOccidente.find(q=>q.id==="villa-elixir"),...villa49C96.slice(2,4),...villaCrisol]){
  const inicio={vista:'inicio',origen:[q.x,q.z],ojo:[q.x,1.65,q.z],rumbo:q.a,inclinacion:q.elevacion}
  for(const v of [inicio,...(q.perspectivas||[])]){
   const [x,h,z]=v.ojo,o=new T.Vector3(x,cota(...v.origen)+h,z)
   for(const s of patios)assert.ok(!ocupa(s,x,z,.41),q.id+' '+v.vista+' patio')
   if(villaCurva48.includes(q))for(const [id,p] of plantas)
    assert.ok(!ocupa(p,x,z,.53),q.id+' '+v.vista+' '+id)
   const dir=new T.Vector3(Math.sin(v.rumbo),-Math.tan(v.inclinacion),-Math.cos(v.rumbo)).normalize()
   const golpe=new T.Raycaster(o,dir,.03,69).intersectObject(calle,true)[0]
   assert.ok(golpe&&golpe.distance>1,q.id+' '+v.vista)
   assert.ok(golpe.object.parent.name===(v.vista==="junto-a-elixir"?"villa-elixir":q.id),q.id+' '+v.vista+' encontró '+golpe.object.parent.name)
   if(v.vista==='junto-a-elixir')comparar(calle,v,o,detalle)
   visitas++
  }
 }
 console.log(detalle?'Cercanía':'Distancia media',previos.join(' / '),visitas,'vistas')
}
