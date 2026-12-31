// Calles 107 a 110 en Villa Santos. © colaboradores de OpenStreetMap.
// Solo se ha contrastado un tramo del segundo nivel de la 802 desde la 109.
// Límites de la numeración y de las referencias en norte/villaEntre108.md.
import {cota} from './terreno.js'
const {cos,sin,atan2,PI}=Math
const cal=0xf0eee8,perla=0xe4e0d6,crema=0xe7d6c0,arena=0xd1c4b4,
 cemento=0xb8b5af,marco=0x524f49,sombra=0x38444b,cristal=0x586f7a,
 madera=0x916c51,piedra=0xd7cec6
// Centro, normal al frente, ancho, fondo, altura, acabado y desplazamiento
// del acceso. La numeración no se usa como posición exacta de la puerta.
const plantas=[
 [707107802,-4250.9,-1503.3,-1.974283,11.588,14.967,6.24,cal,3.422],
 [707107798,-4262.3,-1460.9,-.364655,10.081,5.986,6.24,piedra,-2.556],
 [707107799,-4242.9,-1455.2,1.10611,16.911,21.017,6,perla,1.398],
 [707107800,-4232.6,-1476.2,1.101068,11.648,16.814,6,crema,-3.308],
 [707107789,-4194.7,-1438.1,-.431821,16.266,17.375,6.24,perla,2.592],
 [707107786,-4187.4,-1470,-2.000833,11.899,23.311,6.24,cal,-.998],
 [707107795,-4181.2,-1482.7,-2.020319,14.133,22.395,6.24,perla,4.211],
 [707107796,-4173.7,-1496.3,-2.006537,13.165,23.344,6.24,crema,-3.585],
 [707107791,-4167.4,-1444,1.141814,11.986,17.794,6.24,arena,-3.726],
 [707107778,-4130.9,-1426.3,-2.016052,14.079,17.92,6.24,perla,.963],
 [707107776,-4119.4,-1450.9,-2.017126,10.457,17.483,6.24,arena,-2.698],
 [707107775,-4113,-1464.9,-2.015752,16.862,16.594,6.24,cal,2.845],
 [703270635,-4104.8,-1479,-2.000088,10.789,17.858,6.24,crema,1.247],
 [707107782,-4096,-1442.5,1.12622,13.855,19.584,3.12,perla,-1.386],
 [707107781,-4090.6,-1454.9,1.125929,10.255,19.214,6.24,piedra,3.087],
 [707107780,-4084.6,-1467.6,1.125168,15.54,20.105,6,cal,-2.612]
]
const punto=([,x,z,a],u,v)=>[x+u*cos(a)+v*sin(a),z-u*sin(a)+v*cos(a)]
function casa(d,p){
 const [id,x,z,A,w,k,H,tono,ingreso]=p,n=id%1000,r=w/2,f=k/2
 const suelo=(u,v)=>cota(...punto(p,u,v))-cota(x,z)
 const b=(u,y,v,m,h,s,t)=>d.caja(u,y,v,m,h,s,0,t)
 d.orientar(x,z,A)
 function ala(a,c,g,t,color=cemento){
  const u=(a+c)/2,v=(g+t)/2,m=c-a,s=t-g
  const base=Math.min(-1.278,suelo(a,g)-.23,suelo(c,g)-.23,suelo(a,t)-.23,suelo(c,t)-.23)
  b(u,(H-.149+base)/2,v,m,H-.149-base,s,tono)
  b(u,H-.112,v,m,.074,s,piedra)
  b(u,H-.0375,v,m-.013,.075,s-.014,color)
 }
 function vano(u,y,v,m,h=1.349){
  b(u,y,v+.036,m,h,.109,marco)
  b(u,y,v+.092,m-.089,h-.113,.036,cristal)
  d.perfiles(u,y,v+.144,m-.061,h-.097,.067,m>2.75?5:3,false,perla)
  if(d.detalle)b(u,y-h/2-.044,v+.112,m+.215,.094,.247,piedra)
 }
 function entrada(u,m){
  const h=suelo(u,f+.26)
  b(u,h+1.103,f+.034,m+.147,2.273,.132,marco)
  b(u,h+1.063,f+.112,m,2.156,.055,madera)
  b(u,h+2.273,f+.266,m+.574,.156,.622,cal)
  b(u,h-.054,f+.233,m+.28,.211,.577,cemento)
  if(d.detalle){
   b(u+m*.317,h+1.067,f+.164,.038,.35,.067,cemento)
   b(u,h+1.956,f+.152,m-.13,.229,.037,sombra)
  }
 }
 function pares(u,m){
  vano(u,suelo(u,f)+1.512,f,m)
  if(H>4) vano(u,H-1.532,f,m+.148,1.468)
 }
 if(n===780){
  // Entrante lateral de 5,01 por 3,83 m en el costado hacia la casa 781.
  ala(-r,r,-f,-2.984)
  ala(-2.738,r,-2.984,.844)
  ala(-r,r,.844,f)
 }else ala(-r,r,-f,f,n===786||n===795?0xa96b57:n===796?0xddddda:cemento)
 entrada(ingreso,n===798?1.034:1.269)
 if(n===802){
  pares(-3.787,2.011)
  pares(-.236,2.406)
  vano(3.32,4.558,f,2.395)
  d.orientar(x,z,A+PI)
  // En el extremo expuesto hacia el solar se ve una marca oscura muy
  // pequeña sobre el muro claro. Su función no está identificada.
  b(4.651,4.639,f+.032,2.261,2.761,.102,cal)
  b(5.193,4.879,f+.109,.367,.172,.055,sombra)
  b(4.821,3.573,f+.126,1.856,.074,.146,cemento)
  b(4.317,5.978,f+.103,2.936,.084,.193,perla)
 }else if(n===798){
  pares(.373,1.917)
  pares(3.266,1.626)
  vano(-2.718,4.527,f,1.206)
  d.orientar(x,z,A-PI/2)
  vano(-.654,4.586,r,2.426)
 }else if(n===799){
  for(const u of [-6.154,-2.369,5.194])pares(u,2.689)
  b(-3.951,3.095,f+.154,8.653,.165,.395,cal)
  vano(1.147,4.669,f,1.563)
  d.orientar(x,z,A-PI/2)
  for(const u of [-7.716,-2.693,2.182,7.285]){
   vano(u,1.668,r,2.097)
   vano(u,4.556,r,2.722,1.511)
  }
 }else if(n===800){
  pares(-.146,2.161)
  pares(3.29,2.062)
  vano(-3.706,4.882,f,1.579,1.109)
  b(-3.392,3.314,f+.074,3.83,.171,.232,perla)
 }else if(n===789){
  // Los dos puntos de placa se proyectan sobre la misma cara larga.
  // Se conserva una sola casa y un vano secundario, sin dividir el predio.
  pares(-1.426,3.118)
  pares(5.789,2.391)
  vano(-5.363,1.594,f,2.211,1.799)
  vano(-5.268,4.768,f,2.722)
  vano(2.538,4.506,f,1.458)
  b(-3.836,3.124,f+.183,7.603,.207,.473,cal)
 }else if(n===786){
  pares(-4.268,1.661)
  pares(2.686,3.097)
  vano(-.937,4.708,f,1.452,1.62)
 }else if(n===795){
  for(const u of [-4.881,-1.721,1.337])pares(u,1.889)
  vano(4.155,4.459,f,1.371)
  b(-1.786,3.088,f+.111,8.853,.17,.364,cal)
 }else if(n===796){
  pares(.451,3.274)
  pares(4.55,2.321)
  vano(-3.719,4.747,f,2.778,1.318)
  b(.482,3.159,f+.163,3.888,.177,.453,perla)
 }else if(n===791){
  pares(-.304,2.189)
  pares(3.396,2.413)
  vano(-3.726,4.738,f,1.698)
 }else if(n===778){
  pares(-4.151,3.342)
  pares(4.598,2.876)
  vano(.593,4.622,f,2.534)
  b(-3.838,3.157,f+.116,5.51,.185,.339,cal)
 }else if(n===776){
  pares(.338,1.796)
  pares(3.182,1.642)
  vano(-2.659,4.691,f,1.613,1.412)
 }else if(n===775){
  for(const u of [-6.341,-2.691,.324,6.165])pares(u,1.988)
  vano(3.244,4.687,f,1.861)
  b(-3.179,3.104,f+.137,9.307,.17,.359,cal)
 }else if(n===635){
  pares(-2.641,3.121)
  pares(3.795,1.671)
  vano(1.143,4.878,f,1.474,1.012)
 }else if(n===782){
  pares(-4.626,2.386)
  pares(1.601,1.95)
  pares(4.425,1.789)
  b(-.166,2.778,f+.169,12.87,.148,.431,cal)
 }else if(n===781){
  pares(-3.424,1.738)
  pares(-.259,2.264)
  vano(3.084,4.581,f,1.681)
 }else{
  pares(-5.867,1.921)
  pares(1.378,3.854)
  pares(5.685,2.181)
  vano(-2.623,4.632,f,2.409,1.544)
  d.orientar(x,z,A-PI/2)
  vano(-1.103,4.415,2.738,1.85)
 }
}
function tramo(id,n,via,indices,ini,tomas,nota){
 const grupo=indices.map(i=>plantas[i]),p=grupo[0]
 const [u,v,s,t,elevacion]=ini,[x,z]=punto(p,u,v),[a,b]=punto(p,s,t)
 return {
  id:'villa-'+id,n,dir:via+' · Villa Santos',x,z,a:atan2(a-x,z-b),elevacion,radio:124,
  fuente:id==='banda-110'?'https://www.ciencuadras.com/inmueble/lote-en-venta-en-villa-santos-barranquilla-3506200':
   'https://www.openstreetmap.org/way/'+p[0],
  ocultar:grupo.map(r=>r.slice(1,3)),alcance:nota+' Fachadas a la calle estimadas.',
  perspectivas:tomas.map(([vista,nombre,u,v,h,s,t,y,campo])=>{
   const [a,b]=punto(p,u,v),[x,z]=punto(p,s,t)
   return {vista,nombre,origen:p.slice(1,3),ojo:[a,h,b],rumbo:atan2(x-a,b-z),
    inclinacion:atan2(h-y,Math.hypot(x-a,z-b)),campo}
  }),
  dibujar(d){for(const p of grupo)casa(d,p);d.orientar()}
 }
}
export const villaEntre108=[
 tramo('banda-110','Muro blanco tras el solar','Calle 110 cerca de la 49E',[0],
  [3.643,16.379,3.427,7.46,-.162],[
   ['solar','La franja blanca desde la 109',-19.31447,-44.52943,2.14154,-5.176,-7.492,4.875,33.49]
  ],'Atribución probable de la franja trasera entre los dos muros del solar.'),
 tramo('corta-49e','Casa de fondo corto','Carrera 49E entre calles 109 y 110',[1],
  [-1.113,6.328,-2.625,3.015,-.136],[
   ['lateral','Hacia la 110',-8.696,6.133,8.49,-3.16,1.317,3.538,68]
  ],'Fondo de seis metros. No se conoce el acceso.'),
 tramo('inicio-109','Dos casas al inicio de la 109','Calle 109 desde la 49E',[2,3],
  [-1.714,14.493,1.373,10.507,-.112],[
   ['costado','Vuelta a la 49E',-13.391,12.281,9.951,-6.734,5.221,3.615,68],
   ['segunda','Casa hacia el solar',18.21,15.976,8.811,22.931,5.696,3.93,65]
  ],'Orden de las casas por las placas 49E-11 y 49E-27.'),
 tramo('junto-lemans','Casa contigua a Lemans','Carrera 49E hacia la calle 109',[4],
  [2.374,16.131,2.587,8.669,-.188],[
   ['placas','Frente entre la esquina y la torre',-4.12,19.521,7.958,.615,6.057,3.874,68]
  ],'Dos indicios de numeración en la misma planta.'),
 tramo('tres-109','Tres casas en la acera del balcón','Calle 109 hacia la carrera 50',[6,5,7],
  [3.729,20.226,4.21,11.171,-.161],[
   ['primera','El volumen estrecho',12.087,24.616,9.046,13.819,9.94,4.13,65],
   ['fila','Las tres cubiertas de la cuadra',-22.255,34.114,20.487,-4.52,.198,4.437,56]
  ],'Los colores de cubierta se guían por la toma aérea de la manzana.'),
 tramo('despues-lemans','Después de Lemans','Calle 108 hacia la carrera 50',[8],
  [-3.119,14.269,-3.739,8.882,-.145],[
   ['vecinos','La casa junto a dos frentes estrechos',4.293,16.709,9.818,.543,7.135,3.342,72]
  ],'Planta de doce metros de frente junto a las cubiertas de Lemans.'),
 tramo('antes-duplex','Antes del dúplex de la 108','Calle 108 entre la 49E y la 50',[9],
  [.836,16.409,.968,8.957,-.159],[
   ['retiro','Casa junto a la placa 49E-46',-8.384,16.231,8.172,-2.812,7.304,3.827,66]
  ],'La casa de la sala con arañas de cristal es la vecina.'),
 tramo('tres-108','Tres frentes de la 108','Calle 108 antes de la carrera 50',[11,10,12],
  [2.819,15.653,2.838,8.267,-.156],[
   ['angulo','Desde el primer frente',14.946,16.913,8.48,13.233,6.616,3.161,66],
   ['final','Hacia la placa 49E-90',-14.981,18.258,9.547,-16.223,5.633,3.194,61]
  ],'Dos referencias de numeración, 49E-76 y 49E-90, y una casa sin placa.'),
 tramo('recodo-107','Tres casas detrás de Elisa','Calle 107 entre la 49E y la 50',[14,13,15],
  [2.384,15.829,3.118,9.593,-.129],[
   ['baja','Vivienda de un nivel',-14.258,16.351,6.656,-12.394,7.297,1.685,68],
   ['entrante','Recorte del tercer volumen',6.291,-1.944,13.345,11.411,-1.631,4.232,64]
  ],'Una planta baja, una de dos niveles y la vecina con entrante lateral.')
]
