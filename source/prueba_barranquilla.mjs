// Las pruebas no abren sockets ni descargan nada. Geometría real de Three, lienzo en memoria sin píxeles.
import {gunzipSync} from 'node:zlib'
import assert from 'node:assert/strict'
import {readFileSync,readdirSync} from 'node:fs'
import * as T from '../dist/three.module.min.js'
import {cargar,lugares,lotes,ruta,miradorLuna} from '../dist/barranquilla/geografia.js'
import {postales} from '../dist/barranquilla/postales.js'
import {servicio} from '../dist/barranquilla/pasajero.js'
import {carnaval} from '../dist/barranquilla/carnaval.js'
import {circuito} from '../dist/barranquilla/pruebaTiempo.js'
import {mapa} from '../dist/barranquilla/mapa.js'
import {mover,cercaDe} from '../dist/barranquilla/dinamica.js'
import {crearVehiculo,crearPersona} from '../dist/barranquilla/vehiculos.js'
import {crearTrafico} from '../dist/barranquilla/trafico.js'
import {entorno} from '../dist/barranquilla/entorno.js'
import {ribera} from '../dist/barranquilla/ribera.js'
import {probarPlantas} from './barranquilla/prueba_plantas.mjs'
import './barranquilla/prueba_partida.mjs'
import './barranquilla/prueba_sala.mjs'
import './barranquilla/prueba_tactil.mjs'
const dir=new URL('../dist/barranquilla/datos/',import.meta.url)
globalThis.BAQ_DATOS=Object.fromEntries(readdirSync(dir).filter(s=>s.endsWith('.bin')).map(f=>[f.slice(0,-4),readFileSync(new URL(f,dir)).toString('base64')]))
const red=await cargar(()=>{})
const previos=JSON.parse(gunzipSync(readFileSync(new URL('accesos.bin',dir))))
assert.equal(previos.length,1062)
assert.equal(red.sucursalesCalle.size,71)
assert.equal(red.accesos.size,1062+15)
for(const [id,,frente,,,clave] of previos){
 assert.equal(red.accesos.get(id).frente,frente)
 assert.equal(red.accesos.get(id).id,clave)
}
assert.equal(red.fotos.length,358)
assert.equal(red.fotos.filter(f=>f.autor==='kaartcam').length+red.secuencias.length,500)
const paginas=new Set(red.secuencias.map(f=>f.id))
for(const f of red.fotos){
 assert.ok(!paginas.has(f.id)&&f.autor&&f.fecha&&f.licencia&&f.ficha.startsWith('https://commons.wikimedia.org/'))
 paginas.add(f.id)
 assert.ok(red.cerca(f.x,f.z,1,220)||red.cerca(f.x,f.z,0,30),'Foto sin vía o sendero '+f.id)
 const bloque=await red.miniaturas(f.bloque)
 assert.ok(bloque[f.id]?.startsWith('data:image/jpeg;base64,/9j/'))
}
delete globalThis.BAQ_DATOS
let total=0
for(const m of red.manzanas.values()){
 const lista=lotes(m);total+=lista.length
 for(const l of lista)assert.ok(l.w>0&&l.d>0&&l.h>0&&Number.isFinite(l.a)&&Number.isFinite(l.x+l.z))
}
assert.ok(total>300000&&red.segmentos.length>100000)
assert.ok(red.agua(4600,3700),'Magdalena')
function lienzo(){
 const c={width:390,height:390,clientWidth:900,clientHeight:620,children:[],setAttribute(k,v){this[k]=v},get firstElementChild(){return this.children[0]},
  replaceChildren(){this.children.length=0},append(v){this.children.push(v)},querySelector(){return null},click(){this.onclick?.()}},grad={addColorStop(){}}
 const g=new Proxy({canvas:c,arc(x,y,r,a,b){
   assert.ok(r>=0&&[x,y,r,a,b].every(Number.isFinite),'Arco inválido en el mapa o en la textura')
  },createLinearGradient:()=>grad,createRadialGradient:()=>grad,createPattern:()=>grad,measureText:t=>({width:t.length*10}),
  createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)})},{get:(a,b)=>a[b]??(()=>{})})
 c.getContext=()=>g;return c
}
globalThis.document={createElement:lienzo}
const escena=new T.Scene(),cam=new T.PerspectiveCamera(),mundo=entorno(escena,red,0),trafico=crearTrafico(T,escena,red),rio=ribera(T,red)
escena.add(rio);red.bloqueoRibera=rio.userData.bloqueo;mundo.hora(16)
const origen=red.inicio('ventana')
assert.equal(red.cerca(origen.x,origen.z).s.nombre,'Avenida Circunvalar')
const nodos=new Map()
document.querySelector=s=>{if(!nodos.has(s))nodos.set(s,lienzo());return nodos.get(s)}
document.querySelectorAll=()=>[]
let destinoNorte,metaNorte
const viajero={...origen,v:13,tipo:'auto',y:0},atlas=mapa(red,viajero,v=>destinoNorte=v,v=>metaNorte=v)
atlas.actualizar(.25)
assert.equal(nodos.get('#calle').textContent,'Avenida Circunvalar')
atlas.fijar(red.inicio('estadio'));atlas.abrir();atlas.actualizar(.2)
assert.ok(atlas.ruta.length>5)
// Una pinza y la salida del primer dedo no seleccionan otro destino.
const mapaGrande=nodos.get('#atlas')
mapaGrande.setPointerCapture=()=>{}
const desde=nodos.get('#punto').textContent
for(const [type,pointerId,offsetX] of [['down',1,300],['down',2,560],['move',2,700],['up',1,300],['up',2,700]]){
 mapaGrande['onpointer'+type]({type:'pointer'+type,pointerId,offsetX,offsetY:230})
}
assert.equal(nodos.get('#punto').textContent,desde)
// El visor tiene que distinguir la vía de acceso de la ubicación del peatón.
const dom=id=>nodos.get('#'+id)
for(const [id,n] of [['semaforos',80],['paraderos',80],['huecos',9],['parques',338],['conjuntos',365],['norte',red.norte.size]]){
 dom(id).click()
 assert.equal(dom(id)['aria-pressed'],'true')
 assert.equal(dom('resultados').children.length,n)
 dom('viajar').click();dom('marcar').click()
 assert.ok(metaNorte&&Number.isFinite(metaNorte.x+metaNorte.z))
 if(id==='parques')assert.equal(metaNorte.x,destinoNorte.calle.x)
 assert.ok(dom('contrastar').href.startsWith('https://www.google.com/maps/@?api=1&map_action=pano&'))
}
const reemplazos=[...red.reemplazosNorte.values()].reduce((s,v)=>s+v.size,0)
console.log('Huellas sustituidas en el norte',reemplazos)
for(const b of dom('resultados').children){
 b.click();dom('viajar').click()
 const q=destinoNorte
 assert.ok(q.norte&&q.aPie&&Number.isFinite(q.x+q.z+q.a+q.elevacion),q.id)
 const p={...q,tipo:'pie',v:0,y:0,giro:0,salto:0,cabeceo:0,inclinacion:0}
 mundo.actualizar(p,cam,.016,true)
 assert.ok(!mundo.bloqueo(q.x,q.z,.38,0,'pie'),'Llegada bloqueada '+q.id)
}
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
 // La pista del aeropuerto no es una calle para el tráfico general.
 if(id!=='pista')assert.ok(trafico.autos.some(a=>a.activo),id)
 assert.ok(trafico.autos.every(a=>!a.activo||!a.s.privado&&!a.s.interno),'Acceso del tráfico en '+id)
}
assert.equal(rutas,lugares.length)
for(const [x,z] of [[miradorLuna.x,miradorLuna.z],[376.89,-2593.21],[2480,2211],[-5352.19,-3841.63]]){
 mundo.actualizar({x,z,y:0},cam,.016,true)
 assert.ok(!mundo.bloqueo(x,z,.7),'Inicio a pie bloqueado en '+x)
}
assert.ok(mundo.bloqueo(-3019,-1457,.6),'Buenavista I')
assert.ok(mundo.bloqueo(-3119.1,-1513.6,.6),'Buenavista II')
assert.ok(!mundo.bloqueo(-3047.3,-1522.6,1,0),'Paso bajo el puente')
assert.ok(mundo.bloqueo(-3047.3,-1522.6,1,10),'Puente comercial')
assert.ok(mundo.bloqueo(-3060,-1720,.6,12),'Mallplaza · pisos superiores')
assert.ok(mundo.bloqueo(-3100,-1725,.6),'Mallplaza · fuera de El Mercado')
assert.ok(!mundo.bloqueo(-3060,-1720,.6),'Mallplaza · circulación frente a las mesas')
assert.ok(!mundo.bloqueo(-3070,-1644,1),'Calzada bajo la pasarela de la 53')
assert.ok(mundo.bloqueo(-3070,-1644,1,11),'Puente peatonal de la 53')
assert.ok(mundo.bloqueo(-2259.6,-1025.5,.6),'Viva')
assert.ok(mundo.bloqueo(1248,1157.7,.6),'Portal del Prado')
const visitas=new Map(mundo.interiores)
visitas.set('malecon',rio.userData)
assert.equal(visitas.size,9)
for(const [id,v] of visitas){
 const p={...v.interior,tipo:'pie',v:0,y:0,salto:0}
 mundo.actualizar(p,cam,0,true)
 // Una vía libre a ras de piso no garantiza una cámara despejada.
 escena.updateMatrixWorld(true)
 const lente=new T.Vector3(p.x,1.6+(v.suelo?.(p.x,p.z)||0),p.z)
 const dir=new T.Vector3(Math.sin(p.a),.05-(p.elevacion??-.14),-Math.cos(p.a)).normalize()
 const rayo=new T.Raycaster(lente,dir,.14,1.85),objetos=[]
 escena.traverseVisible(o=>{if(o.isMesh)objetos.push(o)})
 const obstaculos=rayo.intersectObjects(objetos,false)
 assert.equal(obstaculos.length,0,'Vista obstruida en '+id+' por '+obstaculos[0]?.object.name)
 assert.ok(v.dentro(p.x,p.z),'Visitante fuera del interior de '+id)
 assert.ok(!mundo.bloqueo(p.x,p.z,.7),'Acceso de '+id)
 for(let j=0;j<40;j++)mover(p,1/65,{KeyW:1},mundo,{choque:()=>false},()=>{})
 assert.ok(cercaDe(p,v.interior)>1.9,'Paso frente al visitante en '+id)
}
// Desde la plaza del Malecón, marcha recta bajo el hocico hacia la primera galería.
const paseo={x:376.89,z:-2593.21,a:2.067,v:0,y:0,salto:0,tipo:'pie'}
mundo.actualizar(paseo,cam,0,true)
for(let i=0;i<990&&!rio.userData.dentro(paseo.x,paseo.z);i++)
 mover(paseo,1/65,{KeyW:1},mundo,{choque:()=>false},()=>{})
