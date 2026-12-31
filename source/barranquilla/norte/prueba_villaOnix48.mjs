// Desde la raíz, node source/barranquilla/norte/prueba_villaOnix48.mjs
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../../../dist/three.module.min.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
import {villaFotos} from '../../../dist/barranquilla/villaFotos.js'

instalarTerreno(JSON.parse(gunzipSync(readFileSync(new URL('../../../dist/barranquilla/datos/terreno.bin',import.meta.url)))))
const {Vector3,Raycaster,PerspectiveCamera}=T
// Inicio de la prueba

globalThis.document={createElement:()=>({getContext:()=>new Proxy({
 measureText:t=>({width:String(t).length*10}),createRadialGradient:()=>({addColorStop(){}}),createLinearGradient:()=>({addColorStop(){}})
},{get:(obj,k)=>obj[k]??(()=>{})})})}

const q=villaFotos.find(x=>x.id==='villa-onix')
const t=q.perspectivas.find(r=>r.vista==='esquina')

// Coordenadas sobre la foto de 979 × 734, con las franjas blancas originales.
const referencias=[
 [-7.2967,5.1165,0,476,571],
 [-7.2967,32.532,0,464,20],
 [-7.2967,5.1165,-1.699,432,584],
 [-7.2967,32,-1.699,438,50],
 [-1.74,5.1165,0,599,596],
 [3.4831,5.1165,0,668,609],
 [8.5238,5.1165,0,745,624],
 [-1.74,26.0259,0,546,166],
 [-5.7921,32,0.4751,488,37],
 [3.4831,32,0.4751,610,153],
 [-7.2967,6.3945,0,476,522],
 [-5.7921,6.3945,0,513,533],
 [-7.2967,9.3816,0,474,433],
 [-5.7921,9.3816,0,508,442],
 [-7.2967,12.3686,0,471,355],
 [-5.7921,12.3686,0,503,366],
 [-7.2967,15.3557,0,470,289],
 [-5.7921,15.3557,0,500,305],
 [-7.2967,18.3427,0,469,228],
 [-5.7921,18.3427,0,496,246],
 [-7.2967,21.3298,0,468,178],
 [-5.7921,21.3298,0,493,197],
 [-7.2967,24.3168,0,467,132],
 [-5.7921,24.3168,0,491,151],
 [-7.2967,27.3039,0,466,90],
 [-5.7921,27.3039,0,488,106],
 [-7.2967,30.291,0,465,56],
 [-5.7921,30.291,0,486,72],
 [-8.2173,5.8264,-2.1576,408,553],
 [-7.2967,5.8264,-2.1576,432,557],
 [-8.2173,8.8134,-2.1576,410,457],
 [-7.2967,8.8134,-2.1576,433,465],
 [-8.2173,11.8005,-2.1576,412,385],
 [-7.2967,11.8005,-2.1576,434,395],
 [-8.2173,14.7876,-2.1576,414,316],
 [-7.2967,14.7876,-2.1576,435,329],
 [-8.2173,17.7746,-2.1576,416,257],
 [-7.2967,17.7746,-2.1576,435,268],
 [-8.2173,20.7617,-2.1576,418,204],
 [-7.2967,20.7617,-2.1576,436,215],
 [-8.2173,23.7487,-2.1576,420,159],
 [-7.2967,23.7487,-2.1576,436,169],
 [-8.2173,26.7358,-2.1576,422,118],
 [-7.2967,26.7358,-2.1576,436,128],
 [3.8703,7.3075,0.052,675,539],
 [5.9447,7.3075,0.052,705,547],
 [3.8703,10.2945,0.052,660,471],
 [5.9447,10.2945,0.052,689,483],
 [3.8703,13.2816,0.052,648,412],
 [5.9447,13.2816,0.052,675,425],
 [3.8703,16.2687,0.052,637,360],
 [5.9447,16.2687,0.052,661,374],
 [3.8703,19.2557,0.052,626,313],
 [5.9447,19.2557,0.052,650,327],
 [3.8703,22.2428,0.052,618,270],
 [5.9447,22.2428,0.052,640,284],
 [3.8703,25.2298,0.052,609,230],
 [5.9447,25.2298,0.052,627,244],
 [-9.29,13.257,1.9,466,295],
 [-9.29,6.748,1.9,467,482],
 [-9.29,9.778,1.9,466,373],
 [-9.013,10.456,3.993,523,342],
 [-8.225,4.78,-3.31,383,596],
 [-8.225,3.211,-3.31,375,658],
 [-8.225,3.211,-7.57,314,655],
 [-8.225,4.78,-7.57,312,613]
]
const [X,Z]=t.origen,base=cota(X,Z),a=0
const u=(x,y,z)=>new Vector3(X+x*Math.cos(a)+z*Math.sin(a),base+y,Z-x*Math.sin(a)+z*Math.cos(a))
const [x,y,z]=t.ojo,ojo=new Vector3(x,base+y,z)
const cam=new PerspectiveCamera(t.campo,550/734,.05,400)
cam.position.copy(ojo)
cam.lookAt(ojo.clone().add(new Vector3(Math.sin(t.rumbo),-Math.tan(t.inclinacion),-Math.cos(t.rumbo))))
cam.rotateZ(t.alabeo)
cam.updateMatrixWorld(true)
assert.ok(ojo.y-cota(x,z)>1.4)
for(const detalle of [false,true]){
 const g=new T.Group()
 for(let i=-16;i<=-15;i++)for(let j=-5;j<=-4;j++){
  const d=tallerUrbano(i,j,detalle)
  q.dibujar(d)
  g.add(d.terminar())
 }
 g.updateMatrixWorld(true)
 let n=0,e=0,v=0
 g.traverse(m=>{if(m.isInstancedMesh)n+=m.count})
 for(const [x,h,z,i,j] of referencias){
  const p=u(x,h,z),r=p.clone().project(cam),d=p.clone().sub(ojo)
  const obstaculo=new Raycaster(ojo,d.clone().normalize(),.06,d.length()-.09).intersectObject(g,true)[0]
  const dif=Math.hypot(490+275*r.x-i,367*(1-r.y)-j)
  if(!obstaculo)v++
  e+=dif*dif
  assert.ok(dif<16.25,'Marca '+i+', '+j)
 }
 const rms=Math.sqrt(e/referencias.length)
 console.log(detalle,n,'instancias',v,'visibles',rms.toFixed(2),'px RMS')

 assert.ok(rms<5.9&&v>=56&&n<460)
 for(const r of q.perspectivas){
  const [x,h,z]=r.ojo,o=new Vector3(x,h+cota(...r.origen),z)
  const eje=new Vector3(Math.sin(r.rumbo),-Math.tan(r.inclinacion),-Math.cos(r.rumbo)).normalize()
  const primer=new Raycaster(o,eje,.06,72).intersectObject(g,true)[0]
  assert.ok(primer&&primer.distance>1,r.vista)
 }
}
