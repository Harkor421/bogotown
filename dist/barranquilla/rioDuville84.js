// Riomar, las dos aceras de la 59 y el cruce de la 84 con la 59B.
// Cotejo de la panorámica y límites en source/barranquilla/norte/rioDuville84.md.
// Plantas © colaboradores de OpenStreetMap, ODbL.
const {atan2,cos,sin}=Math
const playa=[-1289.4,-1233.7,1.179],turin=[-1310.7,-1213.1,1.124],
 piedra=[-1324.6,-1195.8,-.39],losa39=[-1309.5,-1240.7,2.752],
 ala61=[-1335.6,-1251.4,2.752],patio=[-1343.9,-1214.4,-.39],
 cristal=[-1425.6,-1193.6,2.695],palmas=[-1457.7,-1210.5,2.695],
 piscina=[-1447.8,-1261.8,-.411]
const foto='https://urbatichomes.com/wp-content/uploads/2022/02/Duville-T1-Pano1-A.jpg'
const cal=0xe9e5db,perla=0xe0ded9,grisMedio=0x948e86,ladrillo=0xc46b45,
 barro=0xb25d3b,vino=0x914832,azul=0x365363,celeste=0x86a8a4,
 hoja=0x425e35,marfil=0xf1eee6,techo=0xb3aba1
const losa=0xddd7c8,blanco=0xf0ede1,sombra=0x737271,metal=0x47474a,
 vidrio=0x34414a,humo=0x485860,noche=0x222c35,
 arena=0xd9bc91,crema=0xe7d4ab,
 gris=0x9e9da3,aluminio=0xbcbcb5,musgo=0x54723d
const lado=[-1,1]
const punto=([x,z,a],u,v)=>[x+u*cos(a)+v*sin(a),z-u*sin(a)+v*cos(a)]

export function taller(d,o){
 d.orientar(...o)
 const c=(x,y,z,w,h,f,t,a=0)=>d.caja(x,y,z,w,h,f,a,t)
 function ventana(x,y,z,w,h,t,n=3,s=1,borde=metal){
  c(x,y,z,w,h,.098,borde)
  d.cristalClaro(x,y,z+.059*s,w-.139,h-.136,.042,t)
  if(!d.detalle)return
  d.perfiles(x,y,z+.101*s,w-.112,h-.112,.039,n,false,borde)
  c(x,y+h*.298,z+.105*s,w-.121,.038,.046,borde)
  c(x,y-h*.5,z+.057*s,w+.098,.071,.241,losa)
 }
 function costado(x,y,z,w,h,s){
  c(x,y,z,.066,h,w,metal)
  d.cristalClaro(x+.053*s,y,z,.033,h-.094,w-.093,humo)
  if(d.detalle){
   c(x+.082*s,y,z,.031,h-.063,.043,aluminio)
   c(x+.053*s,y-h*.5,z,.179,.084,w+.097,losa)
  }
 }

 function cuerpo(x,z,w,f,h,t){
  c(x,h/2-.585,z,w,h+1.17,f,t)
 }
 function cubierta(x,z,w,f,h,t=techo,b=cal){
  c(x,h+.012,z,w,.085,f,t)
  for(const s of lado){
   c(x,h+.159,z+s*(f-.14)/2,w,.322,.155,b)
   c(x+s*(w-.14)/2,h+.159,z,.155,.321,f-.157,b)
  }
  if(d.detalle)for(let i=1;i<Math.ceil(w/4.53);i++)
   c(x-w*.5+i*w/Math.ceil(w/4.53),h+.059,z,.022,.015,f-.329,grisMedio)
 }
 function acceso(x,z,w,h=2.7){
  ventana(x,h*.5+.15,z,w,h,noche,3)
  d.cieloRaso(x,h+.309,z+.613,w+.71,.198,1.611,blanco)
  d.adoquin(x,z+2.133,w+.3,4.251,0xb9afa0)
  if(!d.detalle)return
  for(let i=0;i<3;i++)c(x,.083-i*.093,z+.23+i*.326,w+.59,.152,.342,losa)
  for(const s of lado)c(x+s*.14,h*.5+.17,z+.16,.045,.839,.05,aluminio)
 }
 function arbusto(x,y,z,w,t=musgo){
  c(x,y-.311,z,w,1.32,.876,gris)
  d.esfera(x,y+.614,z,w*.53,.453,.526,t)
  if(d.detalle)for(let i=-1;i<=1;i++){
   d.mata(x+i*w*.242,y+.385,z+.174,.894+.112*i,x+i,0x79924d)
   d.racimo(x+i*w*.242,y+.971,z+.179,.398,x-i,0xc74373)
  }
 }
 return {c,ventana,costado,cuerpo,cubierta,acceso,arbusto}
}

