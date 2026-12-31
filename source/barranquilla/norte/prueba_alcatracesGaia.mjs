// Desde la raíz, node source/barranquilla/norte/prueba_alcatracesGaia.mjs
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../../../dist/three.module.min.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
import {alamedaCasas} from '../../../dist/barranquilla/alamedaCasas.js'
import {villaGaia} from '../../../dist/barranquilla/villaGaia.js'
import {villaMas} from '../../../dist/barranquilla/villaMas.js'
instalarTerreno(JSON.parse(gunzipSync(readFileSync(new URL('../../../dist/barranquilla/datos/terreno.bin',import.meta.url)))))
const {Vector3,Raycaster,PerspectiveCamera}=T
// Inicio de la prueba

globalThis.document={createElement:()=>({getContext:()=>new Proxy({
 measureText:t=>({width:String(t).length*10}),createRadialGradient:()=>({addColorStop(){}}),createLinearGradient:()=>({addColorStop(){}})
},{get:(obj,k)=>obj[k]??(()=>{})})})}


const alcatraces=alamedaCasas.find(q=>q.id==='villa-alcatraces')
const sofia=alamedaCasas.find(q=>q.id==='villa-sofia-98b')
const [gaia]=villaGaia,[sunset]=villaMas
// Coordenadas de los tres modelos. Últimas dos columnas en la vista
// 516762184 de la galería de Sunset View, 512 por 512 píxeles.
const alturasGaia=[
 [-17.638,31.1,-10.658,233,92],[-13.36,31.087,12.24,285,78],[-9.54,31.087,11.882,317,78],
 [-8.178,31.087,11.563,334,78],[-4.09,31.087,10.79,361,78],[.34,31.087,10.431,405,78],
 [3.8,31.087,10.497,431,78],[7.32,31.087,10.733,463,78],[10.475,31.087,11.307,490,78],
 [-9.283,27.406,11.54,321,124],[-9.283,18.236,11.54,321,207],
 [-9.283,12.056,11.54,321,263],[-6.815,34.055,1.435,330,65],[7.756,34.055,1.437,438,59],
 [-11.421,27.81,12.591,298,114],[-6.185,27.81,11.321,345,114]]
const corta=[
 [1.654,15.445,-2.942,355,284],[5.446,15.445,-2.942,293,278],[1.765,12.596,-3.75,346,338],
 [-3.971,10.787,-4.167,396,367],[-8.283,10.711,-4.132,449,377],
 [-9.946,10.787,-3.142,490,381]]
const larga=[
 [-15.466,12.681,-6.10,311,345],[-7.391,12.685,-6.10,221,362],
 [-3.271,12.683,-6.1,166,364],[3.974,12.686,-6.10,41,388],
 [2.681,11.286,-5.655,71,405],[-8.304,11.203,-5.65,226,375]]
const agrupar=(marcas,[x,z,a])=>marcas.map(([u,h,v,i,j])=>[
 new Vector3(x+Math.cos(a)*u+Math.sin(a)*v,cota(x,z)+h,z-Math.sin(a)*u+Math.cos(a)*v),i,j])
const grupos=[
 [gaia,agrupar(alturasGaia,[-3346.4,-997.45,-2.81])],
 [alcatraces,agrupar(corta,[-3357.9,-1040.2,-.463])],
 [alcatraces,agrupar(larga,[-3342.4,-1058,1.117])]]
for(const cerca of [true,false]){
 const g=new T.Group()
 for(const q of [alcatraces,gaia,sunset,sofia]){
  let n=0
  for(let j=-5;j<=-4;j++){
   const d=tallerUrbano(-14,j,cerca)
   q.dibujar(d)
   const a=d.terminar()
   a.name=q.id
   g.add(a)
   for(const child of a.children){
    if(!child.isInstancedMesh)continue
    assert.ok(child.instanceMatrix.array.every(Number.isFinite))
    assert.ok(child.geometry.attributes.position.array.every(Number.isFinite))
    n+=child.count
   }
  }
  assert.ok(n>0&&n<2400)
  console.log(cerca,q.id,n)
 }
 g.updateMatrixWorld(true)
 for(const t of [...alcatraces.perspectivas,...gaia.perspectivas]){
  const vista=(a=1)=>{
   const campo=Math.max(t.campo+12*Math.max(0,1-a),Math.min(105,360/Math.PI*Math.atan((t.encuadre||0)/a)))
   const cam=new PerspectiveCamera(campo,a,.01,170)
   cam.position.set(t.ojo[0],cota(...t.origen)+t.ojo[1],t.ojo[2])
   cam.rotation.set(-t.inclinacion,-t.rumbo,0,'YXZ')
   cam.updateMatrixWorld()
   return cam
  }
  const foto=vista(),vertical=vista(390/844),apaisada=vista(16/9)
  const ver=(x,y)=>{
   const r=new Raycaster()
   r.setFromCamera({x,y},foto)
   return r.intersectObject(g,true)[0]
  }
  const centro=ver(0,0)
  assert.equal(centro?.object.parent.name,t.vista==='parasoles'?alcatraces.id:gaia.id)
  assert.ok(centro.distance>3&&centro.distance<115)
  if(t.vista!=='con-gaia')continue
  for(const [q,objetivos] of grupos){
   let s=0
   for(const [p,i,j] of objetivos){
    const k=p.clone().project(foto),r=ver(k.x,k.y)
    assert.equal(r?.object.parent.name,q.id)
    assert.ok(Math.abs(r.distance-p.distanceTo(foto.position))<.45,q.id+' · '+[i,j])
    for(const cam of [vertical,apaisada]){
     const z=p.clone().project(cam)
     assert.ok(Math.abs(z.x)<1&&Math.abs(z.y)<1,q.id+' · encuadre '+[i,j])
    }
    s+=((1+k.x)*256-i)**2+((1-k.y)*256-j)**2
   }
   const rms=Math.sqrt(s/objetivos.length)
   assert.ok(rms<(q===gaia?12.5:12),q.id)
   console.log(q.id,objetivos.length,'marcas',rms.toFixed(2),'px RMS')
  }
 }
}
