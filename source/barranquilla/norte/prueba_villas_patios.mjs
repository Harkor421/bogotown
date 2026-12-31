import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../../../dist/three.module.min.js'
import {villasPatios} from '../../../dist/barranquilla/villasPatios.js'
import {cota,instalarTerreno} from '../../../dist/barranquilla/terreno.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
const datos=new URL('../../../dist/barranquilla/datos/',import.meta.url)
const leer=n=>JSON.parse(gunzipSync(readFileSync(new URL(n+'.bin',datos))))
instalarTerreno(leer('terreno'))
const g=new Proxy({createLinearGradient:()=>({addColorStop(){}})},{get:(o,k)=>o[k]??(()=>{})})
globalThis.document={createElement:()=>({getContext:()=>g})}

// Las dos terrazas respetan las calles interiores, incluso donde el
// juego restringe la circulación a residentes.
const calles=[]
for(let i=0;i<leer('base').n;i++){
 for(const [,w,,,p] of leer('vias'+i)){
  for(let j=0;j<p.length-2;j+=2){
   const x=p[j]/10,z=p[j+1]/10,u=p[j+2]/10,v=p[j+3]/10
   if(Math.min(x,u)>-4030||Math.max(x,u)<-4220||Math.min(z,v)>-1580||Math.max(z,v)<-1690)continue
   if(x!==u||z!==v)calles.push([x,z,u-x,v-z,w/20])
  }
 }
}
assert.ok(calles.length>1)
function margen(piso){
 const borde=piso.geometry.attributes.position
 let m=Infinity
 const a=new T.Vector3(),b=new T.Vector3(),q=new T.Vector3()
 for(const [i,j] of [[0,1],[1,3],[3,2],[2,0]]){
  a.fromBufferAttribute(borde,i).applyMatrix4(piso.matrixWorld)
  b.fromBufferAttribute(borde,j).applyMatrix4(piso.matrixWorld)
  for(let k=0;k<=92;k++){
   q.lerpVectors(a,b,k/92)
   for(const [x,z,u,v,r] of calles){
    const f=Math.min(1,Math.max(0,((q.x-x)*u+(q.z-z)*v)/(u*u+v*v)))
    m=Math.min(m,Math.hypot(q.x-x-f*u,q.z-z-f*v)-r)
   }
  }
 }
 assert.ok(m>1)
 return m
}
const todo=[],pisos=[],placas=[],tejados=[]
for(const [i,q] of villasPatios.entries()){
 assert.equal(q.ocultar.length,i?27:44)
 for(const detalle of [false,true]){
  let n=0
  const cuerpos=[],rotulos=[]
  for(const a of [-17,-16])for(const b of [-7,-6]){
   const d=tallerUrbano(a,b,detalle)
   q.dibujar(d)
   for(const m of d.terminar().children){
    m.updateMatrixWorld()
    assert.ok(m.geometry.attributes.position.array.every(Number.isFinite))
    if(m.isInstancedMesh){
     assert.ok(m.instanceMatrix.array.every(Number.isFinite))
     n+=m.count
     cuerpos.push(m)
    }
    if(m.name==='Paños de fachada'){
     const p=m.geometry.attributes.position
     for(let j=0;j<p.count;j+=4){
      const a=new T.Vector3().fromBufferAttribute(p,j),b=new T.Vector3().fromBufferAttribute(p,j+2)
      rotulos.push(a.lerp(b,.5))
     }
    }
    if(m.name==='Piso de galería'){
     assert.ok(detalle&&m.userData.rotulos&&m.material.map.isCanvasTexture&&m.receiveShadow)
     pisos.push(m)
    }
    if(m.name==='Villa Santos · paneles solares'){
     assert.ok(detalle&&m.userData.rotulos&&m.material.map.isDataTexture&&m.material.map.generateMipmaps)
     placas.push(m)
    }
    if(!detalle)continue
    if(m.name==='Cubiertas de dos aguas')tejados.push(m)
    todo.push(m)
   }
  }
  if(detalle){
   const ojo=new T.Vector3(q.x,cota(q.x,q.z)+1.65,q.z)
   assert.ok(rotulos.some(p=>{
    const v=p.clone().sub(ojo)
    const r=new T.Raycaster(ojo,v.clone().normalize(),.04,v.length()-.008)
    return r.intersectObjects(cuerpos,false).length===0
   }))
  }
  assert.ok(n>0&&n<(detalle?2250:710))
  console.log(q.id,detalle?'cerca':'intermedio',n)
 }
}
assert.equal(pisos.length,2)
assert.equal(placas.length,3)
const abajo=new T.Vector3(0,-1,0),vertice=new T.Vector3()
let vertices=0
for(const m of placas){
 const p=m.geometry.attributes.position
 for(let i=0;i<p.count;i++){
  vertice.fromBufferAttribute(p,i).applyMatrix4(m.matrixWorld)
  const r=new T.Raycaster(vertice,abajo,.003,.185).intersectObjects(tejados,false)[0]
  assert.ok(r&&Math.abs(r.distance-.076)<.002,'Un panel se separó del faldón')
  vertices++
 }
}
assert.equal(vertices,424)
const [santoral,castelo]=villasPatios
const camara=(q,nombre)=>q.perspectivas.find(t=>t.vista===nombre)
function revisar(vista,destino,objetivos=[]){
 const {ojo:[x,y,z],origen,rumbo,inclinacion,campo,encuadre}=vista
 const ojo=new T.Vector3(x,cota(...origen)+y,z)
 const dir=new T.Vector3(Math.sin(rumbo),-Math.tan(inclinacion),-Math.cos(rumbo)).normalize()
 const rayo=d=>new T.Raycaster(ojo,d,.05,120).intersectObjects(todo,false)[0]
 assert.equal(rayo(dir)?.object.name,destino)
 for(const t of objetivos){
  assert.equal(rayo(t.clone().sub(ojo).normalize())?.object.name,destino)
  for(const a of [390/844,16/9]){
   const F=Math.max(campo+12*Math.max(0,1-a),Math.min(105,360/Math.PI*Math.atan(encuadre/a)))
   const cam=new T.PerspectiveCamera(F,a,.04,120)
   cam.position.copy(ojo);cam.lookAt(ojo.clone().add(dir));cam.updateMatrixWorld()
   const p=t.clone().project(cam)
   assert.ok(Math.max(Math.abs(p.x),Math.abs(p.y))<.95&&p.z<1)
  }
 }
}
const uno=new T.Vector3(-4170.65,pisos[0].position.y,-1617.65)
const dos=new T.Vector3(-4165.211,pisos[0].position.y,-1611.201)
const tres=new T.Vector3(-4070.7,pisos[1].position.y,-1647.35)
revisar(camara(santoral,'piscina'),'Piso de galería',[uno,dos])
revisar(camara(castelo,'patio'),'Piso de galería',[tres])
revisar(camara(castelo,'tejados'),'Villa Santos · paneles solares')
revisar(camara(castelo,'anexo'),'Tejados')
// Aproximación de la cámara del avance de mayo a 1000 × 667.
function centro(p,u,v){
 const a=2.77075,t=.679195,X=p.x+4158.617,Z=p.z+1852.201,h=148.082-p.y
 const dx=X*Math.cos(a)+Z*Math.sin(a),l=X*Math.sin(a)-Z*Math.cos(a)
 const k=739.266/(h*Math.sin(t)+l*Math.cos(t))
 const U=500+k*dx,V=333+k*(h*Math.cos(t)-l*Math.sin(t))
 assert.ok(Math.hypot(U-u,V-v)<12)
}
centro(uno,816,145)
centro(dos,798,133)
centro(tres,474,128)
console.log('Vértices de paneles',vertices,'Márgenes de los andenes',pisos.map(margen))

