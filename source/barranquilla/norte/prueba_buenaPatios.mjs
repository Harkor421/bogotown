// Desde la raíz del proyecto, ejecutar node source/barranquilla/norte/prueba_buenaPatios.mjs
// El lienzo solo ejecuta la rutina de dibujo. La prueba mide geometría y cobertura.
import assert from 'node:assert/strict'
import {readdirSync,readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../../../dist/three.module.min.js'
import {cargar} from '../../../dist/barranquilla/geografia.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'

import {ocupa} from '../../../dist/barranquilla/huellas.js'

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
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'

const suelos=new Map(leer('suelos').filter(t=>t[1]===9).map(([id,,p])=>[id,p]))
const patios=[
 ['buena-vizcaya-piscina',[1244655626,1244655627]],
 ['buena-castellana-piscina',[1244655635]],
 ['buena-alameda-piscina',[1275818921]]
]
let total=0
for(const [id,ids] of patios){
 const q=red.norte.get(id)
 assert.ok(q?.aPie&&q.fuente&&q.alcance,id+' debe tener una visita propia')
 assert.equal(q.ocultar.length,0,id+' no puede sustituir fachadas')
 assert.equal(q.solidos.length,ids.length,id)
 const {x,z,a,elevacion,radio}=q
 assert.ok(!red.sectores.bloqueo(x,z,.51,0,'pie'),id+' · llegada bloqueada')
 const cam=new T.PerspectiveCamera(59,390/844,.13,180)
 cam.position.set(x,cota(x,z)+1.65,z)
 cam.lookAt(x+Math.sin(a),cam.position.y-Math.tan(elevacion),z-Math.cos(a))
 cam.updateMatrixWorld()
 const ray=new T.Raycaster(cam.position,cam.getWorldDirection(new T.Vector3()),.13,70)
 const cuentas=[]
 for(const detalle of [false,true]){
  const objetos=[],laminas=[]
  let n=0
  for(let i=Math.floor((x-radio)/256);i<=Math.floor((x+radio)/256);i++)
  for(let j=Math.floor((z-radio)/256);j<=Math.floor((z+radio)/256);j++){
   const d=tallerUrbano(i,j,detalle)
   q.dibujar(d)
   const grupo=d.terminar()
   grupo.updateMatrixWorld(true)
   for(const m of grupo.children){
    objetos.push(m)
    if(m.isInstancedMesh){
     assert.ok(m.instanceMatrix.array.every(Number.isFinite),id)
     if(m.instanceColor)assert.ok(m.instanceColor.array.every(Number.isFinite),id)
     n+=m.count
    }else laminas.push(m)
   }
  }
  cuentas.push(n)
  assert.equal(laminas.length,detalle?1:0,id+' · cantidad de planos de agua')
  const frente=ray.intersectObjects(objetos,false)[0]
  assert.ok(frente&&q.solidos.some(p=>ocupa(p,frente.point.x,frente.point.z,0)),
   id+' · el centro de la vista debe quedar en el agua')
  if(!detalle)continue
  assert.equal(frente.object,laminas[0],id+' · hay un obstáculo delante del agua')
  assert.ok(red.sectores.bloqueo(frente.point.x,frente.point.z,.21,0,'pie'),id+' · vaso sin colisión')
  const abajo=new T.Vector3(0,-1,0)
  for(const [j,osm] of ids.entries()){
   const p=q.solidos[j],original=suelos.get(osm)
   assert.ok(original,'No aparece la piscina '+osm)
   assert.deepEqual(original.slice(-2),original.slice(0,2))
   assert.deepEqual(Array.from(p,y=>Math.round(y*10)),original.slice(0,-2),id+' · contorno distinto')
   const nivel=cota(p[0],p[1])
   for(let k=0;k<p.length;k+=2){
    const X=p[k],Z=p[k+1]
    assert.ok(Math.abs(cota(X,Z)-nivel)<.001,id+' · vaso desnivelado')
    const rayo=new T.Raycaster(new T.Vector3(X,nivel+4,Z),abajo,.1,5)
    const impacto=rayo.intersectObjects(laminas,false)[0]
    assert.ok(impacto&&impacto.point.y>nivel&&impacto.point.y<nivel+.25,id+' · esquina fuera del plano')
    total++
   }
  }
 }
 assert.ok(cuentas[0]>0&&cuentas[0]<cuentas[1]&&cuentas[1]<750,id+' · presupuesto de instancias')
 console.log(id,ids.length,'vasos · instancias',...cuentas)
}
assert.equal(total,51)
console.log(total,'vértices en cuatro vasos y tres vistas')
