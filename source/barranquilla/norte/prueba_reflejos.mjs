import {claveVolumenNorte} from '../../../dist/barranquilla/volumenesNorte.js'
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
 const i=Math.floor((x-base.x)*base.z*t.width),j=Math.floor((z-base.y)*base.z*t.width)
 const k=(j*t.width+i)*4
 return [t.data[k+3],(t.data[k]*256+t.data[k+1])/128-32,t.data[k+2]]
}
let muestras=0,torres=0,materiales=0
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
  const v=red.manzanas.get(k)?.volumenesNorte?.get(claveVolumenNorte(b))
  const [clave,h,fila]=get(b.x,b.z)
  assert.ok(clave&&h>=cota(b.x,b.z)+(b.y||0)+(v?.[0]||b.h)-.005,b.osm+' '+h)
  if(v){
   torres++
   if(fila<=1&&Math.abs(h-cota(b.x,b.z)-(b.y||0)-v[0])<.005){
    const pos=4*((512+fila)*512+2*(clave-1))
    const a=t.image.data
    assert.equal(a[pos]*65536+a[pos+1]*256+a[pos+2],v[1])
    assert.ok(Math.abs(Math.hypot(a[pos+4],a[pos+5])-255)<.77)
    if(v[2])assert.ok(Math.abs(a[pos+3]/40-Math.min(5.8,Math.max(2.3,v[0]/v[2])))<.013)
    materiales++
   }
  }
  muestras++;cerca++
 }
 assert.ok(cerca>1,id)
 console.log(id,cerca)
 actualizar(p,new Map(),1)
 assert.ok(!u.qvTechos.value.image.data.some(Boolean))
}
assert.ok(torres>2&&materiales>2)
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
assert.ok(shader.fragmentShader.includes('texelFetch(qvTechos,ivec2(col,512+fila),0)'))
assert.ok(shader.fragmentShader.includes('horizontal=dot(q.xz,eje+lateral)'))
console.log({muestras,torres,materiales})

// Dos pisos de tabla y un volumen adicional. No perder la última hilera
// de la zona norte al escribir el color de los bloques ni confundir A=1
// de la fila 0 con A=1 de la fila 1.
{
 const r={manzanas:new Map()},dibujar=campoReflejos(r)
 const lote=Array.from({length:511},(_,k)=>{
  const x=.625*(k-255)+.3125,z=159.6875
  return {x,z,osm:k+1,h:9.6,pisos:3,ficha:{color:0xb27130+k},
    huella:[x-.23,z-.28,x+.23,z-.28,x+.23,z+.28,x-.23,z+.28]}
 })
 dibujar({x:0,y:1,z:0},new Map([[0,{userData:{lista:lote}}]]),2)
 const {data,width,height}=u.qvTechos.value.image
 assert.equal(width,512)
 assert.equal(height,514)
 for(const k of [0,254,255,509]){
  const [id,h,f]=get(lote[k].x,lote[k].z)
  assert.equal(id,k%255+1)
  assert.equal(f,Math.floor(k/255))
  assert.ok(Math.abs(h-cota(lote[k].x,lote[k].z)-9.6)<.005)
  const offset=4*(512*(512+f)+2*(id-1))
  assert.equal((data[offset]<<16)+(data[offset+1]<<8)+data[offset+2],lote[k].ficha.color)
  assert.equal(data[offset+3],128)
 }
 assert.ok(get(lote[510].x,lote[510].z)[2]>=2)
 dibujar({x:0,y:1,z:0},new Map(),0)
}

// El reflejo cálido depende de la dirección y se conserva el color
// de la lámina de los antepechos. Sin atlas ni muestreos adicionales.
{
 const frag=shader.fragmentShader
 assert.ok(frag.includes('mix(opuesto,rojo,calidezQV(r))'))
 assert.ok(frag.includes('ocasoNorte*.91*calidezQV(reflejo)'))
 assert.ok(frag.includes('reflejado*factor*filtroV*solV'))
 assert.ok(frag.includes('bordeV*nitido')&&frag.includes('brilloV*nitido*queda'))
 const coef=frag.match(/return ([.0-9]+)\+([.0-9]+)\*smoothstep\(([-.0-9]+),([.0-9]+),hacia\);/)
 assert.ok(coef)
 const [base,ganancia,minimo,maximo]=coef.slice(1).map(Number)
 let anterior=-1
 for(let i=0;i<=200;i++){
  const r=i*.01-1,t=Math.max(0,Math.min(1,(r-minimo)/(maximo-minimo)))
  const peso=base+ganancia*t*t*(3-2*t)
  assert.ok(peso>=anterior&&peso>=0&&peso<=1)
  if(r<=0)assert.ok(peso<.2)
  if(r>=.93)assert.ok(peso>.98)
  anterior=peso
 }
}

