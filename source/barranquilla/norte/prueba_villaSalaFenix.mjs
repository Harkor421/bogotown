// node source/barranquilla/norte/prueba_villaSalaFenix.mjs
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {Vector3,Raycaster,PerspectiveCamera} from '../../../dist/three.module.min.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
import {villaFenix} from '../../../dist/barranquilla/villaFenix.js'
instalarTerreno(JSON.parse(gunzipSync(readFileSync(new URL('../../../dist/barranquilla/datos/terreno.bin',import.meta.url)))))
// Inicio de la prueba
globalThis.document={createElement:()=>({getContext:()=>new Proxy({
 measureText:t=>({width:String(t).length*10}),createRadialGradient:()=>({addColorStop(){}}),createLinearGradient:()=>({addColorStop(){}})
},{get:(obj,k)=>obj[k]??(()=>{})})})}


const q=villaFenix[0],[X,Z]=q.ocultar[0],A=Math.atan2(7.9,-15.2)
const marca=(u,h,v)=>new Vector3(X+Math.cos(A)*(5.488+u)+Math.sin(A)*(5.714+v),cota(X,Z)+17.28+h,Z-Math.sin(A)*(5.488+u)+Math.cos(A)*(5.714+v))
// Imnobi 08827502, fotos 1, 2 y 12, a 979 × 734. Las coordenadas
// son relativas al marco derecho de la sala. Se omiten los puntos de
// ajuste detrás de las jambas y en el límite del pasillo posterior.
const marcas=[
 ['sala',10,[
  [2.467,2.624,0,157,165],
  [2.467,0,0,151,583],
  [1.78,2.493,-0.03,275,206],
  [1.78,0,-0.03,272,549],
  [1.258,2.493,0,345,226],
  [1.234,0,0,341,517],
  [0,2.624,0,467,241],
  [0,0,0,452,498],
  [0,2.493,0,456,251],
  [0,2.624,-1.289,562,211],
  [0,0,-1.289,558,542],
  [0,2.624,-2.238,684,169],
  [0,0,-2.238,675,596],
  [-0.122,2.624,-2.38,716,158],
  [-0.122,0,-2.38,703,613],
  [-0.122,1.262,-2.924,826,410],
  [-0.122,0.921,-3.083,867,478],
  [-0.122,1.084,-3.083,867,441]
 ]],
 ['cocina',6,[
  [1.904,0.921,-3.083,390,474],
  [1.904,0.921,-3.86,527,407],
  [-0.122,0.921,-3.083,127,382],
  [-0.122,0.921,-3.86,271,360],
  [-0.122,1.262,-2.924,74,315],
  [-0.122,2.624,-3.948,253,87],
  [-0.122,2.624,-5.153,384,137],
  [1.981,2.117,-4.71,619,153],
  [1.981,1.849,-4.71,616,205],
  [0.982,2.117,-4.71,467,177],
  [0.982,1.849,-4.71,467,221],
  [0,0.921,-4.78,389,340],
  [0.982,0.921,-4.78,471,353],
  [0.982,0.921,-5.153,508,343],
  [1.9,2.624,-4.948,623,70],
  [1.9,0,-4.948,598,498],
  [3.139,2.624,-7.847,838,160]
 ]],
 ['hacia-51',12,[
  [3.139,2.624,0,420,248],
  [3.139,0,0,415,556],
  [2.467,2.624,0,459,233],
  [2.467,0,0,451,594],
  [1.78,2.493,-0.03,534,225],
  [1.78,0,-0.03,522,654],
  [1.234,2.493,0,638,204],
  [0,2.493,0,965,114],
  [2.467,1.15,1.27,561,419],
  [2.467,0,1.27,565,542],
  [3.037,2.624,-1.163,269,210],
  [3.037,0,-1.163,257,624],
  [3.037,2.624,-2.014,91,165],
  [3.037,0,-2.014,69,700],
  [1.395,2.624,-1.178,416,96]
 ]]
]
assert.equal(q.pisosJuego,17)
assert.equal(q.alturaJuego,53.04)
let anterior=0
for(const cerca of [false,true]){
 const d=tallerUrbano(-13,-5,cerca)
 q.dibujar(d)
 const g=d.terminar()
 g.updateMatrixWorld(true)
 const total=g.children.reduce((s,m)=>s+(m.count||1),0)
 assert.ok(total>anterior&&total<3500)
 anterior=total
 for(const o of g.children){
  assert.ok(o.geometry.attributes.position.array.every(Number.isFinite))
  if(o.isInstancedMesh)assert.ok(o.instanceMatrix.array.every(Number.isFinite))
 }
 for(const [vista,limite,ref] of marcas){
  const p=q.perspectivas.find(t=>t.vista===vista)
  const cam=new PerspectiveCamera(Math.max(p.campo,360/Math.PI*Math.atan(p.encuadre*734/979)),979/734,.035,150)
  cam.position.set(p.ojo[0],p.ojo[1]+cota(...p.origen),p.ojo[2])
  cam.rotation.set(-p.inclinacion,-p.rumbo,0,'YXZ')
  cam.updateMatrixWorld(true)
  const r=new Raycaster()
  r.setFromCamera({x:0,y:0},cam)
  const centro=r.intersectObject(g,true)[0]
  assert.ok(centro&&centro.distance>2.5&&centro.distance<4.5,vista)
  let rms=0
  for(const [u,h,v,x,y] of ref){
   const m=marca(u,h,v),dir=m.clone().sub(cam.position),proj=m.project(cam)
   rms+=(489.5*(1+proj.x)-x)**2+(367*(1-proj.y)-y)**2
   const ray=new Raycaster(cam.position,dir.clone().normalize())
   const hit=ray.intersectObject(g,true).find(t=>t.object.name!=='Cristal claro')
   assert.ok(hit&&Math.abs(hit.distance-dir.length())<.17,vista+' → '+x+', '+y)
  }
  const error=Math.sqrt(rms/ref.length)
  console.log(vista,total,ref.length,error.toFixed(2))
  assert.ok(error<limite)
  if(vista==='hacia-51'){
   // Control independiente del ajuste del interior. Extremo del giro
   // de la huella 444793276. Solo se verifica la posición horizontal.
   const P=new Vector3(-3115,cota(X,Z)+12,-1243.5)
   const D=P.clone().sub(cam.position)
   const enMedio=new Raycaster(cam.position,D.clone().normalize(),.04,D.length()).intersectObject(g,true)
   assert.ok(enMedio.every(a=>a.object.name==='Cristal claro'))
   assert.ok(Math.abs((1+P.project(cam).x)*489.5-750)<16)
  }
 }
}
