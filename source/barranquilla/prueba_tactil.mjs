import assert from 'node:assert/strict'
import {crearTactil} from '../../dist/barranquilla/tactil.js'

// Un dedo en el acelerador no puede soltar el del volante ni bloquear la cámara.
function control(tecla){
 const atributos=new Map,ids=new Set
 return {dataset:{tecla},style:{},classList:{add(){},remove(){}},
  querySelector(s){return s==='i'?centro:this},
  setAttribute(n,v){atributos.set(n,v)},getAttribute:n=>atributos.get(n),
  getBoundingClientRect:()=>({left:0,top:0,width:100,height:100}),
  setPointerCapture:id=>ids.add(id),hasPointerCapture:id=>ids.has(id),releasePointerCapture:id=>ids.delete(id),
  gesto(type,pointerId,clientX=50,clientY=50){
   this['on'+type]({type,pointerId,button:0,currentTarget:this,clientX,clientY,preventDefault(){}})
  }}
}
const inicial={document:globalThis.document,addEventListener:globalThis.addEventListener}
const centro=control(),t=control(),pad=control(),vista=control()
const mano=control('Space'),freno=control('KeyS'),gas=control('KeyW')
const p={tipo:'auto'},k={KeyS:0},eventos={}
t.querySelectorAll=()=>[mano,freno,gas]
globalThis.document={querySelector:s=>s==='#pad'?pad:t}
globalThis.addEventListener=(n,fn)=>eventos[n]=fn
let giro=0,pausa=false
try{
 const mando=crearTactil(k,p,vista,x=>giro+=x,()=>pausa)
 pad.gesto('pointerdown',3,96);gas.gesto('pointerdown',4)
 vista.gesto('pointerdown',8);vista.gesto('pointermove',8,80,41)
 assert.equal(giro,30)
 assert.equal(mando.leer().KeyD,1);assert.equal(mando.leer().KeyW,1)
 gas.gesto('pointerdown',6);gas.gesto('pointerup',6);assert.equal(mando.leer().KeyW,1)
 gas.gesto('pointercancel',4);assert.equal(mando.leer().KeyW,0)
 assert.equal(mando.leer().KeyD,1)
 k.KeyW=1;eventos.orientationchange();assert.equal(mando.leer(),k);assert.equal(k.KeyW,1)
 k.KeyW=0;p.tipo='pie';pad.gesto('pointerdown',9,50,5);mano.gesto('pointerdown',10)
 assert.ok(freno.hidden)
 assert.ok(mando.leer().Space);assert.equal(mando.leer().ShiftLeft,1)
 pausa=true;assert.equal(mando.leer(),k);pausa=false
 p.tipo='avion';pad.gesto('pointerdown',11,50,2)
 assert.equal(mando.leer().KeyQ,1);assert.equal(freno.hidden,false)
 pad.gesto('pointermove',11,50,99);assert.equal(mando.leer().KeyZ,1)
 pad.gesto('lostpointercapture',11);assert.equal(mando.leer(),k)
}finally{
 for(const [n,v] of Object.entries(inicial))if(v===undefined)delete globalThis[n];else globalThis[n]=v
}
