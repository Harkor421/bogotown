// Vista desde La Ría. Comprueba los dos cuerpos de Elisa y la franja de teja.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../../../dist/three.module.min.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
import {ocupa} from '../../../dist/barranquilla/huellas.js'
import {villa49Edificios} from '../../../dist/barranquilla/villa49Edificios.js'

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
const plantas=[[-4120.8,-1414.7,-4101.4,-1405.5,-4095.9,-1417,-4115.2,-1426.2],
 [-4114.3,-1428.2,-4095,-1419.1,-4089.9,-1429.7,-4109.2,-1438.9],
 [-4149.4,-1406.8,-4111.7,-1389.5,-4104.9,-1404.1,-4142.6,-1421.4]]
const [elisa,teja]=villa49Edificios
assert.equal(elisa.ocultar.length,2)
assert.equal(teja.ocultar.length,1)
const anclas=[...elisa.ocultar,...teja.ocultar]
for(const [i,p] of plantas.entries()){
 assert.ok(ocupa(p,...anclas[i],.024))
 for(const q of [elisa,teja])assert.ok(!ocupa(p,q.x,q.z,.71))
}

const anterior=[0,0]
for(const detalle of [false,true]){
 const cubiertas=[],todo=[]
 for(const [j,q] of [elisa,teja].entries()){
  const visibles=[]
  for(const i of [-17,-16]){
   const d=tallerUrbano(i,-6,detalle)
   q.dibujar(d)
   visibles.push(...d.terminar().children)
  }
  const inst=visibles.filter(m=>m.isInstancedMesh)
  todo.push(...inst)
  const m=new T.Matrix4(),v=new T.Vector3()
  let n=0
  for(const o of inst){
   assert.ok(o.instanceMatrix.array.every(Number.isFinite))
   assert.ok(o.instanceColor.array.every(Number.isFinite))
   n+=o.count
   for(let k=0;k<o.count;k++){
    o.getMatrixAt(k,m)
    v.setFromMatrixPosition(m)
    for(const [i,p] of plantas.entries())if((i===2)!==(j===1))assert.ok(!ocupa(p,v.x,v.z,.01))
    if(o.name==='Cubiertas de dos aguas'){
     cubiertas[2]=[-.5,0,.5].map(r=>new T.Vector3(r,1,0).applyMatrix4(m))
    }else if(o.name==='Cerramientos y mobiliario'&&v.y>63.25){
     const i=plantas.findIndex(p=>ocupa(p,v.x,v.z,.01))
     assert.ok(i===0||i===1)
     cubiertas[i]=[v.clone()]
    }
   }
  }
  assert.ok(n>anterior[j]&&n<(j===0?700:300))
  anterior[j]=n
  const ojo=new T.Vector3(q.x,cota(q.x,q.z)+1.65,q.z)
  const dir=new T.Vector3(Math.sin(q.a),-Math.tan(q.elevacion),-Math.cos(q.a)).normalize()
  const impacto=new T.Raycaster(ojo,dir,.1,95).intersectObjects(inst,false)[0]
  assert.ok(impacto&&impacto.distance>6&&impacto.distance<25)
  if(j===0&&detalle){
   const pos=visibles.find(t=>t.name==='Paños de fachada').geometry.attributes.position
   const medio=new T.Vector3().fromBufferAttribute(pos,0).lerp(new T.Vector3().fromBufferAttribute(pos,2),.5)
   const r=medio.sub(ojo),l=r.length()
   assert.ok(!new T.Raycaster(ojo,r.normalize(),.1,l-.005).intersectObjects(inst,false).length)
  }
  console.log(q.id,detalle?'cerca':'medio',n,'instancias')
 }
 assert.equal(cubiertas.filter(Boolean).length,3)
 for(const [i,px,py] of [[0,517,458],[1,538,452]]){
  const v=cubiertas[i][0],[u,w]=proyectar(ria,v.x,v.z,v.y)
  assert.ok(Math.hypot(px-u,py-w)<13)
 }
 const [a,b,c]=cubiertas[2].map(v=>proyectar(ria,v.x,v.z,v.y))
 assert.ok(a[0]<493&&c[0]>540&&b[1]>468&&b[1]<473)
 assert.ok(Math.abs((c[1]-a[1])/(c[0]-a[0])-.15)<.02)
 const vista=teja.perspectivas[0]
 const [x,y,z]=vista.ojo,ojo=new T.Vector3(x,y+cota(...vista.origen),z)
 const cam=new T.PerspectiveCamera(vista.campo,1,.1,250)
 cam.position.copy(ojo)
 cam.lookAt(x+Math.sin(vista.rumbo),ojo.y-Math.tan(vista.inclinacion),z-Math.cos(vista.rumbo))
 cam.updateMatrixWorld()
 for(const v of [cubiertas[0][0],cubiertas[1][0],cubiertas[2][1]]){
  const img=v.clone().project(cam)
  assert.ok(Math.abs(img.x)<1&&Math.abs(img.y)<1)
  const r=v.clone().sub(ojo),l=r.length()
  const hit=new T.Raycaster(ojo,r.normalize(),.1,165).intersectObjects(todo,false)[0]
  assert.ok(hit&&Math.abs(hit.distance-l)<3)
 }
}
