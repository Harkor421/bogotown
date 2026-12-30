// Calle 100, acera entre 49C y 49D. El eje U avanza hacia la carrera
// 49D y el eje V hacia la calle. Contraste de posición en villaArco100.md.
// Plantas © colaboradores de OpenStreetMap.
import {cota} from './terreno.js'
import {lamina,toma100} from './villaAzoteas100.js'
const {sin,cos,PI,atan2}=Math
const A=1.135,S=sin(A),C=cos(A)
const centro=[-3625.1,-1112.2],norte=[-3616,-1129.6],sur=[-3631.9,-1102.6],extremo=[-3635.9,-1094.8]
const cal=0xf9f6ed,blanco=0xeeeae1,marfil=0xe7e3d6,humo=0x323c3c,verde=0x81b9a7,
 metal=0xd5d8ce,beige=0xb19778,arena=0xcdaf8b,tabaco=0x896344,gres=0xb6785b
const foto='https://evendo.com/locations/colombia/barranquilla/villa-santos/landmark/casa-villa-santos'
function sitio(o,u,v){
 return [o[0]+u*C+v*S,o[1]-u*S+v*C]
}

function piezas(d,o){
 d.orientar(...o,A)
 const b=(x,y,z,w,h,f,t=blanco)=>d.caja(x,y,z,w,h,f,0,t)
 const nivel=(u,v)=>cota(...sitio(o,u,v))-cota(...o)
 function vano(u,y,v,w,h,n,t=humo){
  b(u,y,v,w+.147,h+.186,.119,cal)
  b(u,y,v+.077,w,h,.091,t)
  if(!d.detalle)return
  d.cristalClaro(u,y,v+.147,w-.053,h-.055,.042,verde)
  for(let k=1;k<n;k++)b(u+(k/n-.5)*w,y,v+.181,.064,h,.059,metal)
  b(u,y-h*.5-.088,v+.082,w+.266,.107,.255,marfil)
 }
 function balcon(u,y,v,w,t,vidrio=true){
  b(u,y,v-.724,w,.179,1.571)
  b(u,y+.312,v,w,.522,.158,cal)
  if(vidrio)d.cristalClaro(u,y+.813,v,w,.515,.077,t)
  else b(u,y+.813,v,w,.536,.052,t)
  b(u,y+1.091,v,w,.055,.074,vidrio?metal:humo)
  if(d.detalle)for(const s of [-1,0,1])b(u+s*(w*.5-.034),y+.821,v+.041,.047,.578,.062,vidrio?metal:humo)
 }
 function escalera(u,v,w,n,y,f){
  const base=nivel(u,v+f)
  for(let i=0;i<n;i++){
   const t=y-(y-base)*i/n
   b(u,t-.627,v+f*(i+.5)/n,w,1.254,f/n+.012,marfil)
   if(d.detalle)b(u,t-.019,v+f*(i+1)/n,w+.046,.046,.058,cal)
  }
 }
 function plantas(u,v,y,w,n){
  for(let j=0;j<n;j++){
   const x=u+w*((j+.5)/n-.5),t=j%3===1?0x3d612f:0x5d7734
   d.esfera(x,y+.231,v,.342,.317+.083*sin(j*3.74),.365,t)
   if(d.detalle)d.mata(x+.139,y+.041,v+.286,.633+.221*cos(7*j),j*2.27,0x788943)
  }
 }
 function reja(u,v,w,h,y,t){
  for(const j of [-1,1]){
   b(u,y+h*.5*j,v,w+.078,.083,.111,t)
   b(u+w*.5*j,y,v,.096,h,.091,t)
  }
  d.verja(u,y,v,w,h,.058,0,t)
 }
 return {b,nivel,vano,balcon,escalera,plantas,reja}
}

