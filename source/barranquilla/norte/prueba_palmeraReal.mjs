// Palmera Real, calle 107. Validar las cubiertas en las dos vistas de referencia.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../../../dist/three.module.min.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
import {ocupa} from '../../../dist/barranquilla/huellas.js'
import {patiosNorte} from '../../../dist/barranquilla/patiosNorte.js'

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
const elisa=[-4106,-1419.46,cota(-4105.2,-1422.4)+11.205,Math.PI/2+1.03,.008,682,490,367,0]
const plantas=[[-4086.2,-1400.9,-4070,-1393.1,-4065.2,-1403.1,-4081.4,-1410.8],
 [-4080.6,-1411.7,-4064.3,-1403.5,-4058.4,-1415.1,-4074.7,-1423.4],
 [-4068.1,-1434.9,-4052.8,-1427.2,-4050.2,-1432.4,-4065.5,-1440.1],
 [-4064,-1441.5,-4049.2,-1433.7,-4046.2,-1439.3,-4061,-1447],
 [-4057.1,-1455.7,-4042.5,-1449.7,-4039.8,-1456.2,-4054.4,-1462.2],
 [-4060.6,-1448.3,-4045.5,-1441.8,-4042.6,-1448.2,-4057.7,-1454.8],
 [-4054.5,-1462.8,-4039.5,-1456.5,-4037.4,-1461.4,-4052.4,-1467.7],
 [-4051.6,-1469.1,-4036.7,-1462.5,-4033.9,-1469,-4048.7,-1475.5],
 [-4072.1,-1388.1,-4088.1,-1395.5,-4095.1,-1380.4,-4079.2,-1373]]
const [q]=patiosNorte
assert.equal(q.ocultar.length,9)
for(const p of plantas){
 assert.equal(q.ocultar.filter(a=>ocupa(p,...a,.024)).length,1)
 assert.ok(!ocupa(p,q.x,q.z,.71))
}
const ojo=new T.Vector3(q.x,cota(q.x,q.z)+1.65,q.z)
const vista=q.perspectivas.find(t=>t.vista==='cubiertas')
const [x,y,z]=vista.ojo,aerea=new T.Vector3(x,y+cota(...vista.origen),z)
const cam=new T.PerspectiveCamera(vista.campo,1,.1,250)
cam.position.copy(aerea)
cam.lookAt(x+Math.sin(vista.rumbo),aerea.y-Math.tan(vista.inclinacion),z-Math.cos(vista.rumbo))
cam.updateMatrixWorld()
let previas=0
for(const detalle of [false,true]){
 const objetos=[]
 for(const i of [-17,-16]){
  const d=tallerUrbano(i,-6,detalle)
  q.dibujar(d)
  objetos.push(...d.terminar().children)
 }
 const cuerpos=objetos.filter(m=>m.isInstancedMesh)
 const n=cuerpos.reduce((s,m)=>s+m.count,0)
 assert.ok(n>previas&&n<1800)
 previas=n
 const m=new T.Matrix4(),cubiertas=[]
 for(const o of cuerpos){
  assert.ok(o.instanceMatrix.array.every(Number.isFinite))
  assert.ok(o.instanceColor.array.every(Number.isFinite))
  if(o.name!=='Cubiertas de dos aguas')continue
  for(let i=0;i<o.count;i++){
   o.getMatrixAt(i,m)
   const centro=new T.Vector3(0,1,0).applyMatrix4(m)
   const ix=plantas.findIndex(p=>ocupa(p,centro.x,centro.z,.01))
   assert.ok(ix>=0&&!cubiertas[ix])
   cubiertas[ix]=[-.5,0,.5].map(u=>new T.Vector3(u,1,0).applyMatrix4(m))
   const v=centro.clone().project(cam)
   assert.ok(Math.abs(v.x)<1&&Math.abs(v.y)<1&&Math.abs(v.z)<1)
   const dir=centro.clone().sub(aerea),l=dir.length()
   const hit=new T.Raycaster(aerea,dir.normalize(),.1,200).intersectObjects(cuerpos,false)[0]
   assert.ok(hit&&Math.abs(hit.distance-l)<1.6)
  }
 }
 assert.equal(cubiertas.filter(Boolean).length,9)
 assert.equal(cuerpos.filter(m=>m.name==='Tejados').reduce((n,o)=>n+o.count,0),12)
 for(const [i,px,py] of [[0,175,404],[8,487,391]]){
  const [iz,,de]=cubiertas[i].map(v=>proyectar(elisa,v.x,v.z,v.y))
  assert.ok(iz[0]<px&&de[0]>px)
  const y=iz[1]+(de[1]-iz[1])*(px-iz[0])/(de[0]-iz[0])
  assert.ok(Math.abs(py-y)<4)
 }
 for(const [i,px,py] of [[8,593,477],[0,603,471],[1,610,466]]){
  const v=cubiertas[i][1]
  const [x,y]=proyectar(ria,v.x,v.z,v.y)
  assert.ok(Math.hypot(x-px,y-py)<6)
 }
 const dir=new T.Vector3(Math.sin(q.a),-Math.tan(q.elevacion),-Math.cos(q.a)).normalize()
 const hit=new T.Raycaster(ojo,dir,.1,95).intersectObjects(cuerpos,false)[0]
 assert.ok(hit)
 if(detalle){
  const pos=objetos.find(t=>t.name==='Paños de fachada').geometry.attributes.position
  const medio=new T.Vector3().fromBufferAttribute(pos,0).lerp(new T.Vector3().fromBufferAttribute(pos,2),.5)
  const r=medio.sub(ojo),l=r.length()
  assert.ok(!new T.Raycaster(ojo,r.normalize(),.1,l-.005).intersectObjects(cuerpos,false).length)
 }
 console.log(q.id,detalle?'cerca':'medio',n,'instancias · 9 cubiertas y 12 salientes')
}
