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

// Las tres terrazas respetan las calles interiores, incluso donde el
// juego restringe la circulación a residentes.
const calles=[]
for(let i=0;i<leer('base').n;i++){
 for(const [,w,,,p] of leer('vias'+i)){
  for(let j=0;j<p.length-2;j+=2){
   const x=p[j]/10,z=p[j+1]/10,u=p[j+2]/10,v=p[j+3]/10
   if(Math.min(x,u)>-4030||Math.max(x,u)<-4220||Math.min(z,v)>-1500||Math.max(z,v)<-1690)continue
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
assert.equal(pisos.length,3)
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
assert.equal(vertices,472)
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
function nivel(x,z){
 const piso=pisos.find(m=>Math.hypot(m.position.x-x,m.position.z-z)<3)
 assert.ok(piso,'Vaso no localizado')
 return piso.position.y
}
const uno=new T.Vector3(-4170.65,nivel(-4170.65,-1617.65),-1617.65)
const dos=new T.Vector3(-4165.211,uno.y,-1611.201)
const tres=new T.Vector3(-4070.7,nivel(-4070.7,-1647.35),-1647.35)
revisar(camara(santoral,'piscina'),'Piso de galería',[uno,dos])
revisar(camara(castelo,'patio'),'Piso de galería',[tres])
revisar(camara(castelo,'paso-50'),'Piso de galería')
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
// Centros de las matrices fotovoltaicas. El punto de la segunda queda
// en el otro faldón y conserva la posición sobre la vivienda de esquina.
const norte50=(u,v)=>metrica(-4207.61,-1589.814,-.439,u,10.604-2*1.312*Math.abs(v)/12.806,v)
const placa50=norte50(6.49,-3.584)
revisar(camara(santoral,'cubierta-50'),'Villa Santos · paneles solares',
 [placa50,norte50(3.213,-1.751),norte50(9.768,-5.409)])
const placaEsquina=metrica(-4147.25,-1647.325,1.538,10.98,7.543-2*1.274*2.56/12.517,2.56)
const sobreAgua=(u,v)=>metrica(-4154.2,-1624.6,1.11674,-2.657+u,6.934,v-.896)
const caballete=sobreAgua(0,0)
const juntoArboles=metrica(-4181.6,-1598.4,-1.9635,0,10.252,0)
revisar(camara(santoral,'orilla'),'Tejados',[caballete,sobreAgua(0,-2.346),sobreAgua(0,2.346)])
const extremos=[
 [metrica(-4198.8,-1659.8,-1.6567,0,7.307,.034),926,208,886,222],
 [metrica(-4201.4,-1648.6,-.09817,0,7.273,0),937,190,896,210],
 [metrica(-4191.1,-1646.9,-.09817,0,10.636,0),897,171,858,191]
]
revisar(camara(santoral,'esquina-51b'),'Pisos de vivienda')
const marcas=[
 ...extremos,
 [caballete,765,129,744,161],
 [juntoArboles,857,102,824,140],
 [placa50,922,108,872,145],
 [placaEsquina,707,173,698,195],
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
assert.ok(plancha.vertexShader.includes('vec3 normalT=normal/max(escalasT'))
assert.ok(plancha.fragmentShader.includes('float tapaT='))
assert.ok(plancha.fragmentShader.includes('-tejaRampa.x/.364'))
// En ambas geometrías la distancia de alero a caballete calculada con
// la normal inversa coincide con la longitud de la pendiente construida.
for(const tipo of ['Tejados','Cubiertas de dos aguas']){
 const lotes=todo.filter(m=>m.name===tipo)
 let caras=0
 const M=new T.Matrix4(),escala=new T.Vector3(),v=new T.Vector3()
 for(const m of lotes){
  const {normal,position}=m.geometry.attributes
  for(let i=0;i<m.count;i++){
   m.getMatrixAt(i,M)
   escala.setFromMatrixScale(M)
   for(let j=0;j<normal.count;j+=3){
    if(normal.getY(j)<.025)continue
    v.fromBufferAttribute(normal,j).divide(escala).normalize()
    const seno=Math.hypot(v.x,v.z)
    const avance=Math.abs(v.x)>.5*seno?.33*escala.x:.5*escala.z
    const longitud=Math.hypot(avance,escala.y)
    assert.ok(Math.abs(longitud-escala.y/Math.max(.004,seno))<.002)
    for(let k=0;k<3;k++)assert.ok([0,1].includes(position.getY(j+k)))
    caras++
   }
  }
 }
 assert.ok(caras>0)
 console.log(tipo,caras,'triángulos con teja en pendiente')
}
const iColor=plancha.fragmentShader.indexOf('float relieveT=')
const iNormal=plancha.fragmentShader.indexOf('normal=normalize(normal+relieveT')
assert.ok(iColor>0&&iNormal>iColor&&iNormal<plancha.fragmentShader.indexOf('#include <lights_lambert_fragment>'))

// En la foto histórica de GHL se comprueban los grupos de cubiertas,
// incluidos los dos extremos de cada alero y del caballete del fondo.
revisar(camara(santoral,'hilera-jardin'),'Cerramientos y mobiliario')
revisar(camara(santoral,'patios-altos'),'Cubiertas de dos aguas')
{
 const filas=[
  [-4171.7,-1584.25,1.15895,6.197,1.591,[676321485,676321483,676321482,676321480]],
  [-4198.775,-1617.05,1.1626,9.217,1.45,[676321498,676321496,676321501,676321503]],
  [-4212.075,-1622.575,-2.0104,9.218,1.327,[676321505,676321507,676321509,624138763]],
  [-4207.61,-1589.814,-0.439,9.216,1.312,[676321490,676321488,676321492,676321494]],
  [-4147.25,-1647.325,1.538,6.193,1.274,[675053155,676312378,676312377,676312376]]
 ]
 const centros={675053155:[-4147.7,-1636.6],676312376:[-4146.8,-1658],676312377:[-4147.1,-1650.9],676312378:[-4147.4,-1643.8],676321488:[-4209.9,-1590.8],676321490:[-4219.4,-1595.4],676321492:[-4201.7,-1587.1],676321494:[-4194,-1583.4],"624138763":[-4206.4,-1634.7],"676321480":[-4167.3,-1594.2],"676321482":[-4170.3,-1587.6],"676321483":[-4173.2,-1580.9],"676321485":[-4176,-1574.3],"676321496":[-4200.4,-1612.9],"676321498":[-4204.3,-1604.9],"676321501":[-4196.7,-1621],"676321503":[-4193.7,-1629.4],"676321505":[-4217.8,-1610.5],"676321507":[-4213.9,-1618.5],"676321509":[-4210.2,-1626.6]}
 const alturas=santoral.medidasPorHuella
 for(const [x,z,a,y,h,ids] of filas){
  let primero
  for(const id of ids){
   const [u,v]=centros[id]
   const Y=cota(x,z)+y+h
   const r=new T.Raycaster(new T.Vector3(u,Y+4,v),abajo,.07,10).intersectObjects(tejados,false)[0]
   assert.ok(r)
   if(!primero)primero=r
   assert.ok(primero.object===r.object&&primero.instanceId===r.instanceId)
   assert.ok(Math.abs(r.distance-4)<.09)
   assert.ok(Math.abs(alturas[id][0]+cota(u,v)-Y)<.001)
  }
 }
 const muestras=[[caballete,319,337],[juntoArboles,181,349]]
 for(const [i,u,dy,v,U,V] of [[0,-14.49,0,6.006,90,396],[0,14.49,0,6.006,218,371],[1,-17.96,0,6.76,149,350],[1,17.96,0,6.76,254,326],[2,17.99,1.327,0,137,332],[2,-17.99,1.327,0,247,315]]){
  const [x,z,a,h]=filas[i]
  muestras.push([metrica(x,z,a,u,h+dy,v),U,V])
 }
 // Doce centros de cubierta ya documentados y el centro de piscina.
 for(const [x,z,y,U,V] of [[-4148.1,-1557.4,7.748,96,424],[-4143.6,-1567,7.748,165,407],[-4139.1,-1576.9,7.748,218,395],[-4134.7,-1586.1,7.748,276,383],[-4130.3,-1595.8,7.748,329,369],[-4125.9,-1605.3,7.748,376,358],[-4131.4,-1549.8,7.998,100,452],[-4126.8,-1560.2,7.998,179,429],[-4122.2,-1570.7,7.998,247,412],[-4118.1,-1580.1,7.998,307,395],[-4113.8,-1589.4,7.998,366,381],[-4109.4,-1598.7,7.998,418,365]]){
  muestras.push([new T.Vector3(x,cota(x,z)+y,z),U,V])
 }
 muestras.push([uno,261,357])
 const c=new T.PerspectiveCamera(360/Math.PI*Math.atan(250/585.753),2,.03,440)
 c.position.set(-4035.0653,87.42588,-1500.75692)
 c.rotation.set(-.06798369,.4743989,-.08173394,'YXZ')
 c.updateMatrixWorld()
 let suma=0
 for(const [pos,U,V] of muestras){
  const p=pos.clone().project(c)
  const dif=Math.hypot(500*(1+p.x)-U,250*(1-p.y)-V)
  assert.ok(dif<20)
  suma+=dif*dif
 }
 const rms=Math.sqrt(suma/muestras.length)
 assert.ok(rms<9)
 console.log('GHL',muestras.length,'marcas en 1000 × 500',rms.toFixed(2),'px RMS')
}
