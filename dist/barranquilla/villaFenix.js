// Fénix, Villa Santos. Huella OSM 674131144. +Z local hacia la carrera 51.
// Ver source/barranquilla/norte/villaFenix.md para fotos, ubicación y alcance.
import {cota} from './terreno.js'
const {sin,cos,atan2,PI}=Math
const X=-3136.4,Z=-1124.9,A=atan2(7.9,-15.2),alto=53.04,planta=2.98,vestibulo=5.36
const punto=(u,v)=>[X+cos(A)*u+sin(A)*v,Z-sin(A)*u+cos(A)*v]
const arcilla=0xa56550,oxido=0x985c4d,blanco=0xf3f4f2,marco=0xc9c9c8,antracita=0x393539,
 piedra=0xdad5c9,acero=0x969ea1,bronce=0x48403d
const vidrio=[0x536470,0x687985,0x51616d,0x708590,0x4f646d,0x73828d,0x394d5a]

// La planta de acceso queda por encima del andén. La calle desciende
// unos 8 cm por metro de izquierda a derecha en el terreno del juego.
function portal(d,b,suelo){
 const umbral=1.65
 b(-2.64,.11,-.189,17.266,3.08,19.836,0x908980)
 b(8.362,.11,-1.623,6.74,3.08,16.965,0x908980)
 b(-2.41,3.217,-1.513,16.47,3.69,16.55,0x46474a)
 b(8.535,3.266,-2.64,5.772,3.78,14.129,0x444648)
 b(-3.239,5.173,0,17.134,.36,20.707,blanco)
 b(8.566,5.173,-1.588,6.552,.36,17.497,blanco)
 // Paños continuos de vidrio. La marquesina vuela sobre las dos hojas centrales.
 for(let j=0;j<11;j++){
  const x=(j-5)*1.882-.217,z=x>5?6.971:9.199
  b(x,3.326,z,1.859,3.34,.148,vidrio[j%3===1?4:6])
  if(d.detalle){
   b(x-.938,3.318,z+.097,.043,3.388,.061,acero)
   if(j%3===1)b(x-.751,3.234,z+.118,.217,3.146,.086,0xabb9b9)
  }
 }
 b(5.159,3.308,8.04,.132,3.343,2.331,vidrio[0])
 for(let i=0;i<7;i++)b(-11.167,3.32,8.011-2.279*i,.121,3.335,2.235,vidrio[1])
 for(const x of [-10.276,-5.042,4.801,10.483])b(x,3.289,x>5?6.819:9.378,.38,3.543,.454,blanco)
 b(-.22,2.981,9.438,2.727,2.7,.126,0x293637)
 for(const x of [-.851,.411])b(x,2.965,9.531,1.219,2.532,.11,vidrio[2])
 b(-.22,5.035,11.335,4.007,.234,6.533,blanco)
 if(d.detalle){
  for(const x of [-.341,-.099])b(x,2.74,9.66,.042,.588,.055,acero)
  for(const x of [-1.58,1.14])for(const z of [10,12,14])b(x,4.913,z,.181,.026,.181,0xffefc2)
 }
 b(-.218,1.498,10.388,3.497,.305,1.659,piedra)
 const bajo=suelo(-.218,14.698)+.042,h=(umbral-bajo)/11
 for(let j=0;j<11;j++){
  const z=11.37+j*.316,y=umbral-j*h
  b(-.218,(y+bajo)/2-.19,z,3.364,y-bajo+.38,.32,piedra)
  if(d.detalle){
   b(-.218,y-.036,z+.154,3.394,.053,.06,blanco)
   for(const x of [-1.051,.615])b(x,y-.076,z+.161,.013,.151,.022,0xb0aaa1)
  }
 }
 for(const y of [.38,.99])d.viga(-1.78,umbral+y,11.209,-1.78,bajo+y,14.697,.043,acero)
 for(const i of [0,3,7,10])b(-1.78,umbral-i*h+.48,11.308+i*.316,.066,.998,.066,acero)
 d.adoquin(-.218,15.195,5.38,1.021,0xb08772)
 b(8.193,.309,8.349,6.489,2.629,3.142,0x89857d)
 b(8.382,5.135,8.667,6.455,.422,3.228,blanco)
 for(let j=0;j<5;j++)b(5.799+j*1.286,5.832,10.238,1.263,1.026,.067,vidrio[1])
 b(8.384,6.356,10.224,6.529,.069,.106,acero)
 rampas(d,b,suelo)
}

