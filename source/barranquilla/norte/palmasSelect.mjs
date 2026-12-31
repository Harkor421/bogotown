// node source/barranquilla/norte/palmasSelect.mjs
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../../../dist/three.module.min.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'

import {palmasSelect} from '../../../dist/barranquilla/palmasSelect.js'

function lienzo(){
 const c={width:256,height:256},grad={addColorStop(){}}
 const g=new Proxy({canvas:c,createLinearGradient:()=>grad,createRadialGradient:()=>grad,
  createPattern:()=>grad,measureText:t=>({width:String(t).length*10}),
  createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)})},{get:(a,b)=>a[b]??(()=>{})})
 c.getContext=()=>g
 return c
}
globalThis.document={createElement:lienzo}
const dir=new URL('../../../dist/barranquilla/datos/',import.meta.url)
const leer=n=>JSON.parse(gunzipSync(readFileSync(new URL(n+'.bin',dir))))

instalarTerreno(leer('terreno'))

// Suma las caras superiores de cada extrusión, no su caja envolvente.
function cubierta(o){
 const a=o.geometry.attributes.position
 let area=0
 for(let j=0;j<a.count;j+=3){
  const [p,q,r]=[0,1,2].map(k=>new T.Vector3().fromBufferAttribute(a,j+k))
  const n=q.sub(p).cross(r.sub(p))
  if(n.y>0)area+=n.y*.5
 }
 return area
}
const areas=[649.34,674.14,446.365,447.425,469.43,375.31,43.8]
const codigos=[682888723,674921339,674921342,674921343,674921345,683336619,674921341]
const alto=[61.31,61.31,49.92,49.92,49.92,16,3.33]
const pisos=[18,18,16,16,16,0,0]
const ids=palmasSelect.flatMap(q=>Object.keys(q.medidasPorHuella).map(Number))
assert.equal(new Set(ids).size,7)
assert.equal(new Set(palmasSelect.map(q=>q.id)).size,4)
assert.equal(palmasSelect[0].residenciaPropia,696277619)

// Puntos de control [X,Y,Z,columna,fila]. Las alturas absolutas se
// redondean al centímetro, incluyendo la cota del terreno.
const aerea=[
 [-3013.9,136.29,-1915.7,519,275],
 [-3048.9,136.29,-1916.8,595,286],
 [-3056.2,136.29,-1914.7,614,289],
 [-3064.7,136.15,-1925.2,625,289],
 [-3097.9,136.15,-1932.6,704,303],
 [-3103.2,136.15,-1918.4,723,296],
 [-3114.7,127.68,-1894.2,749,307],
 [-3144.7,127.68,-1885.7,834,316],
 [-3143.7,129.51,-1860.4,844,306],
 [-3177.1,129.51,-1850.1,922,309],
 [-3013.1,130.81,-1991.4,428,313],
 [-2977.9,130.81,-1992.7,357,302],
 [-3012.4,130.81,-1972.6,443,309],
 [-2956.7,132.46,-1991.2,327,296],
 [-2923.9,132.46,-1979.3,286,282],
 [-2925.6,147.97,-1868.5,418,247],
 [-2963.8,147.97,-1870.9,470,254],
 [-2871.4,147.09,-1859.1,360,238],
 [-2902.2,147.09,-1867.9,395,242],
 [-3013.1,72.34,-1991.4,427,458],
 [-2977.9,72.34,-1992.7,357,440],
 [-3013.9,74.98,-1915.7,519,400],
 [-3097.9,74.84,-1932.6,700,449],
 [-3144.7,77.76,-1885.7,834,449],
 [-3177.1,79.59,-1850.1,922,432]
]
const frente=[
 [1.89,6.38,9.32,61,395],
 [1.89,45.14,9.32,112,3],
 [21.3,3.6,6.01,332,432],
 [21.3,45.14,6.01,314,1],
 [13.65,7.9,6.09,221,384],
 [13.65,46.66,6.09,228,3],
 [10.5,7.9,6.09,180,384],
 [10.5,46.66,6.09,198,3],
 [17.6,24.04,6.11,269,213]
]

