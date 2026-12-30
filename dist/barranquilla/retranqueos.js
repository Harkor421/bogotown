// El piso inicial de un cuerpo incluye su borde inferior. Las alturas se
// reparten según la altura ya resuelta del lote para no sustituir cotas OSM.
import {ocupaRosario,alturaRosario} from './rosario.js'
import {ocupaMuseoCaribe} from './museoCaribe.js'
import {ocupa} from './huellas.js'
export function plantasAltas(perfil,pisos,h){
 if(!perfil||perfil.length<3||perfil[0]!==pisos)return
 const secciones=[]
 for(let k=2;k<perfil.length;k++){
  const [desde,...anillos]=perfil[k]
  const hasta=k+1===perfil.length?pisos:perfil[k+1][0]-1
  const y=h*(desde-1)/pisos
  secciones.push({desde,hasta,y,h:h*hasta/pisos,anillos:anillos.map(p=>Float32Array.from(p,q=>q*.1))})
 }
 return secciones
}
export function ocupaEdificio(b,x,z,r,y){
 if(b.antejardin)return false
 if(alturaRosario(b.osm))return ocupaRosario(b,x,z,r,y)
 if(b.osm===790712093)return ocupaMuseoCaribe(b,x,z,r,y)
 if(y>b.h)return false
 if(b.marisol&&y<2.83)return b.bajosMarisol.some(p=>ocupa(p,x,z,r))
 if(b.retranqueos)for(let k=b.retranqueos.length-1;k>=0;k--){
  const t=b.retranqueos[k]
  if(y>t.y)return t.anillos.some(p=>ocupa(p,x,z,r))
 }
 if(b.nucleo&&ocupa(b.nucleo,x,z,r))return true
 if(!ocupa(b.huella,x,z,r))return false
 return !b.huecos?.some(q=>ocupa(q,x,z,0)&&!rozaBorde(q,x,z,r))
}
function rozaBorde(q,x,z,r){
 for(let j=0;j<q.length;j+=2){
  const k=(j+2)%q.length,u=q[k]-q[j],v=q[k+1]-q[j+1]
  const t=Math.min(1,Math.max(0,((x-q[j])*u+(z-q[j+1])*v)/(u*u+v*v||1)))
  if((q[j]+t*u-x)**2+(q[j+1]+t*v-z)**2<r*r)return true
 }
 return false
}
// Una caja por cuerpo en el horizonte. El detalle próximo toma los anillos completos.
export function silueta(b){
 const t=b.retranqueos
 if(!t||b.porteria)return [b]
 const c=Math.cos(b.a),s=Math.sin(b.a)
 const lista=[{...b,h:t[0].y}]
 for(const q of t)for(const p of q.anillos){
  let izq=Infinity,der=-Infinity,frente=-Infinity,atras=Infinity
  for(let j=0;j<p.length;j+=2){
   const u=p[j]*c-p[j+1]*s,v=p[j]*s+p[j+1]*c
   izq=Math.min(izq,u);der=Math.max(der,u)
   frente=Math.max(frente,v);atras=Math.min(atras,v)
  }
  const u=(izq+der)/2,v=(atras+frente)/2
  // Las alas conservan el mismo piso de referencia aunque su centro
  // quede a otra cota de la ladera.
  lista.push({a:b.a,semilla:b.semilla,x:u*c+v*s,z:v*c-u*s,y:q.y,baseX:b.x,baseZ:b.z,baseY:b.y||0,w:der-izq,d:frente-atras,h:q.h-q.y})
 }
 return lista
}
