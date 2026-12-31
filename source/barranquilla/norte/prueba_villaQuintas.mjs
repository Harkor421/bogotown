// Quintas de Bellavista. Acceso, áreas comunes y pares de viviendas.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../../../dist/three.module.min.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
import {villaDos,patioQuintas} from '../../../dist/barranquilla/villaDos.js'

function leer(nombre){
 const url=new URL('../../../dist/barranquilla/datos/'+nombre+'.bin',import.meta.url)
 const bytes=gunzipSync(readFileSync(url))
 return new Uint8Array(bytes).buffer
}
const abrir=n=>JSON.parse(new TextDecoder().decode(leer(n)))
instalarTerreno(abrir('terreno'))
// Inicio de la prueba
globalThis.document={createElement:()=>({getContext:()=>new Proxy({},{get:(o,k)=>o[k]??(()=>({addColorStop(){},data:[]}))})})}
const q=villaDos[0]
const {id,x,z,a,radio}=q
assert.equal(id,'villa-quintas-bellavista')
assert.equal(q.ocultar.length,93)
assert.equal(new Set(q.ocultar.map(p=>p.join())).size,93)
assert.equal(q.perspectivas.map(v=>v.vista).join(','),'portico,meson,galeria,agua,parque,cancha,pares,adoquin')
const ojo=new T.Vector3(x,cota(x,z)+1.65,z)
let intermedio
for(const detalle of [false,true]){
 const g=new T.Group()
 let n=0
 const cuerpos=[],centros=[]
 for(const i of [-17,-16])for(const j of [-6,-5]){
  const d=tallerUrbano(i,j,detalle)
  q.dibujar(d)
  const t=d.terminar()
  g.add(t)
  for(const m of t.children){
   if(m.isInstancedMesh){
    assert.ok(m.instanceMatrix.array.every(Number.isFinite),id)
    if(m.instanceColor)assert.ok(m.instanceColor.array.every(Number.isFinite),id)
    n+=m.count
    cuerpos.push(m)
   }else{
    const p=m.geometry.attributes.position
    assert.ok(p.array.every(Number.isFinite),id)
    if(m.name!=='Paños de fachada'&&m.name!=='Nombres de los parques y conjuntos')continue
    for(let k=0;k<p.count;k+=4){
     const iz=new T.Vector3().fromBufferAttribute(p,k),de=new T.Vector3().fromBufferAttribute(p,k+2)
     centros.push(iz.add(de).multiplyScalar(.5))
    }
   }
  }
 }
 g.updateMatrixWorld()
 assert.ok(n>0&&n<5500,id)
 if(!detalle)intermedio=n
 else{
  assert.ok(n>intermedio,id)
  const visible=centros.some(p=>{
   const dir=p.clone().sub(ojo),l=dir.length()
   if(Math.cos(Math.atan2(dir.x,-dir.z)-a)<Math.cos(20*Math.PI/180))return false
   if(Math.abs(Math.asin(dir.y/l)+q.elevacion)>21*Math.PI/180)return false
   return !new T.Raycaster(ojo,dir.normalize(),.1,l-.005).intersectObjects(cuerpos,false).length
  })
  assert.ok(visible,'La placa de acceso queda tapada')
  assert.ok(centros.length>=2,'Falta la señal del salón')
 }
 for(const v of q.perspectivas){
  const [u,h,w]=v.ojo,o=new T.Vector3(u,cota(...v.origen)+h,w)
  assert.ok(h>0&&h<160&&Math.hypot(u-x,w-z)<radio,v.vista)
  assert.ok(Math.hypot(u-v.origen[0],w-v.origen[1])<120,v.vista)
  assert.ok(Math.abs(v.inclinacion)<1.4&&v.campo>=30&&v.campo<=95,v.vista)
  const d=new T.Vector3(Math.sin(v.rumbo),-Math.tan(v.inclinacion),-Math.cos(v.rumbo)).normalize()
  const hit=new T.Raycaster(o,d,.001,40).intersectObject(g,true)[0]
  assert.ok(hit&&hit.distance>1,v.vista+' · cámara obstruida')
  if(detalle&&v.vista==='portico'){
   assert.equal(hit.object.name,'Cristal claro')
   const placa=centros.find(p=>p.distanceTo(o)<11)
   assert.ok(placa,'Falta el nombre del salón')
   const mirada=placa.clone().sub(o),l=mirada.length()
   assert.ok(!new T.Raycaster(o,mirada.normalize(),.1,l-.005).intersectObjects(cuerpos,false).length,'Rótulo del salón oculto')
  }
  if(detalle&&v.vista==='agua'){
   assert.equal(hit.object.name,'Piso de galería')
   const cam=new T.PerspectiveCamera(v.campo,1000/562,.02,170)
   cam.position.copy(o)
   cam.lookAt(o.clone().add(d))
   cam.updateMatrixWorld(true)
   // Contorno simplificado del vaso. La galería de U4451930 es de 1000 × 562.
   // Los extremos de la elipse infantil se aproximan por sus radios en planta.
   const bordes=[[-4.35,-5.7,879,534],[-4.16,-4.08,818,404],[-4.638,-3.316,1000,365],
    [-4.498,-3.782,983,384],[-3.87,-2.36,760,292],[3.65,5.9,319,182],[-.15,6,578,180],
    [-.55,1.6,517,228],[-1.45,-.3,651,260],[-3.65,-1.1,749,289],[-2.78,3.86,714,203],
    [-2.78,.54,717,241],[-4.44,2.2,868,220],[-1.12,2.2,563,220]]
   let error=0
   for(const [a,b,i,j] of bordes){
    const p=new T.Vector3(v.origen[0]+a,cota(...v.origen)+.221,v.origen[1]+b).project(cam)
    error+=(500+500*p.x-i)**2+(281-281*p.y-j)**2
   }
   const rms=Math.sqrt(error/bordes.length)
   console.log('Desviación de los 14 puntos de piscina',rms.toFixed(1),'px')
   assert.ok(rms<68,'No coincide la vista aproximada de los vasos')
  }
 }
 const p=patioQuintas[0]
 const o=new T.Vector3(p.x,cota(p.x,p.z)+1.65,p.z)
 const d=new T.Vector3(Math.sin(p.a),-Math.tan(p.elevacion),-Math.cos(p.a)).normalize()
 const hit=new T.Raycaster(o,d,.03,80).intersectObject(g,true)[0]
 if(detalle)assert.equal(hit?.object.name,'Piso de galería')
 // Comprobar las siluetas nuevas en los centros del inventario, en las dos distancias.
 for(const i of [13,16,22,23,27,32,33,35,50,51,75,86,87]){
  const [u,v]=q.ocultar[i],O=new T.Vector3(u,cota(u,v)+15,v)
  const cupula=new T.Raycaster(O,new T.Vector3(0,-1,0),.1,16).intersectObject(g,true)[0]
  const h=15-cupula?.distance
  assert.ok(i===35?h>4.62&&h<4.65:i===87?h>3.32&&h<3.34:h>9.55&&h<9.58,'Cubierta '+i+' a '+h)
 }
 console.log(id,detalle?'cercana':'media',n,'instancias y',q.perspectivas.length,'vistas')
}
