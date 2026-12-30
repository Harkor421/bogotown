// Villa Santos. Huellas © colaboradores de OpenStreetMap (ODbL).
// Vistas y dudas por predio en source/barranquilla/norte/villaGalerias.md.
import {cota} from './terreno.js'
const {cos,sin,atan2}=Math
const crema=0xf0dfc3,hueso=0xfbf2de,arcilla=0xc57a58,barro=0xb76a4e,
 aluminio=0xcbcdc6,metal=0x464944,basalto=0x383d3c,blanco=0xf7f6f0
const vidrios=[0x3c535d,0x516a77,0x425965,0x4b646c,0x536875,0x384850]

function mundo([x,z,a],u,v){return [x+u*cos(a)+v*sin(a),z-u*sin(a)+v*cos(a)]}
function vista(id,n,dir,ruta,alcance,p,u,v,dx,dz,elevacion,modelo){
 const [x,z]=mundo(p,u,v),[X,Z]=mundo(p,dx,dz)
 return {id:'villa-'+id,n,dir,fuente:'https://cl.theinformationspot.com/c/barranquilla/edificio-de-apartamentos/'+ruta,
  alcance,x,z,a:atan2(X-x,z-Z),elevacion,radio:116,ocultar:[[p[0],p[1]]],
  dibujar(d){
   const base=cota(p[0],p[1]),suelo=(u,v)=>cota(...mundo(p,u,v))-base
   d.orientar(...p)
   modelo(d,(x,y,z,w,h,f,t)=>d.caja(x,y,z,w,h,f,0,t),suelo)
   d.orientar()
  }}
}

