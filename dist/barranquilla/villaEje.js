import {cochera47,vistas47} from './villaCochera47.js'
// Villa Santos. Huellas © colaboradores de OpenStreetMap (ODbL).
// Fuentes, placas y márgenes de error en source/barranquilla/norte/villaEje.md.
import {cota} from './terreno.js'
const {cos,sin,atan2,PI}=Math
const blanco=0xf0efea,metal=0xf7f6f2,teja=0xa6452e,gris=0x8e8983,marco=0x3a3937,vidrio=0x53646a
function mundo([x,z,a],u,v){return [x+u*cos(a)+v*sin(a),z-u*sin(a)+v*cos(a)]}
function vista(id,n,dir,fuente,alcance,p,h,ancho,u,v,dx,dz,elevacion,modelo){
 const [x,z]=mundo(p,u,v),[X,Z]=mundo(p,dx,dz)
 return {id:'villa-'+id,n,dir,fuente,alcance,x,z,a:atan2(X-x,z-Z),elevacion,
  radio:114,ocultar:[[p[0],p[1]]],alturaJuego:h,pisosJuego:2,
  edificio:{x:p[0],z:p[1],h,ancho,encuadre:.52,nombre:n},
  dibujar(d){
   const base=cota(p[0],p[1]),suelo=(u,v)=>cota(...mundo(p,u,v))-base
   d.orientar(...p)
   modelo(d,(x,y,z,w,h,f,t)=>d.caja(x,y,z,w,h,f,0,t),suelo)
   d.orientar()
  }}
}