function playaBlanca(d){
 const {c,ventana,costado,cuerpo,cubierta,arbusto}=taller(d,playa)
 // El alzado contrastado da a la vivienda del 84-39. En la foto se ve
 // con la carrera 59B a la izquierda, en sentido opuesto al eje del modelo.
 cuerpo(0,0,21.76,11.667,28.08,cal)
 cubierta(0,0,22.03,11.922,28.08,techo,cal)
 for(const x of [-8.482,-2.054,2.371,8.198]){
  c(x,14.157,-5.897,.801,27.921,.276,marfil)
  c(x+.432,14.122,-5.941,.068,27.852,.184,gris)
 }
 c(.123,14.278,-5.82,3.419,27.584,.397,perla)
 c(9.63,14.212,-5.884,1.791,27.684,.349,blanco)
 c(-10.43,14.201,-5.942,.924,27.651,.327,marfil)
 for(let i=0;i<9;i++){
  const y=1.842+i*3.034
  for(const x of [-9.229,-6.349,-2.852,3.083,5.673,8.804]){
   const bajo=x===-6.349||x===5.673
   const w=bajo?1.965:x===8.804?2.1:1.069
   ventana(x,y+(bajo ? .293 : 0),x===8.804?-6.079:-5.883,w,bajo ? .757 : 1.297,
    i===8&&x===-6.349?0x34345b:(i+(x<0?1:0))%3?humo:azul,2,-1,aluminio)
  }
  ventana(.125,y+.194,-6.055,2.769,.736,i===6?celeste:noche,3,-1,cal)
  c(.123,y-.349,-6.079,3.102,.316,.159,marfil)
  for(const s of lado){
   for(const z of [-4.02,-1.435,2.323])
    costado(s*10.914,y,z,z>0?2.419:1.286,1.308,s)
   if(i){
    ventana(s*7.889,y,5.865,3.905,1.669,(i+s)%4?humo:azul,3)
    ventana(s*2.601,y,5.865,3.399,1.57,(i+s)%3?azul:vidrio,3)
    c(s*5.103,y-1.361,5.98,10.379,.221,.361,marfil)
   }
  }
 }
 c(1.963,29.658,-2.47,4.893,3.236,4.721,perla)
 c(1.963,32.031,-2.47,4.896,1.538,4.725,perla)
 c(1.963,31.274,-2.47,4.952,.076,4.784,blanco)
 c(1.965,32.867,-2.47,5.329,.203,5.125,cal)
 for(const x of [.848,3.014])ventana(x,31.921,-4.878,1.341,.776,humo,2,-1)
 c(-4.792,28.439,.358,5.98,.77,4.483,grisMedio)
 for(const x of [-7.679,-2.529,2.529,7.679])
  ventana(x,1.72,5.877,4.128,2.579,noche,3)
 // El punto de la carrera 59B da al costado corto. El porche se estima.
 c(11.568,3.109,-1.361,2.296,.317,5.191,marfil)
 c(11.018,1.521,-1.362,.249,2.926,4.381,metal)
 d.cristalClaro(11.163,1.521,-1.362,.083,2.76,4.104,azul)
 for(const z of [-3.45,-1.398,.617])c(11.216,1.47,z,.092,2.883,.079,aluminio)
 d.adoquin(16.026,-1.36,9.91,4.805,techo)
 for(const z of [-3.573,.807])c(12.51,1.255,z,.34,3.474,.323,perla)
 for(const x of [-7.919,3.922,8.337])arbusto(x,.021,6.993,3.717)
 for(const [x,z,h] of [[14.708,-5.618,7.525],[14.704,3.053,6.891],[-9.04,7.972,5.55]])
  d.arbol(x,z,h,'palma')
 d.orientar()
}

