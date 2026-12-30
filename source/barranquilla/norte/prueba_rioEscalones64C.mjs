// Doce casas de la 64C, trece puntos de calle y tres tomas de las cubiertas.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../../../dist/three.module.min.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {contorno,leerHuellas,ocupa} from '../../../dist/barranquilla/huellas.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
import {rioEscalones64C} from '../../../dist/barranquilla/rioEscalones64C.js'

function leer(nombre){
 const url=new URL('../../../dist/barranquilla/datos/'+nombre+'.bin',import.meta.url)
 const bytes=gunzipSync(readFileSync(url))
 return new Uint8Array(bytes).buffer
}
const abrir=n=>JSON.parse(new TextDecoder().decode(leer(n)))
instalarTerreno(abrir('terreno'))
globalThis.document={createElement:()=>({getContext:()=>new Proxy({},{get:(o,k)=>o[k]??(()=>{})})})}

const bajos=abrir('pisos_bajos'),placas=abrir('numeracion')['KR 64C']
const manzanas=new Map(),d=new DataView(leer('casas7'))
for(let k=0;k<d.byteLength;){
 const i=d.getInt8(k++),j=d.getInt8(k++),n=d.getUint16(k,true)
 manzanas.set(i*1000+j,{i,j,n})
 k+=2+11*n
}
leerHuellas(leer('huellas7'),manzanas)
const m=manzanas.get(-8008),plantas=new Map()
for(const k of m.inicios){
 const p=contorno(m,k)
 if(p)plantas.set(m.contornos.getUint32(k,true),p)
}
const primero=674264167,visitas=[0,1,2,1,3,4,5,6,6,5,7,8,9,10,11,9]
const centros=rioEscalones64C.flatMap(q=>q.ocultar)
assert.equal(centros.length,12)
for(const [i,[x,z]] of centros.entries()){
 assert.equal(bajos[primero+i],2)
 assert.ok(ocupa(plantas.get(primero+i),x,z,0))
}
for(const [k,j] of [[149,6],[155,6],[161,7],[167,8],[173,9],[179,10],[185,11]]){
 const [x,z]=placas['91-'+k]
 assert.ok(ocupa(plantas.get(primero+j),x/10,z/10,0))
}
const previos=[0,0,0],vec=new T.Vector3(),mat=new T.Matrix4()
for(const detalle of [false,true]){
 const calle=new T.Group()
 for(const [i,q] of rioEscalones64C.entries()){
  const d=tallerUrbano(-8,-8,detalle)
  q.dibujar(d)
  const g=d.terminar()
  calle.add(g)
  let n=0
  for(const obj of g.children)if(obj.isInstancedMesh){
   n+=obj.count
   assert.ok(obj.instanceMatrix.array.every(Number.isFinite))
   if(obj.instanceColor)assert.ok(obj.instanceColor.array.every(Number.isFinite))
   for(let j=0;j<obj.count;j++){
    obj.getMatrixAt(j,mat)
    const geo=obj.geometry.attributes.position
    for(let k=0;k<geo.count;k++){
     vec.fromBufferAttribute(geo,k).applyMatrix4(mat)
     for(const [id,p] of plantas){
      if(id>=primero&&id<primero+12)continue
      assert.ok(!ocupa(p,vec.x,vec.z,.01))
     }
    }
   }
  }
  assert.ok(n>previos[i]&&n<300)
  previos[i]=n
 }
 calle.updateMatrixWorld()
 const vistas=rioEscalones64C.flatMap(q=>q.perspectivas)
 assert.equal(vistas.length,visitas.length)
 for(const [i,v] of vistas.entries()){
  const [x,h,z]=v.ojo
  const a=v.rumbo,c=cota(...v.origen),origen=new T.Vector3(x,c+h,z)
  for(const p of plantas.values())assert.ok(!ocupa(p,x,z,.73))
  const sentido=new T.Vector3(Math.sin(a),-Math.tan(v.inclinacion),-Math.cos(a)).normalize()
  const golpe=new T.Raycaster(origen,sentido,.03,48).intersectObject(calle,true)[0]
  assert.ok(golpe)
  const n=visitas[i],p=plantas.get(primero+n)
  assert.ok(ocupa(p,golpe.point.x,golpe.point.z,.38))
  if(v.vista==='fila')continue
  assert.ok(golpe.distance>7.4&&golpe.distance<11)
  for(let t=0;t<6;t+=.2){
   const q=origen.clone().addScaledVector(sentido,t)
   for(const p of plantas.values())assert.ok(!ocupa(p,q.x,q.z,.41))
  }
 }
 for(const [x,z] of centros){
  const r=new T.Raycaster(new T.Vector3(x,cota(x,z)+12,z),new T.Vector3(0,-1,0))
  const alto=r.intersectObject(calle,true)[0].point.y-cota(x,z)
  assert.ok(Math.abs(alto-6.24)<.002)
 }
 console.log(detalle?'Cercanía':'Distancia media',previos.join(' / '),'instancias, 12 plantas y 16 vistas')
}
