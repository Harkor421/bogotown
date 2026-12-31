// node source/barranquilla/norte/prueba_palmasVallarta.mjs
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {Vector3,Raycaster,PerspectiveCamera} from '../../../dist/three.module.min.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
import {ocupa} from '../../../dist/barranquilla/huellas.js'
import {palmasVallarta,puntoVallarta} from '../../../dist/barranquilla/palmasVallarta.js'
const leer=n=>JSON.parse(gunzipSync(readFileSync(new URL('../../../dist/barranquilla/datos/'+n+'.bin',import.meta.url))))
instalarTerreno(leer('terreno'))
// Inicio de la prueba
globalThis.document={createElement:()=>({getContext:()=>new Proxy({
 measureText:t=>({width:String(t).length*10}),createRadialGradient:()=>({addColorStop(){}}),createLinearGradient:()=>({addColorStop(){}})
},{get:(obj,k)=>obj[k]??(()=>{})})})}


const q=palmasVallarta[0],{x,z,a,radio}=q
const [foto]=q.perspectivas,nivel=cota(...foto.origen)
const controles=[
 [29.04,33.24,40.66,467,48],
 [-4.66,33.24,40.98,246,54],
 [30.56,33.24,15.89,601,50],
 [-45.87,33.24,41.58,66,47],
 [-12.09,33.24,41.22,208,46],
 [46.75,33.24,-40.7,877,43],
 [11.61,33.24,-15.66,601,48],
 [29.04,7.16,40.66,477,334],
 [-4.66,7.16,40.98,267,267],
 [30.56,7.16,15.89,600,279],
 [46.75,7.16,-40.7,843,232],
 [-45.87,7.16,41.58,92,224],
 [10.23,33.24,40.94,348,57],
 [13.57,7.16,40.7,368,294],
 [39.598,5.412,2.0746,725,293],
 [29.31,7.89,43.48,485,351],
 [52.8,7.89,-43.52,912,218],
 [10.23,7.16,40.94,344,297]
]
const ocupado=(x,z,r)=>q.solidos.some(p=>ocupa(p,x,z,r))
assert.ok(!ocupado(x,z,.53))
assert.equal(q.ocultar.length,4)
assert.equal(q.residenciaPropia,696277614)
for(const [i,ancla] of q.ocultar.entries()){
 assert.ok(ocupa(q.solidos[i+1],...ancla,.024))
 const [h,,pisos]=q.medidasPorHuella[1301849663+i]
 assert.equal(pisos,8)
 assert.ok(Math.abs(h+cota(...ancla)-nivel-33.24)<.011)
}
for(let v=0;v<=14;v+=.1){
 assert.ok(!ocupado(x+Math.sin(a)*v,z-Math.cos(a)*v,.362))
}
assert.ok(ocupado(x+Math.sin(a)*18,z-Math.cos(a)*18,.362))
// Detectar la invasión del borde del pavimento, además de la del eje.
const vias=new Set(),base=leer('base')
for(let k=0;k<base.n;k++)for(const [tipo,ancho,calle,,p] of leer('vias'+k)){
 if(tipo!==2||!['Carrera 64A','Carrera 65','Calle 99C','Calle 100'].includes(calle))continue
 for(let i=2;i<p.length;i+=2){
  const [a,b,c,d]=p.slice(i-2,i+2).map(t=>t*.1)
  if(Math.min(Math.hypot(a-x,b-z),Math.hypot(c-x,d-z))>151)continue
  const n=Math.ceil(Math.hypot(a-c,b-d)*6)
  for(let j=0;j<=n;j++){
   const u=a+(c-a)*j/n,v=b+(d-b)*j/n
   assert.ok(!ocupado(u,v,ancho*.05+.45),calle)
  }
  vias.add(calle)
 }
}
assert.equal(vias.size,4)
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
    assert.ok(m.instanceColor.array.every(Number.isFinite))}
   else{
    const p=m.geometry.attributes.position
    assert.ok(p.array.every(Number.isFinite),m.name)
    if(m.name==='Paños de fachada')centros.push(new Vector3().fromBufferAttribute(p,0).add(new Vector3().fromBufferAttribute(p,2)).multiplyScalar(.5))
   }
  }
  group.updateMatrixWorld(true)
  g.push(group)
 }
 const ojo=new Vector3(x,cota(x,z)+1.65,z)
 if(cerca){
  assert.ok(medio>0&&n>medio&&n<5500)
  assert.equal(centros.length,1)
  const d=centros[0].clone().sub(ojo),l=d.length()
  assert.ok(Math.cos(Math.atan2(d.x,-d.z)-a)>Math.cos(20*Math.PI/180))
  assert.ok(Math.abs(Math.asin(d.y/l)+q.elevacion)<21*Math.PI/180)
  assert.equal(new Raycaster(ojo,d.normalize(),.1,l-.005).intersectObjects(cuerpos,false).length,0)
 }else medio=n
 const aPie=new Raycaster(ojo,new Vector3(Math.sin(a),0,-Math.cos(a)),.1,95)
 assert.ok(aPie.intersectObjects(cuerpos,false).length>0)
 for(const v of q.perspectivas){
  const [u,h,w]=v.ojo
  assert.ok(h>0&&h<160&&Math.abs(v.inclinacion)<1.4)
  assert.ok(Math.hypot(u-x,w-z)<radio&&Math.hypot(u-v.origen[0],w-v.origen[1])<120)
  const c=new PerspectiveCamera(v.campo,v===foto?1000/479:16/9,.04,400)
  c.position.set(u,cota(...v.origen)+h,w)
  c.rotation.set(-v.inclinacion,-v.rumbo,0,'YXZ')
  c.updateMatrixWorld(true)
  const r=new Raycaster()
  r.setFromCamera({x:0,y:0},c)
  const hit=r.intersectObjects(g,true)[0]
  assert.ok(hit&&hit.distance>5&&hit.distance<121,v.vista)
  function visible(x,h,z,t){
   const pt=new Vector3(x,nivel+h,z),dir=pt.clone().sub(c.position)
   const hit=new Raycaster(c.position,dir.clone().normalize()).intersectObjects(g,true)[0]
   const p=pt.project(c)
   assert.ok(Math.abs(p.x)<1&&Math.abs(p.y)<1,v.vista)
   assert.ok(hit&&Math.abs(hit.distance-dir.length())<t,v.vista)
   return p
  }
  if(v===foto){
   let error=0
   for(const [u,h,v,i,j] of controles){
    const [x,z]=puntoVallarta(u,v)
    const p=visible(x,h,z,.75)
    error+=((1+p.x)*500-i)**2+((1-p.y)*239.5-j)**2
   }
   const rms=Math.sqrt(error/controles.length)
   assert.ok(rms<15)
   console.log('Vallarta · piezas y error en píxeles',n,rms)
  }
  if(v.vista==='cubiertas')for(const [x,z] of q.ocultar)visible(x,34.576,z,.37)
 }
}
