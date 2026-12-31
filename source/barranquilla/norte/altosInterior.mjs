// node source/barranquilla/norte/altosInterior.mjs
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../../../dist/three.module.min.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
import {altosVilla} from '../../../dist/barranquilla/altosVilla.js'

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

const [q]=altosVilla
assert.equal(q.ocultar.length,18)
assert.ok(q.ocultar.some(([x,z])=>x===-4015&&z===-1130.9))
assert.equal(q.residenciaPropia,1001167144)
// Intervalos de la primera intersección con la escena, en metros.
// El garaje y los ventanales deben quedar visibles desde la vía de servicio.
const rayos={
 'foto-4':[2.3,4.1],'casa-4':[5.7,6.5],mirador:[5,5.7],escalera:[1.1,1.6],sala:[4.86,4.95],
 patio:[3.9,4.4],gradas:[1.9,2.6],comedor:[6.5,7.2],garajes:[5.3,5.8]
}
for(const detalle of [true,false]){
 const d=tallerUrbano(-16,-5,detalle)
 q.dibujar(d)
 const g=d.terminar()
 g.updateMatrixWorld(true)
 let cantidad=0
 g.traverse(m=>{
  if(!m.isInstancedMesh)return
  cantidad+=m.count
  assert.ok(m.instanceMatrix.array.every(Number.isFinite))
  assert.ok(m.instanceColor.array.every(Number.isFinite))
 })
 assert.ok(cantidad>0&&cantidad<(detalle?1850:500))
 if(!detalle)continue
 for(const [id,[min,max]] of Object.entries(rayos)){
  const t=q.perspectivas.find(v=>v.vista===id)
  assert.ok(t,id)
  const [x,y,z]=t.ojo,o=new T.Vector3(x,cota(...t.origen)+y,z)
  assert.ok(o.y-cota(x,z)>1.3,id)
  const rumbo=new T.Vector3(Math.sin(t.rumbo),-Math.tan(t.inclinacion),-Math.cos(t.rumbo)).normalize()
  const hit=new T.Raycaster(o,rumbo,.01,15).intersectObject(g,true)[0]
  assert.ok(hit&&hit.distance>min&&hit.distance<max,id)
  if(id==='foto-4'){
   const a=-2.08619,[X,Z]=t.origen
   const cam=new T.PerspectiveCamera(t.campo,840/630,.02,48)
   cam.position.copy(o);cam.lookAt(o.clone().add(rumbo));cam.updateMatrixWorld()
   // Orden x, z, y y punto en píxeles de la toma 2 de Financar.
   const controles=[
    [-2.901,1.499,2.285,462,371],
    [-0.3027,1.499,2.285,697,365],
    [-2.901,1.499,0.128,462,572],
    [-2.3646,1.579,2.022,505,395],
    [-1.5627,1.579,2.022,567,395],
    [-0.7608,1.579,2.022,639,395],
    [-2.3646,1.559,1.505,506,439],
    [-1.5627,1.559,1.505,572,441],
    [-0.7608,1.559,1.505,647,445],
    [-2.3646,1.559,0.356,519,552],
    [-1.5627,1.559,0.356,589,566],
    [-0.7608,1.559,0.356,675,578],
    [-3.115,2.75,2.48,417,338],
    [-0.081,2.75,2.48,830,304],
    [-2.6028,2.765,3.615,455,232],
    [-0.4452,2.765,3.615,686,187],
    [-2.6028,2.765,4.801,455,153],
    [-0.4452,2.765,4.801,665,80],
    [-3.772,2.879,1.302,332,447],
    [-3.772,2.88,3.43,348,254],
    [-3.273,3.042,3,385,281],
    [-6.297,2.86,1.96,171,390],
    [-4.6296,2.86,1.96,262,390],
    [-6.297,2.86,3.51,192,285],
    [-4.6296,2.86,3.51,282,265],
    [-6.676,3.236,0.569,75,508],
    [-3.068,3.236,0.569,398,588],
    [-5.531,2.767,6.71,289,101],
    [-9.346,2.904,2.51,30,356],
    [-7.088,2.904,2.51,144,355],
    [-9.346,2.904,3.974,74,270],
    [-7.088,2.904,3.974,159,272]
   ]
   let err=0,visibles=0
   for(const [u,v,y,i,j] of controles){
    const p=new T.Vector3(X+u*Math.cos(a)+v*Math.sin(a),cota(X,Z)+y,Z-u*Math.sin(a)+v*Math.cos(a))
    const imagen=p.clone().project(cam)
    err+=(420+420*imagen.x-i)**2+(315-315*imagen.y-j)**2
    const dir=p.clone().sub(o),l=dir.length()
    const hit=new T.Raycaster(o,dir.normalize(),.012,l+.29).intersectObject(g,true)[0]
    if(hit&&Math.abs(hit.distance-l)<.19)visibles++
   }
   const error=Math.sqrt(err/controles.length)
   console.log('Cámara casa 4',error.toFixed(2),'px',visibles,'controles')
   assert.ok(error<13&&visibles>=30)
  }
  if(id==='sala'||id==='patio')assert.equal(hit.object.name,'Cristal claro')
  // Dejar libre el entorno inmediato, incluso en el descansillo.
  for(let j=0;j<3;j++)for(const lado of [-1,1]){
   const eje=new T.Vector3().setComponent(j,lado)
   assert.equal(new T.Raycaster(o,eje,.001,.1).intersectObject(g,true).length,0,id)
  }
 }
}
console.log('Altos de Villa Santos · 9 perspectivas de la hilera interior')