function registrar(v,ancho,alto,puntos,tolerancia){
 const cam=new T.PerspectiveCamera(v.campo,ancho/alto,.01,870)
 cam.position.set(...v.ojo)
 cam.position.y+=cota(...v.origen)
 cam.rotation.order='YXZ'
 cam.rotation.y=-v.rumbo
 cam.rotation.x=-v.inclinacion
 cam.updateMatrixWorld()
 let error=0
 for(const [x,y,z,u,w] of puntos){
  const p=new T.Vector3(x,y,z).project(cam)
  const e=Math.hypot((1+p.x)*ancho/2-u,(1-p.y)*alto/2-w)
  assert.ok(e<21.3&&p.z<1,JSON.stringify([v.vista,x,y,z,e]))
  error+=e*e
 }
 assert.ok(Math.sqrt(error/puntos.length)<tolerancia,v.vista)
}

for(const detalle of [false,true]){
 const barrio=new T.Group(),rayos=[]
 let total=0
 for(const q of palmasSelect){
  const grupo=new T.Group()
  for(let a=Math.floor((q.x-q.radio)/256);a<=Math.floor((q.x+q.radio)/256);a++){
   for(let b=Math.floor((q.z-q.radio)/256);b<=Math.floor((q.z+q.radio)/256);b++){
    const d=tallerUrbano(a,b,detalle)
    q.dibujar(d)
    for(const o of d.terminar().children.slice()){
     if(o.isInstancedMesh){
      total+=o.count
      assert.ok(o.instanceMatrix.array.every(Number.isFinite))
     }
     assert.ok(o.geometry.attributes.position.array.every(Number.isFinite))
     grupo.add(o)
    }
   }
  }
  for(const [codigo,[h,,n]] of Object.entries(q.medidasPorHuella)){
   const i=codigos.indexOf(+codigo)
   assert.equal(n,pisos[i])
   assert.equal(h,alto[i])
   const cuerpos=grupo.children.filter(o=>o.name==='palmas · '+codigo)
   assert.equal(cuerpos.length,1)
   const o=cuerpos[0]
   assert.ok(Math.abs(cubierta(o)-areas[i])<.001,codigo)
   o.geometry.computeBoundingBox()
   assert.ok(Math.abs(o.geometry.boundingBox.max.y-h)<.001)
  }
  barrio.add(grupo)
  const calle={origen:[q.x,q.z],ojo:[q.x,1.6,q.z],rumbo:q.a,inclinacion:q.elevacion}
  for(const c of [calle,...q.perspectivas])rayos.push([grupo,c])
 }
 assert.ok(total>1800&&total<(detalle?2620:2340))
 assert.equal(rayos.length,11)
 barrio.updateMatrixWorld(true)
 for(const [grupo,c] of rayos){
  const [x,y,z]=c.ojo,origen=new T.Vector3(x,cota(...c.origen)+y,z)
  const eje=new T.Vector3(Math.sin(c.rumbo),-Math.tan(c.inclinacion),-Math.cos(c.rumbo)).normalize()
  const hit=new T.Raycaster(origen,eje,.01,750).intersectObject(barrio,true)[0]
  assert.ok(hit&&hit.object.parent===grupo,JSON.stringify(c))
  if(!c.vista){
   const visible=[0,.082,.21].some(pendiente=>{
    const e=new T.Vector3(Math.sin(c.rumbo),pendiente,-Math.cos(c.rumbo)).normalize()
    return new T.Raycaster(origen,e,.01,69).intersectObject(barrio,true)[0]?.object.parent===grupo
   })
   assert.ok(visible,JSON.stringify(c))
  }
 }
 const [piedra,,a]=palmasSelect[0].perspectivas
 // La foto original se tomó a 452 m. La vista jugable se acerca para conservar los detalles de las dos torres.
 registrar({...a,ojo:[-3233.282,109.989,-2313.545],rumbo:2.623752,inclinacion:.131861,campo:34.14},1024,615,aerea,10.5)
 const edificio=barrio.getObjectByName('palmas · 682888723')
 const {x,y,z}=edificio.position
 const angulo=-.03142,co=Math.cos(angulo),si=Math.sin(angulo)
 const controles=frente.map(([u,h,v,i,j])=>[x+co*u+si*v,y+h,z-si*u+co*v,i,j])
 // Control adicional independiente en el rótulo de la portería.
 controles.push([-3022.429,cota(-3026.093,-1878.489)+1.204,-1880.545,206,454])
 registrar(piedra,418,500,controles,10.9)
}
console.log('Palmas del Río · siete contornos, once vistas y 35 referencias de imagen')
