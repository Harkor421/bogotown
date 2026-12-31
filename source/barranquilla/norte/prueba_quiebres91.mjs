// node source/barranquilla/norte/prueba_quiebres91.mjs
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../../../dist/three.module.min.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
import {rioQuiebres91} from '../../../dist/barranquilla/rioQuiebres91.js'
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


const grupo91=rioQuiebres91
assert.equal(grupo91.length,3)
const catastro=[
 [40930,-1843.6,-1830.2,97.970],
 [40931,-1853.6,-1837.7,97.505],
 [41028,-1829.9,-1821,104.500]
]
const ejes=[
 [-1825,-1796.1,-1876.6,-1832],[-1825,-1796.1,-1789.5,-1865.6]
].map(([x,z,u,v])=>new T.Line3(new T.Vector3(x,0,z),new T.Vector3(u,0,v)))
for(const detalle of [false,true]){
 const grupos=[]
 for(const [j,q] of grupo91.entries()){
  const [id,X,Z,area]=catastro[j]
  assert.equal(q.id,'riomar-quiebre-'+id)
  assert.equal(q.ocultar[0][0],X)
  assert.equal(q.ocultar[0][1],Z)
  assert.equal(q.pisosJuego,4)
  assert.equal(q.alturaJuego,12.48)
  assert.ok(!q.residencia&&!q.tramosPrivados)
  const grupo=new T.Group()
  grupos.push(grupo)
  for(let h=-8;h<=-7;h++)for(let k=-8;k<=-7;k++){
   const d=tallerUrbano(h,k,detalle)
   q.dibujar(d)
   for(const o of d.terminar().children.slice()){
    for(const att of Object.values(o.geometry.attributes))assert.ok(att.array.every(Number.isFinite))
    if(o.isInstancedMesh)assert.ok(o.instanceMatrix.array.every(Number.isFinite))
    grupo.add(o)
   }
  }
  grupo.updateMatrixWorld(true)
  const n=grupo.children.reduce((s,o)=>s+(o.count||0),0)
  assert.ok(n>105&&n<(detalle?365:201))
  // Área real de la cubierta sobre los triángulos horizontales, incluidos todos los quiebres.
  const planta=grupo.children.find(m=>m.name===q.id+' · planta')
  assert.ok(planta)
  const pos=planta.geometry.attributes.position
  const ver=i=>new T.Vector3().fromBufferAttribute(pos,i).applyMatrix4(planta.matrixWorld)
  let suma=0
  for(let i=0;i<pos.count;i+=3){
   const tri=new T.Triangle(ver(i),ver(i+1),ver(i+2))
   if([tri.a,tri.b,tri.c].every(v=>Math.abs(v.y-cota(X,Z)-12.48)<.001))suma+=tri.getArea()
  }
  assert.ok(Math.abs(suma-area)<.01,q.id+' pierde superficie de cubierta '+suma)
  const azotea=new T.Raycaster(new T.Vector3(X,cota(X,Z)+30,Z),new T.Vector3(0,-1,0)).intersectObject(planta)[0]
  assert.ok(azotea&&Math.abs(azotea.distance-(30-12.48))<.002)
  const p=new T.Vector3(),m=new T.Matrix4(),c=new T.Vector3()
  for(const o of grupo.children)if(o.isInstancedMesh){
   const vertices=o.geometry.attributes.position
   for(let k=0;k<o.count;k++){
    o.getMatrixAt(k,m)
    for(let i=0;i<vertices.count;i++){
     p.fromBufferAttribute(vertices,i).applyMatrix4(m)
     p.y=0
     for(const eje of ejes)assert.ok(eje.closestPointToPoint(p,true,c).distanceTo(p)>8.8)
    }
   }
  }
  console.log(q.id,detalle?'cerca':'media',n,'instancias',suma.toFixed(3),'m²')
 }
 // Los tres modelos activos a la vez, incluida la intersección de sus visuales.
 for(const [i,q] of grupo91.entries()){
  const principal={ojo:[q.x,1.65,q.z],origen:[q.x,q.z],campo:63,rumbo:q.a,inclinacion:q.elevacion}
  for(const v of [principal,...q.perspectivas]){
   assert.ok(v.campo>=30&&v.campo<=95)
   assert.ok(Math.hypot(v.ojo[0]-q.x,v.ojo[2]-q.z)<q.radio)
   const {rayo}=toma(v,640,480)
   const h=rayo(320,240).intersectObjects(grupos,true)[0]
   assert.ok(h&&h.distance>11&&h.distance<30)
   assert.ok(h.object.parent===grupos[i],q.id+' oculto por otro cuerpo')
  }
 }
}