// La cara de la calle 100 mira a +Z. En la esquina, la otra vista es a +X.
function brizza(d,b,suelo){
 const derecha=(x,y,z,w,h,f,t)=>b(z,y,-x,f,h,w,t)
 const izquierda=(x,y,z,w,h,f,t)=>b(-z,y,x,f,h,w,t)
 const posterior=(x,y,z,w,h,f,t)=>b(-x,y,-z,w,h,f,t)
 function vano(c,x,y,z,w,h,i){
  c(x,y,z+.037,w+.16,h+.15,.084,aluminio)
  c(x,y,z+.089,w,h,.046,vidrios[i%vidrios.length])
  if(d.detalle){
   c(x,y-h*.5-.061,z+.109,w+.22,.078,.205,hueso)
   if(w>1.28)c(x,y,z+.134,.05,h,.061,aluminio)
  }
 }
 function borde(c,x,y,z,w){
  c(x,y+1.024,z,w,.07,.078,aluminio)
  if(!d.detalle)return
  for(const h of [.18,.39,.6,.81])c(x,y+h,z,w,.028,.03,metal)
  const m=Math.ceil(w/1.24)
  for(let j=0;j<=m;j++)c(x+w*(j/m-.5),y+.512,z,.052,1.024,.058,metal)
 }
 function balcon(c,x,y,z,w,f,i){
  c(x,y-.094,z-f*.5,w,.214,f+.05,crema)
  c(x,y+1.26,z-f+.04,w-.2,2.5,.09,vidrios[(i+3)%6])
  borde(c,x,y,z-.106,w-.12)
  if(!d.detalle)return
  for(let j=-1;j<=1;j++)c(x+j*(w-.36)/3,y+1.253,z-f+.11,.052,2.451,.084,aluminio)
  c(x,y+.079,z-f+.14,w-.13,.129,.127,aluminio)
  if(i%4===1){
   const u=x+w*.5-.56
   c(u,y+.23,z-.662,.53,.46,.53,0xa86244)
   for(let j=-1;j<=1;j++)c(u+j*.17,y+.654-.077*j*j,z-.66,.192,.448,.342,0x4c7539)
  }
 }
 // Once plantas tipo por encima del vestíbulo y dos plantas retranqueadas.
 if(d.detalle){
  b(-.09,6.56,-.08,18.98,5.92,19.06,arcilla)
  b(-.09,27.976,-.08,18.98,31.048,19.06,arcilla)
  b(2.678,10.986,-.08,13.444,2.932,19.06,arcilla)
  b(-6.814,10.986,3.353,5.537,2.932,12.195,arcilla)
  salaBrizza(d,b)
 }else b(-.09,23.55,-.08,18.98,39.9,19.06,arcilla)
 b(-8.13,20.1,10.353,5.78,33,2.104,arcilla)
 b(1.328,20.1,10.4,2.698,33,2.033,crema)
 b(8.81,20.1,10.348,4.45,33,2.094,arcilla)
 // Los paños de puertas arrancan un metro detrás del antepecho.
 b(-2.628,20.1,9.377,5.234,33,.112,basalto)
 b(4.631,20.1,9.377,3.897,33,.112,basalto)
 derecha(-8.81,20.1,10.141,5.14,33,1.793,arcilla)
 derecha(.12,20.1,10.141,4.687,33,1.793,crema)
 derecha(9.039,20.1,10.132,4.089,33,1.812,barro)
 izquierda(3.502,20.1,10.16,14.696,33,1.71,barro)
 izquierda(-10.142,20.1,10.16,1.416,33,1.71,barro)
 izquierda(-5.371,20.1,10.16,.673,33,1.71,barro)
 if(d.detalle){
  izquierda(-6.659,6.53,9.966,6.765,5.86,.816,barro)
  izquierda(-6.659,24.488,9.966,6.765,24.224,.816,barro)
 }else izquierda(-6.659,20.1,9.966,6.765,33,.816,barro)
 posterior(0,20.1,10.172,20.42,33,1.673,arcilla)
 posterior(1.48,20.1,11.051,4.414,33,.531,crema)
 for(let i=0;i<11;i++){
  const y=3.6+3*i
  balcon(b,-2.632,y,11.42,5.222,1.97,i)
  balcon(b,4.631,y,11.419,3.897,1.969,17-i)
  vano(b,-6.933,y+1.471,11.405,2.06,1.91,5+i)
  vano(b,1.297,y+1.5,11.416,.915,2.32,4)
  vano(b,7.527,y+1.47,11.395,1.042,1.83,i)
  for(const [x,w] of [[-4.225,4.028],[4.726,4.509]])balcon(derecha,x,y,11.322,w,1.912,i+(x>0?1:4))
  vano(derecha,-7.614,y+1.449,11.038,1.163,1.83,i+2)
  vano(derecha,-10.548,y+1.497,11.038,1.657,.508,1)
  vano(derecha,1.485,y+1.438,11.038,.791,1.74,2)
  derecha(-.725,y+1.31,11.095,1.102,1.33,.119,0x383e41)
  vano(derecha,8.832,y+1.439,11.038,2.267,1.92,i+7)
  balconPatio(d,b,i,y)
  for(const x of [-2.59,4.81,8.03])vano(izquierda,x,y+1.483,11.015,1.728,1.57,i+Math.round(x)+7)
  vano(izquierda,.691,y+1.43,11.015,2.57,1.91,i)
  for(const x of [-8.08,-4.88,-2.17,5.54,8.43])vano(posterior,x,y+1.52,11.0085,1.547,1.769,i+9+Math.round(x))
  vano(posterior,1.482,y+1.49,11.3165,1.32,2.206,i+3)
 }
 brizzaRemate(d,b,derecha,izquierda,posterior,vano,borde)
 brizzaAcceso(d,b,suelo)
}

