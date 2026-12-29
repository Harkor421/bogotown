// Tres plantas de la carrera 57. © colaboradores de OpenStreetMap, ODbL.
// Vistas aéreas, alturas y reservas en source/barranquilla/norte/rioCasas57.md.
const {atan2,cos,sin,PI}=Math
const crema=0xe7d7b7,marfil=0xf3e8d7,blanco=0xf4f3ed,hueso=0xdddcd4,
 acero=0x888f8d,perfil=0x2c3032,teca=0x5c3929,caoba=0x412925,cobre=0xad6b4d,
 cristal=0x557784,sombra=0x2c363b,verde=0x4c7139,oscuro=0x244c31
const tonoTerreno=0x77944a
function solar(X,Z,A,cx,cz,mira,alto,ancho){
 const punto=(x,z)=>[X+x*cos(A)+z*sin(A),Z-x*sin(A)+z*cos(A)]
 const [x,z]=punto(cx,cz),[u,v]=punto(...mira)
 return {x,z,a:atan2(u-x,z-v),radio:126,ocultar:[[X,Z]],alturaJuego:alto,
  edificio:{x:X,z:Z,h:alto,ancho,encuadre:.505}}
}
function ventana(d,b,x,y,z,w,h,t,marco,n=3){
 b(x,y,z,w,h,.103,marco)
 b(x,y,z+.072,w-.117,h-.117,.067,t)
 d.perfiles(x,y,z+.107,w-.083,h-.057,.045,n,false,marco)
 if(d.detalle)b(x,y-h*.5,z+.066,w+.078,.059,.206,marco)
}
function fronda(d,x,y,z,w,h,color){
 d.esfera(x,y,z,w*.497,h*.481,.288,color)
 if(!d.detalle)return
 for(let k=0;k<Math.ceil(w/.39);k++){
  const u=x-w*.44+k*.381
  d.esfera(u,y+.034*sin(k*2.17),z+.166,.273,h*(.375+.093*cos(k)),.228,k%3?color:verde)
 }
}
function cubierta(d,b,x,z,w,l,y){
 b(x,y,z,w,.163,l,hueso)
 for(const s of [-1,1]){
  b(x,y+.154,z+s*l*.494,w+.046,.357,.131,blanco)
  b(x+s*w*.496,y+.15,z,.134,.358,l-.115,blanco)
 }
 // Unidades bajas de cubierta, con rejillas y líneas de servicio.
 for(let i=0;i<3;i++){
  const u=x-w*.257+i*1.154,v=z-l*.306
  b(u,y+.38,v,.951,.553,.731,0xbbbcb5)
  b(u,y+.412,v+.367,.806,.392,.067,acero)
  d.perfiles(u,y+.431,v+.415,.779,.354,.041,8,true,hueso)
  if(d.detalle)d.tronco(u,y+.666,v,.293,.291,.019,0x777c7d)
 }
}
function reja(d,b,a,c,z,n,alto,t,poste,sinPostes=false){
 const w=(c-a)/n
 for(let j=0;j<n;j++){
  const u=a+w*(j+.5)
  for(const h of [.531,alto+.366])b(u,h,z,w,.05,.054,t)
  d.perfiles(u,.449+alto*.5,z,w-.203,alto+.128,.035,22,false,t)
 }
 if(sinPostes)return
 for(let j=0;j<=n;j++){
  const x=a+j*w
  b(x,.292+alto*.5,z,.178,alto+.566,.194,poste)
  if(d.detalle)b(x,.588+alto,z,.225,.069,.242,poste)
 }
}

