// Villa Santos. La cabeza de la buhardilla derecha mira a las otras
// dos casas. Fotos y alcance por planta en norte/villaBuhardillas.md.
// Contornos de © colaboradores de OpenStreetMap, ODbL 1.0.
import {cota} from './terreno.js'
import {destinoPlanta} from './plantasNorte.js'

const {sin,cos,atan2,hypot,PI}=Math
const X=-3764.38,Z=-1401.88,A=1.1044,C=cos(A),S=sin(A)
const lugar=(u,v)=>[X+C*u+S*v,Z-S*u+C*v]
const nivel=(u,v)=>cota(...lugar(u,v))-cota(X,Z)
const pared=0xf1ede7,cal=0xf8f7f2,aluminio=0xd1d6d7,hierro=0x33373a,
 piedra=0x625e5a,teja=0xaf5436,arena=0xdbcbb5,vidrio=0x528589,
 arcilla=0xad634c,madera=0x703e25,tierra=0x714c35
const foto='https://imnobi.com/propiedades/venta/casa/barranquilla/casa-3-habitaciones-villa-santos-barranquilla-cb09705e'
const caja=d=>(x,y,z,w,h,f,c,a=0)=>d.caja(x,y,z,w,h,f,a,c)
const banda=(x,z,w,l)=>[...lugar(x-w/2,z-l/2),...lugar(x+w/2,z-l/2),...lugar(x+w/2,z+l/2),...lugar(x-w/2,z+l/2)]
function vista(vista,nombre,u,y,v,t,k,inclinacion,campo,encuadre){
 const [x,z]=lugar(u,v),[m,n]=lugar(t,k)
 return {vista,nombre,origen:[X,Z],ojo:[x,y,z],rumbo:atan2(m-x,z-n),inclinacion,campo,encuadre}
}

// La gama de arcilla y el aparejo se generan en el alzado, sin imágenes externas.
function ladrillo(d,b,x,y,z,w,h){
 b(x,y,z,w,h,.173,arcilla)
 if(!d.detalle)return
 const filas=Math.round(h/.116),paso=h/filas
 for(let j=0;j<filas;j++){
  const y0=y-h/2+j*paso
  b(x,y0,z+.089,w,.009,.011,0xe2b99a)
  for(let u=.338*(.5+(j%2)*.5);u<w-.014;u+=.338)
   b(x-w/2+u,y0+paso/2,z+.089,.009,paso,.011,j%3?0xd29d80:0xd8af91)
 }
}
function ventana(d,b,x,y,z,w,h,c=vidrio,s=1){
 b(x,y,z,w+.135,h+.132,.116,cal)
 b(x,y,z+s*.076,w,h,.058,c)
 if(!d.detalle)return
 b(x,y,z+s*.131,.045,h,.051,aluminio)
 b(x,y-h*.5-.053,z+s*.092,w+.223,.071,.192,pared)
}
function jardin(d,b,x,y,z,w,p,n){
 b(x,y+.124,z,w,.313,p,cal)
 b(x,y+.286,z,w-.176,.033,p-.171,tierra)
 for(let i=0;i<n;i++){
  const t=x+w*((i+.5)/n-.5)
  d.mata(t,y+.308,z,.607+.128*cos(7*i),i,i%2?0x467340:0x658248)
  if(d.detalle&&i%3===1)d.racimo(t,y+.835,z,.427,i,i%2?0xf0e4d9:0xcc5776)
 }
}
function reja(d,b,x,y,z,w,h,c,placa){
 for(const j of [-1,1])b(x+.494*j*w,y+h/2,z,.088,h,.093,c)
 b(x,y+h-.133,z,w,.082,.105,c)
 b(x,y+.074,z,w,.104,.11,c)
 if(d.detalle){
  if(w>3.62)for(const k of [-1,1])d.verja(x+k*w*.249,y+h*.5,z,w*.496,h,.056,0,c)
  else d.perfiles(x,y+h*.5,z,w-.13,h,.058,w<1.8?5:22,false,c)
  if(placa)d.perfiles(x,y+.277,z+.009,w-.092,.311,.092,8,true,c)
 }else for(let j=1;j<12;j++)b(x+w*(j/12-.5),y+h*.5,z,.061,h,.063,c)
}
function porteria(d,b){
 // Dos hojas corredizas. Tres aletas blancas sobre basamento entre las casas.
 for(const s of [-1,1]){
  const f=s>0?.795:.619
  b(s*5.253,f-.364,11.394,5.611,.717,7.91,arena)
  d.adoquin(s*5.253,11.394,5.611,7.91,arena,f,true)
  d.adoquin(s*5.24,16.651,5.61,3.077,0xcdbdaa)
  reja(d,b,s*5.195,f,15.191,5.493,2.87,aluminio,true)
  reja(d,b,s*1.692,f,15.183,1.329,2.569,aluminio,true)
  for(const k of [7.984,2.407])b(k*s,f+1.256,15.165,.166,3.269,.217,piedra)
  b(1.693*s,f+2.608,15.295,1.581,.273,.563,cal)
  b(.941*s,f+1.075,15.207,.194,3.058,.592,piedra)
  b(1.32*s,.211,11.505,2.27,.936,7.872,arena)
  b(7.989*s,1.445,11.226,.138,2.68,7.892,pared)
  jardin(d,b,s*.594,.715,11.669,1.054,3.433,1)
  if(d.detalle){
   for(const h of [1.037,1.598])b(1.338*s,f+h,15.237,.047,.434,.047,aluminio)
   d.tronco(.601*s,1.537,12.654,.667,.119,1.211,0x315326)
   d.esfera(.609*s,1.44,12.653,.672,.542,.675,0x355b27)
  }
 }
 d.adoquin(0,16.917,4.491,3.067,0xdccfbd)
 b(0,.471,15.117,1.87,1.149,.317,cal)
 b(0,3.289,15.117,1.871,.178,.358,cal)
 for(const x of [-.623,0,.623]){
  b(x,2.155,15.141,.52,2.249,.213,pared)
  b(x,2.329,15.285,.087,.087,.124,piedra)
 }
}