function torreon(d){
 const {c,ventana,costado,cuerpo,cubierta,acceso,arbusto}=taller(d,turin)
 // Los dos cuerpos del fondo se separan por un entrante de 2,3 m.
 const cajas=[
  [-.327,7.63,9.489,16.385,ladrillo],
  [-.077,-4.167,10.347,7.248,barro],
  [1.975,-11.722,6.407,7.948,ladrillo],
  [-5.671,-6.006,3.698,13.087,barro],
  [6.079,-6.357,2.547,8.009,ladrillo]
 ]
 for(const [x,z,w,f,t] of cajas){
  cuerpo(x,z,w,f,12.48,t)
  cubierta(x,z,w+.052,f+.038,12.48,0xb9a59a,t)
 }
 c(-.88,13.838,9.004,5.625,2.686,5.829,ladrillo)
 c(-.893,15.234,9.009,5.868,.198,6.075,barro)
 c(-.872,15.344,9.003,5.564,.082,5.782,0xc48a6b)
 for(const [x,z] of [[2.117,-15.739],[-5.127,-12.611]]){
  c(x,6.227,z,1.304,12.234,.111,vino)
  for(let i=0;i<4;i++)ventana(x,1.821+3.12*i,z-.099,.872,1.92,noche,2,-1,grisMedio)
 }
 for(let i=0;i<4;i++){
  let y=1.834+i*3.12
  for(const s of lado){
   costado(s>0?5.23:-7.578,y,-11.082,1.26,1.536,s)
   costado(s>0?7.394:-7.579,y,-5.154,1.35,1.545,s)
   costado(s>0?4.464:-5.113,y,4.839,2.644,1.71,s)
   if(i)ventana(-.334+s*2.241,y,15.884,3.504,1.689,i%2?azul:humo,3)
  }
  c(5.493,y-1.407,10.037,2.34,.228,5.944,crema)
  c(6.593,y-.842,10.037,.135,.981,5.939,0xc99368)
  c(6.589,y-.327,10.043,.166,.067,6.056,metal)
  costado(4.461,y,10.031,4.84,2.528,1)
  for(const z of [7.07,13.004])c(5.479,y-.851,z,2.341,.989,.115,0xd5b689)
  if(i)c(-.288,y-1.239,15.965,9.694,.215,.434,0xf0d1ac)
 }
 acceso(-.27,15.88,3.851)
 for(const x of [-3.579,3.122])arbusto(x,.168,16.892,2.011,hoja)
 d.arbol(5.599,17.006,5.217,'copa')
 d.orientar()
}

function bloqueGris(d){
 const {c,ventana,costado,cuerpo,cubierta,acceso}=taller(d,piedra)
 cuerpo(0,0,15.602,11.146,12.48,0xb8a792)
 cubierta(0,0,15.901,11.608,12.48,gris,0xc3b6a4)
 c(-5.355,12.941,1.381,3.535,.975,5.177,0xa0958b)
 for(let i=0;i<4;i++){
  const y=1.812+i*3.12
  ventana(3.183,y,-5.62,3.773,1.401,i%2?metal:humo,3,-1)
  for(const x of [-6.478,-4.193,-2.024,.201])
   ventana(x,y+.212,-5.619,1.091,1.209,i===3?noche:vidrio,2,-1)
  if(i)for(const x of [-4.863,.061,4.876])
   ventana(x,y,5.628,3.289,1.522,humo,3)
  costado(-7.857,y,-2.122,1.317,1.102,-1)
  costado(7.844,y,3.862,1.066,1.418,1)
 }
 acceso(0,5.626,3.454)
 for(const x of [-4.887,4.89]){
  ventana(x,1.768,5.619,3.146,1.483,noche,3)
  c(x,.092,6.45,4.577,.99,.784,0xb7a58e)
  d.esfera(x,.769,6.46,2.27,.407,.396,hoja)
  if(d.detalle)for(const s of lado)d.mata(x+s*.806,.542,6.391,1.114,x,0x718d57)
 }
 for(const x of [-2.49,2.512]){
  c(x,5.916,5.719,.38,13.124,.353,0x948678)
  c(x,6.137,5.932,.166,12.507,.113,blanco)
 }
 c(-.014,11.977,5.761,5.355,.363,.829,0x9c8877)
 for(const y of [3.023,6.143,9.263])c(.033,y,5.703,15.963,.22,.452,0xb59d87)
 d.orientar()
}

