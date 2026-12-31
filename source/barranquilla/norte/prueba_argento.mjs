// node source/barranquilla/norte/prueba_argento.mjs
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../../../dist/three.module.min.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
import {rioArgento} from '../../../dist/barranquilla/rioArgento.js'
import {rioDirecciones} from '../../../dist/barranquilla/rioDirecciones.js'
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

const sala=rioArgento[0],chiqui=rioDirecciones.find(q=>q.id==='riomar-chiqui-64b')
const [X,Z]=sala.ocultar[0],[CX,CZ]=chiqui.ocultar[0],a=-.627
const p=(x,h,z)=>new T.Vector3(X+x*Math.cos(a)+z*Math.sin(a),h+cota(X,Z),Z-x*Math.sin(a)+z*Math.cos(a))
const edificios=[...rioArgento,chiqui]
// Puntos de la foto frontal de 1000 × 560 y de la lateral de 940 × 527.
// Las esquinas y letras se localizan a mano, en píxeles de cada imagen.
const frente=[
 [-9.085,4.678,2.704,570,131],
 [-9.085,3.645,2.704,570,263],
 [-9.1,4.677,-2.559,499,254],
 [-9.1,3.648,-2.559,499,346],
 [-10.337,2.968,2.549,393,355],
 [-10.342,3.622,2.508,392,267],
 [-11.656,3.622,2.508,213,258],
 [-11.656,2.97,2.508,211,352],
 [-10.11,2.692,2.559,426,392],
 [-9.659,2.692,2.559,492,392],
 [-8.182,4.047,2.714,694,218],
 [-6.728,4.047,2.714,881,218]
]
const costado=[
 [9.026,4.672,2.723,102,247],
 [9.04,4.657,0.287,170,267],
 [9.013,2.06,2.591,91,367],
 [25.392,2.055,2.591,895,391],
 [10.69,5.303,1.782,177,229],
 [10.69,5.303,0.699,214,239],
 [10.691,8.851,0.451,224,103],
 [10.822,6.204,0.49,222,208],
 [8.919,3.206,2.624,101,321]
]
function toma(v,w,h){
 const [x,y,z]=v.ojo
 const o=new T.Vector3(x,y+cota(...v.origen),z)
 const d=new T.Vector3(Math.sin(v.rumbo),-Math.tan(v.inclinacion),-Math.cos(v.rumbo)).normalize()
 const cam=new T.PerspectiveCamera(v.campo,w/h,.02,260)
 cam.position.copy(o)
 cam.lookAt(o.clone().add(d))
 cam.updateMatrixWorld(true)
 const rayo=(u,v)=>new T.Raycaster(o,new T.Vector3(u*2/w-1,1-v*2/h,.5).unproject(cam).sub(o).normalize(),.05,255)
 return {cam,o,rayo}
}
const vistas=sala.perspectivas
const A=toma(vistas[0],1000,560),B=toma(vistas[1],940,527)
const ra=A.rayo(75,318),rb=B.rayo(230,278)
// Triangular la posición horizontal del remate verde, dejando libres
// las dos alturas. Las visuales deben quedar cerca de la misma cota.
const I=ra.ray.origin,J=rb.ray.origin,U=ra.ray.direction,V=rb.ray.direction
const det=(a,b)=>a.x*b.z-a.z*b.x
const dif=J.clone().sub(I)
const m=ra.ray.at(det(dif,V)/det(U,V),new T.Vector3())
const n=rb.ray.at(det(dif,U)/det(U,V),new T.Vector3())
assert.ok(Math.hypot(m.x-CX,m.z-CZ)<4)
assert.ok(Math.abs(m.y-n.y)<.7)
for(const h of [m.y,n.y])assert.ok(h-cota(CX,CZ)>11.4&&h-cota(CX,CZ)<13.1)
assert.equal(chiqui.pisosJuego,3)
assert.equal(chiqui.alturaJuego,10.47)
assert.equal(sala.altosSolidos.length,sala.solidos.length)
console.log('Cruce',m.x.toFixed(2),m.z.toFixed(2),'alturas',...[m.y,n.y].map(h=>(h-cota(CX,CZ)).toFixed(2)))

