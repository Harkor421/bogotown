import {ruta} from './geografia.js'
import {cercaDe} from './dinamica.js'

export const crono=s=>Math.floor(s/60)+':'+(s%60).toFixed(2).padStart(5,'0')
// Se cierran las dos calzadas para el evento. Los pasos van sobre la
// calzada de avance, interpolados por longitud y no en línea recta.
export function circuito(red){
 const camino=ruta(red,{x:-421,z:-2912},{x:1507,z:-356})
 const puntos=[]
 let inicio=0
 for(let i=1;i<camino.length;i++){
  const p=camino[i-1],q=camino[i],d=cercaDe(p,q)
  const s=p.salidas.find(s=>s.b===q||s.a===q)
  if(s?.nombre!=='Vía 40')throw Error('Se perdió el trazado de Vía 40')
  while(puntos.length<11){
   const m=28+317.6*puntos.length-inicio
   if(m>d)break
   puntos.push({x:p.x+(q.x-p.x)*m/d,z:p.z+(q.z-p.z)*m/d,a:Math.atan2(q.x-p.x,p.z-q.z),n:'Vía 40',indice:i})
  }
  inicio+=d
 }
 if(puntos.length!==11)throw Error('Faltan puertas en la Vía 40')
 const salida={x:camino[0].x,z:camino[0].z,a:Math.atan2(puntos[0].x-camino[0].x,camino[0].z-puntos[0].z)}
 let tiempo=0,indice=0,activo=false,celebracion=0
 return {
  puntos,salida,
  iniciar(){activo=true;indice=0;tiempo=-3;celebracion=0},
  cancelar(){activo=false;celebracion=0},
  avanzar(p,dt){
   if(!activo){celebracion=Math.max(0,celebracion-dt);return false}
   tiempo+=dt
   if(tiempo<0||cercaDe(puntos[indice],p)>10)return false
   indice++
   if(indice===puntos.length){activo=false;celebracion=5}
   return true
  },
  get enMeta(){return celebracion>0},
  get activo(){return activo},get indice(){return indice},get tiempo(){return tiempo},
  get destino(){return puntos[indice]},
  get trazado(){
   const desde=puntos[indice-1]?.indice||0,hasta=puntos[indice]?.indice
   return [puntos[indice-1]||salida,...camino.slice(desde,hasta),puntos[indice]]
  }
 }
}