function casaArco(d){
 d.orientar(-1739.1,-1199.7,-.578)
 const b=(x,y,z,w,h,f,c)=>d.caja(x,y,z,w,h,f,0,c)
 b(0,2.836,-.339,14.782,6.626,18.589,crema)
 b(-4.877,2.868,9.18,5.061,6.537,.912,crema)
 b(4.923,2.87,9.169,4.872,6.521,.921,crema)
 // El arco se recorta en tres planos. La puerta y su marco oscuro
 // quedan detrás de las molduras de color marfil.
 b(.049,3.164,9.169,4.864,5.981,.597,crema)
 d.ventanaArco(.034,2.774,9.51,3.568,4.694,.292,marfil)
 d.ventanaArco(.034,2.741,9.662,3.366,4.522,.152,0xb8a481)
 d.ventanaArco(.039,2.723,9.741,3.091,4.339,.093,caoba)
 b(.038,2.513,9.809,.069,3.803,.061,teca)
 for(const s of [-1,1]){
  const x=.034+s*.731
  b(x,2.354,9.821,1.193,3.469,.057,teca)
  if(d.detalle)for(let j=0;j<4;j++){
   b(x,1.048+j*.854,9.862,.993,.688,.051,caoba)
   b(x,1.059+j*.854,9.896,.813,.536,.052,0x513022)
  }
  b(.033+s*.116,2.129,9.939,.047,.436,.048,0xb5a276)
  b(s*1.988,3.212,9.581,.525,5.955,.387,crema)
  b(s*1.985,2.681,9.803,.141,.359,.113,0x535450)
  b(s*1.985,2.708,9.867,.112,.241,.081,0xffe3ab)
 }
 b(.048,.431,10.032,3.781,.208,.913,marfil)
 b(.053,.332,10.708,4.118,.179,.611,crema)
 // Garaje de madera a la derecha, ventanas angostas a la izquierda.
 b(4.871,1.633,9.669,4.457,2.641,.172,caoba)
 for(let j=0;j<12;j++){
  b(2.857+j*.366,1.643,9.765,.341,2.446,.058,j%3?0x593127:0x623a29)
 }
 for(const y of [3.04,5.809])b(4.841,y,9.707,4.826,.171,.312,marfil)
 ventana(d,b,-4.894,1.892,9.656,3.929,1.112,0x435957,crema,5)
 ventana(d,b,-4.926,4.614,9.666,3.93,.713,0x415454,crema,5)
 ventana(d,b,4.983,4.556,9.65,3.129,1.442,0x354a50,crema)
 for(const s of [-1,1]){
  const u=4.831*s
  b(u,3.196,9.933,5.006,.414,.728,crema)
  b(u,3.421,9.959,5.067,.076,.777,marfil)
  fronda(d,u,3.561,10.031,4.907,.314,oscuro)
  // Curva de las jardineras a ambos lados del acceso.
  for(let j=0;j<8;j++){
   const a=(j+.5)*PI/16,x=s*(2.621-.658*sin(a)),z=9.643+.567*cos(a)
   d.caja(x,3.19,z,.178,.431,.201,s*-a,crema)
   if(d.detalle)d.esfera(x,3.493,z,.146,.163,.155,verde)
  }
  for(let i=0;i<4;i++){
   const z=-7.485+i*4.339
   b(s*7.407,4.256,z,.115,.991,1.976,marfil)
   b(s*7.481,4.246,z,.056,.893,1.862,0x506267)
   if(d.detalle)b(s*7.525,4.252,z,.043,.897,.054,crema)
  }
  for(const y of [1.833,4.815]){
   b(s*3.546,y,-9.647,3.818,1.273,.171,marfil)
   b(s*3.546,y,-9.743,3.667,1.161,.042,cristal)
  }
 }
 cubierta(d,b,0,0,14.853,19.303,6.23)
 b(.329,6.419,.651,2.334,.188,2.132,acero)
 if(d.detalle)for(let j=0;j<8;j++)b(-.679+j*.291,6.536,.652,.041,.061,2.111,hueso)
 // Jardín curvo, buganvilla, franja de arcilla y portón de dos hojas.
 d.adoquin(.063,15.563,2.201,9.236,0xc4b191)
 d.adoquin(4.824,15.036,4.757,10.396,0xb55e44)
 b(-4.737,.237,15.222,6.831,.332,9.367,tonoTerreno)
 for(let i=0;i<15;i++){
  const a=(i+.5)*PI/30,u=-7.702+5.021*cos(a),v=11.076+3.704*sin(a)
  d.caja(u,.411,v,.155,.165,.557,atan2(-5.021*sin(a),3.704*cos(a)),crema)
  if(i<9)d.esfera(u-.144,.577,v-.196,.364,.218,.283,verde)
 }
 for(const [x,z,h] of [[-5.561,11.704,5.122],[-.954,12.789,6.774],[1.433,13.533,6.016],[7.172,11.241,4.23]])d.arbol(x,z,h,'palma')
 fronda(d,-2.724,1.294,11.512,2.088,1.787,verde)
 if(d.detalle)for(let i=0;i<44;i++){
  const t=i*2.4,u=-2.701+.809*cos(t),y=1.413+.56*sin(i*4.171)
  d.esfera(u,y,11.814+.207*sin(t),.176,.167,.169,i%3?0xb34282:0xd369a0)
 }
 reja(d,b,-7.693,-.909,20.385,3,1.473,perfil,marfil)
 reja(d,b,1.18,7.37,20.385,2,1.445,caoba,marfil)
 reja(d,b,-.909,1.18,20.385,1,1.601,perfil,marfil,true)
 for(let j=0;j<10;j++){
  const u=-.821+j*.177,a=(u-.055)/.914
  d.viga(u,2.203-a*a*.291,20.386,u+.179,2.203-(a+.194)**2*.291,20.388,.026,perfil)
 }
 d.orientar()
}

