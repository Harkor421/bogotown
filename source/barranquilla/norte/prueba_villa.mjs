// Prueba de anclaje al POT, sustitución visual y construcción de las
// instancias de Villa Santos. Se ejecuta con Node 20 o posterior.
import assert from 'node:assert/strict'
import * as T from '../../../dist/three.module.min.js'
import {readdirSync,readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {indiceBarrios} from '../../../dist/barranquilla/barrios.js'
import {cargar,lotes,celdas} from '../../../dist/barranquilla/geografia.js'
import {ocupa} from '../../../dist/barranquilla/huellas.js'
import {villaSantos} from '../../../dist/barranquilla/villaSantos.js'
const datos=new URL('../../../dist/barranquilla/datos/',import.meta.url)
const leer=f=>readFileSync(new URL(f,datos))
const json=f=>JSON.parse(gunzipSync(leer(f+'.bin')))
instalarTerreno(json('terreno'))
const pot=json('barrios')
const barrio=indiceBarrios(pot.lista||pot)
globalThis.BAQ_DATOS=Object.fromEntries(readdirSync(datos)
 .filter(f=>f.endsWith('.bin')&&!f.startsWith('miniaturas'))
 .map(f=>[f.slice(0,-4),leer(f).toString('base64')]))
const red=await cargar(()=>{})
delete globalThis.BAQ_DATOS
const franjas=new Map()
function enPunto(x,z,r){
 const ids=[]
 celdas(x,z,220,k=>{
  if(!franjas.has(k))franjas.set(k,lotes(red.manzanas.get(k)))
  for(const b of franjas.get(k)){
   if(b.huella&&ocupa(b.huella,x,z,r))ids.push(b.osm??b.catastro)
  }
 })
 return ids
}
const lotesEsperados=[483867056,670036435,676311618,676311619,670036434]
const borrados=[]
assert.equal(villaSantos.length,4)
for(const v of villaSantos){
 const {x,z,id}=v
 assert.equal(red.norte.get(id)?.n,v.n,id)
 assert.equal(barrio(x,z),'Villa Santos',id)
 assert.ok(red.cerca(x,z,1,7)&&!red.agua(x,z),id)
 assert.ok(!red.solidosNorte(x,z,.7,0),id)
 assert.deepEqual(enPunto(x,z,.7),[],id)
 assert.ok([x,z,cota(x,z),v.a,v.elevacion].every(Number.isFinite),id)
 for(const [u,w] of v.ocultar){
  const en=enPunto(u,w,.026)
  assert.equal(en.length,1,id)
  assert.equal(barrio(u,w),'Villa Santos')
  assert.ok([...red.reemplazosNorte.values()].some(s=>s.has('o'+en[0])),id)
  borrados.push(...en)
 }
 console.log(v.id,x.toFixed(2),z.toFixed(2),'· acceso comprobado')
}
assert.deepEqual(borrados.sort(),lotesEsperados.sort())
assert.ok(red.solidosNorte(-3978,-1573,.12,1.5))
assert.ok(!red.solidosNorte(-3978,-1573,.12,22))
// El lienzo de texto se sustituye por un receptor mínimo para Three.js.
const textos=[]
globalThis.document={createElement(){return {getContext(){return {
 fillRect(){},fillText(t){textos.push(t)},save(){},restore(){},translate(){},
 beginPath(){},rect(){},clip(){}
}}}}}
for(const detalle of [false,true]){
 let n=0,rotulos=0
 for(const j of [-7,-6]){
  const d=tallerUrbano(-16,j,detalle)
  for(const e of villaSantos)e.dibujar(d)
  for(const obj of d.terminar().children){
   if(obj.isInstancedMesh){
    assert.ok(obj.instanceMatrix.array.every(Number.isFinite))
    assert.ok(obj.instanceColor.array.every(Number.isFinite))
    n+=obj.count
   }else{
    assert.ok(obj.geometry.attributes.position.array.every(Number.isFinite))
    rotulos+=obj.geometry.attributes.position.count/4
   }
  }
 }
 assert.ok(n>800&&n<5200)
 assert.ok(detalle?rotulos>=6:rotulos===0)
 console.log(detalle?'Cerca':'Lejos',n,'instancias y',rotulos,'rótulos')
}

// El hotel de la 107 cambió de nombre. La URL antigua sigue siendo válida.
const sky=villaSantos.find(v=>v.id==='ghl-collection')
assert.ok(sky.n.includes('Sky Collection')&&sky.n.includes('GHL Collection'))
assert.ok(textos.some(t=>t.includes('SKY COLLECTION')))
assert.ok(textos.includes('GHL HOTEL'))
const d=tallerUrbano(-16,-7,true)
sky.dibujar(d)
const grupo=d.terminar()
grupo.updateMatrixWorld(true)
const ondas=grupo.getObjectByName('Sky · piso de ondas')
assert.ok(ondas.material.map.isDataTexture&&ondas.material.map.generateMipmaps)
assert.ok(ondas.material.map.repeat.x>4&&ondas.material.map.repeat.y>9)
const letras=grupo.children.find(o=>o.name==='Paños de fachada').geometry.attributes.position
assert.equal(letras.count,8)
for(const p of sky.perspectivas){
 const [x,y,z]=p.ojo,cam=new T.PerspectiveCamera(p.campo,1,.08,165)
 cam.position.set(x,y+cota(...p.origen),z)
 cam.lookAt(x+Math.sin(p.rumbo),cam.position.y-Math.tan(p.inclinacion),z-Math.cos(p.rumbo))
 cam.updateMatrixWorld()
 const r=new T.Raycaster()
 r.setFromCamera({x:0,y:0},cam)
 const hit=r.intersectObjects(grupo.children,false)[0]
 assert.ok(hit&&hit.distance>6)
 if(p.vista==='terraza'||p.vista==='piscina'){
  assert.equal(hit.object.name,'Piso de galería')
  assert.ok(hit.object.material.isMeshLambertMaterial)
  assert.ok(Math.abs(hit.point.y-cota(...p.origen)-43.945)<.01)
 }else{
  assert.equal(p.vista,'azotea')
  const centro=new T.Vector3().fromBufferAttribute(letras,0)
   .lerp(new T.Vector3().fromBufferAttribute(letras,2),.5)
  const v=centro.clone().project(cam)
  assert.ok(Math.abs(v.x)<.85&&Math.abs(v.y)<.85)
  const dir=centro.sub(cam.position),l=dir.length()
  const ray=new T.Raycaster(cam.position,dir.normalize(),.1,l-.003)
  assert.equal(ray.intersectObjects(grupo.children,false).length,0)
 }
}
