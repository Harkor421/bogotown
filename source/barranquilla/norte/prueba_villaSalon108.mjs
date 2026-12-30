// Calle 108. Encuadre del dúplex, calzada y vista desde La Ría.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../../../dist/three.module.min.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
import {ocupa} from '../../../dist/barranquilla/huellas.js'
import {villaSalon108} from '../../../dist/barranquilla/villaSalon108.js'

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
const ria=[-4110.8,-1180.1,97.78,-.099,-.04,404,500,375,.034]
const balcon=[-4108.26,-1180.32,99.124,-.34059,.17127,237.893,277.5,208,.04535]
const plantas=[[-4135.5,-1438,-4119.5,-1430.4,-4114.2,-1441.3,-4130.3,-1448.9],
 [-4171.1,-1454.5,-4154.1,-1446.7,-4151.3,-1452.8,-4168.3,-1460.6],
 [-4166.9,-1461.4,-4151.3,-1454.3,-4148.4,-1460.4,-4164,-1467.6],
 [-4164,-1468.5,-4149.2,-1461.7,-4143.5,-1474,-4158.3,-1480.8]]
const calle=[-4111.3,-1516.9,-4167.5,-1400.8]
function sobreCalle(x,z){
 const [X,Z,B,C]=calle,u=B-X,v=C-Z,L=Math.hypot(u,v)
 return [((x-X)*u+(z-Z)*v)/L,((x-X)*v-(z-Z)*u)/L]
}
const [duplex,fila]=villaSalon108
const anclas=[...duplex.ocultar,...fila.ocultar]
assert.equal(anclas.length,4)
for(const [i,p] of plantas.entries()){
 assert.ok(ocupa(p,...anclas[i],.024))
 for(const q of villaSalon108)assert.ok(!ocupa(p,q.x,q.z,.71))
}
const [placa,acera]=sobreCalle(-4137.5,-1443.1)
const [centro,lado]=sobreCalle(...anclas[0])
const [inicio]=sobreCalle(...plantas[0].slice(0,2)),[fin]=sobreCalle(...plantas[0].slice(6))
assert.ok(placa>Math.min(inicio,fin)&&placa<Math.max(inicio,fin))
assert.ok(lado*acera>0&&Math.abs(Math.abs(placa-centro)-2.34)<.05)

// Píxeles tomados de la sala publicada a 640 × 480. El ángulo es
// aproximado. Los hitos interiores se prueban con la malla de detalle.
function comprobarSala(inst){
 const toma=duplex.perspectivas.find(v=>v.vista==='sala')
 const {ojo:[x,y,z],rumbo:a,inclinacion:t}=toma
 const cam=new T.PerspectiveCamera(toma.campo,640/480,.01,100)
 cam.position.set(x,y+cota(...toma.origen),z)
 cam.lookAt(x+Math.sin(a),cam.position.y-Math.tan(t),z-Math.cos(a))
 cam.updateMatrixWorld()
 const ray=new T.Raycaster()
 for(const [u,v,nombre,min,max] of [
  [320,177,'Copas y esculturas',2.5,3.2], // prismas
  [143,203,'Copas y esculturas',5.2,5.7], // platillo de la pared
  [250,402,'Cerramientos y mobiliario',2.1,2.5], // tablero de mesa
  [467,334,'Cerramientos y mobiliario',4.5,5.1], // primeros escalones
  [347,343,'Cerramientos y mobiliario',4,4.6], // asiento del sofá
  [521,280,'Cerramientos y mobiliario',11,14], // comedor
  [125,78,'Cielo raso con luminarias',2.9,3.3]
 ]){
  ray.setFromCamera(new T.Vector2(u/320-1,1-v/240),cam)
  const hit=ray.intersectObjects(inst,false)[0]
  assert.equal(hit?.object.name,nombre)
  assert.ok(hit.distance>min&&hit.distance<max)
 }
}

const anterior=[0,0]
for(const detalle of [false,true]){
 const todo=[]
 for(const [j,q] of villaSalon108.entries()){
  const inst=[]
  for(const i of [-17,-16]){
   const d=tallerUrbano(i,-6,detalle)
   q.dibujar(d)
   inst.push(...d.terminar().children.filter(m=>m.isInstancedMesh))
  }
  todo.push(...inst)
  let n=0
  const m=new T.Matrix4(),v=new T.Vector3(),abscisas=[[],[]],pisos=new Set()
  for(const o of inst){
   assert.ok(o.instanceMatrix.array.every(Number.isFinite))
   assert.ok(o.instanceColor.array.every(Number.isFinite))
   n+=o.count
   for(let k=0;k<o.count;k++){
    o.getMatrixAt(k,m)
    for(const u of [-.5,0,.5])for(const w of [-.5,0,.5]){
     v.set(u,.5,w).applyMatrix4(m)
     assert.ok(Math.abs(sobreCalle(v.x,v.z)[1])>4.15)
     for(const [i,p] of plantas.entries()){
      if(ocupa(p,v.x,v.z,.018)){
       assert.equal(i===0,j===0)
       if(v.y>54.04)pisos.add(i)
      }
     }
     if(j===1&&v.y>54.03){
      const [a,b]=proyectar(ria,v.x,v.z,v.y)
      const [c,h]=proyectar(balcon,v.x,v.z,v.y)
      assert.ok(b>447&&b<457&&h>203&&h<210)
      abscisas[0].push(a)
      abscisas[1].push(c)
     }
    }
   }
  }
  assert.equal(pisos.size,j===0?1:3)
  assert.ok(n>anterior[j]&&n<(j===0?646:149))
  anterior[j]=n
  if(j===0&&detalle)comprobarSala(inst)
  if(j===1){
   for(const [arr,l,r] of [[abscisas[0],450,493],[abscisas[1],305,331]]){
    assert.ok(Math.abs(Math.min(...arr)-l)<2&&Math.abs(Math.max(...arr)-r)<2)
   }
  }
  console.log(q.id,detalle?'cerca':'medio',n,'instancias')
 }
 for(const q of villaSalon108){
  const ojo=new T.Vector3(q.x,cota(q.x,q.z)+1.65,q.z)
  const dir=new T.Vector3(Math.sin(q.a),-Math.tan(q.elevacion),-Math.cos(q.a)).normalize()
  const hit=new T.Raycaster(ojo,dir,.1,95).intersectObjects(todo,false)[0]
  assert.ok(hit&&hit.distance>7&&hit.distance<18)
 }
}
