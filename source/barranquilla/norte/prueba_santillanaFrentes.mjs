// Santillana. Geometría de fachada, juegos y cancha.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../../../dist/three.module.min.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {patiosNorte} from '../../../dist/barranquilla/patiosNorte.js'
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


const q=patiosNorte.find(t=>t.id==='buena-santillana')
const patio=patiosNorte.find(t=>t.id==='buena-santillana-piscina')
const esquina=patiosNorte.find(t=>t.id==='buena-santillana-57')
// Si se traslada la vista a la primera torre cae dentro de 682947249.
const porteria=[-2835,-1798.8,-2826.1,-1795,-2822.4,-1803.6,-2831.3,-1807.4]
const [xP,,zP]=q.perspectivas[0].ojo
const [[x1,z1],[x2,z2]]=q.ocultar
assert.ok(ocupa(porteria,xP+x1-x2,zP+z1-z2,0))
assert.ok(!ocupa(porteria,xP,zP,.53))
const inicial=p=>({vista:p.id,origen:[p.x,p.z],ojo:[p.x,1.65,p.z],rumbo:p.a,inclinacion:p.elevacion})
for(const detalle of [false,true]){
 const g=new T.Group()
 for(const lugar of [q,patio]){
  let total=0
  for(const i of [-12,-11])for(const j of [-8,-7]){
   const d=tallerUrbano(i,j,detalle)
   lugar.dibujar(d)
   const t=d.terminar()
   for(const p of t.children){
    if(!p.isInstancedMesh)continue
    total+=p.count
    assert.ok(p.instanceMatrix.array.every(Number.isFinite),p.name)
    if(p.instanceColor)assert.ok(p.instanceColor.array.every(Number.isFinite),p.name)
   }
   g.add(t)
  }
  console.log(lugar.id,total,'instancias')
  assert.ok(total>0&&total<5500)
 }
 g.updateMatrixWorld()
 for(const v of [inicial(q),inicial(esquina),inicial(patio),...q.perspectivas,...patio.perspectivas]){
  const [x,y,z]=v.ojo
  const o=new T.Vector3(x,cota(...v.origen)+y,z)
  const dir=new T.Vector3(Math.sin(v.rumbo),-Math.tan(v.inclinacion),-Math.cos(v.rumbo)).normalize()
  const golpe=new T.Raycaster(o,dir,.05,135).intersectObject(g,true)[0]
  assert.ok(golpe&&golpe.distance>5.5,v.vista)
  if(v.vista==='parqueaderos'){
   assert.ok(golpe.distance>22&&golpe.distance<25)
   assert.ok(o.y-cota(x,z)>1.53&&o.y-cota(x,z)<1.71)
   assert.ok(!q.solidos.some(r=>ocupa(r,x,z,.62))&&!patio.solidos.some(r=>ocupa(r,x,z,.62)))
  }
  if(v.vista==='cancha'){
   if(detalle)assert.equal(golpe.object.name,'Piso de galería')
   const ojos=new T.Raycaster(o,new T.Vector3(0,-1,0),.06,7)
   const suelo=ojos.intersectObject(g,true)[0]
   assert.ok(suelo&&suelo.distance>1.56&&suelo.distance<1.68)
  }
 }

 // Vista vertical de Bienco, 563 × 1000. Juego.js adapta el campo al móvil.
 const cam=new T.PerspectiveCamera(q.perspectivas[0].campo+12*(1-.563),563/1000,.03,115)
 const {ojo,origen,rumbo,inclinacion}=q.perspectivas[0]
 cam.position.set(ojo[0],cota(...origen)+ojo[1],ojo[2])
 cam.rotation.order='YXZ'
 cam.rotation.y=-rumbo;cam.rotation.x=-inclinacion;cam.updateMatrixWorld()
 const [X,Z]=origen,A=-1.963495+Math.PI/2,c=Math.cos(A),s=Math.sin(A),Y=cota(X,Z)
 let suma=0
 const puntos=[
  [-13.718,3.478,8.699,143,822],[-13.718,9.471,8.699,160,663],[-13.718,15.464,8.699,183,534],
  [-13.718,30.448,8.699,204,316],[-13.718,42.434,8.699,224,203],[-13.718,55.8,8.699,234,110],
  [-10.017,3.511,11.619,277,821],[-10.017,15.497,11.619,285,538],[-10.017,30.481,11.619,294,318],
  [-10.017,42.467,11.619,297,199],[-10.017,55.8,11.619,298,107],[-6.47,55.8,12.41,344,99],
  [-6.47,16.914,12.41,365,504],[-6.47,4.928,12.41,386,800],[0,16.914,12.41,478,522],
  [0,4.928,12.41,528,810],[6.47,55.8,12.41,462,194],[-15.232,55.8,8.6,220,95]
 ]
 for(const [u,y,v,x,z] of puntos){
  const p=new T.Vector3(X+u*c+v*s,y+Y,Z-u*s+v*c)
  const r=p.clone().project(cam),e=Math.hypot((r.x+1)*281.5-x,(1-r.y)*500-z)
  const a=p.clone().sub(cam.position)
  const l=a.length()
  const go=new T.Raycaster(cam.position,a.normalize(),.04,l+1).intersectObject(g,true)[0]
  assert.ok(go&&Math.abs(l-go.distance)<.76,'Obstáculo antes del alzado '+x+','+z)
  assert.ok(e<25,'Punto de ajuste '+x+','+z+' = '+e)
  suma+=e*e
 }
 const rms=Math.sqrt(suma/puntos.length)
 assert.ok(rms<16)
 console.log('Fachada del parqueadero,',puntos.length,'puntos, error RMS',rms.toFixed(2))
 if(detalle)for(const r of q.solidos.slice(0,2)){
  const x=(r[0]+r[4])/2,z=(r[1]+r[5])/2,y=cota(x,z)
  assert.ok(ocupa(r,x,z,0))
  const d=new T.Vector3(x,y+.75,z),v=d.clone().sub(cam.position)
  const impacto=new T.Raycaster(cam.position,v.clone().normalize(),.01,v.length()+3).intersectObject(g,true)[0]
  const pix=d.clone().project(cam)
  assert.ok(impacto.object.name.startsWith('Parqueo')&&Math.abs(pix.x)<1&&Math.abs(pix.y)<1)
 }
}

// Una bombilla y una almohada no deben heredar el ruido de las copas
// ni necesitar un material nuevo por instancia.
{
 const d=tallerUrbano(-11,-8,true)
 d.orientar(-2762,-1805,0)
 d.esfera(0,1,0,.24,.27,.21,0x345b29)
 d.redondo(0,2,0,.32,.26,.21,0xf1eedb)
 for(const i of [0,1])d.cojin(i,3,0,.31,.18,.21,0xb34540)
 d.orientar()
 const m=d.terminar().children
 const porNombre=n=>m.find(t=>t.name===n)
 const tela=porNombre('Cojines'),foco=porNombre('Piezas lisas'),hoja=porNombre('Copas y esculturas')
 assert.equal(tela.count,2)
 assert.ok(tela.material!==hoja.material&&foco.material!==hoja.material)
 assert.ok(tela.geometry.attributes.color.array.every(Number.isFinite))
 assert.ok(tela.geometry.attributes.normal.array.every(Number.isFinite))
 assert.ok(tela.geometry.attributes.position.array.every(n=>Number.isFinite(n)&&Math.abs(n)<1.05))
 assert.ok(foco.material.isMeshPhongMaterial)
}
