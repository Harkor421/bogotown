// Carrera 50 entre 107 y 108. Contraste desde Sky y La Ría.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../../../dist/three.module.min.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
import {ocupa} from '../../../dist/barranquilla/huellas.js'
import {villaTorres50} from '../../../dist/barranquilla/villaTorres50.js'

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
const sky=[-4114.2163,-1699.1014,120.5857,-3.63162,.177582,818.187,500,235,.05791]
const otra=[-4108.26,-1180.32,99.124,-.34059,.17127,237.893,277.5,208,.04535]
const plantas=[[-4085.9,-1483,-4066.9,-1473.4,-4060.7,-1485.5,-4079.7,-1495.1],
 [-4091.8,-1483.8,-4086.6,-1494.6,-4104.3,-1503,-4109.5,-1492.2],
 [-4160.9,-1499.6,-4154.3,-1513.6,-4174.6,-1523.1,-4181.3,-1509.1]]
const calles=[[-4052,-1488.6,-4111.3,-1516.9],[-4111.3,-1516.9,-4167.5,-1400.8],
 [-4108.6,-1372.7,-4052,-1488.6]]
function margen(x,z){
 return Math.min(...calles.map(([X,Z,B,C])=>{
  const u=B-X,v=C-Z,t=Math.max(0,Math.min(1,((x-X)*u+(z-Z)*v)/(u*u+v*v)))
  return Math.hypot(x-X-u*t,z-Z-v*t)-3
 }))
}
assert.equal(villaTorres50.length,3)
const anterior=[0,0,0]
for(const detalle of [false,true]){
 const torres=[],referencias=[]
 for(const [j,q] of villaTorres50.entries()){
  assert.equal(q.ocultar.length,1)
  const [x,z]=q.ocultar[0],suelo=cota(x,z),p=plantas[j]
  assert.ok(ocupa(p,x,z,.024))
  for(const f of plantas)assert.ok(!ocupa(f,q.x,q.z,.71))
  assert.equal(q.pisosJuego,j===2?2:7)
  assert.equal(q.alturaJuego,j===2?6.24:21.84)
  const inst=[]
  for(const i of [-17,-16]){
   const d=tallerUrbano(i,-6,detalle)
   q.dibujar(d)
   inst.push(...d.terminar().children.filter(m=>m.isInstancedMesh))
  }
  if(j<2)torres.push(...inst)
  const m=new T.Matrix4(),v=new T.Vector3()
  let n=0,cima=-Infinity,izq=Infinity,der=-Infinity
  for(const o of inst){
   assert.ok(o.instanceMatrix.array.every(Number.isFinite))
   assert.ok(o.instanceColor.array.every(Number.isFinite))
   n+=o.count
   for(let k=0;k<o.count;k++){
    o.getMatrixAt(k,m)
    for(const u of [-.5,0,.5])for(const w of [-.5,0,.5]){
     v.set(u,.5,w).applyMatrix4(m)
     if(j<2)assert.ok(margen(v.x,v.z)>1.1)
     for(const [i,f] of plantas.entries())if(i!==j)assert.ok(!ocupa(f,v.x,v.z,.03))
     cima=Math.max(cima,v.y-suelo)
     if(v.y-suelo>q.alturaJuego-.15){
      const [u]=proyectar(ria,v.x,v.z,v.y)
      izq=Math.min(izq,u)
      der=Math.max(der,u)
     }
    }
   }
  }
  assert.ok(n>anterior[j]&&n<(j===2?85:460))
  anterior[j]=n
  const ojo=new T.Vector3(q.x,cota(q.x,q.z)+1.65,q.z)
  const dir=new T.Vector3(Math.sin(q.a),-Math.tan(q.elevacion),-Math.cos(q.a)).normalize()
  const impacto=new T.Raycaster(ojo,dir,.1,95).intersectObjects(inst,false)[0]
  assert.ok(impacto&&impacto.distance>14&&impacto.distance<25)
  if(j<2){
   assert.ok(cima>24&&cima<25.1)
   const bordes=j===0?[572,607]:[540,570]
   assert.ok(Math.abs(izq-bordes[0])<3&&Math.abs(der-bordes[1])<3)
   const marcas=j===0?[[4,699,286],[6,766,307]]:[[2,787,317],[4,865,343]]
   for(const [i,u,v] of marcas){
    const [a,b]=proyectar(sky,p[i],p[i+1],suelo+q.alturaJuego)
    assert.ok(Math.hypot(u-a,v-b)<8)
    referencias.push(new T.Vector3(p[i],suelo+q.alturaJuego,p[i+1]))
   }
  }else{
   assert.ok(cima>6.23&&cima<6.8)
   assert.ok(izq>449&&der<487)
   for(let i=0;i<8;i+=2)for(const [cam,tope,bajo] of [[ria,416,440],[otra,186,199]]){
    const [,antes]=proyectar(cam,p[i],p[i+1],suelo+31.2)
    const [,ahora]=proyectar(cam,p[i],p[i+1],suelo+cima)
    assert.ok(antes<tope&&ahora>bajo)
   }
  }
  console.log(q.id,detalle?'cerca':'medio',n,'instancias')
 }
 const vista=villaTorres50[0].perspectivas[0]
 const [x,y,z]=vista.ojo,ojo=new T.Vector3(x,y+cota(...vista.origen),z)
 const cam=new T.PerspectiveCamera(vista.campo,1,.1,250)
 cam.position.copy(ojo)
 cam.lookAt(x+Math.sin(vista.rumbo),ojo.y-Math.tan(vista.inclinacion),z-Math.cos(vista.rumbo))
 cam.updateMatrixWorld()
 for(const v of referencias){
  const img=v.clone().project(cam)
  assert.ok(Math.abs(img.x)<1&&Math.abs(img.y)<1)
  const r=v.clone().sub(ojo),l=r.length()
  assert.ok(!new T.Raycaster(ojo,r.normalize(),.1,l-1).intersectObjects(torres,false).length)
 }
}
