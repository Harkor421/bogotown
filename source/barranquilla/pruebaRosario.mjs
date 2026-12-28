// node pruebaRosario.mjs /ruta/al/juego/dist
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {resolve} from 'node:path'
import {pathToFileURL} from 'node:url'
const base=process.argv[2]||'./dist'
const url=p=>pathToFileURL(resolve(base,p)).href
const T=await import(url('three.module.min.js'))
const {crearRosario,alturaRosario,atrioRosario}=await import(url('barranquilla/rosario.js'))
const {ocupaEdificio}=await import(url('barranquilla/retranqueos.js'))
const {cargar,lotes}=await import(url('barranquilla/geografia.js'))
const {porLugar}=await import(url('barranquilla/sucursales.js'))
const guardar=globalThis.fetch
globalThis.fetch=async p=>new Response(readFileSync(resolve(base,'barranquilla',p)))
const red=await cargar(()=>{})
globalThis.fetch=guardar
const cerca=[],vias=new Set
for(const m of red.manzanas.values())if([7,8].includes(m.i)&&[5,6].includes(m.j)){
 cerca.push(...lotes(m))
 for(const v of m.calles||[])if(v.clase>0&&Math.hypot(v.a.x-1951,v.a.z-1517)<170)vias.add(v)
}
const pair=cerca.filter(o=>alturaRosario(o.osm))
assert.equal(pair.length,2)
const nave=pair.find(o=>o.osm===793541297),torre=pair.find(o=>o.osm===793541296)
const q=porLugar.get('rosario')
assert.ok(q.aPie&&nave&&torre)
assert.equal(q.osm,nave.osm)
assert.equal(nave.frente,6)
assert.equal(nave.huella.length,24)
assert.equal(torre.huella.length,8)
assert.ok(!cerca.some(o=>o.catastro===5964))
const armar=crearRosario(T),conteo=[0,0]
const libreVias=(x,z)=>{
 for(const v of vias){
  const dx=v.b.x-v.a.x,dz=v.b.z-v.a.z
  const u=x-v.a.x,w=z-v.a.z
  const s=Math.max(0,Math.min(1,(u*dx+w*dz)/(dx**2+dz**2||1)))
  if(Math.hypot(u-s*dx,w-s*dz)<v.an/2)return false
 }
 return true
}
assert.ok(vias.size>0)
for(const [k,detalle] of [false,true].entries())for(const b of pair){
 assert.equal(b.h,alturaRosario(b.osm))
 const g=armar(b,detalle)
 assert.equal(g.children.length,1)
 const limites=new T.Box3().setFromObject(g)
 assert.ok(Math.abs(limites.max.y-b.h)<.001)
 const {geometry:v,material}=g.children[0]
 assert.ok(material.isMaterial)
 for(const a of Object.values(v.attributes))assert.ok(a.array.every(Number.isFinite))
 const {position:p,color}=v.attributes
 assert.ok(v.index.array.every(i=>i<p.count))
 assert.equal(color.count,p.count)
 conteo[k]+=v.index.count/3
 for(let i=0;i<p.count;i++)if(p.getY(i)<.9)assert.ok(libreVias(p.getX(i),p.getZ(i)))
}
assert.ok(conteo[0]<conteo[1]&&conteo[1]<20000)
assert.equal(armar({osm:0},true).children.length,0)
const c=Math.cos(nave.a),s=Math.sin(nave.a)
const pos=(u,v)=>[nave.x+c*u+s*v,nave.z-s*u+c*v]
const choca=(u,v,y=0,r=.39)=>pair.some(b=>ocupaEdificio(b,...pos(u,v),r,y))
assert.ok(!red.agua(q.x,q.z)&&libreVias(q.x,q.z))
for(const b of cerca)if(b.huella)assert.ok(!ocupaEdificio(b,q.x,q.z,.7,0),'Cámara despejada')
for(const u of [-3.89,.74,5.37]){
 let anterior=0
 for(let v=33;v>21.59;v-=.023){
  const h=atrioRosario(...pos(u,v))
  assert.ok(!choca(u,v),'Recorrido peatonal al umbral')
  assert.ok(h>=anterior&&h-anterior<=.20)
  anterior=h
 }
 assert.ok(Math.abs(anterior-1.70)<.001)
 assert.ok(choca(u,21.4))
}
assert.ok(choca(-10.4,19),'Ala baja')
assert.ok(!choca(-10.4,19,7))
assert.ok(!choca(17.01,5),'Paso de la reja')
assert.ok(choca(17.01,8),'Reja')
assert.ok(!choca(17.01,8,4))
assert.ok(choca(10.12,19.3,19),'Campanario')
assert.ok(!choca(10.12,19.3,24))
assert.ok(!choca(17.61,-13.87))
assert.ok(atrioRosario(...pos(17.61,-13.87))>.21)
for(const [fov,aspect] of [[59,16/9],[72,390/844]]){
 const cam=new T.PerspectiveCamera(fov,aspect,.1,500)
 cam.position.set(q.x,1.60,q.z)
 cam.lookAt(q.x+Math.sin(q.a),1.65-q.elevacion,q.z-Math.cos(q.a))
 cam.updateMatrixWorld()
 for(const [u,y] of [[-6.54,1.34],[-6.54,12.17],[12.39,1.34],[12.39,22.6]]){
  const [x,z]=pos(u,21.19),v=new T.Vector3(x,y,z).project(cam)
  assert.ok(Math.abs(v.x)<1&&Math.abs(v.y)<1&&v.z<1,'Encuadre de las tres portadas y la torre')
 }
}
console.log('El Rosario verificado',{mallas:2,triangulos:conteo,altura:[nave.h,torre.h],destino:q.id})
