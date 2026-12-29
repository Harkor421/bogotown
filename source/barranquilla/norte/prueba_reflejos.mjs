import assert from 'node:assert/strict'
import {readdirSync,readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../../../dist/three.module.min.js'
import {cargar,lotes} from '../../../dist/barranquilla/geografia.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'

import {ocupa} from '../../../dist/barranquilla/huellas.js'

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
globalThis.BAQ_DATOS=Object.fromEntries(readdirSync(dir).filter(f=>f.endsWith('.bin')).map(f=>
 [f.slice(0,-4),readFileSync(new URL(f,dir)).toString('base64')]))
const red=await cargar(()=>{})
delete globalThis.BAQ_DATOS
import {campoReflejos,luzReflejos,uniformesReflejos} from '../../../dist/barranquilla/reflejoLocal.js'
import {acabadoLocal} from '../../../dist/barranquilla/vidrios.js'
const u={}
uniformesReflejos(u)
const actualizar=campoReflejos(red),activos=new Map()
function get(x,z){
 const t=u.qvTechos.value.image,base=u.qvZona.value
 const i=Math.floor((x-base.x)*base.z*t.width),j=Math.floor((z-base.y)*base.z*t.height)
 const k=(j*t.width+i)*4
 return [t.data[k+3],(t.data[k]*256+t.data[k+1])/128-32]
}
let muestras=0,torres=0
for(const id of ['villa-bio-banus','buena-vizcaya','buena-palm-avenue','riomar-laureles','riomar-sol-64b']){
 const p=red.norte.get(id)
 activos.clear()
 for(let i=Math.floor(p.x/256)-1;i<=Math.floor(p.x/256)+1;i++)
 for(let j=Math.floor(p.z/256)-1;j<=Math.floor(p.z/256)+1;j++){
  const k=i*1000+j
  activos.set(k,{userData:{lista:lotes(red.manzanas.get(k))}})
 }
 actualizar(p,activos,1)
 const t=u.qvTechos.value,version=t.version
 actualizar(p,activos,2)
 assert.equal(u.qvTechos.value,t)
 assert.equal(t.version,version)
 assert.equal(u.qvZona.value.w,2)
 let cerca=0
 for(const [k,obj] of activos)for(const b of obj.userData.lista){
  if(!b.huella||Math.hypot(p.x-b.x,p.z-b.z)>108||!ocupa(b.huella,b.x,b.z,0))continue
  if(![-1,1].every(s=>[-1,1].every(r=>ocupa(b.huella,b.x+s*.4,b.z+r*.4,0))))continue
  const v=red.manzanas.get(k)?.volumenesNorte?.get(b.osm)
  const [clave,h]=get(b.x,b.z)
  assert.ok(clave&&h>=cota(b.x,b.z)+(b.y||0)+(v?.[0]||b.h)-.005,b.osm+' '+h)
  if(v)torres++
  muestras++;cerca++
 }
 assert.ok(cerca>1,id)
 console.log(id,cerca)
 actualizar(p,new Map(),1)
 assert.ok(!u.qvTechos.value.image.data.some(Boolean))
}
assert.ok(torres>2)
actualizar({y:0},activos,0)
assert.equal(u.qvZona.value.w,0)
assert.equal(u.qvTechos.value,null)
luzReflejos(new T.Vector3(0,1,0),17.7)
assert.equal(u.qvTarde.value,1)
luzReflejos(new T.Vector3(1,0,0),10)
assert.equal(u.qvTarde.value,0)
const {vertexShader,fragmentShader}=T.ShaderLib.lambert
const shader={uniforms:{},vertexShader,fragmentShader}
acabadoLocal(new T.MeshLambertMaterial()).onBeforeCompile(shader)
assert.equal(shader.uniforms.qvTechos,u.qvTechos)
assert.match(shader.fragmentShader,/vec3 reflejado=vidrioQV/)
assert.match(shader.fragmentShader,/vec3 sala=habitacionQV/)
console.log({muestras,torres})
