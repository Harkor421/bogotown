import {ajustesVista} from './ajustesVista.js'
import {paradas} from './puntosParadero.js'
import {senales,paraderos} from './puntosMovilidad.js'
import {visitasPavimento} from './pavimento.js'
const {abs,sin,cos,atan2}=Math
export function prepararMovilidad(red){
 const ubicaciones=new Map(),grupos={semaforos:[],paraderos:[],huecos:visitasPavimento.filter(q=>q.fuente)}
 function agregar(tipo,id,n,dir,X,Z,dx,dz,lado,fondo,elevacion,nodo){
  const u=X*.1,v=Z*.1,origen=[u-dx*fondo+dz*lado,v-dz*fondo-dx*lado]
  const [x,z]=ajustesVista[id]||origen
  const q={id,n,dir,x,z,origen,a:atan2(u-x,z-v),elevacion,aPie:true,movilidad:tipo,marca:{x:u,z:v},barrio:red.barrio(u,v)}
  if(nodo)q.nodo=nodo
  grupos[tipo].push(q);ubicaciones.set(id,q)
 }
 for(const [e,x,z,tipo] of senales){
  const s=red.segmentos[abs(e)-1],n=e>0?s.b:s.a,signo=e>0?1:-1
  const vias=[...new Set([s,...n.salidas].filter(t=>t.clase&&t.nombre).map(t=>t.nombre))]
  const lugar=vias.slice(0,2).join(' × ')||red.barrio(n.x,n.z)
  const titulo=['Semáforo','Semáforo peatonal','Intermitente'][tipo]+' · '+lugar
  agregar('semaforos','semaforo-'+(e<0?'r':'')+abs(e),titulo,red.barrio(n.x,n.z),x,z,s.dx*signo,s.dz*signo,1.17,9.13,-.135,n)
 }
 for(const [i,x,z,r,f] of paraderos){
  const [codigo,,,,nombre,referencia]=paradas[i]
  const via=red.cerca(x*.1,z*.1,1,20)?.s.nombre
  const titulo=(nombre||'Paradero')+(referencia?' · '+referencia:'')
  const dir=[via,red.barrio(x*.1,z*.1),f&1?'Con techo':''].filter(Boolean).join(' · ')
  agregar('paraderos','parada-'+codigo,titulo,dir,x,z,sin(.001*r),-cos(.001*r),f&1?3.55:1.55,f&1?4.12:3.12,.048)
 }
 red.movilidad=ubicaciones;red.gruposMovilidad=grupos
}
