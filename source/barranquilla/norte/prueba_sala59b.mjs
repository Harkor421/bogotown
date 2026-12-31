// Desde la raíz, node source/barranquilla/norte/prueba_sala59b.mjs
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../../../dist/three.module.min.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
import {rioSala59B} from '../../../dist/barranquilla/rioSala59B.js'

instalarTerreno(JSON.parse(gunzipSync(readFileSync(new URL('../../../dist/barranquilla/datos/terreno.bin',import.meta.url)))))
const {Vector3,Raycaster,PerspectiveCamera}=T
// Inicio de la prueba

globalThis.document={createElement:()=>({getContext:()=>new Proxy({
 measureText:t=>({width:String(t).length*10}),createRadialGradient:()=>({addColorStop(){}}),createLinearGradient:()=>({addColorStop(){}})
},{get:(obj,k)=>obj[k]??(()=>{})})})}

const q=rioSala59B.find(x=>x.id==='riomar-jardin-59b')
const t=q.perspectivas.find(r=>r.vista==='sala')

// Puntos de control sobre la foto de 1000 × 593 de la ficha 8289.
const referencias=[
 [0,2.64,0,367,95],
 [4.88,2.64,0,862,30],
 [4.88,0,0,841,411],
 [0,2.64,0.966,292,83],
 [0,2.64,1.521,243,71],
 [0,2.64,2.803,98,49],
 [1.15,2.379,0.041,446,111],
 [3.802,2.379,0.041,707,84],
 [3.802,1.297,0.041,704,227],
 [1.15,1.297,0.041,446,222],
 [1.36,2.613,3.32,118,5],
 [1.32,2.613,1.32,358,61],
 [2.83,2.613,1.39,499,35],
 [3.365,0.418,3.197,358,403],
 [3.365,0.418,1.596,552,357],
 [1.993,0.418,3.197,209,368],
 [3.294,0.03,3.123,359,473],
 [4.891,0.844,2.854,694,346],
 [4.153,0.42,3.581,431,462],
 [4.933,0.42,3.581,596,498],
 [4.127,0.016,3.556,423,547],
 [4.904,0.016,2.746,685,530],
 [2.41,0.38,4.4,8,420],
 [3.43,0.38,4.4,126,480],
 [3.43,0.38,3.9,250,436]
]
const [X,Z]=t.origen,base=cota(X,Z)+.437,a=Math.atan2(-10,21)
const u=(x,y,z)=>new Vector3(X+x*Math.cos(a)+z*Math.sin(a),base+y,Z-x*Math.sin(a)+z*Math.cos(a))
const [x,y,z]=t.ojo,ojo=new Vector3(x,base+y-.437,z)
const cam=new PerspectiveCamera(t.campo,1000/593,.05,400)
cam.position.copy(ojo)
cam.lookAt(ojo.clone().add(new Vector3(Math.sin(t.rumbo),-Math.tan(t.inclinacion),-Math.cos(t.rumbo))))
cam.rotateZ(t.alabeo)
cam.updateMatrixWorld(true)
assert.ok(ojo.y-base>1.30&&ojo.y-base<1.39)
for(const detalle of [false,true]){
 const g=new T.Group()
 for(let i=-9;i<=-9;i++)for(let j=-8;j<=-8;j++){
  const d=tallerUrbano(i,j,detalle)
  q.dibujar(d)
  g.add(d.terminar())
 }
 g.updateMatrixWorld(true)
 let n=0,e=0,v=0
 g.traverse(m=>{if(m.isInstancedMesh)n+=m.count})
 for(const [x,h,z,i,j] of referencias){
  const p=u(x,h,z),r=p.clone().project(cam),d=p.clone().sub(ojo)
  const obstaculo=new Raycaster(ojo,d.clone().normalize(),.06,d.length()-.09).intersectObject(g,true)[0]
  const dif=Math.hypot(500*(1+r.x)-i,296.5*(1-r.y)-j)
  if(!obstaculo)v++
  e+=dif*dif
  assert.ok(dif<18,'Marca '+i+', '+j)
 }
 const rms=Math.sqrt(e/referencias.length)
 console.log(detalle,n,'instancias',v,'visibles',rms.toFixed(2),'px RMS')

 assert.ok(rms<7&&v>=23&&n<440)
 if(detalle){
  const cuadro=g.getObjectByName('Cuadros de interior')
  assert.ok(cuadro.material.isMeshLambertMaterial&&cuadro.geometry.attributes.normal)
  const piso=g.getObjectByName('Piso de sala 59B')
  assert.equal(piso.material.customProgramCacheKey(),'piso-sala-59b-1')
  const s={uniforms:{},vertexShader:T.ShaderLib.lambert.vertexShader,fragmentShader:T.ShaderLib.lambert.fragmentShader}
  piso.material.onBeforeCompile(s)
  assert.ok(s.fragmentShader.includes('float mueble59')&&s.fragmentShader.includes('float ladoV')&&'diaPulido' in s.uniforms)
 }
 for(const r of q.perspectivas){
  const [x,h,z]=r.ojo,o=new Vector3(x,h+cota(...r.origen),z)
  const eje=new Vector3(Math.sin(r.rumbo),-Math.tan(r.inclinacion),-Math.cos(r.rumbo)).normalize()
  const primer=new Raycaster(o,eje,.06,72).intersectObject(g,true)[0]
  assert.ok(primer&&primer.distance>(r.vista==='jardin'?.75:1),r.vista)
 }
}
