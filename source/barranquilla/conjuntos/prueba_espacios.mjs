// Prueba de la capa de conjuntos y parques con las mallas reales y el terreno activado.
// No se abre un navegador. El lienzo solo permite generar atlas y rótulos en memoria.
import assert from 'node:assert/strict'
import {readdirSync,readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../../../dist/three.module.min.js'
import {cargar,limites} from '../../../dist/barranquilla/geografia.js'
import {instalarTerreno,cota,rasante} from '../../../dist/barranquilla/terreno.js'
import {paraAuto,paraPeaton} from '../../../dist/barranquilla/restricciones.js'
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
const datos=leer('sectores')
instalarTerreno(leer('terreno'))
globalThis.BAQ_DATOS=Object.fromEntries(readdirSync(dir).filter(f=>f.endsWith('.bin')).map(f=>
 [f.slice(0,-4),readFileSync(new URL(f,dir)).toString('base64')]))
const red=await cargar(()=>{})
delete globalThis.BAQ_DATOS
assert.equal(red.residencias.size,365)
assert.equal(red.parques.size,338)
assert.equal(datos.parques.length,red.parques.size)
assert.equal(new Set(datos.limites.map(q=>q[0])).size,311)
const {crear,bloqueo}=red.sectores
const problemas=new Map()
function verificar(ok,clase,detalle){
 if(ok)return
 if(!problemas.has(clase))problemas.set(clase,[])
 problemas.get(clase).push(detalle)
}
function enMapa(x,z){return x>=limites[0]&&x<=limites[2]&&z>=limites[1]&&z<=limites[3]}
const celdas=new Map()
// Cada celda se arma como máximo una vez. Incluir todos los linderos atravesados.
function registrar(x,z,r,camara){
 for(let i=Math.floor((x-r)/256);i<=Math.floor((x+r)/256);i++)
 for(let j=Math.floor((z-r)/256);j<=Math.floor((z+r)/256);j++){
  const k=i*1000+j
  if(!celdas.has(k))celdas.set(k,{i,j,visitas:[]})
  if(camara)celdas.get(k).visitas.push(camara)
 }
}
function contorno(p){
 for(let k=2;k<p.length;k+=2){
  const x=p[k-2]*.1,z=p[k-1]*.1,u=p[k]*.1-x,v=p[k+1]*.1-z
  const n=Math.max(1,Math.ceil(Math.hypot(u,v)/80))
  for(let j=0;j<=n;j++)registrar(x+u*j/n,z+v*j/n,0)
 }
}
const porResidencia=new Map([...red.residencias.values()].map(q=>[q.residencia,q]))
let muros=0
for(const [id,grado,,,trozos] of datos.limites){
 assert.ok(porResidencia.has(id)&&[1,2].includes(grado)&&trozos.length,id+' sin recinto')
 let protegido=false
 for(const p of trozos){
  contorno(p)
  for(let k=2;k<p.length;k+=2){
   const x=(p[k-2]+p[k])*.05,z=(p[k-1]+p[k+1])*.05
   if(bloqueo(x,z,.33,0,'pie')){
    protegido=true
    verificar(!bloqueo(x,z,.33,90,'avion'),'muro a 90 m',id)
   }
  }
 }
 if(protegido)muros++
 verificar(protegido,'recinto sin muro',id)
}
for(const [,,p] of datos.parques)contorno(p)
// Verificar las dos direcciones del GPS y el acceso peatonal a las calles de llegada.
for(const [pie,regreso] of [[false,false],[false,true],[true,false]]){
 function ancla(q){
  const c=red.cerca(q.x,q.z,pie?0:2,220)||red.cerca(q.x,q.z,pie?0:1,420)
  return c&&(c.l<c.s.l*.5?c.s.a:c.s.b)
 }
 const vistos=new Set([ancla(red.inicio('ventana'))])
 for(const n of vistos)for(const s of n.salidas){
  if(pie?paraPeaton(s):paraAuto(s)&&(!(s.flags&1)||n===(regreso?s.b:s.a)))
   vistos.add(n===s.a?s.b:s.a)
 }
 for(const q of red.parques.values())verificar(q.calle&&vistos.has(ancla(q.calle)),
  pie?'acceso a pie desconectado':regreso?'sin regreso en auto':'sin llegada en auto',q.id)
}
let ejes=0
for(const s of red.segmentos)if(paraAuto(s)){
 ejes++
 const n=Math.max(1,Math.ceil(s.l/6))
 for(let k=0;k<=n;k++){
  const x=s.a.x+(s.b.x-s.a.x)*k/n,z=s.a.z+(s.b.z-s.a.z)*k/n
  if(!bloqueo(x,z,.98,0,'auto'))continue
  verificar(false,'vía pública obstruida',[s.id,s.nombre,x,z])
  break
 }
}
// Una llegada cercana al andén puede coincidir con el margen de una vía pública.
function protegido(q){
 const libre=(x,z)=>ocupa(q.contorno,x,z,0)&&bloqueo(x,z,.98,0,'auto')&&!bloqueo(x,z,.33,0,'pie')
 if(libre(q.x,q.z))return true
 const via=red.cerca(q.x,q.z,1,12)
 if(!via||via.d>via.s.an/2+.36)return false
 for(let k=0;k<16;k++)if(libre(q.x+2*Math.cos(k*Math.PI/8),q.z+2*Math.sin(k*Math.PI/8)))return true
 return false
}
const ocupadas=new Set(),ocultas=new Set(),ids=new Set()
let interiores=0
for(const mapa of [red.parques,red.residencias])for(const [id,q] of mapa){
 const {x,z,a,n}=q
 assert.equal(id,q.id)
 assert.ok(!ids.has(id)&&Number.isFinite(x+z+a)&&n?.trim(),id+' sin coordenadas o nombre')
 ids.add(id)
 verificar(enMapa(x,z),'fuera de límites',id)
 verificar(!red.agua(x,z),'en el agua',id)
 verificar(!bloqueo(x,z,.33,0,'pie'),'llegada a pie bloqueada',id)
 if(mapa===red.parques){
  const c=q.calle
  assert.ok(c&&Number.isFinite(c.x+c.z),id+' sin calle para el GPS')
  const via=red.cerca(c.x,c.z,1,10)
  verificar(enMapa(c.x,c.z)&&paraAuto(via?.s),'sin aproximación vehicular',id)
  verificar(ocupa(q.contorno,x,z,0),'llegada fuera del parque',id)
  if(protegido(q))interiores++
  else verificar(false,'parque sin interior protegido',id)
  verificar(!bloqueo(x,z,1.8,90,'avion'),'obstáculo a 90 m',id)
 }
 // La posición de los ojos y el ángulo coinciden con la cámara peatonal del juego.
 const ojo=new T.Vector3(x,1.6+cota(x,z),z)
 const pendiente=.05-(q.elevacion??-.044)+rasante(x,z,a,4)*8/18
 const frente=new T.Vector3(Math.sin(a),pendiente,-Math.cos(a)).normalize()
 registrar(x,z,2,{id,rayo:new T.Raycaster(ojo,frente,.14,1.2)})
}
let mallas=0,vertices=0,instancias=0,conGeometria=0
for(const [k,{i,j,visitas}] of celdas){
 const grupo=crear(i,j,true)
 if(!grupo)continue
 assert.ok(grupo.isObject3D,'Objeto de celda '+k)
 grupo.updateMatrixWorld(true)
 const objetos=[]
 grupo.traverseVisible(o=>{
  if(!o.isMesh)return
  assert.ok(o.matrixWorld.elements.every(Number.isFinite),'Transformación inviable en '+k)
  const g=o.geometry,p=g.getAttribute('position')
  assert.ok(p&&p.count>0,'Malla sin posiciones en '+k)
  for(const a of Object.values(g.attributes)){
   const datos=a.array||a.data?.array
   assert.ok(datos?.every(Number.isFinite),'Valor no finito en '+k)
  }
  if(g.index)assert.ok(g.index.array.every(i=>i<p.count),'Índice fuera de rango en '+k)
  if(o.isInstancedMesh){
   assert.ok(o.instanceMatrix.array.every(Number.isFinite),'Instancia en '+k)
   if(o.instanceColor)assert.ok(o.instanceColor.array.every(Number.isFinite),'Color en '+k)
   instancias+=o.count
  }
  g.computeBoundingSphere()
  assert.ok(Number.isFinite(g.boundingSphere.radius),'Radio no finito en '+k)
  mallas++;vertices+=p.count
  objetos.push(o)
 })
 if(objetos.length)conGeometria++
 for(const {id,rayo} of visitas){
  if(objetos.length)ocupadas.add(id)
  if(rayo.intersectObjects(objetos,false).length)ocultas.add(id)
 }
}
for(const id of ocultas)verificar(false,'vista inicial obstruida',id)
const balance={parques:red.parques.size,residencias:red.residencias.size,muros,interiores,celdas:conGeometria,
 mallas,vertices,instancias,ejes,llegadasConMalla:ocupadas.size,rayosDespejados:ids.size-ocultas.size}
console.log(balance)
for(const [k,list] of problemas)console.error(k,list.length,list.slice(0,15))
assert.ok(conGeometria>100&&mallas&&vertices>0,'No se construyó la capa')
assert.ok(muros===311&&interiores===red.parques.size&&ejes>80000,'Falta cobertura de colisiones')
assert.equal(problemas.size,0,'Revisa los grupos de incidencias anteriores')
