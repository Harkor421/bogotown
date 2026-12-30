// Comprobación de la fachada de la 110 y de las dos siluetas desde La Ría.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../../../dist/three.module.min.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
import {ocupa} from '../../../dist/barranquilla/huellas.js'
import {villaIsabella} from '../../../dist/barranquilla/villaIsabella.js'

const url=new URL('../../../dist/barranquilla/datos/terreno.bin',import.meta.url)
instalarTerreno(JSON.parse(gunzipSync(readFileSync(url))))
globalThis.document={createElement:()=>({getContext:()=>new Proxy({},{get:(o,k)=>o[k]??(()=>{})})})}

function proyectar([x,z,y,a,t,f,cx,cy,k],X,Z,Y){
 const {sin,cos}=Math
 const dx=X-x,dz=Z-z,dy=Y-y
 const r=dx*cos(a)+dz*sin(a),d=dx*sin(a)-dz*cos(a)
 const q=dy*cos(t)+d*sin(t),w=d*cos(t)-dy*sin(t)
 return [cx+f*(r*cos(k)+q*sin(k))/w,cy+f*(r*sin(k)-q*cos(k))/w]
}
const toma1=[-4110.8,-1180.1,97.78,-.099,-.04,404,500,375,.034]
const toma2=[-4108.26,-1180.32,99.12,-.3406,.17127,237.89,277.5,208,.04535]
const planta=[-4226.3,-1544.6,-4243,-1551.5,-4251.2,-1532.1,-4234.5,-1525.1]
const [q]=villaIsabella
assert.equal(q.ocultar.length,1)
assert.ok(ocupa(planta,...q.ocultar[0],.024))
assert.ok(!ocupa(planta,q.x,q.z,.71))
const piso=cota(...q.ocultar[0]),ojo=new T.Vector3(q.x,cota(q.x,q.z)+1.65,q.z)

// La segunda foto tiene una deriva horizontal común a los dos edificios.
// Se compara la separación entre sus centros y se ensaya la huella 804.
for(const [cam,observado] of [[toma1,33],[toma2,19]]){
 const [lemans]=proyectar(cam,-4175.6,-1428.4,72.14)
 const [elegida]=proyectar(cam,...q.ocultar[0],piso+q.pisosJuego*3.12)
 const [vecina]=proyectar(cam,-4246.8,-1519.1,cota(-4246.8,-1519.1)+q.pisosJuego*3.12)
 assert.ok(Math.abs(lemans-elegida-observado)<4)
 assert.ok(Math.abs(lemans-vecina-observado)>8)
}
let anteriores=0
for(const detalle of [false,true]){
 const piezas=[],paneles=[]
 // El límite z = -1536 corta la planta en dos celdas.
 for(const j of [-7,-6]){
  const taller=tallerUrbano(-17,j,detalle)
  q.dibujar(taller)
  for(const m of taller.terminar().children){
   if(m.isInstancedMesh)piezas.push(m)
   else if(m.userData.rotulos)paneles.push(m)
  }
 }
 let n=0,arriba=-Infinity,iz=Infinity,de=-Infinity,techo=Infinity
 const m=new T.Matrix4(),v=new T.Vector3()
 for(const p of piezas){
  assert.ok(p.instanceMatrix.array.every(Number.isFinite))
  assert.ok(p.instanceColor.array.every(Number.isFinite))
  n+=p.count
  for(let j=0;j<p.count;j++){
   p.getMatrixAt(j,m)
   for(const u of [-.5,.5])for(const w of [-.5,.5]){
    v.set(u,.5,w).applyMatrix4(m)
    arriba=Math.max(arriba,v.y-piso)
    if(v.y-piso<30)continue
    const [x,y]=proyectar(toma1,v.x,v.z,v.y)
    iz=Math.min(iz,x)
    de=Math.max(de,x)
    techo=Math.min(techo,y)
   }
  }
 }
 assert.ok(n>anteriores&&n<1400)
 anteriores=n
 assert.ok(Math.abs(arriba-q.alturaJuego)<.002)
 assert.ok(Math.abs(iz-390)<9&&Math.abs(de-418)<9&&Math.abs(techo-385)<5)
 for(const angulo of [0,.082,.21,-q.elevacion,.57]){
  const dir=new T.Vector3(Math.sin(q.a),Math.tan(angulo),-Math.cos(q.a)).normalize()
  const impacto=new T.Raycaster(ojo,dir,.1,75).intersectObjects(piezas,false)[0]
  assert.ok(impacto&&impacto.distance>14&&impacto.distance<33)
 }
 assert.equal(paneles.length,detalle?1:0)
 if(detalle){
  const p=paneles[0].geometry.attributes.position
  assert.ok(p.array.every(Number.isFinite))
  const dir=new T.Vector3().fromBufferAttribute(p,0)
   .add(v.fromBufferAttribute(p,2)).multiplyScalar(.5).sub(ojo)
  const l=dir.length()
  assert.ok(Math.cos(Math.atan2(dir.x,-dir.z)-q.a)>Math.cos(Math.PI/9))
  assert.ok(Math.abs(Math.asin(dir.y/l)+q.elevacion)<21*Math.PI/180)
  assert.equal(new T.Raycaster(ojo,dir.normalize(),.1,l-.005).intersectObjects(piezas,false).length,0)
 }
 console.log(q.id,detalle?'cerca':'medio',n,'instancias',iz.toFixed(1),de.toFixed(1),techo.toFixed(1),'px')
}
