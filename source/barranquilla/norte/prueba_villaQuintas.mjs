// Quintas de Bellavista. Acceso, áreas comunes y pares de viviendas.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../../../dist/three.module.min.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
import {villaAlpha} from '../../../dist/barranquilla/villaAlpha.js'
import {villaDos,patioQuintas} from '../../../dist/barranquilla/villaDos.js'

function leer(nombre){
 const url=new URL('../../../dist/barranquilla/datos/'+nombre+'.bin',import.meta.url)
 const bytes=gunzipSync(readFileSync(url))
 return new Uint8Array(bytes).buffer
}
const abrir=n=>JSON.parse(new TextDecoder().decode(leer(n)))
instalarTerreno(abrir('terreno'))
// Inicio de la prueba
globalThis.document={createElement:()=>({getContext:()=>new Proxy({},{get:(o,k)=>o[k]??(()=>({addColorStop(){},data:[]}))})})}
const q=villaDos[0]
const {id,x,z,a,radio}=q
assert.equal(id,'villa-quintas-bellavista')
assert.equal(q.ocultar.length,93)
assert.equal(new Set(q.ocultar.map(p=>p.join())).size,93)
assert.equal(q.perspectivas.map(v=>v.vista).join(','),'portico,meson,galeria,agua,parque,cancha,pares,adoquin,sala-quintas,balcon-quintas,cocina-quintas,hileras,hastiales,medianeras,ventanales,cochera,balcones-107,pergola')

// Controles medidos en las dos tomas del balcón. Coordenadas en píxeles
// desde la esquina superior izquierda. Los parámetros de la foto incluyen
// alabeo. El visor lo suprime y baja la mirada en la vista «hileras».
const listar=globalThis.process?.argv?.includes('--cobertura')
const fuentes=["https://cdn2.infocasas.com.uy/repo/img/673e77a1c90f2_infocdn__eis11fliv3sdegtfrzbyyhdqre4kmyzbimkiwdzujpg.jpg","https://images.wasi.co/inmuebles/b355202020240820091747.jpeg"]
const fotos=[
 [1000,750,-4110.79253,99.60118,-1181.99538,-.096996,.048006,86.75167,.03239],
 [555,416,-4110.00907,99.28413,-1181.22593,-.378555,-.160346,87.22789,.037602]
]
const referencias=[
 [13,751946937,438,518,305,239],
 [14,751946938,498,526,337,246],
 [15,751946939,474,524,324,244],
 [16,751946940,411,517,292,238],
 [23,751946947,464,542,318,252],
 [24,751946948,518,543,348,256],
 [31,751946955,483,549,328,257],
 [86,753677981,347,550,261,250]
]

