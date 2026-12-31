// Casa de la carrera 49E con calle 109. Foto y contraste en villaEsquina109.md.
// Planta 707107787 de © colaboradores de OpenStreetMap.
const C=[-4207.4,-1443.7],A=-.43
const {sin,cos,atan2,PI}=Math
const cal=0xf5f5f4,nieve=0xfefefc,perla=0xe3e4e3,aluminio=0xbac3c6,
 granito=0x99958f,oscuro=0x39424a,cristal=0x5c7278,menta=0x93c3be
const punto=(u,v)=>[C[0]+u*cos(A)+v*sin(A),C[1]-u*sin(A)+v*cos(A)]
const muro=(x1,z1,x2,z2)=>[...punto(x1,z1),...punto(x1,z2),...punto(x2,z2),...punto(x2,z1)]

function placa(g,id){
 g.fillStyle='#276453'
 g.fillRect(0,0,1024,128)
 g.fillStyle='#fff'
 if(id==='esquina109-flecha'){
  g.fillRect(379,43,514,39)
  g.beginPath()
  g.moveTo(145,64)
  g.lineTo(432,11)
  g.lineTo(432,116)
  g.fill()
  return
 }
 g.textAlign='center'
 g.textBaseline='middle'
 g.font='600 89px sans-serif'
 g.fillText(id==='esquina109-k'?'Carrera 49E':'Calle 109',511,63,914)
}

function casa(d){
 const b=(x,y,z,w,h,f,c=cal)=>d.caja(x,y,z,w,h,f,0,c)
 function vano(x,y,z,w,h,c=cristal){
  b(x,y,z,w+.181,h+.198,.141,nieve)
  b(x,y,z+.087,w,h,.089,c)
  b(x,y,z+.162,.068,h,.084,aluminio)
  if(!d.detalle)return
  d.cristalClaro(x,y,z+.147,w-.058,h-.043,.036,c)
  for(const s of [-1,1])b(x+s*w*.493,y,z+.144,.047,h,.058,aluminio)
  b(x,y-h*.5-.04,z+.148,w+.124,.073,.201,perla)
 }
 function rejilla(x,z,w){
  b(x,1.205,z,w+.093,.946,.058,0xc0c2c1)
  b(x,1.21,z+.03,w,.89,.055,perla)
  d.perfiles(x,1.21,z+.089,w,.853,.077,8,true,nieve)
 }
 function tapia(x,w,z){
  b(x,.615,z,w,2.91,.35,perla)
  b(x,2.227,z+.014,w+.05,.451,.457,cal)
  if(d.detalle)for(const y of [.168,.724,1.713,1.993])
   b(x,y,z+.183,w,.018,.025,0xb3b5b5)
 }

 d.orientar(...C,A)
 // Dos plantas completas y una tercera parcial en la esquina.
 b(-.06,2.62,-.035,9.319,6.897,16.35)
 b(-.134,3.051,-.027,9.664,.19,16.797,nieve)
 b(-.142,6.089,.041,9.742,.22,16.819,nieve)
 b(-1.37,7.772,3.845,8.5,3.302,8.456)
 b(-1.373,9.429,3.759,8.836,.204,9.021,nieve)
 b(-5.615,8.03,8.178,.385,3.292,.408,granito)
 b(1.231,7.927,8.169,.377,3.038,.411,granito)
 b(-.719,6.409,8.377,10.244,.822,.394)
 vano(-2.939,7.783,8.094,2.162,1.631)
 vano(-2.524,4.656,8.153,2.751,2.294,menta)
 vano(2.435,4.535,8.157,1.898,1.88,0x73969c)
 b(-1.208,5.909,8.527,9.327,.115,.921,nieve)
 // Terraza al fondo, con cubierta ligera y baranda metálica.
 b(-.072,6.471,-4.373,9.107,.716,7.636)
 b(.103,7.026,-5.572,7.027,.328,4.842,0xc7cbca)
 b(-1.435,7.736,-6.337,5.991,.148,3.482,0x5f544b)
 for(const x of [-4.247,1.267])for(const z of [-7.913,-4.751])
  b(x,7.241,z,.111,1.213,.108,oscuro)
 if(d.detalle){
  d.verja(-4.628,7.284,-6.291,3.108,.861,.077,PI/2,oscuro)
  for(let j=0;j<7;j++)b(-1.442,7.842,-7.869+j*.51,6.251,.058,.182,0x887667)
 }
 // Cara sobre la calle 109. Dos vanos altos y marco de piedra en L.
 d.orientar(...C,A-PI/2)
 b(1.394,7.895,5.811,.885,3.412,.506,cal)
 b(4.841,7.959,5.902,.437,3.487,.554,granito)
 b(6.533,9.485,5.942,3.878,.463,.585,granito)
 b(8.226,7.922,5.912,.444,3.517,.561,granito)
 vano(3.185,7.748,5.638,1.686,1.774)
 vano(6.755,7.743,5.637,1.706,1.785)
 b(6.075,6.37,6.013,4.814,1.022,.622)
 b(-.565,5.973,5.399,8.581,.164,1.645,nieve)
 b(.239,4.557,5.155,15.935,2.933,.961)
 vano(-2.598,4.669,5.639,2.262,1.884,0x7d9ea3)
 vano(1.551,4.732,5.637,1.866,1.767,0x526d78)
 b(.02,3.163,5.242,16.978,.296,1.509)
 if(d.detalle){
  for(let j=0;j<6;j++)b(4.635+j*.642,9.464,6.244,.021,.394,.033,0x736f68)
  for(let j=0;j<5;j++)b(8.234,6.871+j*.457,6.204,.41,.024,.033,0x706d68)
  b(-5.525,6.862,4.706,5.544,.049,.056,oscuro)
  for(let j=0;j<6;j++)b(-8.128+j*1.046,6.567,4.709,.043,.578,.062,oscuro)
 }
 // Seis celosías horizontales y un remate continuo hacia la 109.
 tapia(2.117,21.773,11.069)
 for(let i=0;i<6;i++)rejilla(-7.071+i*3.472,11.259,1.363)
 d.orientar(...C,A)
 tapia(-6.469,9.496,12.845)
 tapia(.581,2.557,12.844)
 rejilla(-9.411,13.032,1.415)
 rejilla(.516,13.032,1.458)
 // Segundo encuadre, frente de la 49E. Visera de canto fino, jambas
 // profundas, módulos de la puerta y hojas de la celosía contigua.
 rejilla(-4.701,13.032,2.084)
 b(-1.208,.893,12.612,1.062,2.28,.103,0xd0d0cb)
 b(-1.208,2.103,12.988,1.89,.226,.824,perla)
 b(-1.208,2.31,12.954,2.129,.171,.876,nieve)
 for(const s of [-1,1])b(-1.208+s*.705,.864,12.977,.431,2.357,.776,cal)
 b(-1.208,-.258,12.936,1.146,.144,.877,0x989693)
 b(-1.208,-.338,13.413,1.683,.134,.278,0xcec9c2)
 if(d.detalle){
  for(const s of [-1,1])for(const y of [.09,.633,1.18,1.724])
   b(-1.208+s*.237,y,12.674,.446,.52,.033,0xe2e1db)
  b(-.764,.928,12.712,.031,.072,.055,oscuro)
  for(const x of [-4.633,-3.306,-2.518,-.089]){
   d.mata(x,-.394,13.76,.263,1.21,0x6a8d3f)
   for(const s of [-1,1])d.esfera(x+s*.057,-.165,13.76,.038,.051,.041,0xc95550)
  }
 }
 b(3.146,.944,12.824,2.602,2.458,.171,0xb0b2af)
 d.verja(3.146,.932,12.929,2.57,2.391,.092,0xf7f7f4)
 d.adoquin(3.121,11.753,2.627,6.718,0xcfcac3)
 // Los dos nombres y las dos flechas forman una esquina en el poste.
 b(-13.594,1.174,13.602,.087,3.971,.083,aluminio)
 for(const [i,id] of ['esquina109-k','esquina109-c'].entries()){
  const h=3.096-i*.422
  b(-13.598,h,13.031,.087,.333,1.128,0x276453)
  d.panel(-13.665,h,13.027,-PI/2,1.119,.316,id,placa)
  b(-13.129,h,13.603,.901,.333,.097,0x276453)
  d.panel(-13.129,h,13.674,0,.891,.316,'esquina109-flecha',placa)
 }
 // Laterales que no asoman sobre el cerramiento.
 d.orientar(...C,A+PI)
 for(const x of [-2.399,1.931])vano(x,4.586,8.229,1.845,1.625)
 d.orientar(...C,A+PI/2)
 for(const x of [-5.122,-.224,4.753])vano(x,4.638,4.649,1.891,1.58)
 d.orientar()
 // Los troncos se apoyan a la altura de la pendiente de cada andén.
 for(let j=0;j<5;j++)d.arbol(...punto(-12.698,-5.904+j*3.738),5.224+.293*sin(j*5.09),'palma')
 for(const [x,z,h] of [[-7.23,14.263,5.86],[-6.43,14.404,6.24],[-4.372,14.217,6.791],[-3.202,14.274,6.326],[1.606,14.299,4.865]])
  d.arbol(...punto(x,z),h,'palma')
 for(let j=0;j<8;j++)d.mata(...jardin(j),.653+.094*sin(j*1.465),j*2.12,j%2?0x6e9033:0x96aa42)
}

