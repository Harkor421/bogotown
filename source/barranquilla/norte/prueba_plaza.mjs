// Prueba de la capa de conjuntos y parques con las mallas reales y el terreno activado.
// No se abre un navegador. El lienzo solo permite generar atlas y rótulos en memoria.
import assert from 'node:assert/strict'
import {readdirSync,readFileSync,writeFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../../../dist/three.module.min.js'
import {cargar,limites,lotes,celdas} from '../../../dist/barranquilla/geografia.js'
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
import {pisoPlaza,dentroPlaza} from '../../../dist/barranquilla/plazaParque.js'
import {enlacePanorama} from '../../../dist/barranquilla/callejero.js'
import {ocupaEdificio} from '../../../dist/barranquilla/retranqueos.js'
const {sin,cos,atan2,abs,hypot}=Math
const a=atan2(-.8344,-.551),p=(u,v)=>[-2864.1+cos(a)*u+sin(a)*v,-1746-sin(a)*u+cos(a)*v]
const cache=new Map()
function libre(x,z,r=.71){
 if(red.agua(x,z)||red.sectores.bloqueo(x,z,r,0,'pie'))return false
 let choca=false
 celdas(x,z,144,k=>{
  if(!cache.has(k))cache.set(k,lotes(red.manzanas.get(k)))
  for(const b of cache.get(k)){
   if(abs(b.x-x)>Math.max(b.w,b.d)+r||abs(b.z-z)>Math.max(b.w,b.d)+r)continue
   if(b.huella?ocupaEdificio(b,x,z,r,0):abs((x-b.x)*cos(b.a)-(z-b.z)*sin(b.a))<b.w*.5+r&&abs((x-b.x)*sin(b.a)+(z-b.z)*cos(b.a))<b.d*.5+r){choca=true;break}
  }
 })
 return !choca
}
let h
for(let i=0;i<=600;i++){
 const [x,z]=p(85.55,19-i*.08)
 assert.ok(libre(x,z),'Ingreso obstruido en '+[x,z])
 const y=cota(x,z)+pisoPlaza(x,z)
 if(i)assert.ok(abs(y-h)<.18,'Salto en el piso a '+[x,z])
 h=y
}
assert.ok(!dentroPlaza(...p(85.55,1)))
assert.ok(dentroPlaza(...p(85.55,-10))&&dentroPlaza(...p(86,-26.1)))
assert.ok(red.sectores.bloqueo(...p(85.55,-10),.98,0,'auto'))
assert.ok(!libre(...p(100,-9)))
assert.ok(!libre(...p(85,-38)))
let cantidad=0
for(let i=-13;i<=-11;i++)for(let j=-8;j<=-6;j++){
 const g=red.sectores.crear(i,j,true)
 g?.traverse(o=>{
  if(o.isInstancedMesh){
   assert.ok(o.instanceMatrix.array.every(Number.isFinite))
   if(o.name.startsWith('Parqueo'))cantidad+=o.count
  }
 })
}
assert.ok(cantidad>=17)
const puntos=[...red.norte.values()].slice(0,6)
if(process.argv.includes('--vistas'))console.log(JSON.stringify(puntos.map(({id,n,dir:d,x,z,a})=>({id,n,d,calle:enlacePanorama(x,z,a)}))))
for(const q of puntos)assert.ok(libre(q.x,q.z),q.id)
const grupo=red.gruposMovilidad
assert.equal(grupo.paraderos.length,650)
assert.equal(grupo.semaforos.length,674)
assert.equal(grupo.huecos.length,9)
const errores=[],ajustes={}
for(const q of red.movilidad.values()){
 assert.ok(Number.isFinite(q.x+q.z+q.a))
 const [X,Z]=q.origen
 if(!libre(X,Z)){
  const {x:u,z:v}=q.marca
  const rumbo=atan2(u-X,Z-v)
  for(const a of [0,-.23,.23,-.48,.48,-.79,.79,-1.1,1.1,-1.5,1.5]){
   for(const f of [.83,1,.66,.51,1.23]){
    const r=f*hypot(X-u,Z-v)
    const x=+(u-r*sin(a+rumbo)).toFixed(2),z=+(v+r*cos(a+rumbo)).toFixed(2)
    if(libre(x,z)&&libre((x+u)*.5,(z+v)*.5,.21)){ajustes[q.id]=[x,z];break}
   }
   if(ajustes[q.id])break
  }
  if(!ajustes[q.id])errores.push(q.id)
 }
 if(!process.argv.includes('--exportar'))assert.ok(libre(q.x,q.z),q.id)
}
if(!process.argv.includes('--vistas')){
 console.log('Ingreso de 48 metros a pie, parqueaderos comprobados. Cruces de la 99',grupo.semaforos.filter(q=>q.n.includes('Calle 99')&&q.n.includes('53')).map(q=>q.id))
 console.log('Puntos de llegada a revisar',errores.length,errores.slice(0,12))
}

assert.deepEqual(errores,[])
const cambio='// Cámaras desplazadas para evitar obstáculos. Generado por prueba_plaza.mjs --exportar.\nexport const ajustesVista='+JSON.stringify(ajustes,null,1)+'\n'
const destino=new URL('../ajustesVista.js',dir)
if(process.argv.includes('--exportar'))writeFileSync(destino,cambio)
else assert.equal(readFileSync(destino,'utf8'),cambio)
