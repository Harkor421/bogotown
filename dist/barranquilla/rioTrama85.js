// Calle 85 y carrera 58, Riomar. Plantas © colaboradores de OpenStreetMap, ODbL.
// Posiciones y referencia visual en source/barranquilla/norte/rioTrama85.md.
const {sin,cos,atan2}=Math
const amarillo=[-1632.6,-1188,.833],grafito=[-1544.1,-1213,-.463]
const foto='https://ddes.co/fotos/dron-casagrande-video.jpg'
const avena=0xe0c38d,limon=0xe3cc9a,marfil=0xe4d8c0,blanco=0xe8e6e0,arcilla=0x975449,
 piedra=0x959084,basalto=0x535a60,plomo=0x707980,claro=0xa9b2b4,marco=0x3f4449,
 plomoAzul=0x526476,cristal=0x405360,noche=0x26313c,madera=0x805239
const punto=([x,z,a],i,j)=>[x+i*cos(a)+j*sin(a),z-i*sin(a)+j*cos(a)]

function taller(d,ancla){
 d.orientar(...ancla)
 const c=(x,y,z,w,h,f,t,a=0)=>d.caja(x,y,z,w,h,f,a,t)
 function luz(x,y,z,w,h,t,s=1,n=3){
  c(x,y,z,w,h,.088,marco)
  c(x,y,z+s*.056,w-.115,h-.13,.051,t)
  if(!d.detalle)return
  const sombra=sin(x*1.83+y*4.2+z)
  if(sombra>.203)c(x-w*.203,y+.164*h,z+s*.091,.504*w,.532*h,.021,sombra>.6?0x9f9889:0x819199)
  d.cristalClaro(x,y,z+s*.123,w-.119,h-.128,.049,t)
  d.perfiles(x,y,z+s*.158,w-.12,h-.13,.054,n,false,claro)
  c(x,y-h*.5,z+s*.065,w+.061,.078,.246,claro)
 }
 function costado(x,y,z,w,h,t,s=-1,n=1){
  c(x,y,z,.124,h,w,marco)
  c(x+s*.068,y,z,.045,h-.108,w-.11,t)
  if(!d.detalle)return
  d.cristalClaro(x+s*.104,y,z,.054,h-.132,w-.137,t)
  for(let i=1;i<n;i++)
   c(x+s*.138,y,z+w*(i/n-.5),.048,h-.096,.048,claro)
  c(x+s*.068,y-h*.5,z,.251,.074,w+.087,claro)
 }
 function arbol(x,z,h,palma=false){
  d.orientar()
  d.arbol(...punto(ancla,x,z),h,palma?'palma':'copa')
  d.orientar(...ancla)
 }
 function seto(x,z,l,h,ejeX=false){
  const n=Math.ceil(l/1.235)
  c(x,(h-1.371)*.5,z,ejeX?l:1.114,h+1.371,ejeX?1.114:l,0xa39987)
  c(x,h+.045,z,ejeX?l+.081:1.179,.124,ejeX?1.179:l+.081,marfil)
  for(let i=0;i<n;i++){
   const u=l*((i+.5)/n-.5),a=x+(ejeX?u:0),b=z+(ejeX?0:u)
   d.esfera(a,h+.348+.068*sin(i*3.1),b,ejeX?.909:.673,.554,ejeX?.673:.909,i%3?0x4e7639:0x658445)
   if(d.detalle)d.mata(a+(ejeX?0:-.326),h+.385,b+(ejeX?.326:0),.845+.17*sin(i*4.141),i+x,0x758f4e)
  }
 }
 function acceso(x,y,z,w,l,t){
  luz(x,y+1.335,z,w,2.691,noche)
  c(x,y+2.85,z+.71,w+.987,.26,1.852,t)
  d.cieloRaso(x,y+2.701,z+.787,w+.856,.054,1.643,blanco)
  d.adoquin(x,z+l*.5,w+1.177,l,0xc0b29e)
  if(!d.detalle)return
  for(let i=0;i<3;i++)c(x,y-.115-i*.127,z+.382+i*.307,w+.447,.227,.354,marfil)
  for(const s of [-1,1]){
   c(x+s*.164,y+1.202,z+.236,.065,1.171,.059,claro)
   c(x+s*(w+.469)*.5,y+1.247,z+.094,.367,3.345,.626,t)
  }
 }
 return {c,luz,costado,arbol,seto,acceso}
}

