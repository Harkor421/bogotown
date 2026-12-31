// node source/barranquilla/norte/prueba_reversos57.mjs
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../../../dist/three.module.min.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'

import {buenaFotos} from '../../../dist/barranquilla/buenaFotos.js'
import {palmAvenue} from '../../../dist/barranquilla/palmAvenue.js'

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

// Suma las caras superiores de cada extrusión, no su caja envolvente.
function cubierta(o){
 const a=o.geometry.attributes.position
 let area=0
 for(let j=0;j<a.count;j+=3){
  const [p,q,r]=[0,1,2].map(k=>new T.Vector3().fromBufferAttribute(a,j+k))
  const n=q.sub(p).cross(r.sub(p))
  if(n.y>0)area+=n.y*.5
 }
 return area
}
const conjuntos=[buenaFotos.find(q=>q.id==='buena-allegro'),palmAvenue[0]]
const conjuntosConVista=[['parque'],['bandas','torres']]
const controles=[
 [-3013.1,130.81,-1991.4,428,313],
 [-2977.9,130.81,-1992.7,357,302],
 [-3012.4,130.81,-1972.6,443,309],
 [-2956.7,132.46,-1991.2,327,296],
 [-2923.9,132.46,-1979.3,286,282],
 [-2925.6,147.97,-1868.5,418,247],
 [-2963.8,147.97,-1870.9,470,254],
 [-2871.4,147.09,-1859.1,360,238],
 [-2902.2,147.09,-1867.9,395,242],
 [-3013.1,72.34,-1991.4,427,458],
 [-2977.9,72.34,-1992.7,357,440]
]
// Ojo ajustado sobre la panorámica de la calle 99C a 1024 × 615.
const foto=new T.PerspectiveCamera(34.14,1024/615,.01,840)
foto.position.set(-3233.282,184.969,-2313.545)
foto.rotation.order='YXZ'
foto.rotation.x=-.131861
foto.rotation.y=-2.623752
foto.updateMatrixWorld()
let error=0
for(const [x,y,z,u,v] of controles){
 const p=new T.Vector3(x,y,z).project(foto)
 const e=Math.hypot(512*(1+p.x)-u,307.5*(1-p.y)-v)
 assert.ok(e<16&&p.z<1)
 error+=e*e
}
assert.ok(Math.sqrt(error/controles.length)<10.6)
for(const detalle of [false,true]){
 const vista=new T.Group(),rayos=[]
 for(const [i,q] of conjuntos.entries()){
  const grupo=new T.Group()
  let total=0
  for(let a=Math.floor((q.x-q.radio)/256);a<=Math.floor((q.x+q.radio)/256);a++){
   for(let b=Math.floor((q.z-q.radio)/256);b<=Math.floor((q.z+q.radio)/256);b++){
    const d=tallerUrbano(a,b,detalle)
    q.dibujar(d)
    for(const o of d.terminar().children.slice()){
     if(o.isInstancedMesh){
      total+=o.count
      assert.ok(o.instanceMatrix.array.every(Number.isFinite))
      assert.ok(o.instanceColor.array.every(Number.isFinite))
     }
     assert.ok(o.geometry.attributes.position.array.every(Number.isFinite))
     grupo.add(o)
    }
   }
  }
  const limite=detalle?[1750,3950]:[870,2090]
  assert.ok(total<limite[i],q.id)
  vista.add(grupo)
  const calle={origen:[q.x,q.z],ojo:[q.x,1.6,q.z],rumbo:q.a,inclinacion:q.elevacion}
  for(const c of [calle,...q.perspectivas])rayos.push([grupo,c,q,i])
 }
 assert.equal(rayos.length,9)
 vista.updateMatrixWorld(true)
 for(const [k,area] of [[682888722,713.125],[682888721,725.5]]){
  const o=vista.getObjectByName('Allegro · '+k)
  assert.ok(Math.abs(cubierta(o)-area)<.001)
  o.geometry.computeBoundingBox()
  assert.ok(Math.abs(o.geometry.boundingBox.max.y-58.47)<.001)
 }
 for(const [grupo,c,q,i] of rayos){
  const [x,y,z]=c.ojo,origen=new T.Vector3(x,cota(...c.origen)+y,z)
  const eje=new T.Vector3(Math.sin(c.rumbo),-Math.tan(c.inclinacion),-Math.cos(c.rumbo)).normalize()
  const hit=new T.Raycaster(origen,eje,.01,220).intersectObject(vista,true)[0]
  assert.ok(hit&&hit.object.parent===grupo,JSON.stringify(c))
  if(!conjuntosConVista[i].includes(c.vista))continue
  for(const aspecto of [16/9,390/844]){
   const campo=Math.max(c.campo+12*Math.max(0,1-aspecto),
    Math.min(105,360/Math.PI*Math.atan(c.encuadre/aspecto)))
   const cam=new T.PerspectiveCamera(campo,aspecto,.01,220)
   cam.position.copy(origen)
   cam.rotation.order='YXZ'
   cam.rotation.y=-c.rumbo
   cam.rotation.x=-c.inclinacion
   cam.updateMatrixWorld()
   for(const [u,v] of q.ocultar){
    const blanco=new T.Vector3(u,cota(u,v)+32,v)
    const p=blanco.clone().project(cam)
    assert.ok(Math.abs(p.x)<.9&&Math.abs(p.y)<.9&&p.z<1)
    const t=new T.Raycaster(origen,blanco.sub(origen).normalize(),.01,220)
    const b=t.intersectObject(vista,true)[0]
    assert.ok(b?.object.parent===grupo&&Math.hypot(b.point.x-u,b.point.z-v)<19)
   }
  }
 }
}
console.log('Carrera 57 · nueve vistas y ambas torres por conjunto en móvil y escritorio')