// La sombra lateral se conserva al girar un conjunto. Una jamba a
// distinta altura, al otro lado o con un retiro grande no se mezcla.
import {medirJambas} from '../../../dist/barranquilla/aleros.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
{
 const orig=(x,y,z,w,h,f,a)=>{
  const c=Math.cos(a),s=Math.sin(a)
  return new T.Matrix4().makeRotationY(a).scale(new T.Vector3(w,h,f))
   .setPosition(-3318.07+x*c+z*s,84.24+y,-1429.76-x*s+z*c)
 }
 for(const angulo of [0,Math.PI/2,1.134,-2.308]){
  const cajas=[]
  const agregar=(...p)=>cajas.push(orig(...p,angulo),0)
  agregar(0,0,0,2.4,2.1,.096)
  agregar(-1.325,0,.421,.213,2.67,.979)
  agregar(1.374,0,-.186,.336,2.114,.47)
  agregar(1.356,3,.42,.296,2.21,.897)
  agregar(2.021,0,.48,.427,2.22,1.05)
  const [iz,de,revIz,revDe]=medirJambas(cajas)
  assert.ok(iz>142&&iz<186)
  assert.equal(de,0)
  assert.equal(revIz,0)
  assert.ok(revDe>94&&revDe<125)
 }
 const detalle=tallerUrbano(-10,-6,true)
 red.norte.get('riomar-casa-portico-55').dibujar(detalle)
 const g=detalle.terminar(),p=g.getObjectByName('Pórtico · granito lavado')
 assert.ok(p&&p.geometry.index.count===48)
 assert.ok(p.geometry.attributes.normal.array.every((n,i)=>Math.abs(n-(i%3===1?1:0))<.001))
 const suelo={...T.ShaderLib.lambert,uniforms:{}}
 p.material.onBeforeCompile(suelo)
 assert.ok(suelo.vertexShader.includes('bordeG=uv.y;'))
 assert.ok(suelo.fragmentShader.includes('vec3 gravilla=agregadoG('))
 const lejos=tallerUrbano(-10,-6,false)
 red.norte.get('riomar-casa-portico-55').dibujar(lejos)
 assert.ok(!lejos.terminar().getObjectByName('Pórtico · granito lavado'))
 const d=tallerUrbano(-13,-5,true)
 red.norte.get('villa-baskonia').dibujar(d)
 const caja=d.terminar().getObjectByName('Cerramientos y mobiliario')
 const a=caja.geometry.attributes.jambasQV
 assert.ok(a.normalized&&a.itemSize===4&&a.count===caja.count)
 assert.ok(a.array.filter(t=>t>0).length>=24)
 const marco={...T.ShaderLib.lambert,uniforms:{}}
 caja.material.onBeforeCompile(marco)
 assert.ok(marco.vertexShader.includes('jambasQV.wz'))
 assert.ok(marco.fragmentShader.includes('contactoJ*ambienteJ'))
}

