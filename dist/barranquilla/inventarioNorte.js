import {claveVolumenNorte} from './volumenesNorte.js'
// Cobertura por pieza. La revisión visual se registra aparte del modelo.
// Cada fila se puede volver a localizar con el identificador del juego.
import {indiceBarrios} from './barrios.js'
import {lotes} from './geografia.js'
import {codigo,frenteDe} from './visita.js'
import {ocupa} from './huellas.js'
import {coordenadas,enlacePanorama} from './callejero.js'
export const zonas=['Villa Santos','Riomar','Altos De Riomar','Buenavista','Palmas Del Rio']
export function inventarioNorte(red,conPlano=false){
 const poligonos=red.base.pot.filter(q=>zonas.includes(q[0]))
 const sector=indiceBarrios(poligonos)
 const celdas=new Set()
 for(const [,,,anillos] of poligonos){
  const x=[],z=[]
  for(const p of anillos)for(let i=0;i<p.length;i+=2){x.push(p[i]/2560);z.push(p[i+1]/2560)}
  for(let i=Math.floor(Math.min(...x));i<=Math.max(...x);i++)
  for(let j=Math.floor(Math.min(...z));j<=Math.max(...z);j++)celdas.add(i*1000+j)
 }
 const conjuntos=[...red.residencias.values()].filter(q=>q.contorno)
 const filas=[]
 for(const k of celdas)for(const b of lotes(red.manzanas.get(k))){
  const barrio=sector(b.x,b.z)
  if(!barrio)continue
  const modelo=red.modeloNorte(b),id=codigo(k,b)
  const conjunto=conjuntos.find(q=>ocupa(q.contorno,b.x,b.z,0))
  const casas=modelo?.porBloque?.[b.osm]
  const hilera=casas&&modelo.edificio.nombre+' · Casas '+casas[0][0]+' a '+casas.at(-1)[0]
  const nombre=b.antejardin?(b.osm===696668456?'Antejardín de la 59':'Antejardín de la 59B'):hilera||modelo?.n||b.ficha?.nombre||b.sucursal?.n||conjunto?.n||b.censo?.[1]||''
  const direccion=modelo?.dir||b.numeracion?.[2]||conjunto?.dir||b.censo?.[4]||''
  const p=b.huella&&b.frente!=null?frenteDe(b):null
  const c=red.norte.get(modelo?.vistasPorHuella?.[b.osm])||modelo||red.accesos?.get(claveVolumenNorte(b))||b.portalNorte||red.cerca(p?.x??b.x,p?.z??b.z,1,120)||p
  const m=p?.mirar||b
  const enlace=c?enlacePanorama(c.x,c.z,modelo?c.a:Math.atan2(m.x-c.x,c.z-m.z)):''
  // La silueta se registra por pieza. La altura original del solar puede
  // ser la de una casa anterior o una estimación genérica de seis metros.
  const volumen=red.manzanas.get(k)?.volumenesNorte?.get(b.osm)
  const altura=b.antejardin?0:volumen?.[0]??modelo?.alturaJuego??b.h
  const niveles=b.antejardin?0:volumen?.[2]??modelo?.pisosJuego??(b.pisos||0)
  const [lat,lon]=coordenadas(b.x,b.z)
  filas.push({id,barrio,nombre,direccion,huella:conPlano?b.huella:undefined,modelo:modelo?.id||'',x:b.x,z:b.z,lat,lon,
   pisos:niveles,alto:+altura.toFixed(2),tipo:b.antejardin?'antejardín':modelo?.tipoJuego??b.tipo,material:b.materiales?.slice(1)||[],enlace})
 }
 return filas.sort((a,b)=>zonas.indexOf(a.barrio)-zonas.indexOf(b.barrio)||b.alto-a.alto||a.id.localeCompare(b.id))
}
