import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../../../dist/three.module.min.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {contorno,leerHuellas,ocupa} from '../../../dist/barranquilla/huellas.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'

import {riomarFotos} from '../../../dist/barranquilla/riomarFotos.js'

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
for(const sector of [7]){
 const manzanas=new Map(),d=new DataView(leer('casas'+sector))
 for(let k=0;k<d.byteLength;){
  const i=d.getInt8(k++),j=d.getInt8(k++),n=d.getUint16(k,true)
  manzanas.set(i*1000+j,{i,j,n})
  k+=2+11*n
 }
 leerHuellas(leer('huellas'+sector),manzanas)
 for(const k of [-6005,-5005,-6004,-5004]){
  const m=manzanas.get(k)
  if(!m)continue
  for(const j of m.inicios){
   const p=contorno(m,j)
   if(p)plantas.set(m.contornos.getUint32(j,true),p)
  }
 }
}
const plaza=riomarFotos.find(q=>q.id==='riomar-epoca')
const {origen}=plaza.perspectivas[0]
const [X,Z]=origen,A=.897,C=Math.cos(A),S=Math.sin(A)
const p=(x,y,z)=>new T.Vector3(X+C*x+S*z,cota(X,Z)+y,Z-S*x+C*z)
const planta=plantas.get(697242595)
assert.ok(ocupa(planta,...plaza.ocultar[0],0))
assert.ok(ocupa(planta,plaza.edificio.x,plaza.edificio.z,0))
assert.equal(plaza.pisosJuego,2)
assert.equal(plaza.alturaJuego,9.21)
for(const [x,z,dentro] of [[-7,-4,false],[-5,-14,true],[13,-3,true],[23,-7,true],[25,1,false]]){
  const q=p(x,0,z)
  assert.equal(plaza.solidos.some(g=>ocupa(g,q.x,q.z,0)),dentro)
}
const ajenos=[...plantas].filter(([id,g])=>id!==697242595&&ocupa(g,X,Z,64))
const vec=new T.Vector3(),mat=new T.Matrix4(),pie=new T.Vector3()
const vias=[[-1367.9,-1093,-1330.5,-1132.1,6.7],[-1330.5,-1132.1,-1315.8,-1153.2,6.7],
 [-1315.8,-1153.2,-1306.3,-1166.6,6.7],[-1306.3,-1166.6,-1514.1,-1260.3,3]]
 .map(([x,z,u,v,r])=>[new T.Line3(new T.Vector3(x,0,z),new T.Vector3(u,0,v)),r])
