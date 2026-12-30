// Vista aérea de la pista y cubiertas hacia la carrera 49D.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../../../dist/three.module.min.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
import {ocupa} from '../../../dist/barranquilla/huellas.js'
import {villaNuevas} from '../../../dist/barranquilla/villaNuevas.js'
import {villaGradas} from '../../../dist/barranquilla/villaGradas.js'
import {villaPista} from '../../../dist/barranquilla/villaPista.js'
import {villaParque100} from '../../../dist/barranquilla/villaParque100.js'

const url=new URL('../../../dist/barranquilla/datos/terreno.bin',import.meta.url)
instalarTerreno(JSON.parse(gunzipSync(readFileSync(url))))
globalThis.document={createElement:()=>({getContext:()=>new Proxy({},{get:(o,k)=>o[k]??(()=>{})})})}

function proyectar([x,z,y,a,t,f,cx,cy,k],X,Z,Y){
 const {sin,cos}=Math
 const dx=X-x,dz=Z-z,dy=Y-y
 const r=dx*cos(a)+dz*sin(a),d=dx*sin(a)-dz*cos(a)
 const q=dy*cos(t)+d*sin(t),w=d*cos(t)-dy*sin(t)
 return [cx+f*(r*cos(k)+q*sin(k))/w,cy+f*(r*sin(k)-q*cos(k))/w]
}

// El Heraldo, 1200 × 1200. Ajuste de perspectiva al óvalo y Piacenza.
const pista=[-3406.784,-1226.856,124.404,4.06623,.53408,1319.91,507.287,537.586,.04675]
// Finca Raíz, 1000 × 750. Toma aproximada en Piacenza.
const balcon=[-3577.144,-1198.591,93.496,2.77426,.10563,462.387,472.375,384.381,.01378]
const plantas=[[-3519.2,-1215.9,-3517.2,-1220,-3515.4,-1219.1,-3517.4,-1215,-3505.9,-1209.6,-3497.9,-1226.3,-3509.7,-1231.9,-3511.6,-1227.9,-3513.6,-1228.9,-3511.7,-1232.9,-3523,-1238.2,-3524.8,-1234.5,-3525.6,-1234.8,-3529.6,-1226.3,-3528.8,-1226,-3531,-1221.5],
 [-3532.3,-1193.2,-3531,-1195.9,-3527.3,-1194.1,-3528.6,-1191.5,-3521.7,-1188.1,-3516.6,-1198.6,-3540.8,-1210.3,-3546,-1199.8],
 [-3561.7,-1167.8,-3558.1,-1166.1,-3544.6,-1166.7,-3541.7,-1172.6,-3539.8,-1171.7,-3535.6,-1180.3,-3526.7,-1176,-3522.1,-1185.2,-3547.2,-1197.4]]
const anclas=villaParque100.flatMap(q=>q.ocultar)
assert.equal(anclas.length,3)
for(const [i,p] of plantas.entries()){
 assert.ok(ocupa(p,...anclas[i],.024))
 for(const [j,q] of villaParque100.entries()){
  if(i!==j)assert.ok(!ocupa(p,...anclas[j],.024))
  assert.ok(!ocupa(p,q.x,q.z,.71))
 }
}
const calle=[-3539.8,-1244.5,-3570.4,-1178.7]
function distanciaCalle(x,z){
 const [X,Z,A,B]=calle,u=A-X,v=B-Z
 return Math.abs((x-X)*v-(z-Z)*u)/Math.hypot(u,v)
}
assert.ok(ocupa(plantas[2],-3543.7,-1176.8,.024))
// Comprobaciones de contexto. Las dos curvas y la torre luminosa en
// la primera imagen, Skorpio y Mykonos al otro lado de la segunda.
function proximo(puntos,x,y,margen){
 assert.ok(puntos.some(([u,v])=>Math.hypot(x-u,y-v)<margen))
}
proximo([proyectar(pista,-3508.118,-1141.426,76.749)],450,282,5)
proximo([proyectar(pista,-3435.854,-1206.826,76.749)],518,1096,5)
proximo([proyectar(pista,-3580,-1186.8,99.5)],1156,36,12)
proximo([proyectar(balcon,-3518.2,-1055.3,115)],470,259,17)
proximo([proyectar(balcon,-3574.2,-1080.6,108)],647,286,17)

