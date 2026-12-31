// Aleros hacia la carrera 47 vistos desde el ventanal de Bio Banús.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../../../dist/three.module.min.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
import {altosVilla} from '../../../dist/barranquilla/altosVilla.js'
import {villaResidencias} from '../../../dist/barranquilla/villaResidencias.js'
import {villaLote49C} from '../../../dist/barranquilla/villaLote49C.js'

function leer(nombre){
 const url=new URL('../../../dist/barranquilla/datos/'+nombre+'.bin',import.meta.url)
 const bytes=gunzipSync(readFileSync(url))
 return new Uint8Array(bytes).buffer
}
const abrir=n=>JSON.parse(new TextDecoder().decode(leer(n)))
instalarTerreno(abrir('terreno'))
// Inicio de la prueba
function lienzo(){
 const c={width:256,height:256},grad={addColorStop(){}}
 const g=new Proxy({canvas:c,createLinearGradient:()=>grad,createRadialGradient:()=>grad,
  createPattern:()=>grad,measureText:t=>({width:String(t).length*10}),
  createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)})},{get:(a,b)=>a[b]??(()=>{})})
 c.getContext=()=>g
 return c
}
globalThis.document={createElement:lienzo}

const q=altosVilla[0]
assert.equal(q.id,'villa-altos')
assert.equal(q.ocultar.length,18)
const fuente='https://cdn2.infocasas.com.uy/repo/img/6a70e95582db8_infocdn__hybjnobqqrc4kw3ipcxcyikjtfum9aimwn8c9loqjpg.jpg'
const torre=villaResidencias.find(p=>p.id==='villa-bio-banus')
const salientes=villaLote49C.find(p=>p.id==='villa-dos-salientes')
const toma=torre.perspectivas.find(p=>p.vista==='corredera')
const cam=new T.PerspectiveCamera(toma.campo,1000/563,.01,160)
cam.position.set(toma.ojo[0],cota(...toma.origen)+toma.ojo[1],toma.ojo[2])
cam.rotation.set(-toma.inclinacion,-toma.rumbo,0,'YXZ')
cam.updateMatrixWorld()
const datos=[
 [751899940,14,0xc66842,[[586,286],[590,287],[586,288]]],
 [751899941,15,0xbe603a,[[612,286],[615,288],[618,288],[622,286]]]
]
const listar=globalThis.process?.argv?.includes('--cobertura')
for(const detalle of [false,true]){
 const escena=new T.Group()
 let n=0
 for(const p of [q,torre,salientes]){
  const g=new T.Group()
  g.name=p.id
  for(let i=Math.floor((p.x-p.radio)/256);i<=Math.floor((p.x+p.radio)/256);i++)
   for(let j=Math.floor((p.z-p.radio)/256);j<=Math.floor((p.z+p.radio)/256);j++){
    const d=tallerUrbano(i,j,detalle)
    p.dibujar(d)
    const trozo=d.terminar()
    for(const m of trozo.children.slice()){
     assert.ok(m.geometry.attributes.position.array.every(Number.isFinite))
     if(m.isInstancedMesh){
      assert.ok(m.instanceMatrix.array.every(Number.isFinite))
      if(p===q)n+=m.count
     }
     g.add(m)
    }
   }
  escena.add(g)
 }
 escena.updateMatrixWorld()
 assert.ok(n>0&&n<(detalle?1850:500))
 const r=new T.Raycaster(),tono=new T.Color(),mat=new T.Matrix4()
 function muestra(u,v){
  r.setFromCamera(new T.Vector2(2*u/1000-1,1-2*v/563),cam)
  return r.intersectObject(escena,true).find(h=>h.object.name!=='Cristal claro')
 }
 // El pasamanos pasa justo encima de las tejas. Los dos salientes
 // del edificio de enfrente enmarcan la parte baja de la vista.
 assert.equal(muestra(588,284)?.object.parent.name,torre.id)
 for(const par of [[624,330],[674,336]])assert.equal(muestra(...par)?.object.parent.name,salientes.id)
 for(const [osm,i,color,pixeles] of datos){
  const [x,z]=q.ocultar[i]
  for(const [u,v] of pixeles){
   const msg=JSON.stringify([osm,u,v])
   const h=muestra(u,v)
   assert.equal(h?.object.parent.name,q.id,msg)
   assert.equal(h.object.name,'Cubiertas de dos aguas',msg)
   h.object.getColorAt(h.instanceId,tono)
   assert.equal(tono.getHex(),color,msg)
   h.object.getMatrixAt(h.instanceId,mat)
   const p=new T.Vector3().setFromMatrixPosition(mat)
   const a=-2.07389,dx=p.x-x,dz=p.z-z
   const fondo=dx*Math.sin(a)+dz*Math.cos(a)
   assert.ok(Math.abs(dx*Math.cos(a)-dz*Math.sin(a))<.25,msg)
   assert.ok(fondo< -3.55&&fondo> -4.45,msg)
  }
 }
 const a=q.perspectivas.find(p=>p.vista==='aleros-47')
 const [x,y,z]=a.ojo
 const o=new T.Vector3(x,cota(...a.origen)+y,z)
 const dir=new T.Vector3(Math.sin(a.rumbo),-Math.tan(a.inclinacion),-Math.cos(a.rumbo))
 const h=new T.Raycaster(o,dir.normalize(),.01,160).intersectObject(escena,true)[0]
 assert.equal(h?.object.parent.name,q.id)
 assert.ok(h.distance>4)
 if(!listar)console.log(q.id,detalle?'cercana':'media',n,'instancias')
}
if(listar)console.log(JSON.stringify({id:q.id,fuente,desde:torre.id,vista:toma.vista,
 detalles:datos.map(([osm,,,pixeles])=>({osm,parte:'alero probable',pixeles}))}))