function dosAguas(d){
 const {c,luz,costado,seto,arbol,acceso}=taller(d,amarillo)
 // El hastial visible hacia la carrera 57 tiene vanos de varias proporciones.
 c(.032,5.6275,.016,19.28,13.365,10.236,limon)
 c(.087,5.768,4.941,19.117,13.113,.469,avena)
 d.tejado(.028,12.291,.016,19.474,1.982,10.385,limon,true)
 for(const s of [-1,1]){
  const x=.028+s*9.788
  for(const j of [-1,1]){
   d.viga(x,12.239,5.379*j,x,14.373,.016,.139,blanco)
   if(d.detalle)d.viga(x+s*.038,12.038,5.292*j,x+s*.038,14.126,.016,.064,marfil)
  }
  c(.028,12.266,5.29*s,19.903,.253,.29,blanco)
  c(.037,12.119,5.32*s,19.917,.071,.267,piedra)
  if(d.detalle)for(let i=0;i<22;i++){
   const a=-9.477+i*.91
   d.viga(a,12.372,5.183*s,a,14.353,.016,.038,i%5?marfil:piedra)
  }
 }
 d.viga(-9.953,14.328,.016,10.013,14.328,.016,.147,blanco)
 // Balcón corto, retranqueo y paño más claro en el frente estrecho.
 c(-9.688,6.077,-3.668,.226,12.439,2.724,marfil)
 c(-9.788,6.15,.94,.333,12.256,.191,limon)
 costado(-9.721,10.817,-2.365,1.064,1.078,noche)
 costado(-9.727,10.925,-1.106,.901,.678,plomoAzul)
 costado(-9.724,10.991,.241,.974,.553,noche)
 costado(-9.72,9.716,-2.362,.944,.417,cristal)
 costado(-9.723,7.813,-1.141,.965,1.138,cristal)
 costado(-9.719,4.51,-2.384,.945,.886,cristal)
 for(const i of [1,2]){
  const y=3.048*i+.242
  costado(-9.833,y+1.362,-3.652,1.966,1.882,plomoAzul,-1,3)
  c(-9.99,y+2.424,-3.711,.642,.154,2.401,blanco)
  c(-9.953,y+.213,-3.664,.492,.316,2.289,marfil)
 }
 c(-9.739,4.78,3.791,.243,9.177,2.032,0xd1b783)
 c(-10.039,9.141,3.912,.734,.338,2.407,arcilla)
 c(-9.972,8.848,3.911,.541,.251,2.254,madera)
 // La 85 queda a la derecha del hastial. Se estima la composición bajo la cubierta.
 for(let i=0;i<4;i++){
  const y=.226+3.017*i
  for(const x of [-6.533,-2.261,2.078,6.414])
   luz(x,y+1.453,-5.11,2.511,1.446,i%2?cristal:plomoAzul,-1)
  for(const z of [-3.316,.006,3.28])
   costado(9.713,y+1.476,z,2.304,1.419,i%2?plomoAzul:cristal,1,3)
  if(!i)continue
  for(const x of [-6.311,-1.637,3.462,7.277]){
   luz(x,y+1.529,5.189,x>0?2.364:3.165,1.694,i===2?plomoAzul:cristal)
   c(x,y+2.506,5.386,x>0?2.71:3.496,.151,.586,marfil)
  }
  c(.077,y-.083,5.215,19.208,.18,.296,marfil)
 }
 acceso(-1.662,.163,5.207,2.384,7.794,marfil)
 luz(-6.47,1.657,5.204,4.66,2.53,cristal,1,5)
 luz(5.035,1.63,5.203,6.502,2.398,noche,1,5)
 d.viga(9.467,.017,5.485,9.467,12.195,5.485,.081,marfil)
 seto(4.461,10.714,9.074,.533,true)
 seto(-6.884,11.954,4.521,.809,true)
 arbol(8.168,7.496,5.41)
 arbol(-7.859,8.654,5.135)
 d.orientar()
}

