// node source/barranquilla/norte/prueba_juegos51B.mjs
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {Vector3,Raycaster,PerspectiveCamera} from '../../../dist/three.module.min.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
import {prepararSectores} from '../../../dist/barranquilla/sectores.js'
import {puntoJuegos51} from '../../../dist/barranquilla/juegos51B.js'
import {dibujarCancha51B} from '../../../dist/barranquilla/cancha51B.js'
const leer=n=>JSON.parse(gunzipSync(readFileSync(new URL('../../../dist/barranquilla/datos/'+n+'.bin',import.meta.url))))
instalarTerreno(leer('terreno'))
// Inicio de la prueba
globalThis.document={createElement:()=>({getContext:()=>new Proxy({
 measureText:t=>({width:String(t).length*10}),createRadialGradient:()=>({addColorStop(){}}),createLinearGradient:()=>({addColorStop(){}})
},{get:(obj,k)=>obj[k]??(()=>{})})})}

const base=leer('base')
const areas=base.zonas.map(([t,p])=>({t,p:p.map(n=>n*.1)}))
const red={areas:new Map([[-13005,areas]]),residencias:new Map,suelos:new Map,
 calles:new Map,cerca:()=>null,barrio:()=>'Villa Santos'}
const sector=prepararSectores(red,{parques:[],limites:[]})
assert.equal(red.parques.size,1)
const destino=red.parques.get('parque-villa-51b')
assert.equal(destino.perspectivas.length,6)
assert.ok(!sector.bloqueo(destino.x,destino.z,.33,0,'pie'))
const bloqueado=(u,v,tipo='pie')=>sector.bloqueo(...puntoJuegos51(u,v),.33,0,tipo)
assert.ok(!bloqueado(2.79,-6.58)&&bloqueado(6.82,0))
assert.ok(bloqueado(1.52,-13.05)&&bloqueado(3.09,2.38))
assert.ok(!bloqueado(-2,-3)&&bloqueado(-2,-3,'auto'))
for(let v=-8.72;v< -3.67;v+=.1)assert.ok(!bloqueado(2.79,v))
let maxima=0,calzada=0,muestras=0
const cantidad=base.n
for(let k=0;k<cantidad;k++)for(const [clase,,nombre,,p] of leer('vias'+k)){
 for(let j=2;j<p.length;j+=2){
  const [x,z,a,b]=p.slice(j-2,j+2).map(t=>t*.1)
  if(Math.min(Math.hypot(x+3275.27,z+1227.53),Math.hypot(a+3275.27,b+1227.53))>74)continue
  const largo=Math.hypot(a-x,b-z)
  for(let t=0;t<largo-1;t+=.125){
   const X=x+t*(a-x)/largo,Z=z+t*(b-z)/largo
   if(Math.hypot(X+3275.27,Z+1227.53)>43)continue
   const h=Math.abs(cota(X,Z)-cota(X+(a-x)/largo,Z+(b-z)/largo))
   if(clase)calzada=Math.max(calzada,h)
   else maxima=Math.max(maxima,h)
   assert.ok(!sector.bloqueo(X,Z,.33,0,'pie'),'Camino ocupado '+nombre)
   muestras++
  }
 }
}

assert.ok(muestras>2800&&calzada<.05&&maxima<.101)
console.log('Muestras y pendientes máximas en vías y caminos',muestras,calzada,maxima)
const control=[
 [[-8.48,1,7.33,180,452],[-5.73,1,7.33,590,356],[-2.99,1,7.33,781,311],[-5,2.36,1.47,250,166],
  [-5,2.36,-4.26,74,166],[-5,2.36,-1.41,139,166],[5.71,4.51,.64,692,68],[2.16,2.779,.57,559,143],
  [.921,.224,1.387,552,285],[.919,.268,4.855,738,296],[-2.68,.39,5.26,611,343]],
 [[6.82,1,1.21,313,473],[6.82,1,-1.64,527,456],[6.82,1,-4.89,736,440],[6.82,1,-6.58,831,430],
  [6.82,0,1.21,313,550],[5.71,4.51,.64,355,208],[2.934,.24,-2.666,534,439],[3.73,0,1.419,301,487],
  [3.67,0,-.175,401,475],[.919,.268,4.855,112,428]],
 [[1.52,1.4,-13.05]]
]
const dimensiones=[[1000,563],[1200,721],[1000,667]]
const vistas=destino.perspectivas.slice(3)
for(const cerca of [false,true]){
 const d=tallerUrbano(-13,-5,cerca)
 dibujarCancha51B(d)
 const g=d.terminar()
 g.updateMatrixWorld(true)
 vistas.forEach((v,i)=>{
  const [w,h]=dimensiones[i]
  const cam=new PerspectiveCamera(v.campo,w/h,.04,100)
  cam.position.set(v.ojo[0],cota(...v.origen)+v.ojo[1],v.ojo[2])
  cam.rotation.set(-v.inclinacion,-v.rumbo,0,'YXZ')
  cam.updateMatrixWorld(true)
  assert.ok(!sector.bloqueo(v.ojo[0],v.ojo[2],.33,0,'pie'),'Ojo ocupado '+v.vista)
  const r=new Raycaster()
  r.setFromCamera({x:0,y:0},cam)
  const hit=r.intersectObject(g,true)[0]
  if(i!==1)assert.ok(hit&&Math.abs(hit.distance-[15.09,0,6.12][i])<.42)
  let error=0
  control[i].forEach(([u,y,b,px,py],j)=>{
   const [x,z]=puntoJuegos51(u,b)
   const p=new Vector3(x,cota(...v.origen)+y,z)
   const dir=p.clone().sub(cam.position)
   const hit=new Raycaster(cam.position,dir.clone().normalize()).intersectObject(g,true)[0]
   const q=p.project(cam)
   const nx=(1+q.x)*w*.5,ny=(1-q.y)*h*.5
   if(i<2)error+=(nx-px)**2+(ny-py)**2
   assert.ok(nx>0&&ny>0&&nx<w&&ny<h)
   // Se admiten el espesor de la lámpara y el herraje del columpio.
   // La malla frontal cruza algunos puntos bajos y la salida doble
   // tiene un hueco central. Comprobar los paños libres de cada lado.
   if((i===0&&j!==9)||(i===1&&j<6)||i===2){
    assert.ok(hit&&Math.abs(hit.distance-dir.length())<.21,v.vista+' · '+j)
   }
  })
  if(i===2)return
  const rms=Math.sqrt(error/control[i].length)
  assert.ok(rms<[10,7.5][i])
  console.log(v.vista,cerca,rms)
 })
}