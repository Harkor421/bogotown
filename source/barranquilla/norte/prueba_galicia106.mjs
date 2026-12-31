// node source/barranquilla/norte/prueba_galicia106.mjs
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {Vector3,Raycaster,PerspectiveCamera} from '../../../dist/three.module.min.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
import {villaGalicia} from '../../../dist/barranquilla/villaGalicia.js'
import {villaSantos} from '../../../dist/barranquilla/villaSantos.js'
const leer=n=>JSON.parse(gunzipSync(readFileSync(new URL('../../../dist/barranquilla/datos/'+n+'.bin',import.meta.url))))
instalarTerreno(leer('terreno'))
// Inicio de la prueba
globalThis.document={createElement:()=>({getContext:()=>new Proxy({
 measureText:t=>({width:String(t).length*10}),createRadialGradient:()=>({addColorStop(){}}),createLinearGradient:()=>({addColorStop(){}})
},{get:(obj,k)=>obj[k]??(()=>{})})})}


const plaza=villaSantos.find(q=>q.id==='aqualina-plaza'),torres=villaGalicia[0]
assert.equal(torres.pisosJuego,12)
assert.equal(torres.alturaJuego,38.34)
const seccion=[plaza,torres]
const anterior=[]
const puntos=[
 [-3911.6,-1555,Math.atan2(9.8,-15.3),plaza.perspectivas[0].origen],
 [-3952.4,-1516.5,Math.atan2(-9.3,19.5),[-3944.319614,-1512.535487]],
 [-3872.3,-1514.9,-2.01],[-3889.1,-1479.2,-2.01],[-3908.2,-1449.4,-2.01]
]
function local(i,u,h,v){
 const [x,z,a,p]=puntos[i]
 return new Vector3(x+u*Math.cos(a)+v*Math.sin(a),cota(...(p||[x,z]))+h,z-u*Math.sin(a)+v*Math.cos(a))
}
for(const cerca of [false,true]){
 const todo=[]
 for(const [j,q] of seccion.entries()){
  const {x,z,a,radio}=q,cuerpos=[],centros=[]
  let n=0,plantas=0
  for(let u=Math.floor((x-radio)/256);u<=Math.floor((x+radio)/256);u++)
  for(let v=Math.floor((z-radio)/256);v<=Math.floor((z+radio)/256);v++){
   const d=tallerUrbano(u,v,cerca)
   q.dibujar(d)
   const g=d.terminar()
   g.updateMatrixWorld(true)
   todo.push(g)
   g.traverse(m=>{
    if(m.isInstancedMesh){
     assert.ok(m.instanceMatrix.array.every(Number.isFinite))
     assert.ok(!m.instanceColor||m.instanceColor.array.every(Number.isFinite))
     cuerpos.push(m)
     n+=m.count
     if(m.name==='Pisos de vivienda')plantas+=m.count
    }
    if(m.name==='Paños de fachada'){
     const p=m.geometry.attributes.position
     for(let a=0;a<p.count;a+=4){
      const iz=new Vector3().fromBufferAttribute(p,a),de=new Vector3().fromBufferAttribute(p,a+2)
      centros.push(iz.add(de).multiplyScalar(.5))
     }
    }
   })
  }
  console.log({id:q.id,cerca,n,plantas})
  assert.ok(n>0&&n<5500)
  if(j===1)assert.equal(plantas,33)
  if(!cerca)anterior.push(n)
  else {
   assert.ok(anterior[j]<n)
   const ojo=new Vector3(x,cota(x,z)+1.65,z)
   assert.ok(centros.some(p=>{
    const dir=p.clone().sub(ojo),l=dir.length()
    if(Math.cos(Math.atan2(dir.x,-dir.z)-a)<Math.cos(20*Math.PI/180))return false
    if(Math.abs(Math.asin(dir.y/l)+q.elevacion)>21*Math.PI/180)return false
    return !new Raycaster(ojo,dir.normalize(),.1,l-.005).intersectObjects(cuerpos,false).length
   }),q.id+' · rótulos')
  }
 }
 for(const q of [plaza,...villaGalicia]){
  const {x,z,a,elevacion}=q
  const r=new Raycaster(new Vector3(x,cota(x,z)+1.65,z),new Vector3(Math.sin(a),Math.tan(-elevacion),-Math.cos(a)).normalize(),.05,60)
  const j=villaGalicia.indexOf(q)
  const hit=r.intersectObjects(todo,true)[0]
  assert.ok(hit&&hit.distance>5&&hit.distance<37,q.id+' · vista obstruida')
  if(j>=0){
   const [u,v]=torres.ocultar[j]
   assert.ok(hit.distance>12&&Math.hypot(hit.point.x-u,hit.point.z-v)<12,q.id+' · torre')
  }
 }
 for(const [i,t] of plaza.perspectivas.entries()){
  const {origen:[x,z],ojo:[X,h,Z],rumbo,inclinacion,campo,encuadre}=t
  assert.ok(h>0&&h<160&&Math.hypot(X-x,Z-z)<120)
  assert.ok(Math.hypot(X-plaza.x,Z-plaza.z)<plaza.radio)
  assert.ok(Math.abs(inclinacion)<1.4&&campo>30&&campo<95)
  const cam=new PerspectiveCamera(campo,16/9,.05,220)
  cam.position.set(X,cota(x,z)+h,Z)
  cam.rotation.set(-inclinacion,-rumbo,0,'YXZ')
  cam.updateMatrixWorld(true)
  
  const referencias=[
   [[0,14.32,8.216,.123],[0,18.245,8.212,-3.581],[1,-.046,6.54,-14.95],
    [2,.09,28.42,4.09],[3,-8.26,28,4.46],[4,-9.11,31.58,5.84]],
   [[0,18.245,8.212,-3.581],[0,18.274,3.872,-2.09],[0,16.647,7.094,-5.333],
    [0,16.647,7.094,-10.662],[0,16.468,3.327,-5.893]],
   [[1,-.046,6.54,-14.95],[1,-.197,4.43,-9.33],[1,-.197,4.37,-20.37],[1,-.35,2.454,-19]]
  ]
  for(const aspecto of [390/844,844/390]){
   cam.aspect=aspecto
   cam.fov=Math.max(campo+12*Math.max(0,1-aspecto),Math.min(105,360/Math.PI*Math.atan(encuadre/aspecto)))
   cam.updateProjectionMatrix()
   const r=new Raycaster()
   r.setFromCamera({x:0,y:0},cam)
   const centro=r.intersectObjects(todo,true)[0]
   assert.ok(centro&&centro.distance>6&&centro.distance<38,t.vista+' · centro')
   for(const a of referencias[i]){
    const p=local(...a),dist=p.distanceTo(cam.position)
    p.project(cam)
    assert.ok(Math.abs(p.x)<1&&Math.abs(p.y)<1,t.vista+' · pantalla')
    r.setFromCamera(p,cam)
    const hit=r.intersectObjects(todo,true)[0]
    // El tubo del hastial se ve casi de canto desde la otra acera.
    const cresta=a[0]===1&&a[2]>6
    assert.ok(hit&&Math.abs(dist-hit.distance)<(i===0&&cresta ? .94 : .21),t.vista+' · posición')
    if(cresta)assert.equal(hit.object.name,'Tubos y barandas')
    if(a[0]>=2)assert.equal(hit.object.name,'Pisos de vivienda')
    if(cerca&&a[0]===0&&a[2]>7)assert.equal(hit.object.name,'Paños de fachada')
   }
  }
 }
}
// Los primeros cuatro números designan edificio y coordenadas locales.
// Los dos últimos proceden de la imagen de referencia, en píxeles.
const cruce=[
 [0,18.2,9,0,700,342],[0,18.2,7.44,0,700,394],[0,18.2,4.1,0,700,465],
 [0,18.2,8.85,-21.9,922,374],[0,18.2,7.44,-21.9,922,404],
 [0,.1,9,0,454,394],[0,.1,7.44,0,454,430],[0,.1,4.08,0,454,473],
 [1,-.01,6.646,-14.95,1006,414],[1,-.01,4.62,-.02,1042,440],
 [2,11,38.34,5.39,416,180],[2,.09,38.34,4,342,158],
 [3,-9.8,38.34,-4.78,442,229],[3,-9.8,38.34,4.46,502,220],[3,9.8,38.34,4.46,575,245],
 [4,-11.2,38.34,-6,595,268],[4,-11.2,38.34,5.84,663,261],[4,11.2,38.34,5.84,719,279],
 [4,1.94,41.13,-3.85,679,243]
]
for(const [k,y] of [[0,185],[1,212],[2,238],[3,264],[8,396],[9,423],[10,449]])
 cruce.push([2,.09,37.34-3.12*k,4,342,y])
