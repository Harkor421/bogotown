// Desde la raíz, node source/barranquilla/norte/prueba_villaAlamedaCancha.mjs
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

const sitio=villaFotos.find(q=>q.id==='villa-alameda-100')
const punto=(u,h,v)=>{
 const a=-.480762,x=-3710.795,z=-943.921
 return new Vector3(x+Math.cos(a)*u+Math.sin(a)*v,cota(x,z)+h,z-Math.sin(a)*u+Math.cos(a)*v)
}
const marcas=[
 [4.2142,1.5343,-37.9051,419,288],
 [4.2142,1.5343,-40.8655,606,303],
 [10.4286,1.5343,-40.8655,616,502],
 [7.3214,1.5343,-40.8655,607,342],
 [7.3214,1.5343,-39.3853,446,329],
 [10.4286,1.5343,-39.8577,356,451],
 [10.4286,2.1245,-39.8577,357,317],
 [10.4286,1.5343,-38.9129,188,420],
 [10.4286,2.1245,-38.9129,190,304],
 [4.2142,1.5343,-38.9129,471,292],
 [4.2142,2.1245,-38.9129,472,253],
 [4.2142,1.5343,-39.8577,530,299],
 [4.2142,2.1245,-39.8577,530,256],
 [10.7906,1.5343,-39.8577,312,490],
 [10.7906,1.5343,-38.9129,124,446],
 [3.8521,1.5343,-39.8577,534,295],
 [3.8521,1.5343,-38.9129,478,290]]
const v=sitio.perspectivas.find(t=>t.vista==='minifutbol')
const camara=a=>{
 const campo=Math.max(v.campo+12*Math.max(0,1-a),Math.min(105,360/Math.PI*Math.atan(v.encuadre/a)))
 const cam=new PerspectiveCamera(campo,a,.01,200)
 cam.position.set(v.ojo[0],cota(...v.origen)+v.ojo[1],v.ojo[2])
 cam.rotation.set(-v.inclinacion,-v.rumbo,0,'YXZ')
 cam.updateMatrixWorld()
 return cam
}
const cam=camara(768/512)
// La clave 1244655652 usa el alzado de villaMarisol.js, cuya cumbrera
// sobresale del contorno OSM. La ubicación de referencia sigue siendo
// aproximada. Verificar que su extremo no se oculta detrás de la reja.
const mar=(u,v)=>[-3726.1-.90704989*u+.42102316*v,-983.9-.42102316*u-.90704989*v]
const [mx,mz]=mar(-18.82,11.34)
const cresta=new Vector3(mx,cota(...mar(-24.5,8.3))+2.82+6.24,mz)
const pos=cresta.clone().project(cam)
assert.ok(Math.abs((1+pos.x)*384-533)<62&&Math.abs((1-pos.y)*256-135)<26)
let anterior
for(const cerca of [true,false]){
 const d=tallerUrbano(-15,-4,cerca)
 sitio.dibujar(d)
 const g=d.terminar()
 g.updateMatrixWorld(true)
 const rayo=new Raycaster(cam.position,cresta.clone().sub(cam.position).normalize())
 const otro=rayo.intersectObject(g,true)[0]
 assert.ok(!otro||otro.distance>=cresta.distanceTo(cam.position))
 let n=0,error=0
 for(const m of g.children){
  if(!m.isInstancedMesh)continue
  assert.ok(m.instanceMatrix.array.every(Number.isFinite))
  assert.ok(m.geometry.attributes.position.array.every(Number.isFinite))
  n+=m.count
 }
 assert.ok(n>0&&n<(anterior||5500))
 anterior=n
 for(const [x,y,z,i,j] of marcas){
  const p=punto(x,y,z),q=p.clone().project(cam)
  const r=new Raycaster()
  r.setFromCamera({x:q.x,y:q.y},cam)
  const impactos=r.intersectObject(g,true)
  assert.ok(impactos.some(o=>Math.abs(o.distance-p.distanceTo(cam.position))<.12),'arco '+[x,y,z])
  error+=((1+q.x)*384-i)**2+((1-q.y)*256-j)**2
 }
 const rms=Math.sqrt(error/marcas.length)
 assert.ok(rms<4.5)
 console.log('Alameda 100-46',cerca,n,'instancias',marcas.length,'marcas',rms.toFixed(2),'px RMS')
 for(const a of [390/844,16/9]){
  const r=new Raycaster()
  r.setFromCamera({x:0,y:0},camara(a))
  const hit=r.intersectObject(g,true)[0]
  assert.ok(hit&&hit.distance>4,'centro obstruido')
 }
}