// La galería del anuncio deja ver la cochera y el paso hasta el patio.
function cochera(d,b){
 b(5.347,.162,.084,5.191,1.026,14.991,0xc8b9a3)
 b(5.347,.698,4.465,5.191,.064,5.955,0xb75438)
 b(4.327,2.042,1.437,3.154,2.72,.146,pared)
 b(5.888,2.046,-1.512,.155,2.758,6.024,pared)
 b(7.94,2.028,.068,.224,2.902,14.715,pared)
 b(5.362,3.463,1.817,5.241,.221,11.321,pared)
 b(5.428,2.069,7.493,4.819,2.584,.139,0xe7e2d9)
 for(let i=1;i<=4;i++)b(5.428,.771+i*.512,7.572,4.819,.021,.036,0xbdb8ae)
 if(!d.detalle)return
 for(const y of [1.429,2.279])b(7.807,y,-1.491,.066,.193,11.757,piedra)
 for(const x of [5.173,5.52])b(x,.729,4.446,.112,.021,5.963,0x90827b)
 for(let i=0;i<3;i++){
  b(5.354,.73,1.609+2.093*i,5.163,.026,.123,0x8f807a)
  for(const x of [3.975,6.737]){
   const z=2.695+1.945*i
   b(x,.737,z,.439,.014,.439,0xc7b3a4)
   b(x,.749,z,.162,.016,.162,0x285382,PI/4)
  }
 }
 for(const x of [4.087,5.184])b(x,2.367,1.542,.782,.829,.147,hierro)
 b(5.15,1.694,1.633,1.055,.077,.284,piedra)
 for(const x of [3.002,7.738])b(x,3.326,5.792,.051,.081,3.233,aluminio)
 b(5.414,3.297,5.777,.059,.081,3.334,hierro)
 b(5.414,3.197,4.484,.355,.156,.521,hierro)
}

