import {terraza48,paneles} from './villaCubiertas48.js'
// Carrera 48 #100-34 · ver norte/villaLucia.md. Las fotos alcanzan
// el lindero tras el Boreal y las cubiertas de teja desde Sunset 100.
// Planta de © colaboradores de OpenStreetMap, ODbL.

const X=-3693,Z=-1016.9,A=-.442,C=Math.cos(A),S=Math.sin(A)
const mundo=(u,v)=>[X+C*u+S*v,Z-S*u+C*v]
const cal=0xf5f3ee,marfil=0xece7dc,sombra=0xd7d0c0,pizarra=0x37383f,
 hierro=0x232636,pintura=0x40435b,gris=0xa5a59c

function arbol(d){
 // Copa baja, abierta, con una horquilla que arranca cerca del suelo.
 const [x,z]=mundo(-7.813,16.742)
 d.orientar(x,z,A)
 const corteza=0x776349
 d.tronco(0,.158,0,.243,.18,.586,corteza)
 d.esfera(0,.032,0,.876,.058,.66,0x70743b)
 for(const [u,v,h,t] of [[-1.925,.149,2.417,0x7a694e],[.214,-.573,3.115,0x64533e],[1.859,.16,2.525,0x8a775b]]){
  d.viga(0,.194,0,u*.762,h*.69,v,.134,t)
  d.viga(u*.749,h*.674,v,u,h,2*v,.102,t)
  if(d.detalle)for(let i=-1;i<2;i++){
   const a=u*1.434+.532*i,b=2*v+i*1.066
   d.viga(u*.928,h*.903,v*1.825,a,h+.713,b,.058,corteza)
   d.esfera(a,h+.949,b,1.501,.849,1.289,[0x36581f,0x496828,0x456129][i+1])
   d.esfera(a+.154,h+1.437,b+.053,1.258,.585,1.053,[0x6d8a38,0x53772b,0x648439][i+1])
  }
 }
 if(d.detalle)for(let j=0;j<18;j++){
  const a=j*2.39996,r=1.305+.311*(j%9),e=Math.cos(a),f=Math.sin(a)
  const h=5.941-r*.577+.133*Math.cos(j*.61)
  d.esfera(r*e,h,r*f*.621,.766+.23*f,.349+.056*f,.645+.107*e,[0x587a2e,0x698c37,0x73923e,0x4f7222][j%4])
 }
 d.esfera(.372,4.142,-.391,2.854,1.228,2.225,0x577a29)
 d.esfera(-1.423,3.588,.242,2.537,1.047,1.899,0x426524)
 d.esfera(1.774,3.446,-.013,2.317,1.02,1.941,0x37571b)
 d.orientar()
}

// La continuidad de los barrotes y la ubicación del portón son
// aproximadas. El zócalo blanco sube en tramos a lo largo de la vía.
function lindero(d,b){
 const v=15.633
 b(-14.46,.41,8.721,.198,4.068,14.087,marfil)
 b(-14.45,2.513,8.713,.257,.174,14.121,cal)
 b(-14.526,.516,15.516,.409,3.811,.47,cal)
 b(-13.49,.677,15.574,1.821,3.304,.313,cal)
 b(-13.475,2.353,15.579,1.899,.122,.394,sombra)
 // Un paño oscuro en el machón blanco del lindero. Sin placa legible.
 b(-13.531,.969,15.747,.762,.245,.071,gris)
 b(-13.529,.987,15.787,.611,.117,.029,pizarra)
 if(d.detalle)for(let j=0;j<14;j++)b(-14.338,1.649,14.957-.218*j,.119,1.747,.056,sombra)
 const tramos=[-12.589,-9.214,-5.894,-2.558,.782,4.127,7.856,11.561,12.784]
 for(let i=1;i<tramos.length;i++){
  const l=tramos[i-1],r=tramos[i],w=r-l,u=(l+r)/2,y=.214+.063*u
  const entrada=i===6||i===7,h=entrada?1.997:1.404,t=entrada?.119:.715
  if(!entrada){
   b(u,y+.129,v,w,1.133,.288,marfil)
   b(u,y+.683,v,w+.012,.092,.344,cal)
  }else{
   b(u,y-.376,v,w,.938,.133,pizarra)
   d.adoquin(u,16.524,w-.013,1.441,0xb8aca1)
  }
  for(const k of [.057,h-.123])b(u,y+t+k,v,w,.097,.089,hierro)
  b(u,y+t+.273,v,w,.358,.067,hierro)
  d.verja(u,y+t+h*.5,v,w,h,.065,0,hierro)
  b(l,y+t+h*.483,v,.098,h+.137,.113,pintura)
  if(!d.detalle)for(let k=1;k<=10;k++)b(l+w*k/11,y+t+h*.5,v,.093,h,.069,hierro)
  if(d.detalle){
   b(u,y+t+.451,v+.044,w,.043,.038,pintura)
   b(u,y+t+h-.028,v,w,.036,.052,pintura)
  }
 }
 b(12.782,1.884,v,.241,2.983,.313,marfil)
 b(12.778,1.499,2.049,.209,3.056,27.065,marfil)
 b(12.771,3.026,2.041,.245,.095,27.114,cal)
}