function arco(d){
 const {b,vano,balcon,escalera,plantas}=piezas(d,centro)
 // Saliente lateral según la planta y azotea con dos vuelos distintos.
 b(-.64,5.927,-.607,13.075,14.235,16.497,cal)
 b(6.481,5.936,-.958,1.513,14.249,2.369,blanco)
 b(-.647,13.16,-.583,13.289,.358,16.781,blanco)
 // Paño largo bajo el pretil blanco y bocas oscuras hacia la calle.
 b(-.61,13.392,-.533,13.407,.124,16.91,metal)
 d.orientar(...centro,A+PI/2)
 lamina(d,.768,13.483,-.634,16.095,12.941,0x928576)
 d.orientar(...centro,A)
 b(-.641,13.625,-8.862,13.346,.321,.198)
 for(const k of [-1,1])b(-.616+6.59*k,13.587,-.526,.191,.284,16.955)
 for(let i=0;i<10;i++)b(-6.508+i*1.303,13.563,7.551,.814,.239,.719,humo)
 // El costado sur se ve en la toma de la calle 100. La fila baja
 // y el extremo junto al patio se completan detrás de la casa vecina.
 d.orientar(...centro,A-PI/2)
 b(-7.961,6.671,7.266,1.476,13.513,.286,blanco)
 for(const y of [5.936,8.807,11.672]){
  vano(-4.637,y,7.198,1.073,1.224,2,0x46525a)
  vano(-1.568,y,7.198,.947,1.153,1)
  vano(1.081,y,7.198,.813,1.112,1)
  vano(2.679,y+.046,7.198,.389,.602,1)
 }
 d.orientar(...centro,A)
 for(const s of [-1,1]){
  const u=-.683+4.289*s
  b(u,12.92,8.321,4.463,.91,1.902)
  b(u,13.442,8.313,4.586,.168,2.089,humo)
  b(u,2.961,7.82,4.421,2.724,.348,marfil)
  vano(u,2.893,8.016,2.986,2.137,2,0x617567)
  for(let i=0;i<3;i++){
   const y=4.361+i*2.859
   b(u,y,8.389,4.536,.231,1.941,cal)
   vano(u-.152*s,y+1.333,7.661,2.47,2.369,2,0x445f55)
   balcon(u,y+.041,9.338,4.379,verde)
   d.cristalClaro(u+2.149*s,y+.852,8.566,.062,.517,1.541,verde)
   b(u+2.149*s,y+.363,8.55,.139,.543,1.57)
   if(d.detalle)b(u+2.147*s,y+1.132,8.536,.065,.059,1.578,metal)
  }
 }
 // Paño color arena con tres arcos concéntricos sobre las ventanas.
 const eje=-.648
 b(eje,7.878,8.179,4.128,11.243,1.343,cal)
 for(let i=0;i<3;i++){
  const y=5.887+i*2.869
  vano(eje,y,8.879,2.251,1.34,2,0x516962)
  b(eje,y+.181,9.081,2.275,.069,.059,cal)
 }
 for(let i=0;i<3;i++){
  const z=9.092+.135*i,w=2.476+.292*i,h=1.364+.234*i
  const t=[tabaco,beige,arena][i]
  d.dintel(eje,11.988+h*.5,z,w,h,.238,0,t)
  for(const s of [-1,1])b(eje+s*(w*.5+.249),6.983,z,.512,10.031,.216,t)
 }
 b(eje,13.744,9.191,4.113,.393,.618,arena)
 b(eje,13.964,9.214,4.216,.094,.695,beige)
 for(const s of [-1,1]){
  b(eje+s*1.918,7.791,9.005,.443,11.676,.569,arena)
  if(d.detalle){
   for(let i=0;i<31;i++)b(eje+s*1.774,2.341+i*.31,9.482,.481,.017,.023,i%3?0xc3a380:beige)
  }
 }
 vano(eje,2.97,8.913,2.295,2.445,2,0x45504a)
 b(eje,4.346,9.168,4.577,.317,1.506,marfil)
 b(-.648,1.032,8.672,12.148,1.596,1.418,marfil)
 // El jardín elevado ocupa el frente excepto la escalera del extremo.
 b(-.861,.867,12.314,12.361,1.978,6.142,beige)
 b(-.859,1.865,12.308,12.289,.102,6.041,0x769542)
 b(-.659,1.924,10.741,10.467,.077,1.285,marfil)
 plantas(-1.374,11.995,1.911,6.659,9)
 plantas(2.09,14.426,1.917,2.471,4)
 escalera(6.408,10.662,1.937,7,1.962,3.203)
 b(6.395,1.161,9.472,1.985,1.607,2.392,cal)
 for(const [x,z,h]of [[-5.889,13.457,3.966],[-3.176,12.518,3.673],[3.941,13.527,4.337]]){
  d.arbol(x,z,h+1.758,'palma')
 }
 d.arbol(6.148,15.997,9.637,'palma')
 d.arbol(-7.147,15.862,4.623,'palma')
 if(d.detalle){
  // Poste de concreto que queda entre la palma y la reja. Los hilos
  // siguen el bordillo y se elevan hacia las dos sujeciones vecinas.
  const alto=8.434,xp=8.184,zp=16.57
  const apoyo=u=>zp-(u-xp)*.009+Math.min(u-xp,0)*.074
  for(const u of [xp-32.224,xp,xp+19.047]){
   const v=apoyo(u),base=cota(...sitio(centro,u,v))-cota(...centro)
   d.tronco(u,base+alto*.5-.143,v,.113,.098,alto+.286,0x827f77)
   for(const h of [5.9,6.48,7.89])b(u,base+h,v,.26,.103,.24,humo)
   b(u,base+7.93,v,.176,.117,1.029,0x807666)
   if(u===xp){
    b(u,base+4.558,v+.134,.294,.476,.163,0xbebdb2)
    for(let j=0;j<12;j++){
     const a=j*PI/6,t=a+PI/6
     d.viga(u+.252+.198*cos(a),base+6.071+.198*sin(a),v+.103,
      u+.252+.198*cos(t),base+6.071+.198*sin(t),v+.103,.036,0x393b39)
    }
   }
  }
  const cables=[[5.946,.06,.035],[6.472,.057,.024],[8.053,-.38,.019],[8.091,.381,.019]]
  for(const L of [-32.224,19.047])for(const [h,z,r] of cables){
   const base=u=>cota(...sitio(centro,u,apoyo(u)))-cota(...centro)
   const a=base(xp),b=base(xp+L)
   const p=t=>[xp+t*L,h+a*(1-t)+b*t-t*(1-t)*1.794,apoyo(xp+t*L)+z]
   for(let j=0;j<6;j++)d.viga(...p(j/6),...p((j+1)/6),r,0x323433)
  }
  d.orientar(...centro,A+PI)
  for(let j=0;j<4;j++)for(const u of [-3.522,2.804,5.679])vano(u,3.132+j*2.846,8.862,1.661,1.399,2)
  d.orientar(...centro,A+PI/2)
  for(const y of [5.917,8.772,11.639])vano(.977,y,7.255,1.582,1.112,2)
 }
 d.orientar()
}

