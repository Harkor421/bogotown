// Ejecutar node source/barranquilla/norte/prueba_buenaPabellon.mjs desde la raíz.
// La prueba combina las tres mallas para detectar oclusiones entre destinos.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../../../dist/three.module.min.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
import {ocupa} from '../../../dist/barranquilla/huellas.js'
import {buenaPatios} from '../../../dist/barranquilla/buenaPatios.js'
import {buenaPabellon} from '../../../dist/barranquilla/buenaPabellon.js'
import {laCastellana} from '../../../dist/barranquilla/laCastellana.js'

function lienzo(){
 const c={width:256,height:256},grad={addColorStop(){}}
 const g=new Proxy({canvas:c,createLinearGradient:()=>grad,createRadialGradient:()=>grad,
  createPattern:()=>grad,measureText:t=>({width:String(t).length*10}),
  createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)})},{get:(a,b)=>a[b]??(()=>{})})
 c.getContext=()=>g
 return c
}
globalThis.document={createElement:lienzo}
const dir=new URL('../../../dist/barranquilla/datos/',import.meta.url)
const leer=n=>JSON.parse(gunzipSync(readFileSync(new URL(n+'.bin',dir))))

instalarTerreno(leer('terreno'))
const piscina=buenaPatios.find(q=>q.id==='buena-castellana-piscina')
const [anexo]=buenaPabellon,[casas]=laCastellana
const {sin,cos,tan}=Math
const nivel=cota(-3184,-1328),A=-.412
const punto=(u,v,y)=>new T.Vector3(-3184+u*cos(A)+v*sin(A),nivel+y,-1328-u*sin(A)+v*cos(A))
const en=(p,v,r=.01)=>ocupa(p,v.x,v.z,r)
const ojo=q=>new T.Vector3(q.x,cota(q.x,q.z)+1.65,q.z)
const solidos=[...piscina.solidos,...anexo.solidos]
assert.equal(anexo.ocultar.length,1)
assert.equal(casas.ocultar.length,20)
assert.equal(anexo.fuente,piscina.fuente)
for(const q of [piscina,anexo])assert.ok(!solidos.some(p=>en(p,ojo(q),.71)),q.id)
assert.ok(anexo.solidos.some(p=>en(p,punto(3,-3,1))),'Terraza sin volumen de colisión')
for(let j=0;j<96;j++){
 const a=j*Math.PI/48
 assert.ok(en(piscina.solidos[0],punto(-.266+1.276*cos(a),-2.061+1.276*sin(a),0),0),'Aro fuera del vaso')
}

for(const detalle of [false,true]){
 const mundo=new T.Group(),objetos=new Map()
 for(const q of [piscina,anexo,casas]){
  const g=new T.Group(),{x,z,radio}=q
  for(let i=Math.floor((x-radio)/256);i<=Math.floor((x+radio)/256);i++)
  for(let j=Math.floor((z-radio)/256);j<=Math.floor((z+radio)/256);j++){
   const t=tallerUrbano(i,j,detalle)
   q.dibujar(t)
   g.add(t.terminar())
  }
  objetos.set(q,g)
  mundo.add(g)
 }
 mundo.updateMatrixWorld(true)
 function impacto(q,dir,destino){
  const r=new T.Raycaster(ojo(q),dir.normalize(),.09,64)
  const hit=r.intersectObject(mundo,true)[0]
  assert.ok(hit,q.id+' · visual vacía')
  assert.equal(hit.object.parent.parent,objetos.get(destino),q.id+' · tapado '+destino.id)
  return hit
 }
 function frente(q){return impacto(q,new T.Vector3(sin(q.a),-tan(q.elevacion),-cos(q.a)),q)}
 const vaso=frente(piscina),arco=frente(anexo)
 assert.ok(en(piscina.solidos[0],vaso.point))
 if(detalle)assert.equal(vaso.object.name,'Piso de galería')
 assert.ok(arco.distance>12&&arco.distance<14)
 assert.equal(arco.object.name,'Arcos rebajados')
 // Proyección horizontal de la fotografía a nivel, 1.000 × 563.
 const cam=new T.PerspectiveCamera(41,1000/563,.1,64)
 cam.position.copy(ojo(piscina))
 cam.lookAt(cam.position.clone().add(new T.Vector3(sin(piscina.a),0,-cos(piscina.a))))
 cam.updateMatrixWorld(true)
 for(const [u,v,y,obj,min,max] of [
  [-16.46,-3.61,1.28,casas,.39,.45],
  [-16.65,-8,1.687,casas,.51,.58],
  [2.01,-2.17,1.05,anexo,.54,.62]
 ]){
  const p=punto(u,v,y),golpe=impacto(piscina,p.clone().sub(ojo(piscina)),obj)
  const x=.5+.5*golpe.point.clone().project(cam).x
  assert.ok(x>=min&&x<=max&&p.distanceTo(golpe.point)<.33,'Desalineación de la foto '+x)
 }
 console.log(detalle?'Cerca':'Media distancia','· agua',vaso.distance.toFixed(2),'· pabellón',arco.distance.toFixed(2))
}