// Las dos alas se ajustan a la L de la planta 751892509. El corte
// entre la teja roja y la naranja se aproxima desde la terraza.
function casas(d,b){
 const grisAzul=0x59686a
 function ala(u,v,w,f,y,c){
  b(u,y-3.518,v,w,6.824,f,c)
  b(u,y-.134,v,w+.134,.149,f+.144,cal)
  b(u,y-.082,v,w-.229,.136,f-.273,0xc68a62)
  b(u,y-.08,v+f*.5,w,.16,.106,c)
 }
 ala(-3.738,.026,13.977,21.653,5.703,marfil)
 ala(6.962,-4.245,7.414,13.385,6.337,0xeee9e1)
 d.tejado(-3.738,5.682,6.531,14.437,1.606,9.284,0xae5034)
 d.tejado(-3.738,5.685,-4.227,14.456,1.749,13.746,0xde7441)
 d.tejado(6.962,6.319,-4.245,7.912,1.446,13.888,0xda753b)
 // El paño oscuro ocupa el faldón posterior, cuya pendiente es
 // la altura a la cumbrera dividida por la mitad del fondo.
 paneles(d,-2.047,6.497,-8.323,4.816,4.205,1.749/6.873,3,4)
 b(-4.676,6.991,2.206,1.106,2.112,1.441,marfil)
 b(-4.676,8.089,2.206,1.194,.184,1.561,sombra)
 b(-4.676,8.249,2.206,.832,.177,.919,pizarra)
 b(-3.763,5.613,11.073,14.389,.188,.253,0x994529)
 b(-3.728,5.609,-11.017,14.421,.179,.197,0xbf5833)
 if(d.detalle){
  b(-3.726,7.448,-4.228,4.922,.119,.191,0xf09863)
  b(-3.746,7.302,6.512,4.99,.11,.211,0xbb6941)
  b(6.967,7.769,-4.213,.176,.094,4.819,0xe28d59)
 }
 const vano=(u,v,y,h,w,a)=>{
  const pieza=(t,r,k,l,f,c)=>d.caja(u+t*Math.sin(a),r,v+t*Math.cos(a),k,l,f,a,c)
  pieza(.037,y,w+.146,h+.151,.12,sombra)
  pieza(.104,y,w,h,.068,grisAzul)
  pieza(.104,y-h*.5-.077,w+.214,.121,.249,cal)
  if(d.detalle){
   pieza(.166,y,.052,h,.061,marfil)
   pieza(.154,y+h*.251,w,.059,.071,marfil)
  }
 }
 for(let j=0;j<2;j++){
  const h=1.354+j*2.648
  for(const u of [-8.959,-6.083,-1.791,1.305])vano(u,10.851,h,1.269,1.901,0)
  for(const v of [4.017,7.78])vano(3.249,v,h+.198,1.021,1.312,Math.PI/2)
  for(const v of [4.367,8.802,-2.216,-6.871])vano(-10.727,v,h,1.203,1.338,-Math.PI/2)
  for(const u of [5.022,8.873])vano(u,2.446,h+.651,1.207,1.855,0)
  if(!d.detalle)continue
  for(const u of [-7.952,-3.104,1.078,5.134,8.499])vano(u,u>3?-10.935:-10.798,h+(u>3?.677:.067),1.259,1.729,Math.PI)
  for(const v of [-7.218,-3.076,.064])vano(10.669,v,h+.689,1.139,1.416,Math.PI/2)
 }
 b(-3.814,.962,10.906,1.283,2.394,.147,pizarra)
 b(-3.808,2.337,11.258,1.821,.161,.907,cal)
 d.adoquin(7.46,9.108,7.153,12.871,0xbcae98)
 d.adoquin(.203,11.721,7.565,1.409,0xbaad99)
 for(let i=0;i<17;i++){
  const u=-12.022+.973*i
  d.mata(u,.113+.063*u,14.758,.877+.176*Math.cos(i),i,0x476131)
 }
}

function lucia(d){
 const b=(x,y,z,w,h,f,c)=>d.caja(x,y,z,w,h,f,0,c)
 d.orientar(X,Z,A)
 casas(d,b)
 lindero(d,b)
 arbol(d)
}
const rect=(x,z,u,v)=>[...mundo(x,z),...mundo(u,z),...mundo(u,v),...mundo(x,v)]
const [x,z]=mundo(-6,25.265),[tx,tz]=mundo(-24,25.265)
export const villaLucia=[{
 id:'villa-santa-lucia',n:'Villas de Santa Lucía',dir:'Carrera 48 #100-34',
 fuente:'https://cdn2.infocasas.com.uy/repo/img/698cdc5a4c832_infocdn__79a62732-1582-4994-a8da-d46c5801e25e-c2b0de3053687d574c41e9184967840b.jpeg',
 alcance:'Tejas de dos tonos y paneles desde la calle 100. Lindero y árbol junto al Boreal. Puertas y portón estimados.',
 x,z,a:.745,elevacion:-.104,radio:97,alturaJuego:8.338,
 perspectivas:[terraza48(X,Z,6.285,'Tejas y paños oscuros'),{vista:'lindero',nombre:'Hacia la calle 100',origen:[tx,tz],
  ojo:[tx,1.716,tz],rumbo:1.524,inclinacion:-.101,campo:36,encuadre:.636}],
 solidos:[rect(-14.72,15.455,12.885,15.821),rect(-14.56,1.666,-14.327,15.538),
  rect(12.642,-11.475,12.886,15.687),rect(-7.992,16.576,-7.617,16.894),
  rect(-10.734,-10.912,3.263,10.874),rect(3.263,-10.945,10.671,2.454)],
 altosSolidos:[2.347,3.31,2.246,3.57,7.434,7.765],alto:8.338,
 ocultar:[[X,Z]],dibujar:lucia
}]