// Lecturas RGB puntuales del centro de cada muestra. No se distribuyen
// fotografías. La prueba de color no basta sin el contraste de geometría.
const muestrasRGB=[
 [167,117,104,209,162,140],
 [169,105,83,207,157,142],
 [117,71,44,167,113,88],
 [162,88,67,202,152,141],
 [131,65,53,180,124,115],
 [184,112,88,139,92,70],
 [144,87,68,211,145,119],
 [151,103,85,190,157,151]
]
// Foto A. B queda tapada por el balcón a esta altura. Los puntos de
// fachada no entran en la serie anterior de cubiertas con dos encuadres.
const ventanales=[
 [53,751913416,493,689,502,712,0x303839],
 [54,751913417,465,677,460,718,0xb67551],
 [55,751913418,431,682,430,710,0x303839],
 [56,751913419,400,679,391,709,0x303839]
]
// Sales 18354. El control usa las fotos originales de 563 por 1000 px.
// El jugador ve un recorte más cerrado y sin giro de cámara.
const sales=[
 {foto:9,camara:[-4106.19606,53.79795,-1245.57321,.628482,.199961,106.14558,0],
  fuente:'https://www.sales.com.co/images/inmuebles/6440-WhatsApp%20Image%202026-09-16%20at%2012.01.54%20PM1400x1050.jpeg',
  puntos:[
   [707252865,'jamba',116,621,[115,115,111]],
   [null,'pérgola',459,606,[57,38,18]],
   [751942766,'galería',183,466,[80,75,67]],
   [751942766,'muro',190,493,[76,71,63]]
  ]},
 {foto:12,camara:[-4148.56864,58.19842,-1295.17159,.637983,-.089514,109.4982,.001007],
  fuente:'https://www.sales.com.co/images/inmuebles/1617-WhatsApp%20Image%202026-09-16%20at%2012.01.58%20PM%20%283%291400x1050.jpeg',
  puntos:[
   [751946937,'teja',251,445,[196,127,108]],
   [751946937,'teja',251,455,[174,101,82]],
   [751946937,'ladrillo',292,534,[165,126,99]],
   [751946937,'ladrillo',251,524,[128,95,72]],
   [751946940,'faldón',80,551,[136,70,57]],
   [751946940,'faldón',100,549,[177,108,89]],
   [751942766,'muro',365,387,[150,145,127]],
   [751942766,'galería',378,373,[140,138,127]]
  ]}
]
function comprobarSales(g,detalle){
 const torre=villaAlpha[0],a=new T.Group()
 for(const i of [-17,-16])for(const j of [-6,-5]){
  const d=tallerUrbano(i,j,detalle)
  torre.dibujar(d)
  a.add(d.terminar())
 }
 a.updateMatrixWorld(true)
 const [X,Z]=torre.ocultar[0],ang=1.13223306
 const v=torre.perspectivas.find(p=>p.vista==='quintas')
 const [x,y,z]=v.ojo,o=new T.Vector3(x,y+cota(...v.origen),z)
 const dir=new T.Vector3(Math.sin(v.rumbo),-Math.tan(v.inclinacion),-Math.cos(v.rumbo)).normalize()
 const centro=new T.Raycaster(o,dir,.1,160).intersectObjects([g,a],true)[0]
 assert.ok(centro?.distance>80&&centro.distance<106,'Alpha desde Quintas')
 let n=0
 for(const {foto,camara:[x,y,z,r,b,f,roll],puntos} of sales){
  const cam=new T.PerspectiveCamera(f,.563,.01,240)
  cam.position.set(x,y,z)
  cam.rotation.set(b,-r,roll,'YXZ')
  cam.updateMatrixWorld()
  for(const [osm,parte,u,v,[rojo,verde,azul]] of puntos){
   const rayo=new T.Raycaster()
   rayo.setFromCamera(new T.Vector2(2*u/563-1,1-v/500),cam)
   const hit=rayo.intersectObjects([g,a],true).find(h=>h.object.name!=='Cristal claro')
   const clave=JSON.stringify([foto,osm,parte,u,v,hit?.object.name])
   assert.ok(hit,clave)
   const {x,y,z}=hit.point
   if(osm===751942766){
    const testero=(x-X)*Math.cos(ang)-(z-Z)*Math.sin(ang)
    assert.ok(testero< -12.48&&testero> -13.44&&y>cota(X,Z)+18,clave)
    assert.equal(hit.object.name,parte==='muro'?'Cerramientos y mobiliario':'Pisos de vivienda',clave)
   }else if(osm===707252865){
    assert.ok(Math.abs(x+4102.82)<.31&&Math.abs(z+1260.06)<.64,clave)
   }else if(!osm){
    assert.ok(Math.abs(x+4093.46)<.25&&Math.abs(z+1253)<2,clave)
   }else{
    const [cx,cz]=q.ocultar[osm===751946937?13:16]
    const U=(x-cx)*Math.cos(.12)-(z-cz)*Math.sin(.12)
    const V=(x-cx)*Math.sin(.12)+(z-cz)*Math.cos(.12)
    assert.ok(rojo>verde*1.22&&verde>azul&&rojo-azul>47,clave)
    if(parte==='faldón'){
     assert.ok(U>2.48&&U<5.21&&V>1.6&&V<4.45,clave)
     assert.ok(['Cubiertas de dos aguas','Tubos y barandas'].includes(hit.object.name),clave)
    }else{
     assert.ok(Math.abs(U)<2.56&&V>.49&&V<3.81,clave)
     if(parte==='teja')assert.equal(hit.object.name,'Cubiertas de dos aguas',clave)
     else assert.ok(y>cota(cx,cz)+3&&y<cota(cx,cz)+6.44,clave)
    }
   }
   n++
  }
 }
 assert.equal(n,12)
}

