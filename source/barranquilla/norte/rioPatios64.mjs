// node source/barranquilla/norte/rioPatios64.mjs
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
import {rioPatios64} from '../../../dist/barranquilla/rioPatios64.js'
const nombres=[
 "osm_-8008_674166750",
 "osm_-8008_674475769",
 "osm_-7008_674166749",
 "osm_-8008_674475760",
 "osm_-8008_674475762",
 "osm_-8007_674283093",
 "osm_-8008_674283096",
 "osm_-8007_674283097",
 "osm_-8007_674283102",
 "osm_-9008_674308871",
 "osm_-9008_674308872",
 "osm_-9008_674308874",
 "osm_-9008_674308878",
 "osm_-9008_674393510",
 "osm_-9008_674393512",
 "osm_-8008_674608757",
 "osm_-9008_674610323",
 "osm_-9008_674610329",
 "osm_-9008_674610340",
 "osm_-9008_674610341",
 "osm_-9008_674610342",
 "osm_-9008_674610343",
 "osm_-9008_674610344",
 "osm_-8008_674264152",
 "osm_-8008_674264151",
 "osm_-8008_674264150",
 "osm_-8008_674420456",
 "osm_-8008_674283095",
 "osm_-9008_674419853",
 "cat_-8008_38039",
 "osm_-9008_674098225",
 "osm_-8008_674264153",
 "osm_-8008_674264154",
 "osm_-8008_674264155",
 "osm_-8008_674264159",
 "osm_-8008_674283094",
 "osm_-8008_674308882",
 "osm_-8008_674308883",
 "osm_-8008_674393500",
 "osm_-8008_674393502",
 "osm_-8008_674393506",
 "osm_-8008_674512113",
 "osm_-8008_674512114",
 "osm_-8008_674512115",
 "osm_-8008_674675050",
 "osm_-8008_674675053",
 "osm_-8008_674675055",
 "osm_-8008_674675062",
 "osm_-8008_674675065",
 "osm_-8008_674098222",
 "osm_-9009_674098231",
 "osm_-8008_674264160",
 "osm_-8008_674264161",
 "osm_-8008_674264164",
 "osm_-8008_674264165",
 "osm_-8008_674393504",
 "osm_-8008_674393508",
 "osm_-9008_674419852",
 "osm_-8008_674675067",
 "osm_-7008_674475765",
 "osm_-7008_674138031",
 "osm_-7008_674475764"
]
const filas=new Map(inventarioNorte(red,true).map(q=>[q.id,q]))
assert.equal(nombres.length,rioPatios64.length)
let giros=0,controles=0
for(const [i,q] of rioPatios64.entries()){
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
