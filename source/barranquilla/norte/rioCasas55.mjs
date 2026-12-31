// node source/barranquilla/norte/rioCasas55.mjs
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../../../dist/three.module.min.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
import {rioMontpellier} from '../../../dist/barranquilla/rioMontpellier.js'
import {rioCasas55} from '../../../dist/barranquilla/rioCasas55.js'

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
const areas=[123.3,245.4,234.12,284.395,214.025,178.895,425.68,312.21,340.71,478.03,218.6225,128.56]
const niveles=[[6.24,2],[9.36,3],[6.24,2],[6,0],[3.12,1],[9.36,3],[6,0],[6.24,2],[6,0],[6,0],[6.24,2],[3.33,0]]
assert.equal(rioCasas55.length,12)
assert.equal(new Set(rioCasas55.map(q=>q.id)).size,12)
for(const detalle of [false,true]){
 const barrio=new T.Group(),rayos=[]
 let total=0
 for(const [i,q] of rioCasas55.entries()){
  const grupo=new T.Group(),alturas=niveles[i]
  assert.equal(q.alturaJuego,alturas[0])
  assert.equal(q.pisosJuego,alturas[1])
  for(const j of [-10,-9])for(const k of [-7,-6]){
   const d=tallerUrbano(j,k,detalle)
   q.dibujar(d)
   for(const o of d.terminar().children.slice()){
    if(o.isInstancedMesh){
     total+=o.count
     assert.ok(o.instanceMatrix.array.every(Number.isFinite))
    }
    grupo.add(o)
   }
  }
  const cuerpo=grupo.children.find(o=>o.name===q.id+' · planta')
  assert.ok(Math.abs(cubierta(cuerpo)-areas[i])<.001)
  if(i===10){
   const alto=grupo.children.find(o=>o.name==='91-124 · planta alta')
   assert.ok(Math.abs(cubierta(alto)-100.34)<.001)
   assert.ok(Math.abs(alto.position.y-cuerpo.position.y-3.12)<.001)
   // Borde real de la carrera 55, ancho total 6,4 m.
   const v=new T.Vector3,m=new T.Matrix4
   grupo.updateMatrixWorld(true)
   for(const o of grupo.children){
    const p=o.geometry.attributes.position
    for(let n=0;n<(o.count||1);n++){
     if(o.isInstancedMesh)o.getMatrixAt(n,m)
     else m.copy(o.matrixWorld)
     for(let j=0;j<p.count;j++){
      v.fromBufferAttribute(p,j).applyMatrix4(m)
      const distancia=((v.x+2385.3)*21.8-(v.z+1521.2)*39.1)/Math.hypot(39.1,21.8)
      assert.ok(distancia>3.29)
     }
    }
   }
  }
  barrio.add(grupo)
  const calle={origen:[q.x,q.z],ojo:[q.x,1.6,q.z],rumbo:q.a,inclinacion:q.elevacion}
  for(const c of [calle,...q.perspectivas])rayos.push([grupo,c])
 }
 assert.ok(total>990&&total<2250)
 assert.equal(rayos.length,26)
 const vecino=tallerUrbano(-10,-7,detalle)
 rioMontpellier[0].dibujar(vecino)
 barrio.add(vecino.terminar())
 barrio.updateMatrixWorld(true)
 for(const [grupo,c] of rayos){
  const [x,y,z]=c.ojo,origen=new T.Vector3(x,cota(...c.origen)+y,z)
  const eje=new T.Vector3(Math.sin(c.rumbo),-Math.tan(c.inclinacion),-Math.cos(c.rumbo)).normalize()
  const hit=new T.Raycaster(origen,eje,.01,69).intersectObject(barrio,true)[0]
  assert.ok(hit&&hit.object.parent===grupo)
  if(c.vista==='lindero')assert.ok(hit.distance>9&&hit.distance<13.4,hit.distance)
 }
}
console.log('Carreras 55 y 56 · doce plantas, tapia, 26 vistas y terraza escalonada')
