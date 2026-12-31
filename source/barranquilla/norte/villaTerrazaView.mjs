// Desde la raíz, node source/barranquilla/norte/villaTerrazaView.mjs
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {Vector3,Raycaster,PerspectiveCamera} from '../../../dist/three.module.min.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
import {villaMas} from '../../../dist/barranquilla/villaMas.js'
instalarTerreno(JSON.parse(gunzipSync(readFileSync(new URL('../../../dist/barranquilla/datos/terreno.bin',import.meta.url)))))
// Inicio de la prueba
globalThis.document={createElement:()=>({getContext:()=>new Proxy({
 measureText:t=>({width:String(t).length*10}),createRadialGradient:()=>({addColorStop(){}}),createLinearGradient:()=>({addColorStop(){}})
},{get:(obj,k)=>obj[k]??(()=>{})})})}

const q=villaMas.find(v=>v.id==='villa-sunset-view')
assert.equal(q.ocultar.length,1)
assert.equal(q.perspectivas.map(v=>v.vista).join(' '),
 'patio piscina puente ventanas sala-view terraza-view cocina-view porteria marquesina patio-dia juegos gimnasio')
const plano=Math.atan2(-5.7,-11.9),c=Math.cos(plano),s=Math.sin(plano)
const posicion=(x,y,z)=>new Vector3(-3385.25+c*(1.06-x)-s*(1.15+z),
 cota(-3361,-1107.5)+22.16+y,-1110.85-s*(1.06-x)-c*(1.15+z))