function recibidor(d,b){
 // La caja de la escalera se ve tras el ventanal de dos plantas.
 b(1.458,.005,1.976,2.914,1.351,11.005,arena)
 b(.107,3.629,2.108,.192,6,10.991,pared)
 b(2.789,3.631,2.107,.191,6.006,11.023,pared)
 b(1.448,3.587,-3.475,2.636,6.078,.2,pared)
 b(2.183,4.921,7.302,1.121,3.201,.195,pared)
 b(2.243,2.041,7.516,.954,2.627,.157,cal)
 for(let i=1;i<5;i++)b(2.243,.777+.521*i,7.605,.945,.016,.032,aluminio)
 b(1.973,1.947,7.638,.043,.307,.052,hierro)
 ladrillo(d,b,.884,.981,7.412,1.746,.692)
 ladrillo(d,b,.884,5.993,7.412,1.746,.958)
 for(const x of [.08,1.668])b(x,3.441,7.433,.17,4.248,.16,arcilla)
 if(!d.detalle){
  ventana(d,b,.884,3.42,7.52,1.425,4.194)
  return
 }
 d.cristalClaro(.881,3.419,7.532,1.537,4.264,.071,0x87bfc0)
 for(const x of [.126,.881,1.636])b(x,3.421,7.59,.061,4.299,.069,cal)
 for(const y of [1.291,4.749,5.551])b(.881,y,7.591,1.555,.07,.067,cal)
 for(let i=0;i<28;i++)b(.881,1.329+i*.148,7.462,1.417,.024,.035,0xa4bab4)
 // Dos tramos y descanso intermedio. Profundidad estimada desde las fotos 4 y 7.
 for(let r=0;r<2;r++){
  const x=r?1.983:.868,y=.67+r*1.45,s=r?-1:1
  for(let i=0;i<8;i++){
   const z=.217+s*(1.233-.326*i),h=y+(i+1)*.181
   b(x,h-.095,z,1.069,.207,.341,pared)
   b(x,h+.009,z,1.082,.038,.346,0xb8a48a)
   if(i%2===0)d.viga(x+.512*s,h,z,x+.512*s,h+.93,z,.024,aluminio)
  }
  for(const h of [.337,.611,.994])d.viga(x+.512*s,y+h,1.6*s+.217,x+.512*s,y+h+1.45,-1.012*s+.217,.023,h>.9?hierro:aluminio)
 }
 b(1.477,2.023,-1.565,2.438,.221,1.114,pared)
}

function patio(d,b){
 // Al fondo de la cochera, vista de la pared con enchape gris de la foto 14.
 b(3.848,.092,-7.535,8.338,1.168,8.227,arena)
 d.adoquin(3.848,-7.535,8.338,8.227,arena,.693,true)
 b(3.853,1.467,-11.668,8.355,3.714,.191,cal)
 for(const x of [-.24,7.993])b(x,1.513,-7.446,.177,3.831,8.521,pared)
 for(const y of [1.397,2.288]){
  b(3.935,y,-11.545,8.052,.187,.086,piedra)
  for(const x of [-.136,7.864])b(x,y,-7.478,.057,.186,8.087,piedra)
 }
 b(3.761,2.079,-11.446,2.293,2.779,.271,0x716b64)
 b(3.761,3.263,-11.263,2.014,.079,.105,0x395148)
 b(3.544,3.28,-5.498,5.146,.195,4.288,cal)
 b(3.545,2.039,-3.721,4.747,2.71,.226,pared)
 ventana(d,b,3.11,1.957,-3.894,2.072,2.292,0x72a5a0,-1)
 b(.841,2.031,-5.602,2.266,2.814,4.021,pared)
 ventana(d,b,.539,2.782,-7.668,.694,.355,0x52676b,-1)
 ventana(d,b,.032,2.529,-7.674,.387,.815,0x46706b,-1)
 b(1.989,1.827,-5.225,.099,2.292,.968,0x583524)
 b(5.911,2.007,-7.447,.231,2.678,.234,cal)
 b(6.912,3.284,-5.776,2.114,.177,3.736,pared)
 d.tejado(4.941,3.37,-5.784,6.502,.663,4.293,teja,true)
 d.tejado(.859,3.47,-5.445,2.762,.763,4.992,teja,true)
 b(6.858,2.934,-7.663,2.017,.776,.097,0x7b5640)
 jardin(d,b,1.081,.698,-11.057,2.573,.859,4)
 jardin(d,b,6.362,.698,-11.072,2.771,.824,5)
 jardin(d,b,.143,.699,-9.308,.719,2.863,1)
 if(!d.detalle)return
 d.viga(3.872,3.248,-6.213,3.872,2.904,-6.213,.036,hierro)
 d.esfera(3.872,2.898,-6.213,.139,.088,.139,hierro)
 for(let i=0;i<3;i++)b(3.872,2.897,-6.213,1.234,.03,.089,hierro,i*PI/3+.091)
 for(let i=0;i<14;i++)b(3.761,.894+.178*i,-11.302,2.273,.132,.045,i%2?0x79736a:0x676257)
 for(const x of [2.902,4.706])d.esfera(x,.817,-11.159,.064,.064,.064,cal)
 for(const x of [.967,6.373])d.esfera(x,2.876,-11.491,.103,.081,.108,cal)
 for(let i=0;i<6;i++)d.mata(.113,.972,-8.199-i*.468,.574+.112*sin(i),i,0x437335)
}

