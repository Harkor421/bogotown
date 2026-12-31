// Vistas de la galería en la casa de la calle 109.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../../../dist/three.module.min.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
import {ocupa} from '../../../dist/barranquilla/huellas.js'
import {villaPatio109} from '../../../dist/barranquilla/villaPatio109.js'
import {villaSolar109} from '../../../dist/barranquilla/villaSolar109.js'
import {villaEsquina109} from '../../../dist/barranquilla/villaEsquina109.js'

const url=new URL('../../../dist/barranquilla/datos/terreno.bin',import.meta.url)
instalarTerreno(JSON.parse(gunzipSync(readFileSync(url))))
globalThis.document={createElement:()=>({getContext:()=>new Proxy({},{get:(o,k)=>o[k]??(()=>{})})})}

const {cos,sin}=Math
const [q]=villaPatio109,A=-1.999953
const [x,z]=q.ocultar[0],base=cota(x,z)
const punto=(u,y,v)=>new T.Vector3(x+u*cos(A)+v*sin(A),base+y,z-u*sin(A)+v*cos(A))
const planta=[-4206.6,-1455,-4186,-1445.6,-4180.1,-1458.4,-4200.7,-1467.8]
assert.ok(ocupa(planta,...q.ocultar[0],0))
assert.ok(ocupa(planta,-4196.5,-1453.4,0))
assert.ok(!ocupa(planta,q.x,q.z,1))
const vecinos=[[-4200.5,-1469.4,-4179.3,-1459.7,-4174.3,-1470.5,-4195.5,-1480.2],[-4208.3,-1453.3,-4215.3,-1438.1,-4206.7,-1434.2,-4199.6,-1449.4],[-4205.8,-1433.6,-4191,-1426.8,-4183.7,-1442.6,-4198.5,-1449.4],[-4189.5,-1426.1,-4168.4,-1416.4,-4161.7,-1430.8,-4182.8,-1440.5],[-4178,-1442.2,-4161.8,-1434.8,-4156.8,-1445.7,-4173,-1453.1],[-4171.1,-1454.5,-4154.1,-1446.7,-4151.3,-1452.8,-4168.3,-1460.6]]
const controles={
 cocina:[
  [-3.799,.163,-7.243,302,496],[-3.799,2.743,-7.243,302,208],[-.349,2.743,-7.243,683,210],
  [-2.59,.276,-6.617,437,490],[-2.59,1.089,-6.617,434,390],[-2.59,2.452,-6.906,433,238],
  [-.938,.286,-6.633,635,493],[-.938,1.059,-6.633,636,391],
  [-3.835,.191,-6.975,285,501],[-3.835,2.295,-6.975,286,243],
  [-3.835,.191,-6.111,257,538],[-3.835,2.295,-6.111,257,221]
 ],
 patio:[
  [-3.87,.119,.681,180,463],[-6.883,.119,.681,397,441],
  [-6.883,2.356,.681,398,308],[-3.87,2.356,.681,180,294]
 ],
 sala:[
  [2.381,.163,10.835,221,454],[-1.435,.163,10.835,533,416],
  [2.381,2.744,10.835,195,221],[-1.435,2.744,10.835,531,244],
  [.91,2.347,10.845,350,251],[.91,.209,10.845,358,442],[-1.211,.727,10.812,529,383]
 ]
}
for(const detalle of [false,true]){
 const g=new T.Group(),d=tallerUrbano(-17,-6,detalle)
 q.dibujar(d)
 const casa=d.terminar(),mat=new T.Matrix4(),v=new T.Vector3()
 g.add(casa)
 let n=0,altura=0
 for(const o of casa.children.filter(o=>o.isInstancedMesh)){
  n+=o.count
  assert.ok(o.instanceMatrix.array.every(Number.isFinite))
  for(let i=0;i<o.count;i++){
   o.getMatrixAt(i,mat)
   const pos=o.geometry.attributes.position
   for(let k=0;k<pos.count;k++){
    v.fromBufferAttribute(pos,k).applyMatrix4(mat)
    altura=Math.max(altura,v.y-base)
    for(const a of vecinos)assert.ok(!ocupa(a,v.x,v.z,0),'invasión '+[v.x,v.z])
   }
  }
 }
 assert.ok(Math.abs(altura-q.alturaJuego)<.002&&n<(detalle?610:80))
 console.log(q.id,detalle?'cerca':'medio',n,'instancias',altura.toFixed(2),'m')
 for(const t of [...villaEsquina109,...villaSolar109]){
  const d=tallerUrbano(-17,-6,detalle)
  t.dibujar(d)
  g.add(d.terminar())
 }
 g.updateMatrixWorld()
 const ini={vista:'inicio',ojo:[q.x,1.65,q.z],origen:[q.x,q.z],rumbo:q.a,inclinacion:q.elevacion}
 for(const t of [ini,...q.perspectivas]){
  if(!detalle&&!['inicio','balcon'].includes(t.vista))continue
  const [a,h,b]=t.ojo,dir=new T.Vector3(sin(t.rumbo),-Math.tan(t.inclinacion),-cos(t.rumbo)).normalize()
  const ojo=new T.Vector3(a,cota(...t.origen)+h,b)
  const rayo=new T.Raycaster(ojo,dir,.015,60).intersectObject(g,true)[0]
  assert.ok(rayo?.object.parent===casa&&rayo.distance>1&&rayo.distance<15,t.vista)
  if(!controles[t.vista])continue
  const cam=new T.PerspectiveCamera(t.campo,979/734,.01,30)
  cam.position.copy(ojo)
  cam.rotation.set(-t.inclinacion,-t.rumbo,0,'YXZ')
  cam.updateMatrixWorld()
  for(const px of [-.8,-.43,.03,.44,.805])for(const py of [-.73,-.29,0,.32,.71]){
   const vec=new T.Vector3(px,py,.5).unproject(cam).sub(ojo).normalize()
   const t0=new T.Raycaster(ojo,vec,.012,23).intersectObject(g,true)[0]
   if(!t0)assert.ok(t.vista==='patio'&&py>0,'hueco '+t.vista)
   else assert.ok(t0.distance>1.5,'obstáculo '+t.vista)
  }
  for(const [u,y,v,U,V] of controles[t.vista]){
   const p=punto(u,y,v).project(cam)
   const r=Math.hypot((p.x+1)*489.5-U,(1-p.y)*367-V)
   assert.ok(p.z<1&&p.z>0&&r<16,t.vista+' '+r)
  }
 }
}
