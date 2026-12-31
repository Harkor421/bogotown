import assert from 'node:assert/strict'
import {readdirSync,readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {cargar} from '../../../dist/barranquilla/geografia.js'
import {instalarTerreno} from '../../../dist/barranquilla/terreno.js'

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
import {inventarioNorte,zonas} from '../../../dist/barranquilla/inventarioNorte.js'
import {writeFileSync} from 'node:fs'
import {indiciosNorte} from '../../../dist/barranquilla/indiciosNorte.js'
import {admite,csvInventario,evidencia} from '../../../dist/barranquilla/evidenciaNorte.js'
// El ojo se guarda en el orden X, altura local, Z. Un intercambio de
// las últimas dos coordenadas deja al visitante mirando fuera de la ciudad.
const tomas=new Set()
for(const q of red.norte.values())for(const t of q.perspectivas||[]){
 const id=q.id+' / '+t.vista
 assert.ok(!tomas.has(id)&&t.vista&&t.nombre,id)
 tomas.add(id)
 const [u,v]=t.origen,[x,h,z]=t.ojo
 assert.ok([u,v,x,h,z,t.rumbo,t.inclinacion].every(Number.isFinite),id)
 assert.ok(h>0&&h<160&&Math.hypot(x-u,z-v)<120&&Math.hypot(x-q.x,z-q.z)<q.radio,id)
 assert.ok(Math.abs(t.inclinacion)<1.4&&(!t.campo||(t.campo>=30&&t.campo<=95)),id)
}
assert.ok(tomas.has('villa-petropolis / cubiertas')&&tomas.has('villa-elisa / terraza'))
const torre19=red.norte.get('villa-tower19')
assert.deepEqual(torre19.perspectivas.map(t=>t.vista),['fachada','portal'])
// Proyectar los extremos de puerta y rótulo para las dos orientaciones.
const portal19=torre19.perspectivas[1]
for(const aspecto of [360/800,390/844,844/390,16/9]){
 const t=portal19
 const angulo=Math.max(t.campo+12*Math.max(0,1-aspecto),Math.min(105,360/Math.PI*Math.atan(t.encuadre/aspecto)))
 const [x,y,z]=t.ojo,dx=x-t.origen[0],dz=z-t.origen[1],a=-t.rumbo
 const u=dx*Math.cos(a)-dz*Math.sin(a),v=dx*Math.sin(a)+dz*Math.cos(a)
 const limite=Math.tan(angulo*Math.PI/360)*aspecto
 for(const [px,py,pz] of [[.671,3.32,7.43],[1.61,.584,7.32],[8.78,2.18,7.75],[1.61,4.02,7.34]]){
  const prof=(v-pz)*Math.cos(t.inclinacion)-(py-y)*Math.sin(t.inclinacion)
  assert.ok(prof>0&&Math.abs(px-u)/prof<limite,'Portal de Tower 19 · ancho '+aspecto)
 }
}
const plantas=inventarioNorte(red,true)
const indicios=indiciosNorte(red,plantas)
const casas=plantas.map(({huella,...q})=>q)
// No heredar las plantas del edificio en el antejardín de la 59B.
for(const [id,n,conteo] of [['villa-santoral',44,[0,2,26,16]],['villa-castelo',27,[0,2,8,17]]]){
 const grupo=casas.filter(q=>q.modelo===id),q=red.norte.get(id)
 assert.equal(grupo.length,n)
 assert.equal(Object.keys(q.medidasPorHuella).length,n)
 const niveles=[0,0,0,0]
 for(const b of grupo){
  const osm=b.id.split('_').pop()
  const m=q.medidasPorHuella[osm]
  assert.ok(m&&m[0]>3&&m[0]<11.3,osm)
  assert.equal(b.alto,+m[0].toFixed(2))
  assert.equal(b.pisos,m[2])
  niveles[b.pisos]++
 }
 assert.deepEqual(niveles,conteo)
}
{
 const jardin=casas.find(q=>q.id==='osm_-6005_696668456')
 assert.deepEqual([jardin.modelo,jardin.tipo,jardin.pisos,jardin.alto,jardin.nombre],['riomar-patio-114','antejardín',0,0,'Antejardín de la 59'])
 const q=red.norte.get(jardin.modelo)
 assert.equal(q.solidos.length,9)
 assert.ok(!red.solidosNorte(-1404.3,-1243.9,.23,0))
 for(const s of q.solidos){
  const x=(s[0]+s[4])/2,z=(s[1]+s[5])/2
  assert.ok(red.solidosNorte(x,z,.12,0),'Límite del patio de la 59')
 }
}
const patio59=casas.find(q=>q.id==='osm_-7006_675003474')
assert.deepEqual([patio59.modelo,patio59.tipo,patio59.pisos,patio59.alto],['riomar-59b-156','antejardín',0,0])
const frente59=casas.find(q=>q.id==='osm_-7006_674747724')
assert.deepEqual([frente59.pisos,frente59.alto],[2,8.93])
const castillaNorte=plantas.filter(q=>['villa-98b-bloques','villa-castilla-vieja','villa-castilla-cubiertas'].includes(q.modelo))
assert.equal(castillaNorte.length,25)
assert.equal(castillaNorte.find(q=>q.id.endsWith('_751607590'))?.pisos,2)
assert.equal(castillaNorte.find(q=>q.id.endsWith('_751607553'))?.pisos,1)
assert.ok(!castillaNorte.some(q=>q.id.endsWith('_751607568')))
const piscinaSantillana=casas.find(q=>q.id==='cat_-11007_32378')
assert.equal(piscinaSantillana.modelo,'buena-santillana-piscina')
assert.equal(piscinaSantillana.pisos,0)
const encanto=casas.filter(q=>q.modelo==='riomar-encanto')
assert.equal(encanto.length,21)
assert.equal(encanto.filter(q=>q.alto===18.12&&q.pisos===6).length,20)
assert.equal(encanto.find(q=>q.id==='osm_-10006_675467258')?.pisos,1)
for(const [nombre,altura] of [['ghl-collection',43.59],['ghl-barranquilla',42.48]]){
 const hotel=casas.find(q=>q.modelo===nombre)
 assert.equal(hotel.alto,altura)
}
assert.ok(tomas.has('villa-santoral / piscina')&&tomas.has('villa-santoral / cubiertas')&&tomas.has('villa-castelo / arcos'))
const selectBali=casas.filter(q=>q.modelo.startsWith('palmas-')&&['select','bali','interior','largo'].includes(q.modelo.slice(7)))
assert.equal(selectBali.length,7)
for(const [id,alto,pisos,nivel] of [[682888723,61.31,18,'frente'],[674921339,61.31,18,'detalle'],[674921345,49.92,16,'detalle'],[674921342,49.92,16,'detalle'],[674921343,49.92,16,'conjunto'],[683336619,16,0,'planta'],[674921341,3.33,0,'planta']]){
 const q=selectBali.find(t=>t.id.endsWith('_'+id))
 assert.deepEqual([q.alto,q.pisos,evidencia(q).nivel],[alto,pisos,nivel])
}
const river=casas.filter(q=>q.modelo.startsWith('buena-river-'))
assert.deepEqual(river.map(q=>evidencia(q).nivel).sort(),['detalle','planta','planta','planta','proyecto','proyecto'])
assert.ok(river.filter(q=>q.modelo.includes('palms')).every(q=>q.alto===28.04&&q.pisos===9))
assert.equal(red.residencias.get('residencia-1155645879').n,'River Palms')
for(const [lista,codigo,placa] of [[[1301849682,1301849683,1301849684,1301849685],-6499100,'Carrera 64 #99-100'],[[1301849681,679342346,1301849680,696277615],696277613,'Carrera 65 #99-109']]){
 for(const id of lista){
  const q=casas.find(x=>x.id.endsWith('_'+id))
  assert.equal(red.sectores.en(q.x,q.z)?.residencia,codigo,id+' · recinto')
  assert.equal(q.direccion,placa,id+' · dirección')
  assert.equal(q.pisos,10)
 }
}
assert.equal(red.sectores.en(-2772,-2159)?.residencia,undefined)
assert.ok(red.solidosNorte(-2772,-2166,.23,0))
const vallarta=casas.filter(q=>q.modelo==='palmas-vallarta')
assert.equal(vallarta.length,4)
assert.deepEqual(vallarta.map(q=>q.alto).sort(),[28.84,29.24,31.65,32.69])
assert.ok(vallarta.every(q=>q.pisos===8))
assert.equal(vallarta.filter(q=>admite({...q,ref:evidencia(q)},'fotos')).length,3)
const anteriores65=[{osm:679342348},{osm:679342349}],vecina65={osm:1301849681}
assert.deepEqual(red.lotesConColision(-11009,[...anteriores65,vecina65]),[vecina65])
assert.deepEqual(red.lotesConColision(-1000009,[vecina65]),[vecina65])
const patio65=red.norte.get('palmas-garden-pabellones')
assert.ok(!red.solidosNorte(patio65.x,patio65.z,.48,0))
for(const p of patio65.solidos){
 const x=(p[0]+p[4])/2,z=(p[1]+p[5])/2
 assert.ok(red.solidosNorte(x,z,.14,0))
}
const revisadas=casas.filter(q=>q.modelo==='villa-quintas-bellavista'&&evidencia(q).nivel==='detalle')
assert.equal(revisadas.length,14)
assert.deepEqual(revisadas.filter(q=>evidencia(q).nota.includes('hilera frente a la piscina')).map(q=>+q.id.split('_').pop()).sort(),[751913416,751913417,751913418,751913419])
assert.deepEqual(revisadas.filter(q=>evidencia(q).nota.startsWith('Cubierta identificada')).map(q=>+q.id.split('_').pop()).sort(),[751946937,751946938,751946939,751946940,751946947,751946948,751946955,753677981])
assert.equal(casas.filter(q=>q.barrio==='Palmas Del Rio'&&!q.modelo).length,0)
const fila49=casas.filter(q=>q.modelo==='villa-hilera-49c')
assert.equal(fila49.length,14)
assert.deepEqual([751540775,751540762].map(n=>evidencia(fila49.find(q=>q.id.endsWith('_'+n))).nivel),['detalle','conjunto'])
assert.equal(fila49.filter(q=>evidencia(q).nivel==='indirecta').length,12)
const claves=new Set()
for(const q of casas){
 const indicio=indicios.get(q.id)
 assert.equal(admite({indicio},'catastro'),!!indicio)
 if(!indicio)continue
 assert.ok(!q.modelo&&!q.direccion,q.id)
 assert.ok(indicio.separacion>=0&&indicio.separacion<=9)
 assert.ok(indicio.enlace.includes('viewpoint=')&&!indicio.enlace.includes('NaN'))
 assert.ok(!claves.has(indicio.clave))
 claves.add(indicio.clave)
 assert.ok(csvInventario([{...q,indicio}],'./').includes(indicio.n))
}
assert.equal(casas.find(q=>q.modelo==='villa-baskonia')?.id,'osm_-13005_674131142')
assert.equal(casas.find(q=>q.id==='osm_-13005_683777932')?.modelo,'villa-vecina-74')
console.log('Puntos cercanos de Catastro pendientes de confirmar',indicios.size)
for(const barrio of zonas){
 const grupo=casas.filter(q=>q.barrio===barrio)
 if(barrio==='Palmas Del Rio'){
  assert.equal(grupo.length,36,barrio)
  assert.equal(grupo.filter(q=>['buena-palmetto','buena-portobelo','buena-murano','buena-allegro'].includes(q.modelo)).length,9)
 }else assert.ok(grupo.length>150,barrio)
 console.log(barrio,grupo.length,'con nombre asociado',grupo.filter(q=>q.nombre).length,'con modelo del norte',grupo.filter(q=>q.modelo).length)
}
for(const q of casas){
 assert.ok(Number.isFinite(q.alto+q.x+q.z)&&!q.enlace.includes('NaN'),q.id)
 assert.ok(!q.modelo||red.norte.has(q.modelo))
}
assert.equal(new Set(casas.map(q=>q.id)).size,casas.length)
console.log('Total',casas.length,'con material',casas.filter(q=>q.material.length).length)
import {informe} from './cobertura.mjs'
const ruta=new URL('./COBERTURA.md',import.meta.url)
const contenido=informe(casas,zonas,red,indicios)
if(process.argv[2]==='--cobertura')writeFileSync(ruta,contenido)
else if(!process.argv[2])assert.equal(readFileSync(ruta,'utf8'),contenido,'Revisar cobertura antes de publicar')
else writeFileSync(process.argv[2],JSON.stringify(casas))

// Comparar la modulación de calle con el recuento exportado.
for(const [id,pisos] of Object.entries({
 "riomar-malbec": 21,
 "riomar-lalique": 22,
 "riomar-diplomat": 11,
 "riomar-portal-santillana": 8,
 "riomar-ladrillo-84-58": 12,
 "villa-cassandra": 5,
 "villa-marsellesa": 2,
 "riomar-valle-real": 5,
 "riomar-bariloche": 5,
 "riomar-gaia-58": 12,
 "villa-stilo-k47": 6,
 "buena-santillana": 18,
 "buena-allegro": 19,
 "buena-portobelo": 16,
 "buena-murano": 17,
 "buena-palmetto": 19,
 "buena-balcones": 21,
 "buena-brizzo": 16,
 "buena-toledo": 17,
 "riomar-duville": 17,
 "riomar-vivace": 17,
 "riomar-wynwood": 8,
 "villa-soho-102": 12,
 "villa-luxor": 9
})){
 const piezas=plantas.filter(q=>q.modelo===id)
 assert.ok(piezas.length>0&&piezas.every(q=>q.pisos===pisos),id+' · niveles de fachada')
}