function buhardillas(d){
 const b=caja(d)
 d.orientar(X,Z,A)
 b(-4.074,2.735,.019,7.989,7.542,14.922,pared)
 b(5.35,4.979,1.838,5.265,3.018,11.143,pared)
 b(2.531,5.047,-4.312,5.212,2.603,1.707,pared)
 b(2.722,5.557,-5.869,2.702,1.882,1.991,pared)
 for(const x of [2.154,3.28])ventana(d,b,x,5.709,-6.89,.659,.394,0x455a5a,-1)
 ventana(d,b,.579,5.098,-5.172,.851,1.166,vidrio,-1)
 b(2.203,3.435,7.474,1.103,.205,.135,arcilla)
 patio(d,b)
 recibidor(d,b)
 cochera(d,b)
 // Las dos ventanas de la sala comparten el paño de ladrillo.
 ladrillo(d,b,-1.206,3.614,7.51,2.412,5.819)
 ventana(d,b,-1.194,3.412,7.616,1.73,4.212,0x638280)
 b(-1.194,4.717,7.748,1.775,.074,.061,cal)
 for(const s of [-1,1]){
  const x=s*4.265
  b(x,4.894,7.732,3.123,3.097,.814,cal)
  ventana(d,b,x,4.634,8.168,1.776,2.031,s===1?0x568888:0x758f89)
  for(let i=0;i<4;i++)b(x,3.681+i*.226,8.413,1.886,.043,.052,aluminio)
  for(const j of [-1,0,1])b(x+.877*j,4.015,8.412,.044,.792,.043,aluminio)
  b(x,3.579,8.31,1.944,.11,.368,pared)
  b(6.863*s,3.165,7.815,2.113,.156,.973,madera)
  d.tejado(6.863*s,3.247,7.616,2.243,.378,1.47,teja,true)
  if(d.detalle)for(let i=0;i<9;i++)d.viga(6.863*s-.924+i*.23,3.585,7.616,6.863*s-.924+i*.23,3.211,8.352,.057,i%2?teja:0xba6546)
 }
 b(-5.224,2.013,7.528,4.704,2.619,.147,aluminio)
 b(-2.453,2.064,7.529,.827,2.537,.149,cal)
 for(const x of [-7.805,2.967,7.798])ladrillo(d,b,x,2.009,7.456,.359,2.756)
 ladrillo(d,b,5.386,3.202,7.541,4.811,.337)
 b(5.306,3.033,7.664,.876,.148,.09,0x654134)
 // Cubierta principal y buhardillas transversales. Los faldones quedan
 // por debajo del ojo en la salida de la última planta.
 b(.027,6.408,1.071,16.19,.189,13.752,madera)
 d.tejado(.015,6.506,.932,16.617,2.492,14.685,teja,true)
 for(const x of [-4.414,4.414]){
  b(x,7.255,4.111,3.533,1.582,2.425,pared)
  ventana(d,b,x,7.479,5.334,1.632,1.061,0x4a7172)
  b(x,7.089,6.102,3.684,.601,1.593,pared)
  b(x,7.413,6.686,3.747,.113,.173,teja)
  d.orientar(X,Z,A+PI/2)
  d.tejado(-4.071,8.039,x,4.802,1.294,4.051,teja,true)
  d.orientar(X,Z,A)
  for(const s of [-1,1]){
   d.viga(x,9.342,6.558,x+2.033*s,8.029,6.558,.097,teja)
   d.viga(x,9.242,6.506,x+1.976*s,7.966,6.506,.067,madera)
  }
 }
 if(d.detalle){
  for(let i=0;i<42;i++){
   const x=-8.032+.391*i
   d.viga(x,6.509,8.243,x,6.664,7.797,.055,i%3?teja:0xb56648)
   b(x,6.411,7.971,.062,.134,.552,madera)
  }
  d.perfiles(-1.193,3.415,7.726,1.711,4.15,.047,8,true,aluminio)
 }
 porteria(d,b)
 d.orientar()
}

