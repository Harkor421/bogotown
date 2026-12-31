import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../../../dist/three.module.min.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
import {villaEje} from '../../../dist/barranquilla/villaEje.js'
import {villa49C98} from '../../../dist/barranquilla/villa49C98.js'
instalarTerreno(JSON.parse(gunzipSync(readFileSync(new URL('../../../dist/barranquilla/datos/terreno.bin',import.meta.url)))))
globalThis.document={createElement:()=>({getContext:()=>new Proxy({},{get:(o,k)=>o[k]??(()=>({addColorStop(){},data:[]}))})})}
const sitios=[villaEje[1],...villa49C98]
for(const detalle of [false,true]){
 const grupo=new T.Group(),ray=new T.Raycaster()
 for(const q of sitios){
  const g=new T.Group()
  g.name=q.id
  for(const i of [-14,-13])for(const j of [-4]){
   const d=tallerUrbano(i,j,detalle)
   q.dibujar(d)
   g.add(d.terminar())
  }
  grupo.add(g)
 }
 grupo.updateMatrixWorld(true)
 let total=0
 // Además de la fachada, la punta del rayo debe alcanzar la pieza de
 // destino a la profundidad esperada sin cortar un macizo del primer piso.
 for(const [clave,ancho,alto,puntos] of [
  ['pasaje',768,768,[[270,522,4.9,7],[421,543,4.9,7.4],[551,325,5.1,7.8]]],
  ['abierto',768,768,[[284,398,6.3,8.3],[160,438,6.7,8.5],[461,143,3.1,5.9]]],
  ['garaje',768,768,[[183,422,4.3,5.02],[353,188,1.71,2.83],[403,512,2.41,4.64]]],
  ['foto',1000,556,[[439,118,12,16],[202,136,8,11],[672,293,6,10],[837,335,10,15]]]
 ]){
  const t=sitios.flatMap(q=>q.perspectivas).find(v=>v.vista===clave)
  const [x,h,z]=t.ojo,cam=new T.PerspectiveCamera(t.campo,ancho/alto,.04,100)
  cam.position.set(x,h+cota(...t.origen),z)
  cam.rotation.set(-t.inclinacion,-t.rumbo,0,'YXZ')
  cam.updateMatrixWorld(true)
  for(const [u,v,lo,hi] of puntos){
   ray.setFromCamera({x:u*2/ancho-1,y:1-v*2/alto},cam)
   const r=ray.intersectObject(grupo,true)[0]
   assert.ok(r&&r.distance>lo&&r.distance<hi,clave+' '+u+','+v+' '+r?.distance)
   const id=clave==='foto'?(u===837?'villa-49c-reja':'villa-49c-crema'):'villa-pasaje-47'
   assert.equal(r.object.parent.parent.name,id)
   total++
  }
 }
 console.log(detalle?'Cerca':'Media distancia',total,'puntos en cuatro encuadres')
}
