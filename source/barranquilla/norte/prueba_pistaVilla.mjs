import assert from 'node:assert/strict'
import {readdirSync,readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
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
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
import {pistaVilla,puntoPista,interior,exterior,recta} from '../../../dist/barranquilla/pistaVillaTerreno.js'
import {villaPista} from '../../../dist/barranquilla/villaPista.js'

const [X,Z]=pistaVilla,y=cota(X,Z)
assert.ok(y>70&&y<80)
assert.ok(Math.abs(2*recta+2*Math.PI*interior-200)<1e-9)
assert.equal(exterior-interior,6)
for(const r of [0,interior,interior+3,exterior,exterior+.37]){
 for(const s of [-1,1])for(let j=0;j<512;j++){
  const a=Math.PI*(j/511-.5)
  const curva=puntoPista(s*(recta/2+r*Math.cos(a)),r*Math.sin(a))
  const lado=puntoPista(recta*(j/511-.5),s*r)
  for(const p of [curva,lado])assert.ok(Math.abs(cota(...p)-y)<.001,'La rasante corta la pista')
 }
}
// Recorrer los ejes reales a intervalos de medio metro y medir la pendiente
// en el metro siguiente, incluido el empalme con las vías sin nivelar.
const muestras=[0,0],pendientes=[0,0]
for(const s of red.segmentos){
 if(Math.hypot(s.a.x+3471,s.a.z+1175)>90+s.l)continue
 const k=s.clase?1:0
 for(let t=0;t<s.l;t+=.5){
  const x=s.a.x+t*s.dx,z=s.a.z+t*s.dz
  if(Math.hypot(x+3471,z+1175)>90)continue
  pendientes[k]=Math.max(pendientes[k],Math.abs(cota(x+s.dx,z+s.dz)-cota(x,z)))
  muestras[k]++
 }
}
assert.ok(muestras.every(x=>x>100))
assert.ok(pendientes[0]<.091&&pendientes[1]<.1,'Cambió el perfil de acceso al parque')

const predios=lotes(red.manzanas.get(-14005))
const casa=predios.find(p=>p.osm===751602074)
const agua=puntoPista(-13.02,-31.371)
assert.ok(ocupa(casa.parcela,...agua,.13))
assert.ok(!ocupa(casa.huella,...agua,.13),'La piscina quedó encerrada en la casa')
for(let j=1;j<4;j++){
 const q=villaPista[j]
 const dentro=predios.filter(p=>p.huella&&ocupa(p.huella,...q.ocultar[0],0))
 assert.deepEqual(dentro.map(p=>p.osm),[751602073+j])
}
const cierre=villaPista[0].solidos
for(const s of [-1,1]){
 assert.ok(cierre.some(p=>ocupa(p,...puntoPista(0,s*(exterior+.26)),.24)))
 assert.ok(!cierre.some(p=>ocupa(p,...puntoPista(s*(recta/2+exterior+.26),0),.48)))
}
for(const q of villaPista)assert.ok(!cierre.some(p=>ocupa(p,q.x,q.z,.51)))

for(const detalle of [false,true]){
 const d=tallerUrbano(-14,-5,detalle)
 for(const q of villaPista)q.dibujar(d)
 const grupo=d.terminar()
 const pista=grupo.getObjectByName('Óvalo Alex Cujavante')
 assert.ok(pista.material.map?.isCanvasTexture)
 assert.ok(pista.geometry.getAttribute('normal').getY(0)>.999)
 assert.ok(grupo.getObjectByName('Tensomembrana de la tribuna')?.castShadow)
 assert.equal(!!grupo.getObjectByName('Piso de galería'),detalle)
 let n=0
 for(const o of grupo.children){
  assert.ok(o.geometry.getAttribute('position').array.every(Number.isFinite))
  if(!o.isInstancedMesh)continue
  assert.ok(o.instanceMatrix.array.every(Number.isFinite))
  n+=o.count
 }
 assert.ok(n<(detalle?4700:1800))
 console.log('Patinódromo y tres exteriores',detalle?'cerca':'lejos',n,'instancias')
}
console.log('Pendientes máximas por metro en senderos y calzadas',pendientes)
