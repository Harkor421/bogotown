import {suelo} from './suelos.mjs'
// Prepara el mapa a partir del recorte de extraer.mjs. Coordenadas en decímetros.
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs'
import {anillo,preparar,registrarPunto,empaquetar} from './plantas.mjs'
import {gzipSync} from 'node:zlib'
const suelos=[],vias=[],zonas=[],barrios=[],sitios=[],luces=[],palmas=[],costa=[],bloques=new Map()
const paso=2560, minX=-98500,maxX=80500,minZ=-88000,maxZ=142000
const enZona=(x,z)=>x>=minX&&x<=maxX&&z>=minZ&&z<=maxZ
function unir(partes){
 const pendientes=partes.map(p=>p.slice()),resultado=[]
 const invertir=p=>{const b=[];for(let i=p.length-2;i>=0;i-=2)b.push(p[i],p[i+1]);return b}
 const une=(p,q)=>p.at(-2)===q[0]&&p.at(-1)===q[1]
 while(pendientes.length){
  let a=pendientes.pop()
  for(let i=pendientes.length-1;i>=0&&!une(a,a);i--){
   const b=pendientes[i]
   if(une(a,b))a.push(...b.slice(2))
   else if(une(b,a))a=b.concat(a.slice(2))
   else if(une(a,invertir(b)))a.push(...invertir(b).slice(2))
   else if(une(invertir(b),a))a=invertir(b).concat(a.slice(2))
   else continue
   pendientes.splice(i,1);i=pendientes.length
  }
  resultado.push(a)
 }
 return resultado
}
function caja(p){
 let x=0,z=0,mejor=Infinity,r
 for(let i=0;i<p.length-2;i+=2){
  const dx=p[i+2]-p[i],dz=p[i+3]-p[i+1],l=Math.hypot(dx,dz)
  if(!l)continue
  const c=dx/l,s=dz/l
  let u=Infinity,v=Infinity,U=-Infinity,V=-Infinity
  for(let j=0;j<p.length;j+=2){
   const a=c*p[j]+s*p[j+1],b=-s*p[j]+c*p[j+1]
   u=Math.min(u,a);U=Math.max(U,a);v=Math.min(v,b);V=Math.max(V,b)
  }
  if((U-u)*(V-v)<mejor){
   mejor=(U-u)*(V-v);x=((U+u)*c-(V+v)*s)*.5;z=((V+v)*c+(U+u)*s)*.5
   let a=-Math.atan2(s,c),w=U-u,d=V-v
   if(w>d){[d,w]=[w,d];a+=Math.PI/2}
   r=[Math.round(x),Math.round(z),Math.round(w),Math.round(d),a]
  }
 }
 return r
}
const ancho={trunk:10,primary:9,secondary:8,tertiary:7,unclassified:6.5,residential:6.4,service:4.3,busway:6.6,track:4,cycleway:2.5,footway:2,pedestrian:4,path:1.5}
const excluidos=[[-3435,-3668,47],[2979,186,32],[1294,-1674,21],[1028,1272,59],[-56,8081,118],[2284,1244,44]]
let alturas=0
for(const linea of readFileSync(process.argv[2],'utf8').trim().split('\n')){
 const [id,t,p]=JSON.parse(linea)
 if(typeof id==='string'){
  for(const pol of unir(p.filter(([r])=>r!=='inner').map(e=>e[1])))if(pol.length>5)zonas.push([1,pol])
  for(const [r,pol] of p)if(r==='inner'&&pol.length>8&&pol[0]===pol.at(-2)&&pol[1]===pol.at(-1))zonas.push([5,pol])
  continue
 }
 if(t.natural==='coastline'){costa.push(p);continue}
 if(!enZona(p[0],p[1]))continue
 if(id<0){
  if(t.place&&t.name&&['neighbourhood','quarter','suburb','town','village'].includes(t.place))barrios.push([t.name,...p])
  if(t.highway==='traffic_signals')luces.push(...p)
  if(t.natural==='tree')palmas.push(...p)
  if((t.name||t.brand)&&(t.amenity||t.tourism||t.shop||t.office||t.craft)){
   sitios.push([t.name||t.brand,...p,id,t['addr:street']||'',t['addr:housenumber']||''])
   registrarPunto(id,t,p)
  }
  continue
 }
 const h=t.highway?.replace('_link',''),pista=t.aeroway==='runway'
 if(ancho[h]||pista||t.aeroway==='taxiway'){
  if(t.highway&&t.junction!=='circular'&&p[0]===p.at(-2)&&p[1]===p.at(-1)&&t.landuse)continue
  const peaton=['footway','cycleway','path','pedestrian'].includes(h),carriles=parseInt(t.lanes)||0
  const a=pista?45:!h?20:peaton?ancho[h]:Math.min(22,parseFloat(t.width)||carriles*(h==='residential'?3:3.35)||ancho[h])
  const clase=pista?5:!h?6:peaton?0:h==='service'||h==='track'?1:['trunk','primary','secondary','busway'].includes(h)?4:h==='tertiary'?3:2
  vias.push([clase,Math.round(a*10),t.name||'',(t.oneway==='yes'?1:0)|(t.bridge==='yes'?2:0)|(t.junction?4:0),p])
  continue
 }
 if(p.length<6)continue
 const recinto=suelo(id,t,p,caja)
 if(recinto)suelos.push(recinto)
 if((t.name||t.brand)&&(t.leisure||t.tourism||t.amenity||t.shop||t.building||t.office||t.craft)){
  const [x,z]=t.building&&p.length<=1500?caja(p)||p:p
  sitios.push([t.name||t.brand,x,z,id,t['addr:street']||'',t['addr:housenumber']||''])
 }
 let categoria=t.natural==='water'||t.water?1:t.leisure==='pitch'?3:t.amenity==='parking'||t.man_made==='pier'?4:
  t.leisure==='park'||t.leisure==='garden'||['grass','forest','recreation_ground'].includes(t.landuse)||['wood','scrub','wetland'].includes(t.natural)?2:0
 if(categoria)zonas.push([categoria,p])
 if(!t.building||['no','roof','ruins'].includes(t.building)||p.length>1500)continue
 const c=caja(p);if(!c)continue
 let [x,z,w,d,a]=c
 if(w<21||d<23||d>4000||excluidos.some(([u,v,r])=>Math.hypot(x*.1-u,z*.1-v)<r))continue
 let alt=Number(t.height)||Number(t['building:levels'])*3.12
 if(alt>0)alturas++
 const norte=z<13000&&x>-54000&&x<4500&&z>x*.48-17800
 const puerto=(z<x*1.03-14400&&x>-36500&&x<40000)||(x>26000&&z<60000)
 const tipo=t.building==='industrial'||t.building==='warehouse'||(puerto&&w*d>75000)?3:
  alt>21||t.building==='apartments'?1:
  t.shop||['restaurant','fast_food','bank','pharmacy','cafe'].includes(t.amenity)||['commercial','retail','supermarket'].includes(t.building)?2:w>125||alt>7.8?4:0
 // Estimaciones conservadoras solo cuando el edificio no tiene altura ni pisos.
 if(!(alt>0))alt=tipo===3?8:tipo===1?(norte?16:12):tipo===4?(w*d>75000?8:6):tipo===2?(w*d>40000?6:4):w*d>13000?6:3.5
 const i=Math.floor(x/paso),j=Math.floor(z/paso),k=i*1000+j
 if(!bloques.has(k))bloques.set(k,[i,j,[]])
 const b=[x-i*paso,z-j*paso,w,d,Math.round(a*256/Math.PI)&255,Math.min(255,Math.round(alt*1.5)),tipo]
 b.id=id;b.p=anillo(p);if(Object.keys(t).length>1)b.t=t
 bloques.get(k)[2].push(b)
}
for(const pol of unir(costa)){
 if(pol.length>500){
  // Ambos extremos se cierran por el lado del mar.
  zonas.push([1,[...pol,pol.at(-2),-250000,pol[0],-250000]])
 }
}
const dir=new URL('../../dist/barranquilla/datos/',import.meta.url)
mkdirSync(dir,{recursive:true})
let bytes=0
function comprimir(nombre,datos){
 const gz=gzipSync(datos,{level:9})
 writeFileSync(new URL(nombre+'.bin',dir),gz);bytes+=gz.length
}
comprimir('suelos',JSON.stringify(suelos))
const fichas=preparar(vias,bloques)
let parte=0,registros=[],total=0
function emitir(){
 const buf=Buffer.alloc(registros.length*4+registros.reduce((s,l)=>s+l[2].length*11,0))
 let k=0
 for(const [i,j,l] of registros){
  buf.writeInt8(i,k++);buf.writeInt8(j,k++);k=buf.writeUInt16LE(l.length,k)
  for(const m of l){
   for(let n=0;n<4;n++)k=buf.writeUInt16LE(m[n],k)
   for(let n=4;n<7;n++)buf[k++]=m[n]
  }
 }
 comprimir('huellas'+parte,empaquetar(registros))
 comprimir('casas'+parte++,buf);registros=[]
}
for(const b of Array.from(bloques.values()).sort((a,b)=>a[0]-b[0]||a[1]-b[1])){
 registros.push(b);total+=b[2].length
 if(registros.length>=160)emitir()
}
if(registros.length)emitir()
const n=Math.ceil(vias.length/4000)
for(let i=0;i<n;i++)comprimir('vias'+i,JSON.stringify(vias.slice(i*4000,i*4000+4000)))
comprimir('base',JSON.stringify({zonas,barrios,sitios,luces,palmas,n,parte,huellas:1,fichas}))
console.log({suelos:suelos.length,edificios:total,alturas,celdas:bloques.size,zonas:zonas.length,barrios:barrios.length,sitios:sitios.length,vias:vias.length,bytes})