function cubierta39(d){
 const {c,ventana,cuerpo,cubierta,arbusto,acceso}=taller(d,losa39)
 cuerpo(.052,0,20.473,22.047,5.98,0xd7cbbd)
 cubierta(.057,0,20.654,22.213,5.98,0xb9b2ab,blanco)
 c(.04,6.124,5.083,20.268,.097,.497,perla)
 c(-3.879,6.137,-4.477,.507,.139,13.036,perla)
 c(2.264,6.207,-3.25,7.349,.279,2.647,0xa89c90)
 for(const x of [-1.427,1.447,4.317]){
  c(x,6.601,-3.55,1.123,.65,1.036,arena)
  c(x,6.947,-3.55,.717,.067,.721,sombra)
 }
 for(const x of [-6.903,-2.434,2.042,6.986]){
  ventana(x,4.346,11.065,3.196,1.393,humo,3)
  ventana(x,4.381,-11.062,2.859,1.311,vidrio,3,-1)
 }
 acceso(2.011,11.064,2.992,2.339)
 c(-4.487,1.274,11.058,7.625,2.457,.081,0x827568)
 if(d.detalle)d.perfiles(-4.487,1.27,11.133,7.412,2.329,.061,8,true,metal)
 c(.049,3.018,11.253,20.791,.212,.733,blanco)
 d.adoquin(-4.499,16.829,7.452,10.871,techo)
 arbusto(6.577,.09,11.794,4.553)
 d.arbol(-8.852,14.258,4.894,'copa')
 d.orientar()
}

function cubierta61(d){
 const {c,ventana,costado,cuerpo,cubierta,arbusto,acceso}=taller(d,ala61)
 // Ala clara de la cubierta y faldón envejecido junto al lindero.
 cuerpo(-13.345,.063,8.428,22.161,6.24,0xe3d7c6)
 cuerpo(-5.761,-3.734,6.921,14.907,6.223,cal)
 cuerpo(7.603,-1.072,19.946,9.137,6.236,perla)
 cubierta(-13.345,.071,8.531,22.216,6.24,0x777272,grisMedio)
 cubierta(-5.761,-3.731,6.948,14.912,6.223,blanco,cal)
 cubierta(7.656,-1.068,19.937,9.267,6.236,0x9b9188,losa)
 for(let i=0;i<8;i++)c(-16.854+1.023*i,6.31,.067,.423,.064,21.531,i%3?sombra:grisMedio)
 for(const x of [-15.302,-11.424])ventana(x,4.525,11.184,2.61,1.687,humo,3)
 for(const x of [-5.98,-1.15,7.064,13.715]){
  ventana(x,4.636,3.737,3.646,1.536,azul,3)
  if(x!==-5.98)ventana(x,1.737,3.722,3.641,1.799,humo,3)
 }
 c(4.17,3.231,3.512,26.841,.234,1.238,blanco)
 acceso(-5.981,3.742,2.819,2.343)
 c(-13.36,1.29,11.165,6.675,2.585,.062,0x67514a)
 if(d.detalle)d.perfiles(-13.36,1.29,11.226,6.522,2.518,.134,8,true,grisMedio)
 for(const z of [-3.686,1.29,7.652])costado(-9.063,4.598,z,1.375,1.396,1)
 d.adoquin(-13.276,16.967,6.684,11.503,losa)
 for(const x of [.081,6.992,13.71])arbusto(x,.183+.044*x,4.845,4.58)
 for(const [x,z,h] of [[11.794,9.239,7.334],[1.063,7.115,5.401]])d.arbol(x,z,h,'palma')
 d.orientar()
}