// Las referencias de obra muestran estas dos hileras detrás de la vía.
// Las marcas en píxeles describen el conjunto en cada foto de 1000 × 667.
const sur=camara(santoral,'galeria-51b')
const metrica=(x,z,a,u,y,v)=>new T.Vector3(
 x+Math.cos(a)*u+Math.sin(a)*v,cota(x,z)+y,z-Math.sin(a)*u+Math.cos(a)*v)
const frente=(u,y,v)=>metrica(-4173.95,-1659.55,3.05569,u,y,v)
const fondo=(u,y,v)=>metrica(-4170.367,-1644.033,-.0859,u,y,v)
const ventanal=(u,y,v)=>metrica(-4178.5,-1659.9,3.05569,u,y,v)
revisar(sur,'Cerramientos y mobiliario',[-2.31,1.633].map(u=>ventanal(u,4.513,4.752)))
const placa=(u,v)=>frente(u,7.453-2*1.235*Math.abs(v)/10.274+.076,v)
revisar(camara(santoral,'solares'),'Villa Santos · paneles solares',
 [placa(-13.592,1.911),placa(-4.639,-2.314)])
for(const [pos,casas] of [[frente,[-13.698,-4.572,4.563,13.707]],[fondo,[-9.971,-.03,10.001]]]){
 let primero
 for(const u of casas){
  const r=new T.Raycaster(pos(u,15,0),abajo,.01,9).intersectObjects(tejados,false)[0]
  assert.ok(r)
  if(!primero)primero=r
  assert.ok(primero.object===r.object&&primero.instanceId===r.instanceId)
  assert.ok(Math.abs(r.distance-(pos===frente?7.547:7.593))<.002)
 }
}
const marcas=[
 [frente(-18.36,6.218,5.137),744,188,727,210],
 [frente(18.36,6.218,5.137),897,218,863,233],
 [fondo(-14.94,6.218,6.68),871,171,835,196],
 [fondo(14.94,6.218,6.68),755,150,743,180],
 [placa(-13.592,1.911),null,null,745,199],
 [placa(-4.639,-2.314),798,182,770,204],
 [ventanal(-1.964,4.513,4.752),831,209,800,225],
 [metrica(-4187.6,-1660.8,3.05569,2.11,4.513,4.752),879,222,846,236],
 [metrica(-4187.6,-1660.8,3.05569,.043,2.779,5.915),873,230,838,243],
 [uno,816,145,784,174],[dos,798,133,769,165]
]
function comprobarMes(indice,x,y,z,a,t,f){
 const c=new T.PerspectiveCamera(360/Math.PI*Math.atan(333.5/f),1000/667,.05,520)
 c.position.set(x,y,z)
 c.rotation.set(-t,-a,0,'YXZ')
 c.updateMatrixWorld()
 let suma=0,n=0
 for(const marca of marcas){
  const [p]=marca,i=indice*2+1
  if(marca[i]===null)continue
  const v=p.clone().project(c)
  const error=Math.hypot((1+v.x)*500-marca[i],(1-v.y)*333.5-marca[i+1])
  assert.ok(error<12)
  suma+=error*error
  n++
 }
 const rms=Math.sqrt(suma/n)
 assert.ok(rms<7)
 console.log('Santoral',indice?'agosto':'mayo',n,'controles',rms.toFixed(2),'px RMS')
}
comprobarMes(0,-4158.617,148.082,-1852.201,2.77075,.679195,739.266)
comprobarMes(1,-4161.915,143.8095,-1867.5324,2.760796,.615921,681.605)

const plancha={...T.ShaderLib.lambert}
tejados[0].material.onBeforeCompile(plancha)
assert.ok(plancha.vertexShader.includes('tejaN.y=step('))
const iColor=plancha.fragmentShader.indexOf('float relieveT=')
const iNormal=plancha.fragmentShader.indexOf('normal=normalize(normal+relieveT')
assert.ok(iColor>0&&iNormal>iColor&&iNormal<plancha.fragmentShader.indexOf('#include <lights_lambert_fragment>'))
