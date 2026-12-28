import assert from 'node:assert/strict'
import {readdirSync,readFileSync} from 'node:fs'
import {cargar,archivo,lotes,celdas,ruta} from '../../../dist/barranquilla/geografia.js'
import {instalarTerreno} from '../../../dist/barranquilla/terreno.js'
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
const ctx={save(){},translate(){},beginPath(){},rect(){},clip(){},restore(){},fillText(){}}
globalThis.document={createElement:()=>({getContext:()=>ctx})}
for(const detalle of [false,true]){
 let instancias=0,letras=0
 for(const i of [-13,-12])for(const j of [-8,-7]){
  const d=tallerUrbano(i,j,detalle)
  q.dibujar(d)
  for(const o of d.terminar().children){
   if(o.isInstancedMesh){
    assert.ok(o.instanceMatrix.array.every(Number.isFinite))
    assert.ok(o.instanceColor.array.every(Number.isFinite))
    instancias+=o.count
   }else{
    assert.ok(o.geometry.attributes.position.array.every(Number.isFinite))
    letras+=o.geometry.attributes.position.count/4
   }
  }
 }
 assert.ok(instancias>200&&instancias<4200)
 assert.equal(letras,detalle?3:0)
 console.log(detalle?'Cerca':'Lejos',instancias,'instancias y',letras,'rótulos')
}
