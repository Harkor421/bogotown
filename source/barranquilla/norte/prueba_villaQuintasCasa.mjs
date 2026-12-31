// Quintas de Bellavista. Comprobación de las fotos 8, 6 y 5 en una casa de ejemplo.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../../../dist/three.module.min.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
import {villaDos} from '../../../dist/barranquilla/villaDos.js'

function leer(nombre){
 const url=new URL('../../../dist/barranquilla/datos/'+nombre+'.bin',import.meta.url)
 const bytes=gunzipSync(readFileSync(url))
 return new Uint8Array(bytes).buffer
}
const abrir=n=>JSON.parse(new TextDecoder().decode(leer(n)))
instalarTerreno(abrir('terreno'))
// Inicio de la prueba
globalThis.document={createElement:()=>({getContext:()=>new Proxy({},{get:(o,k)=>o[k]??(()=>({addColorStop(){},data:[]}))})})}
const q=villaDos[0]
const fotos={
 'sala-quintas':[[-1.284,2.34,2.61,554,251],[-2.284,2.34,2.61,667,231],[-1.284,0.17,2.61,558,485],[-2.284,0.17,2.61,669,502],[-0.086,0.17,0.805,302,474],[-2.571,2.819,2.61,704,159],[-2.571,0.17,2.61,708,518],[-3.095,2.534,3.205,804,196],[-3.095,1.14,3.205,804,377],[-0.909,2.223,1.925,476,273],[-0.909,0.17,1.925,481,492]],
 'balcon-quintas':[[-0.344,8.135,2.409,192,272],[-2.164,8.135,2.409,434,279],[-0.344,6.224,2.409,204,520],[-2.164,6.224,2.409,438,489],[-3.051,6.224,2.409,507,469],[-3.051,6.224,0.741,645,519],[-3.051,8.242,0.741,645,254],[-3.051,8.242,-0.036,756,217],[-3.051,6.224,-0.036,756,577],[-2.753,7.296,2.186,499,372]],
 'cocina-quintas':[[-0.181,1.022,-3.192,469,408],[-0.181,2.296,-3.192,469,246],[-0.7,1.022,-2.673,467,438],[-0.7,0.168,-2.673,467,567],[-0.7,0.168,-0.824,791,744],[-0.7,1.022,-0.824,819,505],[-2.513,1.022,-2.673,74,496],[-2.513,0.168,-2.673,82,706],[-2.513,2.296,-2.866,55,165],[-0.507,2.296,-0.824,810,139]]
}
const [x,z]=q.ocultar[13],h=cota(x,z)
const transformar=([u,y,v])=>new T.Vector3(x+Math.cos(.12)*u+Math.sin(.12)*v,h+y,z-Math.sin(.12)*u+Math.cos(.12)*v)
for(const detalle of [false,true]){
 const grupo=new T.Group()
 let n=0
 for(const i of [-17,-16])for(const j of [-6,-5]){
  const d=tallerUrbano(i,j,detalle)
  q.dibujar(d)
  const patch=d.terminar()
  for(const m of patch.children)if(m.isInstancedMesh)n+=m.count
  grupo.add(patch)
 }
 grupo.updateMatrixWorld(true)
 assert.ok(n>0&&n<5500,'Presupuesto de Quintas')
 if(detalle){
  const baldosas=grupo.children.flatMap(p=>p.children).filter(o=>o.name==='Baldosa de Quintas')
  assert.equal(baldosas.length,2)
  for(const o of baldosas){
   const g=o.geometry.attributes
   assert.equal(g.puertaX.getX(0),6)
   assert.equal(g.puertaX.getY(0),o.position.y-h>5?4:3)
   assert.ok(g.puertaZ.getX(0)<g.puertaZ.getZ(0))
   assert.ok(g.puertaZ.getY(0)<g.puertaZ.getW(0))
   assert.equal(o.material.defines.QV_RETICULA,1)
   const shader={...T.ShaderLib.lambert,uniforms:{}}
   o.material.onBeforeCompile(shader)
   assert.ok(shader.vertexShader.includes('dirPulido.xz=-dirPulido.xz'))
   assert.ok(shader.fragmentShader.includes('vec2 moduloP'))
  }
 }
 for(const [vista,controles] of Object.entries(fotos)){
  const v=q.perspectivas.find(t=>t.vista===vista)
  assert.ok(v&&v.nombre.includes('ejemplo'),vista)
  assert.ok(v.origen[0]===x&&v.origen[1]===z,vista)
  const [a,b,c]=v.ojo,o=new T.Vector3(a,h+b,c)
  const dir=new T.Vector3(Math.sin(v.rumbo),-Math.tan(v.inclinacion),-Math.cos(v.rumbo)).normalize()
  const hit=new T.Raycaster(o,dir,.03,15).intersectObject(grupo,true)[0]
  assert.ok(hit&&hit.distance>2.5&&hit.distance<5,vista)
  const cam=new T.PerspectiveCamera(v.campo,1000/750,.02,75)
  cam.position.copy(o)
  cam.lookAt(o.clone().add(dir))
  cam.updateMatrixWorld(true)
  let sum=0,ok=0
  for(const p of controles){
   const punto=transformar(p),r=punto.clone().project(cam)
   const d=punto.sub(o),l=d.length()
   const toca=new T.Raycaster(o,d.normalize(),.01,8).intersectObject(grupo,true)[0]
   if(toca&&Math.abs(toca.distance-l)<.14)ok++
   else if(detalle)console.log('Control oculto',p,toca?.object?.name,toca?.distance,l)
   sum+=(500+500*r.x-p[3])**2+(375-375*r.y-p[4])**2
  }
  const rms=Math.sqrt(sum/controles.length)
  console.log(vista,detalle?'cerca':'media',n,'instancias',rms.toFixed(1),'px',ok,'de',controles.length)
  assert.ok(rms<13,vista)
  assert.ok(ok>=(detalle?controles.length:controles.length-2),vista+' · controles ocultos')
  // Los encuadres angulares pueden ver un tabique antes que la escena.
  // Se ensayan los bordes y la zona central desde el mismo ojo.
  for(const u of [-.91,-.45,0,.45,.91])for(const w of [-.89,0,.89]){
   const d=new T.Vector3(u,w,.1).unproject(cam).sub(o).normalize()
   const primerPlano=new T.Raycaster(o,d,.01,.79).intersectObject(grupo,true)[0]
   assert.ok(!primerPlano,vista+' · tabique en el encuadre')
  }
 }
}