// Prismas provisionales de las dos huellas interpuestas según el mapa.
// El chequeo depende de esas alturas y se debe revisar si hay otra foto.
function obstaculo(x,z,h,p){
 const s=new T.Shape()
 for(let k=0;k<p.length;k+=2)s[k?'lineTo':'moveTo'](p[k]-x,z-p[k+1])
 const g=new T.ExtrudeGeometry(s,{depth:h,bevelEnabled:false})
 g.rotateX(-Math.PI/2)
 const o=new T.Mesh(g,new T.MeshBasicMaterial({side:T.DoubleSide}))
 o.position.set(x,cota(x,z),z)
 o.updateMatrixWorld(true)
 return o
}
const obstaculos=[
 obstaculo(-2045.9,-1931.5,6,[-2042.3,-1918.8,-2032.6,-1931.4,-2049.6,-1944.3,-2059.3,-1931.7]),
 obstaculo(-2029.1,-1925.7,3.33,[-2029.8,-1921.2,-2024.7,-1927.3,-2028.5,-1930.3,-2033.5,-1924.2])
]
for(const detalle of [false,true]){
 const grupos=[]
 for(const [i,q] of edificios.entries()){
  const m=new T.Group()
  m.name=q.id
  for(let j=-9;j<=-8;j++)for(let k=-8;k<=-7;k++){
   const d=tallerUrbano(j,k,detalle)
   q.dibujar(d)
   for(const obj of d.terminar().children.slice()){
    for(const a of Object.values(obj.geometry.attributes))assert.ok(a.array.every(Number.isFinite))
    if(obj.isInstancedMesh)assert.ok(obj.instanceMatrix.array.every(Number.isFinite))
    m.add(obj)
   }
  }
  m.updateMatrixWorld(true)
  grupos.push(m)
  assert.ok(m.children.length>0)
  assert.ok(m.children.reduce((s,g)=>s+(g.count||0),0)<(detalle?430:195))
  const principal={ojo:[q.x,1.65,q.z],origen:[q.x,q.z],campo:60,rumbo:q.a,inclinacion:q.elevacion}
  for(const v of [principal,...q.perspectivas]){
   assert.ok(v.campo>=30&&v.campo<=95)
   assert.ok(Math.hypot(v.ojo[0]-q.x,v.ojo[2]-q.z)<q.radio)
   if(v.vista==='obra')continue // El eje central pasa por el vacío del solar.
   const r=toma(v,800,500).rayo(400,250).intersectObject(m,true)[0]
   assert.ok(r&&r.distance>.5,q.id+' '+v.vista)
  }
 }
 function hit(rayo,indice){
  const r=rayo.intersectObjects([...grupos,...obstaculos],true)[0]
  assert.ok(r,'sin cruce '+indice)
  let grupo=r.object
  while(grupo.parent)grupo=grupo.parent
  assert.equal(grupo,grupos[indice])
  return r
 }
 for(const r of [ra,rb]){
  const h=hit(r,3).point.y-cota(CX,CZ)
  assert.ok(h>11.6&&h<12.72)
 }
 for(const [foto,u,v,i] of [[A,52,172,1],[B,3,227,1],[B,924,146,2],[B,922,191,2]])hit(foto.rayo(u,v),i)
 for(const [k,{cam,o},w,h,marcas] of [['placa',A,1000,560,frente],['obra',B,940,527,costado]]){
  let suma=0
  for(const [x,y,z,u,v] of marcas){
   const objetivo=p(x,y,z),ndc=objetivo.clone().project(cam)
   const e=Math.hypot((ndc.x+1)*w/2-u,(1-ndc.y)*h/2-v)
   const r=hit(new T.Raycaster(o,objetivo.clone().sub(o).normalize(),.05,160),0)
   assert.ok(r.point.distanceTo(objetivo)<.31,k+' '+u)
   if(detalle&&(z===2.559||z===2.714))assert.equal(r.object.name,'Paños de fachada')
   assert.ok(e<16)
   suma+=e**2
  }
  const rms=Math.sqrt(suma/marcas.length)
  assert.ok(rms<(k==='placa'?6:8))
  console.log(k,detalle?'cerca':'media',marcas.length,'marcas',rms.toFixed(2),'px RMS')
 }
}
