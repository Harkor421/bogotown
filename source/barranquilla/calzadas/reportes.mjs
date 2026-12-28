// Genera visitas históricas, no incidencias en vivo. Los informes fijan el cruce.
// Si el nombre es ambiguo, se exige también un barrio y se valida la geometría.
import {readFileSync,readdirSync,writeFileSync} from 'node:fs'
import {cargar, lotes, celdas} from '../../../dist/barranquilla/geografia.js'
import {paraAuto} from '../../../dist/barranquilla/restricciones.js'
import {ocupaEdificio} from '../../../dist/barranquilla/retranqueos.js'
const dir=new URL('../../../dist/barranquilla/datos/',import.meta.url)
globalThis.BAQ_DATOS=Object.fromEntries(readdirSync(dir).filter(f=>f.endsWith('.bin')).map(f=>
 [f.slice(0,-4),readFileSync(new URL(f,dir)).toString('base64')]))
const red=await cargar(()=>{})
delete globalThis.BAQ_DATOS
const puntos=JSON.parse(readFileSync(new URL('reportes.json',import.meta.url)))
const salida=[],visitados=new Set()
const {hypot,abs,max,min,sin,cos}=Math
function bloqueado(x,z,r){
 if(red.agua(x,z)||red.sectores.bloqueo(x,z,r,0,'pie'))return true
 let bloqueo=false
 celdas(x,z,135,k=>{
  if(bloqueo)return
  for(const e of lotes(red.manzanas.get(k))){
   if(hypot(e.x-x,e.z-z)>max(e.w,e.d)+r)continue
   const u=x-e.x,v=z-e.z
   if(e.huella?ocupaEdificio(e,x,z,r,0):abs(u*cos(e.a)-v*sin(e.a))<e.w*.5+r&&abs(u*sin(e.a)+v*cos(e.a))<e.d*.5+r){bloqueo=true;break}
  }
 })
 return bloqueo
}
for(const [cl,cr,fecha,fuente,tipo,barrio] of puntos){
 const calle='Calle '+cl,carrera='Carrera '+cr,dir=calle+' con carrera '+cr
 const dados=red.segmentos.filter(s=>s.nombre===calle&&paraAuto(s))
 const cruces=[...new Set(dados.flatMap(s=>[s.a,s.b]))].filter(n=>n.salidas.some(s=>s.nombre===carrera&&paraAuto(s)))
 const cerca=cruces.filter(n=>!barrio||red.barrio(n.x,n.z).toLowerCase().includes(barrio))
 const id='hueco-'+cl+'-'+cr.toLowerCase()
 if(!/^\d{4}-\d\d-\d\d$/.test(fecha)||!fuente.startsWith('https://')||visitados.has(id))throw Error('Datos incorrectos '+id)
 visitados.add(id)
 if(!cerca.length||cerca.some(t=>hypot(t.x-cerca[0].x,t.z-cerca[0].z)>36)){
  console.log('Sin cruce inequívoco',id,cruces.map(n=>red.barrio(n.x,n.z)));continue
 }
 const opciones=cerca.flatMap(n=>n.salidas.filter(s=>paraAuto(s)&&s.nombre===calle&&s.an>=5.4&&s.l>17&&(!(s.flags&1)||n===s.a)).map(s=>[n,s]))
 opciones.sort((a,b)=>b[1].l-a[1].l)
 let elegido
 for(const [n,s] of opciones){
  const sentido=s.a===n?1:-1,dx=s.dx*sentido,dz=s.dz*sentido
  const l=tipo==='Socavamiento'?1.24:tipo==='Grieta'?1.32:.8+(cl%6)*.055,r=.36+.025*(cl%7),h=.107+(cl%5)*.007
  const u=s.an*.25+.46,x=n.x+dx*12.75-dz*u,z=n.z+dz*12.75+dx*u
  if(u+r+.15>s.an*.5||bloqueado(x,z,.86))continue
  const pos=(d,m)=>[x+d*dx-m*dz,z+d*dz+m*dx]
  if(![-12,-8,-4,0,4].every(t=>!bloqueado(...pos(t,-.869),1)))continue
  const camara= [pos(-2.98,-1.74),pos(-3.1,.39)].find(a=>!bloqueado(...a,.82))
  if(!camara)continue
  elegido={id,n:tipo+' · '+calle+' y '+cr+' · '+fecha.slice(0,4),dir,alias:'Hueco reportado · '+dir+' · '+red.barrio(n.x,n.z),
   fecha,fuente,historico:true,tramo:s.id,x,z,dx,dz,l,r,h,
   perfil:[.14,.5,.83,.74,.94,1,.85,.92,.62,.41,.1],
   borde:Array.from({length:11},(_,i)=>.078*sin(i*2.33+cl)),camara,via:[dx,dz]}
  break
 }
 if(!elegido){console.log('No hay espacio',id);continue}
 salida.push(elegido)
 console.log(elegido.id,elegido.tramo,elegido.alias)
}
if(salida.length!==puntos.length)throw Error('Revisa los casos sin localizar antes de actualizar')
const json=JSON.stringify(salida,(k,v)=>typeof v==='number'?+v.toFixed(8):v)
writeFileSync(new URL('../reportesViales.js',dir),'// Generado con source/barranquilla/calzadas/reportes.mjs. Simulación histórica.\nexport const reportes='+json.replaceAll('},{','},\n{')+'\n')
