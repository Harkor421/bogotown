// node source/barranquilla/norte/rioPatios84.mjs
import assert from 'node:assert/strict'
import {readdirSync,readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {cargar} from '../../../dist/barranquilla/geografia.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'

function lienzo(){
 const c={width:256,height:256},grad={addColorStop(){}}
 const g=new Proxy({canvas:c,createLinearGradient:()=>grad,createRadialGradient:()=>grad,
  createPattern:()=>grad,measureText:t=>({width:String(t).length*10}),
  createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)})},{get:(a,b)=>a[b]??(()=>{})})
 c.getContext=()=>g
 return c
}
globalThis.document={createElement:lienzo}
const dir=new URL('../../../dist/barranquilla/datos/',import.meta.url)
const leer=n=>JSON.parse(gunzipSync(readFileSync(new URL(n+'.bin',dir))))

instalarTerreno(leer('terreno'))
globalThis.BAQ_DATOS=Object.fromEntries(readdirSync(dir).filter(f=>f.endsWith('.bin')).map(f=>
 [f.slice(0,-4),readFileSync(new URL(f,dir)).toString('base64')]))
const red=await cargar(()=>{})
delete globalThis.BAQ_DATOS
import * as T from '../../../dist/three.module.min.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
import {inventarioNorte} from '../../../dist/barranquilla/inventarioNorte.js'
import {rioPatios84} from '../../../dist/barranquilla/rioPatios84.js'
const nombres=[
 "osm_-5005_701569324",
 "osm_-6005_696644100",
 "osm_-6004_697240960",
 "cat_-7005_24619",
 "osm_-7005_696669998",
 "osm_-7005_675205033",
 "cat_-7005_286921",
 "osm_-7005_696669996",
 "osm_-8006_674912663",
 "osm_-8006_674746539",
 "osm_-8005_675452126",
 "osm_-8005_696671578",
 "osm_-8005_682514530",
 "osm_-9005_682514534",
 "osm_-8005_682514529",
 "osm_-8005_682514528",
 "osm_-8005_682514527",
 "osm_-8005_682514531",
 "osm_-8005_682514532",
 "osm_-9005_682514533",
 "osm_-9005_682514535",
 "osm_-8005_696671580",
 "osm_-9005_682514539",
 "osm_-9005_675027251",
 "osm_-9005_682514537",
 "osm_-6004_756492312",
 "cat_-9006_24810",
 "osm_-6004_697240961",
 "osm_-6005_696644094",
 "osm_-6005_696644095",
 "osm_-6005_696644097",
 "osm_-8005_675452125",
 "cat_-8006_24109",
 "cat_-8006_23976",
 "cat_-8006_295303",
 "osm_-8005_675452137",
 "osm_-8006_675453304",
 "osm_-8006_675453305",
 "osm_-6005_696644093",
 "osm_-6005_696644096",
 "osm_-7005_696669995",
 "osm_-7005_696671063",
 "osm_-6004_697240431",
 "osm_-6005_742357236",
 "osm_-6005_696668457",
 "osm_-7005_696669997",
 "osm_-8006_674912664",
 "cat_-8006_22995",
 "cat_-8006_23842",
 "cat_-7005_24097",
 "cat_-6005_24471",
 "osm_-7005_675452128",
 "osm_-5005_701569325",
 "cat_-7006_24229",
 "osm_-8006_674746540",
 "osm_-8006_674746541",
 "osm_-7005_674911853",
 "osm_-7006_674912675",
 "osm_-8006_675005952",
 "osm_-7005_675205032",
 "osm_-7006_674747722",
 "osm_-7006_674747720",
 "osm_-7006_674747711",
 "osm_-7006_674747713",
 "osm_-7006_674747714",
 "osm_-7006_674749019",
 "osm_-6006_674998458"
]
const filas=new Map(inventarioNorte(red,true).map(q=>[q.id,q]))
assert.equal(nombres.length,rioPatios84.length)
let giros=0,controles=0
for(const [i,q] of rioPatios84.entries()){
 const f=filas.get(nombres[i])
 assert.equal(f.modelo,q.id,nombres[i])
 assert.equal(f.alto,q.alturaJuego)
 assert.equal(f.pisos,q.pisosJuego)
 const {x,z}=q.edificio
 assert.ok(!red.sectores.bloqueo(q.x,q.z,.51,0,'pie'),q.id)
 for(const cerca of [false,true]){
  const d=tallerUrbano(Math.floor(x/256),Math.floor(z/256),cerca)
  q.dibujar(d)
  const g=d.terminar()
  g.updateMatrixWorld(true)
  const m=g.getObjectByName(q.id+' · planta')
  const puntos=m.geometry.attributes.position
  // Comprobar todos los quiebres cartográficos en la cubierta.
  const plano=[]
  for(let j=0;j<puntos.count;j++){
   const p=new T.Vector3().fromBufferAttribute(puntos,j).applyMatrix4(m.matrixWorld)
   if(Math.abs(p.y-cota(x,z)-f.alto)<.006)plano.push(p)
  }
  for(let k=0;k<f.huella.length;k+=2){
   assert.ok(plano.some(p=>Math.hypot(p.x-f.huella[k],p.z-f.huella[k+1])<.007),q.id+' · quiebre '+k)
   controles++
  }
  const t=q.perspectivas[0],[u,h,v]=t.ojo
  assert.equal(t.vista,'planta')
  const r=new T.Raycaster(new T.Vector3(u,cota(...t.origen)+h,v),
   new T.Vector3(Math.sin(t.rumbo),-Math.tan(t.inclinacion),-Math.cos(t.rumbo)).normalize())
  const golpe=r.intersectObject(g,true)[0]
  assert.ok(golpe&&golpe.distance>1,q.id+' · cámara de planta')
  const ojo=new T.Vector3(q.x,cota(q.x,q.z)+1.65,q.z)
  const dir=new T.Vector3(Math.sin(q.a),-Math.tan(q.elevacion),-Math.cos(q.a)).normalize()
  assert.ok(new T.Raycaster(ojo,dir,.1,90).intersectObject(g,true).length,q.id+' · cámara de calle')
  giros+=2
 }
}
console.log('Riomar',nombres.length,'plantas',controles,'vértices y',giros,'encuadres en dos niveles de detalle')
