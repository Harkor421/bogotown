// Santoral. Sala esquinera de Grupo Arenas 94691, fotos 2 a 5.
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
const q=villasPatios[0]
const fotos={
 'salon-fondo':[[0,0,-6.7311,607,455,"R"],[0,2.7646,-6.7311,607,299,"Rh"],[0.9357,2.3181,-6.7311,668,310,"b1"],[1.955,2.3181,-6.7311,742,302,"b2"],[0.9357,0,-6.7311,668,466,"b3"],[1.955,0,-6.7311,742,474,"b4"],[2.8726,2.3181,-6.7311,824,292,"p1"],[3.9324,2.3181,-6.7311,951,278,"p2"],[2.8726,0,-6.7311,824,489,"p3"],[3.9324,0,-6.7311,952,506,"p4"],[0,1.9701,-5.6908,574,334,"s1"],[0,1.9701,-4.6721,533,330,"s2"],[0,0.7096,-5.6908,574,414,"s3"],[0,0.7096,-4.6721,534,418,"s4"],[0,0,0,17,609,"near"],[1.5763,2.7276,-2.1013,466,171,"k1"],[1.556,2.7276,-4.9207,652,253,"k2"]],
 'salon-puerta':[[0,0,-6.7311,20,493,"R"],[0.9357,2.3181,-6.7311,135,278,"b1"],[1.955,2.3181,-6.7311,234,289,"b2"],[0.9357,0,-6.7311,135,484,"b3"],[1.955,0,-6.7311,234,470,"b4"],[2.8726,2.3181,-6.7311,303,299,"p1"],[3.9324,2.3181,-6.7311,367,306,"p2"],[2.8726,0,-6.7311,303,462,"p3"],[3.9324,0,-6.7311,367,453,"p4"],[3.8985,2.4061,-6.7636,364,306,"a1"],[3.8985,2.4061,-5.0925,427,287,"a2"],[3.8985,0,-5.0925,427,456,"a4"],[3.8985,2.3181,-3.9991,482,281,"h1"],[3.8985,2.3181,-3.1068,541,269,"h2"],[3.8985,0,-3.9991,482,473,"h3"],[3.8985,0,-3.1068,541,488,"h4"],[1.5763,2.7276,-2.1013,404,95,"k1"],[1.556,2.7276,-4.9207,230,232,"k2"]],
 'salon-escalera':[[3.8985,0,0,625,448,"far"],[3.8985,2.7646,0,626,281,"farH"],[0,0,0,961,498,"near"],[0,2.7646,0,961,219,"nearH"],[2.6977,2.3181,0,698,322,"d1"],[3.7949,2.3181,0,629,327,"d2"],[2.6977,0,0,698,461,"d3"],[3.7949,0,0,629,451,"d4"],[0.3475,1.9701,0,919,319,"v1"],[0.9455,1.9701,0,852,324,"v2"],[0.3475,0.7096,0,918,431,"v3"],[0.9455,0.7096,0,852,427,"v4"],[1.389,1.9701,0,804,326,"w1"],[1.9933,1.9701,0,754,330,"w2"],[1.389,0.7096,0,804,427,"w3"],[1.9933,0.7096,0,754,422,"w4"],[3.8985,2.3181,-3.9991,437,269,"h1"],[3.8985,2.3181,-3.1068,500,283,"h2"],[3.8985,0,-3.9991,437,493,"h3"],[3.8985,0,-3.1068,500,477,"h4"],[3.8985,2.4061,-6.7636,41,182,"a1"],[3.8985,2.4061,-5.0925,338,239,"a2"],[3.8985,0,-6.7636,44,564,"a3"],[3.8985,0,-5.0925,338,518,"a4"],[1.5763,2.7276,-2.1013,742,225,"k1"],[1.556,2.7276,-4.9207,554,68,"k2"]],
 'salon-jardin':[[3.8985,0,0,76,485,"far"],[0,0,0,397,445,"near"],[0,2.7646,0,397,293,"nearH"],[0,0,-6.7311,986,591,"R"],[2.6977,2.3181,0,208,311,"d1"],[3.7949,2.3181,0,91,304,"d2"],[2.6977,0,0,208,472,"d3"],[3.7949,0,0,91,489,"d4"],[0.3475,1.9701,0,375,338,"v1"],[0.9455,1.9701,0,341,337,"v2"],[0.3475,0.7096,0,375,408,"v3"],[0.9455,0.7096,0,341,413,"v4"],[1.389,1.9701,0,311,335,"w1"],[1.9933,1.9701,0,269,331,"w2"],[1.389,0.7096,0,311,415,"w3"],[1.9933,0.7096,0,269,416,"w4"],[0,1.9701,-5.6908,769,277,"s1"],[0,1.9701,-4.6721,645,295,"s2"],[0,0.7096,-5.6908,769,439,"s3"],[0,0.7096,-4.6721,645,421,"s4"],[1.5763,2.7276,-2.1013,366,245,"k1"],[1.556,2.7276,-4.9207,572,143,"k2"]]
}
const [x,z]=q.ocultar[2],h=cota(x,z),a=1.17809
const transformar=([u,y,v])=>new T.Vector3(x+Math.cos(a)*(u-3.54)+Math.sin(a)*(v+3.08),h+y+.18,z-Math.sin(a)*(u-3.54)+Math.cos(a)*(v+3.08))
for(const detalle of [false,true]){
 const grupo=new T.Group()
 let n=0
 for(const i of [-18,-17,-16])for(const j of [-7,-6]){
  const d=tallerUrbano(i,j,detalle)
  q.dibujar(d)
  const patch=d.terminar()
  for(const m of patch.children)if(m.isInstancedMesh)n+=m.count
  grupo.add(patch)
 }
 grupo.updateMatrixWorld(true)
 const piso=grupo.getObjectByName('Sala de Santoral · mármol')
 if(detalle){
  assert.equal(piso.material.defines.QV_DOBLE,1)
  const sh={...T.ShaderLib.lambert,uniforms:{}}
  piso.material.onBeforeCompile(sh)
  assert.ok(sh.fragmentShader.includes('float travesanoDoble'))
  const {puertaX:a,puertaZ:b}=piso.geometry.attributes
  assert.ok(Math.abs(a.getZ(0)-a.getX(0)-1.645)<.001)
  assert.ok(Math.abs(b.getZ(0)-b.getX(0)-1.019)<.001)
 }else assert.ok(!piso)
 assert.ok(n<(detalle?2250:710))
 const frente=q.perspectivas.find(t=>t.vista==='esquina-50')
 assert.ok(frente&&q.ocultar.length===44)
 const [u,Y,w]=frente.ojo,O=new T.Vector3(u,h+Y,w)
 for(const p of [[.647,1.34,0],[1.691,1.34,0],[3.246,1.159,.035]]){
  const r=transformar(p).sub(O),l=r.length()
  const hit=new T.Raycaster(O,r.normalize(),.04,12).intersectObject(grupo,true)[0]
  assert.ok(hit&&Math.abs(hit.distance-l)<.11,'Acceso de la esquina oculto')
 }
 for(const [vista,controles] of Object.entries(fotos)){
  const v=q.perspectivas.find(t=>t.vista===vista)
  assert.ok(v&&v.nombre.includes('ejemplo'),vista)
  assert.ok(v.origen[0]===x&&v.origen[1]===z,vista)
  const [a,b,c]=v.ojo,o=new T.Vector3(a,h+b,c)
  const dir=new T.Vector3(Math.sin(v.rumbo),-Math.tan(v.inclinacion),-Math.cos(v.rumbo)).normalize()
  const hit=new T.Raycaster(o,dir,.03,15).intersectObject(grupo,true)[0]
  assert.ok(hit&&hit.distance>4.2&&hit.distance<5.6,vista+' · primer plano inesperado')
  const cam=new T.PerspectiveCamera(v.campo,1000/750,.02,75)
  cam.position.copy(o)
  cam.lookAt(o.clone().add(dir))
  cam.updateMatrixWorld(true)
  let sum=0,ok=0,problemas=[]
  for(const p of controles){
   const punto=transformar(p),r=punto.clone().project(cam)
   const d=punto.sub(o),l=d.length()
   const toca=new T.Raycaster(o,d.normalize(),.01,12).intersectObject(grupo,true)[0]
   if(toca&&Math.abs(toca.distance-l)<.16)ok++
   else problemas.push([p[5],+(toca?.distance-l).toFixed(2)])
   sum+=(500+500*r.x-p[3])**2+(375-375*r.y-p[4])**2
  }
  const rms=Math.sqrt(sum/controles.length)
  assert.ok(ok>=controles.length-2&&problemas.every(t=>Math.abs(t[1])<.59),vista+' · exceso de oclusión')
  assert.ok(rms<9,vista+' · proyección')
  console.log(vista,detalle?'cerca':'media',n,'instancias',rms.toFixed(1),'px',ok,'de',controles.length)
  let min=Infinity
  for(const u of [-.94,-.5,0,.5,.94])for(const w of [-.83,0,.83]){
   const d=new T.Vector3(u,w,.1).unproject(cam).sub(o).normalize()
   const primerPlano=new T.Raycaster(o,d,.01,1.3).intersectObject(grupo,true)[0]
   if(primerPlano)min=Math.min(min,primerPlano.distance)
  }
  assert.ok(min>.99,vista+' · marco junto al ojo')
  if(!detalle)continue
  // Ninguna de estas líneas externas formó parte del ajuste de cámara.
  // Tras atravesar el vidrio deben llegar a la garita, al jardín o al machón.
  const exteriores=vista==='salon-escalera'?[[901,375,15.64]]:
   vista==='salon-jardin'?[[716,367,12.07],[674,410,10.63],[295,378,30.17]]:[]
  for(const [u,w,l] of exteriores){
   const r=new T.Vector3((u-500)/500,(375-w)/375,.1).unproject(cam).sub(o).normalize()
   const rayos=new T.Raycaster(o,r,.04,42).intersectObject(grupo,true)
   assert.equal(rayos[0]?.object.name,'Cristal claro')
   assert.ok(Math.abs(rayos[1]?.distance-l)<.35,vista+' · entorno fuera de lugar')
  }
 }
}