function rampas(d,b,suelo){
 // Franjas cortas para enlazar cada talud con el andén sin cortar la escalera.
 for(const [u,w] of [[-6.48,9.158],[6.327,9.726]]){
  const n=d.detalle?18:6
  for(let i=0;i<n;i++)for(let k=0;k<4;k++){
   const x=u+(k-1.5)*w/4,t=(i+.5)/n,v=9.7+t*5.01
   const bajo=suelo(x,14.68),alto=1.639+(bajo-1.55)*t
   b(x,(alto+bajo)/2-.22,v,w/4+.007,alto-bajo+.44,5.01/n+.009,0x557837)
  }
  const centro=u-.34,s=1.639+(suelo(centro,14.68)-1.55)*.24
  d.tronco(centro,s+.254,10.904,.119,.085,.766,0x654933)
  for(let j=0;j<12;j++){
   const a=j*PI/6,t=j%2===0
   d.viga(centro,s+.622,10.904,centro+sin(a)*.587,s+(t?1.054:.886),10.904+cos(a)*.587,.076,0x29482d)
   if(d.detalle)d.esfera(centro+sin(a)*1.059,s+.063-.314*cos(a),10.904+cos(a)*1.059,.349,.206,.349,0x31552f)
  }
 }
 // El cerramiento de lamas del lateral izquierdo se ve en la toma oblicua.
 b(-13.421,1.972,9.413,3.956,2.202,.163,0x6b7073)
 for(const x of [-15.359,-13.421,-11.488])b(x,1.953,9.542,.102,2.315,.105,marco)
 if(d.detalle)for(let j=0;j<16;j++)b(-13.421,1.096+j*.127,9.518,3.877,.055,.083,acero)
 // El adoquín se divide en paños de arcilla con juntas claras, en la
 // misma pendiente que la vía. Las juntas son el fondo entre las piezas.
 d.adoquin(-13.411,12.609,3.959,5.969,0xb69e88)
 if(d.detalle){
  for(const u of [-15.335,-13.42,-11.494]){
   for(let j=0;j<3;j++){
    const a=9.566+2*j,b=a+2
    d.viga(u,suelo(u,a)+.057,a,u,suelo(u,b)+.057,b,.037,0xead6bd)
   }
  }
  for(const v of [9.721,12.536,15.462])d.viga(-15.341,suelo(-15.341,v)+.056,v,-11.482,suelo(-11.482,v)+.056,v,.037,0xead6bd)
  // El descansillo recorre el muro de vidrio antes de llegar a la escalera.
  b(-6.532,1.553,9.622,9.133,.189,.672,piedra)
  for(const y of [1.872,2.167,2.581])b(-6.547,y,9.964,9.184,.037,.046,acero)
  for(let j=0;j<7;j++)b(-11.109+1.525*j,2.123,9.964,.054,.963,.055,acero)
  b(-11.19,1.38,9.853,.396,1.174,.432,arcilla)
  d.esfera(-11.19,2.098,9.853,.353,.333,.317,0x65833c)
 }
}

