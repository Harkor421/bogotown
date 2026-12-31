// node source/barranquilla/norte/brizo98.mjs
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
const v=brizo.perspectivas.find(a=>a.vista==='calle-98')
const torres=[[-2699.7,-1921.2,2.7],[-2650.8,-1950.5,2.84],[-2732.7,-1936.8,2.7+Math.PI]]
function punto(i,x,h,z){
 const [X,Z,a]=torres[i],c=Math.cos(a),s=Math.sin(a)
 return new T.Vector3(X+c*x+s*z,cota(X,Z)+h,Z-s*x+c*z)
}
// Puntos de la foto vertical de la 98, 750 × 1000. Primero se comprueban
// las siluetas, después los ocho extremos de travesaños y el núcleo alto.
const marcas=[
 [0,-12.807,50.946,-10.518,53,339],
 [0,-15.76,50.606,-6.552,68,312],
 [0,-15.76,50.606,-2.598,107,308],
 [0,-17.19,50.606,2.934,142,310],
 [0,-17.19,50.606,7.102,182,306],
 [0,-15.79,50.606,7.158,189,305],
 [0,-15.79,50.606,10.502,222,302],
 [0,15.256,50.32,10.735,286,408],
 [2,-15.27,50.32,-10.735,329,480],
 [1,-12.807,50.946,-10.518,438,49],
 [1,-12.8,50.606,-6.651,482,51],
 [1,-8.2,45.25,2.805,613,160],
 [1,-8.2,39.17,2.805,624,227],
 [1,-8.2,33.09,2.805,635,296],
 [1,-8.2,27.01,2.805,645,373],
 [1,-8.2,20.93,2.805,656,451],
 [1,-8.2,14.85,2.805,667,537],
 [1,-8.2,8.77,2.805,679,624],
 [1,-8.2,5.73,2.805,685,674],
 [1,-6.68,50.806,2.782,592,114]
]
const [x,y,z]=v.ojo,o=new T.Vector3(x,cota(...v.origen)+y,z)
const eje=((x+2599.6)*64.7+(z+1941.8)*59.3)/Math.hypot(64.7,59.3)
assert.ok(eje>5.05&&eje<13,'La toma se hace desde la acera opuesta')
assert.ok(o.y-cota(x,z)>1.45&&o.y-cota(x,z)<1.9)
assert.ok(Math.hypot(x-brizo.x,z-brizo.z)<brizo.radio)
const cam=new T.PerspectiveCamera(v.campo,.75,.03,355)
cam.position.copy(o)
cam.lookAt(o.clone().add(new T.Vector3(Math.sin(v.rumbo),-Math.tan(v.inclinacion),-Math.cos(v.rumbo))))
cam.updateMatrixWorld(true)

const vecinas=[
 brizo,
 ...buenaFotos.filter(q=>['buena-murano','buena-toledo','buena-portobelo','buena-palmetto','buena-allegro'].includes(q.id)),
 buenaDos.find(q=>q.id==='buena-bonavista'),
 ...buenaEste.filter(q=>/-brizo-|-bonavista-/.test(q.id))
]
for(const detalle of [false,true]){
 const g=new T.Group()
 let n=0
 for(const q of vecinas){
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
 assert.ok(n<(detalle?4300:1450))
 const hit=(p,d)=>new T.Raycaster(p,d.normalize(),.05,355).intersectObject(g,true)[0]
 // Independiente de la cámara. En un plano horizontal se deben distinguir
 // las cuatro hojas. En el corte vertical el vacío se abre entre travesaños.
 for(let i=0;i<2;i++){
  const plano=(z,h,X)=>{
   const a=punto(i,-19,h,z),b=punto(i,X,h,z)
   const r=hit(a,b.clone().sub(a))
   assert.ok(r&&r.point.distanceTo(b)<.025,'Plano '+[i,z,h,X,r?.distance])
  }
  for(const [z,X] of [[-8.57,-12.8],[-4.57,-15.76],[5.23,-17.19],[8.83,-15.79]])plano(z,24,X)
  for(const [,x,h] of marcas.slice(11,19)){
   plano(0,h,x)
   plano(0,h+1.2,-6.68)
  }
 }
 const errores=[]
 let visibles=0
 for(const [i,X,H,Z,U,V] of marcas){
  const p=punto(i,X,H,Z),q=p.clone().project(cam)
  errores.push(Math.hypot((1+q.x)*375-U,(1-q.y)*500-V))
  const r=hit(o,p.clone().sub(o))
  if(r&&r.point.distanceTo(p)<.55)visibles++
 }
 const rms=Math.sqrt(errores.reduce((s,e)=>s+e*e,0)/marcas.length)
 console.log('calle-98',detalle?'cerca':'media',n,'instancias',visibles,'visibles',rms.toFixed(2),'px RMS')
 assert.equal(visibles,marcas.length)
 assert.ok(rms<9.5&&Math.max(...errores)<17)
 // Orden de las torres en píxeles exteriores al ajuste de cámara.
 for(const [u,w,id] of [[12,524,'buena-toledo'],[77,446,0],[195,439,0],[311,530,2],
                        [369,614,'buena-murano'],[405,641,'buena-murano'],[463,460,1],[731,233,1]]){
  const d=new T.Vector3(u/375-1,1-w/500,.5).unproject(cam).sub(o)
  const r=hit(o,d)
  assert.ok(r,'rayo '+u)
  let m=r.object
  while(m.parent!==g)m=m.parent
  assert.equal(m.name,typeof id==='number'?brizo.id:id)
  if(typeof id==='number'){
   const dist=torres.map(([X,Z])=>Math.hypot(X-r.point.x,Z-r.point.z))
   assert.equal(dist.indexOf(Math.min(...dist)),id)
  }
 }
}
