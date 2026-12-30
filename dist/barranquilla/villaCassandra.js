// Carrera 49C, Villa Santos. © colaboradores de OpenStreetMap, ODbL.
// Correspondencia con los anuncios y pruebas de encuadre en norte/villaCassandra.md.
import {cota} from './terreno.js'
const {cos,sin,atan2,PI}=Math
const blanco=0xf9f8ef,marfil=0xece8df,marco=0xfdfdfa,sombra=0xbab4ac,cristal=0x53646a,oscuro=0x313e43
const cassandra=[-3816.95,-1076.575,atan2(-.7,-17.8)]
const punto=([x,z,a],u,v)=>[x+cos(a)*u+sin(a)*v,z-sin(a)*u+cos(a)*v]
function visita(p,vista,nombre,x,z,h,u,v,inclinacion,campo,encuadre){
 const [a,b]=punto(p,x,z),[c,e]=punto(p,u,v)
 return {vista,nombre,origen:[a,b],ojo:[a,h,b],rumbo:atan2(c-a,b-e),inclinacion,campo,encuadre}
}
function franja(p,l,r,a,b){
 return [...punto(p,l,a),...punto(p,r,a),...punto(p,r,b),...punto(p,l,b)]
}
function preparar(d,p){
 d.orientar(...p)
 const nivel=cota(p[0],p[1])
 const y=(x,z)=>cota(...punto(p,x,z))-nivel
 const caja=(x,h,z,w,k,f,t)=>d.caja(x,h,z,w,k,f,0,t)
 return {caja,y}
}

function patio(d,b,y){
 // La foto mira al este desde la escalera. El cierre calado es transversal.
 const v=9.328,huella=.293,m=8,fin=v+m*huella,alto=.953,paso=(alto-y(0,fin))/m
 for(let j=0;j<m;j++){
  const z=v+huella*(j+.5),h=alto-j*paso
  b(0,h-.62,z,3.025,1.24,.303,marfil)
  b(0,h-.027,z+.008,3.056,.054,.317,blanco)
 }
 for(const s of [-1,1]){
  const x=1.42*s
  for(const [h,r] of [[.049,.096],[.882,.083]]){
   for(const lado of [-1,1])d.viga(x+lado*.052,alto+h,v,x+lado*.052,alto+h-paso*m,fin,r,marco)
  }
  for(let j=0;j<m;j++)d.balaustre(x,alto-j*paso-.058,v+huella*(j+.5),.152,.852,marco)
  for(const z of [v+.105,fin-.027,fin+1.014]){
   const h=z<fin-.18?alto:alto-paso*m
   b(x,h+.364,z,.271,1.1,.27,marfil)
   b(x,h+.909,z,.308,.087,.298,marco)
  }
  b(x,alto-paso*m+.881,fin+.52,.227,.103,1.052,marco)
  b(x,alto-paso*m-.095,fin+.52,.177,.354,1.053,marfil)
  for(let j=1;j<=4;j++)d.balaustre(x,alto-paso*m+.071,fin+j*.195,.121,.805,blanco)
 }
 d.adoquin(0,12.587,2.689,1.74,0xcfcbc5)
 const h=y(-8.718,11.372)
 b(-8.718,h+.207,11.291,.185,.873,4.125,blanco)
 for(const z of [9.267,11.363,13.336]){
  b(-8.718,h+1.14,z,.222,2.682,.234,blanco)
  b(-8.718,h+2.504,z,.271,.092,.289,marco)
  d.esfera(-8.718,h+2.651,z,.083,.117,.083,blanco)
 }
 for(const z of [10.322,12.362]){
  d.verja(-8.718,h+1.539,z,1.901,1.794,.047,PI/2,blanco)
  for(const k of [.816,2.223,2.413])b(-8.718,h+k,z,.063,.075,2.12,blanco)
  if(!d.detalle)for(let j=-3;j<=3;j++)b(-8.718,h+1.551,z+.265*j,.042,1.745,.045,blanco)
 }
 // El césped cae hacia la escalera. El bordillo queda libre del carril.
 for(let i=0;i<10;i++){
  const x=-8.28+i*.688
  b(x,y(x,11.51)-.077,11.479,.691,.245,3.937,0x588132)
  b(x,y(x,13.16)+.038,13.157,.69,.178,.152,blanco)
 }
 for(const [x,z,u,w,n] of [[-7.808,10.053,0,.517,7],[-7.789,10.547,.52,0,12],[-7.446,12.698,.425,0,15]]){
  for(let j=0;j<n;j++){
   const a=x+u*j,c=z+w*j,k=y(a,c)
   d.esfera(a,k+.289,c,.432,.344+.043*cos(j),.375,j%2?0x375722:0x456825)
   if(z>12)d.racimo(a,k+.481,c+.13,.448,j*1.86,0xcf4434)
  }
 }
 d.orientar()
 d.arbol(...punto(cassandra,-6.075,13.647),4.91,'palma')
 d.orientar(...cassandra)
}

