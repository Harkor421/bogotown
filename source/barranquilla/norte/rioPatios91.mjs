// node source/barranquilla/norte/rioPatios91.mjs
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
import {rioPatios91} from '../../../dist/barranquilla/rioPatios91.js'
const nombres=[
 "osm_-9007_674645877",
 "osm_-9006_674742662",
 "osm_-9007_675176174",
 "osm_-9007_674645850",
 "osm_-9007_674645852",
 "osm_-9007_674645848",
 "osm_-9006_675179498",
 "osm_-9007_674645846",
 "osm_-9007_674645844",
 "osm_-9006_674742660",
 "osm_-9006_675179490",
 "osm_-10007_675179494",
 "osm_-9007_675179496",
 "osm_-9006_675179502",
 "osm_-9007_674645857",
 "cat_-9007_42125",
 "osm_-9007_674645861",
 "osm_-9007_674645859",
 "cat_-9007_42147",
 "osm_-9007_674645854",
 "osm_-9007_674645879",
 "osm_-9007_674645880",
 "osm_-9007_674645882",
 "osm_-9006_674742670",
 "osm_-9007_674645871",
 "osm_-9007_674645869",
 "osm_-9007_674645873",
 "osm_-9007_674645875",
 "osm_-9007_674728104"
]
const filas=new Map(inventarioNorte(red,true).map(q=>[q.id,q]))
assert.equal(nombres.length,rioPatios91.length)
let giros=0,controles=0
for(const [i,q] of rioPatios91.entries()){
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
