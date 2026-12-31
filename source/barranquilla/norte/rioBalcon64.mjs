// node source/barranquilla/norte/rioBalcon64.mjs
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../../../dist/three.module.min.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
import {rioBalcon64} from '../../../dist/barranquilla/rioBalcon64.js'
import {rioFachadas} from '../../../dist/barranquilla/rioFachadas.js'
import {rioRivera} from '../../../dist/barranquilla/rioRivera.js'
import {rioEscalones64C} from '../../../dist/barranquilla/rioEscalones64C.js'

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

const torre=rioFachadas.find(q=>q.id==='riomar-monza')
const amarillo=rioRivera.find(q=>q.id==='riomar-amarillo-64c')
assert.equal(rioBalcon64.length,3)
assert.ok(torre&&amarillo)
const objs=[...rioBalcon64,torre,amarillo,...rioEscalones64C]
for(const detalle of [false,true]){
 const g=new T.Group()
 let n=0
 for(const q of objs){
  const modelo=new T.Group()
  modelo.name=q.id
  for(let i=-9;i<=-7;i++)for(let j=-9;j<=-7;j++){
   const d=tallerUrbano(i,j,detalle)
   q.dibujar(d)
   const patch=d.terminar()
   for(const m of [...patch.children]){
    if(rioBalcon64.includes(q))n+=m.count||0
    if(m.instanceMatrix)assert.ok(m.instanceMatrix.array.every(Number.isFinite))
    for(const a of Object.values(m.geometry.attributes))assert.ok(a.array.every(Number.isFinite))
    modelo.add(m)
   }
  }
  g.add(modelo)
 }
 g.updateMatrixWorld(true)
 let vistas=0
 for(const q of rioBalcon64){
  const inicio={vista:'acera',rumbo:q.a,inclinacion:q.elevacion,origen:[q.x,q.z],ojo:[q.x,1.65,q.z],campo:60}
  for(const v of [inicio,...q.perspectivas]){
   const [x,h,z]=v.ojo,o=new T.Vector3(x,cota(...v.origen)+h,z)
   const dir=new T.Vector3(Math.sin(v.rumbo),-Math.tan(v.inclinacion),-Math.cos(v.rumbo)).normalize()
   const hit=e=>new T.Raycaster(o,e,.035,180).intersectObject(g,true)[0]
   const r=hit(dir)
   if(v.vista!=='monza'){
    assert.equal(r?.object.parent.name,q.id,q.id+' · '+v.vista)
    assert.ok(r.distance>1)
   }else{
    const a=-.701,C=Math.cos(a),S=Math.sin(a)
    const O=[-1917.1,-1908.3],P=cota(...O)
    const puntos=[[-6.34,9.922,6.27,166,485],[-2.07,9.922,6.27,274,484],[2.164,9.68,6.27,372,492],[6.071,9.68,6.27,493,495],[-6.319,10.048,3.17,168,576],[-2.097,10.048,3.17,271,577],[2.114,9.847,3.17,375,588],[5.72,9.847,3.17,478,591],[0.09,10.173,3.029,319,585],[0.155,9.47,4.999,320,507],[0.134,2.299,6.83,316,414],[-0.138,-6.751,7.485,308,364],[-5.9,-8.751,6.239,206,383],[6.45,-9.487,6.245,396,386]]
    const camera=new T.PerspectiveCamera(v.campo,1,.03,420)
    camera.position.copy(o);camera.lookAt(o.clone().add(dir));camera.updateMatrixWorld(true)
    let suma=0,alcanzados=0
    function marca(t,U,V){
     const p=t.clone().project(camera)
     const e=Math.hypot(320*(1+p.x)-U,320*(1-p.y)-V)
     assert.ok(e<33)
     suma+=e*e
     const h=hit(t.clone().sub(o).normalize())
     return h
    }
    for(const [u,w,y,U,V] of puntos){
     const t=new T.Vector3(O[0]+C*u+S*w,P+y,O[1]-S*u+C*w)
     const h=marca(t,U,V)
     if(h?.object.parent.name===q.id)alcanzados++
    }
    // La posición del bloque amarillo se usa como referencia adicional,
    // sin asociar ninguna de sus ventanas a las casas de primer plano.
    for(const [u,w,y,U,V] of [[-5,-95.3,74.203,323,284],[15.9,-101.4,74.203,496,287],[3.65,-104.77,76.1,410,265]]){
     const t=new T.Vector3(-1941.8+Math.cos(.81)*u-Math.sin(.81)*w,y,-1872.1+Math.sin(.81)*u+Math.cos(.81)*w)
     marca(t,U,V)
    }
    const rms=Math.sqrt(suma/17)
    assert.ok(rms<16)
    assert.ok(alcanzados>=13)
    console.log('Monza · 17 marcas',rms.toFixed(2),'px RMS',alcanzados,'rayos de 14')
   }
   vistas++
  }
 }
 assert.equal(vistas,9)
 assert.ok(n>70&&n<(detalle?250:95))
 console.log(detalle?'cerca':'media',n,vistas)
}
