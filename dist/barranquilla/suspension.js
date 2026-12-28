import {cotaHueco,huecos} from './pavimento.js'
import {alturaDrenaje} from './drenajes.js'
import {alturaAnden} from './andenesRotos.js'

const {sin,cos,abs,hypot,min,max}=Math
// Semivía, coordenada Z de cada eje, radio y semiancho de la banda de rodadura.
// Se usan las posiciones de las ruedas dibujadas en vehiculos.js.
const medidas={taxi:[.787,-1.217,1.217,.293,.087],auto:[.869,-1.386,1.386,.337,.101],
 bus:[1.136,-3.313,3.523,.493,.117],moto:[0,-.748,.748,.302,.043],bici:[0,-.576,.576,.334,.013]}
const zonas=[...huecos,{x:1623.475,z:930.919},{x:1759.797,z:946.443},{x:1285.95,z:951.98},{x:1315,z:942.5},{x:1420,z:921}]
function cerca(x,z){
 for(const q of zonas)if(abs(q.x-x)<10&&abs(q.z-z)<10)return true
 return false
}
export const cotaVial=(x,z)=>cotaHueco(x,z)||alturaDrenaje(x,z)||alturaAnden(x,z)
// La rueda apoya sobre la cota más alta bajo su arco, incluidos ambos hombros.
// Una fisura estrecha no hace bajar el neumático hasta el fondo.
function apoyo(x,z,c,s,radio,banda){
 let y=-radio
 for(let i=-4;i<=4;i++){
  const u=i*radio*.19,caida=radio-Math.sqrt(radio*radio-u*u)
  const X=x+s*u,Z=z-c*u
  for(const a of [-banda,0,banda])y=max(y,cotaVial(X+c*a,Z+s*a)-caida)
 }
 return y
}
export function contactos(tipo,x,z,a){
 const [ancho,fondo,atras,radio,banda]=medidas[tipo],c=cos(a),s=sin(a)
 const q=(u,v)=>apoyo(x+c*u-s*v,z+s*u+c*v,c,s,radio,banda)
 const fi=q(-ancho,fondo),fd=ancho?q(ancho,fondo):fi
 const ti=q(-ancho,atras),td=ancho?q(ancho,atras):ti
 const cabeceo=(fi+fd-ti-td)*.5/(atras-fondo)
 const balanceo=ancho?(fd+td-fi-ti)*.25/ancho:0
 return {y:(fi+fd+ti+td)*.25+cabeceo*(atras+fondo)*.5,cabeceo,balanceo,ruedas:[fi,fd,ti,td]}
}
const plano={y:0,cabeceo:0,balanceo:0,ruedas:[0,0,0,0]}
const estado=new WeakMap()
export const postura=p=>estado.get(p)||plano
export const reiniciarSuspension=p=>estado.delete(p)
export function rodar(p,dt,x0,z0,frenar=false){
 if(!medidas[p.tipo]){estado.delete(p);return}
 let e=estado.get(p)
 if(!cerca(p.x,p.z)){if(e)estado.delete(p);return}
 const dx=p.x-x0,dz=p.z-z0,d=hypot(dx,dz)
 if(!e||!dt||d>8){
  e={...contactos(p.tipo,p.x,p.z,p.a),vy:0,vcabeceo:0,vbalanceo:0}
  estado.set(p,e);return
 }
 // Subpasos de 5 cm para no saltar un resalto a alta velocidad. Integración
 // semiimplícita de un resorte amortiguado para cada grado de libertad del chasis.
 const n=max(1,Math.ceil(d/.05),Math.ceil(dt*120)),paso=dt/n
 let perdida=0
 for(let k=1;k<=n;k++){
  const q=contactos(p.tipo,x0+dx*k/n,z0+dz*k/n,p.a)
  for(const [j,y] of q.ruedas.entries())perdida+=min(.09,abs(y-e.ruedas[j]))
  e.ruedas=q.ruedas
  for(const eje of ['y','cabeceo','balanceo']){
   const v='v'+eje,w=eje==='y'?17:19
   e[v]+=(w*w*(q[eje]-e[eje])-1.37*w*e[v])*paso
   e[eje]+=paso*e[v]
  }
 }
 if(frenar&&d>0)p.v*=Math.exp(-min(.095,perdida*.147))
}