function celosia(d){
 const {c,luz,costado,seto,arbol,acceso}=taller(d,grafito)
 // La cara larga mira a la calle 85. La pérgola se abre en diagonal hacia la esquina.
 c(.649,6.553,-.64,22.984,14.936,34.528,basalto)
 for(let i=0;i<4;i++){
  const y=.247+3.624*i
  c(.048,y+3.387,-.054,25.82,.382,37.921,plomo)
  c(-11.377,y+3.184,-.145,2.613,.051,37.613,claro)
  for(let j=0;j<6;j++){
   const z=-14.255+5.67*j
   costado(-10.841,y+1.743,z,5.134,2.711,i%2?cristal:noche,-1,4)
   costado(12.165,y+1.762,z,4.814,2.197,i%2?plomoAzul:cristal,1,3)
   if(i){
    c(-12.423,y+.384,z,.207,.748,5.591,i===3?plomo:basalto)
    if(d.detalle){
     d.cristalClaro(-12.412,y+.956,z,.066,.543,5.543,cristal)
     c(-12.417,y+1.25,z,.119,.076,5.624,claro)
    }
   }
  }
  for(const x of [-7.67,-2.483,2.594,7.766])
   luz(x,y+1.705,-17.916,4.714,2.439,i===3?noche:plomoAzul,-1,5)
  for(const x of [-8.074,-3.365,1.378,6.112,10.286]){
   if(x>1&&i<3||!i&&x<0)continue
   luz(x,y+1.737,16.648,x>8?3.341:4.357,2.77,i===3?noche:cristal,1,5)
  }
 }
 for(const z of [-17.039,-11.358,-5.684,-.015,5.646,11.34,17.047])
  c(-11.081,6.892,z,.503,15.372,.445,plomo)
 // Volumen claro de dos pisos embebido en un marco grafito.
 c(6.087,7.676,17.527,11.732,7.418,1.952,0xd1d3cf)
 for(const x of [.867,4.053,7.239,10.425])c(x,7.425,18.577,.522,6.987,.292,blanco)
 for(const y of [5.574,9.206]){
  for(let i=0;i<3;i++)luz(2.46+i*3.186,y,18.526,2.633,2.417,i===1?cristal:claro,1,3)
  c(6.037,y-1.213,18.608,10.882,.249,.461,blanco)
 }
 c(6.744,10.987,18.299,13.169,.629,2.245,basalto)
 c(6.755,3.924,18.292,13.15,.553,2.258,basalto)
 c(12.174,7.484,18.379,.619,7.185,1.948,basalto)
 // Cada franja corta la silueta en V, con dos planos de perfiles.
 for(let j=0;j<7;j++){
  const x=-11.976+j*1.912,u=-10.111+j*1.661
  d.viga(u+2.623,3.278,19.139,x,14.806,19.284,.146,j%2?plomo:claro)
  d.viga(u-2.123,3.278,19.398,x+2.291,14.806,19.528,.149,claro)
  if(d.detalle)d.viga(x+2.214,3.309,19.333,x+1.472,14.688,19.383,.069,basalto)
 }
 c(-5.036,3.162,19.114,15.081,.249,1.17,plomo)
 d.cieloRaso(-5.027,3.019,19.079,14.896,.042,1.039,blanco)
 for(const x of [-12.164,-8.507,-1.166,2.116])
  c(x,1.097,19.25,.288,4.013,.414,basalto)
 for(let j=0;j<3;j++)
  d.viga(-12.457,1.962,15.87-j*1.396,-12.57,14.581,18.712-j*2.362,.155,claro)
 // Cubierta delgada y equipo retirado de la cornisa.
 c(-.055,14.748,1.061,26.257,.326,36.706,basalto)
 c(-3.049,14.911,14.367,20.37,.196,10.255,plomo)
 // El fondo de la foto de L’Unique muestra una franja verde en L,
 // un paño oscuro hacia la calle 85 y un techo que cambia de tono.
 c(-.362,15.354,7.283,10.736,.857,13.286,blanco)
 c(-.408,15.876,7.246,11.291,.208,13.687,marfil)
 for(let j=0;j<7;j++){
  const t=j/6
  const tonos=[0xd4d2c7,0xd7d1c0,0xd6caae,0xd8c5ab,0xd7bc99,0xccab89,0xc7a17d]
  c(-.408,16.011,7.252+(t-.5)*11.643,11.295,.083,1.948,tonos[j])
 }
 c(-5.777,15.393,4.532,.154,.763,6.934,0x414541)
 c(-5.792,15.471,12.238,.164,.469,2.279,0x45433e)
 for(const z of [1.201,2.82,4.437,6.054,7.673])
  c(-5.885,15.394,z,.089,.764,.065,plomo)
 c(-6.527,15.041,7.754,1.271,.227,15.491,0x697242)
 c(.228,15.034,14.708,12.318,.211,1.512,0x656c43)
 for(const [x,z,w,f] of [[-7.252,7.718,.139,15.857],[-.431,15.582,13.632,.14]])
  c(x,15.047,z,w,.271,f,claro)
 if(d.detalle){
  for(let j=0;j<31;j++){
   d.esfera(-6.55,15.192,.346+j*.478,.513,.234,.379,j%4?0x747d42:0x8a8d4f)
   if(j<23)d.esfera(-5.821+j*.532,15.185,14.731,.367,.228,.503,j%3?0x808645:0x606a38)
  }
  for(let j=0;j<6;j++)c(-.446,16.067,2.406+j*1.939,11.168,.021,.036,0x968874)
 }
 // Se aprecia un segundo cajón claro detrás del cuerpo superior.
 c(3.361,15.297,-3.068,3.851,.627,3.788,claro)
 c(3.361,15.665,-3.068,3.928,.121,3.884,blanco)
 for(const x of [-12.887,12.73])c(x,14.979,.321,.148,.207,36.953,claro)
 acceso(-4.643,.401,16.656,4.513,12.689,plomo)
 luz(-9.389,1.829,16.681,3.967,2.763,cristal,1,5)
 luz(6.534,1.881,16.681,9.243,2.817,cristal,1,5)
 for(const z of [-14.439,-7.621,.675,8.407,15.414])
  arbol(-18.603,z,6.88+1.38*sin(z))
 arbol(9.281,24.645,7.499)
 arbol(-15.637,23.941,6.861)
 seto(-20.327,2.845,40.454,.849)
 seto(-14.587,25.911,10.279,1.076,true)
 seto(6.983,26.19,10.746,1.041,true)
 d.orientar()
}