// Lateral hacia Villa Valentina. Balcones de esquina con balaustres
// rectos, ventanas angostas de servicio y pretil de la terraza inferior.
function costado(d,b){
 const jaspe=0xc2a389,alero=0xd2ac80,metal=0x8d9290
 function vano(z,y,w,h,t){
  b(8.872,y,z,.118,h+.108,w+.094,blanco)
  b(8.951,y,z,.067,h,w,t)
  if(d.detalle)b(9.004,y,z,.048,h,.049,marco)
 }
 function baranda(x,y,z,f,n){
  for(const h of [.023,.919])b(x,y+h,z,.193,.118,f+.136,marco)
  if(d.detalle)for(let i=0;i<n;i++)d.balaustre(x,y+.067,z+f*((i+.5)/n-.5),.167,.803,marco)
  else b(x,y+.456,z,.097,.801,f,blanco)
 }
 for(let j=0;j<5;j++){
  const h=.954+2.849*j
  if(j>=2)for(const z of [1.54,-1.164])vano(z,h+1.934,1.284,.418,j%2?cristal:oscuro)
  if(j>=2)vano(-3.353,h+1.491,.791,1.362,cristal)
  vano(-8.588,h+1.527,.708,1.201,cristal)
  if(j>=2)vano(5.052,h+1.418,1.814,1.279,cristal)
  vano(-5.811,h+1.154,3.417,2.346,oscuro)
  if(j>0){
   b(9.586,h-.142,-5.747,1.525,.292,3.795,blanco)
   b(9.602,h-.063,-5.746,1.579,.096,3.884,marfil)
   baranda(10.248,h+.016,-5.744,3.592,11)
   for(const s of [-1,1]){
    const z=-5.744+1.801*s
    for(const k of [.035,.937])b(9.571,h+k,z,1.483,.113,.154,marco)
    b(10.243,h+.462,z,.156,.917,.163,marco)
    if(d.detalle)for(let m=0;m<4;m++)d.balaustre(9.129+m*.304,h+.072,z,.164,.802,blanco)
   }
  }
  if(!d.detalle)continue
  for(const z of [-6.683,-4.902])b(9.014,h+1.171,z,.069,2.284,.056,marco)
  for(const z of (j>=2?[-3.336,-8.592]:[-8.592])){
   for(let i=0;i<3;i++)b(9.027,h+1.513,z-.263+.263*i,.051,1.326,.03,blanco)
   for(let i=0;i<4;i++)b(9.032,h+.989+.333*i,z,.036,.034,.793,blanco)
  }
 }
 // Pequeña cubierta saliente del balcón superior.
 b(9.783,15.244,-5.71,1.889,.214,4.59,alero)
 for(const z of [-7.73,-3.672])b(9.837,15.143,z,1.746,.192,.09,jaspe)
 b(10.724,15.333,-5.71,.081,.169,4.614,blanco)
 for(const z of [1.914,3.667]){
  b(9.149,9.628,z,.43,.612,.981,sombra)
  b(9.397,9.585,z,.126,.519,.674,metal)
  b(9.247,9.283,z,.658,.052,1.019,marco)
  if(d.detalle)for(let i=0;i<6;i++)b(9.471,9.387+i*.079,z,.038,.021,.623,marco)
 }
 b(9.813,2.489,2.201,1.881,6.997,12.749,marfil)
 b(10.741,3.284,4.106,.114,5.178,8.731,jaspe)
 b(10.748,5.916,2.192,.195,.122,12.727,blanco)
 baranda(10.704,5.989,2.192,12.633,33)
}

