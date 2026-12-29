import {delimitar,dibujarRecinto} from './recintosNorte.js'
// Calle 96 entre las carreras 59 y 59B. Cada vivienda mantiene su planta.
// El contorno y las alturas se documentan por separado de las referencias
// del cerramiento en source/barranquilla/norte/rioCalle96.md.
const {PI,cos,sin}=Math
const X=-2319.4,Z=-1896.7,A=-.359,C=cos(A),S=sin(A)
const cal=0xf8f6ec,estuco=0xe9e6da,piedra=0xc7bcab,aluminio=0xc1c9c6,
      hierro=0x474740,vidrio=0x4c6068,madera=0x67473a
const punto=(u,v)=>[X+C*u+S*v,Z-S*u+C*v]
const caja=d=>(x,y,z,w,h,f,t)=>d.caja(x,y,z,w,h,f,0,t)

// Coordenadas y semianchos medidos en los ejes de cada fila, en orden
// de oeste a este. En los entrantes se anota la franja que llega a la
// alineación, conservando el fondo del resto de la vivienda.
const norte=[
 [-2328.8,-1918.2,3.332,5.644,5.718],
 [-2322.4,-1915.7,3.327,5.722,5.647],
 [-2316.1,-1913.4,3.337,5.653,5.731],
 [-2309.7,-1910.9,3.327,5.719,5.644],
 [-2303.4,-1908.6,3.332,5.668,5.719],
 [-2297,-1906.2,3.336,5.634,5.727],
 [-2290.6,-1903.8,3.332,5.665,5.687],
 [-2284.3,-1901.4,3.317,5.688,5.641]
]
const sur=[
 [-2343.8,-1905.9,3.176,5.788,5.795],
 [-2337.7,-1903.6,3.077,5.728,3.412,-3.077,-.091,5.734],
 [-2331.7,-1901.2,3.171,5.682,3.146,-.864,3.171,5.756],
 [-2325.6,-1899,3.137,5.719,3.043,-3.137,1.301,5.843],
 [-2319.4,-1896.7,3.186,5.607,4.462,-.016,3.186,5.761],
 [-2313.2,-1894.5,3.191,5.711,4.395,-3.191,2.301,5.774],
 [-2307.1,-1891.9,3.231,5.401,5.371],
 [-2300.9,-1889.8,2.976,5.738,5.674],
 [-2295.4,-1886.6,3.103,4.735,4.822],
 [-2288.9,-1885.2,3.145,5.718,5.763]
]

function vivienda(d,fila,j,giro){
 const [x,z,w,trasera,frente,izq,der,punta]=fila[j]
 d.orientar(x,z,A+(giro?PI:0))
 const c=caja(d)
 const umbral=giro?.098:.436
 const terracota=j%3===2?0x9d5d46:0xad7357
 const techo=j%3===1?0xe8e3d6:cal
 const borde=punta??frente
 const retranqueo=punta&&izq>-w?1:punta?-1:j%2?1:-1
 function bloque(u,v,a,b,altura,tono){
  c((u+v)/2,(altura-1.252)/2,(a+b)/2,v-u,altura+1.252,b-a,tono)
 }
 bloque(-w,w,-trasera,frente,3.12,estuco)
 if(punta){
  bloque(izq,der,frente-.017,punta,3.103,techo)
  c((izq+der)/2,3.048,(frente+punta)*.5,der-izq+.043,.137,punta-frente+.076,cal)
 }
 c(0,3.084,(frente-trasera)*.5,2*w+.066,.098,frente+trasera+.083,techo)
 c(0,3.143,-trasera+.047,2*w,.183,.172,cal)
 // Los escalones tienen alturas distintas en las dos aceras del paso.
 const lado=retranqueo
 const centro=punta?(izq+der)/2:lado*1.412
 const ancho=punta?der-izq:2.876
 const acceso=punta&&w*2-ancho>1.564?(izq>-w?(-w+izq)/2:(der+w)/2):-lado*1.331
 const puerta=punta&&acceso>izq&&acceso<der?punta:frente
 c(acceso,umbral+1.065,puerta+.056,1.086,2.137,.108,j%3?madera:0x574037)
 c(acceso,umbral+2.236,puerta+.356,1.656,.126,.801,techo)
 for(const s of [-1,1])c(acceso+s*.579,umbral+1.051,puerta+.096,.101,2.151,.153,piedra)
 c(acceso,umbral-.167,puerta+.344,1.547,.329,.774,piedra)
 c(acceso,umbral-.259,puerta+.911,1.531,.181,.369,terracota)
 const cristal=Math.min(2.003,ancho-.587)
 const luz=umbral+1.373
 c(centro,luz,borde+.054,cristal,1.214,.097,vidrio)
 c(centro,luz-.659,borde+.128,cristal+.189,.129,.284,cal)
 c(centro,luz+.793,borde+.171,cristal+.313,.158,.455,cal)
 c(centro,umbral+.248,borde+.387,cristal+.083,.463,.687,techo)
 for(let k=0;k<(d.detalle?7:3);k++){
  const n=d.detalle?7:3
  d.esfera(centro+cristal*((k+.5)/n-.5),umbral+.493+.051*sin(k+2*j),borde+.385,
   .698*cristal/n,.193,.247,k%2?0x52783f:0x6e8b47)
 }
 // Los testeros a la calle y al pasaje oriental quedan independientes.
 for(const a of [-1,1])c(a*1.401,1.686,-trasera-.052,1.316,.973,.097,vidrio)
 if(!j||j===fila.length-1){
  const s=(giro?-1:1)*(j?1:-1)
  for(const v of [-3.168,.141,3.131]){
   c(s*(w+.05),1.631,v,.11,1.242,1.602,vidrio)
   c(s*(w+.112),.954,v,.249,.129,1.761,cal)
   if(d.detalle)for(const u of [-.262,.262])c(s*(w+.119),1.628,v+u,.042,1.234,.05,aluminio)
  }
 }
 if(!d.detalle)return
 for(let i=0;i<=3;i++)c(centro+cristal*(i/3-.5),luz,borde+.123,.048,1.25,.058,aluminio)
 for(const s of [-1,1])c(centro,luz+s*.608,borde+.127,cristal+.086,.062,.061,aluminio)
 for(let k=0;k<5;k++)c(acceso,umbral+.306+k*.37,puerta+.124,.901,.037,.045,0x483429)
 c(acceso+.411,umbral+1.001,puerta+.15,.042,.269,.056,aluminio)
 c(acceso-.701,umbral+1.681,puerta+.15,.142,.236,.171,hierro)
 c(acceso-.7,umbral+1.679,puerta+.239,.095,.132,.044,0xffefd1)
 if(punta&&puerta===frente){
  d.adoquin(acceso,(borde+frente)/2+.699,1.508,borde-frente+.42,0xad8269)
 }
}

