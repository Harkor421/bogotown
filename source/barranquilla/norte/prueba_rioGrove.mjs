// Comparación con las fotos 1, 4 y 5 publicadas en la galería de la SAE.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../../../dist/three.module.min.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
import {rioGrove} from '../../../dist/barranquilla/rioGrove.js'

const url=new URL('../../../dist/barranquilla/datos/terreno.bin',import.meta.url)
instalarTerreno(JSON.parse(gunzipSync(readFileSync(url))))
globalThis.document={createElement:()=>({getContext:()=>new Proxy({},{get:(o,k)=>o[k]??(()=>{})})})}

const [q]=rioGrove,[[X,Z]]=q.ocultar
const Y=cota(X,Z),a=-Math.atan2(10.1,29.5),C=Math.cos(a),S=Math.sin(a)
const punto=(x,y,z)=>new T.Vector3(X+C*(x-5.174)+S*z,Y+y,Z-S*(x-5.174)+C*z)
const marcas=[
 [[-2.566,1.312,13.943,173,294],[2.566,1.312,13.943,569,275],
  [-2.566,3.464,13.82,173,75],[2.566,3.464,13.82,569,126],
  [-1.139,1.307,13.82,325,291],[1.139,1.307,13.82,497,281],[0,1.374,15.598,505,279]],
 [[2.566,1.312,13.943,437,294],[2.566,3.464,13.82,437,109],
  [-1.139,1.307,13.82,77,319],[1.139,1.307,13.82,332,302],[0,1.374,15.598,257,322]],[]]
let prev=0
for(const detalle of [false,true]){
 const d=tallerUrbano(-10,-7,detalle)
 q.dibujar(d)
 const g=d.terminar()
 g.updateMatrixWorld()
 let n=0
 for(const m of g.children){
  assert.ok(m.geometry.attributes.position.array.every(Number.isFinite))
  if(m.isInstancedMesh){
   n+=m.count
   assert.ok(m.instanceMatrix.array.every(Number.isFinite))
  }
 }
 assert.ok(n>prev&&n<1400)
 prev=n
 if(!detalle)continue
 const placa=g.children.find(m=>m.name==='Paños de fachada')
 const v=placa.geometry.attributes.position
 const centro=new T.Vector3().fromBufferAttribute(v,0).lerp(new T.Vector3().fromBufferAttribute(v,2),.5)
 for(const [i,[u,w]] of [[608,180],[507,186],[585,183]].entries()){
  const t=q.perspectivas[i],[x,h,z]=t.ojo
  const cam=new T.PerspectiveCamera(t.campo,1000/450,.03,126)
  cam.position.set(x,Y+h,z)
  cam.rotation.set(-t.inclinacion,-t.rumbo,0,'YXZ')
  cam.updateMatrixWorld()
  const rayo=p=>new T.Raycaster(cam.position,p.clone().sub(cam.position).normalize(),.03,38).intersectObject(g,true)[0]
  assert.ok(rayo(centro)?.object===placa,t.vista+' · placa tapada')
  function error(p,a,b){
   const v=p.clone().project(cam)
   return Math.hypot((v.x+1)*500-a,(1-v.y)*225-b)
  }
  const e=error(centro,u,w)
  assert.ok(e<6,t.vista+' · placa '+e)
  const f=marcas[i].map(([x,h,z,u,v])=>{
   const p=punto(x,h,z),hit=rayo(p)
   assert.ok(hit&&hit.point.distanceTo(p)<.35,t.vista+' · poste '+x+' / '+h)
   return error(p,u,v)
  })
  console.log(t.vista,'· placa',e,'px · desviación máxima',Math.max(e,...f),'px')
  assert.ok(Math.max(e,...f)<14)
 }
 console.log('The Grove II · instancias',n)
}