function plantas(d,b){
 const lateral=(x,y,z,w,h,f,c)=>b(z,y,-x,f,h,w,c)
 const atras=(x,y,z,w,h,f,c)=>b(-x,y,-z,w,h,f,c)
 const izq=(x,y,z,w,h,f,c)=>b(-z,y,x,f,h,w,c)
 function vano(c,x,y,z,w,h,i){
  c(x,y,z+.039,w+.128,h+.131,.103,marco)
  c(x,y,z+.124,w,h,.083,vidrio[i%7])
  if(!d.detalle)return
  c(x,y-h*.5-.061,z+.149,w+.186,.047,.143,blanco)
  if(w>1)c(x,y,z+.183,.048,h,.079,marco)
 }
 function balcon(c,x,y,z,w,j,i){
  const antepecho=i>1?.391:.127
  c(x,y+1.289,z-1.38,w-.12,2.441,.146,vidrio[(i+j)%7])
  c(x,y-.147,z-.639,w,.254,1.627,0xddd9ce)
  c(x,y+antepecho/2-.227,z+.172,w+.084,antepecho+.221,.198,i>1?antracita:arcilla)
  c(x,y+(.971+antepecho)*.5,z+.075,w-.04,1.047-antepecho,.078,vidrio[(i+2*j+2)%7])
  c(x,y+1.082,z+.078,w+.113,.054,.108,marco)
  if(!d.detalle)return
  for(const m of [-1,0,1]){
   c(x+m*(w-.049)*.5,y+.561,z+.123,.034,1.011,.046,acero)
   c(x+m*(w-.26)*.5,y+1.252,z-1.29,.051,2.365,.061,marco)
  }
  c(x,y+2.71,z-.751,.135,.037,.135,0xffe7bd)
  if((i+j)%6===0)c(x+w*.5-.327,y+1.596,z-1.173,.437,1.784,.084,0xd9d4c8)
 }
 const H=16*planta,R=14*planta
 // El cuerpo de la derecha queda 3,2 m atrás y remata más abajo.
 b(-3.246,alto-H*.5,-.57,17.092,H,18.802,arcilla)
 b(8.601,vestibulo+R*.5,-1.984,6.602,R,15.411,oxido)
 for(const [x,w] of [[-9.807,3.932],[-5.011,.694],[-.644,2.762]])b(x,alto-H*.5,9.588,w,H,1.69,arcilla)
 b(1.567,alto-H*.5,9.592,1.672,H,1.686,blanco)
 b(10.645,vestibulo+R*.5,6.456,2.539,R,1.558,oxido)
 for(let i=0;i<16;i++){
  const y=vestibulo+i*planta
  vano(b,-10.868,y+1.562,10.433,1.697,1.467,i)
  vano(b,-.625,y+1.541,10.433,1.583,1.333,i+2)
  b(3.835,y+1.513,9.332,2.911,2.961,1.087,blanco)
  b(3.846,y+.328,10.093,2.926,1.093,.697,blanco)
  vano(b,3.48,y+1.715,9.876,1.836,1.53,i+3)
  balcon(b,-6.593,y,10.236,2.481,1,i)
  if(i<11)balcon(b,-3.339,y,10.236,2.641,3,i)
  else{
   b(-3.339,y+1.465,9.578,2.655,3.005,1.687,arcilla)
   vano(b,-3.339,y+1.518,10.422,1.095,1.453,i+2)
  }
  if(i<14){
   balcon(b,7.354,y,7.125,4.063,4,i+2)
   vano(b,10.541,y+1.507,7.235,.401,1.523,i)
   for(const u of [-4.237,.109,3.15,7.573])vano(lateral,u,y+1.473,11.902,1.545,1.562,i+4)
  }else vano(lateral,-1.8,y+1.49,5.3,2.106,1.597,i)
  for(const u of [-7.828,-3.308,1.265,5.523,7.833])vano(izq,u,y+1.47,11.792,1.383,1.492,i+9+Math.floor(u))
  // Eje de balcones hacia la carrera 50. Se ven los cinco vanos
  // contiguos en la toma frontal de la casa al lado de Baskonia.
  balcon(atras,-.28,y,11.32,3.237,4,i+2)
  for(const [u,ancho] of [[-9.131,.672],[-6.758,1.605],[-3.449,1.563],[2.847,1.533],[5.293,.532]]){
   if(i>=14&&u< -5)continue
   vano(atras,u,y+1.47,u< -5?9.6895:9.971,ancho,1.517,i+12+Math.floor(u))
  }
 }
 b(8.601,vestibulo+R-.081,-1.597,6.691,.217,17.711,blanco)
}