// Las dos hileras tienen profundidades distintas. El límite del fondo
// sigue el callejón vecino y deja su ancho libre.
const tramos=[[-26,-10.496,5],[-6.364,6.94,4]]
const lado=v=>punto(-34-.332*v,v)
const L=lado(-26),R=lado(6.94),U=punto(35.09,-26),V=punto(36.83,6.94)
const patio96=delimitar(-960059056,Float32Array.from([...L,...U,...V,...R]),
 [[...punto(-31.19,-8.43),...punto(35.31,-8.43)]],
 tramos.map(([i,f])=>[...lado(i),...lado(f)]),
 [[...L,...U],[...U,...V],[...V,...R]],2.49)

function cerramiento(d){
 const c=caja(d)
 // El muro sigue la calle oblicua. Dejar 4,35 m de luz para el acceso
 // estimado en la prolongación de la franja central.
 const a=-2.250551
 for(const [v0,v1,n] of tramos){
  const paso=(v1-v0)/n,ancho=paso*Math.hypot(1,.332)
  for(let k=0;k<n;k++){
   const v=v0+(k+.5)*paso
   const [x,z]=punto(-34-.332*v,v)
   d.orientar(x,z,a)
   c(0,.998,0,ancho+.009,2.911,.231,0xdeddd3)
   c(0,2.469,0,ancho+.042,.088,.316,cal)
   c(0,.111,0,ancho+.025,.738,.286,0xb2afa4)
   c(-ancho*.5+.115,1.094,.04,.23,2.728,.271,estuco)
   if(k===n-1)c(ancho*.5-.107,1.094,.04,.214,2.728,.271,estuco)
   if(d.detalle)for(let j=0;j<10;j++)for(const e of [0,1]){
    c(-ancho*.5+.409+e*.146,.724+j*.153,.132,.085,.086,.048,0x959991)
   }
  }
 }
 d.orientar()
 for(const [v,h] of [[-22.161,8.913],[-13.792,7.421],[-3.331,8.832],[4.172,7.611]]){
  const [x,z]=punto(-34.835-.332*v,v)
  d.arbol(x,z,h,'arbol')
 }
}

function cayenas(d){
 dibujarRecinto(d,{lateral:patio96.cerramiento.lateral,frente:[]})
 for(const [i,fila] of [norte,sur].entries()){
  for(let j=0;j<fila.length;j++)vivienda(d,fila,j,i)
 }
 d.orientar(X,Z,A)
 // Dividir el pavimento para acompañar la pendiente del terreno.
 const paso=(35.31+31.196)/15
 for(let k=0;k<15;k++){
  const u=-31.196+(k+.5)*paso
  d.adoquin(u,-8.43,paso+.013,3.148,k%2?0xc4ac93:0xc1a98f)
  for(const s of [-1,1])d.adoquin(u,-8.43+s*1.656,paso+.011,.163,0x9d674f)
 }
 cerramiento(d)
}

export const rioCalle96=[
 {id:'riomar-cayenas-96',...patio96,alturaJuego:3.12,pisosJuego:1,n:'Conjunto Las Cayenas',dir:'Calle 96 #59-56 · Altos de Riomar',
  x:-2350.477,z:-1917.366,a:2.0448,elevacion:-.029,radio:132,
  ocultar:[...norte,...sur].map(([x,z])=>[x,z]),dibujar:cayenas,
  alcance:'Dos hileras de 8 y 10 viviendas. Referencia de muro de la 96. Faltan por verificar placa, fachadas y acceso',
  edificio:{x:X,z:Z,h:3.12,ancho:65.22,encuadre:.569,nombre:'Conjunto Las Cayenas'},
  fuente:'https://valortotal.com.co/edificio/barranquilla/calle-96-59-42'}
]
