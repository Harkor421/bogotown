// Las pruebas no abren sockets ni descargan nada. Geometría real de Three, lienzo en memoria sin píxeles.
import assert from 'node:assert/strict'
import {readFileSync,readdirSync} from 'node:fs'
import * as T from '../dist/three.module.min.js'
import {cargar,lugares,lotes,ruta} from '../dist/barranquilla/geografia.js'
import {mapa} from '../dist/barranquilla/mapa.js'
import {mover,cercaDe} from '../dist/barranquilla/dinamica.js'
import {crearVehiculo,crearPersona} from '../dist/barranquilla/vehiculos.js'
import {crearTrafico} from '../dist/barranquilla/trafico.js'
import {entorno} from '../dist/barranquilla/entorno.js'
import {ribera} from '../dist/barranquilla/ribera.js'
import './barranquilla/prueba_sala.mjs'
const dir=new URL('../dist/barranquilla/datos/',import.meta.url)
globalThis.BAQ_DATOS=Object.fromEntries(readdirSync(dir).filter(s=>s.endsWith('.bin')).map(f=>[f.slice(0,-4),readFileSync(new URL(f,dir)).toString('base64')]))
const red=await cargar(()=>{})
delete globalThis.BAQ_DATOS
let total=0
for(const m of red.manzanas.values()){
 const lista=lotes(m);total+=lista.length
 for(const l of lista)assert.ok(l.w>0&&l.d>0&&l.h>0&&Number.isFinite(l.a)&&Number.isFinite(l.x+l.z))
}
assert.ok(total>300000&&red.segmentos.length>100000)
assert.ok(red.agua(4600,3700),'Magdalena')
function lienzo(){
 const c={width:390,height:390,clientWidth:900,clientHeight:620,replaceChildren(){},append(){}},grad={addColorStop(){}}
 const g=new Proxy({canvas:c,arc(x,y,r,a,b){
   assert.ok(r>=0&&[x,y,r,a,b].every(Number.isFinite),'Arco inválido en el mapa o en la textura')
  },createLinearGradient:()=>grad,createRadialGradient:()=>grad,createPattern:()=>grad,measureText:t=>({width:t.length*10}),
  createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)})},{get:(a,b)=>a[b]??(()=>{})})
 c.getContext=()=>g;return c
}
globalThis.document={createElement:lienzo}
const escena=new T.Scene(),cam=new T.PerspectiveCamera(),mundo=entorno(escena,red,0),trafico=crearTrafico(T,escena,red),rio=ribera(T,red)
escena.add(rio);mundo.hora(16)
const origen=red.inicio('ventana')
assert.equal(red.cerca(origen.x,origen.z).s.nombre,'Avenida Circunvalar')
const nodos=new Map()
document.querySelector=s=>{if(!nodos.has(s))nodos.set(s,lienzo());return nodos.get(s)}
document.querySelectorAll=()=>[]
const viajero={...origen,v:13,tipo:'auto',y:0},atlas=mapa(red,viajero,()=>{},()=>{})
atlas.actualizar(.25)
assert.equal(nodos.get('#calle').textContent,'Avenida Circunvalar')
atlas.fijar(red.inicio('estadio'));atlas.abrir();atlas.actualizar(.2)
assert.ok(atlas.ruta.length>5)
let rutas=0
for(const [id] of lugares){
 const p={...red.inicio(id),tipo:id==='pista'?'avion':'taxi',v:0,y:0,giro:0,salto:0,cabeceo:0,inclinacion:0}
 assert.ok(!red.agua(p.x,p.z),id+' en agua')
 if(ruta(red,origen,p).length)rutas++
 mundo.actualizar(p,cam,.016,true)
 trafico.actualizar(.016,p)
 assert.ok(!mundo.bloqueo(p.x,p.z,.7),'Inicio bloqueado: '+id)
 assert.ok(!rio.userData.bloqueo?.(p.x,p.z,.7),'Ribera bloqueada: '+id)
 for(let i=0;i<70;i++){
  trafico.actualizar(.016,p);rio.userData.actualizar(i/60,.3)
 }
 assert.ok(trafico.autos.some(a=>a.activo),id)
}
assert.equal(rutas,lugares.length)
for(const tipo of ['taxi','auto','bus','bici','moto','pie','avion']){
 const g=tipo==='pie'?crearPersona(T):crearVehiculo(T,tipo)
 g.userData.animar(1,1);const b=new T.Box3().setFromObject(g)
 assert.ok(!b.isEmpty()&&Number.isFinite(b.max.x+b.max.y+b.max.z))
 const origen=red.inicio(tipo==='avion'?'pista':'ventana')
 const p={...origen,tipo,v:0,y:0,giro:0,salto:0,cabeceo:0,inclinacion:0}
 mundo.actualizar(p,cam,0,true)
 const libre={choque:()=>false}
 for(let i=0;i<(tipo==='avion'?360:60);i++)mover(p,1/60,{KeyW:1},mundo,libre,()=>{})
 assert.ok(cercaDe(p,origen)>1,tipo+' no avanza')
 if(tipo==='avion')assert.ok(p.y>15,'No despegó')
}
mundo.hora(21)
escena.updateMatrixWorld()
escena.traverse(o=>{if(o.geometry){o.geometry.computeBoundingSphere();assert.ok(Number.isFinite(o.geometry.boundingSphere.radius))}})
console.log({total,rutas,segmentos:red.segmentos.length,barrios:red.base.barrios.length})