// La fotografía del frente muestra el consultorio blanco adelantado
// respecto al paño gris, con la puerta debajo del voladizo.
function consultorios(d,b,suelo){
 const humo=0x686863,aluminio=0x2b2926,crema=0xe9e6df
 b(1.531,3.213,-.814,9.649,8.02,11.32,blanco)
 b(-4.849,2.681,-.819,3.119,6.556,11.311,humo)
 b(-4.801,2.684,4.994,3.046,6.552,1.629,humo)
 b(1.531,5.251,5.553,9.651,3.943,1.923,blanco)
 b(2.646,1.251,5.212,7.224,4.116,1.974,crema)
 b(-2.243,1.684,5.026,2.675,3.394,.582,0x7a7670)
 b(-2.251,1.737,5.36,1.703,2.616,.144,aluminio)
 b(-2.231,1.736,5.443,1.535,2.334,.049,0x273339)
 b(-2.238,.318,5.852,2.577,.362,1.237,0x833f2e)
 b(-2.296,.293,6.47,2.641,.241,.346,gris)
 b(1.542,3.745,6.518,9.68,.094,.065,0xd6d2ce)
 b(2.384,3.141,6.311,4.753,.41,.414,blanco)
 // Cajas rehundidas con vierteaguas, dinteles y vidrios en dos hojas.
 function ventana(x,y,z,w,h,v,c,fondo){
  b(x,y,z,w,h,.047,aluminio)
  for(const s of [-1,1]){
   b(x+s*(w-.071)/4,y,z+.025,(w-.202)/2,h-.133,.031,fondo)
   if(v){
    b(x+s*(w+v)*.5,y,z+.135,v,h,.36,c)
    b(x,y+s*(h+v)*.5,z+.135,w+2*v,v,.36,c)
   }
  }
 }
 ventana(-4.679,4.597,5.822,1.888,1.205,.443,humo,0x343c3b)
 ventana(-4.65,1.931,5.836,2.159,1.669,0,humo,0x303d3d)
 ventana(-.198,5.217,6.538,1.973,1.304,.67,gris,0xa2a09a)
 ventana(4.629,5.393,6.545,1.51,1.249,.149,crema,0x8a8d89)
 ventana(2.415,1.931,6.234,4.456,1.841,0,crema,0xb6b9ab)
 b(-4.846,1.026,6.067,2.795,.118,.636,marco)
 b(-4.846,.303,6.019,2.771,1.366,.428,humo)
 // Pavimento a la cota real del andén. El borde izquierdo lleva seto.
 d.adoquin(2.731,11.292,7.395,10.115,0xa36247)
 d.adoquin(-2.296,11.317,2.542,10.103,0xb9b7ac)
 d.adoquin(-4.852,10.528,2.495,8.28,0x9b8d7c)
 for(let i=0;i<9;i++){
  const x=-6.115,z=7.3+i*.744,y=suelo(x,z)
  d.esfera(x,y+.572,z,.459,.603,.582,i%2?0x3d562a:0x4e642e)
 }
 if(!d.detalle)return
 for(const x of [-.953,1.736,4.561,6.167]){
  const a=suelo(x,7.18)+.067,h=suelo(x,15.65)+.067
  d.viga(x,a,7.18,x,h,15.65,.031,0xd7ac2d)
 }
 for(const [x,y,z,w,h,n]of [[-.194,5.217,6.605,1.901,1.227,14],[-4.673,4.599,5.896,1.782,1.146,11]]){
  for(let j=1;j<n;j++)b(x+(j/n-.5)*w,y,z,.017,h,.02,0x4a4744)
  b(x,y+h*.277,z+.011,w,.022,.023,0x4a4744)
 }
 b(-2.253,1.718,5.489,.045,2.314,.037,aluminio)
 b(-2.363,1.618,5.539,.053,.569,.097,0xa4a79f)
 b(5.972,2.598,6.302,.367,.528,.195,0x6e6c63)
 for(const u of [5.869,6.061]){
  d.viga(u,2.704,6.361,u,3.262,6.381,.022,0x494840)
  d.viga(u,2.481,6.367,u-.071,1.874,6.394,.019,0x494840)
 }
 b(2.349,6.347,6.618,.116,.152,.191,0x66665d)
 b(2.35,6.295,6.714,.11,.062,.059,0xfff1cc)
 d.panel(1.511,6.927,6.569,0,8.735,.572,'clinialergias-pasteur',g=>{
  g.textAlign='center';g.font='900 86px Arial';g.fillStyle='#083a33'
  g.fillText('CLINIALERGIAS',242,89,466)
  g.fillStyle='#0f594a';g.fillText('CLINIALERGIAS',239,84,466)
  g.fillStyle='#213c6d';g.fillText('PASTEUR',825,81,367)
  g.font='bold 25px Arial';g.fillStyle='#464d4a'
  g.fillText('ALERGIAS · ASMA · INMUNOLOGÍA',245,119,416)
  g.fillText('Laboratorios Clínicos de Colombia',816,113,376)
  g.fillStyle='#97a3a1';g.fillRect(481,45,77,24);g.fillRect(508,17,23,77)
  for(let j=0;j<20;j++){
   const a=j*PI/10
   g.fillStyle=j%2?'#744153':'#4f596c'
   g.beginPath();g.arc(604+33*cos(a),57+40*sin(a),4,0,2*PI);g.fill()
  }
 })
 // Vinilo del escaparate. Letras y formas simples sin cargar fotos.
 d.panel(2.422,1.93,6.292,0,4.207,1.663,'vinilo-consultorio',g=>{
  g.fillStyle='#6b8041';g.font='bold 67px Arial';g.fillText('ALLERGY',52,103,389)
  for(let j=0;j<4;j++){
   g.fillStyle=j%2?'#508b93':'#7c934b'
   g.beginPath();g.ellipse(244+45*cos(j*PI/2),37+13*sin(j*PI/2),42,12,j*PI/8,0,2*PI);g.fill()
  }
  g.fillStyle='#477286';g.font='bold 17px Arial';g.fillText('MEDIDA DE CALIDAD DE VIDA',61,121,379)
  for(let j=0;j<3;j++)g.fillRect(545,8+j*6,378-35*j,2)
  g.fillStyle='#725537';g.fillRect(757,56,12,42)
  g.fillStyle='#48673c';g.beginPath();g.ellipse(763,56,92,22,0,0,2*PI);g.fill()
 })
}