function verificarTejas(g){
 const posiciones=new T.Matrix4()
 const ojos=fotos.map(([w,h,x,y,z,a,b,c,r])=>{
  const cam=new T.PerspectiveCamera(c,w/h,.01,220)
  cam.position.set(x,y,z)
  cam.rotation.set(b,-a,r,'YXZ')
  cam.updateMatrixWorld()
  return cam
 })
 let muestras=0
 for(const [j,[i,osm,...puntos]] of referencias.entries()){
  const [x,z]=q.ocultar[i]
  assert.ok(q.medidasPorHuella[osm],String(osm))
  const centros=[]
  for(const [k,cam] of ojos.entries()){
   const [w,h]=fotos[k],u=puntos[2*k],v=puntos[2*k+1],s=k?1:2
   const [rojo,verde,azul]=muestrasRGB[j].slice(3*k)
   assert.ok(rojo>74&&rojo>verde*1.17&&verde>azul*1.022&&rojo-azul>29,String(osm))
   for(const [du,dv] of [[0,0],[s,0],[-s,0],[0,s],[0,-s]]){
    const r=new T.Raycaster()
    r.far=220
    r.setFromCamera(new T.Vector2(2*(u+du)/w-1,1-2*(v+dv)/h),cam)
    const hit=r.intersectObject(g,true)[0]
    const prueba=JSON.stringify([osm,k,u+du,v+dv,hit?.object.name])
    assert.ok(hit?.object.isInstancedMesh&&hit.object.name==='Cubiertas de dos aguas',prueba)
    hit.object.getMatrixAt(hit.instanceId,posiciones)
    const p=new T.Vector3().setFromMatrixPosition(posiciones)
    assert.ok(Math.hypot(p.x-x,p.z-z)<1.47&&p.y-cota(x,z)>6,prueba)
    if(!du&&!dv)centros.push(hit.point)
    muestras++
   }
  }
  assert.ok(centros[0].distanceTo(centros[1])<.66,String(osm))
 }
 assert.equal(muestras,80)
 const color=new T.Color()
 for(const [indice,osm,u,v,U,V,tono] of ventanales){
  const [x,z]=q.ocultar[indice]
  const [w,h]=fotos[0]
  for(const [a,b,c] of [[u,v,0x995239],[U,V,tono]])for(const [du,dv] of [[0,0],[1,0],[-1,0],[0,1],[0,-1]]){
   const i=a+du,j=b+dv
   const r=new T.Raycaster()
   r.setFromCamera(new T.Vector2(2*i/w-1,1-2*j/h),ojos[0])
   const hit=r.intersectObject(g,true)[0]
   const clave=JSON.stringify([osm,i,j])
   assert.ok(hit?.object.isInstancedMesh,clave)
   hit.object.getColorAt(hit.instanceId,color)
   assert.equal(color.getHex(),c,clave)
   hit.object.getMatrixAt(hit.instanceId,posiciones)
   const p=new T.Vector3().setFromMatrixPosition(posiciones)
   // La fachada se adelanta varios metros respecto del centro.
   // Comparar por separado la distancia perpendicular y la lateral.
   const lateral=(p.x-x)*Math.cos(.12)-(p.z-z)*Math.sin(.12)
   const frente=(p.x-x)*Math.sin(.12)+(p.z-z)*Math.cos(.12)
   assert.ok(Math.abs(lateral)<1&&Math.abs(frente)<5,clave)
   if(b===v)assert.equal(hit.object.name,'Cubiertas de dos aguas',clave)
   else assert.ok(frente>1.6&&p.y-cota(x,z)>4,clave)
  }
 }
}

