// node source/barranquilla/norte/prueba_petroAcceso.mjs
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {Vector3,Raycaster,PerspectiveCamera} from '../../../dist/three.module.min.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
import {patiosRio} from '../../../dist/barranquilla/patiosRio.js'
import {villaPista} from '../../../dist/barranquilla/villaPista.js'
import {puntoPista,pistaVilla} from '../../../dist/barranquilla/pistaVillaTerreno.js'
instalarTerreno(JSON.parse(gunzipSync(readFileSync(new URL('../../../dist/barranquilla/datos/terreno.bin',import.meta.url)))))
// Inicio de la prueba
globalThis.document={createElement:()=>({getContext:()=>new Proxy({
 measureText:t=>({width:String(t).length*10}),createRadialGradient:()=>({addColorStop(){}}),createLinearGradient:()=>({addColorStop(){}})
},{get:(obj,k)=>obj[k]??(()=>{})})})}



const q=patiosRio.find(t=>t.id==='villa-petropolis')
assert.equal(q.ocultar.length,14)
const mundo=(x,y,z,X=-3460.94,Z=-1249.82,a=2.6249)=>new Vector3(X+Math.cos(a)*x+Math.sin(a)*z,cota(X,Z)+y,Z-Math.sin(a)*x+Math.cos(a)*z)
// En la toma de junio, la primera casa y las otras tres se alinean.
// Reajuste local al extremo de la hilera. No es una medición de catastro.
const casa=[[-4.942,6.21,-5.89,888,248],[-4.942,7.514,0,936,242],[-4.942,6.21,5.89,971,264],
 [4.942,6.21,-5.89,887,211],[4.942,7.514,0,932,208],[4.942,6.21,5.89,964,230],
 [-4.893,5.067,3.503,962,267],[-6.123,3.143,3.525,954,282],[-6.123,3.143,-1.381,918,271]]
const cubierta=mundo(-4.616,3.822,2.748,-3446.8,-1249.5,0)
const [x,z]=puntoPista(-60.51627,-45.79066)
const foto=new PerspectiveCamera(360/Math.PI*Math.atan(252/633.45729),1000/504,.04,200)
foto.position.set(x,cota(...pistaVilla)+68.39181,z)
foto.rotation.set(-.7600419,-(2.383468-pistaVilla[2]),-.004715,'YXZ')
foto.updateMatrixWorld(true)
const pixel=m=>{const p=m.clone().project(foto);return [(1+p.x)*500,(1-p.y)*252]}
const visera=pixel(cubierta)
// La visera no se empleó para ajustar el encuadre.
assert.ok(Math.hypot(visera[0]-942,visera[1]-293)<9)
let error=0
for(const [u,h,v,i,j] of casa){
 const [s,t]=pixel(mundo(u,h,v))
 error+=(s-i)**2+(t-j)**2
}
assert.ok(Math.sqrt(error/casa.length)<8)
console.log('Petrópolis · lateral y visera',Math.sqrt(error/casa.length),visera)
for(const cerca of [false,true]){
 const mallas=[-5,-6].map(j=>{
  const d=tallerUrbano(-14,j,cerca)
  q.dibujar(d)
  const g=d.terminar()
  g.updateMatrixWorld(true)
  return g
 })
 const vecinas=[-5,-6].map(j=>{
  const d=tallerUrbano(-14,j,cerca)
  for(const item of [...villaPista,patiosRio[1]])item.dibujar(d)
  const g=d.terminar()
  g.updateMatrixWorld(true)
  return g
 })
 const escena=mallas.concat(vecinas)
 for(const p of [{rumbo:q.a,inclinacion:q.elevacion,origen:[q.x,q.z],ojo:[q.x,1.65,q.z]},...q.perspectivas]){
  const cam=new PerspectiveCamera(p.campo||50,4/3,.04,150)
  cam.position.set(p.ojo[0],p.ojo[1]+cota(...p.origen),p.ojo[2])
  cam.rotation.set(-p.inclinacion,-p.rumbo,0,'YXZ')
  cam.updateMatrixWorld(true)
  const r=new Raycaster()
  r.setFromCamera({x:0,y:0},cam)
  const hit=r.intersectObjects(escena,true)[0]
  assert.ok(hit&&hit.distance>.45&&hit.distance<105&&mallas.some(g=>g.children.includes(hit.object)))
  if(p.vista!=='visera')continue
  for(const pt of [cubierta,mundo(-4.902,4.864,3.392),mundo(-6.02,3.047,1.154)]){
   const d=pt.clone().sub(cam.position),ray=new Raycaster(cam.position,d.clone().normalize())
   const h=ray.intersectObjects(escena,true)[0]
   const p=pt.clone().project(cam)
   assert.ok(Math.max(Math.abs(p.x),Math.abs(p.y))<.8)
   assert.ok(h&&Math.abs(h.distance-d.length())<.09)
   assert.ok(mallas.some(g=>g.children.includes(h.object)))
  }
 }
}
