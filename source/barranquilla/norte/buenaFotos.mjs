// Prueba de la capa de conjuntos y parques con las mallas reales y el terreno activado.
// No se abre un navegador. El lienzo solo permite generar atlas y rótulos en memoria.
import assert from 'node:assert/strict'
import {readdirSync,readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../../../dist/three.module.min.js'
import {cargar,lotes} from '../../../dist/barranquilla/geografia.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {ocupa} from '../../../dist/barranquilla/huellas.js'

function lienzo(){
 const c={width:256,height:256},grad={addColorStop(){}}
 const g=new Proxy({canvas:c,createLinearGradient:()=>grad,createRadialGradient:()=>grad,
  createPattern:()=>grad,measureText:t=>({width:String(t).length*10}),
  createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)})},{get:(a,b)=>a[b]??(()=>{})})
 c.getContext=()=>g
 return c
}
globalThis.document={createElement:lienzo}
const dir=new URL('../../../dist/barranquilla/datos/',import.meta.url)
const leer=n=>JSON.parse(gunzipSync(readFileSync(new URL(n+'.bin',dir))))
instalarTerreno(leer('terreno'))
globalThis.BAQ_DATOS=Object.fromEntries(readdirSync(dir).filter(f=>f.endsWith('.bin')).map(f=>
 [f.slice(0,-4),readFileSync(new URL(f,dir)).toString('base64')]))
