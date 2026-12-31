// node source/barranquilla/norte/prueba_casas52.mjs
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {Vector3,Raycaster,PerspectiveCamera} from '../../../dist/three.module.min.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
import {ocupa} from '../../../dist/barranquilla/huellas.js'
import {buenaDos} from '../../../dist/barranquilla/buenaDos.js'
const leer=n=>JSON.parse(gunzipSync(readFileSync(new URL('../../../dist/barranquilla/datos/'+n+'.bin',import.meta.url))))
instalarTerreno(leer('terreno'))
// Inicio de la prueba
globalThis.document={createElement:()=>({getContext:()=>new Proxy({
 measureText:t=>({width:String(t).length*10}),createRadialGradient:()=>({addColorStop(){}}),createLinearGradient:()=>({addColorStop(){}})
},{get:(obj,k)=>obj[k]??(()=>{})})})}

const q=buenaDos.find(t=>t.id==='buena-casas52')
const {x,z,a,radio}=q
const [X,Z]=buenaDos.find(t=>t.id==='buena-atlantis').ocultar[0]
const c=Math.cos(-.39),s=Math.sin(-.39),base=cota(X,Z)
const plano=(u,v)=>[X+c*u+s*v,Z-s*u+c*v]
const punto=(u,h,v)=>{const [x,z]=plano(u,v);return new Vector3(x,base+h,z)}
const entra=(u,v,r)=>ocupa(q.huella,...plano(u,v),r)
assert.equal(q.ocultar.length,1)
assert.ok(ocupa(q.huella,...q.ocultar[0],.01))
for(let v=-5;v<16;v+=.25)assert.ok(!entra(8.109,v,1.998),'paso entre las dos fachadas')
for(let u=8;u<52;u+=.5)assert.ok(!entra(u,20.21,4),'carrera 52')
for(const [u,v] of [[11,1],[11,13],[23,9],[46,-16]])assert.ok(entra(u,v,.05))