// El lado de Piamonti tiene un balcón de vidrio que retorna a la izquierda
// del comedor. El ventanuco de cocina queda detrás de ese retorno.
function balconPatio(d,b,i,y){
 const z=-7.572
 b(-11.422,y-.104,z,2.007,.211,3.809,hueso)
 b(-11.439,y+1.423,-9.423,1.994,2.844,.147,arcilla)
 b(-10.467,y+2.72,z,.208,.365,3.751,crema)
 if(i===2&&d.detalle){
  d.cristalClaro(-10.494,y+1.291,z,.017,2.452,3.599,0xd4e5e5)
  d.cristalClaro(-10.871,y+1.624,-4.452,.022,1.755,1.126,0xaebdc1)
 }else{
  b(-10.494,y+1.291,z,.056,2.452,3.599,vidrios[(i+2)%6])
  b(-10.871,y+1.624,-4.452,.071,1.755,1.126,vidrios[1])
 }
 b(-10.514,y+.072,z,.149,.143,3.686,aluminio)
 b(-10.518,y+1.276,-7.532,.138,2.522,.057,metal)
 b(-10.856,y+.501,-4.438,.128,.943,1.228,aluminio)
 b(-10.874,y+2.68,-4.438,.147,.355,1.233,crema)
 b(-12.315,y+1.046,z,.075,.075,3.702,aluminio)
 b(-11.424,y+1.046,-5.781,1.865,.075,.075,aluminio)
 if(!d.detalle)return
 d.cristalClaro(-12.321,y+.541,z,.032,.954,3.59,0xadc3c8)
 d.cristalClaro(-11.408,y+.541,-5.783,1.814,.954,.028,0xadc3c8)
 for(const u of [-9.335,-8.149,-6.96,-5.778])b(-12.316,y+.512,u,.052,1.025,.046,aluminio)
 for(const u of [-9.353,-8.721,-5.833])b(-10.521,y+1.272,u,.112,2.534,.048,metal)
 b(-10.907,y+2.227,-4.455,.086,.056,1.129,blanco)
 for(let k=0;k<6;k++)b(-10.944,y+.746+.066*k,-4.449,.086,.027,1.163,aluminio)
}

// Una sala y la cocina contigua del piso cuarto. La abertura central deja
// ver el balcón y los rombos del vecino. Las piezas son independientes de
// la cubierta del piso inferior para no cerrar el paso de luz.
function salaBrizza(d,b){
 const c=(x,y,z,w,h,f,t)=>b(x,9.6+y,z,w,h,f,t),lino=0xd3bca6,caoba=0x4c4039
 c(-7.449,-.067,-6.151,6.957,.138,6.904,0xe6dccc)
 c(-7.437,2.811,-6.149,6.945,.161,6.89,blanco)
 c(-7.296,1.38,-9.395,6.658,2.76,.157,blanco)
 c(-7.44,1.38,-2.781,6.994,2.76,.156,blanco)
 c(-4.141,1.38,-6.128,.156,2.76,6.795,blanco)
 c(-10.667,1.363,-5.411,.677,2.734,.701,blanco)
 c(-10.657,1.363,-3.312,.667,2.734,1.027,blanco)
 c(-9.271,1.353,-3.321,.125,2.699,1.068,blanco)
 c(-9.271,1.355,-5.318,.128,2.704,.475,blanco)
 c(-10.451,2.603,-4.44,1.042,.235,1.247,blanco)
 c(-9.854,1.33,-5.479,1.125,2.665,.338,blanco)
 c(-8.606,1.824,-5.418,1.385,1.763,.328,blanco)
 // Aparador, televisor y puertas junto a la barra de la cocina.
 c(-5.43,1.383,-6.487,.187,2.748,3.353,blanco)
 c(-5.618,.239,-6.867,.431,.351,2.437,caoba)
 c(-5.536,1.329,-6.863,.097,1.036,1.857,0x222026)
 c(-5.589,1.335,-6.868,.018,.978,1.771,0x313541)
 for(const z of [-4.823,-3.55,-8.75]){
  c(-4.254,1.117,z,.112,2.227,1.067,caoba)
  c(-4.316,1.068,z,.036,2.117,.923,0x75695d)
  c(-4.37,.946,z+.332,.09,.052,.129,aluminio)
 }
 // El cuadro se sugiere por sus bandas de color sin reproducir la imagen.
 c(-8.565,1.593,-9.27,2.809,1.124,.092,caoba)
 for(let j=0;j<9;j++)c(-8.566,1.127+j*.116,-9.212,2.72,.116,.032,
  [0x27507d,0x567fac,0x719bc5,0xa5c9e7,0xd3dfe5,0x87b4d8,0x5783b5,0x32558a,0x203764][j])
 c(-8.546,2.465,-9.172,1.063,.287,.233,blanco)
 c(-8.535,2.397,-9.047,.891,.044,.038,metal)
 c(-8.507,.237,-8.821,2.712,.376,.946,lino)
 c(-8.511,.704,-9.155,2.633,.576,.211,0xc4ad98)
 for(const x of [-9.265,-8.512,-7.759]){
  c(x,.456,-8.726,.733,.191,.731,0xe1c7b5)
  c(x,.763,-9.039,.746,.607,.207,lino)
 }
 for(const x of [-9.769,-7.247])c(x,.563,-8.796,.212,.581,.873,lino)
 // Mesa de vidrio oscuro y cuatro puestos tapizados.
 c(-7.432,.762,-6.737,1.789,.083,.964,0x232329)
 for(const x of [-8.018,-6.846]){
  c(x,.375,-6.737,.123,.749,.563,aluminio)
  for(const s of [-1,1]){
   const z=-6.737+s*.697
   c(x,.468,z,.512,.101,.481,lino)
   c(x,.811,z+s*.214,.508,.716,.093,lino)
   for(const u of [-.197,.197])for(const t of [-.184,.184])c(x+u,.217,z+t,.033,.434,.033,metal)
  }
 }
 d.viga(-7.43,12.279,-6.74,-7.43,11.628,-6.74,.015,aluminio)
 for(let j=0;j<5;j++){
  const a=j*Math.PI*.4,x=-7.43+.23*cos(a),z=-6.74+.23*sin(a)
  d.viga(-7.43,11.635,-6.74,x,11.491,z,.012,aluminio)
  b(x,11.511,z,.067,.134,.067,0xffefd1)
 }
 // Barra en L, cubierta de gas con campana y fregadero opuesto.
 c(-8.104,.447,-5.146,3.779,.886,.616,blanco)
 c(-8.116,.908,-5.144,3.881,.077,.719,hueso)
 c(-6.384,.909,-5.752,.641,.081,.761,hueso)
 c(-8.584,.967,-5.118,.767,.047,.466,metal)
 c(-8.588,2.171,-5.117,.374,1.061,.28,aluminio)
 c(-8.588,1.681,-5.101,.793,.077,.597,metal)
 c(-8.777,.443,-3.094,3.167,.871,.616,blanco)
 c(-8.777,.899,-3.094,3.196,.08,.669,hueso)
 c(-8.493,.954,-3.078,.686,.019,.42,0x777a77)
 c(-8.524,1.103,-2.871,.051,.304,.051,aluminio)
 c(-8.524,1.251,-2.951,.051,.049,.187,aluminio)
 c(-6.712,.976,-3.24,.801,1.931,.771,metal)
 c(-6.349,.784,-3.66,.039,.563,.073,aluminio)
 c(-6.703,1.308,-3.636,.811,.041,.039,0x28292a)
 for(const x of [-9.452,-8.82,-8.174,-7.539])c(x,.443,-3.406,.622,.809,.023,0xe7e2d9)
 for(let j=0;j<4;j++)c(-9.824+j*.729,2.024,-3.023,.716,.822,.492,blanco)
}

