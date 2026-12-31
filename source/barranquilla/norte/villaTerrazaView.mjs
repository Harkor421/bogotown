// Desde la raíz, node source/barranquilla/norte/villaTerrazaView.mjs
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {Vector3,Raycaster,PerspectiveCamera} from '../../../dist/three.module.min.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
import {villaMas} from '../../../dist/barranquilla/villaMas.js'
instalarTerreno(JSON.parse(gunzipSync(readFileSync(new URL('../../../dist/barranquilla/datos/terreno.bin',import.meta.url)))))
globalThis.document={createElement:()=>({getContext:()=>new Proxy({
 measureText:t=>({width:String(t).length*10}),createRadialGradient:()=>({addColorStop(){}}),createLinearGradient:()=>({addColorStop(){}})
},{get:(obj,k)=>obj[k]??(()=>{})})})}

const q=villaMas.find(v=>v.id==='villa-sunset-view')
assert.equal(q.ocultar.length,1)
assert.equal(q.perspectivas.map(v=>v.vista).join(' '),
 'patio piscina puente ventanas sala-view terraza-view cocina-view')
const plano=Math.atan2(-5.7,-11.9),c=Math.cos(plano),s=Math.sin(plano)
const posicion=(x,y,z)=>new Vector3(-3385.25+c*(1.06-x)-s*(1.15+z),
 cota(-3361,-1107.5)+22.16+y,-1110.85-s*(1.06-x)-c*(1.15+z))
// Puntos de control dentro de la sala, del balcón y de la cocina.
// La puerta de salida deja ver el cuadro verde en la pared de ladrillo.
const marcas={
 'sala-view':[[.953,2.34,2.735],[2.612,1.49,.044]],
 'terraza-view':[[7.4,1.717,-1.18],[6.06,1.179,-2.011]],
 'cocina-view':[[2.917,1.124,7.781],[3.927,1.426,6.948],[3.068,1.786,7.692]]
}
for(const detalle of [false,true]){
 const d=tallerUrbano(-14,-5,detalle)
 q.dibujar(d)
 const g=d.terminar()
 g.updateMatrixWorld(true)
 let n=0
 g.traverse(m=>{
  if(!m.isInstancedMesh)return
  n+=m.count
  assert.ok(m.instanceMatrix.array.every(Number.isFinite))
  assert.ok(m.geometry.attributes.position.array.every(Number.isFinite))
  if(m.instanceColor)assert.ok(m.instanceColor.array.every(Number.isFinite))
 })
 assert.ok(n>0&&n<(detalle?2300:610))
 for(const t of q.perspectivas){
  const [x,h,z]=t.ojo,cam=new PerspectiveCamera(t.campo,4/3,.04,125)
  cam.position.set(x,cota(...t.origen)+h,z)
  cam.rotation.set(-t.inclinacion,-t.rumbo,0,'YXZ')
  cam.updateMatrixWorld(true)
  const r=new Raycaster()
  r.setFromCamera({x:0,y:0},cam)
  const hit=r.intersectObject(g,true)[0]
  assert.ok(hit&&hit.distance>1.2&&hit.distance<100,t.vista)
  if(!marcas[t.vista])continue
  if(detalle)for(const p of marcas[t.vista]){
   const local=posicion(...p),pantalla=local.clone().project(cam)
   assert.ok(Math.abs(pantalla.x)<1&&Math.abs(pantalla.y)<1,t.vista+' encuadre '+p)
   const dir=local.clone().sub(cam.position)
   const haz=new Raycaster(cam.position,dir.clone().normalize(),.02,dir.length()+.19)
   const contacto=haz.intersectObject(g,true).find(v=>v.object.name!=='Cristal claro')
   assert.ok(contacto&&Math.abs(contacto.distance-dir.length())<.19,t.vista+' alcance '+p+
    ' '+(contacto?.distance-dir.length()))
  }
  console.log(t.vista,detalle?'cerca':'media',n,hit.distance.toFixed(2))
 }
}
