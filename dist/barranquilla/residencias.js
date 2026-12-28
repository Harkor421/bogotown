// Las coordenadas del recorrido pertenecen a una vía, no a un apartamento.
import {puntoCalle} from './callejero.js'
const manuales=new Map([
 [948301982,['residencia-948301982',-3321,-525,-3343.34,-545,-.364,'Calle 96 #44-65']],
 [968843054,['residencia-968843054',-3859.65,102.3,-3862.41,86.43,-.143,'Carrera 42F #99A-46']],
 [701496877,['barcelona',-3836.1,-491.7,-3871.5,-481.9,-.356,'Transversal 44 #99-115']],
 [701496878,['tarragona',-3967.6,-431.8,-3926,-398,-.272]],
 [701496883,['brisas-del-mar',-3832.8,-609.2,-3806.5,-587,-.416]],
 [948301993,['horizontes',-3794.8,-366.3,-3757.3,-415.5,-.201]],
 [975501698,['montreal',-3713.06,-676.06,-3718,-698,-.48]]
])

export function prepararResidencias(red,lista){
 const destinos=new Map()
 for(const [via,n,dir,clave,u,v,poligono] of lista||[]){
  const ajuste=manuales.get(via)
  const tramo=ajuste?null:puntoCalle(red,clave)
  if(!tramo&&!ajuste)throw Error('Falta el punto de la vía residencial '+via)
  let izq=Infinity,der=-Infinity,arriba=Infinity,abajo=-Infinity
  const contorno=Float32Array.from(poligono,t=>t/10)
  for(let j=0;j<contorno.length;j+=2){
   const x=contorno[j],z=contorno[j+1]
   izq=Math.min(x,izq);der=Math.max(x,der);arriba=Math.min(z,arriba);abajo=Math.max(z,abajo)
  }
  const [id,x,z,X,Z,elevacion,placa]=ajuste||['residencia-'+via,tramo.x,tramo.z,u,v,-.12]
  const a=Math.atan2(X-x,z-Z)
  destinos.set(id,{id,n,dir:placa||dir,x,z,a,contorno,tramo,aPie:true,elevacion,residencia:via,
   edificio:{x:(izq+der)*.5,z:(arriba+abajo)*.5,h:ajuste?32:18,ancho:Math.max(der-izq,abajo-arriba),nombre:n}})
 }
 return destinos
}