// Carrera 47. El eje X local sale del pasaje de garajes hacia la calle.
// El frente fotografiado en detalle corresponde a la unidad intermedia.
function pasaje(d,b,suelo){
 const blancoCal=0xf5f3ee,piedra=0xb1aaa3,barro=0xaf5136,arena=0xc89862
 // El antiguo macizo se corta detrás de los dos portones.
 b(0,4.574,-.684,21.21,3.16,6.632,blanco)
 b(0,1.008,-2.868,21.21,4.041,2.264,blanco)
 for(const [a,c] of [[-10.605,-6.106],[-3.61,.962],[3.463,10.605]])
  b((a+c)/2,1.015,.465,c-a,4.013,4.353,blanco)
 b(0,4.624,3.281,21.216,3.052,1.343,blanco)
 b(0,6.13,.044,21.578,.157,8.319,blancoCal)
 d.tejado(0,6.197,.047,21.733,1.02,8.387,teja)
 const rejas=(x,y,z,w,h)=>{
  b(x,y,z,w,h,.124,vidrio)
  for(const s of [-1,1]){
   b(x+s*w/2,y,z+.075,.059,h+.086,.076,metal)
   b(x,y+s*h/2,z+.076,w,.073,.08,metal)
  }
  b(x,y,z+.082,.04,h,.084,metal)
  if(!d.detalle)return
  const n=12,f=w/n,l=h/3
  for(let i=1;i<n;i++){
   const u=x-w*.5+i*f
   b(u,y,z+.112,.013,h,.024,metal)
   for(let j=0;j<3;j++){
    const a=y+(j-1)*l
    for(const s of [-1,1])d.viga(u,a,z+.123,u+s*f*.5,a+.095,z+.123,.009,metal)
   }
  }
  for(const s of [-1,1])b(x,y+s*l*.5,z+.124,w,.015,.027,metal)
 }
 const antepecho=(x,y,z,w,v)=>{
  for(const s of [-1,1]){
   b(x+s*w/2,y+.498,z,.049,1.011,.044,metal)
   for(const j of [0,1])b(x+s*(w/2-j*.082),y-.265,z-.095-j*.084,.126,.675,.161,blancoCal)
  }
  b(x,y+.501,z,.048,.997,.044,metal)
  for(let j=0;j<6;j++){
   const h=y+.122+j*.171
   b(x,h,z,w,.031,.044,metal)
   for(const s of [-1,1])b(x+s*w/2,h,z-v/2,.032,.032,v,metal)
  }
 }
 const ancho=7.068
 for(let i=-1;i<=1;i++){
  const x=i*ancho,frente=x-1.306,garaje=x+2.211,y=.186+i*.119
  // Pequeño hastial en el eje de la habitación principal.
  const t=i===0?-1.221:frente-.257,alto=i===0?7.24:6.921,fondo=i===0?4.412:4.171
  for(let j=0;j<14;j++)b(t,6.218+j*(alto-6.218)/14,fondo-.161,3.812*(1-j/14),.081,.361,blancoCal)
  for(const s of [-1,1])d.viga(t,alto,fondo,t+s*1.963,6.224,fondo,.076,teja)
  d.viga(t,alto-.034,fondo-.143,t,7.051,1.087,.082,teja)
  // Caja del primer piso más recogida que la del balcón.
  if(i===0){
   // Dejamos abierto el hueco entre el machón y la ventana central.
   b(-.605,1.247,3.125,3.149,3.718,1.117,blancoCal)
   b(-3.365,1.246,3.125,.313,3.718,1.117,blancoCal)
   b(-2.706,2.713,3.125,1.031,.764,1.117,blancoCal)
   b(-2.706,1.211,2.659,1.064,2.291,.061,0x211e1c)
   for(let j=0;j<4;j++){
    b(-2.991+.217*j,.289+j*.151,2.942,.214,.183+j*.297,.481,0x665a52)
    b(-2.991+.217*j,.391+j*.299,2.989,.229,.032,.479,0x332c26)
   }
   d.viga(-3.153,.831,3.224,-2.219,2.094,3.224,.021,0x645449)
   for(const a of [-3.176,-2.239])b(a,1.25,3.693,.054,2.204,.148,0x4d3528)
   b(-2.707,2.339,3.691,.995,.069,.154,0x503731)
   b(-2.707,.118,3.153,1.011,.138,1.219,0x8d8070)
   for(let j=0;j<13;j++)b(-3.32+j*.338,.243,4.188,.334,.023,1.138,j%3?0xa09c93:0x98948c)
  }else b(x-1.267,1.246,3.125,4.509,3.718,1.117,blancoCal)
  if(i===1)b(x+2.232,1.257,3.338,2.596,3.736,1.383,blanco)
  b(x-3.437,1.439,3.904,.202,3.346,.612,blanco)
  b(x+.939,1.462,3.926,.211,3.403,.681,blancoCal)
  b(x-1.208,y-.075,4.187,4.413,.261,1.146,piedra)
  const puerta=i===0?-2.707:i===1?x+.314:x-2.629,ventana=i===0?-.978:i===1?x-1.598:x-.664
  if(i)b(puerta,y+1.086,3.71,1.098,2.187,.14,0x503731)
  if(i)b(puerta,y+1.054,3.794,.975,2.086,.053,0x6b4435)
  b(puerta,y-.127,4.815,1.365,.176,.357,piedra)
  rejas(ventana,y+(i?1.263:1.282),3.768,1.936,1.45)
  rejas(frente-.247,i?4.328:4.234,4.012,1.981,i?2.032:1.84)
  b(x+(i?.74:1.248),i?4.895:4.762,3.992,.237,.586,.089,0x536367)
  b(frente,i?3.123:3.153,i?4.436:4.374,4.519,i?.567:.614,i?1.223:1.099,blancoCal)
  antepecho(frente,i?3.431:3.459,i?5.013:4.896,4.275,i?1.086:.962)
  // Cuatro hileras de paneles cuadrados por portón.
  if(i===1){
   b(garaje,y+.932,4.044,2.249,2.31,.076,0x9e9b95)
  b(garaje,y+.935,4.085,2.162,2.244,.053,blanco)
  if(d.detalle)for(let fila=0;fila<4;fila++)for(let panel=0;panel<3;panel++){
    const u=garaje+(panel-1)*.694,h=y+.119+fila*.543
    b(u,h,4.124,.596,.343,.031,0xd8d8d5)
    b(u,h,4.146,.521,.276,.026,0xf6f5f1)
   }
  }else cochera47(d,garaje,.119*i,i===-1)
  if(d.detalle){
   d.tronco(frente,2.798,4.377,.068,.068,.098,0xffefcd)
   d.tronco(frente,5.685,4.048,.074,.074,.126,0xe5ddce)
   if(i)b(puerta+.33,y+1.074,3.85,.039,.265,.069,0xb2975f)
   for(let j=0;j<28;j++){
    const u=x-3.412+j*.253
    if(Math.abs(u-t)>1.925)d.viga(u,6.209,4.205,u,6.563,2.634,.059,j%2?teja:0xb45636)
   }
  }
 }
 // Los tres zaguanes comparten loseta rojiza. La maceta y el sillón
 // gris distinguen la vivienda central. En la esquina cuelga una toalla.
 d.adoquin(1.581,6.328,24.761,4.376,barro)
 d.adoquin(16.851,6.617,6.742,4.188,0xbbbab1)
 d.tronco(-3.456,.318,4.551,.142,.142,.342,0xa3462a)
 d.viga(-3.456,.477,4.55,-3.457,1.346,4.549,.026,0x675031)
 for(let j=0;j<8;j++)d.esfera(-3.456+.12*cos(j*2.41),.68+j*.111,4.557+.13*sin(j*2.41),.14,.162,.131,j%2?0x497238:0x617c43)
 if(d.detalle){
  for(let j=0;j<5;j++){
   const z=4.055+.082*j
   for(const s of [-1,1])b(-.069+s*.238,.821-j*.026,z,.069,.312-j*.049,.097,0x797675)
  }
  for(let j=0;j<17;j++){
   const a=2.397*j,r=.218+(j%5)*.019,h=.7+j*.056
   d.viga(-3.456,h-.161,4.552,-3.456+r*cos(a),h,4.552+r*sin(a),.012,0x534e27)
   d.esfera(-3.456+r*cos(a),h,4.552+r*sin(a),.071,.09,.058,j%2?0x487326:0x356130)
  }
 }
 b(-.062,.644,4.247,.513,.104,.509,0x6f6a67)
 b(-.069,.897,4.055,.495,.498,.11,0x797675)
 for(const u of [-.25,.126])for(const v of [4.124,4.441])d.viga(u,.647,v,u+(u+.06)*.255,.246,v+.29*(v-4.25),.016,marco)
 b(4.459,3.882,5.038,.669,.872,.072,0xbc3959)
 // Balcón de esquina y toldos de lona ocre orientados hacia la carrera 47.
 b(10.656,3.201,1.181,1.287,.353,4.893,blancoCal)
 b(10.639,4.398,1.114,.114,1.992,2.807,vidrio)
 b(10.643,1.752,-2.599,.119,1.474,1.802,vidrio)
 for(let j=0;j<6;j++)b(11.267,3.512+j*.166,1.222,.047,.032,4.826,metal)
 for(const v of [-1.125,1.301,3.606])b(11.276,3.912,v,.053,1.132,.051,metal)
 for(let j=0;j<11;j++){
  b(10.661+j*.135,5.661-j*.048,1.127,.152,.068,4.036,j%3?0xd99847:0xd29a53)
  b(8.844,5.789-j*.043,3.988+j*.11,3.119,.063,.117,0xd9ad73)
 }
 for(const v of [-.853,3.094])d.viga(10.609,4.801,v,12.058,5.149,v,.023,metal)
 for(let j=0;j<12;j++)b(10.718,1.749,-3.421+j*.149,.039,1.471,.018,metal)
 // Portón blanco de lamas. El paso central muestra las fachadas
 // interiores y la puerta peatonal se abre al costado de la jardinera.
 const g=14.47
 for(const v of [2.992,4.314,8.382]){
  b(g,1.442,v,.167,2.953,.163,metal)
  b(g,2.965,v,.234,.12,.237,blanco)
 }
 b(g,2.739,5.667,.124,.141,5.515,metal)
 b(g,1.551,3.623,.081,2.149,1.312,blanco)
 b(12.663,1.399,4.27,3.557,.085,.102,metal)
 for(const y of [.501,2.653])b(12.663,y,4.281,3.516,.113,.107,metal)
 for(let j=0;j<23;j++)b(10.936+j*.151,1.573,4.278,.053,2.172,.046,metal)
 for(let j=0;j<5;j++)b(g+.129+j*.309,.502-j*.084,3.585,.352,.189,1.513,arena)
 b(14.031,.592,.342,1.138,1.239,5.067,blancoCal)
 b(14.016,1.203,.341,1.337,.117,5.217,piedra)
 b(13.423,.629,-3.127,1.262,1.044,1.901,blanco)
 b(14.638,.312,-2.221,1.167,.531,2.479,blancoCal)
 for(let j=0;j<21;j++)b(13.768,1.999,-3.976+j*.333,.042,1.77,.044,metal)
 for(let j=0;j<9;j++){
  const z=2.525-j*.735
  d.esfera(13.853,1.438,z,.419,.461,.487,0x4f6e35)
  d.esfera(13.898,1.744,z,.227,.25,.193,j%2?0xc24737:0xab4a27)
 }
 for(let i=0;i<3;i++){
  const z=-3.857+i*.835
  d.viga(12.962,.455,z,13.402,3.621,z+.224,.079,0x68422a)
  for(let j=0;j<(d.detalle?35:7);j++){
   const a=2.398*j+i,h=1.67+2.414*(j%7)/7
   d.esfera(13.197+.499*sin(a),h,z+.493*cos(a),.229,.256,.27,j%3?0x55752d:0xc8494a)
  }
 }
 if(!d.detalle)return
 // Juntas diagonales del patio. Se cortan en los bordes del pasaje y
 // siguen la inclinación de la capa de adoquines en vez de flotar sobre ella.
 const nivel=(x,z)=>suelo(1.581,6.328)+.056+
  (suelo(12.97,6.328)-suelo(-9.81,6.328))*(x-1.581)/22.78+
  (suelo(1.581,8.341)-suelo(1.581,4.315))*(z-6.328)/4.026
 for(const s of [-1,1])for(let j=-29;j<35;j++){
  const t=j*.465,z=6.328-s*2.183,u=Math.max(t,-10.791),v=Math.min(t+4.366,13.954)
  if(v-u<.04)continue
  const a=z+s*(u-t),h=z+s*(v-t)
  d.viga(u,nivel(u,a),a,v,nivel(v,h),h,.014,0x947764)
 }
 for(let j=0;j<29;j++)b(g+.049,.563+j*.071,3.626,.042,.034,1.119,0xd6d9d4)
 b(g+.138,1.673,2.904,.227,.25,.196,blanco)
 for(let j=0;j<34;j++){
  const z=-3.911+j*.198
  d.viga(13.757,2.84,z,13.763,3.041,z+.099,.01,gris)
  d.viga(13.763,3.041,z+.099,13.757,2.84,z+.198,.01,gris)
 }
}

export const villaEje=[
 vista('clinialergias','Clinialergias y Pasteur','Carrera 51B #96A-113',
  'https://cl.theinformationspot.com/c/barranquilla/centro-m%C3%A9dico/clinialergias',
  'Dos locales en un frente · fondo y alturas estimados',
  [-3131.2,-1190.7,2.667],7.223,12.78,-1.145,23.54,.392,6.472,-.094,consultorios),
 {...vista('pasaje-47','Casas de la carrera 47','Carrera 47 #98-94',
  'https://en.hotelesbarranquilla.co/hermosa-casa-en-barranquilla-3-habitaciones-qm2',
  'Acceso, fachada central y garaje · planta probable y posición del garaje estimada',
  [-3464.9,-825.4,-2.023796],6.154,21.21,24.733,9.745,9.301,3.196,-.117,pasaje),perspectivas:vistas47}
]
