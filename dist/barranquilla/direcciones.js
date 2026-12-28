import {paraAuto} from './restricciones.js'
// La numeración indica un punto de referencia. La visita mira ese punto desde su propia vía.
const tipos={CL:'Calle',KR:'Carrera',DG:'Diagonal',TV:'Transversal',VI:'Vía'}
const alias={CALLE:'CL',CLL:'CL',CARRERA:'KR',CR:'KR',CRA:'KR',KRA:'KR',DIAG:'DG',DIAGONAL:'DG',TRANSVERSAL:'TV',VIA:'VI'}
const limpiar=s=>s.toUpperCase().normalize('NFD').replace(/[\u0300-\u036f.]/g,'').trim()
function principal(s){
 const m=/^([A-Z]+)\s*(\d{1,3}(?:[A-Z][A-Z0-9]?)?)\s*(SUR|NORTE|ESTE|OESTE)?$/.exec(limpiar(s))
 if(!m)return s==='Avenida 11 de Noviembre'?'KR 54':''
 const tipo=alias[m[1]]||m[1]
 return tipos[tipo]?tipo+' '+m[2]+(m[3]||''):''
}
export function claveDireccion(s){
 const v=limpiar(s).replace(/\s*(?:#|N[°º]|NO )\s*/g,' ').replace(/\s+/g,' ')
 const m=/^([A-Z]+ *\d{1,3}(?:[A-Z][A-Z0-9]?)? *(?:SUR|NORTE|ESTE|OESTE)?) (\d{1,3}(?:[A-Z][A-Z0-9]?)?) *(SUR|NORTE|ESTE|OESTE)?(?: *- *| )(\d{1,3})$/.exec(v)
 if(!m)return ''
 const eje=principal(m[1].trim())
 return eje?eje+' '+m[2]+(m[3]||'')+'-'+Number(m[4]):''
}
export function numeroVisible(k){
 const [tipo,n,d]=k.split(' ')
 return tipos[tipo]+' '+n+' #'+d
}
export function porDireccion(red,s){
 const k=claveDireccion(s)
 if(!k)return
 const i=k.lastIndexOf(' '),datos=red.numeracion?.[k.slice(0,i)]?.[k.slice(i+1)]
 if(!datos)return
 return {n:numeroVisible(k),x:datos[0]*.1,z:datos[1]*.1,clave:k}
}
export function porCenso(red,num){
 const t=red.censo.get(num)
 if(!t)return
 const [,n,u,v,dir,giro,clave,barrio,edificio]=t
 return {n,x:u*.1,z:v*.1,dir,giro,clave,barrio,censo:num,rotulo:edificio}
}
export function llegadaDireccion(red,q){
 const {x,z,clave}=q,eje=clave.slice(0,clave.lastIndexOf(' '))
 let llegada,dmin=39
 const candidatos=new Set()
 for(let i=Math.floor((x-39)/256);i<=Math.floor((x+39)/256);i++)
  for(let j=Math.floor((z-39)/256);j<=Math.floor((z+39)/256);j++)
   for(const s of red.calles.get(i*1000+j)||[])candidatos.add(s)
 for(const s of candidatos){
  if(!paraAuto(s)||!s.nombre||principal(s.nombre)!==eje)continue
  const l=Math.min(s.l,Math.max(0,(x-s.a.x)*s.dx+(z-s.a.z)*s.dz))
  const X=s.a.x+s.dx*l,Z=s.a.z+s.dz*l,d=Math.hypot(X-x,Z-z)
  if(d>=dmin)continue
  dmin=d
  const a=d>.1?Math.atan2(x-X,Z-z):Math.atan2(s.dx,-s.dz)
  llegada={x:X,z:Z,a,n:q.n,direccion:clave,mirar:{x,z},aPie:true,tramo:{s,l,x:X,z:Z,a}}
 }
 return llegada
}
