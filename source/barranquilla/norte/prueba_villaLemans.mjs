// Comprobación aislada. No requiere red ni navegador.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../../../dist/three.module.min.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
import {ocupa} from '../../../dist/barranquilla/huellas.js'
import {villaLemans} from '../../../dist/barranquilla/villaLemans.js'

const url=new URL('../../../dist/barranquilla/datos/terreno.bin',import.meta.url)
instalarTerreno(JSON.parse(gunzipSync(readFileSync(url))))

// Proyección aproximada de la foto de La Ría, 1000 por 750 píxeles.
// Las posiciones y la incertidumbre se describen en villaLemans.md.
function proyectar({x,y,z}){
 const {sin,cos}=Math
 const dx=x+4110.8,dz=z+1180.1,dy=y-97.78,a=-.099,t=-.04,k=.034
 const r=dx*cos(a)+dz*sin(a),d=dx*sin(a)-dz*cos(a)
 const q=dy*cos(t)+d*sin(t),w=d*cos(t)-dy*sin(t)
 return [500+404*(r*cos(k)+q*sin(k))/w,375+404*(r*sin(k)-q*cos(k))/w]
}

const planta=[-4189.5,-1426.1,-4168.4,-1416.4,-4161.7,-1430.8,-4182.8,-1440.5]
const [q]=villaLemans
assert.equal(q.ocultar.length,1)
assert.ok(ocupa(planta,...q.ocultar[0],.024))
assert.ok(!ocupa(planta,q.x,q.z,.71))
const piso=cota(...q.ocultar[0]),ojo=new T.Vector3(q.x,cota(q.x,q.z)+1.65,q.z)
let anteriores=0
for(const detalle of [false,true]){
 const taller=tallerUrbano(-17,-6,detalle)
 q.dibujar(taller)
 const piezas=taller.terminar().children
 let n=0,arriba=-Infinity,iz=Infinity,de=-Infinity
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
    const [x]=proyectar(v)
    iz=Math.min(iz,x)
    de=Math.max(de,x)
   }
  }
 }
 assert.ok(n>anteriores&&n<900)
 anteriores=n
 assert.ok(Math.abs(arriba-q.alturaJuego)<.002)
 assert.ok(Math.abs(iz-416)<9&&Math.abs(de-458)<9)
 for(const angulo of [0,.082,.21,-q.elevacion,.57]){
  const dir=new T.Vector3(Math.sin(q.a),Math.tan(angulo),-Math.cos(q.a)).normalize()
  const impacto=new T.Raycaster(ojo,dir,.1,75).intersectObjects(piezas,false)[0]
  assert.ok(impacto&&impacto.distance>19&&impacto.distance<33)
 }
 console.log(q.id,detalle?'cerca':'medio',n,'instancias',iz.toFixed(1),de.toFixed(1),'px')
}
