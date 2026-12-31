// Esquinas de la 84 y plantas a ambos lados de American Golf.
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

const placas=abrir('numeracion')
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
const ids=[697240951,697242598,697242599,1417001795,696668464,696668465]
const centros=rioPalmarosa.map(q=>q.ocultar[0])
for(const [i,[x,z]] of centros.entries())assert.ok(ocupa(plantas.get(ids[i]),x,z,0))
const niveles={...abrir('pisos_bajos'),...abrir('pisos')}
for(const i of [2,4,5]){
 const q=rioPalmarosa[i],[X,Z]=centros[i],num=q.id.slice('riomar-58-'.length)
 const [x,z]=placas['KR 58'][num],dx=x/10-X,dz=z/10-Z
 const u=dx*Math.cos(q.a)-dz*Math.sin(-q.a)
 assert.ok(Math.abs(u)<q.edificio.ancho/2&&dx*Math.sin(-q.a)+dz*Math.cos(q.a)>0)
 assert.equal(niveles[ids[i]],q.pisosJuego)
}
// Comprobación independiente del punto del directorio de Palmarosa.
assert.ok(ocupa(plantas.get(697240951),-1287,-1077,0))
for(const [i,r] of [[0,4],[3,52],[2,102],[4,144]]){
 const [x,z]=centros[i]
 assert.ok(Math.abs(Math.hypot(x+1287,z+1077)-r)<.6)
}
const previos=rioPalmarosa.map(()=>0)
const vec=new T.Vector3(),mat=new T.Matrix4()
for(const detalle of [false,true]){
 const calle=new T.Group()
 for(const [i,q] of rioPalmarosa.entries()){
  const [cx,cz]=q.ocultar[0],principal=ids[i]
  const vecinas=[...plantas].filter(([id,p])=>id!==principal&&
   !q.ocultar.some(([x,z])=>ocupa(p,x,z,0))&&ocupa(p,cx,cz,49))
  let n=0
  for(const x of [-6,-5])for(const z of [-4,-5]){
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
      for(const [id,p] of vecinas)
       assert.ok(!ocupa(p,vec.x,vec.z,0),q.id+' invade '+id+' '+[vec.x,vec.z])
     }
    }
   }
  }
  assert.ok(n>previos[i]&&n<340,q.id)
  previos[i]=n
 }
 // Las vistas deben seguir libres con los modelos que rodean los seis lotes.
 const contiguos=[...rioAmerican82,...rioBlanca58,...rioCarrera58,
  rioNegocios.find(q=>q.id==='riomar-langolo'),
  rioTrasCatalunya.find(q=>q.id==='riomar-ladrillo-84-58'),
  riomarFotos.find(q=>q.id==='riomar-epoca')]
 for(const x of [-6,-5])for(const z of [-4,-5]){
  const d=tallerUrbano(x,z,detalle)
  for(const q of contiguos)q.dibujar(d)
  calle.add(d.terminar())
 }
 calle.updateMatrixWorld()
 let visitas=0
 for(const [i,q] of rioPalmarosa.entries()){
  const inicio={vista:'inicio',origen:[q.x,q.z],ojo:[q.x,1.65,q.z],rumbo:q.a,inclinacion:q.elevacion}
  for(const v of [inicio,...q.perspectivas]){
   const [x,h,z]=v.ojo,o=new T.Vector3(x,cota(...v.origen)+h,z)
   for(const [id,p] of plantas)
    assert.ok(!ocupa(p,x,z,.53),q.id+' '+v.vista+' '+id)
   const dir=new T.Vector3(Math.sin(v.rumbo),-Math.tan(v.inclinacion),-Math.cos(v.rumbo)).normalize()
   const golpe=new T.Raycaster(o,dir,.03,69).intersectObject(calle,true)[0]
   assert.ok(golpe&&golpe.distance>1,q.id+' '+v.vista)
   const a=golpe.point
   assert.ok(ocupa(plantas.get(ids[i]),a.x,a.z,1.38),q.id+' '+v.vista+' '+[a.x,a.z])
   visitas++
  }
 }
 // Solidez y cota del cuerpo principal, el ala de la T y las
 // dos profundidades de la planta en L. No debe cerrarse el codo.
 for(const [i,u,v,altura] of [[0,0,0,6],[1,0,0,6],[1,-3.1,-8.5,6],
   [1,3.56,9.237,0],[1,-3.1,9.11,3.15],[2,11.83,5.315,3.104],[2,9.4,4.431,9.36],[2,3.19,-4.62,9.36],
   [2,10.964,-4.377,0],[3,0,0,6],[3,0,10.287,5.92],[4,0,0,6.24],[5,0,0,6.24]]){
  const q=rioPalmarosa[i],[x,z]=centros[i],y=cota(x,z),A=-q.a
  const X=x+u*Math.cos(A)+v*Math.sin(A),Z=z-u*Math.sin(A)+v*Math.cos(A)
  assert.equal(ocupa(plantas.get(ids[i]),X,Z,0),altura>0)
  const r=new T.Raycaster(new T.Vector3(X,y+18,Z),new T.Vector3(0,-1,0))
  const golpe=r.intersectObject(calle,true)[0]
  if(!altura)assert.ok(!golpe)
  else assert.ok(golpe&&Math.abs(golpe.point.y-y-altura)<.006,'altura '+[X,Z,altura])
 }

 // Patio de Plaza 59. La posición de la cámara y el ángulo proceden
 // de la galería, sin utilizar la cornisa vecina para estimar el ojo.
 {
  const p=rioPalmarosa[1],foto=p.perspectivas.find(v=>v.vista==='lamas')
  const [x,y,z]=foto.ojo,o=new T.Vector3(x,cota(...foto.origen)+y,z)
  const g=-.35361-.897
  const dir=new T.Vector3(Math.sin(g),-Math.tan(.056911),-Math.cos(g)).normalize()
  const der=dir.clone().cross(new T.Vector3(0,1,0)).normalize(),arriba=der.clone().cross(dir)
  const X=-1337.8812,Z=-1144.9985
  const local59=(u,h,v)=>new T.Vector3(X+Math.cos(.897)*u+Math.sin(.897)*v,
    cota(X,Z)+h,Z-Math.sin(.897)*u+Math.cos(.897)*v)
  function proyectar(q){
   const a=q.clone().sub(o),k=674.969/a.dot(dir)
   return [512+k*a.dot(der),384-k*a.dot(arriba)]
  }
  let mayor=0
  for(const [x,h,z,u,v] of [
    [-13.69,.41,-12.81,449,403],[-13.69,3.99,-11.02,403,260],[-13.69,8,-11.025,403,116],
    [-13.69,9.21,-12.81,450,61],[-8.693,.41,-12.81,662,418],[-8.693,3.99,-11.02,657,258],
    [-8.693,7.46,-12.81,669,116],[-3.45,3.99,-11.02,940,237],
    [-3.45,7.46,-12.81,944,88],[-3.45,.41,-12.81,921,429],[-2.69,3.54,-12.57,1002,285]
  ]){
   const [i,j]=proyectar(local59(x,h,z))
   mayor=Math.max(mayor,Math.hypot(u-i,v-j))
  }
  assert.ok(mayor<36,mayor)
  // El cuerpo vecino se proyecta a la izquierda de las rejillas y por
  // detrás de la T. Se considera también su planta baja completa.
  const lado=plantas.get(697242599)
  let derecha=-Infinity
  for(let k=0;k<lado.length;k+=2)for(const h of [0,9.36]){
   const [x,z]=centros[2]
   derecha=Math.max(derecha,proyectar(new T.Vector3(lado[k],cota(x,z)+h,lado[k+1]))[0])
  }
  assert.ok(derecha<265,derecha)
  const [u,v]=centros[1],a=-p.a
  const localT=(x,h,z)=>new T.Vector3(u+Math.cos(a)*x+Math.sin(a)*z,
    cota(u,v)+h,v-Math.sin(a)*x+Math.cos(a)*z)
  let ajuste=0
  for(const [x,h,z,u,v] of [
     [3.123,6.357,4.31,304,195],[3.993,6.357,4.31,331,195],
     [5.466,7.12,4.072,371,166],[-.407,6.312,8.114,91,155],
     [-.417,5.021,6.911,156,236]
  ]){
   const q=localT(x,h,z),[i,j]=proyectar(q)
   const impacto=new T.Raycaster(o,q.clone().sub(o).normalize(),.05,52).intersectObject(calle,true)[0]
   assert.ok(impacto&&impacto.point.distanceTo(q)<.64,'Lamas o alero ocultos en '+[u,v])
   ajuste=Math.max(ajuste,Math.hypot(i-u,j-v))
  }
  assert.ok(ajuste<25,ajuste)
  assert.equal(p.solidos.length,2)
  assert.ok(!p.solidos.some(t=>ocupa(t,x,z,1.21)))
  console.log('Patio y lamas',mayor.toFixed(2),ajuste.toFixed(2),derecha.toFixed(2))
 }
 // Fotos 1, 3 y 5 de El Heraldo (1 de mayo de 2015). Las columnas
 // se refieren a originales de 760 × 390. Se contrasta la arista alta
 // del zócalo, no el corte del canal ni la ropa de los operarios.
 const esquina=rioPalmarosa[2],vista=esquina.perspectivas.find(v=>v.vista==='jardin')
 const [x,z]=esquina.ocultar[0],A=-esquina.a
 const local=(u,h,v)=>new T.Vector3(x+u*Math.cos(A)+v*Math.sin(A),cota(x,z)+h,z-u*Math.sin(A)+v*Math.cos(A))
 const fotos=[
  [19.9098,2.9119,32.5822,-.07724,.26824,597.693,294,[[28,96],[100,92],[200,85],[260,83],[368,75],[432,68]]],
  [19.7925,2.5634,31.988,-.42833,.23006,585.609,510,[[80,95],[180,100],[313,104],[400,103],[480,101],[598,97],[656,92]]],
  [24.6141,2.3922,27.2317,-.7152,.19914,640.247,527,[[122,106],[245,112],[350,115],[475,112],[594,109],[700,108]]]
 ]
 assert.equal(esquina.solidos.length,18)
 assert.equal(esquina.altosSolidos.length,esquina.solidos.length)
 const bordes=[[-1601.5,-1200,-1367.9,-1093,3],[-1390.7,-1074.4,-1367.9,-1093,6.7],[-1367.9,-1093,-1330.5,-1132.1,6.7]]
 for(const p of esquina.solidos){
  assert.ok(!ocupa(p,esquina.x,esquina.z,.6))
  for(let j=0;j<8;j+=2){
   const v=new T.Vector3(p[j],0,p[j+1])
   for(const [a,b,c,d,r] of bordes){
    const e=new T.Line3(new T.Vector3(a,0,b),new T.Vector3(c,0,d))
    assert.ok(v.distanceTo(e.closestPointToPoint(v,true,new T.Vector3()))>r+3.8)
   }
  }
 }
 let cuadrado=0,muestras=0
 for(const [u,h,v,g,t,f,col,alzado] of fotos){
  const o=local(u,h,v),dir=new T.Vector3(Math.sin(g-A),-Math.tan(t),-Math.cos(g-A)).normalize()
  const cam=new T.PerspectiveCamera(Math.atan(195/f)*360/Math.PI,760/390,.025,87)
  cam.position.copy(o)
  cam.lookAt(o.clone().add(dir))
  cam.updateMatrixWorld(true)
  if(col===510){
   assert.ok(o.distanceTo(new T.Vector3(vista.ojo[0],vista.ojo[1]+cota(...vista.origen),vista.ojo[2]))<.01)
   assert.ok(Math.abs(vista.rumbo-g+A)<.001)
  }
  const poste=local(14.797,1.33,8.973).project(cam)
  assert.ok(Math.abs((poste.x+1)*380-col)<4)
  for(const [columna,fila] of alzado){
   const origen=new T.Vector3(columna/380-1,1-(fila+7)/195,.5).unproject(cam)
   const golpe=new T.Raycaster(o,origen.sub(o).normalize(),.02,72).intersectObject(calle,true)[0]
   assert.ok(golpe&&golpe.object.isInstancedMesh)
   golpe.object.getMatrixAt(golpe.instanceId,mat)
   const c=new T.Color()
   golpe.object.getColorAt(golpe.instanceId,c)
   assert.equal(c.getHex(),0xf5f4ed)
   const borde=golpe.point.clone()
   borde.y=mat.elements[13]+mat.elements[5]*.5
   const dif=(1-borde.project(cam).y)*195-fila
   assert.ok(Math.abs(dif)<6,'perfil '+[col,columna,dif])
   cuadrado+=dif*dif
   muestras++
  }
 }
 assert.ok(Math.sqrt(cuadrado/muestras)<3.6)
 console.log('Perfiles de la reja',muestras,'muestras',Math.sqrt(cuadrado/muestras).toFixed(2),'px RMS')
 console.log(detalle?'Cercanía':'Distancia media',previos.join(' / '),visitas,'vistas')
}
