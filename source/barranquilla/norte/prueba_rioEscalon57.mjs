// Contornos y retiro alto entre las calles 85 y 87.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../../../dist/three.module.min.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {contorno,leerHuellas,ocupa} from '../../../dist/barranquilla/huellas.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
import {rioEscalon57} from '../../../dist/barranquilla/rioEscalon57.js'

function leer(nombre){
 const url=new URL('../../../dist/barranquilla/datos/'+nombre+'.bin',import.meta.url)
 const bytes=gunzipSync(readFileSync(url))
 return new Uint8Array(bytes).buffer
}
const abrir=n=>JSON.parse(new TextDecoder().decode(leer(n)))
instalarTerreno(abrir('terreno'))
globalThis.document={createElement:()=>({getContext:()=>new Proxy({},{get:(o,k)=>o[k]??(()=>{})})})}

const placas=abrir('numeracion')
const manzanas=new Map(),d=new DataView(leer('casas7'))
for(let k=0;k<d.byteLength;){
 const i=d.getInt8(k++),j=d.getInt8(k++),n=d.getUint16(k,true)
 manzanas.set(i*1000+j,{i,j,n})
 k+=2+11*n
}
leerHuellas(leer('huellas7'),manzanas)
const plantas=new Map()
for(const k of [-7005,-7004,-7006,-8004,-8005,-8006]){
 const m=manzanas.get(k)
 if(!m)continue
 for(const j of m.inicios){
  const p=contorno(m,j)
  if(p)plantas.set(m.contornos.getUint32(j,true),p)
 }
}

const ids=[712389542,696671065,696671066,696671067,696671068,675452127,
 675026365,675453301,675453302,675453303,675026364]
const centros=rioEscalon57.flatMap(q=>q.ocultar)
assert.equal(centros.length,11)
for(const [j,[x,z]] of centros.entries())assert.ok(ocupa(plantas.get(ids[j]),x,z,0))
const retiro=abrir('retranqueos')[696671066]
assert.equal(retiro[0],3)
assert.equal(retiro[2][0],3)
const arriba=retiro[2][1].map(x=>x/10)
const niveles={...abrir('pisos_bajos'),...abrir('pisos')}
for(const i of [1,5,6,10])assert.equal(niveles[ids[i]],2)
for(const q of rioEscalon57){
 const placa=q.id.slice('riomar-57-'.length),[x,z]=placas['KR 57'][placa]
 const [X,Z]=q.ocultar[0]
 const dx=x/10-X,dz=z/10-Z
 assert.ok(Math.abs(dx*Math.cos(q.a)-dz*Math.sin(-q.a))<4,placa)
 assert.ok(dx*Math.sin(-q.a)+dz*Math.cos(q.a)>0)
}
// Eje próximo de la calle 86. La calzada mide 6,4 m de ancho.
function fueraDeVia(x,z){
 const u=x+1827.5,v=z+1232.9
 const s=Math.min(1,Math.max(0,(-21*u+39.6*v)/(21**2+39.6**2)))
 return Math.hypot(u+21*s,v-39.6*s)-3.2
}
assert.ok(fueraDeVia(-1840.7,-1202.7)<0)
const previos=rioEscalon57.map(()=>0)
const vec=new T.Vector3(),mat=new T.Matrix4()
for(const detalle of [false,true]){
 const calle=new T.Group()
 for(const [i,q] of rioEscalon57.entries()){
  const [cx,cz]=q.ocultar[0],principal=ids[i===8?10:i]
  const vecinas=[...plantas].filter(([id,p])=>id!==principal&&
   !q.ocultar.some(([x,z])=>ocupa(p,x,z,0))&&ocupa(p,cx,cz,49))
  let n=0
  for(const x of [-7,-8])for(const z of [-4,-5,-6]){
   const d=tallerUrbano(x,z,detalle)
   q.dibujar(d)
   const g=d.terminar()
   calle.add(g)
   for(const obj of g.children){
    const geo=obj.geometry.attributes.position
    if(!obj.isInstancedMesh)continue
    n+=obj.count
    assert.ok(obj.instanceMatrix.array.every(Number.isFinite))
    if(obj.instanceColor)assert.ok(obj.instanceColor.array.every(Number.isFinite))
    for(let j=0;j<obj.count;j++){
     obj.getMatrixAt(j,mat)
     for(let k=0;k<geo.count;k++){
      vec.fromBufferAttribute(geo,k).applyMatrix4(mat)
      if(i===4)assert.ok(fueraDeVia(vec.x,vec.z)>.75)
      for(const [id,p] of vecinas)
       assert.ok(!ocupa(p,vec.x,vec.z,0),q.id+' invade '+id+' '+[vec.x,vec.z])
     }
    }
   }
  }
  assert.ok(n>previos[i]&&n<340,q.id)
  previos[i]=n
 }
 calle.updateMatrixWorld()
 let visitas=0
 for(const [i,q] of rioEscalon57.entries()){
  const inicio={vista:'inicio',origen:[q.x,q.z],ojo:[q.x,1.65,q.z],rumbo:q.a,inclinacion:q.elevacion}
  for(const v of [inicio,...q.perspectivas]){
   const [x,h,z]=v.ojo,o=new T.Vector3(x,cota(...v.origen)+h,z)
   if(v.vista!=='terraza')for(const [id,p] of plantas)
    assert.ok(!ocupa(p,x,z,.53),q.id+' '+v.vista+' '+id)
   else assert.ok(!ocupa(arriba,x,z,.8))
   const dir=new T.Vector3(Math.sin(v.rumbo),-Math.tan(v.inclinacion),-Math.cos(v.rumbo)).normalize()
   const golpe=new T.Raycaster(o,dir,.03,69).intersectObject(calle,true)[0]
   assert.ok(golpe&&golpe.distance>1,q.id+' '+v.vista)
   const a=golpe.point
   const j=i===8?10:v.vista==='centro'||v.vista==='fila'?8:v.vista==='fondo'?9:i
   assert.ok(ocupa(plantas.get(ids[j]),a.x,a.z,1.38),q.id+' '+v.vista+' '+[a.x,a.z])
   visitas++
  }
 }
 const [x,z]=centros[2],y=cota(x,z)
 const muestras=[[x,z,9.36],[-1777,-1169,6.24],[-1788.12,-1157.8,9.36]]
 for(const [X,Z,h] of muestras){
  assert.equal(ocupa(arriba,X,Z,0),h>8)
  const r=new T.Raycaster(new T.Vector3(X,y+18,Z),new T.Vector3(0,-1,0))
  const alto=r.intersectObject(calle,true)[0].point.y-y
  assert.ok(Math.abs(alto-h)<.006,'altura '+[X,Z,h,alto])
 }
 console.log(detalle?'Cercanía':'Distancia media',previos.join(' / '),visitas,'vistas')
}