const red=await cargar(()=>{})
delete globalThis.BAQ_DATOS
import {patioBrizo} from '../../../dist/barranquilla/brizoPlazoleta.js'
import {buenaFotos} from '../../../dist/barranquilla/buenaFotos.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
const {sin,cos,hypot,floor}=Math
const ids=[
 [683336615,683336616],[682888720,682888719],[682888716,682888717,682888718],
 [682888722,682888721],[707048363,707048364],[682830843,682830844,682830845],[682481205],[682830841,682830840],
 [12,15,19,21,22,23,24,25,26,27,28,29,30,32,34,36,38,40,41,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,953,954,955,956,957,958,959,960,961,962,963,964].map(k=>677168000+k)
]
const zona=[]
for(let i=-14;i<=-9;i++)for(let j=-10;j<=-6;j++)zona.push(...lotes(red.manzanas.get(i*1000+j)))
const celdas=new Map()
function primeraSuperficie(r,dist){
 const claves=new Set(),p=new T.Vector3()
 let o
 for(let i=0;i<=dist+1;i+=1){
  r.ray.at(i,p)
  for(let a=floor((p.x-56)/256);a<=floor((p.x+56)/256);a++)
  for(let b=floor((p.z-56)/256);b<=floor((p.z+56)/256);b++){
  const k=a*1000+b
  if(claves.has(k))continue
  claves.add(k)
  if(!celdas.has(k)){
   const g=red.sectores.crear(a,b,true)||new T.Group()
   g.updateMatrixWorld()
   celdas.set(k,g)
  }
  const m=r.intersectObject(celdas.get(k),true)[0]
  if(m&&(!o||m.distance<o.distance))o=m
  }
 }
 return o
}
let total=0,medio=0,rotulos=0
const errores=[]
for(const [k,q] of buenaFotos.entries()){
 const grupo=new T.Group()
 const {id,x,z,a,elevacion:e,radio}=q
 const ini=performance.now()
 let cuerpos=0,bajos=0
 for(let i=floor((x-radio)/256);i<=floor((x+radio)/256);i++)
 for(let j=floor((z-radio)/256);j<=floor((z+radio)/256);j++)
 for(const detalle of [false,true]){
  const d=tallerUrbano(i,j,detalle)
  q.dibujar(d)
  const g=d.terminar()
  g.traverse(o=>{
   if(o.isInstancedMesh){
    if(detalle)cuerpos+=o.count
    else bajos+=o.count
    assert.ok(o.instanceMatrix.array.every(Number.isFinite),id)
    assert.ok(o.instanceColor.array.every(Number.isFinite),id)
   }
  })
  if(detalle)grupo.add(g)
 }
 const ms=performance.now()-ini
 total+=cuerpos;medio+=bajos
 assert.ok(bajos<cuerpos&&bajos>0,id)
 assert.equal(q.ocultar.length,ids[k].length,id)
 assert.ok(q.fuente.startsWith('https://'))
 const propiedad=red.residencias.get('residencia-'+q.residenciaPropia)
 if(!propiedad.accesoPropio||!red.norte.has(id))errores.push([id,'registro'])
 for(const [j,[X,Z]] of q.ocultar.entries()){
  const pieza=zona.find(b=>b.osm===ids[k][j])
  if(!pieza||!ocupa(pieza.huella,X,Z,.024)||red.modeloNorte(pieza)?.id!==q.id||!ocupa(propiedad.contorno,X,Z,0))errores.push([id,'huella',X,Z,pieza?.osm])
 }
 if(id==='buena-alameda'){
  // La cerca y el murete ajardinado dejan libres los dos pasos.
  // La distancia a las vías se mide a partir del ancho de cada tramo.
  let menor=Infinity
  for(const p of q.solidos)for(let i=0;i<p.length;i+=2)for(let l=0;l<=32;l++){
   const j=(i+2)%p.length,t=l/32
   const x=p[i]*(1-t)+p[j]*t,z=p[i+1]*(1-t)+p[j+1]*t
   const s=red.cerca(x,z,0,32)
   if(s)menor=Math.min(menor,s.d-s.s.an/2)
   assert.ok(!zona.some(b=>b.huella&&ocupa(b.huella,x,z,.2)),'Muro sobre edificio')
  }
  assert.ok(menor>1.2,'Margen de Alameda '+menor)
  const [x,h,z]=q.perspectivas.find(r=>r.vista==='bulevar').ojo
  assert.ok(!red.sectores.bloqueo(x,z,.35,h,'pie'))
  console.log('Aceras de Alameda · distancia a calzada',menor.toFixed(2))
 }
 if(id==='buena-portobelo'){
  // Se muestrean el portal, el lateral vehicular y los muros.
  const frente=q.perspectivas.find(r=>r.vista==='escalinata')
  const [X,Z]=frente.origen
  const suelo=(x,z)=>[X+x*cos(1.106)+z*sin(1.106),Z-x*sin(1.106)+z*cos(1.106)]
  const borde=(x,z,propio)=>{
   if(propio)assert.ok(ocupa(propiedad.contorno,x,z,0),'límite de Portobelo')
   const s=red.cerca(x,z,0,30)
   assert.ok(!s||s.d>s.s.an/2+.55,'entrada de Portobelo sobre calzada')
   assert.ok(!zona.some(b=>b.huella&&ocupa(b.huella,x,z,.12)),'portal sobre una torre')
  }
  for(const p of q.solidos)for(let i=0;i<p.length;i+=2)for(let j=0;j<=20;j++){
   const k=(i+2)%p.length,v=j/20
   borde(p[i]+(p[k]-p[i])*v,p[i+1]+(p[k+1]-p[i+1])*v,true)
  }
  for(const x of [-4.86,2.68])for(const z of [0,-3.3])borde(...suelo(x,z),true)
  for(let i=0;i<=60;i++)for(const z of [3.77,4.41,4.82,5.44])borde(...suelo(-8.45+11.3*i/60,z),false)
 }
 if(id==='buena-reserva'){
  // La piscina se estimó dentro del claro, sin sacar el piso de la
  // propiedad ni cortar el carril interior o las plantas del conjunto.
  const plataforma=q.solidos.at(-1)
  for(let i=0;i<plataforma.length;i+=2)for(let t=0;t<=60;t++){
   const j=(i+2)%plataforma.length
   const u=(plataforma[i]*(60-t)+plataforma[j]*t)/60
   const v=(plataforma[i+1]*(60-t)+plataforma[j+1]*t)/60
   assert.ok(ocupa(propiedad.contorno,u,v,0),'borde de la terraza')
   assert.ok(!zona.some(b=>ids[k].includes(b.osm)&&ocupa(b.huella,u,v,.15)),'terraza sobre una planta')
   for(const {a,b,an} of red.calles.get(floor(u/256)*1000+floor(v/256))||[]){
    const m=b.x-a.x,n=b.z-a.z
    const f=Math.max(0,Math.min(1,((u-a.x)*m+(v-a.z)*n)/(m*m+n*n||1)))
    assert.ok(hypot(u-a.x-f*m,v-a.z-f*n)>an*.5+.5,'terraza sobre calzada')
   }
  }
 }
 const ajenos=zona.filter(b=>b.huella&&hypot(b.x-x,b.z-z)<140&&!ids[k].includes(b.osm))
 if(red.agua(x,z)||red.sectores.bloqueo(x,z,.87,0,'pie')||ajenos.some(b=>ocupa(b.huella,x,z,.87)))errores.push([id,'llegada'])
 grupo.updateMatrixWorld()
 const ojo=new T.Vector3(x,cota(x,z)+1.6,z),vistas=[]
 const retrato=new T.PerspectiveCamera(59,9/19.5,.05,200)
 retrato.position.copy(ojo)
 retrato.lookAt(x+sin(a),ojo.y+.05-e,z-cos(a))
 retrato.updateMatrixWorld()
 // Centro y cuatro puntos interiores de cada rótulo, incluidas las
 // tres líneas de la placa de Reserva de San Bernardo.
 grupo.traverse(mesh=>{
  if(mesh.name!=='Paños de fachada')return
  const pos=mesh.geometry.attributes.position
  for(let i=0;i<pos.count;i+=4){
   const vertices=Array.from({length:4},(_,j)=>new T.Vector3().fromBufferAttribute(pos,i+j))
   const [a,b,c]=vertices
   if(a.distanceTo(b)/b.distanceTo(c)<6)continue
   const p=a.clone().lerp(c,.5)
   rotulos++
   for(const v of [p,...vertices.map(w=>w.lerp(p,.28))]){
    if(id==='buena-toledo'||id==='buena-brizzo'||id==='buena-reserva'){
     const pos=v.clone().project(retrato)
     if(Math.max(Math.abs(pos.x),Math.abs(pos.y))>1)errores.push([id,'retrato',pos.x,pos.y])
    }
    const ray=new T.Raycaster(ojo,v.clone().sub(ojo).normalize(),.03,v.distanceTo(ojo)+.03)
    if(ray.intersectObject(grupo,true)[0]?.object!==mesh)errores.push([id,'rótulo tapado',i])
    if(id==='buena-toledo'||id==='buena-brizzo'||id==='buena-reserva'){
     const sector=primeraSuperficie(ray,v.distanceTo(ojo))
     if(!sector||Math.abs(sector.distance-v.distanceTo(ojo))>.035)errores.push([id,'rótulo desde la calle',i])
    }
   }
  }
 })
 // En Reserva se muestrean la reja y los dos tramos del pórtico.
 for(const t of [0,.05-e,id==='buena-reserva'?.171:.29-e]){
  const dir=new T.Vector3(sin(a),t,-cos(a)).normalize()
  const r=new T.Raycaster(ojo,dir,.01,170)
  const hit=r.intersectObject(grupo,true)[0]
  if(!hit||hit.distance<3){errores.push([id,'sin vista propia',t]);continue}
  vistas.push(+hit.distance.toFixed(1))
  const otro=primeraSuperficie(r,hit.distance)
  if(!otro||Math.abs(hit.distance-otro.distance)>.05)errores.push([id,'sector',t,otro?.object.name,otro?.distance])
  const p=new T.Vector3()
  for(let i=.1;i<hit.distance;i+=.37){
   r.ray.at(i,p)
   const b=ajenos.find(b=>ocupa(b.huella,p.x,p.z,0)&&p.y<cota(b.x,b.z)+b.h)
   if(b){errores.push([id,'oclusión',b.osm||b.catastro,t]);break}
  }
 }
 console.log({id,cuerpos,bajos,ms:Math.round(ms),vistas})
}
console.log({total,medio,rotulos})
assert.equal(rotulos,17)
assert.deepEqual(errores,[])
assert.ok(total<23500&&medio<13200)

