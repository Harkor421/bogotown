// Hilera de dos pisos en Altos de Riomar. Cada contorno conserva su acceso.
// Las placas son pistas, sin rótulos ni negocios asignados a las viviendas.
// © colaboradores de OpenStreetMap, ODbL. Ver norte/rioEscalones64C.md.
const {sin,cos,atan2,min}=Math
// Centro de la planta, ángulo, posición del andén, referencia, piezas locales.
// Cada pieza va de izquierda a derecha y de fondo a frente. Las primeras
// cinco y la última tienen dimensiones y retranqueos propios.
const a=2.429825
const casas=[
 [-1875.5,-1908,2.48,15.42,89,[[-3.25,3.27,-5.32,5.21]]],
 [-1880.9,-1915.3,2.409,13.2,0,[[-2.95,3.04,-3.3,3.37]]],
 [-1893,-1920,2.411,17.24,117,[[-7.34,5.321,-3.11,7.781],[-3.373,2.259,7.781,8.979],
  [.176,6.629,-8.98,-3.11],[5.321,6.629,-3.11,2.051],[6.629,7.306,-1.114,2.051]]],
 [-1903.9,-1931.2,a,15.5,131,[[-4.284,4.247,-7.116,7.064]]],
 [-1910.7,-1936.3,a,15.56,137,[[-4.035,4.089,-7.561,7.647]]],
 [-1916.7,-1940,a,16.24,0,[[-2.336,2.338,-5.854,5.937]]],
 [-1923.3,-1945,a,16.26,149,[[-5.672,5.726,-6.433,6.449]]],
 [-1929.8,-1951,a,15.65,161,[[-2.87,2.804,-6.227,6.161]]],
 [-1933.9,-1956,a,14.33,167,[[-3.391,3.461,-6.847,6.786]]],
 [-1940.5,-1959.7,a,15.6,173,[[-3.295,3.37,-5.059,4.994]]],
 [-1945.7,-1964.4,a,15.21,179,[[-3.43,3.55,-6.317,6.309]]],
 [-1954.1,-1967.9,a,17.77,185,[[-4.833,4.901,-3.206,9.088],[-2.115,4.901,-9.048,-3.206]]]
]
const tonos=[0xe5dccc,0xe7e6df,0xd5d2c6,0xf1e9d7,0xdfd9cc,0xd1cec3]
const blanco=0xf2eee5,caliza=0xcabda6,marco=0x363838,azul=0x435c63,
 bronce=0x63584b,barro=0x92674f
