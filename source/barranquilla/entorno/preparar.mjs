// node preparar.mjs RUTA_DIST_BARRANQUILLA referencias.ndjson
import fs from 'node:fs'
const path=process.argv[2]+'/'
const {cargar}=await import(path+'geografia.js')
globalThis.fetch=async url=>new Response(fs.readFileSync(path+'datos/'+String(url).split('/').pop()))
const r=await cargar(()=>{})
const {floor,hypot,round,abs}=Math
const datos=fs.readFileSync(process.argv[3]||'referencias.ndjson','utf8').trim().split('\n').map(JSON.parse)
const troncal=JSON.parse(fs.readFileSync(path+'pasajero.js','utf8').split('const ESTACIONES = ')[1].split('\n]')[0].replaceAll("'",'"')+']')
const puntos=new Set(Array.from(r.uniones.values()).flat().filter(([t])=>t==='arbol').map(([,x,z])=>round(x*10)*1e6+round(z*10)))
const paraderos=[],hojas=[],registro={}
const contar=k=>registro[k]=(registro[k]||0)+1
for(const [id,t,p]of datos){
 if(!(id<0))continue
 const [X,Z]=p,x=X*.1,z=Z*.1,k=floor(x/256)*1000+floor(z/256)
 if(t.natural==='tree'){
  contar('árboles')
  if(!puntos.has(X*1e6+Z)){contar('sin árbol indexado');continue}
  if(t.leaf_type==='palm'||t.leaf_type==='broadleaved'){
   hojas.push([-id,X,Z,t.leaf_type==='palm'?1:0])
   contar(t.leaf_type)
  }
  continue
 }
 if(t.highway!=='bus_stop'&&t.public_transport!=='platform')continue
 contar('puntos de bus')
 if(!r.manzanas.has(k)){contar('fuera del juego');continue}
 if(t.public_transport==='stop_position'||t.highway!=='bus_stop'&&t.bus!=='yes'){contar('sin confirmar');continue}
 if(troncal.some(([,a,b])=>hypot(a-x,b-z)<65)){contar('estaciones troncales');continue}
 const c=r.cerca(x,z,2,19)||r.cerca(x,z,1,11)
 if(!c||c.s.nombre==='Transmetro'){contar('sin calle lateral');continue}
 if(paraderos.some(([,a,b])=>hypot(a-X,b-Z)<30)){contar('duplicado');continue}
 const m=(t.shelter==='yes'?1:0)|(t.bench==='yes'?2:0)|(t.bin==='yes'?4:0)
 const nombre=t.name||'',ref=t.ref||''
 paraderos.push([-id,X,Z,m,nombre,ref])
 contar('paraderos')
 if(m&1)contar('marquesina')
 if(m&2)contar('banco')
 if(m&4)contar('papelera')
 if(nombre)contar('nombre')
 if(ref)contar('referencia')
}
console.log(registro)
const cab='// © colaboradores de OpenStreetMap, ODbL. Corte 26/12/2026. Coordenadas X,Z en decímetros.\n'
const lista=(k,p)=>'export const '+k+'=[\n'+p.map(a=>JSON.stringify(a)).join(',\n')+'\n]\n'
fs.writeFileSync('puntosParadero.js',cab+'// Nodo, X, Z, marquesina (1) + banco (2) + papelera (4), nombre, referencia.\n'+lista('paradas',paraderos)+'// Nodo, X, Z, 1 palma o 0 frondosa.\n'+lista('tiposHoja',hojas))