// Vista 28 de Imnobi. Las coordenadas de ambos frentes se miden desde
// la casa del anuncio para conservar el hueco de unos cuatro metros.
function balconNegro(d){
 const y=nivel(-.128,39.619),b=(x,t,z,w,h,f,c)=>d.caja(x,y+t,z,w,h,f,0,c)
 d.orientar(X,Z,A)
 // Banda negra superior y un lateral blanco sobre el zaguán.
 b(-.132,6.229,39.634,15.81,.084,14.928,0xe5e0d5)
 b(-.13,6.164,31.33,15.753,1.147,1.967,hierro)
 b(.017,3.02,31.211,12.112,.33,1.784,pared)
 b(1.07,3.203,30.385,10.381,.538,.146,hierro)
 b(6.767,4.318,31.653,1.553,2.497,.905,cal)
 b(6.987,4.147,31.14,1.135,1.839,.138,0x4e5d5c)
 b(5.68,2.952,31.657,.261,6.046,1.114,pared)
 b(-.159,1.337,31.95,10.047,2.874,.176,0xc8bba2)
 for(const x of [-2.397,2.345]){
  ventana(d,b,x,4.317,31.919,2.953,2.361,0xa2b1b2,-1)
  b(x,4.322,31.756,.068,2.476,.092,hierro)
  for(const j of [-1,1])b(x+1.466*j,4.322,31.763,.086,2.474,.086,hierro)
  b(x,5.515,31.736,3.019,.074,.069,hierro)
 }
 for(const x of [-4.501,.011,4.711])b(x,4.925,31.803,.134,.434,.392,hierro)
 b(-.068,3.963,30.429,9.27,.063,.087,hierro)
 d.cristalClaro(-.068,y+3.686,30.422,9.251,.675,.071,0x789498)
 b(3.926,1.331,31.714,2.148,2.681,.295,hierro)
 if(d.detalle){
  for(let k=0;k<10;k++)b(-.158,.074+.267*k,31.835,9.961,.027,.037,0x928676)
  for(const x of [-4.632,-2.27,0,2.193,4.554])b(x,3.668,30.395,.042,.666,.064,aluminio)
 }
 d.adoquin(-1.821,28.962,7.104,6.079,0xbfb4a2)
 d.adoquin(4.118,28.963,1.574,6.081,0xd6d0c6)
 const g=caja(d)
 for(const [x,w] of [[5.083,1.848],[2.731,2.453],[-1.687,6.035],[-6.451,2.437]]){
  const t=nivel(x,26.383)
  g(x,t+1.017,26.383,w,.125,.135,hierro)
  for(const s of [-1,1])g(x+w*.496*s,t+1.034,26.383,.117,2.228,.129,hierro)
  g(x,t+1.995,26.383,w,.122,.143,hierro)
  if(d.detalle)for(let j=0;j<17;j++)g(x,t+.044+.116*j,26.384,w,.061,.057,hierro)
 }
 for(const x of [-4.932,1.52,6.166]){
  const t=nivel(x,26.821)
  d.tronco(x,t+.931,26.824,.599,.042,1.824,0x3e5b2e)
  d.esfera(x,t+.556,26.824,.527,.484,.521,0x3f652e)
 }
 d.orientar()
}

function palmas(d){
 const y=nivel(-23.724,37.783),b=(x,t,z,w,h,f,c)=>d.caja(x,y+t,z,w,h,f,0,c)
 d.orientar(X,Z,A)
 b(-22.093,3.053,31.672,19.287,.334,.978,cal)
 for(const x of [-18.07,-15.224])ventana(d,b,x,4.586,31.934,1.655,1.39,0x618481,-1)
 b(-22.748,3.943,31.661,2.146,4.559,.889,0xdacfbe)
 ventana(d,b,-22.736,1.191,31.161,1.174,2.446,0x854337,-1)
 ventana(d,b,-22.736,4.517,31.161,1.499,1.477,0x4f6868,-1)
 ventana(d,b,-27.261,4.51,31.941,2.644,1.534,0x617478,-1)
 b(-27.663,1.178,31.923,5.716,2.817,.151,0xddd8ca)
 b(-15.568,1.178,31.925,5.653,2.814,.146,0xe8e4dd)
 d.tejado(-21.778,y+6.215,37.46,20.235,.738,11.725,0x7e7569)
 d.tejado(-16.068,y+6.242,36.686,7.421,.684,10.383,0x92715d)
 const g=caja(d)
 for(let i=0;i<6;i++){
  const x=-13.87-i*3.352,z=26.572,t=nivel(x,z)
  g(x,t+.189,z,3.347,.589,.154,pared)
  g(x,t+1.866,z,3.344,.101,.131,cal)
  g(x+1.632,t+1,z,.112,2.194,.149,cal)
  if(d.detalle)d.verja(x,t+1.156,z,3.233,1.436,.057,0,aluminio)
 }
 for(const x of [-28.262,-14.821])d.adoquin(x,28.927,4.724,6.281,0xb5b0aa)
 d.orientar()
 for(const [x,z,h] of [[-24.922,28.37,4.209],[-19.484,29.264,5.244],[-29.813,28.41,4.865]])
  d.arbol(...lugar(x,z),h,'palma')
}

