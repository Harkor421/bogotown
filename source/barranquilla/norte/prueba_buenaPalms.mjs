import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../../../dist/three.module.min.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {contorno,leerHuellas,ocupa} from '../../../dist/barranquilla/huellas.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'

import {buenaPalms} from '../../../dist/barranquilla/buenaPalms.js'
import {portales} from '../../../dist/barranquilla/porterias.js'

function leer(nombre){
 const url=new URL('../../../dist/barranquilla/datos/'+nombre+'.bin',import.meta.url)
 const bytes=gunzipSync(readFileSync(url))
 return new Uint8Array(bytes).buffer
}
const abrir=n=>JSON.parse(new TextDecoder().decode(leer(n)))
instalarTerreno(abrir('terreno'))
function lienzo(){
 const c={width:256,height:256},grad={addColorStop(){}}
 const g=new Proxy({canvas:c,createLinearGradient:()=>grad,createRadialGradient:()=>grad,
  createPattern:()=>grad,measureText:t=>({width:String(t).length*10}),
  createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)})},{get:(a,b)=>a[b]??(()=>{})})
 c.getContext=()=>g
 return c
}
globalThis.document={createElement:lienzo}


const plantas=new Map()
for(const sector of [5]){
 const manzanas=new Map(),d=new DataView(leer('casas'+sector))
 for(let k=0;k<d.byteLength;){
  const i=d.getInt8(k++),j=d.getInt8(k++),n=d.getUint16(k,true)
  manzanas.set(i*1000+j,{i,j,n})
  k+=2+11*n
 }
 leerHuellas(leer('huellas'+sector),manzanas)
 for(const k of [-12009,-12008,-12010,-11009,-11008,-11010]){
  const m=manzanas.get(k)
  if(!m)continue
  for(const j of m.inicios){
   const p=contorno(m,j)
   if(p)plantas.set(m.contornos.getUint32(j,true),p)
  }
 }
}
const ids=[[1340653973],[1340653971,1340653972],[679315651],[938230016],[938230017]]
const previos=buenaPalms.map(()=>0)
const rect=[-2933.6,-2337.4,-2847.2,-2283.2,-2903,-2205.6,-2934.6,-2228.4,-2967.1,-2246.3,-2993.7,-2261.7,-2994.7,-2270.8]
const vec=new T.Vector3(),mat=new T.Matrix4()
const vecino=[...plantas].filter(([id,p])=>!ids.flat().includes(id)&&ocupa(p,-2927,-2269,168))
const port=portales[1155645879]
assert.ok(port&&Math.abs(port.x+2951.2)<.08&&Math.abs(port.z+2318.22)<.08)
assert.equal(buenaPalms[0].residenciaPropia,1155645879)
for(const detalle of [false,true]){
 const barrio=new T.Group(),sitios=[]
 for(const [i,q] of buenaPalms.entries()){
  const modelo=new T.Group(),verificadas=new Set()
  sitios.push(modelo)
  barrio.add(modelo)
  assert.equal(q.ocultar.length,ids[i].length)
  assert.equal(q.pisosJuego,i<2?9:0)
  for(const [j,[x,z]] of q.ocultar.entries()){
   const id=ids[i][j]
   assert.ok(plantas.has(id),id)
   assert.ok(ocupa(plantas.get(id),x,z,0),id)
   assert.ok(ocupa(rect,x,z,0),id)
   assert.ok(!vecino.some(([,p])=>ocupa(p,x,z,0)))
  }
  let n=0
  for(const u of [-12,-11])for(const v of [-10,-9,-8]){
   const d=tallerUrbano(u,v,detalle)
   q.dibujar(d)
   const g=d.terminar()
   modelo.add(g)
   for(const obj of g.children){
    if(!obj.isInstancedMesh)continue
    const geo=obj.geometry.attributes.position
    n+=obj.count
    assert.ok(obj.instanceMatrix.array.every(Number.isFinite))
    if(obj.instanceColor)assert.ok(obj.instanceColor.array.every(Number.isFinite))
    for(let j=0;j<obj.count;j++){
     obj.getMatrixAt(j,mat)
     const x=mat.elements[12],y=mat.elements[13],z=mat.elements[14]
     const alto=mat.elements[5]
     if(i<2&&alto>10&&Math.abs(y+alto/2-cota(...[[-2904.7,-2299.9],[-2953.4,-2276.45]][i])-28.04)<.06){
      const c=new T.Color()
      obj.getColorAt(j,c)
      if(c.getHex()===0xd3bc96)for(const [k,[a,b]] of q.ocultar.entries()){
       if(Math.hypot(x-a,z-b)<10.1)verificadas.add(k)
      }
     }
     for(let k=0;k<geo.count;k++){
      vec.fromBufferAttribute(geo,k).applyMatrix4(mat)
      for(const [id,p] of vecino)assert.ok(!ocupa(p,vec.x,vec.z,0),q.id+' invade '+id)
      for(const [j,idLista] of ids.entries())if(i!==j)for(const id of idLista)
       assert.ok(!ocupa(plantas.get(id),vec.x,vec.z,0),q.id+' invade '+id+' '+[vec.x,vec.z])
     }
    }
   }
  }
  if(i<2)assert.equal(verificadas.size,ids[i].length)
  assert.ok(n>previos[i]&&n<1100,q.id+' '+n)
  previos[i]=n
 }
 barrio.updateMatrixWorld(true)
 let visitas=0
 for(const [i,q] of buenaPalms.entries()){
  const pie={vista:'inicio',origen:[q.x,q.z],ojo:[q.x,1.65,q.z],rumbo:q.a,inclinacion:q.elevacion,campo:63}
  for(const v of [pie,...q.perspectivas]){
   const [x,h,z]=v.ojo,origen=new T.Vector3(x,h+cota(...v.origen),z)
   assert.ok(v.campo>=30&&v.campo<=95)
   assert.ok(Math.hypot(q.x-x,q.z-z)<q.radio)
   for(const [id,p] of plantas)assert.ok(!ocupa(p,x,z,.45),q.id+' '+v.vista+' '+id)
   const dir=new T.Vector3(Math.sin(v.rumbo),-Math.tan(v.inclinacion),-Math.cos(v.rumbo)).normalize()
   const der=dir.clone().cross(new T.Vector3(0,1,0)).normalize()
   const arriba=der.clone().cross(dir)
   const f=432/Math.tan(v.campo*Math.PI/360)
   const [px,py]=v.vista==='piscina'?[315,154]:v.vista==='juegos'?[666,334]:
    v.vista==='terraza'?[1085,478]:[768,432]
   const mira=dir.clone().addScaledVector(der,(px-768)/f).addScaledVector(arriba,(432-py)/f).normalize()
   const r=new T.Raycaster(origen,mira,.05,168)
   const primero=r.intersectObject(barrio,true)[0]
   assert.ok(primero&&primero.distance>.51,q.id+' '+v.vista)
   const propio=r.intersectObject(sitios[i],true)[0]
   assert.ok(propio&&Math.abs(propio.distance-primero.distance)<.05,q.id+' '+v.vista+' tapada')
   if(v.vista==='piscina'||v.vista==='terraza'){
    // Los fotogramas de la constructora miden 1536 por 864. Las dos
    // calibraciones proyectan el MISMO vaso, en sentidos opuestos.
    function proyectar(u,y,t){
     const a=-.219971735,x=-2927+u*Math.cos(a)+t*Math.sin(a),z=-2269-u*Math.sin(a)+t*Math.cos(a)
     const p=new T.Vector3(x,y+cota(-2927,-2269),z).sub(origen),k=f/p.dot(dir)
     assert.ok(k>0)
     return [768+k*p.dot(der),432-k*p.dot(arriba)]
    }
    const bordes=Array.from({length:180},(_,k)=>{
     const a=k*Math.PI/90
     return proyectar(18.15+5.97*Math.cos(a),.845,-7.44+5.97*Math.sin(a))
    })
    const muestra=v.vista==='piscina'?[98,1240,490,793]:[818,1298,440,495]
    for(const i of [0,1]){
     const m=bordes.map(p=>p[i])
     assert.ok(Math.abs(muestra[i*2]-Math.min(...m))<26)
     assert.ok(Math.abs(muestra[i*2+1]-Math.max(...m))<26)
    }
    if(v.vista==='piscina'){
     const pt=primero.point
     assert.ok(ocupa(plantas.get(1340653973),pt.x,pt.z,.64))
     // Ocho controles de borde y nivel de las bandas de ventanas.
     for(const [u,y,t,x,z] of [[23.2,5.2,-27.1,538,346],[23.2,19.6,-27.1,538,47],
      [40.07,5.2,-28.4,797,371],[40.07,22.48,-28.4,797,121],
      [18.6,5.2,-28.6,440,333],[18.6,16.72,-28.6,440,65],
      [8.9,5.2,-28.65,66,295],[8.9,13.84,-28.65,66,36]]){
      const [px,py]=proyectar(u,y+.78,t)
      assert.ok(Math.hypot(px-x,py-z)<22)
     }
    }
   }
   visitas++
  }
 }
 assert.equal(visitas,14)
 console.log(detalle,...previos,visitas)
}
