// Comprobación de los dos rótulos y de los casetones sobre el eje del pasillo.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../../../dist/three.module.min.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {plazaParque,dentroPlaza,pisoPlaza} from '../../../dist/barranquilla/plazaParque.js'
import {paseo99} from '../../../dist/barranquilla/paseo99.js'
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
const {sin,cos,atan2,abs}=Math
const a=atan2(-.8344,-.551),p=(u,v)=>[-2864.1+cos(a)*u+sin(a)*v,-1746-sin(a)*u+cos(a)*v]
const q=plazaParque[0],o=p(85,0),base=cota(...o)
let h
for(let i=0;i<=600;i++){
 const [x,z]=p(85.55,19-i*.08)
 assert.ok(q.solidos.every(b=>!ocupa(b,x,z,.71)),'obstruido '+i)
 const y=cota(x,z)+pisoPlaza(x,z)
 if(i)assert.ok(abs(y-h)<.18)
 h=y
}
assert.ok(dentroPlaza(...p(85.55,-10)))
const grupo=new T.Group(),letreros=[]
let total=0
for(let i=-13;i<=-11;i++)for(let j=-8;j<=-6;j++){
 const d=tallerUrbano(i,j,true),anotar=d.panel
 d.panel=(...t)=>{
  const [u,y,v,r,w,l,id]=t,[x,z]=p(u,v)
  if(Math.floor(x/256)===i&&Math.floor(z/256)===j)
   letreros.push({id,u,v,w,l,p:new T.Vector3(x,y+cota(...p(0,0)),z)})
  anotar(...t)
 }
 q.dibujar(d)
 const g=d.terminar()
 const calle=tallerUrbano(i,j,true)
 paseo99[0].dibujar(calle)
 grupo.add(calle.terminar())
 grupo.add(g)
 for(const b of g.children)if(b.isInstancedMesh){
  assert.ok(b.instanceMatrix.array.every(Number.isFinite))
  total+=b.count
 }
}
grupo.updateMatrixWorld()
const plaza=letreros.find(t=>t.id==='plaza')
const juego=letreros.find(t=>t.id==='Zamba')
const celosia=letreros.find(t=>t.id==='celosia'&&abs(t.u-plaza.u)<.1)
assert.equal(letreros.filter(t=>t.id==='Zamba').length,1)
assert.ok(abs(plaza.u-juego.u)<.02)
const optica=letreros.filter(t=>t.id==='Yepes Porto')
assert.equal(optica.length,2)
assert.ok(optica[0].u<plaza.u&&optica[1].u<plaza.u)
const interior=optica.find(t=>t.v< -5)
const entrada=q.perspectivas.find(t=>t.vista==='entrada')
for(const v of q.perspectivas){
 const [x,y,z]=v.ojo,ojo=new T.Vector3(x,y+base,z)
 assert.ok(q.solidos.every(b=>!ocupa(b,x,z,.71)),v.vista)
 const dir=new T.Vector3(sin(v.rumbo),-Math.tan(v.inclinacion),-cos(v.rumbo)).normalize()
 const g=new T.Raycaster(ojo,dir,.03,67).intersectObject(grupo,true)[0]
 assert.ok(g&&g.distance>4,v.vista)
 if(v.vista==='pasillo')assert.equal(g.object.name,'Paños de fachada')
 for(const t of v===entrada?[plaza,juego,...optica]:[interior]){
  const b=t.p.clone().sub(ojo),l=b.length()
  assert.ok(!new T.Raycaster(ojo,b.normalize(),.05,l-.005).intersectObject(grupo,true).length,t.id)
 }
}
const cam=new T.PerspectiveCamera(entrada.campo,1,.03,80)
const [X,Y,Z]=entrada.ojo
cam.position.set(X,base+Y,Z)
cam.rotation.order='YXZ'
cam.rotation.y=-entrada.rumbo
cam.rotation.x=-entrada.inclinacion
cam.updateMatrixWorld()
let suma=0,n=0
function comprobar(t,x,y,U,V){
 const v=t.p.clone().add(new T.Vector3(x*t.w*cos(a),y*t.l,-x*t.w*sin(a))).project(cam)
 const error=Math.hypot((1+v.x)*400-U,(1-v.y)*400-V)
 assert.ok(error<25,t.id+' '+error)
 suma+=error**2
 n++
}
comprobar(plaza,-.47,0,125,293)
comprobar(plaza,0,0,380,276)
comprobar(plaza,.47,0,638,269)
comprobar(juego,-.5,0,225,542)
comprobar(juego,0,0,399,531)
comprobar(juego,.5,0,579,515)
comprobar(celosia,-.5,.5,188,446)
comprobar(celosia,.5,.5,615,418)
comprobar(celosia,-.5,-.5,184,613)
comprobar(celosia,.5,-.5,626,586)
const rms=Math.sqrt(suma/n)
assert.ok(rms<13)
console.log('Plaza del Parque',total,'instancias, 48 m de paso,',n,'puntos,',rms.toFixed(2),'px RMS')
