// Palmetto Towers. Líneas de visión, retorno y geometría del patio.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../../../dist/three.module.min.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {buenaFotos} from '../../../dist/barranquilla/buenaFotos.js'
import {portales} from '../../../dist/barranquilla/porterias.js'
import {ocupa} from '../../../dist/barranquilla/huellas.js'
const url=new URL('../../../dist/barranquilla/datos/terreno.bin',import.meta.url)
instalarTerreno(JSON.parse(gunzipSync(readFileSync(url))))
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


const q=buenaFotos.find(t=>t.id==='buena-palmetto')
const puerta=portales[521570725]
assert.ok(puerta&&Math.hypot(puerta.x+2886,puerta.z+1902.9)<.04)
assert.ok(!q.solidos.some(p=>ocupa(p,q.x,q.z,.59)))
const retorno=[[-2907.4,-1896.9],[-2897.3,-1903.9],[-2894.6,-1904.2],[-2883.3,-1898.9],[-2882.6,-1897.5],[-2882.3,-1886.1]]
for(let i=1;i<retorno.length;i++){
 const [x,z]=retorno[i-1],[m,n]=retorno[i]
 for(let j=0;j<=40;j++){
  const t=j/40
  assert.ok(!q.solidos.some(p=>ocupa(p,x+(m-x)*t,z+(n-z)*t,2.15)),'Retorno obstruido en '+[i,j])
 }
}
const g=new T.Group()
for(let i=-12;i<=-11;i++)for(let j=-8;j<=-7;j++){
 const d=tallerUrbano(i,j,true)
 q.dibujar(d)
 g.add(d.terminar())
}
g.updateMatrixWorld()
const piezas=[],rotulos=[]
g.traverse(m=>{
 if(m.isInstancedMesh){
  assert.ok(m.instanceMatrix.array.every(Number.isFinite))
  piezas.push(m)
 }
 if(m.name==='Nombres de los parques y conjuntos'||m.name==='Paños de fachada'){
  const p=m.geometry.attributes.position
  for(let i=0;i<p.count;i+=4)rotulos.push(new T.Vector3().fromBufferAttribute(p,i).lerp(
   new T.Vector3().fromBufferAttribute(p,i+2),.5))
 }
})
const total=piezas.reduce((n,m)=>n+m.count,0)
console.log('Instancias',total,'Rótulos',rotulos.length)
assert.ok(total>0&&total<5500)
assert.equal(rotulos.length,2)
const inicio=new T.Vector3(q.x,cota(q.x,q.z)+1.65,q.z)
for(const p of rotulos){
 const dir=p.clone().sub(inicio),l=dir.length()
 assert.ok(Math.cos(Math.atan2(dir.x,-dir.z)-q.a)>Math.cos(20*Math.PI/180))
 assert.ok(Math.abs(Math.asin(dir.y/l)+q.elevacion)<21*Math.PI/180)
 assert.ok(!new T.Raycaster(inicio,dir.normalize(),.1,l-.005).intersectObjects(piezas,false).length)
}
const [X,Z,A]=[-2915,-1908,-.47],c=Math.cos(A),s=Math.sin(A)
const punto=(u,v,h=0)=>new T.Vector3(X+c*u+s*v,cota(...q.ocultar[0])+3.54+h,Z-s*u+c*v)
for(const v of [...q.perspectivas,{vista:"inicio",ojo:[q.x,1.65,q.z],origen:[q.x,q.z],inclinacion:q.elevacion,rumbo:q.a,campo:64}]){
 const [x,h,z]=v.ojo
 const ojo=new T.Vector3(x,cota(...v.origen)+h,z)
 for(const aspecto of [4/3,979/734,390/844,16/9]){
  const cam=new T.PerspectiveCamera(v.campo+12*Math.max(0,1-aspecto),aspecto,.03,250)
  cam.position.copy(ojo)
  cam.rotation.order='YXZ'
  cam.rotation.y=-v.rumbo;cam.rotation.x=-v.inclinacion;cam.updateMatrixWorld()
  for(const [u,w] of [[0,0],[0,-.375],[.68,-.24],[-.68,-.2]]){
   const ray=new T.Raycaster()
   ray.setFromCamera(new T.Vector2(u,w),cam)
   const a=ray.intersectObject(g,true)[0]
   assert.ok(a&&a.distance>4.2,v.vista+' · vista obstruida o vacía')
   if(v.vista==='piscina'&&!u&&w<0)assert.equal(a.object.name,'Piso de galería')
  }
  if(aspecto===979/734&&v.vista==='torres'){
   // Los diez primeros puntos son del remate de las dos torres.
   const frente=[
    [-10.35,133.18,-38.52,253,30],
    [-6.68,133.3,-39.54,302,28],
    [1.86,133.3,-39.54,369,35],
    [5.63,133.5,-40.03,379,42],
    [15.07,133.3,-54.78,452,123],
    [49.35,133.22,-39.18,688,49],
    [52.99,133.3,-38.7,698,48],
    [61.64,133.3,-38.7,749,48],
    [65.43,133.6,-39.17,805,48],
    [41.58,133.3,-53.96,607,131],
    [22.501,79.474,-8.559,396,465],
    [28.118,77.59,-9.176,617,532],
    [32.667,77.59,-9.362,784,534],
    [17.955,81.51,-8.379,191,365],
    [24.086,83.25,-10.431,465,315],
    [21.675,80.95,-8.701,365,392]
   ]
   let e=0
   for(const [u,y,v,U,V] of frente){
    const o=punto(u,v,y-cota(...q.ocultar[0])-3.54),r=o.clone().project(cam)
    const l=o.distanceTo(ojo),dir=o.clone().sub(ojo).normalize()
    const d=new T.Raycaster(ojo,dir,.03,l+1).intersectObject(g,true)[0]
    assert.ok(d&&Math.abs(l-d.distance)<1.1,'Obstáculo del frente en '+[U,V])
    e+=((1+r.x)*489.5-U)**2+((1-r.y)*367-V)**2
   }
   console.log('RMS frente',Math.sqrt(e/frente.length))
   assert.ok(Math.sqrt(e/frente.length)<27)
  }
  if(aspecto===4/3&&v.vista==='piscina'){
   const controles=[
    [20.7765,-21.0835,.045,177,529],[12.7435,-21.0835,.045,431,462],
    [12.7435,-24.9565,.045,565,466],[20.7765,-24.9565,.045,439,561],
    [19.338,-28.138,.02,734,541],[16.249,-27.734,.02,679,502],[13.16,-27.33,.02,653,476],
    [10.117,-22.06,0,496,454],[10.117,-23.702,0,541,456],
    [10.117,-22.06,2.13,496,390],[10.117,-23.702,2.13,541,390]
   ]
   let e=0
   for(const [u,v,y,U,V] of controles){
    const o=punto(u,v,y),r=o.clone().project(cam),a=o.clone().sub(ojo),l=a.length()
    const d=new T.Raycaster(ojo,a.normalize(),.03,l+1).intersectObject(g,true)[0]
    const x=(1+r.x)*512,z=(1-r.y)*384
    assert.ok(d&&Math.abs(l-d.distance)<.98,'Arista del patio obstruida en '+[U,V])
    e+=(x-U)**2+(z-V)**2
   }
   console.log('RMS piscina',Math.sqrt(e/controles.length))
   assert.ok(Math.sqrt(e/controles.length)<7)
  }
 }
}