// La rampa se ve en el mismo encuadre que el vacío entre las dos alas.
// Los rayos inferiores no deben encontrar muros ni barandas delante de la puerta.
{
 const q=red.norte.get('buena-alameda-rampa')
 const {x,z,a}=q
 assert.ok(!red.sectores.bloqueo(x,z,.71,0,'pie'))
 const ojo=new T.Vector3(x,cota(x,z)+1.65,z)
 const tiempos=[]
 for(const t of [0,.091,.41,.853]){
  const r=new T.Raycaster(ojo,new T.Vector3(sin(a),t,-cos(a)).normalize(),.06,46)
  const hit=primeraSuperficie(r,42)
  assert.ok(hit&&hit.distance>8,'Rampa con obstrucción '+t+' · '+hit?.distance+' '+hit?.object.name)
  tiempos.push(hit.distance.toFixed(2))
 }
 console.log('Distancias al costado de Alameda desde la rampa',tiempos)
}

// El patio de Brizo sigue la pendiente del terreno. Se conserva una vía
// peatonal entre los tres macizos y desde el centro hacia el vestíbulo.
{
 const q=red.norte.get('buena-brizzo'),t=q.perspectivas.find(t=>t.vista==='plazoleta')
 const [x,y,z]=t.ojo,[u,v]=t.origen
 const cam=new T.PerspectiveCamera(t.campo,9/19.5,.04,150)
 const h=y+cota(u,v)
 cam.position.set(x,h,z)
 cam.lookAt(x+sin(t.rumbo),h-Math.tan(t.inclinacion),z-cos(t.rumbo))
 cam.updateMatrixWorld()
 const d=tallerUrbano(-11,-8,true)
 q.dibujar(d)
 const grupo=d.terminar()
 grupo.updateMatrixWorld()
 const patio=grupo.getObjectByName('Brizo · plaza y jardineras')
 const {position:p,normal:n,uv}=patio.geometry.attributes
 assert.equal(p.count,4*(445+65+24))
 assert.ok(uv.array.every(a=>a>=0&&a<=1))
 assert.ok(n.array.every(Number.isFinite))
 const predio=red.residencias.get('residencia-'+q.residenciaPropia).contorno
 for(let i=0;i<445*4;i++){
  const a=patio.localToWorld(new T.Vector3().fromBufferAttribute(p,i))
  assert.ok(n.getY(i)>.99)
  assert.ok(ocupa(predio,a.x,a.z,0),'Fuera del conjunto')
  assert.ok(!zona.some(b=>b.huella&&ocupa(b.huella,a.x,a.z,.031)),'Adoquines dentro de una planta')
  assert.ok(Math.abs(a.y-cota(a.x,a.z)-.064)<.003)
 }
 const pos=(a,b)=>[u+cos(2.7)*a+sin(2.7)*b,v-sin(2.7)*a+cos(2.7)*b]
 assert.equal(q.altosSolidos.length,q.solidos.length)
 for(const [a,b] of [[-10.95,21.23],[-4.13,17.57],[5.53,22.05],[-4.13,20.18],[9,12.57]]){
  assert.ok(red.solidosNorte(...pos(a,b),.1,0))
  assert.ok(!red.solidosNorte(...pos(a,b),.1,1.6))
 }
 assert.ok(!red.solidosNorte(x,z,.39,0))
 for(let i=11.1;i<28;i+=.075)assert.ok(!red.solidosNorte(...pos(0,i),.7,0),'Paso a recepción')
 const r=new T.Raycaster(cam.position,cam.getWorldDirection(new T.Vector3()),.06,91)
 const hit=r.intersectObject(grupo,true)[0]
 assert.ok(hit&&hit.distance>12&&hit.distance<25,'Objetivo del patio · '+hit?.distance)
 for(const [a,b] of [[-4.13,17.57],[-10.95,21.23]]){
  const [X,Z]=pos(a,b),p=new T.Vector3(X,cota(X,Z)+.65,Z).project(cam)
  assert.ok(Math.abs(p.y)<1&&Math.abs(p.x)<1,'Jardinera recortada · '+[p.x,p.y])
 }
 console.log('Brizo · patio',p.count,'vértices · frente a',hit.distance.toFixed(2),'m')
}

