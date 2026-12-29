// Patinódromo Alex Cujavante. El plano local se orienta como la toma
// aérea de la Alcaldía, con la tribuna en el lado +Z.
export const pistaVilla=[-3471.986,-1174.126,-2.406]
export const recta=60
export const interior=(200-2*recta)/(2*Math.PI)
export const exterior=interior+6

const {cos,sin,hypot,max,min,abs}=Math
const [x,z,a]=pistaVilla,c=cos(a),s=sin(a)
export function puntoPista(u,v){return [x+c*u+s*v,z-s*u+c*v]}

// Suavizar el empalme con la malla de dos metros. El sobreancho mantiene
// los triángulos de la banda exterior y el barandal en el mismo plano.
export function nivelarCujavante(cota){
 // Eje peatonal exterior, extraído de la misma red que usa el juego.
 const paso=[[-28.64,30.02],[-36.54,24.75],[-40.05,22.52],[-48.88,14.53],
  [-53.53,7.76],[-55.41,-1.49],[-57.22,-9.48],[-59.96,-15.99],
  [-61.35,-18.33],[-63.28,-20.08],[-67.42,-22.21]]
 const nodos=[],nivel=cota(x,z)
 for(let X=-3546;X<=-3396;X+=2)for(let Z=-1248;Z<=-1102;Z+=2){
  const u=(X-x)*c-(Z-z)*s,v=(X-x)*s+(Z-z)*c
  const d=hypot(max(0,abs(u)-recta/2),v)
  if(d>=39)continue
  let radio=39
  if(u< -21)for(let j=1;j<paso.length;j++){
   const [a,b]=paso[j-1],du=paso[j][0]-a,dv=paso[j][1]-b
   const p=min(1,max(0,((u-a)*du+(v-b)*dv)/(du*du+dv*dv)))
   const sep=hypot(u-a-p*du,v-b-p*dv)
   radio=min(radio,max(21.655,d+sep-3.25))
  }
  const t=min(1,max(0,(d-21.29)/(radio-21.29)))
  const y=nivel+(cota(X,Z)-nivel)*t*t*(3-2*t)
  nodos.push([X,Z,Math.round(1000*y)])
 }
 return nodos
}

// En la ortofoto el tercio posterior de esta huella es terraza y piscina.
// Mantener la fachada original de la 99 y liberar el patio en las colisiones.
export function plantaCasaCujavante(b,silueta){
 const [u,v]=puntoPista(-14.48,-45.42)
 b.x=u;b.z=v;b.w=18.7;b.d=19.84;b.a=a
 if(silueta)return
 b.parcela=b.huella
 b.huella=new Float32Array([...puntoPista(-5.371,-35.663),
  -3431.5,-1137.5,-3417.4,-1147.6,...puntoPista(-24.845,-36.18)])
 b.frente=1
}
