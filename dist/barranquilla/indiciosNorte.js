// Sugerencias para el visor de revisión. La capa 105 registra nomenclatura,
// no fotografías ni una relación directa entre placa y edificación.
import {llegadaDireccion,numeroVisible,claveDireccion} from './direcciones.js'
import {enlacePanorama} from './callejero.js'
const {abs,floor,hypot,max,min}=Math

function primeraCara(p,cam,dx,dz){
 let primera=Infinity,util=false
 for(let j=0,k=p.length-2;j<p.length;k=j,j+=2){
  const u=p[k]-cam.x,v=p[k+1]-cam.z,ex=p[j]-p[k],ez=p[j+1]-p[k+1]
  const det=dx*ez-dz*ex
  if(abs(det)<.0001)continue
  const t=(u*ez-v*ex)/det,s=(u*dz-v*dx)/det
  if(t<0||t>=primera||s<0||s>1)continue
  const l=hypot(ex,ez)
  primera=t
  util=l>=3.1&&min(s,1-s)*l>=.65&&abs(det)>.78*l
 }
 return {t:primera,util}
}
function llave(x,z){return floor(x/48)*10000+floor(z/48)}
export function indiciosNorte(red,filas){
 const indice=new Map(),usadas=new Set(),puntos=new Map(),resultado=new Map()
 let oeste=Infinity,este=-Infinity,sur=-Infinity,norte=Infinity
 for(const q of filas){
  if(q.direccion)usadas.add(claveDireccion(q.direccion))
  const p=q.huella
  if(!p?.length)continue
  let x=Infinity,X=-Infinity,z=Infinity,Z=-Infinity
  for(let j=0;j<p.length;j+=2){
   x=min(x,p[j]);X=max(X,p[j]);z=min(z,p[j+1]);Z=max(Z,p[j+1])
  }
  oeste=min(oeste,x);este=max(este,X);norte=min(norte,z);sur=max(sur,Z)
  // El punto de nomenclatura está como máximo a 38 m del eje de su vía.
  // Incluir celdas vecinas evita perder la primera pared al pasar de manzana.
  for(let i=floor((x-48)/48);i<=floor((X+48)/48);i++)
   for(let j=floor((z-48)/48);j<=floor((Z+48)/48);j++){
    const k=i*10000+j
    if(!indice.has(k))indice.set(k,[])
    indice.get(k).push(q)
   }
 }
 for(const [eje,calle] of Object.entries(red.numeracion||{})){
  for(const [numero,[u,v]] of Object.entries(calle)){
   const x=u/10,z=v/10
   if(x<oeste-10||x>este+10||z<norte-10||z>sur+10)continue
   const clave=eje+' '+numero,id=u+','+v
   puntos.set(id,puntos.has(id)?null:{clave,x,z})
  }
 }
 for(const placa of puntos.values()){
  if(!placa||usadas.has(placa.clave))continue
  const cam=llegadaDireccion(red,placa)
  if(!cam)continue
  const dist=hypot(cam.x-placa.x,cam.z-placa.z)
  if(dist<3||dist>38)continue
  const dx=(placa.x-cam.x)/dist,dz=(placa.z-cam.z)/dist
  let primero,segundo=Infinity
  for(const q of indice.get(llave(placa.x,placa.z))||[]){
   const cara=primeraCara(q.huella,cam,dx,dz)
   if(cara.t>=segundo)continue
   if(!primero||cara.t<primero.t){
    segundo=primero?.t??Infinity
    primero={...cara,q}
   }else segundo=cara.t
  }
  if(!primero?.util||segundo-primero.t<2||primero.t<3)continue
  const {q,t}=primero
  if(q.modelo||q.direccion||t-dist>9||dist-t>4.5)continue
  if(resultado.has(q.id)){resultado.set(q.id,null);continue}
  resultado.set(q.id,{clave:placa.clave,n:numeroVisible(placa.clave),
   separacion:+abs(t-dist).toFixed(1),x:placa.x,z:placa.z,
   enlace:enlacePanorama(cam.x,cam.z,cam.a)})
 }
 for(const [id,p] of resultado)if(!p)resultado.delete(id)
 return resultado
}
