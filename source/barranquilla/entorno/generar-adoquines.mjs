// node generar-adoquines.mjs /ruta/a/dist/barranquilla/datos /ruta/a/completo.ndjson [destino.js] [--detalle] [--recorte]
import {readFileSync,createReadStream,writeFileSync} from 'node:fs'
import {createInterface} from 'node:readline'
import {gunzipSync,gzipSync,createGunzip} from 'node:zlib'
import {join} from 'node:path'
const [dir,archivo,destino='viasAdoquin.js']=process.argv.slice(2).filter(q=>!q.startsWith('--'))
const lectura=createReadStream(archivo),recorte=[]
function leer(n){return JSON.parse(gunzipSync(readFileSync(join(dir,n+'.bin'))))}
const ejes=new Map,fuentes=new Map
// Exigir la polilínea completa evita atribuir el borde común de una plaza
// a otra vía parcialmente coincidente. Admitir el sentido inverso de circulación.
function registrar(p,via){
 const k=p.join()
 if(!ejes.has(k))ejes.set(k,[])
 if(!ejes.get(k).includes(via))ejes.get(k).push(via)
}
for await(const linea of createInterface({input:archivo.endsWith('.gz')?lectura.pipe(createGunzip()):lectura,crlfDelay:Infinity})){
 if(!linea.includes('paving_stones'))continue
 const [osm,r,p]=JSON.parse(linea)
 if(!r.highway||r.surface!=='paving_stones'||!Array.isArray(p)||typeof p[0]!=='number')continue
 const via={osm,nombre:r.name||'',tipo:r.highway,n:0,cuantos:0}
 if(process.argv.includes('--recorte'))recorte.push(JSON.stringify([osm,{highway:r.highway,name:r.name,surface:r.surface},p]))
 fuentes.set(osm,via)
 registrar(p,via)
 const vuelta=[]
 for(let j=p.length-2;j>=0;j-=2)vuelta.push(p[j],p[j+1])
 registrar(vuelta,via)
 via.cuantos=p.length/2-1
}
let id=0,metros=0,rojos=0
const lista=[],cruces=[],base=leer('base')
for(let i=0;i<base.n;i++)for(const [clase,ancho,nombre,flags,p]of leer('vias'+i)){
 const posibles=ejes.get(p.join())||[]
 const via=posibles.length===1?posibles[0]:posibles.find(q=>q.nombre===nombre)
 for(let j=2;j<p.length;j+=2){
  const x=p[j-2],z=p[j-1],u=p[j],v=p[j+1]
  const l=Math.hypot(u-x,v-z)*.1
  if(l<.08)continue
  if(via){
   const roja=nombre==='Transversal 44'&&x< -36500&&x> -46100&&z< -2500&&z> -11600
   if(roja)rojos++
   via.n++
   lista.push(roja?-id-1:id)
   cruces.push({id,osm:via.osm,tipo:via.tipo,clase,nombre,x:x*.1,z:z*.1,u:u*.1,v:v*.1,l,roja})
   metros+=l
  }
  id++
 }
}
const usados=[...fuentes.values()].filter(f=>f.n)
if(!cruces.some(s=>s.osm===106520652&&s.roja))throw Error('No coincide el trazado de Miramar con los datos de entrada')
if(recorte.length)writeFileSync('adoquin-osm.ndjson.gz',gzipSync(recorte.join('\n')+'\n',{level:9}))
writeFileSync(destino,'// © colaboradores de OpenStreetMap, ODbL. Generado por generar-adoquines.mjs.\n// Cada índice negativo codifica -id-1 para el acabado rojizo de la Transversal 44.\nexport const tramosAdoquin=['+lista.join(',')+']\n')
console.log({total:id,fuentes:fuentes.size,usadas:usados.length,metros:Math.round(metros),tramos:lista.length,rojos})
console.log('por clase',Object.fromEntries(Array.from({length:8},(_,i)=>[i,cruces.filter(s=>s.clase===i).length])))
console.log('Transversal 44',usados.filter(f=>f.nombre==='Transversal 44'))
if(process.argv.includes('--detalle'))writeFileSync('adoquines-detalle.json',JSON.stringify({cruces,fuentes:[...fuentes.values()]}))
