// node source/barranquilla/norte/prueba_castilla51.mjs
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {Vector3,Raycaster,PerspectiveCamera} from '../../../dist/three.module.min.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
import {ocupa} from '../../../dist/barranquilla/huellas.js'
import {villaCastilla} from '../../../dist/barranquilla/villaCastilla.js'
import {castillaVieja} from '../../../dist/barranquilla/castillaVieja.js'
import {escenasJuegos51,dibujarJuegos51} from '../../../dist/barranquilla/juegos51B.js'
const leer=n=>JSON.parse(gunzipSync(readFileSync(new URL('../../../dist/barranquilla/datos/'+n+'.bin',import.meta.url))))
instalarTerreno(leer('terreno'))
// Inicio de la prueba
globalThis.document={createElement:()=>({getContext:()=>new Proxy({
 measureText:t=>({width:String(t).length*10}),createRadialGradient:()=>({addColorStop(){}}),createLinearGradient:()=>({addColorStop(){}})
},{get:(obj,k)=>obj[k]??(()=>{})})})}

const casas=castillaVieja[0],bloques=villaCastilla[0]
const v1=casas.perspectivas.find(t=>t.vista==='celosias-51')
const v2=bloques.perspectivas.find(t=>t.vista==='hacia-51')
const foto=escenasJuegos51().find(t=>t.vista==='escalera')
function camara(t,aspecto=1200/721){
 const [x,h,z]=t.ojo
 const campo=t===foto?t.campo:Math.max(t.campo+12*Math.max(0,1-aspecto),Math.min(105,360/Math.PI*Math.atan(t.encuadre/aspecto)))
 const c=new PerspectiveCamera(campo,aspecto,.01,200)
 c.position.set(x,cota(...t.origen)+h,z)
 c.rotation.set(-t.inclinacion,-t.rumbo,0,'YXZ')
 c.updateMatrixWorld(true)
 return c
}
const ref=camara(foto),ray=new Raycaster()
function centro(j){
 const a=Math.atan2(39.1,77.9),u=.342+4.063*(j+.5),c=Math.cos(a),s=Math.sin(a)
 const x=-3274.8+c*u-s*.196,z=-1207.3+s*u+c*.196
 return new Vector3(x,cota(x,z)+1.215,z)
}
const puntos=[
 ...[0,1,2].map(centro),
 ...[4.228,7.348].map(y=>{
 const c=Math.cos(.465),s=Math.sin(.465),u=-31.078,v=-14.839
 return new Vector3(-3248+c*u-s*v,cota(...bloques.ocultar[1])+y,-1163.7+s*u+c*v)
 })
]
const pix=p=>{const v=p.clone().project(ref);return [600*(1+v.x),360.5*(1-v.y)]}
// El elemento central de la tapia está detrás del tobogán en la foto.
// Se prueba su visibilidad únicamente desde la vista sobre la acera.
const marcas=[[0,294,292],[2,134,290],[3,235,231],[4,235,181]]
const rms=Math.sqrt(marcas.reduce((s,[i,u,v])=>{
 const [x,y]=pix(puntos[i])
 return s+(x-u)**2+(y-v)**2
},0)/marcas.length)
assert.ok(rms<8)
const muro=casas.solidos[1]
assert.ok(!leer('sectores').limites.some(r=>r[0]===686352095))
for(const {x,z} of [casas,...villaCastilla])assert.ok(!ocupa(muro,x,z,.55))
for(const p of puntos.slice(0,3))assert.ok(ocupa(muro,p.x,p.z,.01))
const [a,b,c,d]=muro
const ejes=[],cantidad=leer('base').n
for(let k=0;k<cantidad;k++)for(const [tipo,w,,,p] of leer('vias'+k)){
 if(!tipo)continue
 for(let i=2;i<p.length;i+=2)if(Math.hypot(p[i]*.1-a,p[i+1]*.1-b)<85)
  ejes.push([...p.slice(i-2,i+2).map(x=>x*.1),w*.05])
}
let distancia=Infinity
for(let i=0;i<=250;i++){
 const x=a+(c-a)*i/250,z=b+(d-b)*i/250
 for(const [m,n,u,v,r] of ejes){
  const l=u-m,h=v-n,t=Math.min(1,Math.max(0,(l*(x-m)+h*(z-n))/(l*l+h*h||1)))
  distancia=Math.min(distancia,Math.hypot(x-m-l*t,z-n-h*t)-r)
 }
}
assert.ok(distancia>2&&distancia<8)
console.log('Carrera 51 · error de imagen en px y distancia a calzada en m',rms,distancia)
const media=new Map()
for(const cerca of [false,true]){
 const grupos=[]
 for(const q of [casas,...villaCastilla,{id:'parque',dibujar:dibujarJuegos51}]){
  let n=0
  const cuerpos=[]
  for(const i of [-13,-12]){
   const t=tallerUrbano(i,-5,cerca)
   q.dibujar(t)
   const g=t.terminar()
   g.name=q.id
   g.updateMatrixWorld(true)
   grupos.push(g)
   for(const m of g.children)if(m.isInstancedMesh){
    cuerpos.push(m)
    assert.ok(m.instanceMatrix.array.every(Number.isFinite))
    n+=m.count
   }
  }
  if(!cerca){media.set(q,n);continue}
  if(q.id==='parque')continue
  assert.ok(media.get(q)>0&&n>media.get(q)&&n<5500)
  const ojo=new Vector3(q.x,cota(q.x,q.z)+1.65,q.z)
  assert.ok([0,.082,.21].some(y=>{
   const dir=new Vector3(Math.sin(q.a),y,-Math.cos(q.a)).normalize()
   return new Raycaster(ojo,dir,.1,95).intersectObjects(cuerpos,false).length
  }),q.id)
  console.log(q.id,media.get(q),n)
 }
 for(const [q,t] of [[casas,v1],[bloques,v2],[null,foto]]){
  const [x,h,z]=t.ojo
  assert.ok(!ocupa(muro,x,z,.55))
  if(q)assert.ok(h>0&&h<160&&Math.hypot(x-q.x,z-q.z)<q.radio&&
   Math.hypot(x-t.origen[0],z-t.origen[1])<120)
  for(const aspecto of q?[16/9,390/844]:[1200/721]){
   const cam=camara(t,aspecto)
   if(q){
    ray.setFromCamera({x:0,y:0},cam)
    assert.equal(ray.intersectObjects(grupos,true)[0]?.object.parent.name,q.id)
   }
   for(const [i,p] of puntos.entries()){
    if(i===1&&t!==v1)continue
    const k=p.clone().project(cam)
    assert.ok(Math.abs(k.x)<1&&Math.abs(k.y)<1)
    ray.setFromCamera(k,cam)
    const hit=ray.intersectObjects(grupos,true)[0]
    assert.equal(hit?.object.parent.name,i<3?casas.id:bloques.id)
    assert.ok(hit.point.distanceTo(p)<.08,t.vista+' · '+i)
   }
  }
 }
}
