// Prueba sin WebGL del atlas y de la inserción del shader en Three.js.
import assert from 'node:assert/strict'
import * as T from '../../../dist/three.module.min.js'
import {crearFachadas} from '../../../dist/barranquilla/fachadas.js'
const mascaras=[]
globalThis.document={createElement(){
 const canvas={width:0,height:0,getContext(tipo,opciones){
  canvas.alfa=opciones?.alpha
  const pila=[]
  const ctx=new Proxy({
   canvas,globalCompositeOperation:'source-over',
   save(){pila.push(this.globalCompositeOperation)},
   restore(){this.globalCompositeOperation=pila.pop()},
   fillRect(x,y,w,h){
    if(this.globalCompositeOperation==='destination-out'){
     assert.ok(w>0&&h>0&&[x,y,w,h].every(Number.isFinite))
     mascaras.push(canvas)
    }
   },
   measureText(t){return {width:String(t).length*7}}
  },{get:(o,k)=>o[k]??(()=>ctx)})
  return ctx
 }}
 return canvas
}}
const f=crearFachadas(T)
const casa={x:40,z:40,w:8,d:12,h:6.24,pisos:2,semilla:17,tipo:'casa'}
const tienda={x:65,z:40,w:9,d:13,h:4,pisos:1,semilla:11,tipo:'comercio',ficha:{giro:'bakery'}}
const m=f.crear([casa,tienda],true).children.find(o=>o.material?.name==='Barranquilla · fachadas')
assert.ok(m&&m.geometry.attributes.position.array.every(Number.isFinite))
const ids=m.geometry.attributes.panoBAQ
assert.ok(Array.from({length:ids.count},(_,j)=>ids.getX(j)).includes(33))
const mat=m.material
assert.ok(!mat.transparent&&mat.opacity===1)
const color=mat.map.image,luz=mat.emissiveMap.image
assert.deepEqual([color.width,color.height,color.alfa],[2048,2048,true])
assert.deepEqual([luz.width,luz.height,luz.alfa],[1024,1024,false])
assert.ok(mascaras.length>50&&mascaras.every(c=>c===color))
const {vertexShader,fragmentShader}=T.ShaderLib.lambert
const s={vertexShader,fragmentShader,uniforms:{}}
mat.onBeforeCompile(s)
assert.match(s.fragmentShader,/float brilloBAQ/)
assert.match(s.fragmentShader,/vec3 sala=habitacionQV/)
assert.match(s.fragmentShader,/float fin=min\(largo,min\(t.x,t.y\)\)/)
assert.match(s.fragmentShader,/inverseTransformDirection/)
assert.equal(s.fragmentShader.match(/textureGrad\(/g).length,2)
assert.match(s.vertexShader,/patioBAQ = obstruccionQV/)
assert.match(s.fragmentShader,/patioBAQ\*cieloBAQ.x/)
assert.equal(s.vertexShader.match(/uniform sampler2D qvTechos;/g)?.length,1)
assert.ok(!s.fragmentShader.includes('vecinoQV('))
const cielo=s.uniforms.cieloBAQ.value
f.hora(12);assert.deepEqual(cielo.toArray(),[1,0])
f.hora(17.6);assert.ok(cielo.y>.95)
f.hora(0);assert.deepEqual(cielo.toArray(),[0,0])
assert.equal(mat.map.image,color)
assert.equal(mat.emissiveMap.image,luz)
assert.equal(mat.emissiveIntensity,1.34)
console.log('Paños de vidrio',mascaras.length,'· vértices',ids.count,'· dos lecturas del atlas')
m.geometry.dispose()
f.liberar()