function patioInterior(d){
 const {c,ventana,costado,cuerpo,cubierta,acceso}=taller(d,patio)
 cuerpo(.01,6.188,16.807,12.736,6.24,0x827467)
 cuerpo(.01,-10.415,16.825,4.706,6.216,0x958679)
 for(const s of lado){
  cuerpo(s*6.461,-4.136,3.91,8.174,6.211,0x736960)
  c(s*6.477,6.293,-4.143,4.034,.208,8.225,losa)
  costado(-s*4.436,4.207,-4.23,5.736,2.603,s)
  costado(-8.451,4.57,s*8.444,4.223,1.831,-1)
  ventana(s*4.569,4.451,-12.828,4.713,1.58,vidrio,3,-1)
  ventana(s*4.688,4.387,12.61,4.168,1.833,humo,3)
 }
 cubierta(.01,6.183,16.843,12.843,6.24,0xd7d1c6,losa)
 cubierta(.008,-10.417,16.846,4.712,6.216,0xe1dace,losa)
 c(.012,6.283,-4.134,8.91,.131,7.835,0x665347)
 if(d.detalle)for(let j=-6;j<=6;j++)c(.024,6.416,-4.176+j*.584,8.981,.163,.151,0x443a33)
 acceso(-.109,12.632,3.744)
 c(.009,3.193,12.914,17.133,.233,.863,0xb6a78f)
 for(const x of [-5.382,5.176]){
  ventana(x,1.639,12.624,4.578,1.372,vidrio,5)
  c(x,.003,13.492,4.799,1.002,.697,0xb0a692)
  for(const s of lado){
   d.esfera(x+s*1.1,.632,13.496,1.336,.372,.41,hoja)
   if(d.detalle)d.mata(x+s*.95,.513,13.444,1.293,s*x,0x708747)
  }
 }
 d.arbol(6.122,16.321,5.191,'copa')
 d.orientar()
}

function casaCristal(d){
 const {c,ventana,costado,cuerpo,cubierta,arbusto}=taller(d,cristal)
 // El frente de vidrio se prolonga al otro lado de la esquina. Detrás de
 // la cornisa, un pabellón bajo y la terraza a cielo abierto.
 cuerpo(1.635,-.095,29.535,22.978,7.603,0xbcb5a4)
 cubierta(1.638,-.094,29.714,23.091,7.603,0xbdaf9c,losa)
 for(const y of [2.242,5.685]){
  c(-1.898,y,11.531,22.421,3.154,.219,0x22363d)
  for(let j=0;j<5;j++){
   const x=-10.866+4.472*j
   d.cristalClaro(x,y,11.697,4.422,3.067,.126,[0x486768,0x587777,0x436466,0x638487,0x405d61][j])
   if(d.detalle)d.perfiles(x,y,11.794,4.46,3.107,.112,5,false,0x8f9c94)
  }
  for(let j=0;j<8;j++)costado(-13.204,y,10.167-j*1.827,1.797,3.089,-1)
  ventana(12.817,y,11.468,5.395,2.634,noche,5)
  c(-1.59,y+1.623,11.706,23.501,.157,.438,aluminio)
 }
 c(1.701,7.651,11.549,30.186,.324,.738,blanco)
 c(-.603,4.297,11.794,26.34,.122,.201,perla)
 for(const x of [-10.146,-6.727,-3.157,.38,3.852,7.393]){
  c(x,4.132,11.865,.088,6.821,.14,0x808a82)
  if(d.detalle)for(const y of [2.761,6.12])c(x-.234,y,11.707,.089,1.933,.27,0x5d6868)
 }
 for(const x of [-13.169,9.204,16.096])c(x,3.864,11.715,.186,7.44,.448,metal)
 c(-6.816,9.167,5.325,11.925,3.112,8.98,0xefe1c5)
 ventana(-6.773,9.127,9.87,11.488,2.826,azul,5)
 c(-6.803,10.788,5.231,12.698,.254,9.939,0xd9c9af)
 for(const s of lado)c(1.459+s*14.291,8.097,.685,.788,.89,19.906,hoja)
 c(1.451,8.068,10.877,28.835,.805,.834,0x607334)
 for(let i=0;i<18;i++)d.esfera(-12.272+i*1.612,8.418,10.89,.956,.369,.48,i%3?musgo:hoja)
 for(const z of [1.224,5.065]){
  arbusto(13.381,7.793,z,2.46)
  c(5.134,8.231,z,3.753,.954,1.847,crema)
  c(5.134,8.774,z,3.904,.21,1.944,marfil)
 }
 d.esfera(9.823,10.231,5.007,1.995,.427,1.953,0xb63b79)
 d.viga(9.824,7.803,5.011,9.824,10.241,5.011,.071,aluminio)
 d.adoquin(-14.62,4.283,3.591,23.436,gris)
 for(const x of [-10.379,1.817,13.651]){
  arbusto(x,.026+.043*x,14.131,5.937,hoja)
  d.arbol(x+.823,15.933,5.111+x*.044,'copa')
 }
 d.orientar()
}

