import assert from 'node:assert/strict'
import {readdirSync,readFileSync} from 'node:fs'
import {cargar,archivo,lotes,celdas,ruta} from '../../../dist/barranquilla/geografia.js'
import * as T from '../../../dist/three.module.min.js'
import {palmAvenue} from '../../../dist/barranquilla/palmAvenue.js'
import {cota,instalarTerreno} from '../../../dist/barranquilla/terreno.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
import {ocupa} from '../../../dist/barranquilla/huellas.js'
import {torresPlaza} from '../../../dist/barranquilla/torresPlaza.js'

const datos=new URL('../../../dist/barranquilla/datos/',import.meta.url)
globalThis.BAQ_DATOS=Object.fromEntries(readdirSync(datos)
 .filter(f=>f.endsWith('.bin')&&!f.startsWith('miniaturas'))
 .map(f=>[f.slice(0,-4),readFileSync(new URL(f,datos)).toString('base64')]))
instalarTerreno(await archivo('terreno'))
const red=await cargar(()=>{})
delete globalThis.BAQ_DATOS
const [q]=torresPlaza
function cuerpos(x,z,r){
 const ids=[]
 celdas(x,z,169,k=>{
  for(const b of lotes(red.manzanas.get(k)))if(b.huella&&ocupa(b.huella,x,z,r))ids.push(b.osm??b.catastro)
 })
 return ids
}
assert.deepEqual(q.ocultar.map(([x,z])=>cuerpos(x,z,.016)),[[683336618],[696277618]])
assert.deepEqual(cuerpos(q.x,q.z,.7),[])
assert.ok(!red.agua(q.x,q.z)&&!red.sectores.bloqueo(q.x,q.z,.38,0,'pie'))
assert.ok(red.cerca(q.x,q.z,1,16).d>3.5)
assert.ok(ocupa(q.huella,-3024.91,-1803.58,.01))
assert.ok(!ocupa(q.huella,-2881,-1669,.01))
if(red.norte.has(q.id)){
 const destino=red.norte.get(q.id)
 for(const peaton of [false,true])assert.ok(ruta(red,red.inicio('ventana'),destino,peaton).length>1)
 assert.ok(red.solidosNorte(-3024.91,-1803.58,.06,1.37))
 assert.ok(!red.solidosNorte(q.x,q.z,.7,0))
 for(const id of [683336618,696277618])assert.ok([...red.reemplazosNorte.values()].some(s=>s.has('o'+id)))
 console.log('Colisión y rutas peatonal y vehicular comprobadas')
}
const ctx={save(){},translate(){},beginPath(){},rect(){},clip(){},restore(){},fillText(){},fillRect(){}}
globalThis.document={createElement:()=>({getContext:()=>ctx})}
for(const detalle of [false,true]){
 const hotel=[]
 let instancias=0,letras=0,agua
 for(const i of [-13,-12])for(const j of [-8,-7]){
  const d=tallerUrbano(i,j,detalle)
  q.dibujar(d)
  for(const o of d.terminar().children){
   o.updateMatrixWorld()
   hotel.push(o)
   if(o.isInstancedMesh){
    assert.ok(o.instanceMatrix.array.every(Number.isFinite))
    assert.ok(o.instanceColor.array.every(Number.isFinite))
    instancias+=o.count
   }else{
    assert.ok(o.geometry.attributes.position.array.every(Number.isFinite))
    if(o.name==='Piso de galería'){
     assert.ok(!agua&&o.receiveShadow&&o.material.map.isCanvasTexture)
     agua=o
    }else letras+=o.geometry.attributes.position.count/4
   }
  }
 }
 assert.ok(instancias>200&&instancias<4200)
 assert.equal(letras,detalle?4:0)
 assert.equal(!!agua,detalle)
 if(detalle)terraza(hotel,agua)
 console.log(detalle?'Cerca':'Lejos',instancias,'instancias y',letras,'rótulos')
}

function terraza(hotel,agua){
 const palma=[]
 for(const j of [-8,-7]){
  const d=tallerUrbano(-12,j,true)
  palmAvenue[0].dibujar(d)
  for(const m of d.terminar().children){
   m.updateMatrixWorld()
   palma.push(m)
  }
 }
 const logo=new T.Vector3(-2999.15,cota(-3022.3,-1801.25)+7.32,-1809.30)
 for(const [a,b] of [[-2994,-1798],[-2998,-1794],[-2983,-1799]]){
  const ojo=new T.Vector3(a,cota(a,b)+1.65,b)
  const r=new T.Raycaster(ojo,logo.clone().sub(ojo).normalize(),.04,45).intersectObjects(hotel,false)[0]
  assert.equal(r?.object.name,'Paños de fachada')
  assert.ok(r.point.distanceTo(logo)<.02)
 }
 const blanco=new T.Vector3(-2963.84,cota(-2944.7,-1863.8)+63.52,-1863.46)
 const [aerea,piscina]=q.perspectivas
 assert.deepEqual(q.perspectivas.map(v=>v.vista),['terraza','piscina'])
 assert.ok(Math.abs(agua.position.y-cota(...aerea.origen)-45.405)<.001)
 // Los ejes largos del agua y del testero son paralelos.
 assert.ok(Math.abs(agua.rotation.y-Math.atan2(4.2,22.8))<.001)
 for(const v of [aerea,piscina]){
  const [x,y,z]=v.ojo
  const ojo=new T.Vector3(x,cota(...v.origen)+y,z)
  const direccion=new T.Vector3(Math.sin(v.rumbo),-Math.tan(v.inclinacion),-Math.cos(v.rumbo)).normalize()
  for(const aspecto of [390/844,16/9]){
   const campo=Math.max(v.campo+12*Math.max(0,1-aspecto),Math.min(105,360/Math.PI*Math.atan(v.encuadre/aspecto)))
   const cam=new T.PerspectiveCamera(campo,aspecto,.04,220)
   cam.position.copy(ojo)
   cam.lookAt(ojo.clone().add(direccion))
   cam.updateMatrixWorld()
   const punto=(v===aerea?agua.position:blanco).clone().project(cam)
   assert.ok(Math.max(Math.abs(punto.x),Math.abs(punto.y))<.97&&punto.z<1)
  }
  const rayo=destino=>new T.Raycaster(ojo,destino.clone().sub(ojo).normalize(),.04,122)
   .intersectObjects([...hotel,...palma],false)
   .find(t=>!t.object.material.transparent)
  assert.equal(rayo(agua.position)?.object,agua)
  if(v===piscina){
   const testero=rayo(blanco)
   assert.ok(palma.includes(testero?.object)&&testero.point.distanceTo(blanco)<.32)
  }
 }
}
