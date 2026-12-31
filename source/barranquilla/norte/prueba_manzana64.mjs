import {palmasPatio} from '../../../dist/barranquilla/palmasPatio.js'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../../../dist/three.module.min.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
import {manzana64} from '../../../dist/barranquilla/manzana64.js'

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

const areas=new Map([[1301849682,749.815],[1301849683,751.725],[696277615,711.195],[1301849684,751.2],[1301849680,712.515],[1301849685,752.42],[679342346,752.545],[679342348,202.06],[679342349,108.9],[1301849681,751.465]])
function medir(o){
 const a=o.geometry.attributes.position
 let area=0
 for(let i=0;i<a.count;i+=3){
  if(a.getY(i)<0||a.getY(i+1)<0||a.getY(i+2)<0)continue
  const dx=j=>a.getX(i+j)-a.getX(i),dz=j=>a.getZ(i+j)-a.getZ(i)
  area+=Math.abs(dx(1)*dz(2)-dx(2)*dz(1))*.5
 }
 return area
}
function control(){
 const [,izq,der]=manzana64
 const v=izq.perspectivas.find(p=>p.vista==='pergola')
 const cam=new T.PerspectiveCamera(v.campo,.75,.035,240)
 const [x,y,z]=v.ojo
 cam.position.set(x,y+cota(...v.origen),z)
 cam.lookAt(x+Math.sin(v.rumbo),cam.position.y-Math.tan(v.inclinacion),z-Math.cos(v.rumbo))
 cam.rotateZ(v.alabeo)
 cam.updateMatrixWorld()
 const err=[]
 function punto([u,w],a,b,h,t,i,j){
  const m=new T.Vector3(u+b*Math.cos(a)+t*Math.sin(a),h+cota(u,w),w-b*Math.sin(a)+t*Math.cos(a)).project(cam)
  assert.ok(m.z<1&&m.z>0)
  err.push(Math.hypot((1+m.x)*384-i,(1-m.y)*512-j))
 }
 // Ángulos superiores, franjas blancas y dos filas de ventanas
 // a ambos lados del paso. Foto de la carrera 64 a 768 por 1024.
 const iz=(...p)=>punto(izq.ocultar[0],-.234281,...p)
 const de=(...p)=>punto(der.ocultar[0],.030149,...p)
 iz(22.812,31.496,9.434,402,358)
 de(-22.83,32.254,9.434,461,351)
 iz(16.982,31.596,9.934,345,371)
 de(-17.02,32.354,9.934,523,350)
 const fila1=[381,406,431,459,487,520,553,589]
 const fila2=[369,395,422,449,480,512,546,582]
 for(let j=0;j<8;j++){
  const nivel=-25.18+2.754*(8-j)+1.707
  iz(21.29,31.576+nivel,9.67,[393,393,394,395,396,397,398,399][j],fila1[j])
  de(-21.154,32.334+nivel,9.67,[475,478,480,482,486,488,491,495][j],fila2[j])
 }
 const acceso=(...p)=>punto([-2771.9,-2165.1],-.271,...p)
 acceso(-8.41,.16,.035,250,741)
 acceso(0,.16,.035,392,744)
 acceso(3.413,.16,.035,465,746)
 acceso(-16.294,6.61,.06,150,636)
 acceso(-8.975,6.61,.06,250,628)
 acceso(-.141,6.61,.06,389,620)
 acceso(7.331,6.61,.06,525,614)
 acceso(12.553,6.61,.06,634,606)
 punto([-2768.43,-2180.68],-.098,0,15.74,1.99,443,541)
 const rms=Math.sqrt(err.reduce((s,e)=>s+e*e,0)/err.length)
 console.log('Carrera 64 · puntos, RMS y máximo en píxeles',err.length,rms,Math.max(...err))
 assert.ok(rms<10&&Math.max(...err)<24,JSON.stringify(err.map(t=>+t.toFixed(2))))
}
for(const detalle of [false,true]){
 const grupo=new T.Group()
 for(const q of [...manzana64,...palmasPatio]){
  const {x,z,radio}=q
  for(let i=Math.floor((x-radio)/256);i<=Math.floor((x+radio)/256);i++)
  for(let j=Math.floor((z-radio)/256);j<=Math.floor((z+radio)/256);j++){
   const d=tallerUrbano(i,j,detalle)
   q.dibujar(d)
   grupo.add(d.terminar())
  }
 }
 grupo.updateMatrixWorld(true)
 for(const q of manzana64){
  for(const [id,[h]] of Object.entries(q.medidasPorHuella)){
   const o=grupo.getObjectByName('Patios · '+id)
   assert.ok(o&&Math.abs(medir(o)-areas.get(+id))<.001,id)
   o.geometry.computeBoundingBox()
   assert.ok(Math.abs(o.geometry.boundingBox.max.y-h)<.003,id)
  }
  for(const v of q.perspectivas){
   const [x,y,z]=v.ojo
   const a=new T.Vector3(x,y+cota(...v.origen),z)
   const e=new T.Vector3(Math.sin(v.rumbo),-Math.tan(v.inclinacion),-Math.cos(v.rumbo)).normalize()
   // Las vistas de balcón conservan el encuadre de la foto, con la
   // línea central al horizonte. Se comprueban las esquinas y el centro del agua.
   if(v.vista==='jardines'||v.vista==='piscinas'){
    const cerca=v.vista==='piscinas'
    const W=cerca?750:1000,H=cerca?1000:750
    const cam=new T.PerspectiveCamera(v.campo,W/H,.025,300)
    cam.position.copy(a)
    cam.lookAt(a.clone().add(e))
    cam.rotateZ(v.alabeo)
    cam.updateMatrixWorld()
    let error=0
    for(const [u,w,x1,y1,x2,y2] of [[8.265,-5.0335,565,473,457,579],[8.265,5.0335,646,477,574,579],[-8.265,-5.0335,546,502,499,649],[-8.265,5.0335,622,510,648,649],[0,0,591,488,541,610]]){
     const co=Math.cos(-.39342009),si=Math.sin(-.39342009)
     const agua=new T.Vector3(-2697.9463+u*co+w*si,67.58,-2240.3494-u*si+w*co)
     const pt=agua.clone().project(cam)
     const dx=W*(pt.x+1)/2-(cerca?x2:x1),dy=H*(1-pt.y)/2-(cerca?y2:y1)
     error+=dx*dx+dy*dy
     const rayo=new T.Raycaster(a,agua.clone().sub(a).normalize(),.03,150)
     const objeto=rayo.intersectObject(grupo,true)[0]
     assert.ok(objeto&&Math.abs(objeto.point.y-agua.y)<.25,v.vista+' '+JSON.stringify([u,w,objeto?.point]))
    }
    const rms=Math.sqrt(error/5)
    console.log('Esquinas de la piscina',v.vista,rms)
    assert.ok(rms<12)
    continue
   }
   const r=new T.Raycaster(a,e,.02,150).intersectObject(grupo,true)[0]
   assert.ok(r&&r.distance>1,q.id+' / '+v.vista)
  }
 }
}
control()
