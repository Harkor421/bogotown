// node source/barranquilla/norte/rioPatios59.mjs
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
import {rioPatios59} from '../../../dist/barranquilla/rioPatios59.js'
const nombres=[
 "osm_-8007_674644008",
 "osm_-9007_674612047",
 "osm_-10007_675043632",
 "osm_-9007_674612045",
 "osm_-9007_674612046",
 "osm_-9007_674612048",
 "osm_-8007_674644006",
 "osm_-8007_674644010",
 "osm_-9007_674644013",
 "osm_-9007_674644015",
 "osm_-10007_675009978",
 "osm_-10007_675009987",
 "osm_-8007_675016340",
 "osm_-8006_675016342",
 "osm_-9006_675016344",
 "osm_-10008_675043619",
 "osm_-10007_675043622",
 "osm_-10007_675043623",
 "osm_-10007_675043628",
 "osm_-10007_675173068",
 "osm_-10007_675173072",
 "osm_-10007_675173078",
 "cat_-8007_41348",
 "osm_-8007_674644009",
 "osm_-9007_674608756",
 "osm_-9007_674608769",
 "osm_-9007_674612034",
 "osm_-8007_674608772",
 "osm_-9007_674608755",
 "cat_-9008_26944",
 "cat_-8007_40678",
 "osm_-9007_674608753",
 "osm_-9007_674608754",
 "osm_-9007_674608768",
 "osm_-9007_674608770",
 "osm_-9007_674608771",
 "osm_-9008_674610332",
 "osm_-9008_674612035",
 "osm_-9008_674612036",
 "osm_-9008_674612052",
 "osm_-9008_674612053",
 "osm_-9007_674724389",
 "osm_-9007_674724390",
 "osm_-9007_674724398",
 "osm_-9008_675009989",
 "osm_-9008_675009992",
 "osm_-10008_675043616",
 "osm_-10008_675173074",
 "osm_-10008_675173076",
 "osm_-8007_674643119",
 "osm_-8008_674608760",
 "osm_-8008_674608761",
 "osm_-9008_674608764",
 "osm_-8007_674724392",
 "osm_-9008_674610337",
 "osm_-9008_674610333",
 "cat_-9008_24091",
 "cat_-9008_25101",
 "osm_-8007_674283104",
 "osm_-9008_674308873",
 "osm_-9008_674393511",
 "osm_-8007_674512110",
 "osm_-8007_674512112",
 "osm_-8008_674608762",
 "osm_-9008_674608763",
 "osm_-9008_674610334",
 "osm_-9008_674610335",
 "osm_-8007_674643104",
 "osm_-8007_674720632",
 "osm_-8007_674724387",
 "osm_-9007_674724395"
]
const filas=new Map(inventarioNorte(red,true).map(q=>[q.id,q]))
assert.equal(nombres.length,rioPatios59.length)
let giros=0,controles=0
for(const [i,q] of rioPatios59.entries()){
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
console.log('Altos de Riomar',nombres.length,'plantas',controles,'vértices y',giros,'encuadres en dos niveles de detalle')
