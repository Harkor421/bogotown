// Desde la raíz, node source/barranquilla/norte/villaBaskonia98.mjs
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {Group,Raycaster,PerspectiveCamera} from '../../../dist/three.module.min.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
import {villaCincuenta} from '../../../dist/barranquilla/villaCincuenta.js'
import {villaCastilla} from '../../../dist/barranquilla/villaCastilla.js'
import {castillaVieja} from '../../../dist/barranquilla/castillaVieja.js'
import {villaFenix} from '../../../dist/barranquilla/villaFenix.js'
import {villaAcera50} from '../../../dist/barranquilla/villaAcera50.js'
instalarTerreno(JSON.parse(gunzipSync(readFileSync(new URL('../../../dist/barranquilla/datos/terreno.bin',import.meta.url)))))
globalThis.document={createElement:()=>({getContext:()=>new Proxy({
 measureText:t=>({width:String(t).length*10}),createLinearGradient:()=>({addColorStop(){}})
},{get:(obj,k)=>obj[k]??(()=>{})})})}

const sitios=[...villaCincuenta,...villaCastilla,...castillaVieja,...villaFenix,...villaAcera50]
const [balcon,testero,alas,casas]=['villa-baskonia','villa-forest-hills','villa-98b-bloques','villa-castilla-vieja']
const ray=new Raycaster()
function camara(id,nombre){
 const q=sitios.find(t=>t.id===id),v=q.perspectivas.find(t=>t.vista===nombre)
 const [x,h,z]=v.ojo
 assert.ok(Math.hypot(x-q.x,z-q.z)<q.radio,nombre)
 const cam=new PerspectiveCamera(v.campo,4/3,.01,200)
 cam.position.set(x,h+cota(...v.origen),z)
 cam.rotation.set(-v.inclinacion,-v.rumbo,0,'YXZ')
 cam.updateMatrixWorld()
 return cam
}
for(const detalle of [false,true]){
 const g=new Group()
 for(const q of sitios){
  for(const i of [-13,-12]){
   const d=tallerUrbano(i,-5,detalle)
   q.dibujar(d)
   const grupo=d.terminar()
   grupo.name=q.id
   g.add(grupo)
  }
 }
 g.updateMatrixWorld(true)
 function toca(cam,u,v,id){
  ray.setFromCamera({x:u/500-1,y:1-v/375},cam)
  // El vidrio transparente está entre la cámara y las cubiertas.
  const h=ray.intersectObject(g,true).find(t=>t.object.name!=='Cristal claro')
  assert.equal(h?.object.parent.name,id,'Cruce incorrecto en '+[u,v])
  return h
 }
 const foto=camara(balcon,'panorama-98')
 // Posiciones en píxeles de la imagen 5 de Grupo Arenas, de 1000 × 750.
 const muestras=[
  [balcon,[[75,591],[772,459],[955,401]]],
  [testero,[[706,341],[600,410],[660,538],[846,506]]],
  [alas,[[150,511],[182,517],[212,510],[274,481],[294,491],[312,484],[337,484]]],
  [casas,[[280,588],[334,568],[436,548],[268,649]]]
 ]
 for(const [id,puntos] of muestras)for(const [u,v] of puntos)toca(foto,u,v,id)
 for(const [id,nombre,l] of [[alas,'desde-baskonia',123.08],[alas,'ala-norte',124.11],
  [testero,'desde-baskonia',29.06],[casas,'desde-baskonia',69.67],[casas,'tapia-98',11.29]]){
  const h=toca(camara(id,nombre),500,375,id)
  assert.ok(Math.abs(h.distance-l)<.75,id+' · '+nombre)
  if(id===casas&&nombre==='desde-baskonia')assert.match(h.object.name,/paños oscuros/)
 }
 console.log('Calle 98 · 18 puntos de la foto y cinco vistas · detalle',detalle)
}