let minimo
for(const cerca of [false,true]){
 const g=[],cuerpos=[],todo=[]
 let n=0,solares=0,conteo=0
 for(const ficha of buenaDos)for(let i=Math.floor((ficha.x-ficha.radio)/256);i<=Math.floor((ficha.x+ficha.radio)/256);i++)
 for(let j=Math.floor((ficha.z-ficha.radio)/256);j<=Math.floor((ficha.z+ficha.radio)/256);j++){
  const d=tallerUrbano(i,j,cerca)
  ficha.dibujar(d)
  const grupo=d.terminar()
  grupo.updateMatrixWorld(true)
  todo.push(grupo)
  if(ficha===q)g.push(grupo)
  grupo.traverse(m=>{
   if(m.isInstancedMesh){
    conteo+=m.count
    if(ficha===q){n+=m.count;cuerpos.push(m)}
    assert.ok(m.instanceMatrix.array.every(Number.isFinite))
    assert.ok(!m.instanceColor||m.instanceColor.array.every(Number.isFinite))
   }
   if(m.name==='Paneles de la carrera 52')solares++
  })
 }
 assert.equal(solares,2)
 assert.ok(n>0&&n<5500)
 if(cerca)assert.ok(n>minimo)
 else minimo=n
 console.log({cerca,n,conteo})
 const ojo=new Vector3(x,cota(x,z)+1.65,z)
 for(const y of [0,.05-q.elevacion,.185]){
  const dir=new Vector3(Math.sin(a),y,-Math.cos(a)).normalize(),r=new Raycaster(ojo,dir,.05,65)
  const propio=r.intersectObjects(g,true)[0],todos=r.intersectObjects(todo,true)[0]
  assert.ok(propio&&propio.distance>3&&todos.object===propio.object,'llegada')
 }
 // Cámaras de las fotografías. El giro de la imagen se aplica en
 // coordenadas de píxel, después de la perspectiva de Three.
 const controles=[
  [[-5.55,4.14,10.8,312,445],[5.54,4.14,10.8,452,445],
   [-5.55,36.81,10.8,322,73],[5.54,36.81,10.8,447,73],
   [-5.55,9.96,10.8,313,375],[5.54,9.96,10.8,451,375],
   [1.03,.4,14.195,397,513],[4.4,.4,14.195,441,513],
   [12.456,6.829,10.604,529,411],[15.966,6.829,10.60,571,409],
   [14.211,5.285,10.688,550,428],[14.094,3.234,9.959,548,451],
   [19.382,7.565,5.24,570,396],[13.057,7.495,7.397,527,401],
   [12.952,7.532,1.34,502,391],[10.478,4.487,5.657,498,428],
   [29.32,6.204,9.67,714,414],[33.61,6.204,9.15,757,411]],
  [[-5.5,4,10.81,92,375],[5.54,4,10.81,247,394],
   [.009,3.084,10.901,175,405],[1.03,.45,14.195,261,477],
   [4.35,.45,14.195,302,470],[1.03,1.89,11.324,193,430],
   [4.35,1.89,11.324,234,433],[-5.5,1.97,11.94,77,432],
   [12.456,6.829,10.604,296,368],[15.966,6.829,10.60,321,375],
   [14.211,5.285,10.688,312,388],[20.29,5.759,11.029,348,388],
   [15.647,2.715,13.464,360,426],[10.749,.521,13.5,354,461]]
 ]
 for(const [i,[w,h,u,y,v,a,b,f,r]] of [
  [768,575,-.86064,13.23181,45.95289,.027623,-.113671,411.684,.001623],
  [388,512,-9.04462,1.44635,23.65137,.673737,-.64981,249.582,-.023044]
 ].entries()){
  const cam=new PerspectiveCamera(360/Math.PI*Math.atan(.5*h/f),w/h,.05,240)
  cam.position.copy(punto(u,y,v))
  cam.rotation.set(-b,-a-.39,0,'YXZ')
  cam.updateMatrixWorld(true)
  let err=0
  for(const [x,k,z,U,V] of controles[i]){
   const centro=punto(x,k,z),p=centro.clone().project(cam)
   const A=w*.5*p.x,B=h*.5*p.y
   err+=(w*.5+A*Math.cos(r)+B*Math.sin(r)-U)**2+(h*.5+A*Math.sin(r)-B*Math.cos(r)-V)**2
   if(x>7){
    const ray=new Raycaster()
    ray.setFromCamera(p,cam)
    const hit=ray.intersectObjects(todo,true)[0]
    const umbral=k===7.532 ? .812 : (k>6.82||k===4.487) ? .61 : .19
    assert.ok(hit&&Math.abs(centro.distanceTo(cam.position)-hit.distance)<umbral,'obstáculo · '+U+','+V)
    if(k===7.532)assert.equal(hit.object.name,'Cerramientos y mobiliario')
   }
  }
  const rms=Math.sqrt(err/controles[i].length)
  assert.ok(rms<(i?8.06:4.24),'encaje de la foto '+i)
  if(cerca)console.log('RMS',i,rms)
 }
 const objetivos=[[[14.21,5.285,10.688],[20.29,5.759,11.029]],[[14.21,5.285,10.688],[19.382,7.565,5.24],[13.057,7.495,7.397]],[[15.647,2.715,13.464],[10.737,2.748,11.93]]]
 for(const [j,v] of q.perspectivas.entries()){
  const [u,h,w]=v.ojo
  assert.ok(v.campo>30&&v.campo<95&&h>0&&h<160&&Math.abs(v.inclinacion)<1.4)
  assert.ok(Math.hypot(u-x,w-z)<radio&&Math.hypot(u-X,w-Z)<120)
  if(j!==1)assert.ok(base+h-cota(u,w)>1.4&&base+h-cota(u,w)<1.88)
  const cam=new PerspectiveCamera(v.campo,16/9,.04,180)
  cam.position.set(u,base+h,w)
  cam.rotation.set(-v.inclinacion,-v.rumbo,0,'YXZ')
  cam.updateMatrixWorld(true)
  for(const aspecto of [390/844,844/390]){
   cam.aspect=aspecto
   cam.fov=Math.max(v.campo+12*Math.max(0,1-aspecto),Math.min(105,360/Math.PI*Math.atan(v.encuadre/aspecto)))
   cam.updateProjectionMatrix()
   const r=new Raycaster()
   r.setFromCamera({x:0,y:0},cam)
   const frente=r.intersectObjects(cuerpos,false)[0]
   assert.ok(frente&&frente.distance>2&&frente.distance<100,v.vista)
   for(const local of objetivos[j]){
    const p=punto(...local),dist=p.distanceTo(cam.position)
    p.project(cam)
    r.setFromCamera(p,cam)
    const hit=r.intersectObjects(todo,true)[0]
    assert.ok(Math.abs(p.x)<1&&Math.abs(p.y)<1,v.vista+' · encuadre móvil')
    assert.ok(hit&&Math.abs(dist-hit.distance)<.17,v.vista+' · visibilidad')
    if(j===1&&local[1]>7)assert.equal(hit.object.name,'Paneles de la carrera 52')
   }
  }
 }
}