function brizzaRemate(d,b,r,l,p,vano,borde){
 // Terraza corrida detrás de la cornisa en el piso doce de vivienda.
 b(.024,36.514,.141,22.49,.302,23.32,hueso)
 borde(b,0,36.664,11.684,22.17)
 for(const c of [r,l])borde(c,0,36.664,11.127,23.37)
 borde(p,0,36.664,11.451,22.17)
 b(-.499,39.834,-.018,20.14,6.44,19.615,crema)
 b(1.347,39.841,9.997,2.31,6.435,1.056,arcilla)
 r(-.225,39.849,10.204,5.286,6.491,1.79,hueso)
 b(.025,43.189,3.116,22.92,.622,17.492,hueso)
 b(-.185,43.241,-8.5105,21.085,.518,5.739,hueso)
 b(1,43.78,-1.6,5.43,.56,5.6,0xd2c9b9)
 for(const [i,y] of [36.673,39.97].entries()){
  for(const x of [-7.73,-3.64,5.58,8.323])vano(b,x,y+1.347,9.7895,2.249,2.353,2*i+3)
  vano(b,1.36,y+1.517,10.525,1.094,1.999,3)
  for(const x of [-7.05,-4.079,4.408,7.702])vano(r,x,y+1.321,9.571,2.422,2.416,5*i+2)
  for(const x of [-1.364,1.06])vano(r,x,y+1.46,11.099,1.408,1.743,3)
  for(const c of [l,p])for(const x of [-7.837,-4.271,-1.63,1.467,4.508,7.672])vano(c,x,y+1.453,c===l?10.569:9.8255,1.824,2.225,i+1)
 }
 b(5.847,39.881,10.595,7.745,.261,1.75,hueso)
 borde(b,5.847,40.011,11.379,7.69)
 r(6.09,39.881,10.41,6.945,.26,1.827,hueso)
 borde(r,6.09,40.011,11.265,6.946)
 if(d.detalle)for(const x of [-6.53,-4.9,-3.27]){
  b(x,43.876,-4.414,1.424,.751,2.208,0xcac4bd)
  b(x,44.265,-4.416,1.148,.044,1.826,metal)
 }
}