function balconOscuro(d){
 const {b,nivel,vano,balcon,reja}=piezas(d,norte)
 // El balcón saliente ocupa solo el intervalo entre las dos esquinas.
 b(-.052,4.291,-.054,15.285,10.911,14.039,cal)
 b(.548,4.306,-7.649,5.961,10.886,1.479)
 b(-.029,9.81,-.021,15.429,.294,14.211)
 lamina(d,-.046,10.012,-.174,14.756,13.376,0x777167)
 for(const k of [-1,1])b(-.034+7.555*k,10.061,-.021,.255,.221,14.204,0x9f998f)
 b(1.972,9.818,7.713,6.483,.605,1.571,cal)
 b(1.976,10.161,7.733,6.535,.099,1.626,blanco)
 vano(-4.266,2.599,7.003,1.628,2.393,2)
 vano(1.791,2.648,7.003,3.751,2.232,3,0x475360)
 for(const u of [-6.822,-1.985])vano(u,2.794,7.006,.556,.815,1)
 for(const y of [5.642,8.22]){
  vano(-4.231,y,6.982,4.299,1.417,4,0x62534a)
  vano(-6.987,y,6.989,.39,1.399,1)
  vano(1.882,y-.133,6.982,3.989,2.175,3,humo)
  balcon(1.964,y-1.396,8.343,6.41,humo,false)
  if(d.detalle){
   reja(-4.224,7.215,4.315,1.452,y,0x888071)
   for(let t=-1;t<=1;t++)b(-4.226,y+t*.339,7.259,4.294,.026,.042,0xb1a48e)
  }
 }
 // Reja blanca y bandas alternas de loseta roja y césped.
 const y=nivel(-.295,15.191)+.143
 b(-1.612,y-.493,11.136,17.956,.992,8.127,0x778348)
 for(let j=0;j<11;j++)b(-9.829+j*1.633,y+.025,11.132,1.057,.095,8.134,gres)
 b(-1.609,y+.056,15.338,17.981,.167,1.007,gres)
 for(let i=0;i<5;i++)reja(-8.772+i*3.583,15.231,3.551,2.292,y+1.214,cal)
 for(const k of [-1,1])b(-1.606+8.971*k,y+.835,15.222,.229,3.247,.311,blanco)
 b(-10.557,y+.372,11.115,.214,1.692,8.044,blanco)
 if(d.detalle){
  for(let j=0;j<17;j++)b(-1.622,y+.08,7.41+j*.466,17.79,.022,.041,0xb48767)
  d.orientar(...norte,A+PI)
  for(const u of [-5.307,5.258])for(const t of [2.818,5.639,8.239])vano(u,t,7.104,2.362,1.288,3)
 }
 d.orientar()
}