assert.ok(rio.userData.dentro(paseo.x,paseo.z),'Acceso desde el Gran Malecón')
assert.ok(rio.userData.suelo(paseo.x,paseo.z)>1.4)
const perfil={dinero:0},fotos=postales(red,perfil,()=>{})
for(const [id] of lugares){
 const q={...red.inicio(id),y:0}
 assert.equal(fotos.lugar(q)?.id,id)
 assert.ok(fotos.tomar(q,lienzo(),'17:30').nueva)
 assert.ok(!fotos.tomar(q,lienzo(),'17:30').nueva)
}
assert.equal(perfil.dinero,2500*lugares.length)
const bus=servicio(red),pasajero={}
assert.equal(new Set(bus.paradas.map(q=>q.n)).size,15)
assert.equal(bus.paradas.length,28)
bus.abordar(0,pasajero)
const paradas=new Set()
for(let t=0;t<2600;t+=.25){
 bus.actualizar(.25,pasajero)
 assert.ok(Number.isFinite(pasajero.a)&&pasajero.v>=0&&pasajero.v<15)
 if(bus.espera>0){
  assert.equal(pasajero.v,0)
  paradas.add(bus.indice)
  if(bus.indice===0&&paradas.size===28)break
 }
}
assert.equal(bus.indice,0);assert.equal(paradas.size,28);bus.bajar()
const carrera=circuito(red),fiesta=carnaval(T,red,carrera.puntos)
escena.add(fiesta);carrera.iniciar()
assert.ok(!carrera.avanzar(carrera.puntos[0],1),'Debe respetar la cuenta atrás')
assert.ok(!carrera.avanzar(carrera.puntos[4],2),'No se puede saltar una puerta')
for(const [i,q] of carrera.puntos.entries()){
 assert.equal(carrera.indice,i)
 assert.equal(red.cerca(q.x,q.z,2,6).s.nombre,'Vía 40')
 mundo.actualizar({x:q.x,y:0,z:q.z},cam,.016,true)
 assert.ok(!mundo.bloqueo(q.x,q.z,1),'Puerta bloqueada '+i)
 assert.ok(carrera.avanzar(q,10))
 fiesta.userData.actualizar(i*10,i+1)
}
assert.ok(!carrera.activo&&carrera.enMeta)
// El centro transitable entre cada par de puertas también debe quedar libre.
const via40=ruta(red,carrera.salida,carrera.puntos.at(-1))
for(let i=1;i<via40.length;i++){
 const a=via40[i-1],b=via40[i],d=cercaDe(a,b)
 mundo.actualizar({x:a.x,y:0,z:a.z},cam,0,true)
 for(let u=0;u<d;u+=2)assert.ok(!mundo.bloqueo(a.x+(b.x-a.x)*u/d,a.z+(b.z-a.z)*u/d,1),'Vía 40 obstruida')
}
assert.ok(mundo.bloqueo(4770,5493,1))
assert.ok(!mundo.bloqueo(4770,5500,1))
assert.ok(mundo.bloqueo(4770,5507,1))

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
fiesta.userData.liberar()
console.log({total,rutas,paradas:paradas.size,puertas:carrera.indice,segmentos:red.segmentos.length,barrios:red.base.barrios.length})

probarPlantas(red,mundo,T,cam)