// Salón de los niños en la esquina. Tiene una ventana alta perpendicular
// al ventanal y dos correderas entre paños fijos hacia el parque.
function juegos(d,b){
 const acero=0xbfc4bf,tiza=0xece9df
 b(8.026,.071,8.197,5.882,.226,5.69,0xeae0ca)
 b(8.029,3.347,8.187,5.92,.322,5.814,crema)
 b(5.197,1.739,8.161,.222,3.198,5.791,tiza)
 b(8.082,1.724,5.443,5.803,3.161,.236,tiza)
 b(10.802,1.181,8.189,.348,2.123,5.602,tiza)
 b(10.802,2.971,8.189,.348,.502,5.602,tiza)
 b(10.802,2.459,10.41,.348,.559,1.166,tiza)
 b(10.802,2.459,5.98,.348,.559,1.172,tiza)
 d.cristalClaro(10.814,2.466,8.167,.038,.537,3.345,0xa8c2cb)
 b(10.755,2.47,8.166,.116,.536,.051,acero)
 b(10.673,2.221,8.166,.198,.046,3.428,acero)
 b(5.96,1.691,10.863,1.468,3.079,.285,tiza)
 b(10.423,1.691,10.863,1.084,3.079,.285,tiza)
 b(8.285,3.073,10.863,3.221,.362,.285,tiza)
 for(const x of [7.114,9.467])b(x,.486,10.854,.802,.618,.236,tiza)
 d.cristalClaro(8.29,1.553,10.887,3.183,2.691,.043,0xb1d2dd)
 for(let j=0;j<5;j++)b(6.707+.793*j,1.557,10.903,.052,2.731,.084,acero)
 for(const h of [.217,2.363,2.899])b(8.292,h,10.902,3.228,.059,.09,acero)
 // Césped sobre un zócalo que sube con respecto a la acera.
 b(8.316,-.929,13.67,6.089,2.106,5.436,0xb3a588)
 b(8.317,.163,13.686,6.036,.085,5.387,0x839655)
 b(8.316,.432,16.418,6.166,.568,.19,crema)
 b(11.429,.492,13.678,.173,.723,5.586,crema)
 b(5.149,.129,13.699,.271,.154,5.549,0xb6a991)
 b(8.318,-.947,17.022,6.134,2.194,1.044,0xcbb898)
 b(8.311,.53,17.536,6.192,.953,.155,crema)
 for(let j=0;j<=4;j++)b(11.391,.984,11.076+j*1.325,.058,1.566,.061,acero)
 for(const h of [.43,.775,1.134])b(11.391,h,13.762,.053,.049,5.517,acero)
 b(11.391,1.732,13.762,.057,.058,5.517,acero)
 if(d.detalle){
  for(let j=0;j<41;j++)b(11.386,1.241,11.042+j*.134,.027,1.003,.024,acero)
  for(let j=0;j<12;j++)b(5.548+j*.523,1.295,17.535,.049,.722,.057,acero)
  for(const h of [1.094,1.338,1.593])b(8.317,h,17.535,6.171,.046,.061,acero)
  for(let j=0;j<3;j++)b(9.317+j*.524,.496,16.311,.439,.173,.044,0xeee8dc)
 }
 const rojo=0xbf3031,amarillo=0xffca29,verde=0x89bf21
 // Plataforma de juego con techo redondeado y rampa de escalada.
 for(const x of [8.414,9.493])for(const z of [12.502,13.575])
  b(x,1.38,z,.071,2.403,.078,rojo)
 b(8.961,1.337,13.037,1.212,.126,1.231,0xd86427)
 b(8.961,2.58,13.038,1.299,.127,1.29,rojo)
 for(let j=0;j<=16;j++){
  const a=j*Math.PI/16,x=8.96+.625*cos(a),y=2.641+.511*sin(a)
  d.viga(x,y,12.394,x,y,13.674,.07,rojo)
 }
 for(let j=0;j<2;j++)for(let k=0;k<12;k++){
  const z=12.42+j*1.226,t=(k+.5)*.101-.606
  const h=.515*Math.sqrt(1-t*t/.39)
  b(8.96+t,2.631+.5*h,z,.102,h,.074,rojo)
 }
 b(8.95,1.762,13.558,.91,.728,.091,0xff832a)
 b(8.95,1.811,13.621,.559,.412,.06,0xcc641c)
 for(const s of [-1,1])d.viga(8.975+s*.516,1.405,13.626,8.975,1.803,13.629,.02,0xffce59)
 for(let k=0;k<=8;k++)b(8.441+.129*k,1.83,12.512,.038,.89,.036,amarillo)
 b(8.955,2.26,12.512,1.097,.058,.058,amarillo)
 for(const x of [8.477,9.449])d.viga(x,1.383,13.687,x,.263,15.585,.051,rojo)
 for(let k=0;k<12;k++){
  const t=(k+.5)/12,h=1.331-1.091*t
  b(8.963,h,13.692+1.888*t,.937,.122,.164,0x75954f)
  if(k%2===0)b(8.951+.231*(k%4===0?1:-1),h+.074,13.698+1.888*t,.125,.121,.099,rojo)
 }
 // La salida de la canaleta verde se curva sobre el césped.
 const n=d.detalle?28:9
 function punto(t,l){
  const a=1.243*t,r=.997-l
  return [8.342-r*sin(a)-.236*t,1.316-1.026*t*t*(3-2*t),14.038-r*cos(a)+.217*t]
 }
 for(let j=0;j<n;j++){
  const t=(j+.5)/n,a=1.243*t,[x,y,z]=punto(t,0)
  d.caja(x,y,z,2.237/n,.084,.649,a,verde)
  for(const l of [-.336,.336]){
   const [u,h,v]=punto(t,l)
   d.caja(u,h+.091,v,2.467/n,.236,.071,a,verde)
   if(!d.detalle)continue
   const [p,q,r]=punto(j/n,l),[w,k,f]=punto((j+1)/n,l)
   d.viga(p,q+.207,r,w,k+.207,f,.042,verde)
  }
 }
}

