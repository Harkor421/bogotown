// Comprobación de la esquina y su señalización a partir de la foto de 2019.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../../../dist/three.module.min.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
import {ocupa} from '../../../dist/barranquilla/huellas.js'
import {villaEsquina109} from '../../../dist/barranquilla/villaEsquina109.js'

const url=new URL('../../../dist/barranquilla/datos/terreno.bin',import.meta.url)
instalarTerreno(JSON.parse(gunzipSync(readFileSync(url))))
globalThis.document={createElement:()=>({getContext:()=>new Proxy({},{get:(o,k)=>o[k]??(()=>{})})})}

function proyectar([x,z,y,a,t,f,cx,cy,k],X,Z,Y){
 const {sin,cos}=Math
 const dx=X-x,dz=Z-z,dy=Y-y
 const r=dx*cos(a)+dz*sin(a),d=dx*sin(a)-dz*cos(a)
 const q=dy*cos(t)+d*sin(t),w=d*cos(t)-dy*sin(t)
 return [cx+f*(r*cos(k)+q*sin(k))/w,cy+f*(r*sin(k)-q*cos(k))/w]
}
const cam=[-4245.966,-1428.737,48.622,1.16884,-.02861,1150.94,500,281,-.01602]
const planta=[-4208.3,-1453.3,-4215.3,-1438.1,-4206.7,-1434.2,-4199.6,-1449.4]
const [q]=villaEsquina109
assert.equal(q.ocultar.length,1)
assert.ok(ocupa(planta,...q.ocultar[0],.024))
assert.ok(!ocupa(planta,q.x,q.z,.71))
const piso=cota(...q.ocultar[0]),ojo=new T.Vector3(q.x,cota(q.x,q.z)+1.65,q.z)
for(const p of q.solidos){
 assert.ok(!ocupa(p,q.x,q.z,.71))
 assert.ok(!ocupa(p,-4232.6,-1432.8,3.38))
}
let anteriores=0
for(const detalle of [false,true]){
 const d=tallerUrbano(-17,-6,detalle)
 q.dibujar(d)
 const g=d.terminar(),piezas=g.children.filter(p=>p.isInstancedMesh)
 let n=0,arriba=-Infinity
 const m=new T.Matrix4(),v=new T.Vector3()
 for(const pieza of piezas){
  assert.ok(pieza.instanceMatrix.array.every(Number.isFinite))
  assert.ok(pieza.instanceColor.array.every(Number.isFinite))
  n+=pieza.count
  for(let i=0;i<pieza.count;i++){
   pieza.getMatrixAt(i,m)
   v.set(0,.5,0).applyMatrix4(m)
   arriba=Math.max(arriba,v.y-piso)
  }
 }
 assert.ok(n>anteriores&&n<350)
 anteriores=n
 assert.ok(Math.abs(arriba-q.alturaJuego)<.002)
 for(const angulo of [0,.082,-q.elevacion,.166,.228]){
  const dir=new T.Vector3(Math.sin(q.a),Math.tan(angulo),-Math.cos(q.a)).normalize()
  const impacto=new T.Raycaster(ojo,dir,.1,75).intersectObjects(piezas,false)[0]
  assert.ok(impacto&&impacto.distance>18&&impacto.distance<33)
 }
 const foto=q.perspectivas.find(v=>v.vista==='puerta')
 const [a,h,b]=foto.ojo
 const centro=new T.Vector3(a,piso+h,b)
 const rayo=new T.Vector3(Math.sin(foto.rumbo),-Math.tan(foto.inclinacion),-Math.cos(foto.rumbo)).normalize()
 const golpe=new T.Raycaster(centro,rayo,.01,10).intersectObjects(piezas,false)[0]
 assert.ok(golpe&&golpe.distance>2&&golpe.distance<6)
 const f=281.5/Math.tan(foto.campo*Math.PI/360)
 const ajustada=[a,b,piso+h,foto.rumbo,foto.inclinacion,f,500,281.5,-.04172]
 let portal=0
 for(const pieza of piezas){
  for(let i=0;i<pieza.count;i++){
   pieza.getMatrixAt(i,m)
   if(Math.abs(m.elements[5]-2.28)>.0001)continue
   for(const [u,y,px,py] of [[-.44,.477,621,114],[-.44,-.47,633,512],
    [.44,.477,775,114],[.44,-.47,807,511]]){
    v.set(u,y,.5).applyMatrix4(m)
    const [U,V]=proyectar(ajustada,v.x,v.z,v.y)
    assert.ok(Math.hypot(U-px,V-py)<20)
    const hacia=v.clone().sub(centro)
    const t=new T.Raycaster(centro,hacia.normalize(),.01,8).intersectObjects(piezas,false)[0]
    assert.ok(t&&Math.abs(v.distanceTo(centro)-t.distance)<.08)
    portal++
   }
  }
 }
 assert.equal(portal,4)
 if(detalle){
  const p=g.children.find(p=>p.userData.rotulos).geometry.attributes.position
  assert.equal(p.count,16)
  assert.equal(g.userData.vegetacion.length,10)
  for(let i=0;i<4;i++){
   const centro=new T.Vector3().fromBufferAttribute(p,i*4)
    .add(v.fromBufferAttribute(p,i*4+2)).multiplyScalar(.5)
   const [x,y]=proyectar(cam,centro.x,centro.z,centro.y)
   assert.ok(Math.abs(x-(i%2?541:508))<13)
   assert.ok(Math.abs(y-(i>1?271:248))<5)
   const dir=centro.sub(ojo),l=dir.length()
   assert.ok(Math.cos(Math.atan2(dir.x,-dir.z)-q.a)>Math.cos(Math.PI/9))
   assert.ok(Math.abs(Math.asin(dir.y/l)+q.elevacion)<21*Math.PI/180)
   assert.equal(new T.Raycaster(ojo,dir.normalize(),.1,l-.005).intersectObjects(piezas,false).length,0)
  }
 }
 console.log(q.id,detalle?'cerca':'medio',n,'instancias, altura',arriba.toFixed(4))
}
