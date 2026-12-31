// Lectura de metadatos públicos. El juego y el recuento de evidencia no
// dependen de la red. No se piden contactos, nombres ni observaciones.
import {coordenadas} from './callejero.js'
import {ocupa} from './huellas.js'
export const servicioDistrito='https://geopendata.barranquilla.gov.co/arcgis/rest/services/Catastro/Ofetas_GE/MapServer'
const numero=n=>Number.isSafeInteger(n)&&n>0
const clave=t=>t?.attributes?.objectid??t?.attributes?.OBJECTID
const parametro=(base,param)=>base+'?'+Object.entries({...param,f:'json'}).map(([k,v])=>k+'='+encodeURIComponent(v)).join('&')
function distancia(q,x,z){
 const p=q.huella
 if(!p?.length)return Math.hypot(x-q.x,z-q.z)
 if(ocupa(p,x,z,0))return 0
 let cerca=Infinity
 for(let i=0,j=p.length-2;i<p.length;j=i,i+=2){
  const u=p[i]-p[j],v=p[i+1]-p[j+1],a=x-p[j],b=z-p[j+1]
  const t=Math.max(0,Math.min(1,(a*u+b*v)/(u*u+v*v||1)))
  cerca=Math.min(cerca,Math.hypot(a-t*u,b-t*v))
 }
 return cerca
}
function rectangulo(q){
 let iz=q.x,der=q.x,sur=q.z,norte=q.z
 const p=q.huella||[]
 for(let i=0;i<p.length;i+=2){
  iz=Math.min(iz,p[i]);der=Math.max(der,p[i])
  norte=Math.min(norte,p[i+1]);sur=Math.max(sur,p[i+1])
 }
 const [lat0,lon0]=coordenadas(iz-9.2,sur+9.2)
 const [lat1,lon1]=coordenadas(der+9.2,norte-9.2)
 return [lon0,lat0,lon1,lat1].join(',')
}
export function consultaDistrito(q){
 return parametro(servicioDistrito+'/0/query',{
  geometry:rectangulo(q),geometryType:'esriGeometryEnvelope',inSR:4326,
  spatialRel:'esriSpatialRelIntersects',outFields:'objectid',returnGeometry:true,outSR:4326
 })
}
// El vecino más cercano se evalúa sobre las plantas completas del visor,
// incluso si no está visible con el filtro actual.
export function cotejarDistrito(q,todos,datos){
 const puntos=new Map()
 for(const r of datos){
  const id=clave(r),lon=r.geometry?.x,lat=r.geometry?.y
  if(!numero(id)||!Number.isFinite(lon)||!Number.isFinite(lat))continue
  const x=(lon+74.8)*109288,z=(11-lat)*110615,d=distancia(q,x,z)
  if(d>9)continue
  let otro=Infinity
  for(const t of todos)if(t.id!==q.id){
   otro=Math.min(otro,distancia(t,x,z))
   if(otro+.5<d)break
  }
  if(otro+.5<d)continue
  puntos.set(id,{id,d,compartida:otro-d<2})
 }
 return [...puntos.values()].sort((a,b)=>Number(a.compartida)-Number(b.compartida)||a.d-b.d||a.id-b.id)
}
async function jsonDistrito(url,signal){
 const r=await fetch(url,{signal,credentials:'omit',referrerPolicy:'no-referrer'})
 if(!r.ok)throw Error('HTTP '+r.status)
 const datos=await r.json()
 if(!datos||datos.error)throw Error('Respuesta del servicio')
 return datos
}
function filas(datos,campo){
 if(!Array.isArray(datos?.[campo]))throw Error('Formato del servicio')
 return datos[campo]
}
export async function fotosDistrito(q,todos,signal,leer=jsonDistrito){
 const datos=await leer(consultaDistrito(q),signal)
 const cercanas=cotejarDistrito(q,todos,filas(datos,'features'))
 const resultado={fotos:[],parcial:!!datos.exceededTransferLimit||cercanas.length>15}
 if(!cercanas.length)return resultado
 const puntos=new Map(cercanas.slice(0,15).map(t=>[t.id,t]))
 const tabla=await leer(parametro(servicioDistrito+'/0/queryRelatedRecords',{
  relationshipId:1,objectIds:[...puntos.keys()].join(','),outFields:'objectid',returnGeometry:false
 }),signal)
 const candidatas=new Map()
 resultado.parcial||=!!tabla.exceededTransferLimit
 for(const grupo of filas(tabla,'relatedRecordGroups')){
  const punto=puntos.get(grupo.objectId)
  if(!punto)continue
  for(const registro of filas(grupo,'relatedRecords')){
   const id=clave(registro)
   if(numero(id))candidatas.set(id,punto)
  }
 }
 // Consultar únicamente los índices de adjuntos de las seis filas más próximas.
 // Se abre la imagen en el origen solo al pulsar su enlace.
 const lista=[...candidatas].sort((a,b)=>Number(a[1].compartida)-Number(b[1].compartida)||a[1].d-b[1].d)
 resultado.parcial||=lista.length>6
 const vistas=new Set()
 for(const [id,punto] of lista.slice(0,6)){
  if(signal?.aborted)throw Error('Cancelado')
  const base=servicioDistrito+'/1/'+id+'/attachments'
  const a=await leer(parametro(base,{}),signal)
  for(const t of filas(a,'attachmentInfos')){
   if(!numero(t.id)||!/^image\/(?:jpeg|jpg|png|webp|avif)$/i.test(t.contentType||''))continue
   const url=base+'/'+t.id
   if(vistas.has(url))continue
   vistas.add(url)
   resultado.fotos.push({url,d:punto.d,compartida:punto.compartida})
  }
 }
 return resultado
}