function visita(o,id,n,dir,ancho,h,alto,dibujar,calle,tomas,alcance){
 const [X,Z]=o,[u,v,i,j,elevacion]=calle,[x,z]=punto(o,u,v),[a,b]=punto(o,i,j)
 return {id:'riomar-'+id,n,dir:dir+' · Riomar',
  x,z,a:atan2(a-x,z-b),elevacion,radio:184,ocultar:[[X,Z]],fuente:foto,alcance,
  edificio:{x:X,z:Z,h,ancho,nombre:n,encuadre:.47},
  alturaJuego:h,pisosJuego:4,alto,dibujar,
  perspectivas:tomas.map(([vista,nombre,u,v,h,i,j,inclinacion,campo])=>{
   const [X1,Z1]=punto(o,u,v),[X2,Z2]=punto(o,i,j)
   return {vista,nombre,origen:[X,Z],ojo:[X1,h,Z1],rumbo:atan2(X2-X1,Z1-Z2),inclinacion,campo}
  })}
}

export const rioTrama85=[
 visita(amarillo,'hastial-85','Edificio del hastial amarillo','Calle 85 con carrera 58',19.55,12.31,14.518,dosAguas,
  [-3.761,17.31,-1.439,5.176,-.351],[
   ['hastial','Costado sobre la casa del chaflán',-36.213,6.419,19.434,-9.742,.008,.334,49],
   ['aguas','Cubierta a dos aguas',-18.615,23.734,19.521,.277,.112,.328,53],
   ['ochava','Desde el cruce',22.542,14.216,5.307,2.321,3.703,-.045,51]
  ],'El dron muestra el hastial y aberturas pequeñas de varias formas. Se estiman la cara a la calle, el acceso y los cuatro niveles.'),
 visita(grafito,'trama-58','Edificio de la celosía diagonal','Carrera 58 cerca del 84-214',26.16,14.021,16.147,celosia,
  [-14.162,36.218,-3.089,19.052,-.296],[
   ['cruces','Celosía hacia la carrera 58',-13.822,37.884,11.756,-5.682,19.252,.146,49],
   ['galerias','Costado de la calle 85',-39.35,11.136,15.677,-11.732,2.348,.238,62],
   ['esquina','Las dos caras desde el cruce',-34.657,44.674,22.576,-2.251,8.861,.289,56],
   ['remate','Cubierta detrás de la celosía',-37.148,12.211,38.176,-.949,6.111,.561,41]
  ],'Se distinguen la celosía, el paño blanco saliente y un remate con borde verde. Altura, accesos y uso de la azotea aproximados. Identidad pendiente.')
]
