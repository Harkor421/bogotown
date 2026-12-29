// Estos frentes se dibujan por lote en fachadas.js, incluidos los patios.
// Conservar las huellas visibles permite cargar cada hilera con su propia celda.
import {visitasMarisol,vistaMarisol,portalMarisol} from './villaMarisol.js'
import {visitasIpanema,vistaIpanema,portalIpanema,patioIpanema} from './ipanema.js'
const ficha=id=>'https://www.fincaraiz.com.co/casa-en-venta'+(id===191996489?'':'-en-villa-santos-barranquilla')+'/'+id
export function pasajes48(){
 const marisol=visitasMarisol.map((id,i)=>({...vistaMarisol(id),
  fuente:ficha([194015453,11071758,191959150,194015453][i]),
  alcance:'Fotos del conjunto · Detalles de algunas casas estimados'}))
 const ipanema=visitasIpanema.map((id,i)=>({...vistaIpanema(id),
  fuente:ficha([191996489,194229985,194229985,191996489][i]),
  alcance:'Fotos de la entrada y el pasaje · Detalles estimados'}))
 Object.assign(marisol[0],{residenciaPropia:1244655650,plantasFijas:[1244655652,1244655651,751892513,751892512]})
 Object.assign(ipanema[0],patioIpanema())
 ipanema[0].plantasFijas=[674278658,674278660]
 // El número proviene del vínculo de la vivienda con Catastro. Solo se rotula
 // sobre el muro cuando existe una foto que permita reconocer la placa.
 for(const [q,vistas,portal,num] of [[marisol[0],marisol,portalMarisol,2],[ipanema[0],ipanema,portalIpanema,3]]){
  q.porBloque={}
  for(const [i,osm] of q.plantasFijas.entries()){
   const casas=q.porBloque[osm]=[]
   for(let j=1;j<=num;j++){
    const n=i*num+j,id=q.id+'-casa-'+n
    casas.push([n,id])
    if(vistas.some(v=>v.id===id))continue
    const [x,z,u,v]=portal(n)
    vistas.push({id,x,z,a:Math.atan2(u-x,z-v),elevacion:num===2?-.069:i?-.221:-.095,
     mirar:{x:u,z:v},n:q.n.split(' · ')[0]+' · Casa '+n,dir:q.dir,fuente:q.fuente,
     edificio:{x:u,z:v,h:6.24,ancho:num===2?6.3:4.3,nombre:q.edificio.nombre},
     alcance:'Unidad según Catastro · Acabados estimados',aPie:true,unidad48:true})
   }
  }
 }
 return [...marisol,...ipanema]
}