function brizzaAcceso(d,b,suelo){
 // El separador de la calle está unos dos metros y medio bajo la cota de la huella.
 b(-2.563,.375,-.198,15.434,6.45,21.723,basalto)
 b(7.592,.375,-2.833,5.01,6.45,16.438,basalto)
 b(10.346,.573,-2.536,1.254,5.82,15.714,crema)
 b(8.061,-1.413,8.123,5.925,2.934,5.791,crema)
 juegos(d,b)
 b(-7.936,1.261,10.815,5.487,4.609,1.568,barro)
 b(.326,-.48,11.225,16.527,1.091,1.743,0x8b806d)
 b(1.414,.029,12.337,7.041,.314,3.534,0xc5bbab)
 b(1.249,3.38,11.949,7.584,.361,3.357,hueso)
 b(-3.854,1.288,10.836,2.671,4.453,.664,0x937e63)
 for(const x of [-1.24,.532,2.303,4.074]){
  b(x,1.646,10.77,1.703,3.122,.147,vidrios[1])
  b(x-.858,1.652,10.857,.066,3.181,.124,metal)
  if(d.detalle)b(x,2.737,10.862,1.697,.067,.079,aluminio)
 }
 for(const x of [-1.716,4.723])b(x,1.683,13.056,.57,3.162,.601,0x937e63)
 for(const z of [-9.014,-7.373,-5.732,-4.091,-2.45,-.809,.832,2.473,4.114]){
  b(10.987,1.696,z,.105,1.63,1.502,z>3?vidrios[0]:metal)
  if(d.detalle&&z<3)for(let j=0;j<7;j++)b(11.06,1.04+j*.224,z,.12,.091,1.531,aluminio)
 }
 const n=12,h=(.186-suelo(2.58,18.058))/n
 for(let i=0;i<n;i++){
  const y=.186-h*i,z=14.251+.329*i
  b(2.608,y-.578,z,4.39,1.155,.332,0xbfb6a7)
  if(d.detalle)b(2.608,y-.032,z+.152,4.435,.056,.066,hueso)
 }
 if(d.detalle)for(const x of [.514,4.708]){
  for(const j of [0,4,8,11])b(x,.675-j*h,14.25+j*.329,.055,1.01,.065,metal)
  d.viga(x,1.18,14.25,x,1.18-11*h,17.869,.044,aluminio)
 }
 // Cada tramo de zócalo arranca bajo la ladera y conserva el remate horizontal.
 for(const [x,z,w,f] of [[-5.218,15.143,10.404,2.068],[11.921,5.09,1.748,18.21]]){
  const y=suelo(x,z+f*.5)-.59
  b(x,(y-.503)*.5,z,w,-.503-y,f,0xbaa991)
  b(x,-.476,z,w+.051,.106,f+.055,hueso)
  b(x,-.31,z,w-.192,.264,f-.2,0x4f783d)
  if(d.detalle){
   const num=Math.ceil((w+f)/1.2)
   for(let j=0;j<num;j++){
    const t=(j+.5)/num-.5,u=x+t*(w-1),v=z+t*(f-1)
    d.esfera(u,-.083+.072*(j%3),v,.642,.366,.641,j%4===0?0x903937:0x516f34)
   }
  }
 }
 d.arbol(-8.632,17.691,6.4,'palma')
 d.arbol(13.793,9.576,6.95,'palma')
}

