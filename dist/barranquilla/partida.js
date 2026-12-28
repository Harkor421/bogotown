// El progreso pertenece al perfil. La vuelta de Bogotá y el cambio de idioma
// solo guardan una posición temporal en esta pestaña.
import {porLugar} from './sucursales.js'
import {limites,lugares} from './geografia.js'

const partida='quilla-vice.1',regreso='quilla-vice.regreso'
const ubicado=q=>q&&Number.isFinite(q.x)&&Number.isFinite(q.z)&&Number.isFinite(q.a)&&
 q.x>=limites[0]&&q.z>=limites[1]&&q.x<=limites[2]&&q.z<=limites[3]
const terrestre=q=>ubicado(q)&&['pie','auto','bici','taxi','moto','bus'].includes(q.tipo)
const entero=(v,tope=Number.MAX_SAFE_INTEGER)=>Number.isSafeInteger(v)&&v>=0&&v<=tope

export function leerPerfil(calidad){
 const p={dinero:0,hora:17.5,color:0x08bfb9,ropa:0x00a892,calidad,casa:null,viajes:0,ritmo:0,fotos:[]}
 let o
 try{o=JSON.parse(localStorage.getItem(partida))}catch{}
 if(!o||typeof o!=='object')return p
 for(const k of ['color','ropa'])if(entero(o[k],0xffffff))p[k]=o[k]
 for(const k of ['dinero','viajes'])if(entero(o[k]))p[k]=o[k]
 if(entero(o.calidad,2))p.calidad=o.calidad
 if([0,1,4].includes(o.ritmo))p.ritmo=o.ritmo
 if(Number.isFinite(o.hora)&&o.hora>=0&&o.hora<24)p.hora=o.hora
 if(Number.isFinite(o.record)&&o.record>0)p.record=o.record
 if(ubicado(o.casa)&&typeof o.casa.n==='string'){
  const {x,z,a,n}=o.casa;p.casa={x,z,a,n}
 }
 if(Array.isArray(o.fotos))p.fotos=[...new Set([...lugares.map(q=>q[0]),...porLugar.keys()])].filter(id=>o.fotos.includes(id))
 return p
}
export function guardarPerfil(perfil){
 try{localStorage.setItem(partida,JSON.stringify(perfil))}catch{}
}

function origen(url){
 return [url.get('lugar')||'',url.get('interior')||''].join('/')+(url.get('planta')?'/'+url.get('planta'):'')+(url.get('local')?'/'+url.get('local'):'')
}
export function recordar(p,camara,orbita,elevacion,hora,url,cambio){
 try{
  sessionStorage.removeItem(regreso)
  if(!terrestre(p))return
  const {x,z,a,tipo}=p
  sessionStorage.setItem(regreso,JSON.stringify({x,z,a,tipo,recinto:p.recinto,planta:p.planta,piso:tipo==='pie'?p.piso:undefined,camara,orbita,elevacion,hora,
   origen:cambio?origen(url):'/',fecha:Date.now()}))
 }catch{}
}
export function recuperar(url){
 try{
  const s=sessionStorage.getItem(regreso)
  sessionStorage.removeItem(regreso)
  const o=JSON.parse(s)
  if(!terrestre(o)||o.origen!==origen(url)||!Number.isFinite(o.fecha)||
     Math.abs(Date.now()-o.fecha)>86400000)return
  if(o.recinto){
   if(o.tipo!=='pie'||!o.planta)return
   if(o.recinto==='villa-country'){
    if(!entero(o.planta,5)||Math.hypot(o.x+681,o.z+466)>52)return
   }else if(o.recinto!=='buenavista-2'||!entero(o.planta,4)||Math.hypot(o.x+3115.844,o.z+1519.204)>145)return
  }
  if(o.piso!==undefined&&(!Number.isFinite(o.piso)||o.piso<0||o.piso>5.6||o.tipo!=='pie'))return
  if(!entero(o.camara,2)||!Number.isFinite(o.orbita)||!Number.isFinite(o.elevacion)||
     o.elevacion< -1.79||o.elevacion>1.04||!Number.isFinite(o.hora)||o.hora<0||o.hora>=24)return
  return o
 }catch{}
}
