// node source/barranquilla/norte/prueba_corredor.mjs
import assert from 'node:assert/strict'
import {readFileSync,readdirSync} from 'node:fs'
import * as T from '../../../dist/three.module.min.js'
import {cargar,archivo,lotes,clave,ruta} from '../../../dist/barranquilla/geografia.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
import {corredor} from '../../../dist/barranquilla/corredor.js'
import {ocupa} from '../../../dist/barranquilla/huellas.js'

const dir=new URL('../../../dist/barranquilla/datos/',import.meta.url)
globalThis.BAQ_DATOS=Object.fromEntries(readdirSync(dir).filter(f=>f.endsWith('.bin')).map(f=>
 [f.slice(0,-4),readFileSync(new URL(f,dir)).toString('base64')]))
instalarTerreno(await archivo('terreno'))
const red=await cargar(()=>{})
delete globalThis.BAQ_DATOS
// La prueba del hotel incluye los paneles de los demás edificios de la celda.
function lienzo(){
 const c={width:256,height:256},grad={addColorStop(){}}
 const g=new Proxy({canvas:c,createLinearGradient:()=>grad,createRadialGradient:()=>grad,
  createPattern:()=>grad,measureText:t=>({width:String(t).length*10}),
  createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)})},{get:(a,b)=>a[b]??(()=>{})})
 c.getContext=()=>g
 return c
}
globalThis.document={createElement:lienzo}
const q=red.norte.get('dann-carlton'),k=clave(q.x,q.z)
assert.equal(q.dibujar,corredor[0].dibujar)
assert.equal(k,-12006)
assert.ok(red.frentesNorte.get(k).includes(q))
const lista=lotes(red.manzanas.get(k))
const torres=q.ocultar.map(([x,z])=>lista.filter(b=>b.huella&&ocupa(b.huella,x,z,0)).map(b=>b.osm))
assert.deepEqual(torres,[[444793274],[683338704]])
assert.ok(!red.filtrarNorte(k,lista).some(b=>torres.flat().includes(b.osm)))
assert.ok(!red.agua(q.x,q.z)&&!red.sectores.bloqueo(q.x,q.z,.35,0,'pie'))
assert.ok(red.cerca(q.x,q.z,1,40).d>3)
assert.equal(red.cerca(q.x,q.z,2,40).s.nombre,'Calle 98')
for(const pie of [true,false])assert.ok(ruta(red,red.inicio('ventana'),q,pie).length>1)
assert.equal(red.solidosNorte(-2896.55,-1417.24,.36,0),true)
assert.equal(red.solidosNorte(-2896.55,-1417.24,.36,70),false)
for(const [x,z] of [[-2958.5,-1430.6],[-2960.1,-1428.1],[-2956.8,-1433.4]])
 assert.equal(red.solidosNorte(x,z,1.03,0),false,'Debe quedar libre la entrada vehicular')

const ojo=new T.Vector3(q.x,cota(q.x,q.z)+1.6,q.z)
const frente=new T.Vector3(Math.sin(q.a),.05-q.elevacion,-Math.cos(q.a)).normalize()
const rayo=new T.Raycaster(ojo,frente,.14,110)
for(const detalle of [true,false]){
 const d=tallerUrbano(-12,-6,detalle)
 q.dibujar(d)
 const g=d.terminar()
 g.updateMatrixWorld(true)
 let piezas=0
 g.traverse(o=>{
  if(!o.isMesh)return
  for(const a of Object.values(o.geometry.attributes))assert.ok(a.array.every(Number.isFinite))
  if(!o.isInstancedMesh)return
  assert.ok(o.instanceMatrix.array.every(Number.isFinite))
  assert.ok(o.instanceColor.array.every(Number.isFinite))
  piezas+=o.count
 })
 const caja=new T.Box3().setFromObject(g)
 for(const v of [caja.min,caja.max])assert.equal(clave(v.x,v.z),k)
 const altura=caja.max.y-cota(-2951.4,-1427.4)
 assert.ok(altura>=50&&altura<57)
 const distancia=rayo.intersectObject(g,true)[0]?.distance
 assert.ok(distancia>32&&distancia<42,'La vista debe terminar en la torre')
 const escena=red.sectores.crear(-12,-6,detalle)
 escena.updateMatrixWorld(true)
 assert.ok(Math.abs(rayo.intersectObject(escena,true)[0].distance-distancia)<.1,'Objeto frente al hotel')
 console.log({detalle,piezas,altura,distancia})
}