// La foto 7 de Luisiana solo documenta el acceso. Conservamos los 6 m
// provisionales del juego y el estrechamiento hacia el fondo de la parcela.
function luisiana(d,b,suelo){
 const muro=0xf0eee9,granito=0x898477,acero=0xb5b7b6,tinta=0x334349
 b(-3.433,2.61,0,7.934,6.78,19.1,muro)
 const a=atan2(6.79,19.1)
 // El muro exterior es continuo. Las fajas de relleno solo cubren el interior.
 const tramo=19.1/22
 for(let i=0;i<22;i++){
  const w=.057+6.79*i/22
  b(.49+w/2,2.593,-9.55+(i+.5)*tramo,w,6.781,tramo+.003,muro)
 }
 function lado(u,y,v,w,h,f,t){
  d.caja(3.828+v*sin(a)+u*cos(a),y,-.084+v*cos(a)-u*sin(a),w,h,f,a,t)
 }
 lado(0,2.61,0,.478,6.78,20.137,muro)
 lado(.047,5.86,0,.554,.113,20.201,blanco)
 b(0,2.6,9.509,14.722,6.78,.19,muro)
 b(0,5.874,9.624,14.806,.124,.182,blanco)
 b(-3.415,5.878,-9.49,8.107,.14,.234,blanco)
 for(const y of [1.853,4.373]){
  for(const v of [-7.012,-2.771,1.47,5.711]){
   lado(.261,y,v,.102,1.389,2.167,vidrios[y<3?3:0])
   b(-7.432,y,v,.113,1.389,1.871,vidrios[4])
   if(d.detalle){
    lado(.335,y,v,.071,1.431,.062,acero)
    lado(.342,y-.726,v,.199,.09,2.38,blanco)
    b(-7.5,y-.732,v,.167,.095,2.073,blanco)
   }
  }
  for(const x of [-5.442,-1.441])b(x,y,-9.568,2.679,1.343,.14,vidrios[3])
 }
 b(5.313,1.821,9.673,2.861,1.537,.14,vidrios[0])
 if(d.detalle)for(let i=-3;i<=3;i++)b(5.313,1.821+i*.221,9.83,3.055,.044,.173,acero)
 for(const x of [-5.559,-2.27,1.02,4.675]){
  b(x,4.507,9.668,2.57,1.463,.132,vidrios[x>0?2:0])
  if(d.detalle){
   b(x,4.507,9.757,.062,1.483,.063,acero)
   b(x,3.752,9.739,2.757,.102,.233,blanco)
  }
 }
 // Atrio y cancel oscuro a la izquierda de la placa.
 b(-1.554,1.426,9.707,7.823,3.848,.531,muro)
 b(-1.612,3.425,10.076,8.267,.209,1.525,blanco)
 b(-3.37,1.676,10.007,3.113,2.91,.158,basalto)
 for(const x of [-4.063,-2.683]){
  b(x,1.561,10.176,1.322,2.25,.235,tinta)
  b(x,2.893,10.178,1.322,.348,.213,vidrios[3])
  if(d.detalle)b(x+(x<-3?.557:-.557),1.463,10.34,.047,.682,.083,acero)
 }
 for(const x of [-4.757,-3.373,-1.989])b(x,1.737,10.195,.069,2.713,.245,metal)
 b(-3.373,2.688,10.226,2.837,.086,.213,metal)
 b(-1.602,.016,11.03,8.088,.772,2.34,granito)
 b(-1.607,.423,11.055,8.122,.092,2.366,0xc6bfb2)
 const h=(.469-suelo(-3.377,13.31))/4
 for(let j=0;j<4;j++)b(-3.377,.093-j*h,12.381+j*.307,2.684,.751,.31,granito)
 for(const [x,w] of [[-5.169,.995],[.174,4.48]]){
  b(x,1.563,12.18,w,.067,.081,metal)
  for(let i=0;i<=3;i++)b(x+(i/3-.5)*w,1.006,12.18,.053,1.116,.053,acero)
  if(d.detalle)for(let j=0;j<4;j++)b(x,.643+.239*j,12.18,w,.05,.058,acero)
 }
 if(d.detalle){
  for(const x of [-4.683,-2.071]){
   d.viga(x,1.561,12.197,x,1.561-4*h,13.466,.043,metal)
   b(x,1.006-4*h,13.433,.054,1.116,.054,acero)
  }
  d.panel(.256,2.084,10.022,0,3.15,.813,'villa-placa-luisiana',g=>{
   g.textAlign='center';g.textBaseline='middle';g.fillStyle='#383c3d'
   g.font='500 21px system-ui';g.fillText('E D I F I C I O',699,14)
   g.font='italic 81px Georgia,serif';g.fillText('Luisiana',512,59)
   g.font='500 21px system-ui';g.fillText('Calle 102   #49E-12',512,114)
  })
 }
 for(const x of [-6.292,3.339]){
  const z=11.788,y=suelo(x,z)
  b(x,y+.201,z,1.089,.599,2.758,granito)
  for(let j=0;j<4;j++)d.esfera(x,y+.613,z-.87+.59*j,.539,.377,.581,j%2?0x49713b:0x537c40)
 }
}

