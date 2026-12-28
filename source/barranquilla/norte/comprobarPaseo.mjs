import{gunzipSync}from'node:zlib'
import{readFileSync}from'node:fs'
import assert from'node:assert/strict'
import {paseo99} from '../../../dist/barranquilla/paseo99.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
import {instalarTerreno} from '../../../dist/barranquilla/terreno.js'
import {ocupa} from '../../../dist/barranquilla/huellas.js'
const datos=f=>JSON.parse(gunzipSync(readFileSync(new URL('../../../dist/barranquilla/datos/'+f+'.bin',import.meta.url))))
const [vista]=paseo99
instalarTerreno(datos('terreno'))
globalThis.document={createElement:()=>({getContext:()=>({fillRect(){},fillText(){}})})}
const parques=datos('sectores').parques.filter(([id])=>id>=405245834&&id<=405245837)
assert.equal(parques.length,4)
const rutas=parques.flatMap(q=>q[6]).map(p=>p.map(v=>v/10))
function distancia(x,z){
 let minimo=Infinity
 for(const p of rutas)for(let i=2;i<p.length;i+=2){
  const a=p[i-2],b=p[i-1],u=p[i]-a,v=p[i+1]-b
  const t=Math.max(0,Math.min(1,((x-a)*u+(z-b)*v)/(u*u+v*v)))
  minimo=Math.min(minimo,Math.hypot(x-a-t*u,z-b-t*v))
 }
 return minimo
}
assert.ok(distancia(vista.x,vista.z)<.1)
assert.ok(ocupa(vista.huella,-2916.2,-1690.69,.02))
assert.ok(!ocupa(vista.huella,vista.x,vista.z,.65))
for(const detalle of [true,false]){
 let instancias=0,arboles=0
 for(let i=-13;i<=-11;i++)for(let j=-9;j<=-6;j++){
  const d=tallerUrbano(i,j,detalle)
  vista.dibujar(d)
  const g=d.terminar()
  for(const [x,z] of g.userData.vegetacion){
   assert.ok(distancia(x,z)>1.5,'Árbol dentro de un sendero '+[x,z])
   arboles++
  }
  for(const m of g.children)if(m.isInstancedMesh){
   assert.ok(m.instanceMatrix.array.every(Number.isFinite))
   assert.ok(m.instanceColor.array.every(Number.isFinite))
   instancias+=m.count
  }
 }
 assert.ok(instancias>100&&instancias<(detalle?2400:400))
 if(detalle)assert.ok(arboles>=40)
 console.log('Paseo 99', {detalle,instancias,arboles})
}