const ojo=new T.Vector3(x,cota(x,z)+1.65,z)
let intermedio
for(const detalle of [false,true]){
 const g=new T.Group()
 let n=0
 const cuerpos=[],centros=[]
 for(const i of [-17,-16])for(const j of [-6,-5]){
  const d=tallerUrbano(i,j,detalle)
  q.dibujar(d)
  const t=d.terminar()
  g.add(t)
  for(const m of t.children){
   if(m.isInstancedMesh){
    assert.ok(m.instanceMatrix.array.every(Number.isFinite),id)
    if(m.instanceColor)assert.ok(m.instanceColor.array.every(Number.isFinite),id)
    n+=m.count
    cuerpos.push(m)
   }else{
    const p=m.geometry.attributes.position
    assert.ok(p.array.every(Number.isFinite),id)
    if(m.name!=='Paños de fachada'&&m.name!=='Nombres de los parques y conjuntos')continue
    for(let k=0;k<p.count;k+=4){
     const iz=new T.Vector3().fromBufferAttribute(p,k),de=new T.Vector3().fromBufferAttribute(p,k+2)
     centros.push(iz.add(de).multiplyScalar(.5))
    }
   }
  }
 }
 g.updateMatrixWorld()
 verificarTejas(g)
 comprobarSales(g,detalle)
 assert.ok(n>0&&n<5500,id)
 if(!detalle)intermedio=n
 else{
  assert.ok(n>intermedio,id)
  const visible=centros.some(p=>{
   const dir=p.clone().sub(ojo),l=dir.length()
   if(Math.cos(Math.atan2(dir.x,-dir.z)-a)<Math.cos(20*Math.PI/180))return false
   if(Math.abs(Math.asin(dir.y/l)+q.elevacion)>21*Math.PI/180)return false
   return !new T.Raycaster(ojo,dir.normalize(),.1,l-.005).intersectObjects(cuerpos,false).length
  })
  assert.ok(visible,'La placa de acceso queda tapada')
  assert.ok(centros.length>=2,'Falta la señal del salón')
 }
 for(const v of q.perspectivas){
  const [u,h,w]=v.ojo,o=new T.Vector3(u,cota(...v.origen)+h,w)
  assert.ok(h>0&&h<160&&Math.hypot(u-x,w-z)<radio,v.vista)
  assert.ok(Math.hypot(u-v.origen[0],w-v.origen[1])<120,v.vista)
  assert.ok(Math.abs(v.inclinacion)<1.4&&v.campo>=30&&v.campo<=95,v.vista)
  const d=new T.Vector3(Math.sin(v.rumbo),-Math.tan(v.inclinacion),-Math.cos(v.rumbo)).normalize()
  const hit=new T.Raycaster(o,d,.001,v.vista==='hileras'?160:40).intersectObject(g,true)[0]
  if(v.vista==='hastiales'||v.vista==='medianeras')assert.equal(hit?.object.name,'Cubiertas de dos aguas')
  if(v.vista==='hileras')assert.ok(hit&&hit.point.y>cota(hit.point.x,hit.point.z)+4)
  assert.ok(hit&&hit.distance>1,v.vista+' · cámara obstruida')
  if(detalle&&v.vista==='portico'){
   assert.equal(hit.object.name,'Cristal claro')
   const placa=centros.find(p=>p.distanceTo(o)<11)
   assert.ok(placa,'Falta el nombre del salón')
   const mirada=placa.clone().sub(o),l=mirada.length()
   assert.ok(!new T.Raycaster(o,mirada.normalize(),.1,l-.005).intersectObjects(cuerpos,false).length,'Rótulo del salón oculto')
  }
  if(detalle&&v.vista==='agua'){
   assert.equal(hit.object.name,'Piso de galería')
   const cam=new T.PerspectiveCamera(v.campo,1000/562,.02,170)
   cam.position.copy(o)
   cam.lookAt(o.clone().add(d))
   cam.updateMatrixWorld(true)
   // Mismos diez puntos y cuatro extremos visibles que en la foto 15.
   // Se miden los vértices del colisionador que también usa el dibujo.
   const [mayor,menor]=patioQuintas[0].solidos.map(m=>{
    const pts=[]
    for(let k=0;k<m.length;k+=2){
     const p=new T.Vector3(m[k],cota(...v.origen)+.221,m[k+1]).project(cam)
     pts.push([500+500*p.x,281-281*p.y])
    }
    return pts
   })
   const bordes=[[4,879,534],[5,818,404],[10,1000,365],[8,983,384],[18,760,292],
    [1,319,182],[0,578,180],[21,517,228],[20,651,260],[19,749,289]]
   const dist=bordes.map(([k,x,y])=>Math.hypot(mayor[k][0]-x,mayor[k][1]-y))
   const extremos=(k,f)=>f(...menor.map(p=>p[k]))
   // Los extremos de una elipse en perspectiva no son los radios en planta.
   dist.push(extremos(1,Math.min)-203,extremos(1,Math.max)-241,
    extremos(0,Math.max)-868,extremos(0,Math.min)-563)
   const rms=Math.sqrt(dist.reduce((s,r)=>s+r*r,0)/dist.length)
   if(!listar)console.log('Desviación de los 14 controles de piscina',rms.toFixed(2),'px')
   assert.ok(rms<11&&Math.max(...dist.map(Math.abs))<32,'Se desplazó el borde de la piscina')
   // Puntos reservados de la curva y las diagonales, fuera del ajuste de cámara.
   const arcos=[[6,906,394],[7,951,389],[11,987,349],[13,951,330],
    [15,880,308],[17,810,297],[3,0,470]]
   const curva=arcos.map(([k,x,y])=>Math.hypot(mayor[k][0]-x,mayor[k][1]-y))
   assert.ok(Math.max(...curva)<24,'Se perdió la curvatura de la escalinata')
  }
 }
 const p=patioQuintas[0]
 const o=new T.Vector3(p.x,cota(p.x,p.z)+1.65,p.z)
 const d=new T.Vector3(Math.sin(p.a),-Math.tan(p.elevacion),-Math.cos(p.a)).normalize()
 const hit=new T.Raycaster(o,d,.03,80).intersectObject(g,true)[0]
 if(detalle)assert.equal(hit?.object.name,'Piso de galería')
 // Comprobar las siluetas nuevas en los centros del inventario, en las dos distancias.
 for(const i of [13,16,22,23,27,32,33,35,50,51,75,86,87]){
  const [u,v]=q.ocultar[i],O=new T.Vector3(u,cota(u,v)+15,v)
  const cupula=new T.Raycaster(O,new T.Vector3(0,-1,0),.1,16).intersectObject(g,true)[0]
  const h=15-cupula?.distance
  assert.ok(i===35?h>4.62&&h<4.65:i===87?h>3.32&&h<3.34:h>9.55&&h<9.58,'Cubierta '+i+' a '+h)
 }
 if(!listar)console.log(id,detalle?'cercana':'media',n,'instancias y',q.perspectivas.length,'vistas')
}

if(listar){
 const huellas=referencias.map(([indice,osm,u,v,x,y])=>({indice,osm,parte:'cubierta',a:[u,v],b:[x,y]}))
 const fila=ventanales.map(([indice,osm,u,v,x,y])=>({indice,osm,cubierta:[u,v],
  fachada:[x,y],parte:indice===54?'saliente probable':'ventanal probable',fuente:'A'}))
 console.log(JSON.stringify({id,fuentes,huellas,fila,sales}))
}
