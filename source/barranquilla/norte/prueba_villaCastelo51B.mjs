// Costado de Villa Castelo junto a la 51B y proyección desde Castellana 51.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../../../dist/three.module.min.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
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
const v=q.perspectivas.find(t=>t.vista==='testero-51b')
const [x,z]=v.origen,h=cota(x,z),a=1.49717
const local=([u,y,l])=>new T.Vector3(x+Math.cos(a)*u+Math.sin(a)*l,h+y,z-Math.sin(a)*u+Math.cos(a)*l)
const dir=new T.Vector3(Math.sin(v.rumbo),-Math.tan(v.inclinacion),-Math.cos(v.rumbo)).normalize()
const ojo=new T.Vector3(v.ojo[0],h+v.ojo[1],v.ojo[2])
// Centro del vidrio grande y del pequeño, paño inferior y faja horizontal.
const piezas=[[3.748,7.568,.176,543,137],[3.748,7.94,-3.506,555,140],
 [3.748,4.322,.252,543,146],[4.021,6.423,.755,543,143]]
const extremos=[[3.6,9.1,7.15,525,131],[3.6,9.1,-7.15,565,139],
 [3.648,.25,4.56,530,157],[3.648,.25,-.815,547,161]]
for(const detalle of [false,true]){
 const grupo=new T.Group()
 let n=0
 for(const i of [-17,-16])for(const j of [-7,-6]){
  const d=tallerUrbano(i,j,detalle)
  q.dibujar(d)
  const patch=d.terminar()
  for(const m of patch.children)if(m.isInstancedMesh)n+=m.count
  grupo.add(patch)
 }
 grupo.updateMatrixWorld(true)
 assert.ok(n<(detalle?2250:710))
 const rayo=(o,d)=>new T.Raycaster(o,d,.01,90).intersectObject(grupo,true)[0]
 for(const p of piezas){
  const r=local(p).sub(ojo),l=r.length(),hit=rayo(ojo,r.normalize())
  assert.ok(hit&&Math.abs(hit.distance-l)<.035,'Ventana o antepecho oculto')
  if(detalle&&p!==piezas[3])assert.equal(hit.object.name,'Cristal claro')
 }
 const centro=rayo(ojo,dir)
 assert.ok(centro&&centro.distance>23&&centro.distance<23.7)
 if(detalle)assert.equal(centro.object.name,'Cristal claro')
 for(const aspecto of [390/844,16/9]){
  const F=Math.max(v.campo+12*Math.max(0,1-aspecto),Math.min(105,360/Math.PI*Math.atan(v.encuadre/aspecto)))
  const cam=new T.PerspectiveCamera(F,aspecto,.04,120)
  cam.position.copy(ojo)
  cam.lookAt(ojo.clone().add(dir))
  cam.updateMatrixWorld()
  const pts=[...piezas,...extremos].map(p=>local(p).project(cam))
  assert.ok(pts.every(p=>Math.max(Math.abs(p.x),Math.abs(p.y))<.84&&p.z<1),'Testero recortado')
 }
 // La cumbrera de cerámica solo se dibuja en detalle. Se comprueba
 // directamente el faldón en las dos distancias.
 const tejados=[]
 grupo.traverse(m=>{if(m.name==='Tejados')tejados.push(m)})
 let primero
 for(const k of [20,22,23,25]){
  const [X,Z]=q.ocultar[k],o=new T.Vector3(X,cota(X,Z)+16,Z)
  const hit=new T.Raycaster(o,new T.Vector3(0,-1,0),.02,9).intersectObjects(tejados,false)[0]
  if(!primero)primero=hit
  assert.ok(hit&&primero.object===hit.object&&primero.instanceId===hit.instanceId,'Techo interrumpido')
  const fin=k===20||k===25
  assert.ok(Math.abs((16-hit.distance)-(fin?9.94:11.10))<.12)
 }
 console.log(q.id,detalle?'cerca':'intermedio',n,'instancias',centro.distance.toFixed(2),'m al vidrio')
}

// Dos cámaras aproximadas en las tomas públicas de Bolívar. La segunda
// solo da para comprobar el extremo de la hilera, de unos 20 px de ancho.
function comprobar(ancho,alto,focal,X,Y,Z,rumbo,inclinacion,controles,limite){
 const cam=new T.PerspectiveCamera(360/Math.PI*Math.atan(alto/(2*focal)),ancho/alto,.1,500)
 cam.position.set(X,Y,Z)
 cam.lookAt(cam.position.clone().add(new T.Vector3(Math.sin(rumbo),-Math.tan(inclinacion),-Math.cos(rumbo))))
 cam.updateMatrixWorld()
 let suma=0
 for(const p of controles){
  const P=local(p).project(cam)
  const error=Math.hypot((1+P.x)*ancho/2-p[3],(1-P.y)*alto/2-p[4])
  assert.ok(error<8)
  suma+=error*error
 }
 const rms=Math.sqrt(suma/controles.length)
 assert.ok(rms<limite)
 console.log(ancho+' × '+alto,controles.length,'marcas',rms.toFixed(2),'px RMS')
}
comprobar(1000,667,739.266,-4158.617,148.082,-1852.201,2.77075,.679195,[...piezas,...extremos],5.1)
comprobar(512,341,498.9292,-4188.9684,176.4765,-1938.5305,2.7822,.554,
 [[3.6,9.1,7.15,273,82],[3.6,9.1,-7.15,291,86],[3.7,7.568,.81,281,87],[3.6,.25,-.815,282,96]],5)