// Terraza de baño. El vidrio perimetral se marca con aristas finas
// para mantener visible la piscina en la órbita de la cámara.
function terraza(d,b){
 const baldosa=0xc7bdb1,agua=0x40c4cc
 const T=alto+.125
 b(-3.246,alto+.041,0,17.142,.158,20.748,baldosa)
 b(-3.402,T+.036,7.468,14.274,.087,3.38,agua)
 b(-7.766,T+.036,4.807,5.549,.082,2.053,0x58c8cc)
 b(1.996,T+.033,3.872,3.558,.079,2.986,0x6abac2)
 b(-3.398,T+.071,9.345,14.665,.14,.365,piedra)
 b(-10.718,T+.068,6.477,.355,.155,5.77,piedra)
 b(3.951,T+.068,5.756,.355,.155,6.79,piedra)
 b(-.492,T+.066,5.607,9.023,.175,.341,piedra)
 b(-7.824,T+.066,3.599,6.08,.172,.364,piedra)
 b(-3.31,T+.206,10.136,17.132,.425,.359,0xbfb8ab)
 b(-3.306,T+1.493,10.182,17.122,.067,.058,0x547779)
 for(let i=0;i<=14;i++)b(-11.794+i*1.21,T+.947,10.179,.033,1.081,.045,0x779497)
 for(const x of [-11.637,5.109]){
  b(x,T+.239,0,.27,.475,20.636,0xbab4aa)
  b(x,T+1.493,0,.057,.059,20.636,0x547779)
  for(let j=0;j<14;j++)b(x,T+.947,10.139-j*1.561,.038,1.081,.035,0x779497)
 }
 b(-3.249,T+.61,-10.211,17.1,1.22,.269,blanco)
 b(-4.17,T+1.523,-6.833,11.897,3.045,5.921,arcilla)
 b(1.672,T+1.52,-3.96,3.055,3.039,10.628,0xc4694b)
 b(-3.154,T+3.134,-4.394,15.7,.242,12.216,blanco)
 for(const x of [-8.302,-1.769])b(x,T+1.369,-3.805,1.406,2.632,.158,vidrio[2])
 if(!d.detalle)return
 for(let j=0;j<3;j++)b(-3.347,T+.081,6.736+j*.812,13.525,.004,.032,0x56c8cf)
 for(const x of [-8.059,-5.953,-3.651,-1.712]){
  for(const z of [-.56,.551])b(x,T+.175,z,.513,.351,.118,bronce)
  b(x,T+.362,.133,.735,.127,1.926,0x283b46)
  for(const dx of [-.318,.318])d.viga(x+dx,T+.449,-.555,x+dx,T+.952,-1.32,.044,acero)
  for(let j=0;j<5;j++)b(x,T+.47+j*.118,-.638-j*.163,.716,.12,.188,0x2b3b46)
 }
 for(const x of [-9.462,-6.658,-3.673])for(const y of [T+.71,T+1.27])b(x,y,-3.787,.178,.132,.222,0xffefda)
}

const [x,z]=punto(-16.18,47.375),[u,v]=punto(-1.056,8.881)
export const villaFenix=[{
 id:'villa-fenix',n:'Edificio Fénix',dir:'Carrera 51 #96A-79',
 fuente:'https://cdn2.infocasas.com.uy/repo/img/696919c163256_infocdn__47fe3921-a056-4f57-a17d-10391595cfcb.jpeg',
 alcance:'Acceso, fachada y piscina · altura en metros y caras secundarias estimadas',
 x,z,a:atan2(u-x,z-v),elevacion:-.45,radio:118,ocultar:[[X,Z]],pisosJuego:17,alturaJuego:alto,
 edificio:{x:X,z:Z,h:alto,ancho:23.71,encuadre:.55,nombre:'Edificio Fénix'},
 dibujar(d){
  const base=cota(X,Z),suelo=(u,v)=>cota(...punto(u,v))-base
  const b=(x,y,z,w,h,f,t)=>d.caja(x,y,z,w,h,f,0,t)
  d.orientar(X,Z,A)
  portal(d,b,suelo)
  plantas(d,b)
  terraza(d,b)
  d.orientar()
 }
}]
