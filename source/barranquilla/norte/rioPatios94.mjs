// node source/barranquilla/norte/rioPatios94.mjs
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
import {rioPatios94} from '../../../dist/barranquilla/rioPatios94.js'
const nombres=[
 "osm_-8006_675016339",
 "osm_-9006_675467266",
 "osm_-9006_674742667",
 "cat_-9006_31629",
 "osm_-9006_674742668",
 "osm_-9006_674742669",
 "osm_-9006_674742673",
 "osm_-9006_675016341",
 "osm_-9006_675027886",
 "osm_-9006_675467270",
 "osm_-9006_675467271",
 "osm_-8007_674644012",
 "osm_-8007_674283091",
 "osm_-8008_674166766",
 "osm_-8007_674283090",
 "osm_-8007_674283101",
 "osm_-7008_674475767",
 "osm_-8007_674720630",
 "osm_-9007_674728105",
 "osm_-9006_674742671",
 "osm_-9006_675012496",
 "osm_-10006_675028702",
 "osm_-10006_674225230",
 "osm_-10005_674225244",
 "osm_-11005_683751237",
 "osm_-10005_683751261",
 "osm_-11005_683751272",
 "osm_-11006_674225240",
 "osm_-9007_675009975",
 "osm_-8008_674308880",
 "osm_-8008_674098224",
 "osm_-10006_1092168507",
 "osm_-11006_1092168509",
 "osm_-10006_1092168513",
 "osm_-11006_674225250",
 "osm_-8008_674419855",
 "osm_-9007_674612037",
 "osm_-9007_674612049",
 "osm_-9007_674612050",
 "osm_-9007_674612051",
 "osm_-10007_675009974",
 "osm_-10006_675631319",
 "osm_-11005_683749143",
 "osm_-10008_675043618",
 "osm_-10008_675043617",
 "osm_-10008_675043620",
 "osm_-10008_675170085",
 "osm_-10008_675173075",
 "cat_-11005_40676",
 "osm_-11005_674225256",
 "osm_-10005_674225241",
 "osm_-11005_683749140",
 "osm_-11005_683749141",
 "osm_-10006_674225237",
 "osm_-10006_674225249",
 "osm_-10006_674225253",
 "osm_-10006_674225231",
 "osm_-11006_674225251",
 "osm_-10006_674225252",
 "osm_-10006_675622464",
 "osm_-11006_1092168508",
 "cat_-9006_40486",
 "osm_-10006_444793254",
 "osm_-9006_675027884",
 "osm_-9005_675027885",
 "osm_-10006_675622462",
 "osm_-10006_675179482",
 "osm_-10006_675622466",
 "osm_-9006_675012501",
 "osm_-9006_675016347",
 "osm_-10007_675043629",
 "osm_-10007_675043630",
 "osm_-10007_675043631",
 "osm_-10007_675173069",
 "osm_-10007_675176175",
 "osm_-10007_675176176",
 "osm_-9006_675467267",
 "osm_-9006_674742672",
 "osm_-8008_674420457",
 "osm_-8008_674420458",
 "osm_-8008_674264162",
 "cat_-9009_33947",
 "cat_-8007_41352"
]
const filas=new Map(inventarioNorte(red,true).map(q=>[q.id,q]))
assert.equal(nombres.length,rioPatios94.length)
let giros=0,controles=0
for(const [i,q] of rioPatios94.entries()){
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