function viviendas(d,esquina){
 const o=esquina?extremo:sur
 const {b,nivel,vano,reja,escalera}=piezas(d,o)
 const w=esquina?7.071:6.586,f=esquina?7.327:8.024
 b(0,3.128,-.541,w,8.287,f*2-1.114,marfil)
 b(0,7.334,-.112,w+.173,.414,2*f+.061)
 // Las cubiertas de los dos balcones no forman una sola losa.
 // El alero blanco conserva la altura del frente visto en Evendo.
 b(0,7.595,f-.127,w+.137,.19,.526,cal)

 b(0,7.532,-f+.183,w+.116,.221,.525,marfil)
 for(const s of [-1,1]){
  b(s*(w*.5+.01),7.546,-.093,.204,.257,f*2+.071,blanco)
  const v=f*.494
  d.orientar(...o,A+PI/2)
  lamina(d,.036-s*v,7.581,0,f-.451,w-.266,esquina?0x92897c:0x81796e)
  d.orientar(...o,A)
 }
 b(0,7.595,-.041,w-.154,.179,.297,marfil)
 if(d.detalle){
  b(esquina?.887:-1.125,7.613,1.651,.856,.108,1.807,0xada89a)
  b(esquina?-1.113:.386,7.623,-4.386,1.233,.081,2.11,0xaaa297)
 }
 b(0,4.042,f-.243,w+.164,.243,1.016,blanco)
 vano(esquina?-.383:.062,5.495,f-1.074,3.481,2.394,3,esquina?0x484744:0x343837)
 for(const k of [-1,1])b(k*(w*.5-.214),5.541,f-.444,.446,3.091,1.077,blanco)
 b(0,4.426,f+.098,w,.617,.146,cal)
 reja(0,f+.127,w-.102,.559,5.016,metal)
 const nogal=0x754632,carbon=0x2c2928
 const u=esquina?1.068:-.841
 if(esquina){
  vano(-1.789,2.566,f-1.061,1.752,1.914,3,0x5a4134)
  b(-1.774,2.832,f-.903,1.887,.092,.095,nogal)
  b(.214,2.468,f-1.011,.814,2.491,.194,0x482f2b)
  b(1.324,2.469,f-1.01,1.238,2.433,.181,nogal)
  for(const x of [-2.782,-.568,1.959])b(x,2.546,f-.361,.168,2.947,.743,cal)
 }else{
  vano(u,2.426,f-1.065,1.414,2.413,2)
  vano(1.367,2.628,f-1.067,1.783,1.146,2,0x5f513e)
 }
 const h=nivel(0,14.484)
 b(0,h-.504,f+3.531,w+.146,1.261,7.117,0xc5c0b2)
 escalera(u,f+.021,2.093,4,1.43,1.658)
 if(esquina){
  // Hoja peatonal y portón de dos cuerpos en hierro oscuro. El árbol
  // ocupa el alcorque de la acera, entre la reja negra y la blanca.
  reja(-2.886,14.219,1.031,1.686,h+.917,carbon)
  for(const x of [-.883,2.094])reja(x,14.217,2.926,1.686,h+.917,carbon)
  for(const x of [-3.477,-2.301,.628,3.583])b(x,h+.932,14.219,.139,1.892,.163,carbon)
  b(-4.166,h+.951,14.091,1.328,1.991,.358,blanco)
  b(-4.122,h+1.987,14.122,1.459,.145,.543,cal)
  const y=nivel(4.211,17.183)
  b(4.219,y-.195,17.176,2.143,.665,3.332,0x5e6b3a)
  for(const t of [-1,1]){
   b(4.211+t*1.059,y+.031,17.168,.139,.317,3.417,0x968778)
   b(4.211,y+.034,17.174+t*1.649,2.074,.332,.127,0x968778)
  }
  d.orientar()
  const [x,z]=sitio(extremo,4.131,17.276)
  d.arbol(x,z,6.361,'copa')
  d.orientar(...o,A)
  if(d.detalle)b(-4.119,h+1.37,14.292,.337,.294,.051,0x715847)
 }else{
  b(-w*.5+.223,3.987,f+.101,.537,6.704,.427,0xc28943)
  reja(-2.442,14.199,1.529,1.596,h+.895,blanco)
  for(const x of [-.136,2.041])reja(x,14.229,2.144,1.596,h+.895,blanco)
  b(-1.351,h+.882,14.188,.666,1.898,.587,0x988e7a)
  b(-1.351,h+1.861,14.188,.788,.139,.716,blanco)
  if(d.detalle)for(let j=0;j<8;j++)for(let k=0;k<2;k++)
   b(-1.521+k*.34,h+.206+j*.208,14.491,.313,.185,.071,[0xbdb39f,0xc5baa4,0xab9e90][(j+k)%3])
  b(3.173,h+.843,14.209,.241,1.994,.321,blanco)
 }
 if(d.detalle){
  d.orientar(...o,A+PI)
  for(const y of [2.735,5.691])vano(.379,y,f,2.388,1.464,3)
 }
 d.orientar()
}

