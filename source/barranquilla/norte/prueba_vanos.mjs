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
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
import {crearFachadas} from '../../../dist/barranquilla/fachadas.js'
import {detalleRiomar} from '../../../dist/barranquilla/casasRiomar.js'
import {inventarioNorte} from '../../../dist/barranquilla/inventarioNorte.js'
import {vanosInventario} from '../../../dist/barranquilla/vanosInventario.js'
import {vanosNorte} from '../../../dist/barranquilla/vanosNorte.js'
import {codigo,visita,edificioEn} from '../../../dist/barranquilla/visita.js'
// La cara que queda en el plano, más los fondos de las ventanas,
// debe completar la superficie de cada piso sin huecos ni solapamiento.
for(const id of [22,23,24,25,26,28,30]){
 for(const n of [1,5,12]){
  const l=21.73,entre=3.12,caras=[]
  assert.ok(vanosNorte(id,l,0,entre,n,3,0xffffff,(...p)=>caras.push(p)))
  let area=0,fondos=0
  for(const p of caras){
   assert.ok(p.every(Number.isFinite))
   if(p[9]!==id&&!(id===28&&p[9]===26))continue
   assert.ok(p[3]>0&&p[7]>0)
   assert.ok(Math.abs((p[0]+l*.5)/(l/3)-p[14])<1e-6)
   assert.ok(Math.abs(p[1]/entre-p[15])<1e-6)
   area+=p[3]*p[7]
   if(p[2]<0)fondos++
  }
  assert.ok(Math.abs(area-l*entre*n)<.00001)
  assert.equal(fondos,n*3*(id===24||id===25?2:1))
 }
}
const modelo=crearFachadas(T),quienes=new Map(inventarioNorte(red).map(q=>[q.id,q]))
const total={},muestras=[],ids=[],accesos=new Set(),bajas=new Set(),porSector={}
let casos=0,extras=0,maximo=0
for(const [k,m] of red.manzanas){
 if(!m.barrioNorte)continue
 for(const b of lotes(m)){
  if(!b.relieveNorte||red.modeloNorte(b))continue
  const q=quienes.get(codigo(k,b))
  assert.ok(q&&!q.modelo)
  if(b.portalNorte){
   const v=visita(red,q.id),r=red.sectores.en(b.x,b.z)
   assert.equal(v.n,r.n)
   assert.ok(!red.sectores.bloqueo(v.x,v.z,.5,0,'pie'),v.n)
   assert.equal(v.x,r.x)
   assert.equal(v.z,r.z)
   assert.ok(Math.cos(v.a-Math.atan2(b.x-r.x,r.z-b.z))>.79,v.n)
   accesos.add(v.n)
   // La entrada de cada edificio que aún usa el generador debe quedar libre.
   if(r.puerta){
    assert.ok(v.norte&&v.n===r.n)
    for(let f=.04;f<1;f+=.04){
     const x=v.x+(r.puerta.x-v.x)*f,z=v.z+(r.puerta.z-v.z)*f
     assert.ok(red.despejarNorte(Math.floor(x/256)*1000+Math.floor(z/256),x,z))
    }
   }
  }
  function ver(detalle,activo){
   const g=modelo.crear([{...b,relieveNorte:activo}],detalle)
   if(g.userData.bajasNorte){
    assert.equal(g.userData.bajasNorte,1)
    assert.ok(detalle&&b.bajaNorte&&!b.ficha?.nombre&&!b.censo&&!b.especial&&!b.oficina&&!b.sucursal&&!b.ficha?.giro)
    assert.ok(b.tipo==='casa'||activo&&b.tipo==='edificio')
    if(activo){
     bajas.add(b.osm??'c'+b.catastro)
     const zona=b.bajaNorte+' · '+b.tipo
     porSector[zona]=(porSector[zona]||0)+1
    }
   }
   let n=0
   for(const h of g.children){
    if(h.name!=='Barranquilla · edificios')continue
    for(const t of Object.values(h.geometry.attributes))assert.ok(t.array.every(Number.isFinite),q.id)
    n+=h.geometry.index.count/3
    h.geometry.dispose()
   }
   return n
  }
  const mas=ver(true,true)-ver(true,false)
  assert.ok(mas>=0&&mas<2400,q.id+' '+mas)
  if(mas||bajas.has(b.osm??'c'+b.catastro)){
   casos++;ids.push(q.id)
   total[q.barrio]=(total[q.barrio]||0)+1
   if(b.tipo==='torre')muestras.push([q.id,mas])
   extras+=mas
   maximo=Math.max(maximo,mas)
   assert.equal(ver(false,true),ver(false,false),q.id)
  }
 }
}
modelo.liberar()
console.log('Frentes bajos dibujados por tipo',bajas.size,porSector)
for(const id of [683777933,751630053])assert.ok(bajas.has(id)||[...quienes.values()].some(q=>q.id.endsWith('_'+id)&&q.modelo),id)
// Un modelo propio sustituye el relieve automático de esa misma huella.
// Conservar la cobertura conjunta y comprobar cada transición en el archivo
// de referencia, incluso al regenerarlo.
const conModelo=new Set([...quienes.values()].filter(q=>q.modelo).map(q=>q.id))
const cubiertas=new Set([...ids,...conModelo])
assert.equal(cubiertas.size,casos+conModelo.size)
assert.ok(cubiertas.size>=1727,'Pérdida de cobertura de fachadas')
for(const id of vanosInventario)assert.ok(cubiertas.has(id),id+' sin relevo')
assert.ok(conModelo.has('osm_-10006_675028707'))
// Mykonos tiene ahora portería y malla propias. No debe sumarse a las genéricas.
assert.ok(!accesos.has('Mykonos'))
const torre=quienes.get('osm_-14005_751540777')
assert.equal(torre.modelo,'villa-mykonos')
assert.equal(torre.pisos,11)
assert.equal(quienes.get('osm_-14005_751540776').pisos,11)
for(const id of ['villa-mykonos','villa-mykonos-49d','villa-skorpio-49d']){
 const v=red.norte.get(id)
 assert.ok(v.norte&&v.fuente.startsWith('https://')&&Number.isFinite(v.a+v.x+v.z))
 assert.ok(!red.sectores.bloqueo(v.x,v.z,.51,0,'pie'),id)
}
const acceso=red.residencias.get('residencia-1002707837')
assert.equal(acceso.tramo.s.nombre,'Carrera 49C')
assert.equal(acceso.x,red.norte.get('villa-mykonos').x)
assert.equal(acceso.z,red.norte.get('villa-mykonos').z)
console.log('Accesos desde la calle del conjunto',accesos.size,[...accesos])
console.log('Huellas con profundidad adicional',casos,total)
console.log('Triángulos adicionales en toda la zona',extras,'máximo por planta',maximo)
console.log('Ejemplos de torres',muestras.sort((a,b)=>b[1]-a[1]).slice(0,5))