// Puntos de control dentro de la sala, del balcón y de la cocina.
// La puerta de salida deja ver el cuadro verde en la pared de ladrillo.
const marcas={
 'sala-view':[[.953,2.34,2.735],[2.612,1.49,.044]],
 'terraza-view':[[7.4,1.717,-1.18],[6.06,1.179,-2.011]],
 'cocina-view':[[2.917,1.124,7.781],[3.927,1.426,6.948],[3.068,1.786,7.692]]
}
// Observaciones 3D en el plano del muro de la placa, o en el patio, y
// coordenadas de las reproducciones de 512 × 512 px en villaMas.md.
const planos={
 'porteria':[
  [0.68,2.28,0.18,225,445],
  [0.68,1.28,0.18,226,470],
  [-3.29,3.92,3.5,170,365],
  [-3.29,6.96,3.5,173,274],
  [-3.29,10,3.5,174,193],
  [-3.29,13.04,3.5,177,120],
  [-3.29,16.08,3.5,179,54],
  [3.702,5.86,0.19,280,347],
  [3.702,8.9,0.19,275,285],
  [3.702,11.94,0.19,272,228],
  [3.702,14.98,0.19,268,175],
  [3.702,24.1,0.19,260,47],
  [7.624,5.86,0.86,345,354],
  [7.624,8.9,0.86,339,293],
  [7.624,11.94,0.86,332,234],
  [7.624,14.98,0.86,326,181],
  [7.624,24.1,0.86,307,45],
  [11.561,5.86,1.461,428,357],
  [11.561,8.9,1.461,421,302],
  [11.561,11.94,1.461,414,244],
  [11.561,14.98,1.461,407,193],
  [11.561,24.1,1.461,379,54],
  [14.899,5.86,2.402,508,360],
  [14.899,8.9,2.402,503,304],
  [14.899,11.94,2.402,494,244],
  [14.899,14.98,2.402,483,194],
  [14.899,24.1,2.402,448,62],
  [3.735,4.284,4.3,306,376],
  [7.625,4.284,4.3,406,381],
  [11.405,3.94,3.47,463,393],
  [4.215,6.7,0.38,282,334],
  [7.145,6.7,0.94,327,330]],
 'marquesina':[
  [0.68,2.28,0.18,8,456],
  [0.68,1.28,0.18,8,483],
  [3.702,5.86,0.19,127,335],
  [3.702,8.9,0.19,135,244],
  [3.702,11.94,0.19,144,161],
  [3.702,14.98,0.19,151,83],
  [7.624,5.86,0.86,240,321],
  [7.624,8.9,0.86,245,229],
  [7.624,11.94,0.86,251,140],
  [7.624,14.98,0.86,257,62],
  [11.561,5.86,1.461,401,302],
  [11.561,8.9,1.461,397,209],
  [11.561,11.94,1.461,394,106],
  [11.561,14.98,1.461,389,28],
  [3.735,4.284,4.3,40,367],
  [7.625,4.284,4.3,164,362],
  [11.405,3.94,3.47,390,371],
  [4.215,6.7,0.38,147,300],
  [7.145,6.7,0.94,222,290]],
 'patio-dia':[
  [-4.85,0.06,5.16,330,399],
  [8.92,0.06,6.21,400,229],
  [8.92,0.06,1.14,330,211],
  [-4.85,0.06,1.58,239,377],
  [-4.79,0.979,5.15,323,425],
  [-7.08,0.979,5.15,312,469],
  [-7.03,0.01,5.03,310,503],
  [8.99,0.75,4.1,370,210],
  [10.91,0.38,4.8,382,183],
  [6.11,1.818,1.04,281,196],
  [-5.21,1.69,1.03,168,343]]
}
for(const detalle of [false,true]){
 const d=tallerUrbano(-14,-5,detalle)
 q.dibujar(d)
 const g=d.terminar()
 g.updateMatrixWorld(true)
 let n=0
 g.traverse(m=>{
  if(!m.isInstancedMesh)return
  n+=m.count
  assert.ok(m.instanceMatrix.array.every(Number.isFinite))
  assert.ok(m.geometry.attributes.position.array.every(Number.isFinite))
  if(m.instanceColor)assert.ok(m.instanceColor.array.every(Number.isFinite))
 })
 assert.ok(n>0&&n<(detalle?2300:610))
 for(const t of q.perspectivas){
  const [x,h,z]=t.ojo,cam=new PerspectiveCamera(t.campo,4/3,.04,125)
  cam.position.set(x,cota(...t.origen)+h,z)
  cam.rotation.set(-t.inclinacion,-t.rumbo,0,'YXZ')
  cam.updateMatrixWorld(true)
  const r=new Raycaster()
  r.setFromCamera({x:0,y:0},cam)
  const hit=r.intersectObject(g,true)[0]
  assert.ok(hit&&hit.distance>1.2&&hit.distance<100,t.vista)
  if(!marcas[t.vista])continue
  if(detalle)for(const p of marcas[t.vista]){
   const local=posicion(...p),pantalla=local.clone().project(cam)
   assert.ok(Math.abs(pantalla.x)<1&&Math.abs(pantalla.y)<1,t.vista+' encuadre '+p)
   const dir=local.clone().sub(cam.position)
   const haz=new Raycaster(cam.position,dir.clone().normalize(),.02,dir.length()+.19)
   const contacto=haz.intersectObject(g,true).find(v=>v.object.name!=='Cristal claro')
   assert.ok(contacto&&Math.abs(contacto.distance-dir.length())<.19,t.vista+' alcance '+p+
    ' '+(contacto?.distance-dir.length()))
  }
  console.log(t.vista,detalle?'cerca':'media',n,hit.distance.toFixed(2))
 }
 // Paños del sol, las letras y la placa sin obstáculos en la llegada.
 if(!detalle)continue
 const panel=g.children.find(a=>a.name==='Paños de fachada').geometry.attributes.position
 const inicio=new Vector3(q.x,cota(q.x,q.z)+1.65,q.z)
 assert.equal(panel.count,12)
 for(let i=0;i<panel.count;i+=4){
  const a=new Vector3().fromBufferAttribute(panel,i),b=new Vector3().fromBufferAttribute(panel,i+2)
  const r=a.add(b).multiplyScalar(.5).sub(inicio),distancia=r.length()
  const haz=new Raycaster(inicio,r.normalize(),.02,distancia-.005)
  assert.ok(Math.cos(Math.atan2(r.x,-r.z)-q.a)>Math.cos(Math.PI/9))
  assert.ok(Math.abs(Math.asin(r.y)+q.elevacion)<21*Math.PI/180)
  assert.equal(haz.intersectObjects(g.children.filter(t=>t.isInstancedMesh)).length,0)
 }
 for(const t of q.perspectivas){
  const pts=planos[t.vista]
  if(!pts)continue
  const patio=t.vista==='patio-dia',[X,Y,Z]=t.ojo,cam=new PerspectiveCamera(t.campo,1,.01,90)
  cam.position.set(X,cota(...t.origen)+Y,Z)
  cam.rotation.set(-t.inclinacion,-t.rumbo,0,'YXZ')
  cam.updateMatrixWorld()
  const [a,b,c]=patio?[-3363,-1118.4,Math.PI+.135]:[-3369.35,-1100.45,Math.atan2(2.1,7.1)]
  let suma=0
  for(const [x,y,z,u,v] of pts){
   const p=new Vector3(a+Math.cos(c)*x+Math.sin(c)*z,cota(...t.origen)+y+(patio?3.92:0),b-Math.sin(c)*x+Math.cos(c)*z)
   const r=p.clone().sub(cam.position),l=r.length()
   const h=new Raycaster(cam.position,r.normalize(),.001,l+.39).intersectObject(g,true)[0]
   assert.ok(h&&Math.abs(h.distance-l)<.39,t.vista+' · oclusión en '+[u,v])
   const f=p.clone().project(cam)
   suma+=((f.x+1)*256-u)**2+((1-f.y)*256-v)**2
  }
  const error=Math.sqrt(suma/pts.length)
  assert.ok(error<(t.vista==='marquesina'?15:19),t.vista)
  console.log(t.vista,pts.length,'marcas',error.toFixed(2),'px RMS')
 }
 // Objetos y ventanas de las fotos interiores de 500 por 333 px.
 const salas={
  juegos:[
   [-0.736,1.995,5.72,148,100],
   [1.207,2.287,0.21,268,124],
   [1.207,1.083,0.21,265,181],
   [-0.088,1.083,0.21,201,179],
   [1.664,0.763,5.053,471,284],
   [1.664,0.763,3.529,357,235],
   [0.294,0.915,3.529,257,220],
   [0.294,0.915,5.053,304,274],
   [-0.873,0.851,2.485,153,208],
   [1.414,0.851,2.481,325,209],
   [1.392,0.846,1.222,300,200],
   [3.048,0.04,0.17,365,229],
   [-0.736,0.896,5.72,145,306],
   [2.819,2.916,3.437,455,44]],
  gimnasio:[
   [-1.42,2.226,0.21,149,51],
   [1.42,2.226,0.21,302,56],
   [1.42,1.011,0.21,299,115],
   [-0.063,1.019,0.427,226,114],
   [3.08,0.04,0.17,386,160],
   [0,0.08,0.41,218,164],
   [1.91,2.077,1.442,343,52],
   [2.383,0.502,1.363,368,148],
   [1.28,0.166,3.812,342,214],
   [2.34,0.166,3.812,449,221],
   [3.08,0.04,3.279,478,206],
   [-0.572,0.468,4.143,151,205],
   [-0.565,0.073,4.181,151,238],
   [2.123,2.495,1.363,361,31]]
 }
 for(const v of q.perspectivas.filter(t=>salas[t.vista])){
  const pts=salas[v.vista],game=v.vista==='juegos'
  const A=Math.atan2(5.3,11.9),u=game?3.678:-2.83
  const motor=new PerspectiveCamera(v.campo,500/333,.01,60)
  motor.position.set(v.ojo[0],cota(...v.origen)+v.ojo[1],v.ojo[2])
  motor.rotation.set(-v.inclinacion,-v.rumbo,0,'YXZ')
  motor.updateMatrixWorld()
  let s=0
  const vertical=motor.clone()
  vertical.aspect=390/844
  vertical.fov=Math.min(105,360/Math.PI*Math.atan(v.encuadre/vertical.aspect))
  vertical.updateProjectionMatrix()
  vertical.updateMatrixWorld()
  for(const [x,y,z,i,j] of pts){
   const p=new Vector3(-3377.65+Math.cos(A)*(u-x)-Math.sin(A)*z,
    cota(...v.origen)+.522+y,-1094.05-Math.sin(A)*(u-x)-Math.cos(A)*z)
   const dir=p.clone().sub(motor.position),l=dir.length(),f=p.clone().project(motor)
   const hit=new Raycaster(motor.position,dir.normalize(),.01,20).intersectObject(g,true)[0]
   const t=(1+f.x)*250-i,r=(1-f.y)*166.5-j
   s+=t*t+r*r
   assert.ok(hit&&Math.abs(hit.distance-l)<.25,v.vista+' · pieza '+[i,j])
   const pv=p.clone().project(vertical)
   // Solo queda fuera el borde de la columna derecha del gimnasio.
   const columna=!game&&i===478&&j===206
   assert.ok(Math.abs(pv.x)<(columna?1.12:1)&&Math.abs(pv.y)<1,v.vista+' · encuadre vertical '+[i,j,pv.x,pv.y])
  }
  const error=Math.sqrt(s/pts.length)
  assert.ok(error<(game?9.5:7),v.vista)
  console.log(v.vista,pts.length,'marcas',error.toFixed(2),'px RMS')
 }
}
