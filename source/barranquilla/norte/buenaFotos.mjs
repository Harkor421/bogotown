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
