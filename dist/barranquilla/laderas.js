// Contornos y alturas revisados del sector de Miramar. Ver miramar/MIRAMAR.md.
import {cota} from './terreno.js'

// Centro del pórtico sobre la vía de servicio y eje transversal a la entrada.
export const portico={x:-3844.2,z:-490.2,dx:-.304,dz:-Math.sqrt(1-.304**2),lado:4.48}
export function ocupaPortico(x,z,r,y){
 const p=portico,X=x-p.x,Z=z-p.z
 if(Math.abs(X)>7+r||Math.abs(Z)>7+r)return false
 const u=Math.abs(p.dx*X+p.dz*Z),v=Math.abs(p.dx*Z-p.dz*X)
 if(v>.56+r||u>p.lado+.51+r)return false
 const altura=cota(x,z)+y-cota(p.x,p.z)
 return altura<5.62&&(Math.abs(u-p.lado)<.46+r||altura>4.38-r)
}

export function pisosDelConjunto(id){
 if(id===684556877)return 4
 if(id>=674258132&&id<=674258140)return 2
}
export function instalarMiramar(red,datos){
 if(!datos)return
 const excluidos=new Set(),parejas=new Map()
 red.sustituciones=new Map()
 for(const q of datos.torres){
  const b={...q,huella:Float32Array.from(q.huella),huecos:q.huecos.map(p=>Float32Array.from(p)),
   tipo:'torre',semilla:q.catastro,h:q.pisos*3.12}
  const i=Math.floor(b.x/256),j=Math.floor(b.z/256),k=i*1000+j
  if(!red.manzanas.has(k))red.manzanas.set(k,{n:0,i,j})
  const m=red.manzanas.get(k)
  ;(m.laderas??=[]).push(b)
  for(const id of q.reemplaza){
   excluidos.add(id)
   if(!red.sustituciones.has(id))red.sustituciones.set(id,b)
  }
  if(b.perfil==='tarragona'){
   if(!parejas.has(b.catastro))parejas.set(b.catastro,[])
   parejas.get(b.catastro).push(b)
  }
 }
 // Cada torre tiene dos alas que comparten un nivel de piso sobre la loma.
 for(const [a,b] of parejas.values()){
  a.apoyo=b.apoyo=[...a.huella,...b.huella]
  a.nucleo=Float32Array.from([...a.huella.slice(20,24),...b.huella.slice(20,24)])
 }
 for(const [k,m] of red.manzanas)if(k>=-18020&&k<=-12000){
  m.reemplazos=excluidos
  m.pisosMiramar=datos.pisos
 }
}
export function apoyoMiramar(b){
 const id=b.osm
 if(id===684556877)b.perfil='garaje'
 if(id===684565495)b.perfil='horizontes'
 if(id===674258131||id>=967883206&&id<=967883209)b.perfil='brisas'
 if(id===674258132)b.perfil='salon'
 if(id>=674258133&&id<=674258140){
  b.perfil='hileras'
  b.casas=[8,7,6,5,8,7,6,5][id-674258133]
 }
 if(!b.perfil)return
 if(b.perfil==='garaje')b.h=11.4
 if(b.perfil==='salon')b.h=7.25
 if(b.perfil==='hileras')b.h=6.45
 if(b.perfil==='salon'||b.perfil==='brisas'||b.perfil==='barcelona'||b.perfil==='tarragona'||b.perfil==='horizontes'||b.perfil==='montreal'){
  const p=b.apoyo||b.huella
  if(!p)return
  let c=-Infinity
  for(let j=0;j<p.length;j+=2)c=Math.max(c,cota(p[j],p[j+1]))
  b.y=Math.max(0,c-.55-cota(b.x,b.z))
 }
}
