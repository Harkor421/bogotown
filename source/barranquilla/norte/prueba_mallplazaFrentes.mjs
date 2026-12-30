// Ensayo de la calle 99, la carrera 55 y el enlace con Buenavista II.
import assert from 'node:assert/strict'
import * as T from '../../../dist/three.module.min.js'
import {mover} from '../../../dist/barranquilla/dinamica.js'
import {mallplaza,vistasMallplaza,accesoMallplaza,pasarela} from '../../../dist/barranquilla/mallplaza.js'
import {ambientar} from '../../../dist/barranquilla/interiores.js'
import {buenavista} from '../../../dist/barranquilla/buenavista.js'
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

const centro=mallplaza(T),vecino=buenavista(T)
const bloquea=centro.userData.bloqueo
const acceso={id:'mallplaza',x:-2979,z:-1581.3}
const q=accesoMallplaza(acceso,'puente')
assert.equal(accesoMallplaza(acceso,'inexistente'),acceso)
const recorrido={...acceso,recorrer:true}
assert.equal(accesoMallplaza(recorrido,'bulevar'),recorrido)
assert.equal(q.perspectivas,vistasMallplaza)
assert.ok(q.aPie&&!bloquea(q.x,q.z,1.2,0))
assert.ok(!bloquea(-3071.8,-1632.44,1,0))
assert.ok(bloquea(-3071.8,-1632.44,1,12))
let total=0
for(const t of centro.children){
 const g=t.geometry
 const p=g.getAttribute('position')
 for(const a of Object.values(g.attributes)){
  assert.equal(a.count,p.count)
  assert.ok(a.array.every(Number.isFinite))
 }
 total+=g.index.count/3
}
ambientar(T,centro,'mallplaza')
const grupo=new T.Group()
grupo.add(centro,vecino)
grupo.updateMatrixWorld()
for(const n of [0,1,0]){
 centro.userData.iluminar(n)
 for(const m of centro.children)if(m.isMesh)assert.ok(Number.isFinite(m.material.emissiveIntensity))
}
const testigos={portal:'piedra',bulevar:'jardin',vitrinas:'piedra',puente:'base'}
assert.equal(vistasMallplaza.length,4)
assert.ok(total<8400)
for(const v of vistasMallplaza){
 const o=new T.Vector3(...v.ojo)
 const dir=new T.Vector3(Math.sin(v.rumbo),-Math.tan(v.inclinacion),-Math.cos(v.rumbo)).normalize()
 const rayo=new T.Raycaster(o,dir,.02,200)
 const impacto=rayo.intersectObject(grupo,true)[0]
 assert.ok(impacto&&impacto.distance>31,v.vista)
 assert.equal(impacto.object.name,'Mallplaza Buenavista · '+testigos[v.vista])
}
console.log('Mallplaza',total,'triángulos')
// Foto de Emoción Visual, 690 × 517. Dos ejes salen del giro de la fachada.
const calle=(u,y,v)=>new T.Vector3(-3001.8+(42.9*u+63.7*v)/Math.hypot(42.9,63.7),y,-1641.7+(42.9*v-63.7*u)/Math.hypot(42.9,63.7))
const lado=(u,y,v)=>new T.Vector3(-2958.9+(-180.1*u+83.3*v)/Math.hypot(180.1,83.3),y,-1705.4+(-83.3*u-180.1*v)/Math.hypot(180.1,83.3))
const v=vistasMallplaza[0]
const ojo=new T.Vector3(...v.ojo)
const cam=new T.PerspectiveCamera(v.campo,690/517,.03,200)
cam.position.copy(ojo)
cam.rotation.order='YXZ';cam.rotation.y=-v.rumbo;cam.rotation.x=-v.inclinacion
cam.updateMatrixWorld()
let suma=0,n=0
for(const [p,X,Y] of [
 [calle(0,25.82,.986),98,207],[calle(0,16.28,.986),89,277],
 [calle(43.49,25.82,.986),213,154],[calle(43.49,16.28,.986),205,243],
 [calle(50.01,24.1,2.868),218,155],
 [calle(55.51,23.22,1.84),247,141],[calle(55.51,4.31,1.84),247,324],
 [calle(78.241,23.22,1.84),409,31],[calle(78.241,4.31,1.84),421,329],
 [lado(9.968,23.22,1.132),506,98],[lado(9.968,4.31,1.132),525,317],
 [calle(59.332,19.241,1.84),263,171],[calle(59.332,6.019,1.84),261,323],
 [calle(70.94,19.241,1.84),338,131],[calle(70.94,6.019,1.84),336,313],
 [calle(37.58,21.16,1.239),183,201]
]){
 const P=p.clone().project(cam)
 const error=Math.hypot(345*(1+P.x)-X,258.5*(1-P.y)-Y)

 assert.ok(error<20,'Referencia de esquina '+n)
 suma+=error*error
 n++
}
assert.ok(Math.sqrt(suma/n)<10)
console.log('Portal de la calle 99',n,'puntos,',Math.sqrt(suma/n).toFixed(2),'px RMS')

