// Desde la raíz, node source/barranquilla/norte/prueba_villaSalaBanus.mjs
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../../../dist/three.module.min.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
import {villaResidencias} from '../../../dist/barranquilla/villaResidencias.js'
import {villaLote49C} from '../../../dist/barranquilla/villaLote49C.js'
import {villaHuesca} from '../../../dist/barranquilla/villaHuesca.js'
import {altosVilla} from '../../../dist/barranquilla/altosVilla.js'
instalarTerreno(JSON.parse(gunzipSync(readFileSync(new URL('../../../dist/barranquilla/datos/terreno.bin',import.meta.url)))))
const {Vector3,Raycaster,PerspectiveCamera}=T
// Inicio de la prueba

globalThis.document={createElement:()=>({getContext:()=>new Proxy({
 measureText:t=>({width:String(t).length*10}),createRadialGradient:()=>({addColorStop(){}}),createLinearGradient:()=>({addColorStop(){}})
},{get:(obj,k)=>obj[k]??(()=>{})})})}



const [bio]=villaResidencias, [huesca]=villaHuesca, [altos]=altosVilla
const casa=villaLote49C.find(q=>q.id==='villa-dos-salientes')
// X, Y, Z en el interior y columnas de píxeles sobre las fotos 2 a 5 del aviso 1664423.
const marcas={
 'sala':[
  [4.558,0,2.919,404,377],
  [4.558,2.749,2.919,406,130],
  [1.616,0,4.24,715,406],
  [1.616,0.869,4.24,715,308],
  [4.538,0.869,4.24,491,295],
  [4.538,0,4.24,500,357],
  [0.423,0,4.789,888,421],
  [0.423,2.749,4.789,898,91],
  [2.997,2.749,4.51,599,149],
  [2.997,1.781,4.51,598,235],
  [1.423,2.749,6.296,773,165],
  [1.423,0,6.296,771,365],
  [1.423,2.136,6.26,780,210],
  [0.54,2.137,5.875,873,198],
  [4.798,2.105,3.807,458,211],
  [4.798,0,3.807,458,347],
  [4.56,2.103,4.19,489,209],
  [4.56,0,4.19,489,353]],
 'corredera':[
  [0.51,0,0,518,368],
  [0.51,2.734,0,513,162],
  [4.037,0,0,905,426],
  [4.037,2.734,0,899,49],
  [1.762,2.734,0,598,141],
  [1.762,0,0,607,378],
  [0,0,0,485,363],
  [0,2.749,0,479,169],
  [0.51,1.137,-0.955,556,280],
  [0.51,0,-0.955,556,352],
  [5.028,0.592,-12.526,878,304]],
 'hacia-49c':[
  [0.51,0,0,110,413],
  [0.51,2.734,0,110,55],
  [4.037,0,0,470,351],
  [4.037,2.734,0,465,150],
  [1.762,2.734,0,294,111],
  [1.762,0,0,289,384],
  [0,0,0,7,433],
  [0,2.749,0,9,22],
  [4.558,0,0,504,362],
  [4.558,2.749,0,489,158],
  [0.51,1.137,-0.955,117,264],
  [4.558,0,2.919,705,411],
  [4.558,2.749,2.919,717,97],
  [3.419,0.672,-12.526,224,292],
  [4.668,0.672,-12.526,266,291],
  [3.419,-0.364,-12.526,224,327],
  [4.668,-0.364,-12.526,266,326]],
 'cocina':[
  [1.616,0,4.24,630,542],
  [1.616,0.869,4.24,638,391],
  [4.538,0.869,4.24,12,389],
  [4.538,0,4.24,35,555],
  [0.423,0,4.789,778,494],
  [0.423,2.749,4.789,801,78],
  [4.538,2.749,6.826,298,145],
  [2.997,2.749,4.51,370,13],
  [2.997,1.781,4.51,364,205],
  [1.423,2.136,6.26,569,206],
  [0.423,2.136,6.826,654,205]]
}
const centro=[-3999,-1110.5],a=-.499
const lugar=(u,y,v)=>{
 u+=10.08
 v-=8.076
 return new Vector3(centro[0]+u*Math.cos(a)+v*Math.sin(a),cota(...centro)+7.238+y,centro[1]-u*Math.sin(a)+v*Math.cos(a))
}