function jardin(i){
 const [x,z]=punto(-12.29+i*.609,14.501+.351*sin(i*1.323))
 return [x,.042,z]
}

const [x,z]=punto(-24.364,26.814),[u,v]=punto(-4.837,5.723)
export const villaEsquina109=[{
 id:'villa-esquina-109',n:'Casa esquinera · calle 109',dir:'Carrera 49E con calle 109',
 fuente:'https://www.elheraldo.co/resizer/v2/ETJS266WO5AR3AMNOOXCY6NB2M.jpg?auth=cdac2d3bc4449c2b1761fe183bad86e6d04da079f9498112747a120f48ddf6ac&height=675&quality=70&smart=true&width=1200',
 alcance:'Dos frentes y terraza vistos desde la esquina · fotos de 2019, acceso probable y laterales estimados',
 x,z,a:atan2(u-x,z-v),elevacion:-.142,radio:118,
 ocultar:[C],pisosJuego:3,alturaJuego:9.7165,
 solidos:[muro(-11.242,-8.791,-10.903,13.075),muro(-11.241,12.671,4.396,13.035)],
 alto:2.455,
 edificio:{x:C[0],z:C[1],h:9.7165,ancho:16.793,encuadre:.49,nombre:'Esquina de la 109'},
 perspectivas:[{
  vista:'puerta',nombre:'Visera y celosía de la 49E',origen:C,
  ojo:[punto(-1.312,17.001)[0],.953,punto(-1.312,17.001)[1]],rumbo:-.25-A,
  inclinacion:-.03845,campo:42.15,encuadre:.735
 }],
 dibujar:casa
}]