function casaPalmas(d){
 const {c,ventana,costado,cuerpo,cubierta,acceso,arbusto}=taller(d,palmas)
 cuerpo(.033,-1.973,25.451,15.964,6.538,cal)
 cubierta(.033,-1.974,25.639,16.097,6.538,0xd7d3c8,blanco)
 cuerpo(-.012,7.899,9.693,4.047,6.547,blanco)
 cubierta(-.019,7.901,9.722,4.135,6.547,perla,blanco)
 c(-3.186,6.895,-2.466,8.88,.669,5.98,grisMedio)
 if(d.detalle)for(let j=-4;j<=4;j++)c(-3.198+j*.952,7.241,-2.464,.074,.054,5.742,metal)
 c(7.787,6.81,-3.783,5.401,.478,6.921,blanco)
 for(const s of lado){
  const x=s*8.837
  ventana(x,4.517,6.052,5.496,1.743,humo,3)
  costado(s*12.81,4.61,-1.915,3.537,1.48,s)
  c(x,1.48,6.073,5.942,2.739,.105,s<0?metal:crema)
  if(d.detalle)d.perfiles(x,1.46,6.149,5.863,2.66,.09,8,true,s<0?sombra:grisMedio)
  d.adoquin(x,11.581,6.118,10.947,0xcebda4)
  ventana(2.574*s,4.866,9.968,3.765,1.847,vidrio,3)
  arbusto(3.511*s,.194,10.916,2.41)
  for(const i of [0,1])d.arbol(s*(2.718+1.991*i),12.24+i*1.45,6.943+s*.503-i*1.324,'palma')
 }
 acceso(0,9.968,3.1,2.848)
 c(-.012,3.29,9.9,9.876,.245,.72,blanco)
 d.orientar()
}