// Visibilidad de los puntos centrales, con las fachadas y el puente cargados.
const carteles=grupo.getObjectByName('Mallplaza Buenavista · avisos').geometry.attributes.position
const puntos=[]
for(let i=0;i<carteles.count;i+=4){
 const p=new T.Vector3()
 for(let j=0;j<4;j++)p.add(new T.Vector3().fromBufferAttribute(carteles,i+j))
 puntos.push(p.multiplyScalar(.25))
}
assert.equal(puntos.length,8)
const visibles=[[0,1,2,5],[5],[1,2],[6,7]]
for(const [i,o] of vistasMallplaza.entries()){
 const O=new T.Vector3(...o.ojo),c=new T.PerspectiveCamera(o.campo,690/517,.05,220)
 c.rotation.order='YXZ';c.rotation.y=-o.rumbo;c.rotation.x=-o.inclinacion
 c.position.copy(O);c.updateMatrixWorld()
 for(const [j,p] of puntos.entries()){
  const dir=p.clone().sub(O),l=dir.length()
  const v=p.clone().project(c)
  if(visibles[i].includes(j)){
   assert.ok(v.z>0&&v.z<1&&Math.abs(v.x)<1&&Math.abs(v.y)<1,o.vista)
   const g=new T.Raycaster(O,dir.normalize(),.05,l-.004).intersectObject(grupo,true)[0]
   assert.ok(!g,o.vista+' rótulo '+j)
  }
 }
}

// Cinco estaciones en la curva, desde el extremo de Buenavista II.
for(const [x,z] of [[-3072.625,-1626.197],[-3072.03,-1631],[-3071.3,-1641],[-3068.2,-1651],[-3061,-1661]]){
 for(const signo of [-1,1]){
  const g=new T.Raycaster(new T.Vector3(x,11.031,z),new T.Vector3(0,signo,0),.05,15).intersectObject(grupo,true)[0]
  assert.ok(g&&Math.abs(g.point.y-(signo<0?9.38:14.702))<.001)
 }
}
const portal=calle(49.77,1.7,5.319)
assert.ok(!bloquea(portal.x,portal.z,2.8,0))
const puerta=calle(49.77,1.7,1.39)
assert.ok(bloquea(puerta.x,puerta.z,.05,0))
for(const [u,v] of [[33,1.7],[66,.48],[93,1.45]]){
 const a=lado(u,1.02,v)
 assert.ok(bloquea(a.x,a.z,.05,15)&&!bloquea(a.x,a.z,.05,1.7))
}
const interior=centro.userData.interior
assert.ok(centro.userData.dentro(interior.x,interior.z))
assert.ok(!centro.userData.bloqueo(interior.x,interior.z,.6,0))
console.log('Cuatro vistas, nueve lecturas de rótulos, pasarela y acceso interior')

// El motor de movimiento es el mismo que utiliza el joystick. Se comprueba
// que al salir de una tienda la visita no herede la rasante del tráfico.
const curva=[[-3072.625,-1626.197],[-3072.03,-1631],[-3071.3,-1641],
 [-3068.2,-1651],[-3064.11,-1658],[-3060.37,-1664.288]]
function jugador(origen){
 return {...pasarela.acceso(origen),tipo:'pie',v:0,piso:0,y:0,salto:0,suelo:pasarela.suelo}
}
const libre={choque:()=>false}
let recorridoTotal=0
for(const ida of [true,false]){
 const salida=ida?'buenavista':'mallplaza',fin=ida?'mallplaza':'buenavista'
 const p=jugador(salida)
 const puntos=ida?curva:[...curva].reverse()
 const dt=1/65
 assert.equal(pasarela.salida(p),salida)
 for(const [X,Z] of puntos.slice(1)){
  const d=Math.hypot(X-p.x,Z-p.z)
  const rumbo=Math.atan2(X-p.x,p.z-Z)
  const avance=ida?1:.7
  for(let j=0;j<Math.round(d/(dt*3.25*avance));j++){
   p.a=rumbo
   const antes=[p.x,p.z]
   mover(p,dt,{KeyW:avance},pasarela,libre,()=>{})
   recorridoTotal+=Math.hypot(p.x-antes[0],p.z-antes[1])
   assert.ok(!pasarela.bloqueo(p.x,p.z,.33))
   assert.equal(p.piso,0)
   if(j%13===0){
    const ojo=new T.Vector3(p.x,pasarela.altura+1.6,p.z)
    const piso=new T.Raycaster(ojo,new T.Vector3(0,-1,0),.02,2.2).intersectObject(grupo,true)[0]
    assert.ok(piso&&Math.abs(piso.distance-1.6)<.002,'Piso interrumpido')
    const frente=new T.Raycaster(ojo,new T.Vector3(Math.sin(rumbo),0,-Math.cos(rumbo)),.02,.72)
    assert.ok(!frente.intersectObject(grupo,true)[0],'Paño dentro de la zona de paso')
   }
  }
  assert.ok(Math.hypot(p.x-X,p.z-Z)<.05,'Cruce interrumpido')
 }
 assert.equal(pasarela.salida(p),fin)
 for(let k=0;k<24;k++){
  const q=jugador(salida)
  q.a=k*Math.PI/12
  for(let j=0;j<225;j++){
   mover(q,dt,{KeyW:1,ShiftLeft:1,Space:j===8},pasarela,libre,()=>{})
   assert.ok(!pasarela.bloqueo(q.x,q.z,.33),'Atravesó la baranda')
  }
 }
}
assert.ok(recorridoTotal>80)
console.log('Dos cruces completos y 48 aproximaciones a las barandas',recorridoTotal)
