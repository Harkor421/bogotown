// node source/barranquilla/norte/prueba_balconesParque.mjs
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {Vector3,Raycaster,PerspectiveCamera} from '../../../dist/three.module.min.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
import {ocupa} from '../../../dist/barranquilla/huellas.js'
import {buenaFotos} from '../../../dist/barranquilla/buenaFotos.js'
const leer=n=>JSON.parse(gunzipSync(readFileSync(new URL('../../../dist/barranquilla/datos/'+n+'.bin',import.meta.url))))
instalarTerreno(leer('terreno'))
// Inicio de la prueba
globalThis.document={createElement:()=>({getContext:()=>new Proxy({
 measureText:t=>({width:String(t).length*10}),createRadialGradient:()=>({addColorStop(){}}),createLinearGradient:()=>({addColorStop(){}})
},{get:(obj,k)=>obj[k]??(()=>{})})})}

const q=buenaFotos.find(t=>t.id==='buena-balcones'),{x,z,a,radio}=q
const [foto,jardin,puertas]=q.perspectivas
// u, y, v en el sistema local de cada torre, índice de torre y píxel de la foto.
const controles=[
 [
  [19.055,64.765,4.934,1,116,21],
  [19.055,64.765,-6.163,1,167,30],
  [-18.985,64.765,-6.163,1,198,126],
  [19.18,5.1,-0.33,1,58,268],
  [19.18,5.1,4.13,1,23,268],
  [2.18,2.774,10.191,0,434,298],
  [-0.116,2.6,10.25,0,334,310],
  [-3.565,1.56,10.17,0,250,329],
  [-3.565,4.227,10.17,0,255,249],
  [3.652,4.23,10.17,0,511,214],
  [-4.416,5.804,10.575,0,243,212],
  [4.126,5.804,10.575,0,506,119],
  [-4.196,2.402,15.212,0,78,311],
  [-18.884,2.402,15.212,0,60,282],
  [-18.93,2.337,11.607,0,137,289],
  [-18.99,3.493,10.605,0,146,272],
  [-14.84,8.18,4.69,0,234,229],
  [-8.2,10.38,6,0,267,179],
  [-5.15,11.21,4.69,0,301,164],
  [-2.346,11.21,4.69,0,336,141],
  [0.44,11.23,5.114,0,380,128],
  [2.976,11.21,4.69,0,432,92],
  [5.45,11.21,4.69,0,518,63]
 ],
 [
  [19.055,64.765,4.934,1,226,65],
  [19.055,64.765,-6.163,1,266,47],
  [12.01,64.271,-6.67,1,278,63],
  [19.15,2.5,4.96,1,219,274],
  [-4.27,5.804,10.575,0,288,227],
  [4.12,5.804,10.575,0,307,220],
  [0.44,7.21,5.061,0,357,207],
  [7.39,6.711,6.001,0,387,201],
  [10.62,6.711,6.001,0,420,190],
  [3.04,8.172,4.69,0,369,190],
  [16.5,0.432,11.648,0,390,376],
  [18,2.91,11.514,0,432,208],
  [10,1.48,11.604,0,320,288],
  [15.576,2.91,11.514,0,370,246]
 ]
]
const local=(u,v,i=0)=>{
 const [x,z]=q.ocultar[i],a=i?-2.447:-1.818
 return [x+u*Math.cos(a)+v*Math.sin(a),z-u*Math.sin(a)+v*Math.cos(a)]
}
const ocupado=(x,z,r)=>q.solidos.some(p=>ocupa(p,x,z,r))
assert.ok(!ocupado(x,z,.53))
assert.equal(q.ocultar.length,2)
assert.equal(q.residenciaPropia,683336617)
assert.equal(q.solidos.length,4)
assert.equal(q.altosSolidos.length,4)
assert.ok(ocupado(...local(0,10),.21)&&ocupado(...local(17,11),.23))
for(let i=0;i<19;i++){
 const t=i/18
 assert.ok(!ocupado(...local(23-29*t,14.588+4.992*t-.752*Math.sin(t*2*Math.PI)),.52))
}
assert.ok(!ocupado(jardin.ojo[0],jardin.ojo[2],.5))
assert.ok(ocupado(foto.ojo[0],foto.ojo[2],.11))
let medio=0
for(const cerca of [false,true]){
 const g=[],cuerpos=[],centros=[]
 let n=0
 for(let i=Math.floor((x-radio)/256);i<=Math.floor((x+radio)/256);i++)
 for(let j=Math.floor((z-radio)/256);j<=Math.floor((z+radio)/256);j++){
  const d=tallerUrbano(i,j,cerca)
  q.dibujar(d)
  const group=d.terminar()
  for(const m of group.children){
   if(m.isInstancedMesh){n+=m.count;cuerpos.push(m);assert.ok(m.instanceMatrix.array.every(Number.isFinite))
    assert.ok(!m.instanceColor||m.instanceColor.array.every(Number.isFinite))}
   else{
    const p=m.geometry.attributes.position
    assert.ok(p.array.every(Number.isFinite),m.name)
    if(m.name==='Paños de fachada')for(let k=0;k<p.count;k+=4)centros.push(new Vector3().fromBufferAttribute(p,k).add(new Vector3().fromBufferAttribute(p,k+2)).multiplyScalar(.5))
   }
  }
  group.updateMatrixWorld(true)
  g.push(group)
 }
 const ojo=new Vector3(x,cota(x,z)+1.65,z)
 if(cerca){
  assert.ok(medio>0&&n>medio&&n<5500)
  assert.equal(centros.length,2)
  assert.ok(centros.some(p=>{
   const d=p.clone().sub(ojo),l=d.length()
   return Math.cos(Math.atan2(d.x,-d.z)-a)>Math.cos(20*Math.PI/180)&&
    Math.abs(Math.asin(d.y/l)+q.elevacion)<21*Math.PI/180&&
    !new Raycaster(ojo,d.normalize(),.1,l-.005).intersectObjects(cuerpos,false).length
  }))
 }else medio=n
 const aPie=new Raycaster(ojo,new Vector3(Math.sin(a),0,-Math.cos(a)),.1,95)
 assert.ok(aPie.intersectObjects(cuerpos,false).length>0)
 for(const v of q.perspectivas){
  assert.ok(v.campo>30&&v.campo<95)
  const [u,h,w]=v.ojo
  assert.ok(h>0&&h<160&&Math.abs(v.inclinacion)<1.4)
  assert.ok(Math.hypot(u-x,w-z)<radio&&Math.hypot(u-v.origen[0],w-v.origen[1])<120)
  const c=new PerspectiveCamera(v.campo,555/416,.04,400)
  assert.ok(Math.abs(v.encuadre-555/416*Math.tan(v.campo*Math.PI/360))<.001)
  c.position.set(u,cota(...v.origen)+h,w)
  c.rotation.set(-v.inclinacion,-v.rumbo,0,'YXZ')
  c.updateMatrixWorld(true)
  const r=new Raycaster()
  r.setFromCamera({x:0,y:0},c)
  const hit=r.intersectObjects(g,true)[0]
  assert.ok(hit&&hit.distance>2&&hit.distance<121,v.vista)
  let error=0
  const puntos=v===puertas?[]:controles[+(v===jardin)]
  for(const [u,h,w,i,X,Y] of puntos){
   const [x,z]=local(u,w,i)
   const pt=new Vector3(x,cota(...q.ocultar[i])+h,z)
   const d=pt.clone().sub(c.position),l=d.length()
   const hallado=new Raycaster(c.position,d.normalize()).intersectObjects(g,true)[0]
   const p=pt.project(c),dx=(1+p.x)*277.5-X,dy=(1-p.y)*208-Y
   assert.ok(Math.max(Math.abs(p.x),Math.abs(p.y))<1,v.vista)
   assert.ok(hallado&&Math.abs(l-hallado.distance)<(i?1.18:.47),v.vista+' · obstáculo '+X+','+Y)
   if(cerca&&v===foto&&X===434)assert.equal(hallado.object.name,'Paños de fachada')
   if(cerca&&v===foto&&X===250)assert.equal(hallado.object.name,'Cristal claro')
   error+=dx*dx+dy*dy
  }
  const rms=puntos.length?Math.sqrt(error/puntos.length):0
  assert.ok(rms<(v===foto?7.5:11))
  for(const aspecto of [390/844,844/390]){
   c.aspect=aspecto
   c.fov=Math.max(v.campo+12*Math.max(0,1-aspecto),Math.min(105,360/Math.PI*Math.atan(v.encuadre/aspecto)))
   c.updateProjectionMatrix()
   r.setFromCamera({x:0,y:0},c)
   const frente=r.intersectObjects(cuerpos,false)[0]
   assert.ok(frente&&frente.distance>2&&frente.distance<121)
   const tirador=[-.116,2.6,10.25],letras=[2.18,2.774,10.191]
   const visibles=v===foto?[tirador]:v===jardin?[[.44,7.21,5.061]]:[tirador,letras]
   for(const [x,h,z] of visibles){
    const [a,b]=local(x,z)
    const p=new Vector3(a,cota(...v.origen)+h,b).project(c)
    assert.ok(Math.abs(p.x)<1&&Math.abs(p.y)<1,'Pérdida del vestíbulo en móvil')
    if(cerca&&v===puertas){
     r.setFromCamera(p,c)
     assert.equal(r.intersectObjects(g,true)[0].object.name,x<0?'Tubos y barandas':'Paños de fachada')
    }
   }
  }
  console.log(q.n,v.vista,n,puntos.length?rms:'puertas en móvil')
 }
}
