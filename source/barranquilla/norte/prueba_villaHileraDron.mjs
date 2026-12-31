// Retorno de la carrera 48. Prueba de la foto de dron de 360 Agencia.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../../../dist/three.module.min.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
import {villaHilera49C} from '../../../dist/barranquilla/villaHilera49C.js'
import {villa48Norte} from '../../../dist/barranquilla/villa48Norte.js'

function leer(nombre){
 const url=new URL('../../../dist/barranquilla/datos/'+nombre+'.bin',import.meta.url)
 const bytes=gunzipSync(readFileSync(url))
 return new Uint8Array(bytes).buffer
}
const abrir=n=>JSON.parse(new TextDecoder().decode(leer(n)))
instalarTerreno(abrir('terreno'))
// Inicio de la prueba
globalThis.document={createElement:()=>({getContext:()=>new Proxy({},{get:(o,k)=>o[k]??(()=>({addColorStop(){},data:[]}))})})}
const q=villaHilera49C[0],torres=villa48Norte[0]
assert.equal(q.id,'villa-hilera-49c')
assert.equal(q.ocultar.length,14)
assert.equal(torres.id,'villa-sunset-100')
const fuente='https://www.360agenciainmobiliaria.com/inmuebles/gal1_20210217200230.jpg'
// La toma de 1920 × 1080 se ajusta con la proyección vertical
// comprimida. El juego usa un recorte propio con píxel cuadrado.
const cam=new T.PerspectiveCamera(43.94621,1920/1080,.01,260)
cam.position.set(-3690.77321,95.57416,-978.86489)
cam.rotation.set(-.1148493,-1.3534344,-.0356742,'YXZ')
cam.updateMatrixWorld()
const escalaY=.82888223
// Vértices aproximados de las dos torres, la plataforma y las piscinas.
// Ejes locales de Sunset 100. El error se expresa en píxeles de la toma.
const controles=[
 [11.6,11.6,38.8,468,112],
 [-11.6,11.6,38.8,234,185],
 [11.6,-11.6,38.8,848,146],
 [11.6,11.6,5.19,501,713],
 [-11.6,11.6,5.19,319,668],
 [11.6,-11.6,5.19,886,622],
 [42,-13.5,38.8,1367,52],
 [18.6,-13.5,38.8,975,127],
 [42,-36,38.8,1550,119],
 [42,-13.5,5.19,1347,669],
 [18.6,-13.5,5.19,985,603],
 [42,-36,5.19,1526,581],
 [41.28,12.3,5.19,1069,809],
 [33.5,10.2,5.3,939,778],
 [39.6,10.2,5.3,1054,800],
 [39.6,-7.1,5.3,1220,720],
 [33.5,-7.1,5.3,1151,703]
]
let error=0
for(const [u,v,h,i,j] of controles){
 const C=Math.cos(-2.02489),S=Math.sin(-2.02489)
 const [x,z]=torres.ocultar[0]
 const p=new T.Vector3(x+C*u+S*v,cota(x,z)+h,z-S*u+C*v).project(cam)
 error+=(960*(1+p.x)-i)**2+(540*(1-p.y*escalaY)-j)**2
}
const rms=Math.sqrt(error/controles.length)
assert.ok(rms<29,String(rms))
function foto(u,v){
 const r=new T.Raycaster()
 r.setFromCamera(new T.Vector2(u/960-1,(1-v/540)/escalaY),cam)
 r.far=260
 return r
}
const datos=[
 [751540775,'testero',0xc07849,[[1640,484],[1640,496],[1633,480]]],
 [751540775,'ventanas',0x425153,[[1570,490],[1599,490]]],
 [751540775,'faldón',0xb88565,[[1568,469]]],
 [751540762,'faldón probable',0xb56249,[[1596,442],[1630,445],[1648,447]]]
]
const listar=globalThis.process?.argv?.includes('--cobertura')
for(const detalle of [false,true]){
 const escena=new T.Group()
 let n=0
 for(const p of [q,torres]){
  const g=new T.Group()
  g.name=p.id
  for(let i=Math.floor((p.x-p.radio)/256);i<=Math.floor((p.x+p.radio)/256);i++)
   for(let j=Math.floor((p.z-p.radio)/256);j<=Math.floor((p.z+p.radio)/256);j++){
    const d=tallerUrbano(i,j,detalle)
    p.dibujar(d)
    const trozo=d.terminar()
    for(const m of trozo.children.slice()){
     assert.ok(m.geometry.attributes.position.array.every(Number.isFinite))
     if(m.isInstancedMesh){
      assert.ok(m.instanceMatrix.array.every(Number.isFinite))
      if(p===q)n+=m.count
     }
     g.add(m)
    }
   }
  escena.add(g)
 }
 escena.updateMatrixWorld()
 assert.ok(n>0&&n<2600)
 const color=new T.Color(),mat=new T.Matrix4()
 for(const [id,parte,tono,pixeles] of datos){
  const [x,z]=q.ocultar[id===751540775?13:6]
  for(const [u,v] of pixeles){
   const h=foto(u,v).intersectObject(escena,true)[0]
   const msg=JSON.stringify([id,parte,u,v,h?.object.parent.name])
   assert.equal(h?.object.parent.name,q.id,msg)
   h.object.getColorAt(h.instanceId,color)
   assert.equal(color.getHex(),tono,msg)
   h.object.getMatrixAt(h.instanceId,mat)
   const p=new T.Vector3().setFromMatrixPosition(mat)
   assert.ok(Math.hypot(p.x-x,p.z-z)<7.3,msg)
   if(parte.startsWith('faldón'))assert.equal(h.object.name,'Cubiertas de dos aguas',msg)
  }
 }
 // La torre a la izquierda y el borde del basamento limitan el encuadre.
 for(const [u,v] of [[1480,468],[1190,375],[618,403],[1017,773]]){
  const h=foto(u,v).intersectObject(escena,true)[0]
  assert.equal(h?.object.parent.name,torres.id,JSON.stringify([u,v]))
 }
 for(const a of q.perspectivas){
  const [x,y,z]=a.ojo
  assert.ok(Math.hypot(x-q.x,z-q.z)<q.radio)
  const o=new T.Vector3(x,cota(...a.origen)+y,z)
  const dir=new T.Vector3(Math.sin(a.rumbo),-Math.tan(a.inclinacion),-Math.cos(a.rumbo))
  const h=new T.Raycaster(o,dir.normalize(),.01,160).intersectObject(escena,true)[0]
  assert.equal(h?.object.parent.name,q.id,a.vista)
  assert.ok(h.distance>8,a.vista)
 }
 if(!listar)console.log(q.id,detalle?'cercana':'media',n,'instancias')
}
if(listar)console.log(JSON.stringify({id:q.id,fuente,rms,detalles:datos.map(([osm,parte,,pixeles])=>({osm,parte,pixeles}))}))
