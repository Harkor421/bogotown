// Encuadres del hotel y de la torre blanca con la manzana modelada.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../../../dist/three.module.min.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {contorno,leerHuellas,ocupa} from '../../../dist/barranquilla/huellas.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
import {rioAmerican82} from '../../../dist/barranquilla/rioAmerican82.js'
import {rioNegocios} from '../../../dist/barranquilla/rioNegocios.js'
import {rioBlanca58} from '../../../dist/barranquilla/rioBlanca58.js'
import {rioTrasCatalunya} from '../../../dist/barranquilla/rioTrasCatalunya.js'
import {rioCarrera58} from '../../../dist/barranquilla/rioCarrera58.js'
import {riomarFotos} from '../../../dist/barranquilla/riomarFotos.js'
import {rioPalmarosa} from '../../../dist/barranquilla/rioPalmarosa.js'

function leer(nombre){
 const url=new URL('../../../dist/barranquilla/datos/'+nombre+'.bin',import.meta.url)
 const bytes=gunzipSync(readFileSync(url))
 return new Uint8Array(bytes).buffer
}
const abrir=n=>JSON.parse(new TextDecoder().decode(leer(n)))
instalarTerreno(abrir('terreno'))
globalThis.document={createElement:()=>({getContext:()=>new Proxy({},{get:(o,k)=>o[k]??(()=>{})})})}

const plantas=new Map()
for(const sector of [7,8]){
 const manzanas=new Map(),d=new DataView(leer('casas'+sector))
 for(let k=0;k<d.byteLength;){
  const i=d.getInt8(k++),j=d.getInt8(k++),n=d.getUint16(k,true)
  manzanas.set(i*1000+j,{i,j,n})
  k+=2+11*n
 }
 leerHuellas(leer('huellas'+sector),manzanas)
 for(const k of [-6005,-6004,-5005,-5004]){
  const m=manzanas.get(k)
  if(!m)continue
  for(const j of m.inicios){
   const p=contorno(m,j)
   if(p)plantas.set(m.contornos.getUint32(j,true),p)
  }
 }
}
const conjuntos=[...rioAmerican82,...rioBlanca58,...rioPalmarosa,
 rioNegocios.find(q=>q.id==='riomar-langolo'),
 rioTrasCatalunya.find(q=>q.id==='riomar-ladrillo-84-58'),
 riomarFotos.find(q=>q.id==='riomar-epoca'),...rioCarrera58]
const propios=[[697242600,562640475],[697240950]],previos=[0,0]
const mat=new T.Matrix4(),vec=new T.Vector3()
function punto(x,z,a,u,h,v){
 return new T.Vector3(x+Math.cos(a)*u+Math.sin(a)*v,cota(x,z)+h,z+Math.cos(a)*v-Math.sin(a)*u)
}
const circular=punto(-1265.9,-1089.8,1.24,6.319,12.582,-10.221)
const turquesa=punto(-1301.3,-1094.3,1.128,10.781,11.811,.027)
function ojo(v){
 const [x,y,z]=v.ojo
 return new T.Vector3(x,y+cota(...v.origen),z)
}
for(const detalle of [false,true]){
 const calle=new T.Group(),modelos=[]
 for(const [i,q] of conjuntos.entries()){
  const obra=new T.Group()
  modelos.push(obra)
  calle.add(obra)
  let n=0
  const vecinas=i>=2?[]:[...plantas].filter(([id,p])=>
   !propios[i].includes(id)&&ocupa(p,...q.ocultar[0],61))
  for(const x of [-6,-5])for(const z of [-5,-4]){
   const d=tallerUrbano(x,z,detalle)
   q.dibujar(d)
   const g=d.terminar()
   obra.add(g)
   if(i>=2)continue
   for(const o of g.children){
    if(!o.isInstancedMesh)continue
    const pos=o.geometry.attributes.position
    n+=o.count
    assert.ok(o.instanceMatrix.array.every(Number.isFinite))
    if(o.instanceColor)assert.ok(o.instanceColor.array.every(Number.isFinite))
    for(let j=0;j<o.count;j++){
     o.getMatrixAt(j,mat)
     for(let k=0;k<pos.count;k++){
      vec.fromBufferAttribute(pos,k).applyMatrix4(mat)
      for(const [id,p] of vecinas)assert.ok(!ocupa(p,vec.x,vec.z,0),
       q.id+' entra en '+id+' '+[vec.x,vec.z])
     }
    }
   }
  }
  if(i<2){
   assert.ok(n>previos[i]&&n<2650,q.id+' '+n)
   previos[i]=n
  }
 }
 calle.updateMatrixWorld()
 function ver(o,dir,i,nombre){
  const obj=new T.Raycaster(o,dir,.025,142).intersectObject(calle,true)[0]
  assert.ok(obj&&obj.distance>.42,nombre+' dentro de una pieza')
  assert.ok(obj.object.parent.parent===modelos[i],nombre+' oculto por otro modelo')
  return obj.point
 }
 let vistas=0
 for(const [i,q] of conjuntos.slice(0,8).entries()){
  const inicio={vista:'inicio',origen:[q.x,q.z],ojo:[q.x,1.65,q.z],rumbo:q.a,inclinacion:q.elevacion}
  for(const v of [inicio,...q.perspectivas]){
   const dir=new T.Vector3(Math.sin(v.rumbo),-Math.tan(v.inclinacion),-Math.cos(v.rumbo)).normalize()
   const a=ver(ojo(v),dir,i,q.id+' '+v.vista)
   if(v.vista==='circular'||v.vista==='trasera')assert.ok(a.distanceTo(circular)<.247,v.vista+' '+a.distanceTo(circular))
   if(v.vista==='patio82')assert.ok(a.distanceTo(turquesa)<.211)
   vistas++
  }
 }
 // Desde la posición elevada se deben ver a la vez el círculo y el
 // vidrio de la torre. La cubierta de la planta vecina queda debajo.
 const alto=ojo(rioAmerican82[0].perspectivas.find(v=>v.vista==='trasera'))
 const torre=ojo(rioBlanca58[0].perspectivas.find(v=>v.vista==='patio82'))
 assert.ok(alto.distanceTo(torre)<.05)
 const j=turquesa.clone().sub(torre).angleTo(circular.clone().sub(alto))
 assert.ok(j<rioAmerican82[0].perspectivas.find(v=>v.vista==='trasera').campo*Math.PI/360)
 const piso=ver(alto,new T.Vector3(0,-1,0),5,'Cubierta de 1417001795')
 assert.ok(alto.y-piso.y>3.95)
 for(const [u,h] of [[-.68,0],[.68,0],[0,.68],[0,-.68]]){
  const extremo=punto(-1265.9,-1089.8,1.24,6.319+u,12.582+h,-10.221)
  const acierto=ver(alto,extremo.clone().sub(alto).normalize(),0,'Borde de la ventana')
  assert.ok(acierto.distanceTo(extremo)<.27,'Borde tapado '+[u,h,acierto.distanceTo(extremo)])
 }
 console.log(detalle?'Cercanía':'Distancia media',previos.join(' / '),vistas,'vistas')
}