// El balcón ve el agua por encima de la pérgola. La planta de Brizo
// y el salón al fondo de Bonavista no comparten ni vaso ni colisión.
{
 const q=red.norte.get('buena-brizzo'),t=q.perspectivas.find(v=>v.vista==='piscina')
 const [x,y,z]=t.ojo,[u,v]=t.origen
 const ojo=new T.Vector3(x,y+cota(u,v),z)
 const d=tallerUrbano(-11,-8,true)
 q.dibujar(d)
 const conjunto=d.terminar()
 conjunto.updateMatrixWorld()
 const agua=conjunto.getObjectByName('Piso de galería')
 assert.ok(agua&&agua.receiveShadow&&agua.material.map.isCanvasTexture)
 const [a,b]=q.ocultar[0]
 const pos=(s,r,h=0)=>new T.Vector3(a+cos(2.7)*s+sin(2.7)*r,cota(a,b)+h,b-sin(2.7)*s+cos(2.7)*r)
 const tiro=p=>new T.Raycaster(ojo,p.clone().sub(ojo).normalize(),.04,181)
  .intersectObject(conjunto,true).find(m=>!m.object.material.transparent)
 assert.equal(tiro(agua.position)?.object,agua,'Agua oculta')
 const per=pos(14.71,36.45,2.117)
 assert.ok(tiro(per)?.point.distanceTo(per)<.26,'Pérgola fuera de la vista')
 const p=red.residencias.get('residencia-'+q.residenciaPropia).contorno
 let margen=Infinity
 for(let i=0;i<=38;i++)for(let j=0;j<=16;j++){
  const r=pos(1.04+34.22*i/38,45.305+11.23*j/16)
  assert.ok(ocupa(p,r.x,r.z,0)&&red.solidosNorte(r.x,r.z,.03,0))
  assert.ok(!red.agua(r.x,r.z),'Posible vaso superpuesto')
  assert.ok(!zona.some(h=>h.huella&&ocupa(h.huella,r.x,r.z,.62)))
  margen=Math.min(margen,agua.position.y-cota(r.x,r.z))
 }
 assert.ok(margen>.12&&margen<.32)
 for(let i=-2;i<35;i+=.18){
  for(const u of [36.42,42.074]){
   const r=pos(i,u)
   assert.ok(!red.solidosNorte(r.x,r.z,.77,0),'Paso de la galería')
  }
 }
 for(const rel of [390/844,16/9]){
  const campo=Math.max(t.campo+12*Math.max(0,1-rel),Math.min(105,360/Math.PI*Math.atan(t.encuadre/rel)))
  const cam=new T.PerspectiveCamera(campo,rel,.04,211)
  cam.position.copy(ojo)
  cam.lookAt(x+sin(t.rumbo),ojo.y-Math.tan(t.inclinacion),z-cos(t.rumbo))
  cam.updateMatrixWorld()
  for(const w of [agua.position,per,pos(-22.32,26.61,.06)]){
   const p=w.clone().project(cam)
   assert.ok(p.z<1&&Math.max(Math.abs(p.x),Math.abs(p.y))<.96,'Recorte de la cámara de Brizo')
  }
 }
 console.log('Brizo · margen del agua',margen.toFixed(3),'m · distancia al vaso',tiro(agua.position).distance.toFixed(2),'m')
 const pieza=zona.find(h=>h.catastro===288809)
 const patio=red.norte.get('buena-brizo-patio')||patioBrizo[0]
 assert.ok(pieza&&patio)
 if(red.norte.has(patio.id))assert.equal(red.modeloNorte(pieza)?.id,patio.id)
 assert.ok(ocupa(pieza.huella,...patio.ocultar[0],0))
 assert.ok(!red.solidosNorte(patio.x,patio.z,.81,0))
 const aux=tallerUrbano(-11,-8,true)
 patio.dibujar(aux)
 const g=aux.terminar()
 conjunto.add(g)
 conjunto.updateMatrixWorld()
 const suelo=g.getObjectByName('Brizo · terraza oriental'),puntos=suelo.geometry.attributes.position
 assert.equal(puntos.count,4*(110+39+12))
 let dentro=0
 for(let j=0;j<440;j++){
  const r=suelo.localToWorld(new T.Vector3().fromBufferAttribute(puntos,j))
  assert.ok(ocupa(p,r.x,r.z,0))
  if(ocupa(pieza.huella,r.x,r.z,0))dentro++
  assert.ok(!zona.some(b=>b.catastro!==288809&&b.huella&&ocupa(b.huella,r.x,r.z,.05)))
  assert.ok(Math.abs(r.y-cota(r.x,r.z)-.064)<.003)
 }
 assert.ok(dentro>150)
 const claro=pos(-27,24.6)
 claro.y=cota(claro.x,claro.z)+.064
 assert.ok(ocupa(pieza.huella,claro.x,claro.z,0))
 assert.equal(tiro(claro)?.object,suelo)
 assert.ok(tiro(claro).point.distanceTo(claro)<.04)
 const salon=red.norte.get('buena-bonavista-salon')
 const r=tallerUrbano(-11,-8,true)
 salon.dibujar(r)
 const m=r.terminar()
 conjunto.add(m)
 conjunto.updateMatrixWorld()
 const [ex,ez]=salon.ocultar[0]
 const escalon=new T.Vector3(ex-5.162*cos(-.288)+1.21*sin(-.288),cota(ex,ez)+3.288,
   ez+5.162*sin(-.288)+1.21*cos(-.288))
 const hit=tiro(escalon)
 assert.ok(hit&&hit.object.parent===m&&hit.point.distanceTo(escalon)<.04,'Escalera de Bonavista')
 console.log('Brizo · vértices sobre la pieza 288809',dentro,'· vista a la terraza',tiro(claro).distance.toFixed(2),'m')
}