for(const corto of [true,false]){
 const g=new T.Group()
 for(const q of [bio,huesca,altos,casa]){
  const d=tallerUrbano(-16,-5,corto)
  q.dibujar(d)
  const o=d.terminar()
  o.name=q.id
  let n=0
  for(const c of o.children)if(c.isInstancedMesh){
   n+=c.count
   assert.ok(c.instanceMatrix.array.every(Number.isFinite))
   assert.ok(c.geometry.attributes.position.array.every(Number.isFinite))
  }
  assert.ok(n>0&&n<2300)
  console.log(q.id,corto,n)
  g.add(o)
 }
 g.updateMatrixWorld(true)
 const piso=g.getObjectByName('Sala de Bio Banús · porcelanato')
 assert.equal(!!piso,corto)
 if(piso){
  const sh={...T.ShaderLib.lambert,uniforms:{}}
  piso.material.onBeforeCompile(sh)
  assert.equal(piso.material.defines.QV_CORREDERA,1)
  assert.equal(piso.material.defines.QV_RETICULA,undefined)
  assert.ok(sh.fragmentShader.includes('float pasamanosB'))
  assert.ok(sh.fragmentShader.includes('vec2 islaB'))
  assert.ok(sh.vertexShader.includes('vanoIzq=puertaX'))
  const {tamPiso,puertaX,puertaZ}=piso.geometry.attributes
  for(let i=0;i<4;i++){
   assert.ok(Math.abs(tamPiso.getX(i)-5.854)<1e-5)
   assert.ok(Math.abs(puertaX.getX(i)+2.927-1.762)<1e-5)
   assert.ok(Math.abs(puertaX.getY(i)+2.927-2.911)<1e-5)
   assert.ok(Math.abs(puertaZ.getX(i)+2.927-.554)<1e-5)
  }
  // Desde ambos encuadres las imágenes virtuales de los dos marcos,
  // de la baranda y de la luz caen en el plano del piso. Cada rayo
  // reflejado debe volver a pasar por el punto físico a menos de 1 mm.
  const pisoY=lugar(0,.012,0).y
  for(const [u,h,v] of [[.5061,1.0094,4.3313],[3.5797,1.1124,4.0306]]){
   const ojo=lugar(u,h,v)
   for(const [x,y,z] of [[1.762,.39,0],[2.911,.39,0],[2.27,1.137,-.938],[2.868,2.713,1.213]]){
    const real=lugar(x,y,z)
    const virtual=real.clone()
    virtual.y=2*pisoY-real.y
    const r=new Raycaster(ojo,virtual.sub(ojo).normalize())
    const cruce=r.intersectObject(piso)[0]
    assert.ok(cruce)
    const ray=new T.Ray(cruce.point,r.ray.direction.clone().reflect(new Vector3(0,1,0)))
    assert.ok(ray.distanceToPoint(real)<.001)
   }
  }
 }
 for(const t of bio.perspectivas){
  const camara=(a=16/9)=>{
   const campo=Math.max(t.campo+12*Math.max(0,1-a),Math.min(105,360/Math.PI*Math.atan((t.encuadre||0)/a)))
   const c=new PerspectiveCamera(campo,a,.01,170)
   c.position.set(t.ojo[0],cota(...t.origen)+t.ojo[1],t.ojo[2])
   c.rotation.set(-t.inclinacion,-t.rumbo,0,'YXZ')
   c.updateMatrixWorld()
   return c
  }
  const foto=camara(1000/562.5)
  const ver=(x,y,cam=foto)=>{
   const r=new Raycaster()
   r.setFromCamera({x,y},cam)
   return r.intersectObject(g,true)
  }
  const opaco=r=>r.find(t=>!t.object.material.transparent)
  if(corto){
   const focos={
    sala:[[2.868,1.213,320,20],[4.835,3.125,414,160],[2.912,5.489,636,167],[.957,5.659,817,138]],
    cocina:[[.957,5.659,653,116]],corredera:[[1.936,2.319,470,26],[.815,1.79,421,109]],
    'hacia-49c':[[3.107,2.772,615,43]]
   }
   for(const [u,v,i,j] of focos[t.vista]||[]){
    const punto=lugar(u,2.711,v),p=punto.clone().project(foto)
    const err=Math.hypot((1+p.x)*500-i,(1-p.y)*281.25-j)
    assert.ok(err<18,t.vista+' · foco '+i+' · '+err)
    const r=opaco(ver(p.x,p.y))
    assert.ok(r&&r.point.distanceTo(punto)<.04,t.vista+' · punto de techo '+i)
   }
  }
  const cent=opaco(ver(0,0))
  assert.equal(cent?.object.parent.name,t.vista==='balcon-49c'?casa.id:bio.id)
  assert.ok(cent.distance>1,t.vista)
  if(t.vista==='balcon-49c'){
   for(const a of [390/844,16/9]){
    const cam=camara(a)
    for(const u of [3.419,4.668]){
     const k=lugar(u,.155,-12.526).project(cam)
     assert.ok(Math.abs(k.x)<1&&Math.abs(k.y)<1)
     const r=opaco(ver(k.x,k.y,cam))
     assert.equal(r?.object.parent.name,casa.id)
     assert.ok(r.distance>10&&r.distance<13)
    }
   }
  }
  const m=marcas[t.vista]
  if(!m)continue
  let s=0
  for(const [u,y,v,i,j] of m){
   const p=lugar(u,y,v),k=p.clone().project(foto)
   assert.ok(Math.abs(k.x)<1.02&&Math.abs(k.y)<1.02)
   const r=ver(k.x,k.y)
   // Algunas marcas están detrás de la corredera o en un encuentro entre paredes.
   assert.ok(r.some(rayo=>rayo.object.parent.name===(v<-2?casa:bio).id&&
    Math.abs(rayo.distance-p.distanceTo(foto.position))<.66),t.vista+' · '+[i,j])
   s+=((k.x+1)*500-i)**2+((1-k.y)*281.25-j)**2
  }
  const rms=Math.sqrt(s/m.length)
  assert.ok(rms<11.3,t.vista)
  console.log(t.vista,m.length,'marcas',rms.toFixed(2),'px RMS')

  // Los rayos de estas marcas fijas solo pueden atravesar cristales.
  const externo=(i,j,destino,distancia)=>{
   const r=opaco(ver(i/500-1,1-j/281.25))
   assert.equal(r?.object.parent.name,destino.id)
   assert.ok(Math.abs(r.distance-distancia)<.14,destino.id)
  }
  if(t.vista==='hacia-49c'){
   externo(224,311,casa,16.72)
   externo(266,311,casa,16.97)
   externo(371,246,huesca,39.91)
   externo(381,266,huesca,37.74)
  }
  if(t.vista==='corredera'){
   externo(563,268,altos,25.24)
   externo(597,287,altos,29.72)
  }
 }
}