function casaPalma(d){
 d.orientar(-1703.7,-1180.6,-.523)
 const b=(x,y,z,w,h,f,c)=>d.caja(x,y,z,w,h,f,0,c)
 b(0,1.46,-3.026,18.086,4.063,20.701,blanco)
 b(-8.842,1.655,10.251,.389,3.662,6.319,hueso)
 b(3.332,1.532,10.147,11.41,3.967,6.497,blanco)
 b(-5.513,1.71,7.416,6.034,2.961,.236,sombra)
 // Cubierta de estacionamiento. Dos carriles de loseta oscura con
 // bandas claras asoman bajo el borde horizontal.
 b(-5.525,3.141,10.362,6.876,.469,6.245,blanco)
 b(-5.619,3.399,10.459,6.962,.072,6.165,0xb5b4a9)
 b(-8.777,1.726,13.197,.386,2.894,.463,blanco)
 for(const [x,w,t] of [[-8.294,.407,hueso],[-6.971,2.208,perfil],[-5.578,.564,blanco],[-4.193,2.202,perfil],[-2.847,.473,hueso]]){
  d.adoquin(x,14.089,w,12.878,t)
 }
 for(let j=0;j<8;j++)b(-5.497,.578+j*.341,7.539,5.922,.293,.033,0x3e4543)
 // Paramento corto de color teja sobre el césped. Las juntas cambian
 // de dirección en el zócalo y en el muro que vuelve hacia la cochera.
 b(.101,1.499,13.447,4.797,2.638,.184,cobre)
 b(.149,2.891,13.524,5.102,.229,.316,blanco)
 b(.111,.406,13.529,4.922,.229,.233,0x914f39)
 if(d.detalle)for(let j=0;j<6;j++)b(-1.92+j*.815,1.681,13.543,.016,2.248,.021,0xcf9263)
 b(5.769,2.888,13.521,6.593,.304,.421,blanco)
 ventana(d,b,5.117,1.773,13.415,3.825,1.379,0x54727a,hueso,5)
 b(7.863,1.529,13.443,1.114,2.486,.132,0x6f6253)
 b(8.231,1.523,13.551,.04,.499,.04,acero)
 for(const s of [-1,1]){
  for(let j=0;j<4;j++){
   b(9.069*s,2.197,-10.211+j*4.843,.115,.863,2.37,hueso)
   b(9.137*s,2.194,-10.216+j*4.843,.039,.748,2.272,0x475658)
  }
  b(s*4.198,1.865,-13.414,5.103,1.529,.098,hueso)
  b(s*4.194,1.865,-13.478,4.984,1.401,.05,cristal)
 }
 cubierta(d,b,-.009,-2.559,18.153,21.754,3.552)
 cubierta(d,b,3.327,10.866,11.374,4.919,3.567)
 // En la vista aérea hay superficies de dos tonos sobre el garaje y
 // un cuarto elevado al fondo de la cubierta.
 b(3.571,3.888,-8.675,3.371,.637,3.286,hueso)
 b(3.538,4.232,-8.688,3.496,.092,3.407,blanco)
 b(-5.969,3.661,4.119,4.173,.168,3.415,0x9e9e97)
 if(d.detalle)for(let i=0;i<17;i++)b(-7.9+i*.243,3.75,4.116,.025,.027,3.408,0x767675)
 b(4.133,.279,16.783,10.51,.385,6.457,tonoTerreno)
 d.adoquin(-1.617,16.899,1.419,6.761,marfil)
 for(let j=0;j<8;j++)b(.771+j*.942,.508,13.893,.817,.087,.487,hueso)
 fronda(d,6.201,.691,14.313,4.823,.624,verde)
 fronda(d,6.408,.747,19.337,4.921,.78,oscuro)
 for(const [x,z,h] of [[-1.799,15.008,4.27],[4.657,17.454,4.556],[8.56,17.563,5.131]])d.arbol(x,z,h,'palma')
 // Palma plateada de abanicos rígidos y fuste oscuro, junto al paño teja.
 d.tronco(.378,3.623,15.497,.219,.188,6.557,0x6b5846)
 if(!d.detalle)d.esfera(.378,6.906,15.495,1.852,1.421,1.931,0x819891)
 else{
  for(let j=0;j<29;j++)d.tronco(.378,.548+j*.218,15.494,.223,.202,.037,0x8c745b)
  for(let j=0;j<21;j++){
   const a=j*2.4,e=-.547+j*.093
   const x=.378+.972*cos(a)*cos(e),z=15.497+.972*sin(a)*cos(e),y=6.582+.984*sin(e)
   d.viga(.378,6.342,15.497,x,y,z,.058,0x77857b)
   for(let i=-4;i<=4;i++){
    const k=a+i*.138,l=1.076-.024*Math.abs(i)
    d.viga(x,y,z,x+l*cos(k)*cos(e),y+l*sin(e)-.271,z+l*sin(k)*cos(e),.067,
     [0x829d91,0x96aca4,0x718d82,0x9aada3][(j+i+4)%4])
   }
  }
 }
 reja(d,b,-8.776,-2.407,20.269,2,1.756,perfil,blanco)
 reja(d,b,-2.407,-.895,20.269,1,1.775,perfil,blanco,true)
 reja(d,b,-.895,9.311,20.272,4,1.726,perfil,blanco)
 b(4.166,.552,20.274,10.431,.421,.213,blanco)
 for(const x of [-8.731,-2.411,-.914,9.281])b(x,1.261,20.279,.276,2.061,.287,blanco)
 d.orientar()
}

