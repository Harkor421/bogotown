// Comprobación del lote de la 109, del suelo y de los vanos del fondo.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../../../dist/three.module.min.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
import {ocupa} from '../../../dist/barranquilla/huellas.js'
import {villaSolar109} from '../../../dist/barranquilla/villaSolar109.js'

const url=new URL('../../../dist/barranquilla/datos/terreno.bin',import.meta.url)
instalarTerreno(JSON.parse(gunzipSync(readFileSync(url))))

function proyectar([x,z,y,a,t,f,cx,cy,k],X,Z,Y){
 const {sin,cos}=Math
 const dx=X-x,dz=Z-z,dy=Y-y
 const r=dx*cos(a)+dz*sin(a),d=dx*sin(a)-dz*cos(a)
 const q=dy*cos(t)+d*sin(t),w=d*cos(t)-dy*sin(t)
 return [cx+f*(r*cos(k)+q*sin(k))/w,cy+f*(r*sin(k)-q*cos(k))/w]
}
const foto=[-4202.363,-1503.58,48.841,-1.58966,.14474,326.78,489.5,367,-.07088]
const plantas=[
 [-4239.1,-1490.5,-4221.1,-1481.8,-4215.6,-1492.9,-4233.6,-1501.6],
 [-4258.9,-1514.7,-4241.7,-1507.4,-4234.8,-1523.5,-4252,-1530.7]
]
const [q]=villaSolar109
assert.equal(q.ocultar.length,2)
for(const p of plantas){
 assert.equal(q.ocultar.filter(a=>ocupa(p,...a,.024)).length,1)
 assert.ok(!ocupa(p,q.x,q.z,.71))
}
for(const p of q.solidos)assert.ok(!ocupa(p,q.x,q.z,.71))
const ojo=new T.Vector3(q.x,cota(q.x,q.z)+1.65,q.z)
let anteriores=0
for(const detalle of [false,true]){
 const d=tallerUrbano(-17,-6,detalle)
 q.dibujar(d)
 const g=d.terminar()
 g.updateMatrixWorld(true)
 const m=new T.Matrix4(),v=new T.Vector3()
 let n=0
 const ventanas=[],respiraderos=[]
 const suelo=g.children.find(p=>p.name==='Suelo de la calle 109')
 assert.equal(suelo.material.map.image.data.length,128*256*4)
 const a=suelo.geometry.attributes.position
 for(let i=0;i<a.count;i++){
  suelo.localToWorld(v.fromBufferAttribute(a,i))
  assert.ok(Math.abs(v.y-cota(v.x,v.z)-.053)<.001)
 }
 for(const p of g.children.filter(m=>m.isInstancedMesh)){
  assert.ok(p.instanceMatrix.array.every(Number.isFinite))
  assert.ok(p.instanceColor.array.every(Number.isFinite))
  n+=p.count
  if(p.name!=='Cerramientos y mobiliario')continue
  for(let i=0;i<p.count;i++){
   p.getMatrixAt(i,m)
   v.setFromMatrixPosition(m)
   if(!ocupa(plantas[1],v.x,v.z,.53))continue
   const [x,y]=proyectar(foto,v.x,v.z,v.y)
   if(x<490||x>640||y<263||y>308)continue
   const h=m.elements[5]
   if(Math.abs(h-1.476)<.002)ventanas.push(x)
   if(Math.abs(h-.493)<.002)respiraderos.push(x)
  }
 }
 assert.ok(n>anteriores&&n<390)
 anteriores=n
 for(const [calculado,observado] of [[ventanas,[531,563,580,622]],[respiraderos,[540,550,595,607]]]){
  assert.equal(calculado.length,4)
  calculado.sort((a,b)=>a-b)
  calculado.forEach((x,i)=>assert.ok(Math.abs(x-observado[i])<5))
 }
 for(const angulo of [-.1,-q.elevacion,0,.038,.082]){
  const dir=new T.Vector3(Math.sin(q.a),Math.tan(angulo),-Math.cos(q.a)).normalize()
  const hit=new T.Raycaster(ojo,dir,.1,70).intersectObjects(g.children,false)[0]
  assert.ok(hit)
  if(angulo===-.1)assert.equal(hit.object,suelo)
  else assert.ok(hit.distance>31&&hit.distance<39)
 }
 console.log(q.id,detalle?'cerca':'medio',n,'instancias',ventanas.map(Math.round))
}
