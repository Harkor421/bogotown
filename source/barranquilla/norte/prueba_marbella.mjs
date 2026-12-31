// node source/barranquilla/norte/prueba_marbella.mjs
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../../../dist/three.module.min.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
import {rioVecinas58} from '../../../dist/barranquilla/rioVecinas58.js'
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

const q=rioVecinas58[0]
const [X,Z]=q.ocultar[0],a=.7588
assert.equal(q.id,'riomar-marbella-91')
assert.equal(q.pisosJuego,4)
assert.equal(q.alturaJuego,13.33)
assert.equal(q.edificio.h,q.alturaJuego)
assert.ok(q.dir.includes('64-41'))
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

// DVP, canalización de la calle 91, foto de 900 × 600.
// Piso desde cero, esquina (horario desde la superior izquierda), columna y fila.
const marcas=[
 [0,0,211,157],[0,1,260,146],[0,2,266,198],[0,3,220,211],
 [1,0,201,95],[1,1,252,84],[1,2,257,138],[1,3,209,150],
 [2,0,189,21],[2,1,245,12],[2,2,250,73],[2,3,198,83],[3,3,190,9]
]
const [obra,placa]=q.perspectivas
for(const v of [obra,placa]){
 assert.ok(v.campo>=30&&v.campo<=95)
 assert.ok(Math.hypot(v.ojo[0]-q.x,v.ojo[2]-q.z)<q.radio)
}
const {cam,o}=toma(obra,900,600)
function error(objetivo,u,v){
 const p=objetivo.clone().project(cam)
 return Math.hypot((p.x+1)*450-u,(1-p.y)*300-v)
}
let s=0
for(const [j,k,u,v] of marcas){
 const p=punto(16.62+(k===0||k===3?-1:1)*1.3015,.97+3.12*j+(k<2?2.633:0),10.25)
 const e=error(p,u,v)
 assert.ok(e<3.3)
 s+=e*e
}
const rms=Math.sqrt(s/marcas.length)
assert.ok(rms<1.8)
const placaCentro=punto(6.043,3.181,13.568)
// Controles transversales entre dintel, respiraderos y garaje.
const controles=[
 [placaCentro,28,246],[punto(28.932,4.57,10.09),425,90],
 [punto(28.932,7.69,10.09),426,36],[punto(26.013,.507,10.13),389,173],
 [punto(20.03,3.29,10.25),301,145]
]
for(const [p,u,v] of controles)assert.ok(error(p,u,v)<6.5)
for(const detalle of [false,true]){
 const grupo=new T.Group()
 for(let j=-9;j<=-8;j++)for(let k=-8;k<=-7;k++){
  const d=tallerUrbano(j,k,detalle)
  q.dibujar(d)
  for(const m of d.terminar().children.slice()){
   for(const att of Object.values(m.geometry.attributes))assert.ok(att.array.every(Number.isFinite))
   if(m.isInstancedMesh)assert.ok(m.instanceMatrix.array.every(Number.isFinite))
   grupo.add(m)
  }
 }
 grupo.updateMatrixWorld(true)
 const n=grupo.children.reduce((s,m)=>s+(m.count||0),0)
 assert.ok(n>245&&n<(detalle?620:330))
 const principal={ojo:[q.x,1.65,q.z],origen:[q.x,q.z],campo:60,rumbo:q.a,inclinacion:q.elevacion}
 const visto=toma(principal,640,480).rayo(320,240).intersectObject(grupo,true)[0]
 assert.ok(visto&&visto.distance>10&&visto.distance<15)
 const placaVista=toma(placa,640,480).rayo(320,240).intersectObject(grupo,true)[0]
 assert.ok(placaVista&&placaVista.point.distanceTo(placaCentro)<.08)
 if(detalle)assert.equal(placaVista.object.name,'Paños de fachada')
 // El centro de la foto histórica mira a la obra vial. Se comprueba la fachada en su sitio en el encuadre.
 const visibles=[...controles.map(c=>c[0]),...[0,1,2,3].map(j=>punto(16.62,.971+3.12*j,10.25))]
 for(const p of visibles){
  const proy=p.clone().project(cam)
  assert.ok(Math.abs(proy.x)<1&&Math.abs(proy.y)<1)
  const hit=new T.Raycaster(o,p.clone().sub(o).normalize(),.05,85).intersectObject(grupo,true)[0]
  assert.ok(hit&&hit.point.distanceTo(p)<.55,'Oclusión de la fachada en '+proy.x+', '+proy.y)
 }
 console.log(q.id,n,'instancias',marcas.length,'marcas',rms.toFixed(2),'px RMS')
}
