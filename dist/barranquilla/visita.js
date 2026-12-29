import {olimpicaVilla} from './villaTiendas.js'
import {vistaMarisol} from './villaMarisol.js'
import {vistaIpanema} from './ipanema.js'
import {vistasPatio} from './vistasPatio.js'
import {visitaFirenze} from './firenze.js'
import {visitaPlaza} from './miramarPlaza.js'
// El inventario y el mapa comparten la misma posición de visita y miran el frente.
import {bancoRepublica,vistaBanco} from './bancoRepublica.js'
import {numeroVisible} from './direcciones.js'
import {lotes,celdas} from './geografia.js'
import {ocupa} from './huellas.js'

export function frenteDe(b){
 const p=b.huella,j=b.frente*2,l=(j+2)%p.length
 const dx=p[l]-p[j],dz=p[l+1]-p[j+1],d=6/Math.hypot(dx,dz)
 const mirar={x:(p[l]+p[j])/2,z:(p[l+1]+p[j+1])/2}
 return {x:mirar.x-dz*d,z:mirar.z+dx*d,mirar}
}
export const codigo=(k,b)=>(b.osm?'osm':'cat')+'_'+k+'_'+(b.osm||b.catastro)+(b.pieza?'_'+b.pieza:'')
export function visita(red,id){
 if(red.norte?.has(id))return red.norte.get(id)
 if(typeof id==='string'&&id.startsWith('patio_')){
  const clave=id.slice(6),camara=vistasPatio[clave]
  if(!Array.isArray(camara))return
  const k=Number(clave.split('_')[1])
  const b=lotes(red.manzanas.get(k)).find(p=>codigo(k,p)===clave)
  const q=b&&red.modeloNorte(b)
  if(!q)return
  const [x,z,a,elevacion]=camara
  const ancho=Math.min(b.w,b.d),dist=Math.max(2.6,Math.hypot(x-b.x,z-b.z)-Math.max(b.w,b.d)*.5)
  const encuadre=Math.min(.596,Math.max(.42,.565*ancho/dist))
  return {id,x,z,a,elevacion,aPie:true,n:q.n,dir:q.dir,norte:true,fuente:q.fuente,alcance:q.alcance,
   edificio:{encuadre,x:b.x,z:b.z,h:q.alturaJuego??b.h,ancho,nombre:q.n}}
 }
 const m=/^(osm|cat)_(-?\d+)_(\d+)(?:_\d+)?$/.exec(id)
 if(!m)return
 let b=lotes(red.manzanas.get(Number(m[2]))).find(b=>codigo(Number(m[2]),b)===id)
 if(!b&&m[1]==='osm')b=red.sustituciones?.get(Number(m[3]))
 if(!b)return
 return acceso(red,b,id)
}
function acceso(red,b,id){
 if(b.osm===olimpicaVilla&&red.modeloNorte?.(b))return {...red.modeloNorte(b),id,tienda:'Olímpica · Villa Santos'}
 if(b.marisol)return vistaMarisol(id,b)
 if(b.ipanema)return vistaIpanema(id,b)
 if(b.firenze===1||b.firenze===3)return visitaFirenze(b,id)
 if(b.plazaMiramar)return visitaPlaza(b,id)
 if(b.osm===bancoRepublica)return {...vistaBanco,id}
 const makro=b.osm===624138795
 const q=makro?{x:-4023.16,z:-1662.23,mirar:{x:-4024.81,z:-1691.4}}:frenteDe(b)
 const portal=b.portalNorte
 const c=red.accesos?.get(b.osm)||portal||red.cerca(q.x,q.z,1,120)
 const {x,z}=makro?q:c||q
 const tienda=makro?'Makro Villa Santos':b.sucursal?.n
 const anchoAviso=makro?18:b.sucursal?Math.min(b.sucursal.largo*.1,10+2*Math.abs(b.sucursal.u)):0
 const dist=Math.max(1,Math.hypot(x-q.mirar.x,z-q.mirar.z)-.26)
 const encuadre=portal?Math.min(.617,Math.max(.421,.57*Math.max(b.w,b.d)/dist)):anchoAviso*.55/dist
 const angulo=portal?-Math.max(.087,Math.min(.298,Math.atan2(.38*b.h-1,dist))):-.08
 return {id,x,z,tienda,n:portal?.n,dir:portal?.dir,norte:!!portal,a:Math.atan2(q.mirar.x-x,z-q.mirar.z),aPie:true,elevacion:makro?-.118:b.ficha?.nombre?-.047:angulo,mirar:q.mirar,
  edificio:{encuadre,x:b.x,z:b.z,h:b.h,y:b.y||0,ancho:Math.max(b.w,b.d),nombre:portal?.n||b.ficha?.nombre||b.censo?.[1]||(b.numeracion?numeroVisible(b.numeracion[2]):red.barrio(b.x,b.z))}}
}

// En el mapa ampliado se puede seleccionar la planta completa, aun sin un local.
export function edificioEn(red,cache,x,z){
 let q
 celdas(x,z,220,k=>{
  if(q)return
  const arr=cache.get(k)||lotes(red.manzanas.get(k))
  for(const b of arr){
   if(!b.huella||Math.abs(x-b.x)>b.w+b.d||Math.abs(z-b.z)>b.w+b.d||!ocupa(b.huella,x,z,0)||b.huecos?.some(p=>ocupa(p,x,z,0)))continue
   const clave=codigo(k,b),accesoVial=acceso(red,b,clave)
   const casa=vistasPatio[clave]?visita(red,'patio_'+clave):undefined
   const conjunto=red.modeloNorte?.(b)
   const fachada=casa||(conjunto?.plantasFijas?accesoVial:conjunto)||(b.portalNorte?accesoVial:undefined)
   const nombre=fachada?.n||accesoVial.edificio.nombre
   q={...accesoVial,n:nombre+' · '+(b.osm?'OSM '+b.osm:'Cat. '+b.catastro),
    aerea:true,contorno:b.huella,huecos:b.huecos,fachada,
    fuente:conjunto?.fuente,alcance:conjunto?.alcance,exterior:conjunto}
   break
  }
 })
 return q
}