function punto([x,z,A],u,v){return [x+u*cos(A)+v*sin(A),z-u*sin(A)+v*cos(A)]}
function pintar(d,i){
 const o=casas[i],[x,z,A,paso,,piezas]=o
 d.orientar(x,z,A)
 const b=(u,y,v,w,h,f,c)=>d.caja(u,y,v,w,h,f,0,c)
 const tono=tonos[(i*5+1)%6],borde=i%3===1?blanco:caliza
 // Cada vivienda se apoya en su cota. La cornisa queda dentro del ancho
 // de la parcela incluso donde dos muros comparten lindero.
 for(const [iz,de,fondo,frente] of piezas){
  const w=de-iz,f=frente-fondo,u=(de+iz)*.5,v=(frente+fondo)*.5
  b(u,2.685,v,w,6.668,f,tono)
  b(u,6.083,v,w,.188,f,borde)
  b(u,6.203,v,w-.118,.074,f-.133,0xa5a39c)
 }
 function ventana(u,y,v,w,h,s=1){
  b(u,y,v,w,h,.093,marco)
  b(u,y,v+s*.06,w-.09,h-.086,.042,azul)
  if(!d.detalle)return
  b(u,y-h*.5,v+s*.104,w+.114,.086,.244,borde)
  d.perfiles(u,y,v+s*.092,w-.093,h-.079,.044,w>2?3:2,false,marco)
 }
 function acceso(l,r,v,j){
  const w=r-l,u=(l+r)*.5,mano=(i+j)%2?-1:1
  const m=marco,g=mano*(w*.211),porton=w>5.42,ancho=min(3.484,w*.478)
  const p=u-g,t=u+g
  b(u,.093,v,w-.028,.812,.084,caliza)
  b(u,3.138,v+.139,w-.028,.226,.46,borde)
  const madera=i%3===2?bronce:barro
  b(p,1.333,v+.044,1.271,2.597,.118,m)
  b(p,1.328,v+.115,1.135,2.442,.053,madera)
  if(d.detalle){
   b(p+.361*mano,1.252,v+.182,.044,.421,.059,blanco)
   b(p,2.351,v+.151,1.045,.246,.025,azul)
   for(let k=0;k<2;k++)b(p,-.181-k*.118,v+.231+k*.31,1.472,.51,.36,caliza)
  }
  const limite=paso-.382
  d.adoquin(p,(v+limite)*.5,1.447,limite-v,0xc8b9a1)
  if(porton){
   b(t,1.115,v+.043,ancho,2.746,.113,marco)
   b(t,1.116,v+.124,ancho-.141,2.658,.073,i%2?bronce:0x79786f)
   d.perfiles(t,1.145,v+.188,ancho-.243,2.384,.035,8,true,0xa29483)
   d.adoquin(t,(v+limite)*.5,ancho-.069,limite-v,0xafa99e)
  }else ventana(t,1.576,v+.022,w*.337,1.483)
  // Subdivisión según el ancho disponible, sin copiar una fachada vecina.
  ventana(p,4.609,v+.016,min(1.937,w*.327),1.425)
  ventana(t,4.59,v+.016,min(2.748,w*.366),1.611)
  if(i%3!==2){
   const q=min(w*.423,2.944)
   b(t,3.556,v+.31,q,.186,.738,blanco)
   for(const y of [3.724,4.36])b(t,y,v+.614,q,.055,.062,marco)
   d.perfiles(t,4.035,v+.613,q-.112,.61,.043,22,false,marco)
  }
  if(d.detalle){
   b(u,5.689,v+.189,w-.084,.116,.48,blanco)
   for(const signo of [-1,1])b(u+signo*(w*.5-.118),1.399,v+.041,.126,3.284,.116,borde)
  }
 }
 const [l,r,f,v]=piezas[0]
 if(i===2){
  acceso(-3.373,2.259,8.979,0)
  for(const y of [1.649,4.541]){
   ventana(-5.401,y,v+.015,2.417,1.451)
   ventana(3.861,y,v+.015,1.885,1.396)
  }
 }else if(i===6){
  // Las placas 91-149 y 91-155 caen dentro del mismo contorno.
  acceso(l,-.73,v,0)
  acceso(-.73,r,v,1)
 }else acceso(l,r,v,0)
 // Las tapias contiguas no reciben ventanas. El fondo sigue el escalón.
 const fondo=(a,b,v)=>{
  const n=Math.ceil((b-a)/3.92),w=(b-a)/n
  for(let k=0;k<n;k++)for(const y of [1.55,4.579])
   ventana(a+(k+.5)*w,y,v,min(w*.59,1.783),1.203,-1)
 }
 if(i===2){
  fondo(l,.076,f)
  fondo(.176,6.629,-8.98)
 }else if(i===11)fondo(-2.115,r,-9.048)
 else fondo(l,r,f)
 d.orientar()
}
function vista(i,u=0,numero=casas[i][4]){
 const o=casas[i],[x,z]=punto(o,u,o[3])
 const nombre=numero?'Cerca de 91-'+numero:'Frente de '+(i===1?'seis':'cinco')+' metros'
 return {vista:numero?'placa-'+numero:'retranqueo',nombre,origen:[x,z],ojo:[x,1.65,z],
  rumbo:-o[2],inclinacion:-.223,campo:56}
}
function tramo(id,n,placas,indices,i){
 const o=casas[i],[x,z]=punto(o,0,o[3])
 const perspectivas=indices.flatMap(j=>j===6?[vista(j,-3.21),vista(j,2.45,155)]:[vista(j)])
 const alto=o[3]+5.38,[u,v]=punto(o,0,alto)
 perspectivas.push({vista:'fila',nombre:'Escalonamiento de las cubiertas',
  origen:[o[0],o[1]],ojo:[u,25.24,v],rumbo:-o[2],inclinacion:atan2(19.22,alto),campo:55})
 return {id:'riomar-64c-'+id,n,dir:'Carrera 64C · '+placas+' · Altos de Riomar',
  x,z,a:-o[2],radio:123,elevacion:-.218,alturaJuego:6.24,pisosJuego:2,perspectivas,
  ocultar:indices.map(j=>casas[j].slice(0,2)),dibujar(d){for(const j of indices)pintar(d,j)},
  edificio:{x:o[0],z:o[1],h:6.24,ancho:indices.length*7.85,encuadre:.604,nombre:n},
  fuente:'https://www.openstreetmap.org/way/'+(674264167+i),
  alcance:'Contornos de dos pisos y placas cercanas. Vanos, colores, puertas y cubiertas estimados. Pendiente foto del frente.'}
}
export const rioEscalones64C=[
 tramo('89','Casas del primer tramo de la 64C','cerca de 91-89 a 91-117',[0,1,2],1),
 tramo('131','Casas de la 64C junto a la calle 92','cerca de 91-131 a 91-155',[3,4,5,6],5),
 tramo('167','Casas del último tramo de la 64C','cerca de 91-161 a 91-185',[7,8,9,10,11],9)
]
