// node source/barranquilla/norte/villaLuxor.mjs
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../../../dist/three.module.min.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
import {villaFotos} from '../../../dist/barranquilla/villaFotos.js'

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

const q=villaFotos.find(t=>t.id==='villa-luxor')
const a=1.118,X=-4036.56,Z=-1400.32,H=cota(X,Z)
function punto(u,v,h){
 return new T.Vector3(X+Math.cos(a)*u+Math.sin(a)*v,H+h,Z-Math.sin(a)*u+Math.cos(a)*v)
}
const controles=[[[-8.31,-1,3.92,296,297],[-5.25,-1,3.92,389,297],[-8.31,-1,1.5,296,370],[-5.25,-1,1.5,390,370],[-4.76,-1,1.5,406,370],[-0.67,-1,1.5,535,370],[-0.2,-1,1.5,550,366],[2.58,-1,1.5,638,365],[-0.2,-1,3.92,550,295],[2.58,-1,3.92,638,294],[3.26,-0.974,2.716,662,329],[3.858,-1,3.94,681,294],[7.945,-1,1.51,807,363],[5.93,-0.935,2.728,739,329],[-4.83,1.762,0.178,381,438],[-0.83,1.762,0.178,544,438],[-4.27,0.17,5.2,422,246],[2.5,0.17,5.2,661,245],[6.42,0.15,6.59,766,210],[6.42,0.15,9.59,767,111],[2.39,0.312,4.064,660,289],[9.84,0.312,4.064,884,286]],[[-0.2,-1,3.92,60,365],[2.58,-1,3.92,256,351],[-0.2,-1,1.5,39,536],[2.58,-1,1.5,252,530],[2.885,-0.974,3.239,277,391],[3.635,-0.974,3.239,335,385],[2.885,-0.974,2.193,275,474],[3.635,-0.974,2.193,337,470],[3.858,-1,3.94,360,340],[3.858,-1,1.65,364,523],[5.627,-0.935,3.17,493,395],[6.07,-0.935,2.728,530,426],[3.056,0.164,5.91,264,164],[2.39,0.312,4.064,189,303],[4.18,0.592,0.26,378,676],[2.986,0.592,0.26,237,674]]]
const ejes=[]
for(let i=0;i<leer('base').n;i++)for(const [clase,ancho,,,p] of leer('vias'+i)){
 for(let j=2;j<p.length;j+=2){
  const x=p[j-2]/10,z=p[j-1]/10,u=p[j]/10-x,v=p[j+1]/10-z
  const L=Math.hypot(u,v)
  if(L&&Math.hypot(X-x,Z-z)<L+45)ejes.push([x,z,u/L,v/L,L,ancho/20])
 }
}
assert.ok(ejes.length)
function margen(P){
 let m=Infinity
 for(const [x,z,u,v,l,r] of ejes){
  const s=P.x-x,t=P.z-z,k=Math.max(0,Math.min(l,s*u+t*v))
  m=Math.min(m,Math.hypot(s-u*k,t-v*k)-r)
 }
 return m
}
for(const [u,v,r] of [[3.576,2.211,.26],[-8.612,2.249,.28],[-4.83,1.762,0],[-.83,1.762,0],[9.484,2.802,0],[-10.145,2.802,0]]){
 assert.ok(margen(punto(u,v,0))-r>.14)
}
for(const detalle of [false,true]){
 const g=new T.Group()
 let n=0
 for(let i=-17;i<=-16;i++)for(let j=-7;j<=-6;j++){
  const d=tallerUrbano(i,j,detalle)
  q.dibujar(d)
  const u=d.terminar()
  for(const o of u.children){
   n+=o.count||0
   for(const attr of Object.values(o.geometry.attributes))assert.ok(attr.array.every(Number.isFinite))
  }
  g.add(u)
 }
 g.updateMatrixWorld(true)
 const piedra=g.getObjectByName('Luxor · lajas del acceso')
 assert.equal(!!piedra,detalle)
 if(detalle){
  assert.ok(piedra.geometry.attributes.position.count>3000)
  assert.equal(piedra.geometry.attributes.color.count,piedra.geometry.attributes.position.count)
 }
 assert.ok(n<350&&n>60)
 assert.equal(q.perspectivas.length,2)
 for(const [i,t] of q.perspectivas.entries()){
  const [x,h,z]=t.ojo,o=new T.Vector3(x,h+cota(...t.origen),z)
  const dir=new T.Vector3(Math.sin(t.rumbo),-Math.tan(t.inclinacion),-Math.cos(t.rumbo)).normalize()
  const hit=v=>new T.Raycaster(o,v,.03,60).intersectObject(g,true)[0]
  const r=hit(dir)
  assert.ok(r&&r.distance>6&&r.distance<14)
  const w=i?640:1000,l=i?853:750
  const c=new T.PerspectiveCamera(t.campo,w/l,.04,70)
  c.position.copy(o);c.lookAt(o.clone().add(dir));c.updateMatrixWorld()
  let error=0
  for(const [u,v,y,U,V] of controles[i]){
   const p=punto(u,v,y).project(c)
   const e=Math.hypot(w*(p.x+1)/2-U,l*(1-p.y)/2-V)
   assert.ok(e<20)
   error+=e*e
  }
  const rms=Math.sqrt(error/controles[i].length)
  assert.ok(rms<8.6)
  if(detalle){
   const grabado=punto(3.26,-.974,2.716)
   for(const [pos,nombre] of [[grabado,'Paños de fachada'],[punto(5.93,-.935,2.728),'Paños de fachada'],[punto(1.296,-1,2.662),'Cristal claro']]){
    const ro=hit(pos.clone().sub(o).normalize())
    assert.equal(ro.object.name,nombre)
    assert.ok(ro.point.distanceTo(pos)<.02)
   }
   for(const aspecto of [390/844,16/9]){
    const campo=Math.max(t.campo,Math.min(105,360/Math.PI*Math.atan(t.encuadre/aspecto)))
    const cam=new T.PerspectiveCamera(campo,aspecto,.04,70)
    cam.position.copy(o);cam.lookAt(o.clone().add(dir));cam.updateMatrixWorld()
    const p=grabado.clone().project(cam)
    assert.ok(Math.max(Math.abs(p.x),Math.abs(p.y))<.96&&p.z<1)
   }
  }
  console.log('Luxor',t.vista,n,'instancias',controles[i].length,'marcas',rms.toFixed(2),'px RMS')
 }
}