for(const detalle of [false,true]){
  const plaza59=new T.Group(),labels=new Map()
  let n=0,margen=1e6,alto=-Infinity,caras=0
  for(const i of [-6,-5])for(const j of [-5,-4]){
    const d=tallerUrbano(i,j,detalle),panel=d.panel
    d.panel=(x,y,z,a,w,h,id,fn,...args)=>{
      if(detalle)labels.set(id,p(x,y,z))
      panel(x,y,z,a,w,h,id,fn,...args)
    }
    plaza.dibujar(d)
    const grupo=d.terminar()
    grupo.updateMatrixWorld(true)
    plaza59.add(grupo)
    for(const m of grupo.children){
      const v=m.geometry.attributes.position
      if(m.name.startsWith('Plaza 59'))caras=m.geometry.index.count/3
      if(m.isInstancedMesh){
        n+=m.count
        assert.ok(m.instanceMatrix.array.every(Number.isFinite))
        assert.ok(m.instanceColor.array.every(Number.isFinite))
      }
      for(let k=0;k<(m.isInstancedMesh?m.count:1);k++){
        if(m.isInstancedMesh)m.getMatrixAt(k,mat)
        else mat.copy(m.matrixWorld)
        for(let j=0;j<v.count;j++){
          vec.fromBufferAttribute(v,j).applyMatrix4(mat)
          assert.ok(Number.isFinite(vec.x+vec.y+vec.z))
          alto=Math.max(alto,vec.y-cota(X,Z))
          for(const [id,g] of ajenos)assert.ok(!ocupa(g,vec.x,vec.z,.002),'Se invade '+id)
          vec.setY(0)
          for(const [l,r] of vias)margen=Math.min(margen,vec.distanceTo(l.closestPointToPoint(vec,true,pie))-r)
        }
      }
    }
  }
  plaza59.updateMatrixWorld(true)
  assert.ok(n<=(detalle?185:88))
  assert.ok(detalle?caras>4500&&caras<8300:caras===0)
  assert.ok(margen>1.1)
  assert.ok(Math.abs(alto-9.21)<.01)
  for(const t of [.05-plaza.elevacion,0,.103-plaza.elevacion]){
    const r=new T.Raycaster(new T.Vector3(plaza.x,cota(plaza.x,plaza.z)+1.6,plaza.z),
      new T.Vector3(Math.sin(plaza.a),t,-Math.cos(plaza.a)).normalize(),.05,88)
    const hit=r.intersectObject(plaza59,true)[0]
    assert.ok(hit&&hit.distance>3&&hit.distance<26)
  }
  const errores=[]
  for(const v of plaza.perspectivas){
    const [x,h,z]=v.ojo,o=new T.Vector3(x,h+cota(...v.origen),z)
    assert.ok(Math.hypot(x-plaza.x,z-plaza.z)<plaza.radio)
    assert.ok(v.campo>=30&&v.campo<=95)
    const dir=new T.Vector3(Math.sin(v.rumbo),-Math.tan(v.inclinacion),-Math.cos(v.rumbo)).normalize()
    const der=dir.clone().cross(new T.Vector3(0,1,0)).normalize(),arriba=der.clone().cross(dir)
    const r=new T.Raycaster(o,dir,.02,76),tiro=r.intersectObject(plaza59,true)[0]
    assert.ok(tiro&&tiro.distance>1.45,v.vista)
    const normal=1/Math.tan(v.campo*Math.PI/360)
    // Controles sobre las fotos de Colliers, en su formato original.
    const cerca=v.vista==='relojes',an=cerca?1536:1024,al=cerca?1152:768
    const controles=cerca?[
      [0,.41,0,1000,942],[0,3.94,0,997,692],[0,9.21,0,976,347],
      [0,.41,-12.8,341,938],[0,3.93,-12.8,340,739],[0,9.21,-12.8,349,461],
      [24.05,.41,0,1296,877],[24.05,3.93,0,1296,761],
      [-1.38,4.13,1.38,1100,665],[-1.38,8.03,1.38,1074,403]
    ]:v.vista==='galeria'?[
      [0,.41,0,609,519],[0,3.91,0,606,422],[0,9.21,0,603,265],[0,.43,-12.8,392,511],
      [0,3.91,-12.8,392,433],[0,9.21,-12.8,392,317],[24.05,.41,0,950,495],
      [24.05,3.91,0,948,424],[24.05,9.21,0,945,325],[-13.8,9.21,-12.8,44,262],
      [-13.8,3.91,-12.8,38,418]
    ]:[]
    for(const [u,y,z,i,j] of controles){
      const a=p(u,y,z).sub(o),k=normal*al/(2*a.dot(dir))
      const d=Math.hypot(an/2+k*a.dot(der)-i,al/2-k*a.dot(arriba)-j)
      assert.ok(d<(cerca?33:13),'Desviación en '+v.vista+' de '+d+' px')
      errores.push(d)
    }
    if(!detalle)continue
    const destinos={galeria:['PLAZA 59','SHOKZ','Tacx'],relojes:['PLAZA 59','SHOKZ','Tacx'],terraza:['É P O C A'],mercado:['Global','gourmet']}[v.vista]||[]
    for(const t of destinos){
      const q=labels.get('rio-'+t)
      assert.ok(q,t)
      const r=new T.Raycaster(o,q.clone().sub(o).normalize(),.02,76)
      const hit=r.intersectObject(plaza59,true).find(h=>!h.object.material.transparent)
      assert.ok(hit&&hit.object.name==='Paños de fachada'&&hit.point.distanceTo(q)<.015,t)
      const a=q.clone().sub(o)
      assert.ok(a.dot(dir)>0)
      assert.ok(normal*Math.abs(a.dot(der))<a.dot(dir))
      assert.ok(normal*Math.abs(a.dot(arriba))<a.dot(dir))
    }
  }
  assert.equal(errores.length,21)
  console.log(detalle,n,margen,alto,caras,Math.max(...errores.slice(0,11)),Math.max(...errores.slice(11)))
}
