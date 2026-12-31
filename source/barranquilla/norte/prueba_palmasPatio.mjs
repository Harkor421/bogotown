// node source/barranquilla/norte/prueba_palmasPatio.mjs
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {Vector3,Raycaster,PerspectiveCamera} from '../../../dist/three.module.min.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
import {ocupa} from '../../../dist/barranquilla/huellas.js'
import {palmasPatio,sitioPatioGarden} from '../../../dist/barranquilla/palmasPatio.js'
const leer=n=>JSON.parse(gunzipSync(readFileSync(new URL('../../../dist/barranquilla/datos/'+n+'.bin',import.meta.url))))
instalarTerreno(leer('terreno'))
// Inicio de la prueba
globalThis.document={createElement:()=>({getContext:()=>new Proxy({
 measureText:t=>({width:String(t).length*10}),createRadialGradient:()=>({addColorStop(){}}),createLinearGradient:()=>({addColorStop(){}})
},{get:(obj,k)=>obj[k]??(()=>{})})})}


const q=palmasPatio[0],{x,z,a,radio}=q
const previo=[
 [-2676.8,-2230.7,-2667.5,-2225.9,-2658.6,-2243.1,-2667.8,-2247.9],
 [-2656.4,-2224.6,-2647.3,-2235.5,-2653.2,-2240.4,-2662.3,-2229.5]
]
function ocupado(x,z,r=.4){return q.solidos.some(p=>ocupa(p,x,z,r))}
assert.ok(!ocupado(x,z,.55))
for(const [i,p] of q.ocultar.entries()){
 assert.ok(ocupa(previo[i],...p,0))
 assert.ok(!ocupado(...p))
}
assert.ok(ocupado(...sitioPatioGarden(11.49,15.225)))
assert.ok(ocupado(...sitioPatioGarden(5.81,5.76)))
for(let t=0;t<16;t+=.1){
 assert.ok(!ocupado(...sitioPatioGarden(t,9.883)))
}
// Incluso el borde del vaso y la calzada más próxima quedan libres.
for(let u=-9;u<=9;u+=.5)for(let v=-6;v<=6;v+=.5){
 const c=Math.cos(-.3939),s=Math.sin(-.3939)
 assert.ok(!ocupado(-2697.9463+c*u+s*v,-2240.3494-s*u+c*v,2))
}
for(const [x,z,u,v] of [[-2586.8,-2282.3,-2643.4,-2215.9],[-2643.4,-2215.9,-2699.7,-2138.4]]){
 for(let j=0;j<=300;j++)assert.ok(!ocupado(x+(u-x)*j/300,z+(v-z)*j/300,3.95))
}
const fotos=[
 {p:[-2788.0384,83.6131,-2260.5278,1.6717,0.04,729.62,0.0037],w:1000,h:750,ref:[[587,445],[696,454],[586,425],[696,434],[575,413],[688,422]]},
 {p:[-2738.4902,82.7488,-2272.19,1.9852,0.1693,687.2597,0.0065],w:750,h:1000,ref:[[442,548],[615,556],[437,508],[617,519],[407,493],[563,500]]}
]
const puntos=[[2.44,66.9,19.83],[20.54,66.9,19.83],[2.53,70.191,19.771],
 [20.47,70.191,19.771],[-3.741,70.164,9.691],[15.337,70.164,9.691]]
let medio=0
for(const cerca of [false,true]){
 const g=[],cuerpos=[]
 let n=0
 for(let i=Math.floor((x-radio)/256);i<=Math.floor((x+radio)/256);i++)
 for(let j=Math.floor((z-radio)/256);j<=Math.floor((z+radio)/256);j++){
  const d=tallerUrbano(i,j,cerca)
  q.dibujar(d)
  const group=d.terminar()
  for(const m of group.children){
   if(m.isInstancedMesh){n+=m.count;cuerpos.push(m);assert.ok(m.instanceMatrix.array.every(Number.isFinite))
    assert.ok(m.instanceColor.array.every(Number.isFinite))}
   else{
    const p=m.geometry.attributes.position
    assert.ok(p.array.every(Number.isFinite),m.name)
   }
  }
  group.updateMatrixWorld(true)
  g.push(group)
 }
 const ojo=new Vector3(x,cota(x,z)+1.65,z)
 if(cerca)assert.ok(medio>0&&medio<n&&n<200)
 else medio=n
 const h=new Raycaster(ojo,new Vector3(Math.sin(a),0,-Math.cos(a)),.1,95)
 assert.ok(h.intersectObjects(cuerpos,false)[0]?.distance>5)
 for(const {p,w,h,ref} of fotos){
  const c=new PerspectiveCamera(360/Math.PI*Math.atan(h/2/p[5]),w/h,.04,390)
  c.position.set(p[0],p[1],p[2])
  c.rotation.set(-p[4],-p[3],p[6],'YXZ')
  c.updateMatrixWorld(true)
  let error=0
  for(const [j,[u,y,v]] of puntos.entries()){
   const [x,z]=sitioPatioGarden(u,v),t=new Vector3(x,y,z),dir=t.clone().sub(c.position)
   const hit=new Raycaster(c.position,dir.clone().normalize()).intersectObjects(g,true)[0]
   assert.ok(hit&&Math.abs(hit.distance-dir.length())<.2,'Punto '+j)
   const b=t.project(c)
   error+=(w*.5*(b.x+1)-ref[j][0])**2+(h*.5*(1-b.y)-ref[j][1])**2
  }
  const rms=Math.sqrt(error/ref.length)
  console.log('Central Garden · pabellones',w,h,n,rms)
  assert.ok(rms<16)
 }
 for(const v of q.perspectivas){
  assert.ok(Math.hypot(v.ojo[0]-x,v.ojo[2]-z)<radio&&v.ojo[1]<160)
  const c=new PerspectiveCamera(v.campo,16/9,.04,400)
  c.position.set(v.ojo[0],cota(...v.origen)+v.ojo[1],v.ojo[2])
  c.rotation.set(-v.inclinacion,-v.rumbo,0,'YXZ')
  c.updateMatrixWorld(true)
  const r=new Raycaster()
  r.setFromCamera({x:0,y:0},c)
  const hit=r.intersectObjects(g,true)[0]
  assert.ok(hit&&hit.distance>5&&hit.distance<28,v.vista)
 }
}
