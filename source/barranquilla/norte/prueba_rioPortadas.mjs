// Casa de la 59B, antejardín y plantas de las carreras 59 y 64C.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../../../dist/three.module.min.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
import {ocupaEdificio} from '../../../dist/barranquilla/retranqueos.js'
import {ocupa} from '../../../dist/barranquilla/huellas.js'
import {rioPortadas} from '../../../dist/barranquilla/rioPortadas.js'

const url=new URL('../../../dist/barranquilla/datos/terreno.bin',import.meta.url)
instalarTerreno(JSON.parse(gunzipSync(readFileSync(url))))
globalThis.document={createElement:()=>({getContext:()=>new Proxy({},{get:(o,k)=>o[k]??(()=>{})})})}

// Plantas 674747724, 675003474, 674644011 y 674393509. La quinta corresponde a la
// 675002176 del extremo derecho que se deja intacta junto a la casa.
const predios=[[-1623.2,-1436.9,-1603.4,-1460.4,-1616.4,-1471.2,-1636.2,-1447.8],
 [-1635.7,-1433.8,-1630,-1440.7,-1637.4,-1446.7,-1643.1,-1439.9],
 [-2028.5,-1600.5,-2015.7,-1609.3,-2029.5,-1629.1,-2042.3,-1620.3],
 [-1984,-1981.5,-1973.3,-1996.6,-1991,-2009,-2001.7,-1993.9],
 [-1626.8,-1426.2,-1620.9,-1433.2,-1625,-1436.6,-1630.9,-1429.5]]