function patiosAzules(d){
 const {c,cuerpo,cubierta,ventana,acceso,costado}=taller(d,piscina)
 for(const [x,z,w,f,h,t] of [
  [-13.197,-.033,11.221,20.513,6.317,0xcfc9bc],
  [-21.588,7.736,5.77,5.217,6.316,cal],
  [.879,4.646,16.984,11.221,6.304,0xd3cfc4],
  [16.813,3.105,15.141,14.237,6.321,perla]
 ]){
  cuerpo(x,z,w,f,h,t)
  cubierta(x,z,w+.031,f+.032,h,0x98928e,cal)
 }
 // T y marco rectangular en el extremo que aparece junto a la piscina.
 c(17.274,6.673,3.176,10.43,.741,.445,cal)
 c(15.194,6.666,.987,.409,.719,10.137,perla)
 c(21.724,6.651,2.046,.438,.674,10.513,marfil)
 c(18.442,6.713,-2.993,7.128,.756,.597,marfil)
 c(9.441,7.262,5.646,3.944,1.847,3.711,gris)
 c(9.447,8.193,5.643,4.316,.208,3.906,cal)
 c(6.236,6.797,6.447,2.483,.91,3.848,grisMedio)
 for(const y of [2.111,4.97]){
  for(const x of [-16.249,-10.578,-4.127,5.645,11.663,17.344,22.239])
   ventana(x,y,10.328,3.794,1.596,humo,3)
  for(const x of [12.954,19.266])ventana(x,y,-4.064,5.055,1.717,noche,5,-1)
  ventana(1.171,y,-1.018,11.184,1.843,vidrio,5,-1)
  costado(24.435,y,3.316,5.177,2.245,1)
 }
 acceso(.822,10.328,3.823)
 for(const z of [-3.449,-4.327,-5.231,-6.086])
  c(-2.774,3.817+.084*z,z,6.018,.198,.917,z< -5?0x2967a3:0x38639b)
 for(const x of [-5.654,.114])c(x,1.035,-6.343,.087,4.719,.086,marfil)
 c(8.883,-.548,-9.297,27.612,1.069,9.887,0xc8b293)
 d.adoquin(8.883,-9.295,27.612,9.887,0xdecdaf,.031)
 // Solo el tramo celeste y el borde que asoman detrás del volumen.
 for(const [x,z,w,f] of [[7.982,-10.871,19.637,5.943],[2.51,-11.342,7.621,4.32],[13.16,-11.17,7.211,4.488]]){
  d.esfera(x,.022,z,w*.531,.125,f*.533,0xe4ddc5)
  d.esfera(x,.104,z,w*.511,.104,f*.483,0x83c6c4)
 }
 for(const x of [-16.023,-9.865,8.213,15.035]){
  c(x,.165,11.445,5.582,1.227,.826,0xa9a397)
  for(let j=-1;j<=1;j++){
   const u=x+j*1.599
   d.esfera(u,.835,11.44,1.179,.406,.466,j?musgo:hoja)
   if(d.detalle)d.mata(u,.892,11.42,.795,u,0x70844b)
  }
 }
 for(const x of [-2.11,3.74]){
  c(x,2.802,10.874,.313,7.056,1.361,cal)
  c(x,3.044,11.639,.188,6.465,.186,0xa89c87)
 }
 c(.815,6.297,11.046,6.702,.387,1.724,marfil)
 c(.833,3.194,11.244,6.42,.259,1.916,grisMedio)
 for(const [x,z,h] of [[4.25,-5.594,8.62],[19.614,-6.477,5.108],[20.57,-8.867,4.586],[-17.994,15.173,5.983]])
  d.arbol(x,z,h,'palma')
 d.orientar()
}

export function destino(o,id,n,dir,ancho,h,pisosJuego,alto,dibujar,calle,vistas,alcance){
 const [X,Z]=o,[u,v,i,j,elevacion]=calle,[x,z]=punto(o,u,v),[a,b]=punto(o,i,j)
 return {id:'riomar-'+id,n,dir:dir+' · Riomar',
  x,z,a:atan2(a-x,z-b),elevacion,radio:166,ocultar:[[X,Z]],fuente:foto,alcance,
  edificio:{x:X,z:Z,h,ancho,nombre:n,encuadre:.465},
  alturaJuego:h,pisosJuego,alto,dibujar,
  perspectivas:vistas.map(([vista,nombre,u,v,h,i,j,inclinacion,campo])=>{
   const [X1,Z1]=punto(o,u,v),[X2,Z2]=punto(o,i,j)
   return {vista,nombre,origen:[X,Z],ojo:[X1,h,Z1],rumbo:atan2(X2-X1,Z1-Z2),inclinacion,campo}
  })}
}