function edificio(d){
 const {caja:b,y}=preparar(d,cassandra)
 b(0,7.099,.04,17.708,16.302,18.418,marfil)
 b(0,.027,.047,17.736,1.817,18.454,0xc3bdb4)
 b(0,15.306,.023,17.791,.187,18.516,blanco)
 b(0,15.467,.027,17.665,.164,18.399,sombra)
 b(0,15.548,.023,17.81,.104,18.535,marco)
 for(let j=0;j<5;j++){
  const h=.954+2.849*j
  for(const s of [-1,1]){
   const x=s*5.827
   d.ventanaArco(x,h+1.116,9.251,2.836,2.341,.114,sombra)
   d.ventanaArco(x,h+1.098,9.298,2.716,2.244,.103,marco)
   d.ventanaArco(x,h+1.048,9.353,2.568,2.09,.058,j%2?cristal:oscuro)
   d.perfiles(x,h+.992,9.406,2.422,1.897,.068,5,false,marco)
   b(x,h+1.696,9.409,2.574,.066,.062,marco)
   d.balcon(x,h,9.417,3.532,.926,blanco)
   const u=2.927*s
   d.ventanaArco(u,h+1.492,9.247,1.976,1.395,.123,sombra)
   d.ventanaArco(u,h+1.473,9.309,1.861,1.277,.081,marco)
   d.ventanaArco(u,h+1.446,9.359,1.723,1.168,.036,oscuro)
   b(u,h+1.384,9.384,.071,1.096,.039,marco)
   b(u,h+1.786,9.388,1.655,.048,.041,marco)
   if(d.detalle){
    b(x,h+2.616,10.121,.25,.028,.231,0xe2ddce)
    b(x,h+2.594,10.121,.146,.024,.14,0xffe7ab)
   }
   if(s<0)for(const t of [-5.751,-.819,4.174]){
    const a=PI*.5*s
    d.caja(8.845*s,h+1.415,t,2.407,1.379,.104,a,blanco)
    d.caja(8.896*s,h+1.415,t,2.264,1.212,.046,a,j%2?oscuro:cristal)
    if(d.detalle)b(8.922*s,h+1.415,t,.051,1.224,.063,marco)
   }
   for(const t of [1.972,5.846]){
    b(t*s,h+1.423,-9.202,2.341,1.323,.12,blanco)
    b(t*s,h+1.436,-9.274,2.175,1.165,.048,oscuro)
   }
  }
  if(j===0){
   b(0,2.143,9.266,2.829,2.559,.135,sombra)
   b(0,2.121,9.333,2.617,2.356,.099,oscuro)
   for(const s of [-1,1])b(s*.653,2.104,9.394,1.138,2.19,.045,cristal)
   b(0,3.603,9.84,3.492,.195,1.25,blanco)
  }else{
   b(0,h+1.47,9.302,2.741,1.311,.186,marco)
   b(0,h+1.47,9.399,2.59,1.16,.072,cristal)
   d.perfiles(0,h+1.457,9.458,2.558,1.186,.054,3,false,marco)
  }
 }
 for(const s of [-1,1]){
  b(s*7.803,8.059,9.366,.294,14.464,.35,blanco)
  b(s*8.311,8.046,9.331,.691,14.552,.225,0xcaba9f)
  b(s*5.827,15.215,9.973,3.736,.191,1.475,blanco)
 }
 if(d.detalle){
  for(let i=0;i<23;i++)b(-8.309,1.338+.198*i,9.454,.674,.011,.027,0xb8a684)
  for(let i=0;i<6;i++)b(-8.53+.096*i,3.49,9.452,.009,4.464,.023,0xb8a684)
 }
 costado(d,b)
 patio(d,b,y)
 d.orientar()
}