const centroBrizza=[-3661.1,-921,-2.009]
function foto(vista,nombre,x,h,z,angulo,inclinacion,campo,encuadre){
 const [u,v]=mundo(centroBrizza,x,z)
 return {vista,nombre,origen:centroBrizza.slice(0,2),ojo:[u,h,v],rumbo:angulo-centroBrizza[2],inclinacion,campo,encuadre}
}

export const villaGalerias=[
 {...vista('brizza','Edificio Brizza','Calle 100 #47-14','edificio-brizza',
  'Balcones, juegos y sala del cuarto piso · medidas y distribución estimadas',
  centroBrizza,36.6,40.6,5.44,6.83,-.439,brizza),
  perspectivas:[foto('sala','Sala hacia Piamonti',-5.886,11.013,-5.816,-1.17,.041,76,.718),
   foto('cocina','Barra de la cocina',-5.658,11.004,-5.173,-1.829,.084,72,.689),
   foto('comedor','Comedor junto al balcón',-9.745,10.95,-7.314,1.922,.081,73,.714),
   foto('juegos','Juegos en la esquina',5.483,1.659,16.084,.715,.076,67,.717),
   foto('salon','Salón de juegos',8.582,1.512,6.155,-3.141,.037,66,.671)],
  pisosJuego:14,alturaJuego:43.5},
 vista('luisiana','Edificio Luisiana','Calle 102 #49E-12','edificio-luisiana',
  'Solo el portal y su rótulo · volumen provisional sin número de pisos',
  [-3794.1,-1242.2,-2.055],3.89,23.96,-1.532,9.84,-.092,luisiana)
]