export const rioDuville84=[
 destino(playa,'playa-blanca','Edificio Playa Blanca','Carrera 59B #84-15',22.74,28.08,9,33,playaBlanca,
  [26.85,14.44,3.334,-.02,-.357],[
   ['ventanas','Nueve filas de ventanas',2.367,-35.211,18.541,.08,-5.919,.096,64],
   ['esquina','Vista de la cuadra',18.62,-49.19,35.95,-3.295,-5.65,.405,57],
   ['entrada','Costado de la 59B',23.202,1.917,2.18,11.107,-1.311,-.133,55]
  ],'Nueve hileras de vanos y cuarto alto en la toma desde Duville. Lado de entrada según la placa. Porche y frente hacia la 84 estimados.'),
 destino(turin,'turin','Edificio Turín','Calle 84 #59-43',15.17,12.48,4,15.39,torreon,
  [-3.85,28.91,-.21,14.451,-.301],[
   ['ladrillo','Salientes de ladrillo',10.432,-38.822,18.408,.014,-13.161,.416,49],
   ['perfil','Balcones laterales',17.291,16.648,8.59,5.175,7.351,.139,55]
  ],'Se ven el fondo escalonado, cuatro filas de huecos estrechos y parte del lateral. Número de puerta según el directorio. Frente estimado.'),
 destino(piedra,'gris-84','Bloque gris junto a Turín','Carrera 59 con calle 84',16.33,12.48,4,13.44,bloqueGris,
  [-.64,19.09,0,5.557,-.295],[
   ['testero','Testero y azotea',-20.243,-13.965,18.232,-5.789,-1.82,.455,55]
  ],'Testero gris y azotea detrás del edificio de ladrillo. Cuatro pisos del mapa. Fachada hacia la 59 y huecos aproximados.'),
 destino(losa39,'cubierta-39','Azotea de la 59B','Carrera 59B cerca del #84-39',20.846,5.98,0,6.99,cubierta39,
  [-.75,28.89,.56,10.846,-.121],[
   ['cubierta','Paños de cubierta',19.462,6.171,23.132,-.321,-.978,.688,56]
  ],'Paños claros y salidas en el techo al pie de Playa Blanca. Altura, pisos, placa y alzado de calle pendientes.'),
 destino(ala61,'ala-61','Casa de la cubierta en T','Carrera 59B cerca del #84-61',35.446,6.24,2,6.58,cubierta61,
  [-.63,29.53,-4.672,3.533,-.102],[
   ['cubierta','Ala clara y cubierta gris',9.559,15.791,26.585,-5.149,-1.618,.784,64]
  ],'Corte de la cubierta en el borde inferior de la foto. Planta y dos niveles del mapa. Frente, patio y extremo del ala larga estimados.'),
 destino(patio,'patio-42','Casa del patio central','Carrera 59 cerca del #84-42',17.5,6.24,2,6.57,patioInterior,
  [-.96,28.1,-.109,11.593,-.09],[
   ['patio','Marco alrededor del patio',-22.626,2.038,18.029,.06,-3.844,.473,49]
  ],'Marco gris y patio en sombra junto a la cancha. Uso, placa y separación con el terreno contiguo sin confirmar.'),
 destino(cristal,'terraza-115','Casa de la terraza ajardinada','Carrera 59 cerca del #84-115',33.63,7.603,0,10.92,casaCristal,
  [.56,24.42,-1.796,11.689,-.215],[
   ['terraza','Terraza y ventanal',-6.003,40.761,23.544,1.584,7.991,.423,49],
   ['jardin','Jardín en altura',11.934,20.328,14.587,6.507,7.362,.345,47]
  ],'Ventanal verde, cubierta ajardinada y pabellón superior. Reparto de perfiles, placa y alturas aproximados.'),
 destino(palmas,'palmas-133','Casa blanca entre palmas','Carrera 59 cerca del #84-133',26.139,6.547,0,7.32,casaPalmas,
  [.51,22.21,.018,9.952,-.176],[
   ['volumen','Frente y remate central',-15.881,36.396,17.592,-.172,7.691,.392,47]
  ],'Laterales blancos, acceso entre palmas y retranqueos de los garajes. La vegetación oculta la puerta. Pisos y numeración sin confirmar.'),
 destino(piscina,'patios-178','Patios y piscina de la 59','Carrera 59 cerca del #84-178',49.11,6.321,0,8.31,patiosAzules,
  [-.36,28.62,.887,10.328,-.125],[
   ['piscina','Jardín posterior',16.173,-18.598,15.967,10.531,-4.067,.613,61],
   ['tejado','Marcos de la azotea',32.265,-22.149,21.463,13.872,.731,.496,54]
  ],'Se ven el extremo oriental de la azotea, una palma, un toldo azul y parte de la piscina. Frente, resto del jardín, pisos y número pendientes.')
]
