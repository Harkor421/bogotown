// Prueba de anclaje al POT, sustitución visual y construcción de las
// instancias de Villa Santos. Se ejecuta con Node 20 o posterior.
import {Raycaster,Vector3} from '../../../dist/three.module.min.js'
import assert from 'node:assert/strict'
import {readdirSync,readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {indiceBarrios} from '../../../dist/barranquilla/barrios.js'
import {cargar,lotes,celdas} from '../../../dist/barranquilla/geografia.js'
import {ocupa} from '../../../dist/barranquilla/huellas.js'
import {villaFotos} from '../../../dist/barranquilla/villaFotos.js'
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

const registros={
 'villa-skorpio':[751540776],
 'villa-alameda-towers':[674278639,674278642],
 'villa-alameda-100':[751892514,751877389],
 'villa-la-ria':[676318919,676318917],
 'villa-onix':[751884088],
 'villa-luxor':[703270352],
 'villa-sunset-100':[751540779,751540778]
}
assert.deepEqual(villaFotos.map(v=>v.id).sort(),Object.keys(registros).sort())
globalThis.document={createElement(){return {getContext(){return {
 createLinearGradient(){return {addColorStop(){}}},fillRect(){},moveTo(){},quadraticCurveTo(){},stroke(){},
 save(){},translate(){},beginPath(){},rect(){},clip(){},restore(){},fillText(){}
}}}}}
let total=0
for(const v of villaFotos){
 const {x,z,id,a,radio}=v
 assert.equal(red.norte.get(id)?.n,v.n,id)
 assert.equal(barrio(x,z),'Villa Santos',id)
 assert.ok(red.cerca(x,z,1,7)&&!red.agua(x,z),id)
 assert.ok(!red.solidosNorte(x,z,.71,0)&&!red.sectores.bloqueo(x,z,.71,0,'pie'),id)
 assert.deepEqual(enPunto(x,z,.71),[],id)
 assert.ok([x,z,cota(x,z),a,v.elevacion].every(Number.isFinite),id)
 assert.equal(new URL(v.fuente).protocol,'https:')
 if(v.residenciaPropia)assert.equal(red.residencias.get('residencia-'+v.residenciaPropia)?.accesoPropio,true,id)
 if(v.desnivel){
  const cotas=v.ocultar.map(([x,z])=>cota(x,z))
  for(const [j,y] of cotas.entries())assert.ok(Math.abs(y-cotas[0]-v.desnivel[j])<.025,'desnivel de '+id)
 }
 const edificios=registros[id]
 assert.deepEqual(v.ocultar.map(([u,w])=>{
  const ids=enPunto(u,w,.024)
  assert.equal(ids.length,1,id)
  assert.equal(barrio(u,w),'Villa Santos',id)
  assert.ok([...red.reemplazosNorte.values()].some(s=>s.has('o'+ids[0])),id)
  return ids[0]
 }),edificios)
 // El rayo de la cámara debe alcanzar la manzana correcta antes de otra construcción.
 let hit=[]
 for(let l=.25;l<75&&!hit.length;l+=.25)hit=enPunto(x+l*Math.sin(a),z-l*Math.cos(a),.15)
 assert.ok(hit.some(k=>edificios.includes(k)),id+' · obstrucción '+hit)
 const cantidad=[]
 for(const detalle of [false,true]){
  let n=0,textos=0
  const cuerpos=[],centros=[]
  for(let i=Math.floor((x-radio)/256);i<=Math.floor((x+radio)/256);i++)
  for(let j=Math.floor((z-radio)/256);j<=Math.floor((z+radio)/256);j++){
   const d=tallerUrbano(i,j,detalle)
   v.dibujar(d)
   for(const obj of d.terminar().children){
    if(obj.isInstancedMesh){
     assert.ok(obj.instanceMatrix.array.every(Number.isFinite))
     assert.ok(obj.instanceColor.array.every(Number.isFinite))
     n+=obj.count
     cuerpos.push(obj)
    }else{
     assert.ok(obj.geometry.attributes.position.array.every(Number.isFinite))
     const p=obj.geometry.attributes.position
     if(obj.name==='Piso de galería')continue
     textos+=p.count/4
     for(let k=0;k<p.count;k+=4){
      const u=new Vector3().fromBufferAttribute(p,k),m=new Vector3().fromBufferAttribute(p,k+2)
      centros.push(u.add(m).multiplyScalar(.5))
     }
    }
   }
  }
  assert.ok(detalle?textos>0:!textos,id)
  if(detalle){
   const ojo=new Vector3(x,cota(x,z)+1.65,z)
   // Umbral de composición. Al menos un rótulo a menos de 17° del eje
   // horizontal y 21° del vertical con un rayo libre hasta su centro.
   const visible=centros.some(p=>{
    const dir=p.clone().sub(ojo),l=dir.length()
    if(Math.cos(Math.atan2(dir.x,-dir.z)-a)<Math.cos(17*Math.PI/180))return false
    if(Math.abs(Math.asin(dir.y/l)+v.elevacion)>21*Math.PI/180)return false
    return !new Raycaster(ojo,dir.normalize(),.1,l-.005).intersectObjects(cuerpos,false).length
   })
   assert.ok(visible,id+' · rótulo oculto')
  }
  cantidad.push(n)
 }
 assert.ok(cantidad[0]>50&&cantidad[0]<cantidad[1]&&cantidad[1]<1550,id)
 total+=cantidad[1]
 console.log(id,edificios.join(' + '),cantidad.join(' / '))
}
assert.ok(total<5900)
console.log('Instancias cercanas',total)

// Alameda 100-46. El contorno anterior atravesaba el vaso del patio.
// Revisar ambos lados largos y las cabeceras con el radio de un peatón.
{
 const q=red.norte.get('villa-alameda-100')
 const [X,Z]=q.perspectivas[0].origen,a=-.539162,C=Math.cos(a),S=Math.sin(a)
 assert.deepEqual(q.perspectivas.map(t=>t.vista),['piscina','terraza','calle-100','torre-100'])
 for(let j=0;j<100;j++){
  const t=j/99
  for(const s of [-1,1])for(const [u,v] of [[2.205+9.004*s,4.198*(t-.5)],[2.205+18.008*(t-.5),2.099*s]]){
   const x=X+u*C+v*S,z=Z-u*S+v*C
   assert.ok(!enPunto(x,z,.51).includes(751877389),'Agua dentro de la torre de la calle 100')
  }
 }
 for(const {ojo:[x,h,z],vista} of q.perspectivas){
  assert.ok(!red.solidosNorte(x,z,.22,h),'Alameda · rejas en '+vista)
  if(h<5)assert.deepEqual(enPunto(x,z,.22),[],vista)
 }
 console.log('Alameda · 400 puntos junto al agua y cuatro cámaras')
}
