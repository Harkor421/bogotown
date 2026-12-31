// node source/barranquilla/norte/prueba_biffi_cubierto.mjs
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../../../dist/three.module.min.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
import {rioBiffiCancha} from '../../../dist/barranquilla/rioBiffiCancha.js'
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

const q=rioBiffiCancha[0]
const [X,Z]=q.ocultar[0],a=-.3927
assert.equal(q.id,'riomar-biffi-cubierto')
assert.equal(q.pisosJuego,1)
assert.equal(q.alturaJuego,8)
assert.equal(q.edificio.h,q.alturaJuego)
assert.equal(q.perspectivas.length,2)
function punto(x,y,z){
 return new T.Vector3(X+x*Math.cos(a)+z*Math.sin(a),y+cota(X,Z),Z-x*Math.sin(a)+z*Math.cos(a))
}
function toma(v,w,h){
 const [x,y,z]=v.ojo
 const o=new T.Vector3(x,y+cota(...v.origen),z)
 const d=new T.Vector3(Math.sin(v.rumbo),-Math.tan(v.inclinacion),-Math.cos(v.rumbo)).normalize()
 const cam=new T.PerspectiveCamera(v.campo,w/h,.02,260)
 cam.position.copy(o)
 cam.lookAt(o.clone().add(d))
 cam.updateMatrixWorld(true)
 const rayo=(u,v)=>new T.Raycaster(o,new T.Vector3(u*2/w-1,1-v*2/h,.5).unproject(cam).sub(o).normalize(),.05,255)
 return {cam,o,rayo}
}

// Eje del retorno interior del aparcamiento y sus dos tangentes. Calzada de 4,30 m.
const carriles=[
 [-1885.6,-1128.6,-1809.8,-1093.8],
 [-1809.8,-1093.8,-1797.6,-1089.3],
 [-1789.6,-1135.3,-1793,-1131.9],
 [-1793,-1131.9,-1809.8,-1093.8]
].map(([x,z,u,v])=>new T.Line3(new T.Vector3(x,0,z),new T.Vector3(u,0,v)))
for(const detalle of [false,true]){
 const grupo=new T.Group(),p=new T.Vector3(),b=new T.Vector3(),mat=new T.Matrix4()
 let margen=Infinity
 for(let j=-8;j<=-7;j++)for(let k=-5;k<=-4;k++){
  const d=tallerUrbano(j,k,detalle)
  q.dibujar(d)
  for(const m of d.terminar().children.slice()){
   for(const att of Object.values(m.geometry.attributes))assert.ok(att.array.every(Number.isFinite))
   if(m.isInstancedMesh){
    assert.ok(m.instanceMatrix.array.every(Number.isFinite))
    const attr=m.geometry.attributes.position
    for(let i=0;i<m.count;i++){
     m.getMatrixAt(i,mat)
     for(let l=0;l<attr.count;l++){
      p.fromBufferAttribute(attr,l).applyMatrix4(mat).setY(0)
      for(const e of carriles)margen=Math.min(margen,e.closestPointToPoint(p,true,b).distanceTo(p)-2.15)
     }
    }
   }
   grupo.add(m)
  }
 }
 grupo.updateMatrixWorld(true)
 assert.ok(margen>.19&&margen<.26)
 const n=grupo.children.reduce((s,m)=>s+(m.count||0),0)
 assert.ok(n>(detalle?240:100)&&n<(detalle?304:153))
 const principal={ojo:[q.x,1.65,q.z],origen:[q.x,q.z],campo:60,rumbo:q.a,inclinacion:q.elevacion}
 for(const [i,v] of [principal,...q.perspectivas].entries()){
  assert.ok(v.campo>=30&&v.campo<=95)
  assert.ok(Math.hypot(v.ojo[0]-q.x,v.ojo[2]-q.z)<q.radio)
  const visto=toma(v,640,480).rayo(320,240).intersectObject(grupo,true)[0]
  assert.ok(visto&&Math.abs(visto.distance-[16,24,65][i])<5)
 }
 const cubierta=(x,z)=>{
  const hit=new T.Raycaster(punto(x,15,z),new T.Vector3(0,-1,0)).intersectObject(grupo,true)[0]
  assert.ok(hit)
  return hit.point.y-cota(X,Z)
 }
 for(const x of [-27,0,27]){
  assert.ok(Math.abs(cubierta(x,0)-10.3)<.05)
  for(const z of [-14,14])assert.ok(Math.abs(cubierta(x,z)-8.27)<.06)
 }
 assert.ok(Math.abs(cubierta(0,18)-4.16)<.04)
 console.log(q.id,n,'instancias',margen.toFixed(3),'m de margen en el retorno')
}