const primera=1.54,entre=3.216,ultima=primera+entre*5
function casaGrande(d){
 d.orientar(-1683.2,-1171.6,-.523)
 const b=(x,y,z,w,h,f,c)=>d.caja(x,y,z,w,h,f,0,c)
 const ladrillo=0xbc7f5d,claro=0xd6c5b2
 // El semisótano asoma por debajo de la losa de acceso.
 b(0,.397,-.033,16.468,2.083,26.265,claro)
 for(const x of [-6.638,-3.619,4.772,6.874]){
  ventana(d,b,x,.937,13.154,x>0?1.795:2.527,.77,sombra,perfil,5)
 }
 // Seis losas. Los bordes están a distintas profundidades a cada
 // lado del pórtico central. La última se recoge hacia la calle.
 // El machón izquierdo sube por la misma alineación hasta la losa final.
 b(-6.944,(primera+.09+ultima)/2,9.087,2.525,ultima-primera-.09,5.537,ladrillo)
 for(let j=0;j<=4;j++){
  const y=primera+j*entre
  b(-3.965,y,-.411,8.631,.249,25.592,hueso)
  b(4.277,y,-.027,7.913,.254,26.356,hueso)
  if(j===4)break
  const u=y+entre*.5
  b(.009,u,-3.397,16.431,entre-.189,19.559,marfil)
  b(7.228,u,9.352,1.943,entre-.167,6.088,ladrillo)
  b(.224,u,9.382,.314,entre-.173,6.349,ladrillo)
  for(const [s,x,z,w] of [[-1,-2.811,12.373,5.601],[1,3.303,13.132,5.771]]){
   const fondo=z-2.043
   if(j||s>0){
    b(x,u,(fondo+6.272)/2,w,entre-.185,fondo-6.239,marfil)
    ventana(d,b,x,u,fondo,w-.136,2.696,0x445c68,perfil,5)
   }else{
    // La foto del apartamento terminado muestra el mesón de cocina,
    // una cortina clara y el equipo de techo. Se ven tras la corredera.
    b(x,u,6.402,5.698,2.977,.157,hueso)
    b(x,y+.164,8.335,5.613,.067,4.237,0xd1c8b9)
    b(-3.81,y+1.251,6.504,1.071,2.246,.074,0x9f8d77)
    b(-1.319,y+.634,6.884,2.164,.938,.788,0x9e9183)
    b(-1.327,y+1.111,6.824,2.241,.094,.845,marfil)
    b(-1.329,y+2.332,6.72,2.182,.681,.517,0xbfac99)
    b(-1.787,y+1.112,8.18,2.967,.109,.719,marfil)
    for(const p of [-2.938,-.666])b(p,y+.615,8.186,.408,.92,.624,0xb6a691)
    b(-2.634,y+3.029,8.663,.794,.116,.805,blanco)
    for(let k=0;k<5;k++)b(-5.523+k*1.359,u,fondo,.061,2.923,.081,perfil)
    b(-4.845,u,fondo,1.307,2.859,.054,cristal)
    if(d.detalle)for(let i=0;i<7;i++)b(-5.491+i*.088,u,fondo-.168,.101,2.745,.089+.037*(i%2),blanco)
   }
   b(x,y+.186,z-.117,w+.212,.296,.229,ladrillo)
   b(x,y+.681,z-.018,w,.755,.037,0x598291)
   b(x,y+1.083,z-.019,w+.094,.054,.088,perfil)
   d.perfiles(x,y+.689,z+.012,w-.098,.751,.036,5,false,perfil)
  }
  // El lateral largo se lee en la foto del pórtico, antes del cierre.
  for(const s of [-1,1]){
   for(let i=0;i<5;i++){
    const z=-10.538+i*4.475
    b(s*8.245,u,z,.176,entre-.204,.425,ladrillo)
    b(s*8.229,u+.13,z+1.998,.146,1.424,2.065,perfil)
    b(s*8.317,u+.136,z+1.993,.042,1.308,1.945,cristal)
    if(d.detalle)b(s*8.354,u+.131,z+1.994,.047,1.355,.051,perfil)
   }
   for(const x of [1.949,5.937]){
    b(s*x,u,-13.202,2.574,1.489,.118,perfil)
    b(s*x,u,-13.284,2.438,1.351,.071,cristal)
   }
  }
 }
 // Terraza de césped con murete blanco y último nivel en L.
 const y=primera+entre*4
 b(-3.939,y+entre/2,-.078,8.477,entre-.194,25.516,ladrillo)
 b(3.472,y+entre/2,5.638,6.463,entre-.19,14.171,marfil)
 ventana(d,b,-3.694,y+1.559,12.714,6.16,2.512,0x344d5a,perfil,5)
 ventana(d,b,3.411,y+1.561,12.762,5.745,2.527,0x526878,perfil,5)
 b(4.244,y+.158,-7.465,7.784,.068,11.135,0x628742)
 for(const s of [-1,1]){
  b(4.228,y+.737,-7.486+5.597*s,7.991,1.188,.176,blanco)
  b(4.222+s*3.915,y+.734,-7.449,.152,1.184,11.213,blanco)
 }
 for(let i=0;i<4;i++)b(8.078,y+.725,-11.774+i*3.129,.243,1.171,.225,hueso)
 b(4.421,y+1.697,-1.49,4.861,2.571,.139,perfil)
 b(4.428,y+1.695,-1.577,4.736,2.402,.057,cristal)
 b(-3.965,ultima,-.048,8.651,.257,25.903,hueso)
 b(3.597,ultima,5.537,6.923,.255,14.729,hueso)
 // Acceso y árboles que se ven por delante de las losas de la obra.
 b(.49,2.963,11.142,3.302,2.564,1.528,claro)
 ventana(d,b,.461,2.939,11.972,2.994,2.48,0x394d59,perfil)
 b(.472,1.456,13.309,3.361,.472,2.893,hueso)
 for(let i=0;i<8;i++){
  const p=1.549-i*.144
  b(.467,p-.081,14.899+i*.31,3.357,.212,.331,claro)
  b(.468,p+.032,14.909+i*.31,3.416,.045,.342,marfil)
 }
 for(const s of [-1,1]){
  const x=.472+s*1.57
  d.viga(x,2.528,14.752,x,1.49,17.136,.035,acero)
  for(const j of [0,3,7])b(x,2.061-j*.144,14.889+j*.312,.046,.98,.049,acero)
 }
 d.adoquin(.439,19.654,3.625,4.594,0xaaa39a)
 for(const [x,z,h] of [[-5.315,16.352,9.278],[5.955,16.852,8.579]])d.arbol(x,z,h)
 fronda(d,-4.446,.764,18.93,5.429,.784,verde)
 fronda(d,5.344,.709,19.017,4.895,.74,oscuro)
 d.orientar()
}

