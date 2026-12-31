// node source/barranquilla/norte/brizo99.mjs
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../../../dist/three.module.min.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
import {buenaFotos} from '../../../dist/barranquilla/buenaFotos.js'
import {buenaEste} from '../../../dist/barranquilla/buenaEste.js'
import {buenaDos} from '../../../dist/barranquilla/buenaDos.js'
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

const brizo=buenaFotos.find(q=>q.id==='buena-brizzo')
const pabellon=buenaEste.find(q=>q.id==='buena-brizo-pabellon')
const vecino=buenaDos.find(q=>q.id==='buena-bonavista')
const X=-2732.4544,Z=-1974.1821,C=Math.cos(4.2705),S=Math.sin(4.2705)
const p=(u,y,v)=>new T.Vector3(X+C*u+S*v,cota(X,Z)+y,Z-S*u+C*v)
const piso=p(10.964,0,0),desnivel=cota(piso.x,piso.z)-cota(X,Z)
const calle=[
 [10.964,3.813+desnivel,-4.392,188,349],
 [10.964,4.815+desnivel,-4.488,188,335],
 [10.964,desnivel+.12,-4.45,188,391],
 [16.088,2.816+desnivel,-3.851,234,361],
 [16.424,.69+desnivel,-2.378,244,386],
 [22.484,6.811+desnivel,2.061,294,287],
 [21.294,6.198+desnivel,2.061,276,298],
 [23.777,3.399,5.225,273,356],
 [23.777,.71,5.216,273,416],
 [23.24,7.22,-1.81,344,274],
 [27.14,7.22,-1.83,410,267],
 [-21.67,50.6,-66.8,277,93],
 [-14.18,50.6,-67.8,319,85]
]
const acceso=[
 [10.964,3.813,-4.392,429,598],[10.964,3.12,-4.392,430,619],
 [7.539,4.765,-4.463,344,566],[7.539,2.763,-4.463,344,637],
 [7.37,6.19,-3.937,333,508],[7.37,.05,-3.937,332,732],
 [13.382,2.914,-3.49,493,624],[13.382,1.016,-3.49,493,680],
 [13.382,.147,-3.192,493,707],
 [14.504,.704,-2.428,517,710],[16.424,.704,-2.428,592,709],
 [17.803,1.297,6.109,372,684],[17.8,.078,5.997,374,823],
 [5.145,6.198,-.835,218,509],[11.287,6.198,-.835,348,476],
 [17.429,6.198,-.835,583,414]
].map(([x,y,z,a,b])=>[x,y+desnivel,z,a,b])
for(const detalle of [false,true]){
 const g=new T.Group()
 let n=0
 for(const q of [brizo,pabellon,vecino]){
  const m=new T.Group()
  m.name=q.id
  for(let i=-12;i<=-10;i++)for(let j=-9;j<=-7;j++){
   const d=tallerUrbano(i,j,detalle)
   q.dibujar(d)
   for(const o of d.terminar().children.slice()){
    if(q===brizo)n+=o.count||0
    for(const a of Object.values(o.geometry.attributes))assert.ok(a.array.every(Number.isFinite))
    if(o.isInstancedMesh)assert.ok(o.instanceMatrix.array.every(Number.isFinite))
    m.add(o)
   }
  }
  g.add(m)
 }
 g.updateMatrixWorld(true)
 const cubierta=g.getObjectByName('Brizo · tres lucernarios')
 assert.ok(cubierta)
 const techo=(u,v)=>new T.Raycaster(p(u,4,v),new T.Vector3(0,1,0),.01,5).intersectObject(cubierta)[0]
 for(const u of [5.145,11.287,17.429]){
  assert.ok(!techo(u,-.835))
  assert.ok(!techo(u+2.22,-.835))
  assert.ok(techo(u+2.59,-.835))
  assert.ok(techo(u,1.768))
 }
 for(const [id,w,h,marcas] of [['calle-99',576,768,calle],['lucernarios',640,960,acceso],['reja',390,844,[]]]){
  const v=brizo.perspectivas.find(q=>q.vista===id)
  const [x,y,z]=v.ojo,o=new T.Vector3(x,cota(...v.origen)+y,z)
  const dir=new T.Vector3(Math.sin(v.rumbo),-Math.tan(v.inclinacion),-Math.cos(v.rumbo)).normalize()
  const cam=new T.PerspectiveCamera(v.campo,w/h,.03,260)
  cam.position.copy(o)
  cam.lookAt(o.clone().add(dir))
  cam.updateMatrixWorld(true)
  const hit=d=>new T.Raycaster(o,d,.05,245).intersectObject(g,true)[0]
  const r=hit(dir)
  let s=0,visibles=0
  const errores=[]
  for(const [a,b,c,U,V] of marcas){
   const objetivo=p(a,b,c),q=objetivo.clone().project(cam)
   const e=Math.hypot((1+q.x)*w/2-U,(1-q.y)*h/2-V)
   errores.push(Math.round(e))
   const m=hit(objetivo.clone().sub(o).normalize())
   if(m&&Math.abs(m.distance-objetivo.distanceTo(o))<.51)visibles++
   s+=e*e
  }
  const rms=Math.sqrt(s/Math.max(1,marcas.length))
  assert.ok(n<(detalle?4300:1450))
  assert.ok(r&&r.distance>6&&r.distance<31)
  if(id==='calle-99')assert.ok(rms<9.5&&visibles>=8)
  if(id==='lucernarios')assert.ok(rms<11.5&&visibles>=(detalle?9:7))
  assert.ok(errores.every(e=>e<24))
  console.log(id,detalle?'cerca':'media',n,marcas.length,'marcas',rms.toFixed(2),'px RMS')
 }
}
