// Patio de Villa Castelo. Comprueba las dos torres y el hueco de la fila opuesta.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../../../dist/three.module.min.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
import {villaTorres50} from '../../../dist/barranquilla/villaTorres50.js'
import {villaSantos} from '../../../dist/barranquilla/villaSantos.js'
import {villasPatios} from '../../../dist/barranquilla/villasPatios.js'

function leer(nombre){
 const url=new URL('../../../dist/barranquilla/datos/'+nombre+'.bin',import.meta.url)
 const bytes=gunzipSync(readFileSync(url))
 return new Uint8Array(bytes).buffer
}
const abrir=n=>JSON.parse(new TextDecoder().decode(leer(n)))
instalarTerreno(abrir('terreno'))
// Inicio de la prueba
globalThis.document={createElement:()=>({getContext:()=>new Proxy({},{get:(o,k)=>o[k]??(()=>({addColorStop(){},data:[]}))})})}
const q=villasPatios[1]

const [X,Z]=q.perspectivas.find(t=>t.vista==='patio-50').origen,A=1.11879114,base=cota(X,Z)+.192
const local=(u,y,v)=>new T.Vector3(X+Math.cos(A)*u+Math.sin(A)*v,base+y,Z-Math.sin(A)*u+Math.cos(A)*v)
const rec=abrir('residencias').lista.find(t=>t[0]===1159069170)[6]
function dentro({x,z}){
 let si=false
 for(let i=2;i<rec.length;i+=2){
  const [a,b,c,d]=rec.slice(i-2,i+2).map(j=>j*.1)
  if((b>z)!==(d>z)&&x<a+(c-a)*(z-b)/(d-b))si=!si
 }
 return si
}
// Las dimensiones completas del suelo y los cerramientos del patio
// quedan en el recinto, incluido el rincón que mira a la 50.
for(const u of [-.211,14.499])for(const v of [.18,-15.5])assert.ok(dentro(local(u,0,v)))

const bal=local(-23.55,15,7.94),sky=local(48.19,20.5,16.43)
const agua=local(1.57,-.015,-3.05),escalon=local(2.564,-.015,-.899)
const comparaciones=[
 ['esquina-50',agua,bal],['patio-50',escalon,bal],['paso-50',agua],
 ['sky-50',escalon,sky],['balcon-50',local(7.778,4.518,-30.199)]
]
for(const detalle of [false,true]){
 const grupo=new T.Group()
 for(const destino of [q,villaTorres50.find(t=>t.id==='villa-balcones-108'),villaSantos.find(t=>t.id==='ghl-collection')]){
  for(const i of [-17,-16])for(const j of [-7,-6]){
   const d=tallerUrbano(i,j,detalle)
   destino.dibujar(d)
   const g=d.terminar()
   g.name=destino.id
   grupo.add(g)
  }
 }
 grupo.updateMatrixWorld(true)
 const sillas=grupo.getObjectByName('Castelo · mecedoras tejidas')
 const pisoComedor=grupo.getObjectByName('Castelo · porcelanato del comedor')
 assert.equal(!!sillas,detalle)
 assert.equal(!!pisoComedor,detalle)
 if(detalle){
  assert.ok(sillas.geometry.attributes.position.count>2000)
  for(const v of Object.values(sillas.geometry.attributes))assert.ok(v.array.every(Number.isFinite))
  const tex=pisoComedor.material.map
  assert.ok(tex.isDataTexture&&tex.generateMipmaps&&pisoComedor.receiveShadow)
  assert.equal(tex.image.data.length,1024*384*4)
 }
 for(const [id,...puntos] of comparaciones){
  const v=q.perspectivas.find(t=>t.vista===id)
  const ojo=new T.Vector3(v.ojo[0],base-.192+v.ojo[1],v.ojo[2])
  const dir=new T.Vector3(Math.sin(v.rumbo),-Math.tan(v.inclinacion),-Math.cos(v.rumbo)).normalize()
  const hit=r=>new T.Raycaster(ojo,r,.01,131).intersectObject(grupo,true)[0]
  const centro=hit(dir)
  assert.ok(centro&&centro.distance>1,id+' · cámara obstruida')
  if(id==='balcon-50')assert.equal(centro.object.name,'Arcos rebajados')
  for(const t of puntos){
   const vector=t.clone().sub(ojo),distancia=vector.length(),impacto=hit(vector.normalize())
   assert.ok(impacto&&Math.abs(impacto.distance-distancia)<.58,id+' · oclusión')
   assert.equal(impacto.object.parent.name,t===sky?'ghl-collection':t===bal?'villa-balcones-108':'villa-castelo')
   if(detalle&&(t===agua||t===escalon))assert.equal(impacto.object.name,'Piso de galería')
   for(const a of [390/844,16/9]){
    const campo=Math.max(v.campo+12*Math.max(0,1-a),Math.min(105,360/Math.PI*Math.atan(v.encuadre/a)))
    const cam=new T.PerspectiveCamera(campo,a,.01,140)
    cam.position.copy(ojo)
    cam.lookAt(ojo.clone().add(dir))
    cam.updateMatrixWorld()
    const r=t.clone().project(cam)
    assert.ok(Math.max(Math.abs(r.x),Math.abs(r.y))<.98&&r.z<1,id+' · fuera de cuadro')
   }
  }
 }
 console.log(detalle?'cerca':'intermedio',comparaciones.length,'cámaras y dos formatos')
}

// Comparación con fotografías de 576 × 768. Se usa el campo de visión
// estimado para cada toma, antes de limitarlo al del visor del juego.
function medir(id,a,b,f,pts,max){
 const {ojo:[u,y,v]}=q.perspectivas.find(t=>t.vista===id)
 const cam=new T.PerspectiveCamera(360/Math.PI*Math.atan(384/f),576/768,.01,145)
 cam.position.set(u,base-.192+y,v)
 cam.lookAt(cam.position.clone().add(new T.Vector3(Math.sin(a-A),-Math.tan(b),-Math.cos(a-A))))
 cam.updateMatrixWorld()
 let e=0
 for(const [x,h,z,U,V] of pts){
  const p=local(x,h,z).project(cam)
  e+=((1+p.x)*288-U)**2+((1-p.y)*384-V)**2
 }
 const rms=Math.sqrt(e/pts.length)
 console.log(id,pts.length,'marcas',rms.toFixed(2),'px RMS')
 assert.ok(rms<max)
}
medir('patio-50',-1.763,.218,380.81,[
 [-23.37,22.32,8.08,264,27],[-23.37,13.14,8.08,268,172],
 [-23.37,10.04,8.08,268,207],[-35.87,22.33,8.08,291,121],
 [3.916,1.827,-.081,275,305],[6.935,1.827,-.081,236,299],[10.166,1.827,-.081,130,280]
],19)
medir('sky-50',1.831,.346,261.27,[
 [48.19,11.06,9.52,276,240],[48.19,11.06,13.36,301,237],
 [48.19,20.42,9.52,276,162],[48.19,20.42,20.89,349,167],
 [48.19,20.42,30.9,418,182],[48.19,36.02,42.31,495,55],
 [3.33,0,-.23,425,456],[3.33,0,-1.366,321,466]
],18)
medir('paso-50',3.144,.221,251.82,[
 [1.35,.58,0,285,347],[1.35,.58,-1.51,288,348],[0,.58,-1.51,307,347],
 [.45,0,-6.11,326,389],[2.14,0,-6.11,252,389],[.45,0,-1.51,307,362],
 [2.14,0,-1.51,269,362],[2.86,2.744,-2.24,249,292]
],9)