const anterior=[0,0,0]
for(const detalle of [false,true]){
 const todo=[],alrededor=[],grupos=[]
 for(const vecino of [villaNuevas[0],villaGradas[0],villaGradas[4],villaPista[0]]){
  for(const i of [-15,-14]){
   const d=tallerUrbano(i,-5,detalle)
   vecino.dibujar(d)
   alrededor.push(...d.terminar().children)
  }
 }
 for(const [j,q] of villaParque100.entries()){
  const d=tallerUrbano(-14,-5,detalle)
  q.dibujar(d)
  const inst=d.terminar().children.filter(o=>o.isInstancedMesh)
  todo.push(...inst)
  grupos.push(inst)
  let n=0,alto=-Infinity
  const m=new T.Matrix4(),p=new T.Vector3(),color=new T.Color(),hitos=new Map()
  for(const o of inst){
   assert.ok(o.instanceMatrix.array.every(Number.isFinite))
   assert.ok(o.instanceColor.array.every(Number.isFinite))
   n+=o.count
   for(let i=0;i<o.count;i++){
    o.getMatrixAt(i,m)
    o.getColorAt(i,color)
    const tono=color.getHex()
    for(const u of [-.5,.5])for(const v of [-.5,.5]){
     p.set(u,.5,v).applyMatrix4(m)
     const h=p.y-cota(...anclas[j])
     alto=Math.max(h,alto)
     assert.ok(distanciaCalle(p.x,p.z)>10)
     for(const [k,P] of plantas.entries())if(k!==j)assert.ok(!ocupa(P,p.x,p.z,.03))
     const clave=j===0&&h>18.33?'esquina':j===1&&h>13.3?'casetón':
      j===1&&h>9.2&&h<9.3?'borde':tono===0x4488b9?'azul':tono===0x666964?'gris':null
     if(!clave)continue
     if(!hitos.has(clave))hitos.set(clave,[])
     hitos.get(clave).push(proyectar(j===2?balcon:pista,p.x,p.z,p.y))
    }
   }
  }
  assert.ok(n>anterior[j]&&n<[535,265,158][j])
  anterior[j]=n
  console.log(q.id,detalle?'cerca':'medio',n,alto)
  assert.ok(Math.abs(alto-q.alturaJuego)<.01)
  if(j===0)proximo(hitos.get('esquina'),1140,340,24)
  if(j===1){
   proximo(hitos.get('casetón'),1050,280,12)
   proximo(hitos.get('casetón'),1096,300,12)
   // El ángulo de losa es menos preciso que el casetón. Se mantiene
   // la posición de la huella incluso con el desfase de unos 45 px.
   proximo(hitos.get('borde'),1067,395,49)
  }
  if(j===2){
   proximo(hitos.get('azul'),285,536,21)
   proximo(hitos.get('azul'),222,544,20)
   proximo(hitos.get('gris'),125,578,20)
  }
 }
 for(const [j,q] of villaParque100.entries()){
  const ojo=new T.Vector3(q.x,cota(q.x,q.z)+1.65,q.z)
  const dir=new T.Vector3(Math.sin(q.a),-Math.tan(q.elevacion),-Math.cos(q.a)).normalize()
  const r=new T.Raycaster(ojo,dir,.05,60).intersectObjects(todo,false)[0]
  assert.ok(r&&grupos[j].includes(r.object))
  assert.ok(r.distance>10&&r.distance<31)
  assert.ok(!new T.Raycaster(ojo,dir,.05,r.distance).intersectObjects(alrededor,false).length)
 }
 const [{ojo:[x,y,z],origen,rumbo,inclinacion}]=villaParque100[2].perspectivas
 const ojo=new T.Vector3(x,y+cota(...origen),z)
 const dir=new T.Vector3(Math.sin(rumbo),-Math.tan(inclinacion),-Math.cos(rumbo)).normalize()
 const r=new T.Raycaster(ojo,dir,.05,75).intersectObjects(todo,false)[0]
 assert.ok(r&&grupos[2].includes(r.object))
 assert.ok(r.distance>38&&r.distance<46&&r.point.y-cota(...origen)>3.4)
 assert.ok(!new T.Raycaster(ojo,dir,.05,r.distance).intersectObjects(alrededor,false).length)
}