// Esta tabla solo la necesita el catálogo, no el recorrido del juego.
import {writeFileSync} from 'node:fs'
const salida=new URL('../../../dist/barranquilla/vanosInventario.js',import.meta.url)
const contenido='// Generado con prueba_vanos.mjs --actualizar. Sin verificación fotográfica individual.\nexport const vanosInventario=new Set([\n'+ids.sort().map(k=>' '+JSON.stringify(k)).join(',\n')+'\n])\n'
assert.equal(new Set(ids).size,ids.length)
if(process.argv.includes('--actualizar'))writeFileSync(salida,contenido)
else assert.equal(readFileSync(salida,'utf8'),contenido)
const porId=id=>[...quienes.values()].find(b=>b.id.endsWith('_'+id))
assert.equal(porId(1002707833).pisos,5)
assert.equal(porId(751540777).direccion,'Carrera 49C #99-106')
assert.equal(porId(1342572763).pisos,4)
assert.ok([...quienes.values()].filter(b=>b.nombre==='Unidad Residencial Bahamas').length>=2)

import {vistasPatio} from '../../../dist/barranquilla/vistasPatio.js'
const cache=new Map()
for(const clave of Object.keys(vistasPatio)){
 const q=quienes.get(clave),k=Number(clave.split('_')[1])
 if(!cache.has(k))cache.set(k,lotes(red.manzanas.get(k)))
 const b=cache.get(k).find(p=>codigo(k,p)===clave)
 // El punto seleccionado debe estar dentro de la planta, incluso si tiene forma de L.
 const p=b.huella
 let vista
 for(let i=0;i<p.length&&!vista;i+=2){
  for(const t of [0,.33,.67,.95]){
   const x=b.x*(1-t)+p[i]*t,z=b.z*(1-t)+p[i+1]*t
   if(!ocupa(p,x,z,0))continue
   const elegida=edificioEn(red,cache,x,z)
   if(elegida?.fachada?.id==='patio_'+clave){vista=elegida;break}
  }
 }
 assert.ok(vista?.aerea&&vista.exterior.id===q.modelo,clave)
 assert.equal(vista.fachada.aPie,true)
}
console.log('Vistas interiores seleccionables en el mapa',Object.keys(vistasPatio).length)