// Palma Caoba. Se conocen la planta y el piso del balcón fotografiado.
// El recuento de plantas por encima de ese nivel queda pendiente.
const caoba=[-3657.4,-1042.6,atan2(6.1,-12.9)]
const salmon=0xd89980,baldosa=0xa95341,pasamanos=0x67564f
function terraza(d,b,x,w,f){
 const h=3.209,n=8
 for(let i=0;i<n;i++){
  const u=x+w*(i+.5)/n-w*.5
  const curva=t=>5.178+f*(1-.153*t*t)
  const l=curva(2*i/n-1),r=curva(2*(i+1)/n-1),z=.5*(l+r)
  const a=atan2(l-r,w/n),ancho=w/n/cos(a)+.009
  b(u,h-.128,(z+5.21)*.5,w/n+.008,.25,z-5.21,salmon)
  b(u,h-.027,(z+5.23)*.5,w/n+.009,.076,z-5.23,baldosa)
  d.caja(u,h+.179,z,ancho,.853,.189,a,salmon)
  d.caja(u,h+.623,z,ancho,.062,.213,a,blanco)
  d.cristalClaro(u,h+.854,z,ancho-.018,.41,.031,0x739697,a)
  d.viga(u-w/(2*n),h+1.08,l,u+w/(2*n),h+1.08,r,.036,pasamanos)
  if(d.detalle){
   b(u+w/(2*n),h+.838,r,.023,.459,.038,marco)
   for(const [e,t] of [[u,z],[u-w/(2*n),l]]){
    const limite=t-.065
    b(e,h+.012,.5*(5.534+limite),.008,.009,limite-5.534,0x843c30)
   }
   for(let j=5.82;j<Math.max(l,r)-.071;j+=.329){
    const tramo=w/n*Math.min(1,(Math.max(l,r)-.071-j)/Math.abs(r-l))
    const inicio=u+Math.sign(r-l)*.5*(w/n-tramo)
    if(tramo>.012)b(inicio,h+.012,j,tramo,.008,.008,0x8b4739)
   }
  }
 }
 const largo=.847*f+.216
 for(const s of [-1,1]){
  const m=x+s*w*.5
  b(m,h+.416,5.158+.5*largo,.144,1.348,largo,salmon)
  b(m,h+1.105,5.158+.5*largo,.181,.055,largo,marfil)
  b(m,h+.785,5.027+largo,.194,.634,.363,salmon)
 }
}
function palma(d){
 const {caja:b,y}=preparar(d,caoba)
 b(.041,2.636,.024,14.196,7.128,10.674,0xe0aa94)
 b(.041,6.286,.024,14.284,.183,10.761,marfil)
 b(.041,6.541,.024,14.189,.341,10.66,salmon)
 b(.041,6.765,.024,14.287,.109,10.741,blanco)
 for(const s of [-1,1]){
  for(const z of [-3.29,.083,3.44])for(const h of [1.891,4.823]){
   d.caja(.041+7.119*s,h,z,1.609,1.311,.123,PI/2,marfil)
   d.caja(.041+7.179*s,h,z,1.484,1.211,.058,PI/2,cristal)
  }
  for(const x of [1.572,5.036])for(const h of [1.881,4.781]){
   b(x*s,h,-5.336,1.894,1.342,.108,marfil)
   b(x*s,h,-5.394,1.733,1.214,.047,oscuro)
  }
 }
 for(const [x,w,f] of [[-3.194,5.27,2.748],[3.694,3.59,1.673]]){
  b(x,4.448,5.383,w-.45,2.487,.158,marfil)
  b(x,4.452,5.478,w-.626,2.345,.049,cristal)
  d.perfiles(x,4.446,5.542,w-.608,2.368,.043,5,false,marco)
  terraza(d,b,x,w,f)
 }
 b(.477,1.575,5.411,2.22,2.703,.18,blanco)
 b(.477,1.523,5.507,2.034,2.627,.049,oscuro)
 b(.477,1.541,5.544,.046,2.58,.033,marfil)
 b(.412,3.061,5.93,2.823,.153,1.224,blanco)
 b(-3.547,1.657,5.41,3.116,1.412,.181,blanco)
 b(-3.547,1.663,5.512,2.984,1.285,.059,cristal)
 d.perfiles(-3.547,1.662,5.567,2.829,1.298,.054,5,false,marco)
 b(4.411,1.243,5.436,3.951,3.089,.221,sombra)
 b(4.411,1.116,5.563,3.632,3.112,.066,0x626867)
 d.perfiles(4.411,1.112,5.617,3.592,3,.035,8,true,0x414b4c)
 d.adoquin(4.411,8.05,3.791,4.929,0xbeb7a9)
 d.adoquin(.477,8.01,2.195,4.888,marfil)
 for(const x of [-6.116,-5.268,-4.42,-3.572,-2.724,-1.876,-1.028]){
  const z=9.147,h=y(x,z)
  d.esfera(x,h+.358,z,.565,.46,.631,0x39662b)
  d.mata(x,h+.416,z,.768,x,0x54883a)
 }
 d.orientar()
 d.arbol(...punto(caoba,-4.318,9.873),5.077,'palma')
 d.arbol(...punto(caoba,2.219,9.366),4.396,'arbol')
}
const esquina=visita(caoba,'calle','Esquina de la carrera 49C',-9.51,19.954,1.65,-.52,5.641,-.158,42,.578)
const balcon=visita(caoba,'balcon','Desde la segunda planta',-4.78,6.225,4.958,-3.178,8.177,.386,42,.81)
const central=visita(cassandra,'frente','Jardín y balcones',2.32,23.098,1.65,-.27,9.48,-.39,65,.91)
const jardin=visita(cassandra,'acceso','Desde la escalera',.535,12.593,1.391,-5.827,11.749,-.029,38,.726)
export const villaCassandra=[{
 id:'villa-cassandra',n:'Edificio Cassandra',dir:'Carrera 49C #100-185',
 fuente:'https://www.ciencuadras.com/inmueble/apartamento-en-venta-en-villa-santos-barranquilla-3813565',
 alcance:'Arcos y jardín del acceso. Lateral de balaustres hacia Villa Valentina. Alturas y parte posterior estimadas.',
 pisosJuego:5,alturaJuego:15.6,radio:115,
 x:central.ojo[0],z:central.ojo[2],a:central.rumbo,elevacion:central.inclinacion,
 perspectivas:[central,jardin,{vista:'lateral',nombre:'Balcones hacia Villa Valentina',origen:[-3840.5,-1082.7],
  ojo:[-3843.95,2.308,-1096.493],rumbo:2.524,inclinacion:-.344,campo:35,encuadre:.507}],
 solidos:[[-1.56,1.56,9.276,11.67],[-1.55,-1.291,11.67,12.792],[1.291,1.55,11.67,12.792],
  [-8.849,-8.591,9.293,13.45],[-7.96,-1.601,12.397,12.991],[8.835,10.757,-4.174,8.576]].map(v=>franja(cassandra,...v)),
 altosSolidos:[1.334,1.158,1.158,2.635,.712,6.978],alto:6.978,
 ocultar:[cassandra.slice(0,2)],dibujar:edificio
},{
 id:'villa-palma-caoba',n:'Edificio Palma Caoba',dir:'Carrera 49C #100-11',
 fuente:'https://www.ciencuadras.com/inmueble/apartamento-en-arriendo-en-villa-santos-barranquilla-3808564',
 alcance:'Balcón curvo del segundo piso. Ubicación probable por dirección y cubierta. Número total de pisos por confirmar.',
 x:esquina.ojo[0],z:esquina.ojo[2],a:esquina.rumbo,elevacion:esquina.inclinacion,radio:95,
 perspectivas:[esquina,balcon],alturaJuego:6.8195,
 ocultar:[caoba.slice(0,2)],dibujar:palma
}]
