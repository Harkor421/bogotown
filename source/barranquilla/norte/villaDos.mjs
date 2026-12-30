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
import {villaDos} from '../../../dist/barranquilla/villaDos.js'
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
 'villa-lanzerotti-2':[751892505],
 'villa-quintas-bellavista':[
  751946923,751946924,751946926,751946927,751946928,751946929,751946930,751946931,751946932,
  751946933,751946934,751946935,751946936,751946937,751946938,751946939,751946940,751946941,
  751946942,751946943,751946944,751946945,751946946,751946947,751946948,751946949,751946950,
  751946951,751946952,751946953,751946954,751946955,751946956,753677980,753677982,707252865,
  751913399,751913400,751913401,751913402,751913403,751913404,751913405,751913406,751913407,
  751913408,751913409,751913410,751913411,751913412,751913413,751913414,751913415,751913416,
  751913417,751913418,751913419,751913420,751913421,751913422,751913423,751913424,751913425,
  751913426,751913427,751913428,751913429,751913430,751913431,751913432,751913433,751913434,
  751946920,751946921,751946922,751946959,751946960,751946961,751946962,751946963,751946964,
  751946965,751946966,751946967,751946968,751946969,753677981,707252866,707252867,751899918,
  751899919,751899920,751899921,
 ],
 'villa-gran-logia':[483867808],
 'villa-soho-102':[848500329],
 'villa-santa-teresita':[751942757]
}
assert.deepEqual(villaDos.map(v=>v.id).sort(),Object.keys(registros).sort())
globalThis.document={createElement(){return {getContext(){return {
 save(){},translate(){},beginPath(){},rect(){},clip(){},restore(){},fillText(){},
 scale(){},rotate(){},fillRect(){},moveTo(){},lineTo(){},bezierCurveTo(){},quadraticCurveTo(){},stroke(){},
 closePath(){},arc(){},createLinearGradient(){return {addColorStop(){}}}
}}}}}
let total=0
for(const v of villaDos){
 const {x,z,id,a,radio}=v
 assert.equal(red.norte.get(id)?.n,v.n,id)
 assert.equal(barrio(x,z),'Villa Santos',id)
 assert.ok(red.cerca(x,z,1,7)&&!red.agua(x,z),id)
 assert.ok(!red.solidosNorte(x,z,.71,0)&&!red.sectores.bloqueo(x,z,.71,0,'pie'),id)
 assert.deepEqual(enPunto(x,z,.71),[],id)
 assert.ok([x,z,cota(x,z),a,v.elevacion].every(Number.isFinite),id)
 assert.equal(new URL(v.fuente).protocol,'https:')
 if(v.residenciaPropia)assert.equal(red.residencias.get('residencia-'+v.residenciaPropia)?.accesoPropio,true,id)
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
  let n=0,textos=0,piscinas=0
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
     if(obj.name==='Piso de galería'){
      piscinas++
      const [u,v]=id==='villa-lanzerotti-2'
       ?[-3761.31+.8*Math.cos(-.231)-10.25*Math.sin(-.231),-1031.87-.8*Math.sin(-.231)-10.25*Math.cos(-.231)]
       :[-4101.45,-1249]
      assert.ok(Math.hypot(obj.position.x-u,obj.position.z-v)<.01,id)
      assert.ok(obj.material.map.isCanvasTexture&&obj.material.customProgramCacheKey().startsWith('piscina-'),id)
      continue
     }
     const p=obj.geometry.attributes.position
     textos+=p.count/4
     for(let k=0;k<p.count;k+=4){
      const u=new Vector3().fromBufferAttribute(p,k),m=new Vector3().fromBufferAttribute(p,k+2)
      centros.push(u.add(m).multiplyScalar(.5))
     }
    }
   }
  }
  assert.equal(piscinas,detalle&&['villa-quintas-bellavista','villa-lanzerotti-2'].includes(id)?1:0,id)
  if(id==='villa-lanzerotti-2'&&detalle){
   const claro=cuerpos.find(o=>o.name==='Cristal claro')
   assert.ok(claro?.material.transparent&&!claro.material.depthWrite&&!claro.castShadow,id)
   assert.ok(v.perspectivas.some(t=>t.vista==='recepcion')&&v.perspectivas.some(t=>t.vista==='terraza'))
   // Los dos tramos del lote difieren en 43 cm de cota. El agua y el
   // cielo raso se deben ver completos pese a ese escalón del terreno.
   const [u,w]=v.perspectivas[0].origen,l=cota(u,w),a=-.231
   const local=(x,y,z)=>new Vector3(u+x*Math.cos(a)+z*Math.sin(a),l+y,w-x*Math.sin(a)+z*Math.cos(a))
   const libre=(x,y,z,dy,h)=>{
    const r=new Raycaster(local(x,y,z),new Vector3(0,dy,0),0,h)
    return !r.intersectObjects(cuerpos,false).length
   }
   for(let x=1.02;x<4.8;x+=.42)for(let z=-14.43;z<-8.65;z+=.48)
    assert.ok(libre(x,37,z,-1,.695),id+' · cubierta sobre la piscina '+[x,z])
   for(let x=-1.9;x<2.3;x+=.27)for(let z=-2.2;z<.85;z+=.22)
    assert.ok(libre(x,3.135,z,1,.555),id+' · viga en la recepción '+[x,z])
  }
  assert.ok(detalle?textos>0:!textos,id)
  if(id==='villa-quintas-bellavista'){
   // El cuerpo junto al vaso es bajo. Evitar que vuelva a heredar
   // las dos plantas de las hileras contiguas en uno de los niveles.
   const [u,w]=v.ocultar[edificios.indexOf(707252865)]
   const origen=new Vector3(u,cota(u,w)+12,w)
   const [techo]=new Raycaster(origen,new Vector3(0,-1,0),0,12).intersectObjects(cuerpos,false)
   assert.ok(techo?.object.name==='Tejados'&&techo.distance>7&&techo.distance<9,id+' · pabellón')
  }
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
 assert.ok(cantidad[0]>50&&cantidad[0]<cantidad[1]&&cantidad[1]<(edificios.length>1?3000:1150),id)
 total+=cantidad[1]
 console.log(id,edificios.length===1?'1 pieza':edificios.length+' piezas',cantidad.join(' / '))
}
assert.ok(total<5000)
console.log('Instancias cercanas',total)
