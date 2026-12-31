// Desde la raíz, node source/barranquilla/norte/villaFrente74.mjs
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {Group,Raycaster,PerspectiveCamera} from '../../../dist/three.module.min.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
import {villaCincuenta} from '../../../dist/barranquilla/villaCincuenta.js'
import {villaFrente74} from '../../../dist/barranquilla/villaFrente74.js'
import {villaCastilla} from '../../../dist/barranquilla/villaCastilla.js'
import {castillaVieja} from '../../../dist/barranquilla/castillaVieja.js'
import {villaFenix} from '../../../dist/barranquilla/villaFenix.js'
import {villaAcera50} from '../../../dist/barranquilla/villaAcera50.js'
instalarTerreno(JSON.parse(gunzipSync(readFileSync(new URL('../../../dist/barranquilla/datos/terreno.bin',import.meta.url)))))
globalThis.document={createElement:()=>({getContext:()=>new Proxy({
 measureText:t=>({width:String(t).length*10}),createLinearGradient:()=>({addColorStop(){}})
},{get:(obj,k)=>obj[k]??(()=>{})})})}

const sitios=[...villaFrente74,...villaCincuenta,...villaCastilla,...castillaVieja,...villaFenix,...villaAcera50]
const origen='villa-vecina-74',frente='villa-50-franja-59'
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
  // Se sigue el rayo hasta la primera superficie opaca.
  const h=ray.intersectObject(g,true).find(t=>t.object.name!=='Cristal claro')
  assert.equal(h?.object.parent.name,id,'Cruce incorrecto en '+[u,v])
  return h
 }
 const acceso=camara(origen,'placa-74'),alcoba=camara(origen,'alcoba-74')
 // La segunda foto es de 768 × 576 y la quinta, de 1000 × 750.
 for(const [x,y] of [[135,370],[291,320],[352,353],[400,182],[526,195],[655,360]])
  toca(acceso,1000*x/768,750*y/576,origen)
 for(const [x,y] of [[320,469],[469,352],[537,397],[750,547],[702,363]])
  toca(alcoba,x,y,origen)
 if(detalle){
  for(const [x,y] of [[276,318],[309,359],[345,385]]){
   const lateral=toca(alcoba,x,y,'villa-50-medianera')
   assert.ok(lateral.distance>7&&lateral.distance<9,'Pared lateral contigua')
  }
  // En la distancia media los paños se sustituyen por un vidrio opaco.
  for(const [x,y] of [[864,337],[865,362],[856,384]]){
   const h=toca(alcoba,x,y,frente)
   assert.ok(h.distance>29&&h.distance<36,'Rayo bloqueado entre la alcoba y el frente')
  }
 }
 for(const vista of ['franja-59','planta'])toca(camara(frente,vista),500,375,frente)
 console.log('Carrera 50 · casa del 74 y vista de la manzana opuesta · detalle',detalle)
}