function opuesta(q,id,n,dir,nota,calle,mira,alta,alzado,cierre,altura){
 const base=destinoPlanta(q,id,n,dir,foto,nota,calle,mira,alta)
 return {...base,solidos:[cierre],altosSolidos:[altura],alto:altura,
  dibujar(d){base.dibujar(d);alzado(d)}}
}

export const retiro102=opuesta({
 x:-3729,z:-1383.9,filas:2,h:6.24,t:0xf1eee8,ancho:16.23,frentePropio:2,
 p:[[3.1,10.6],[10.4,-3.9],[-3.2,-10.7],[-10.5,3.8]]},
 'villa-102-retiro','Casa del balcón negro','Calle 102 #50-38 · probable',
 'Banda oscura, ventanales, balcón y portón visibles desde la buhardilla opuesta. Planta baja parcialmente tapada y fondo estimado.',
 lugar(2.558,20.76),[-3736.425,-1386.322],[-3743.6,22.24,-1386.081],
 balconNegro,banda(-.804,26.383,13.836,.144),2.117)

const vecina=opuesta({
 x:-3741.3,z:-1363.7,filas:2,h:6.24,t:0xede9e4,ancho:19.5,frentePropio:1,
 p:[[10,-7.4],[0,-12.8],[-8.8,4.6],[-6.7,5.8],[-7.9,7.3],[-4.1,9.1],[-4.9,10.5],[.5,12.9]]},
 'villa-102-palmas','Casa de las palmas de la 102','Calle 102 entre la 50 y el #50-38',
 'Cubierta, puerta y palmas visibles desde enfrente. Posición del cerramiento, anexo del fondo y vanos ocultos estimados.',
 lugar(-20.44,22.74),lugar(-22.716,31.08),[-3755.842,20.516,-1376.599],
 palmas,banda(-22.248,26.572,20.105,.146),1.931)

const [x,z]=lugar(3.554,23.643),[m,n]=lugar(.74,7.223)
export const villaBuhardillas=[{
 id:'villa-102-buhardillas',n:'Casa de las dos buhardillas',dir:'Calle 102 #50-39',
 fuente:foto,alcance:'Vivienda 2, portón, patio y cochera según el anuncio. Casa contigua y cubiertas estimadas.',
 x,z,a:atan2(m-x,z-n),elevacion:-.101,radio:140,ocultar:[[X,Z]],alturaJuego:9.44,pisosJuego:3,
 edificio:{x:X,z:Z,h:9.44,ancho:16.316,encuadre:.675,nombre:'Casa de las dos buhardillas'},
 solidos:[banda(0,15.173,16.117,.278),banda(3.848,-11.668,8.355,.201),
  banda(7.993,-9.588,.179,4.247),banda(-.24,-9.591,.179,4.247),
  banda(7.989,11.226,.145,7.892),banda(-7.989,11.226,.145,7.892)],
 altosSolidos:[2.872,3.754,3.754,3.754,2.573,2.573],alto:3.754,
 perspectivas:[
  vista('porton','Desde el andén',3.745,2.338,19.081,1.147,9.339,-.103,60,1.099),
  vista('terraza','Balcón y puerta de la vivienda 2',.252,2.408,14.648,3.184,7.327,-.168,68,.986),
  vista('cochera','El paso desde la cochera',5.241,2.301,7.066,5.414,1.035,.062,65,.981),
  vista('recibidor','Escalera y descanso',2.127,2.192,6.919,.868,.664,-.078,57,.715),
  vista('patio','El patio hacia Danges',4.026,2.198,-7.106,3.778,-11.593,-.096,68,1.153),
  vista('jardin','Las jardineras hacia Antilia',6.122,2.193,-10.797,.894,-7.709,-.172,62,1.034),
  vista('galeria','El corredor cubierto',3.92,2.247,-10.918,3.713,-6.516,-.148,67,1.117),
  vista('buhardilla','Las casas del otro lado de la 102',4.602,7.725,6.203,4.19,9.174,.19593,94,1.511)
 ],dibujar:buhardillas
},vecina]
