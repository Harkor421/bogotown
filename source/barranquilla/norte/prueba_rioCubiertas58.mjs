// Carrera 58. Relieve, planta, cubiertas y líneas de visión entre los edificios.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../../../dist/three.module.min.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
import {ocupa} from '../../../dist/barranquilla/huellas.js'
import {rioCubiertas58} from '../../../dist/barranquilla/rioCubiertas58.js'

import {rioCasas57} from '../../../dist/barranquilla/rioCasas57.js'
import {rioAzoteas58} from '../../../dist/barranquilla/rioAzoteas58.js'
import {rioArte57} from '../../../dist/barranquilla/rioArte57.js'

const url=new URL('../../../dist/barranquilla/datos/terreno.bin',import.meta.url)
instalarTerreno(JSON.parse(gunzipSync(readFileSync(url))))
globalThis.document={createElement:()=>({getContext:()=>new Proxy({},{get:(o,k)=>o[k]??(()=>{})})})}

// Plantas 696670003, 696668468, 696668466 y 696668467. © colaboradores de OpenStreetMap.
const predios=[[-1668.5,-1180.9,-1654.1,-1205.6,-1666.5,-1212.8,-1680.9,-1188.1],
 [-1512.6,-1140.2,-1519,-1143.1,-1517.9,-1145.4,-1525.5,-1148.8,-1528.1,-1143.2,-1531.6,-1144.8,-1536.7,-1133.6,-1519.2,-1125.7],
 [-1538.9,-1089.4,-1531.5,-1105.6,-1538.5,-1108.8,-1541.9,-1101.3,-1560.4,-1109.6,-1564.4,-1100.9],
 [-1570.3,-1154,-1538.4,-1139.6,-1531.8,-1154.1,-1563.6,-1168.5]]
const mayores=[18.79,10.177,9.398,6.051],antes=[0,0,0,0]
const mat=new T.Matrix4(),vec=new T.Vector3()
assert.equal(rioCubiertas58.length,4)
assert.equal(rioCubiertas58[0].pisosJuego,5)
assert.equal(rioCubiertas58[0].alturaJuego,15.6)
for(const detalle of [false,true]){
 const escena=new T.Group()
 const calles=[...rioCubiertas58,...rioCasas57,...rioAzoteas58,...rioArte57]
 for(const [i,q] of calles.entries()){
  let instancias=0,alto=-Infinity
  for(const celda of [-7,-6]){
   const d=tallerUrbano(celda,-5,detalle)
   q.dibujar(d)
   const g=d.terminar()
   escena.add(g)
   g.traverse(m=>{
    if(!m.isMesh)return
    m.userData.destino=q.id
    if(i>=4||!m.isInstancedMesh)return
    instancias+=m.count
    assert.ok(m.instanceMatrix.array.every(Number.isFinite))
    assert.ok(m.instanceColor.array.every(Number.isFinite))
    for(let k=0;k<m.count;k++){
     const p=m.geometry.attributes.position
     m.getMatrixAt(k,mat)
     for(let j=0;j<p.count;j++){
      vec.fromBufferAttribute(p,j).applyMatrix4(mat)
      alto=Math.max(alto,vec.y)
      for(const [r,lote] of predios.entries())if(r!==i)assert.ok(!ocupa(lote,vec.x,vec.z,.015))
     }
    }
   })
  }
  if(i>=4)continue
  assert.equal(q.ocultar.length,1)
  assert.ok(ocupa(predios[i],...q.ocultar[0],0))
  assert.ok(instancias>antes[i]&&instancias<540)
  antes[i]=instancias
  assert.ok(Math.abs(alto-cota(...q.ocultar[0])-mayores[i])<.017)
  console.log(q.id,instancias,'instancias')
 }
 escena.updateMatrixWorld()
 for(const [i,q] of rioCubiertas58.entries()){
  for(const p of predios)assert.ok(!ocupa(p,q.x,q.z,.7))
  const verificar=(x,y,z,a,t,min,max)=>{
   const dir=new T.Vector3(Math.sin(a),-Math.tan(t),-Math.cos(a)).normalize()
   const impacto=new T.Raycaster(new T.Vector3(x,y,z),dir,.025,96).intersectObject(escena,true)[0]
   assert.equal(impacto?.object.userData.destino,q.id)
   assert.ok(impacto.distance>min&&impacto.distance<max)
   return impacto.point.y-cota(...q.ocultar[0])
  }
  for(const t of [0,-.082,-.21,q.elevacion])verificar(q.x,1.65+cota(q.x,q.z),q.z,q.a,t,7,13)
  if(i===3)continue
  const [vista]=q.perspectivas,[x,h,z]=vista.ojo
  assert.equal(vista.vista,i?'cubierta':'costado')
  const y=verificar(x,h+cota(...vista.origen),z,vista.rumbo,vista.inclinacion,i?48:59,i?52:62)
  assert.ok(y>8.9&&y<11)
 }
}
