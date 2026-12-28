// Calcula vistas desde la acera solo donde queda despejada la línea hacia un frente.
// Ejecutar con node source/barranquilla/accesos.mjs /tmp/resultado
import {readFileSync,readdirSync,writeFileSync,mkdirSync} from 'node:fs'
import {gzipSync} from 'node:zlib'
import {join} from 'node:path'
import {cargar,celdas,lotes,lugares} from '../../dist/barranquilla/geografia.js'
import {ocupa} from '../../dist/barranquilla/huellas.js'
import {porLugar} from '../../dist/barranquilla/sucursales.js'
import {codigo} from '../../dist/barranquilla/visita.js'
const dir=new URL('../../dist/barranquilla/datos/',import.meta.url)
const salida=process.argv[2]
if(!salida)throw Error('Indique una carpeta de salida.')
mkdirSync(salida,{recursive:true})
globalThis.BAQ_DATOS=Object.fromEntries(readdirSync(dir).filter(f=>f.endsWith('.bin')).map(f=>
 [f.slice(0,-4),readFileSync(new URL(f,dir)).toString('base64')]))
globalThis.BAQ_DATOS.accesos=gzipSync('[]').toString('base64')
const red=await cargar(()=>{})
delete globalThis.BAQ_DATOS
const sitios=new Map(red.base.sitios.map(q=>[q[3],q]))
const evitar=new Set([1058210444,...[...porLugar.values()].map(q=>q.osm)])
evitar.delete(697652579) // La fachada sigue el mismo lado de calle calculado aquí.
const normal=s=>(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()
 .replace(/^cra\.?\s/,'carrera ').replace(/^cl\.?\s/,'calle ').replace(/[^a-z0-9]+/g,'')
const {hypot,abs,min,max,round}=Math
function cercana(x,z,s){
 const l=max(0,min(s.l,(x-s.a.x)*s.dx+(z-s.a.z)*s.dz))
 const u=s.a.x+s.dx*l-x,v=s.a.z+s.dz*l-z
 return {u,v,d:hypot(u,v)}
}
const celdario=new Map()
function vecinos(x,z){
 const edificios=[],vias=new Set()
 celdas(x,z,245,k=>{
  if(!celdario.has(k))celdario.set(k,lotes(red.manzanas.get(k)))
  for(const b of celdario.get(k)){
   const r=33+hypot(b.w,b.d)*.53
   if(abs(x-b.x)<r&&abs(z-b.z)<r)edificios.push(b.huella)
  }
 })
 celdas(x,z,42,k=>{
  for(const s of red.calles.get(k)||[])if(s.clase>=1&&s.clase<=4&&!((s.flags&2)||s.l<.1))vias.add(s)
 })
 return {edificios,vias:[...vias]}
}
function vista(b,j,calle){
 const p=b.huella,i=j*2,k=(i+2)%p.length,dx=p[k]-p[i],dz=p[k+1]-p[i+1],l=hypot(dx,dz)
 if(l<2.5||j!==b.frente&&l<4)return
 const x=(p[k]+p[i])/2,z=(p[k+1]+p[i+1])/2,nx=-dz/l,nz=dx/l
 const {edificios,vias}=vecinos(x,z)
 const posibles=[]
 for(const s of vias){
  const coincide=!!calle&&calle===normal(s.nombre)
  if(j!==b.frente&&!coincide)continue
  const {u,v,d}=cercana(x,z,s)
  if(d<3||d>28||u*nx+v*nz<d*.76||abs(s.dx*nx+s.dz*nz)>.59)continue
  posibles.push({s,d,coincide,coste:d+(coincide?-32:0)+(s.clase===1?6:0)})
 }
 const via=posibles.sort((a,b)=>a.coste-b.coste)[0]
 if(!via)return
 const libre=(X,Z,r)=>!edificios.some(p=>ocupa(p,X,Z,r))
 for(let t=.36;t<via.d;t+=.42)if(!libre(x+t*nx,z+t*nz,.22))return
 const medida=max(5,min(l*.88,16))
 const opciones=[]
 for(let t=4.5;t<=min(27,via.d+via.s.an/2+6.4);t+=.35){
  const X=round((x+t*nx)*10)*.1,Z=round((z+t*nz)*10)*.1
  if(!libre(X,Z,.94))break
  const margen=min(...vias.map(s=>cercana(X,Z,s).d-s.an*.5))
  if(margen<.82||margen>7||red.agua(X,Z))continue
  if(lugares.some(([,n,x,z,a,r])=>r&&hypot(X-x,Z-z)<r+2))continue
  opciones.push({X,Z,t,margen,coste:abs(t-medida)+.6*abs(margen-1.6)})
 }
 const llegada=opciones.sort((a,b)=>a.coste-b.coste)[0]
 if(!llegada)return
 const {X,Z,t,margen}=llegada
 for(let d=.35;d<t;d+=.4)if(!libre(x+(X-x)*d/t,z+(Z-z)*d/t,.22))return
 return {X,Z,j,l,calle:via.s.nombre||'',coincide:via.coincide,t,margen,coste:via.coste+min(8,llegada.coste)-min(16,l)*.35}
}
const filas=[],audit=[]
for(const [k,m] of red.manzanas)for(const b of lotes(m)){
 const f=b.ficha
 if(!f?.nombre||f.overture||evitar.has(b.osm))continue
 const id=f.nodo?-f.nodo:b.osm,s=sitios.get(id)
 if(!s)continue
 const calle=normal(s[4])
 const v=vista(b,b.frente,calle)
 let q=v
 if(calle&&!v?.coincide){
  const opciones=[]
  for(let j=0;j<b.huella.length/2;j++){
   if(j===b.frente)continue
   const candidato=vista(b,j,calle)
   if(candidato?.coincide)opciones.push(candidato)
  }
  if(opciones.length)q=opciones.sort((a,b)=>a.coste-b.coste)[0]
 }
 if(!q)continue
 const {X,Z,j,l,coincide,t,margen}=q
 filas.push([b.osm,id,j,round(X*10),round(Z*10),codigo(k,b),+coincide])
 audit.push([b.osm,id,f.nombre,s[4]||'',q.calle,+coincide,b.frente,j,+l.toFixed(2),+t.toFixed(2),+margen.toFixed(2)])
}
filas.sort((a,b)=>a[0]-b[0])
const csv=[['vía OSM','sitio OSM','nombre','calle indicada','vía visible','coincide','lado anterior','lado nuevo','frente m','distancia m','margen a calzada m'],...audit]
 .map(a=>a.map(v=>typeof v==='string'?'"'+(/^[=+@\-\t\r]/.test(v)?"'":'')+v.replaceAll('"','""')+'"':v).join(',')).join('\n')+'\n'
if(new Set(filas.map(r=>r[1])).size!==filas.length)throw Error('Sitio duplicado')
writeFileSync(join(salida,'accesos.bin'),gzipSync(JSON.stringify(filas),{level:9}))
writeFileSync(join(salida,'accesos.csv'),'\ufeff'+csv)
console.log({accesos:filas.length,calle:audit.filter(q=>q[5]).length,cambios:audit.filter(q=>q[6]!==q[7]).length})
