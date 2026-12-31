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
assert.equal(q.perspectivas.map(v=>v.vista).join(','),'portico,meson,galeria,agua,parque,cancha,pares,adoquin,sala-quintas,balcon-quintas,cocina-quintas')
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
   // Mismos diez puntos y cuatro extremos visibles que en la foto 15.
   // Se miden los vértices del colisionador que también usa el dibujo.
   const [mayor,menor]=patioQuintas[0].solidos.map(m=>{
    const pts=[]
    for(let k=0;k<m.length;k+=2){
     const p=new T.Vector3(m[k],cota(...v.origen)+.221,m[k+1]).project(cam)
     pts.push([500+500*p.x,281-281*p.y])
    }
    return pts
   })
   const bordes=[[4,879,534],[5,818,404],[10,1000,365],[8,983,384],[18,760,292],
    [1,319,182],[0,578,180],[21,517,228],[20,651,260],[19,749,289]]
   const dist=bordes.map(([k,x,y])=>Math.hypot(mayor[k][0]-x,mayor[k][1]-y))
   const extremos=(k,f)=>f(...menor.map(p=>p[k]))
   // Los extremos de una elipse en perspectiva no son los radios en planta.
   dist.push(extremos(1,Math.min)-203,extremos(1,Math.max)-241,
    extremos(0,Math.max)-868,extremos(0,Math.min)-563)
   const rms=Math.sqrt(dist.reduce((s,r)=>s+r*r,0)/dist.length)
   console.log('Desviación de los 14 controles de piscina',rms.toFixed(2),'px')
   assert.ok(rms<11&&Math.max(...dist.map(Math.abs))<32,'Se desplazó el borde de la piscina')
   // Puntos reservados de la curva y las diagonales, fuera del ajuste de cámara.
   const arcos=[[6,906,394],[7,951,389],[11,987,349],[13,951,330],
    [15,880,308],[17,810,297],[3,0,470]]
   const curva=arcos.map(([k,x,y])=>Math.hypot(mayor[k][0]-x,mayor[k][1]-y))
   assert.ok(Math.max(...curva)<24,'Se perdió la curvatura de la escalinata')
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