const arcos=[-3638.9,-1083.1]
const fotoPatios='https://evendo.com/locations/colombia/barranquilla/villa-santos/shop/la-tienda'
function rojos(d){
 const {b,vano,nivel,reja}=piezas(d,arcos)
 const h=nivel(0,12.011)
 b(.009,2.693,-.611,11.697,7.258,17.211,cal)
 b(.009,6.301,-.742,11.912,.228,17.534,marfil)
 d.tejado(.01,6.382,-.426,12.068,.734,18.807,0xc97353)
 b(.357,3.164,8.507,5.341,.314,2.331,blanco)
 b(.251,3.403,9.337,5.078,.353,.413,cal)
 // El vano en arco de la segunda planta cae encima de la puerta granate.
 function hueco(x,y,w,alto,color){
  d.ventanaArco(x,y,8.047,w+.182,alto+.218,.186,blanco)
  d.ventanaArco(x,y,8.163,w,alto,.141,color)
  if(d.detalle){
   b(x,y+alto*.239,8.271,w,.057,.053,metal)
   for(const s of [-1,1])b(x+s*w*.194,y-.046,8.243,.052,alto-.172,.073,0x74675b)
  }
 }
 hueco(1.938,2.095,1.121,2.484,0x702d28)
 hueco(1.632,5.146,1.062,1.574,0x434341)
 hueco(.096,5.122,1.251,1.559,0x596061)
 b(3.461,3.295,8.395,.644,6.205,1.094,blanco)
 b(-.944,3.227,8.427,.233,5.997,.937,cal)
 for(const y of [2.091,4.967])vano(-3.478,y,8.046,2.756,1.419,3)
 b(4.716,3.169,8.682,2.123,6.306,1.287,marfil)
 b(4.731,1.965,9.365,1.187,1.557,.116,0x655747)
 b(4.691,2.943,9.482,1.988,.172,.786,blanco)
 b(1.628,h-.261,10.877,7.801,.954,3.356,0xc5bcab)
 reja(-2.123,11.789,3.735,1.529,h+.969,metal)
 b(-1.308,h+.496,11.787,.556,1.721,.381,cal)
 d.arbol(-.433,11.933,9.477,'palma')
 if(d.detalle){
  for(const x of [4.155,4.586,5.022])b(x,1.986,9.461,.102,1.371,.057,0xc39882)
  for(const k of [-1,1]){
   d.orientar(...arcos,A+k*PI/2)
   for(const v of [-4.873,.172,4.995])for(const y of [2.202,5.107])vano(v,y,5.893,1.482,1.434,2)
  }
  d.orientar(...arcos,A+PI)
  for(const v of [-3.129,.588,3.773])for(const y of [2.383,5.211])vano(v,y,9.243,1.45,1.451,2)
 }
 d.orientar()
}

function punto(id,n,o,u,v,elevacion,pisosJuego,alturaJuego,dibujar,alcance){
 const [x,z]=sitio(o,u,v)
 return {id,n,dir:'Calle 100 entre carreras 49C y 49D',x,z,a:atan2(o[0]-x,z-o[1]),elevacion,radio:111,
  fuente:foto,ocultar:[o],pisosJuego,alturaJuego,dibujar,alcance}
}
export const villaArco100=[
 punto('villa-100-arco','Edificio del arco color arena',centro,2.996,21.449,-.307,4,14.011,arco,'Cuatro niveles, costado, cubierta y jardín. Acceso y fondo estimados'),
 punto('villa-100-reja','Edificio de las franjas rojas',norte,-4.514,20.348,-.239,3,10.211,balconOscuro,'Tres niveles, reja y pavimento · extremo derecho fuera de foto'),
 punto('villa-100-antepecho','Balcón y pilar ocre',sur,.923,22.107,-.177,2,7.69,d=>viviendas(d,false),'Balcón y puerta de pilar en piedra · resto aproximado'),
 punto('villa-100-vecina','Casa junto al pilar',extremo,-1.329,22.842,-.172,2,7.69,d=>viviendas(d,true),'Portón oscuro y entrada tras el árbol · límite entre casas estimado'),
 {...punto('villa-100-granate','Puerta granate bajo los arcos',arcos,2.569,26.715,-.177,2,7.116,rojos,'Alzado parcial con arcos · lado hacia la 49C estimado'),fuente:fotoPatios}
]

