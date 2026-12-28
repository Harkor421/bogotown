// Mismo catálogo en mapa, inventario, enlaces de visita y edición portátil.
// El enlace incluye el establecimiento, sin depender del orden de la lista.
import {directorio,porLugar} from './sucursales.js'
import {tiendasInteriores} from './interiores.js'
import {tiendasBuenavista2} from './planoBuenavista2.js'
import {tiendasVilla} from './planoVilla.js'
import {comerciosAmericano} from './directorioAmericano.js'
import {comerciosMiramar} from './directorioMiramar.js'

import {puestosAtrio} from './puestosAtrio.js'
const modulo='frente del módulo'
export const destinosComerciales=[
 ...[...tiendasInteriores(),...tiendasVilla(),...tiendasBuenavista2()].map(q=>({...q,acceso:modulo,interior:true})),
 ...directorio.map(([id,n,indice])=>{
  const puesto=puestosAtrio[id][indice]||undefined
  const acceso=!puesto?'atrio':(id==='portal'?indice<30||indice===51:indice<11)?modulo:'vista desde el atrio'
  return {id,n,acceso,interior:true,puesto}
 }),
 ...comerciosAmericano.map(([numero,n])=>({id:'americano',n:n+' · Americano · '+numero,acceso:'exterior',estado:'directorio oficial'})),
 ...comerciosMiramar.map(([numero,n])=>({id:'miramar',n:n+' · Miramar · '+numero,acceso:'exterior',estado:'referencia parcial'})),
 {id:'parqueadero-villa',n:porLugar.get('parqueadero-villa').n,acceso:'exterior',estado:'ficha del centro'}
]
export function enlaceLocal(q){
 const p=new URLSearchParams({idioma:'es',lugar:q.id,local:q.n})
 if(q.interior)p.set('interior','1')
 return '?'+p
}
export function entradaLocal(id,n){
 return n&&destinosComerciales.find(q=>q.id===id&&q.n===n)?.puesto||undefined
}