const galeria='https://ddes.co/proyecto-arte57/'
export const rioCasas57=[
 {id:'riomar-arco-57',n:'Casa del arco de la 57',dir:'Carrera 57 · Entre 85-82 y 85-112 · Riomar',
  ...solar(-1739.1,-1199.7,-.578,1.078,26.181,[.293,9.734],6.23,14.816),pisosJuego:2,elevacion:-.086,
  fuente:galeria,dibujar:casaArco,alcance:'Arco, jardineras, cochera y jardín según dron · número 85-98 probable, fondo estimado'},
 {id:'riomar-palma-57',n:'Casa de la palma plateada',dir:'Carrera 57 #85-62 · Riomar',
  ...solar(-1703.7,-1180.6,-.523,-2.282,25.901,[-1.577,13.487],3.552,18.232),pisosJuego:1,elevacion:-.045,
  fuente:galeria,dibujar:casaPalma,alcance:'Cubierta, paño teja, jardín y estacionamiento según dron · ventanales y fondo estimados'},
 {id:'riomar-casa-grande-57',n:'Edificio Casa Grande',dir:'Carrera 57 #85-32 · Riomar',
  ...solar(-1683.2,-1171.6,-.523,1.214,27.473,[.353,12.572],ultima,16.65),pisosJuego:6,elevacion:-.151,
  fuente:'https://ddes.co/proyecto-casagrande/',dibujar:casaGrande,alcance:'Semisótano, seis losas y terraza según DDES · fachada terminada y acceso parciales'}
]
for(const q of rioCasas57)q.edificio.nombre=q.n