assert.equal(rioPortadas.length,3)
const [casa59B,golan59,esquina94]=rioPortadas
assert.equal(casa59B.ocultar.length,2)
assert.equal(golan59.ocultar.length,1)
for(const [k,p] of [...casa59B.ocultar,...golan59.ocultar,...esquina94.ocultar].entries())assert.ok(ocupa(predios[k],...p,0))
const [[X,Z]]=casa59B.ocultar,Y=cota(X,Z)
const C=Math.cos(-.69949524),S=Math.sin(-.69949524)
const sitio=(u,v,h)=>new T.Vector3(X+C*u+S*v,Y+h,Z-S*u+C*v)
const previos=[0,0,0],vec=new T.Vector3(),mat=new T.Matrix4()
for(const detalle of [false,true]){
 for(const [indice,q] of rioPortadas.entries()){
  const d=tallerUrbano(indice?-8:-7,-6-indice,detalle)
  q.dibujar(d)
  const g=d.terminar()
  g.updateMatrixWorld()
  let n=0,maxY=-Infinity
  for(const m of g.children){
   if(!m.isInstancedMesh)continue
   n+=m.count
   assert.ok(m.instanceMatrix.array.every(Number.isFinite))
   assert.ok(m.instanceColor.array.every(Number.isFinite))
   for(let k=0;k<m.count;k++){
    const p=m.geometry.attributes.position
    m.getMatrixAt(k,mat)
    for(let l=0;l<p.count;l++){
     vec.fromBufferAttribute(p,l).applyMatrix4(mat)
     maxY=Math.max(maxY,vec.y)
     assert.ok(!ocupa(predios[4],vec.x,vec.z,.022))
    }
   }
  }
  assert.ok(n>previos[indice]&&n<900)
  // Altos del Golán conserva 15,60 m de cuerpo. La foto de Arbebla
  // distingue el volumen técnico sobre el tejado de cuatro aguas.
  const alto=indice===1?20.383:q.alturaJuego
  assert.ok(Math.abs(maxY-cota(...q.ocultar[0])-alto)<.18)
  previos[indice]=n
  for(const p of predios)assert.ok(!ocupa(p,q.x,q.z,.67))
  const eye=new T.Vector3(q.x,cota(q.x,q.z)+1.65,q.z)
  const dir=new T.Vector3(Math.sin(q.a),0,-Math.cos(q.a))
  const hit=new T.Raycaster(eye,dir,.03,95).intersectObject(g,true)[0]
  assert.ok(hit&&hit.distance>19&&hit.distance<24)
  if(indice){
   if(indice===1){
    const t=q.perspectivas[0],[x,h,z]=t.ojo
    assert.equal(t.vista,'arbebla')
    const dir=new T.Vector3(Math.sin(t.rumbo),-Math.tan(t.inclinacion),-Math.cos(t.rumbo)).normalize()
    const hit=new T.Raycaster(new T.Vector3(x,h+cota(...t.origen),z),dir,.1,80).intersectObject(g,true)[0]
    assert.ok(hit&&hit.distance>33&&hit.distance<53)
   }
   if(indice===2){
    const t=q.perspectivas[0],[x,h,z]=t.ojo
    const d=new T.Vector3(Math.sin(t.rumbo),-Math.tan(t.inclinacion),-Math.cos(t.rumbo)).normalize()
    const a=new T.Raycaster(new T.Vector3(x,h+cota(...t.origen),z),d,.1,75).intersectObject(g,true)[0]
    assert.ok(a&&a.distance>10&&a.distance<13)
   }
   assert.equal(q.pisosJuego,5)
   assert.equal(q.alturaJuego,15.6)
   console.log(q.id,n,'instancias')
   continue
  }
  for(let z=16;z<25.7;z+=.14){
   const p=sitio(0,z,1)
   assert.ok(!q.solidos.some(s=>ocupa(s,p.x,p.z,.674)))
  }
  for(const u of [-1.384,1.384]){
   const p=sitio(u,21.024,1)
   assert.ok(q.solidos.some(s=>ocupa(s,p.x,p.z,.1)))
  }
  const t=q.perspectivas[0],a=t.rumbo,[x,y,z]=t.ojo
  assert.equal(t.vista,'terraza')
  const cam=new T.PerspectiveCamera(t.campo,.75,.04,95)
  cam.position.set(x,y+cota(...t.origen),z)
  cam.lookAt(cam.position.clone().add(new T.Vector3(Math.sin(a),-Math.tan(t.inclinacion),-Math.cos(a))))
  cam.updateMatrixWorld()
  // Primer impacto en ocho referencias del acceso. Límites medidos
  // sobre una foto vertical de 576 × 768, con cámara ajustada a la toma.
  let max=0
  for(const [u,v,h,i,j] of [[-1.383,21.024,3.392,78,298],[1.383,21.024,3.392,468,305],
    [-1.383,21.024,.738,64,679],[1.383,21.024,.738,480,687],
    [-1.895,15.123,8.56,168,79],[1.895,15.123,8.56,386,80],
    [-1.798,15.11,8.933,174,58],[1.798,15.11,8.933,382,58]]){
   const objetivo=sitio(u,v,h)
   const r=new T.Raycaster(cam.position,objetivo.clone().sub(cam.position).normalize(),.04,40)
   const golpe=r.intersectObject(g,true)[0]
   assert.ok(golpe&&objetivo.distanceTo(golpe.point)<.24)
   const p=golpe.point.clone().project(cam)
   max=Math.max(max,Math.hypot((1+p.x)*288-i,(1-p.y)*384-j))
  }
  assert.ok(max<14)
  console.log(q.id,n,'instancias, diferencia máxima',max.toFixed(1),'px')
 }
}

// La excepción es por pieza, sin alterar las colisiones de las demás.
const patio={huella:predios[1],h:0,antejardin:true}
assert.ok(!ocupaEdificio(patio,-1636.6,-1440.3,.38,0))
assert.ok(ocupaEdificio({huella:predios[0],h:8.934},X,Z,.38,0))
assert.ok(ocupaEdificio({huella:predios[4],h:3.33},-1625.9,-1431.3,.38,0))
for(const u of [0,-2,2]){
 const p=sitio(u,21.024,0)
 assert.equal(casa59B.solidos.some(c=>ocupa(c,p.x,p.z,.38)),u!==0)
}
