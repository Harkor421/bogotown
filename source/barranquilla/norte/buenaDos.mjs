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
import {buenaDos} from '../../../dist/barranquilla/buenaDos.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
const {sin,cos,hypot,floor}=Math
const ids=[[1342572737,1342572736],[683447531],[677562763],[683447530],[444793276],[682826418,682489582,682489583]]
const zona=[]
for(let i=-14;i<=-9;i++)for(let j=-10;j<=-5;j++)zona.push(...lotes(red.manzanas.get(i*1000+j)))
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
let rotulos52b=0
for(const [k,q] of buenaDos.entries()){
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
 const propiedad=red.residencias.get('residencia-'+(id==='buena-bonavista'?677562758:q.residenciaPropia))
 if(id==='buena-bonavista')assert.ok(propiedad?.accesoPropio)
 if((q.residenciaPropia&&!propiedad?.accesoPropio)||!red.norte.has(id))errores.push([id,'registro'])
 for(const [j,[X,Z]] of q.ocultar.entries()){
  const pieza=zona.find(b=>b.osm===ids[k][j])
  if(!pieza||!ocupa(pieza.huella,X,Z,.024)||red.modeloNorte(pieza)?.id!==q.id||propiedad&&!ocupa(propiedad.contorno,X,Z,0))errores.push([id,'huella',X,Z,pieza?.osm])
 }
 const ajenos=zona.filter(b=>b.huella&&hypot(b.x-x,b.z-z)<140&&!ids[k].includes(b.osm))
 if(red.agua(x,z)||red.sectores.bloqueo(x,z,.87,0,'pie')||ajenos.some(b=>ocupa(b.huella,x,z,.87)))errores.push([id,'llegada'])
 grupo.updateMatrixWorld()
 const ojo=new T.Vector3(x,cota(x,z)+1.6,z),vistas=[]
 // En retrato estrecho el rótulo debe quedar dentro del cuadro al llegar.
 const retrato=new T.PerspectiveCamera(59,9/19.5,.05,200)
 retrato.position.copy(ojo)
 retrato.lookAt(x+sin(a),ojo.y+.05-e,z-cos(a))
 retrato.updateMatrixWorld()
 // La esquina de la 52B tiene una cámara peatonal y dos rótulos en
 // el retorno de la marquesina. En cada cara usamos su propia llegada.
 if(id==='buena-luxury'){
  assert.deepEqual(q.perspectivas.map(v=>v.vista),['jardines','52b'])
  for(const t of q.perspectivas){
   const [X,Y,Z]=t.ojo,base=cota(...t.origen)+Y
   assert.ok(!red.sectores.bloqueo(X,Z,.71,0,'pie'),id+' · cámara '+t.vista)
   assert.ok(base-cota(X,Z)>1.32&&base-cota(X,Z)<1.91)
   const dir=new T.Vector3(sin(t.rumbo),-Math.tan(t.inclinacion),-cos(t.rumbo)).normalize()
   const r=new T.Raycaster(new T.Vector3(X,base,Z),dir,.08,50)
   const hit=r.intersectObject(grupo,true)[0]
   assert.ok(hit&&hit.distance>17&&hit.distance<25,id+' · centro de '+t.vista)
   const vecino=primeraSuperficie(r,hit.distance)
   assert.ok(vecino&&Math.abs(hit.distance-vecino.distance)<.055,id+' · vista de '+t.vista)
  }
 }
 if(id==='buena-altos-parque'){
  assert.deepEqual(q.perspectivas.map(t=>t.vista),['balcones','cubiertas','caseta'])
  const tramos={balcones:[21,24],cubiertas:[109,112],caseta:[8,10]}
  for(const t of q.perspectivas){
   const [X,Y,Z]=t.ojo,base=cota(...t.origen)+Y
   if(t.vista!=='cubiertas')assert.ok(base-cota(X,Z)>1.5&&base-cota(X,Z)<1.8)
   const dir=new T.Vector3(sin(t.rumbo),-Math.tan(t.inclinacion),-cos(t.rumbo)).normalize()
   const [minimo,maximo]=tramos[t.vista]
   const hit=new T.Raycaster(new T.Vector3(X,base,Z),dir,.08,maximo).intersectObject(grupo,true)[0]
   assert.ok(hit&&hit.distance>minimo,id+' · '+t.vista)
  }
  let plantas=0,cubiertas=0
  grupo.traverse(o=>{
   if(o.name==='Pisos de vivienda')plantas+=o.count
   if(o.name==='Cubiertas de dos aguas')cubiertas+=o.count
  })
  assert.equal(plantas,8*8+13) // 64 pisos modulares y 13 tramos de cerramiento
  assert.equal(cubiertas,8)
 }
 const esquina=q.perspectivas?.find(v=>v.vista==='52b')
 let lateral
 if(esquina){
  const [x,y,z]=esquina.ojo
  lateral=retrato.clone()
  lateral.position.set(x,cota(...esquina.origen)+y,z)
  lateral.lookAt(x+sin(esquina.rumbo),lateral.position.y-Math.tan(esquina.inclinacion),z-cos(esquina.rumbo))
  lateral.updateMatrixWorld()
 }
 // Centro y cuatro puntos interiores de cada rótulo.
 grupo.traverse(mesh=>{
  if(mesh.name!=='Paños de fachada')return
  const pos=mesh.geometry.attributes.position
  for(let i=0;i<pos.count;i+=4){
   const vertices=Array.from({length:4},(_,j)=>new T.Vector3().fromBufferAttribute(pos,i+j))
   const [a,,c]=vertices
   const p=a.clone().lerp(c,.5)
   const desde52b=lateral&&p.distanceTo(lateral.position)<p.distanceTo(ojo)
   if(desde52b)rotulos52b++
   const cam=desde52b?lateral:retrato,origen=cam.position
   rotulos++
   for(const v of [p,...vertices.map(w=>w.lerp(p,.28))]){
    const encuadre=v.clone().project(cam)
    if(Math.max(Math.abs(encuadre.x),Math.abs(encuadre.y))>1)errores.push([id,'retrato',encuadre.x,encuadre.y])
    const ray=new T.Raycaster(origen,v.clone().sub(origen).normalize(),.03,v.distanceTo(origen)+.03)
    if(ray.intersectObject(grupo,true)[0]?.object!==mesh)errores.push([id,'rótulo tapado',i])
    const sector=primeraSuperficie(ray,v.distanceTo(origen))
    if(!sector||Math.abs(sector.distance-v.distanceTo(origen))>.035)errores.push([id,'rótulo desde la calle',i])
   }
  }
 })
 // El tercer rayo se adapta a la altura de la cornisa.
 const alto={'buena-luxury':.101,'buena-casas52':.185,'buena-alkosto':.302,'buena-bonavista':.122}
 for(const t of [0,.05-e,alto[id]??.29-e]){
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
assert.equal(rotulos,10)
assert.equal(rotulos52b,2)
assert.deepEqual(errores,[])
assert.ok(total<10000&&medio<3300)