// En Laura Patricia el grano debe quedar en el antepecho y el paño
// de entrada. El vidrio, el bronce y las rejas conservan sus acabados.
{
 for(const detalle of [true,false]){
  const d=tallerUrbano(-14,-4,detalle)
  red.norte.get('villa-saliente-98').dibujar(d)
  const m=d.terminar().getObjectByName('Cerramientos y mobiliario')
  const a=m.geometry.attributes.gravillaQV
  if(!detalle){assert.ok(!a);continue}
  assert.ok(a.normalized&&a.itemSize===1&&a.count===m.count)
  assert.equal(m.material.defines.GRAVILLA_QV,1)
  assert.equal(m.material.defines.ALEROS_QV,1)
  const t=new T.Color(),tipos=new Set()
  for(let i=0;i<a.count;i++)if(a.array[i]===255){
   m.getColorAt(i,t)
   tipos.add(t.getHex())
  }
  assert.equal(tipos.size,3)
  for(const c of [0xab9f93,0x976e58,0x986e54])assert.ok(tipos.has(c))
  const shader={...T.ShaderLib.lambert,uniforms:{}}
  m.material.onBeforeCompile(shader)
  assert.ok(shader.vertexShader.includes('if(gravillaQV>.5)frenteClase=4.;'))
  assert.ok(shader.fragmentShader.includes('vec2 gravaQV=locF*116.'))
  assert.ok(shader.fragmentShader.indexOf('frenteClase>3.5')<shader.fragmentShader.indexOf('frenteClase>2.5'))
  console.log('Laura Patricia · paños de grano expuesto',a.array.filter(n=>n).length)
 }
}

// La piedra de la terraza y los asientos calados son detalles de cercanía.
// Los dieciocho paños comparten las matrices de los demás cerramientos.
for(const detalle of [true,false]){
 const d=tallerUrbano(-8,-7,detalle)
 red.norte.get('riomar-trivento').dibujar(d)
 const g=d.terminar(),m=g.getObjectByName('Cerramientos y mobiliario')
 const a=m.geometry.attributes.gravillaQV
 const sillas=g.children.filter(q=>q.name==='Trivento · respaldo calado')
 if(!detalle){assert.ok(!a);assert.equal(sillas.length,0);continue}
 assert.equal(a.array.filter(b=>b===98).length,18)
 assert.equal(a.array.filter(b=>b===255).length,0)
 const shader={...T.ShaderLib.lambert,uniforms:{}}
 m.material.onBeforeCompile(shader)
 assert.ok(shader.vertexShader.includes('if(gravillaQV>.24)frenteClase=5.;'))
 assert.ok(shader.fragmentShader.includes('vec2 metroQV=frentePos.xz;'))
 assert.equal(sillas.length,2)
 for(const p of sillas){
  const geo=p.geometry
  geo.computeBoundingBox()
  const t=geo.boundingBox.getSize(new T.Vector3())
  assert.ok(t.y>.44&&t.y<.47&&t.x<.58&&t.z<.58)
  assert.ok(geo.attributes.position.array.every(Number.isFinite))
  assert.ok(geo.attributes.normal.array.every(Number.isFinite))
 }
 console.log('Trivento · balcones y piedra partida',sillas.length,'respaldos')
}

// Las aristas de los paños coinciden en ambos triángulos incluso en las
// esquinas de la 49C que se apartan de una planta rectangular.
for(const clave of ['villa-49c-velero','villa-49c-quiebres','villa-47-fondo-84']){
 const q=red.norte.get(clave),[x,z]=q.ocultar[0]
 for(const detalle of [false,true]){
  const d=tallerUrbano(Math.floor(x/256),Math.floor(z/256),detalle)
  q.dibujar(d)
  const g=d.terminar()
  const m=g.children.find(o=>o.geometry?.type==='ExtrudeGeometry')
  assert.ok(m,clave)
  const {panoQV:a,position:p,normal:n}=m.geometry.attributes
  if(!detalle){assert.ok(!a);continue}
  assert.equal(a.count,p.count)
  assert.equal(m.material.defines.CONTORNO_QV,1)
  assert.ok(a.array.every(Number.isFinite))
  m.updateMatrixWorld(true)
  for(let i=0;i<a.count;i++){
   if(Math.abs(n.getY(i))>.99)continue
   const t=new T.Vector3().fromBufferAttribute(p,i).applyMatrix4(m.matrixWorld)
   assert.ok(Math.abs(cota(t.x,t.z)-a.getW(i)-m.position.y)<.002)
   assert.ok(Math.abs(Math.abs(a.getX(i))-.5*a.getY(i))<.002)
  }
  const shader={...T.ShaderLib.lambert,uniforms:{}}
  m.material.onBeforeCompile(shader)
  assert.ok(shader.fragmentShader.includes('float pieQV'))
  assert.ok(shader.vertexShader.includes('attribute vec4 panoQV'))
 }
}
console.log('Paños con desnivel y acabados cercanos',3)