for(const [k,y] of [[0,236],[3,300],[6,364]])cruce.push([3,-9.8,36.62-3.12*k,3.2,495,y])
const galeria=[
 [0,18.2,7.46,0,135,63],[0,18.2,5,0,119,249],[0,18.2,4.11,0,102,316],
 [0,18.2,3.61,0,96,373],[0,18.2,8.97,-21.89,763,294],[0,18.2,4.11,-21.89,773,403],
 [0,18.2,3.61,-21.89,774,425],[0,18.2,7.46,-18.687,733,320],[0,18.2,4.11,-18.687,741,401],
 [0,16.61,7.339,-2.67,371,241],[0,16.61,6.865,-2.67,373,264],[0,16.61,7.31,-18.63,668,329],
 [1,-.01,6.646,-14.95,802,370]
]
function foto([u,y,v,a,b,f,r],w,h,controles){
 const cam=new PerspectiveCamera(360/Math.PI*Math.atan(.5*h/f),w/h,.05,550)
 cam.position.copy(local(0,u,y,v))
 cam.rotation.set(-b,puntos[0][2]-a,0,'YXZ')
 cam.updateMatrixWorld(true)
 let suma=0
 for(const [i,x,k,z,U,V] of controles){
  const p=local(i,x,k,z).project(cam),A=w*.5*p.x,B=h*.5*p.y
  suma+=(w*.5+A*Math.cos(r)+B*Math.sin(r)-U)**2+(h*.5+A*Math.sin(r)-B*Math.cos(r)-V)**2
 }
 console.log('Foto',w,controles.length,Math.sqrt(suma/controles.length))
 return Math.sqrt(suma/controles.length)
}
assert.ok(foto([38.82858,5.10358,24.23738,-.826472,-.145576,759.672,-.040536],1200,675,cruce)<14.7)
assert.ok(foto([23.00941,3.20547,-2.42027,-1.034622,-.128133,264.667,.008675],1000,750,galeria)<16.1)
// Contraste con una tercera cámara, reusada sin ajuste de villaQuintas.
const lateral=new PerspectiveCamera(86.75167,4/3,.05,600)
lateral.position.set(-4110.79253,99.60118,-1181.99538)
lateral.rotation.set(.048006,.096996,.03239,'YXZ')
lateral.updateMatrixWorld(true)
for(const [i,u,v,x,y] of [[2,11,5.39,841,414],[3,9.77,4.46,858,416],[4,11.23,-6.02,891,425]]){
 const p=local(i,u,38.34,v).project(lateral)
 const a=(1+p.x)*500,b=(1-p.y)*375
 console.log('Retorno',i,a,b)
 assert.ok(Math.hypot(a-x,b-y)<11,'costados desde La Ría')
}
