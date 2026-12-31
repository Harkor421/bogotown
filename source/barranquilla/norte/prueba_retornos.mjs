// node source/barranquilla/norte/prueba_retornos.mjs
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../../../dist/three.module.min.js'
import {instalarTerreno} from '../../../dist/barranquilla/terreno.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
import {manzana64} from '../../../dist/barranquilla/manzana64.js'
import {buenaFotos} from '../../../dist/barranquilla/buenaFotos.js'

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

// El giro de la manzana y el sentido del anillo no cambian la profundidad.
function muestra(puntos,angulo,cerca=true){
 const d=tallerUrbano(-11,-9,cerca)
 d.orientar(-2706,-2266,angulo)
 d.superficie(0,0,0,'prueba',T=>{
  const s=new T.Shape()
  puntos.forEach(([x,z],i)=>i?s.lineTo(x,-z):s.moveTo(x,-z))
  s.closePath()
  const g=new T.ExtrudeGeometry(s,{depth:15,bevelEnabled:false})
  return {geometria:g.rotateX(-Math.PI/2)}
 },0xd5d1be)
 return d.terminar().getObjectByName('prueba')
}
function lectura(o,ladrillo){
 const {retornoQV:r,normal:n}=o.geometry.attributes
 assert.ok(r&&r.count===n.count&&r.itemSize===3)
 let abiertos=0,maximo=0
 for(let i=0;i<r.count;i+=3){
  const a=r.getX(i),b=r.getY(i)
  assert.ok(a>=0&&a<=5.000001&&b>=0&&b<=5.000001)
  if(Math.abs(n.getY(i))>.99)assert.equal(a+b+r.getZ(i),0)
  else assert.equal(r.getZ(i),Number(ladrillo))
  for(const j of [1,2])assert.deepEqual([r.getX(i+j),r.getY(i+j),r.getZ(i+j)],[a,b,r.getZ(i)])
  if(a+b>0)abiertos++
  maximo=Math.max(maximo,a,b)
 }
 return [abiertos,maximo]
}
const caja=[[0,0],[7,0],[7,6],[0,6]]
const ele=[[0,0],[7,0],[7,3],[4,3],[4,6],[0,6]]
for(const a of [0,-.85,1.56]){
 assert.deepEqual(lectura(muestra(caja,a),false),[0,0])
 assert.deepEqual(lectura(muestra(ele,a),false),[4,3])
 assert.deepEqual(lectura(muestra(ele.slice().reverse(),a),false),[4,3])
}
assert.ok(!muestra(ele,1,false).geometry.attributes.retornoQV)
const material=muestra(ele,0).material
const {vertexShader,fragmentShader}=T.ShaderLib.lambert
const shader={uniforms:{},vertexShader,fragmentShader}
material.onBeforeCompile(shader)
assert.equal(material.defines.CONTORNO_QV,1)
assert.ok(shader.vertexShader.includes('attribute vec3 retornoQV;'))
assert.ok(shader.vertexShader.includes('frenteClase=retornoQV.z'))
assert.ok(shader.fragmentShader.includes('vec2 vistaR='))
assert.equal(shader.fragmentShader.split('vec2 vistaR=').length,2)
const grupos=[...manzana64,buenaFotos.find(q=>q.id==='buena-allegro')]
let cuerpos=0
for(const q of grupos){
 const celdas=new Set(q.ocultar.map(([x,z])=>Math.floor(x/256)*1000+Math.floor(z/256)))
 for(const clave of celdas){
  const i=Math.ceil(clave/1000),j=clave-i*1000
  const d=tallerUrbano(i,j,true)
  q.dibujar(d)
  for(const o of d.terminar().children)if(/^(Patios|Allegro) · /.test(o.name)){
   const [n,h]=lectura(o,true)
   assert.ok(n>=4&&h>=1.44,o.name)
   assert.equal(o.material,material)
   cuerpos++
  }
 }
}
assert.equal(cuerpos,10)
console.log('Esquinas interiores verificadas en diez torres. Programa compartido',material.customProgramCacheKey())