villaArco100[3].perspectivas=[{vista:'patios',nombre:'Portones de la 100',origen:extremo,
 ojo:[-3613.604,2.841,-1086.348],rumbo:-A,inclinacion:.002,campo:67.06,encuadre:.632}]

const [ox,oz]=sitio(centro,10.476,24.152),[tx,tz]=sitio(centro,2.25,8.8)
villaArco100[0].perspectivas=[
 {vista:'cuadra',nombre:'Calle 100 desde la 49D',origen:centro,
  ojo:[ox,2.527,oz],rumbo:atan2(tx-ox,oz-tz),inclinacion:-.147,campo:69},
 toma100(centro,10.272,'La cuadra desde Sunset 100',.389)]

// Superficie visible junto al edificio del arco. El parche reproduce
// contrastes de color en la losa. No modifica alturas, tráfico ni daños.
export function calzada100(g){
 g.save()
 g.translate(...centro);g.rotate(-A)
 // Eje 46375 de la calle 100, entre el arco y la casa de dos niveles.
 g.translate(0,21.633)
 g.rotate(-.00753)
 g.beginPath();g.rect(-16,-3.33,30.44,6.66);g.clip()
 let seed=751585035
 const rnd=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
 const paleta=['#a09a91','#a69d8e','#a39a8a','#9f978e','#aba496']
 for(let i=-4;i<=3;i++)for(const j of [-1,0]){
  const x=i*4.238+.913,y=3.356*j
  g.fillStyle=paleta[Math.floor(rnd()*paleta.length)]
  g.fillRect(x,y,4.239,3.356)
  g.strokeStyle='#514f4baa';g.lineWidth=.067;g.strokeRect(x,y,4.238,3.356)
  g.fillStyle='#ddd5c864';g.fillRect(x+.067,y+.05,.072,3.271)
 }
 for(let i=0;i<850;i++){
  g.fillStyle=i%2?'#544d402d':'#e5e4d327'
  g.fillRect(rnd()*30.1-15.9,rnd()*6.6-3.3,.064+rnd()*.293,.054+rnd()*.17)
 }
 function grieta(pts,w){
  g.lineWidth=w;g.strokeStyle='#49463daa';g.beginPath()
  g.moveTo(...pts[0])
  for(const p of pts.slice(1))g.lineTo(...p)
  g.stroke()
 }
 for(let i=0;i<6;i++){
  const u=i*4.238-11.805,v=rnd()*3-1.5
  grieta([[u,v],[u+.28,v-.11],[u+.49,v-.38],[u+.85,v-.43],
   [u+1.25,v-.79],[u+1.42,v-.73],[u+2.25,v-.87]],.052)
 }
 // La cara de concreto gastado y la junta transversal se ven en primer plano.
 g.translate(2.31,-1.377)
 g.fillStyle='#585956';g.beginPath()
 g.moveTo(-1.13,-.83)
 for(const p of [[.418,-.911],[.441,-.609],[1.352,-.596],[1.448,.745],[.649,.823],[.407,1.093],[-.483,1.056],[-.815,.582],[-1.226,.569]])g.lineTo(...p)
 g.closePath();g.fill()
 for(let i=0;i<52;i++){
  const u=2.25*rnd()-1.073,v=1.364*rnd()-.75
  g.fillStyle=i%4?'#a5a096e8':'#797569'
  g.beginPath();g.ellipse(u,v,.073+rnd()*.287,.054+rnd()*.226,2*rnd(),0,2*PI);g.fill()
 }
 grieta([[-4.17,.066],[-2.925,.185],[-2.144,.081],[-1.19,.487],[-.343,.127],[.11,.389],[.474,.047],[.911,-.092],[1.544,-.198],[2.579,-.001]],.076)
 g.restore()
}
