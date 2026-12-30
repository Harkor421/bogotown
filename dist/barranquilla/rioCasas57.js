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

// La cota de cada forjado se estima de la foto del edificio terminado.
// El semisótano asoma bajo el primer par de balcones.
const primera=2.72,entre=3.18,azotea=primera+entre*6,ultima=azotea+.76
const arcilla=0x895e4e
function casaGrande(d){
 d.orientar(-1683.2,-1171.6,-.523)
 const b=(x,y,z,w,h,f,c)=>d.caja(x,y,z,w,h,f,0,c)
 const claro=0xcdbba9,negro=0x242425,bronce=0x503f38
 const lado=6.53,eje=.315,ala=5.86,mitad=(ala+eje)*.5,luz=ala-eje
 // Núcleo continuo detrás de las dos crujías. La terraza se abre al fondo.
 b(0,(ultima-.8)*.5,-.15,13.05,ultima+.8,4.462,arcilla)
 b(0,.884,-7.734,13.025,3.654,10.756,claro)
 b(-1.688,.812,6.827,9.691,3.689,9.653,bronce)
 d.bajoMarquesina(-1.78,1.241,11.686,9.48,2.564,.097,0x513f36)
 ventana(d,b,-.672,1.27,11.779,3.084,2.504,0x32413f,negro)
 d.cieloRaso(.047,2.525,12.351,12.922,.065,1.679,0xb19e83)
 b(4.8,1.232,3.571,3.203,2.715,.151,0x292e2b)
 d.perfiles(4.8,1.22,3.69,3.054,2.433,.053,22,false,negro)
 for(const s of [-1,1]){
  b(s*6.285,1.084,7.379,.473,3.224,10.619,arcilla)
  // Las jambas exteriores y el montante central enmarcan los seis tramos.
  b(s*(lado+ala)*.5,(ultima+primera)/2,7.627,lado-ala,ultima-primera,11.151,arcilla)
 }
 b(0,(ultima+primera)/2,7.61,eje*2,ultima-primera,11.228,arcilla)
 for(let j=0;j<6;j++){
  const y=primera+j*entre,u=y+entre*.5
  const fondoL=j===5?9.47:10.428,fondoR=j===5?9.521:10.631
  b(0,y,3.324,13.012,.293,17.409,0x948375)
  b(-3.26,u,-7.731,6.514,entre,10.742,arcilla)
  if(j<5)b(3.265,u,-7.727,6.516,entre,10.73,arcilla)
  else{
   b(3.254,y,-7.705,6.533,.293,10.765,marfil)
   b(3.201,y+.162,-7.724,6.357,.061,10.475,0x628742)
   b(3.257,y+.734,-13.036,6.521,1.207,.172,blanco)
   b(6.443,y+.734,-7.742,.156,1.207,10.621,blanco)
   b(.082,y+1.549,-7.741,.172,3.064,10.626,0xdeddd3)
   b(3.197,u,-2.418,4.861,2.571,.139,perfil)
   b(3.202,u,-2.507,4.736,2.402,.057,cristal)
  }
  for(const s of [-1,1]){
   const x=s*mitad,fondo=s<0?fondoL:fondoR
   // En la toma frontal las bandas alternan entre el plano del machón
   // y una segunda línea, recogida, con el mismo paso vertical.
   const z=j%2?12.116:13.095
   const frente=z-.078
   if(j||s>0){
    b(x,u,(fondo+2)/2,luz,entre-.133,fondo-2,bronce)
    ventana(d,b,x,u,fondo,luz-.322,2.752,j===3&&s>0?0x252d2e:0x354750,negro,5)
    if(d.detalle){
     // Unas hojas recogen cortinas y otras quedan en sombra.
     const t=j===3&&s>0?0:(j+(s<0?0:2))%4
     for(let k=0;k<t;k++){
      const l=x+(s<0?-1:1)*(1.93-k*1.29)
      b(l,u,fondo+.135,1.199,2.553,.029,j%3?0x645950:0x867768)
      d.perfiles(l,u,fondo+.154,1.155,2.544,.024,5,false,bronce)
     }
     d.cristalClaro(x,u,fondo+.189,luz-.451,2.579,.032,0x476265)
     for(let k=0;k<5;k++)b(x+(k-2)*1.268,u,fondo+.214,.052,2.712,.045,negro)
    }
   }else{
    // Cocina y cortinas inspiradas en la foto interior de DDES.
    b(x,u,6.402,luz,3.019,.157,hueso)
    b(x,y+.168,8.335,luz,.067,4.237,0xd1c8b9)
    b(-4.521,y+1.251,6.504,1.071,2.246,.074,0x9f8d77)
    b(-1.519,y+.634,6.884,2.164,.938,.788,0x9e9183)
    b(-1.519,y+1.111,6.824,2.241,.094,.845,marfil)
    b(-1.526,y+2.332,6.72,2.182,.681,.517,0xbfac99)
    b(-2.179,y+1.112,8.18,2.967,.109,.719,marfil)
    for(const p of [-3.472,-.945])b(p,y+.615,8.186,.408,.92,.624,0xb6a691)
    b(-2.634,y+3.029,8.663,.794,.116,.805,blanco)
    for(let k=0;k<5;k++)b(-5.79+k*1.346,u,fondo,.061,2.923,.081,negro)
    d.cristalClaro(x,u,fondo,luz-.121,2.859,.046,0x6c8485)
    if(d.detalle)for(let i=0;i<7;i++)b(-5.651+i*.088,u,fondo-.168,.101,2.745,.089+.037*(i%2),blanco)
   }
   b(x,y,(z+10.365)/2,luz,.283,z-10.365,0x897566)
   b(x,y+.051,z-.181,luz,.843,.368,arcilla)
   b(x,y+.493,z-.174,luz,.041,.392,claro)
   d.cristalClaro(x,y+.949,frente,luz-.056,.871,.046,0x557271)
   b(x,y+1.392,frente,luz,.051,.083,negro)
   if(d.detalle){
    for(let k=0;k<=4;k++)b(x+luz*(k/4-.5),y+.945,frente,.033,.923,.049,negro)
    d.cieloRaso(x,y+entre-.192,11.267,luz,.065,1.514,0x746051)
   }
   if(s<0){
    lateral(u)
   }else if(j<5){
    for(let i=0;i<3;i++){
     const z=-11.254+i*4.219
     b(s*6.54,u,z,.176,1.589,2.017,perfil)
     b(s*6.638,u,z,.046,1.467,1.899,cristal)
     if(d.detalle)b(s*6.672,u,z,.048,1.525,.057,perfil)
    }
   }
   if(j<5||s<0){
    b(x,u,-13.164,3.542,1.623,.148,perfil)
    b(x,u,-13.273,3.429,1.495,.078,cristal)
   }
  }
 }
 // El costado desde la casa de la palma combina paños verticales
 // blancos, ladrillo, pequeñas ventilaciones y una galería retirada.
 function lateral(y){
  function muro(a,bz,c){
   b(-6.561,y,(a+bz)*.5,.118,entre,bz-a,c)
  }
  muro(1.92,5.376,blanco)
  muro(-4.187,-1.673,blanco)
  muro(-8.376,-4.187,arcilla)
  muro(-13.123,-8.376,blanco)
  const vano=(z,w,h,t=0)=>{
   b(-6.647,y+t,z,.088,h,w,negro)
   b(-6.702,y+t,z,.037,h-.099,w-.099,0x324250)
   if(d.detalle&&w>.9)b(-6.731,y+t,z,.032,h,.048,negro)
  }
  vano(7.292,.686,.657,.021)
  vano(3.582,1.585,1.428)
  vano(-.143,1.434,1.475)
  vano(-2.794,.641,.598,-.351)
  vano(-6.347,2.36,2.331)
  vano(-10.65,1.003,1.655)
  b(-6.779,y-1.114,-6.331,.471,.829,3.391,arcilla)
  if(d.detalle){
   d.cristalClaro(-7.013,y-.407,-6.331,3.339,.573,.039,0x537273,-PI*.5)
   b(-7.037,y-.102,-6.331,.049,.056,3.328,negro)
   for(const z of [-7.89,-6.315,-4.771])b(-7.017,y-.399,z,.057,.603,.045,negro)
  }
 }
 // Remate corrido y caseta blanca, retrasada respecto al frente.
 b(0,ultima-.604,12.334,13.055,1.208,1.763,arcilla)
 b(0,azotea,4.592,13.046,.303,15.519,0xab9a8d)
 b(-3.254,azotea,-7.787,6.521,.295,10.746,0xab9a8d)
 b(-1.075,azotea+1.187,6.587,3.222,2.337,3.745,blanco)
 b(-1.075,azotea+2.39,6.587,3.368,.102,3.845,hueso)
 for(const z of [5.63,6.615])b(-2.703,azotea+1.459,z,.045,.356,.44,sombra)
 // El murete de césped de la terraza tiene dos cambios de sección.
 for(const z of [-10.781,-6.639])b(6.332,azotea-2.375,z,.241,1.277,.198,blanco)
 for(const x of [.459,5.875])b(x,azotea-2.274,-12.827,.24,1.445,.319,blanco)
 b(3.176,azotea-2.931,-12.831,6.043,.189,.299,0x547337)
 b(0,ultima+.029,13.086,13.167,.072,.291,hueso)
 // Paso peatonal al centro y pavimento vehicular lateral.
 d.adoquin(4.761,14.942,3.526,13.65,0xb0ada5)
 d.adoquin(-.632,16.839,2.392,9.972,0xd5c2ac)
 for(const s of [-1,1]){
  const x=s<0?-4.326:1.765,w=s<0?4.232:2.11
  b(x,.102,16.789,w,.426,6.716,0x926b53)
  b(x,.323,16.789,w-.156,.048,6.568,tonoTerreno)
  d.arbol(x,16.596,s<0?9.448:9.057,'copa')
  fronda(d,x,.685,19.924,w-.132,.684,s<0?verde:oscuro)
  if(d.detalle)for(let j=0;j<7;j++)d.mata(x+.23*cos(j*2.28),.307,14.283+j*.72,.63,j*1.22,verde)
 }
 d.orientar()
}
function tomaGrande(vista,nombre,u,h,v,inclinacion,campo,miraX=0,miraZ=13){
 const a=-.523,x=-1683.2,z=-1171.6
 return {vista,nombre,origen:[x,z],ojo:[x+u*cos(a)+v*sin(a),h,z-u*sin(a)+v*cos(a)],
  rumbo:-a+atan2(miraX-u,v-miraZ),inclinacion,campo}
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
  ...solar(-1683.2,-1171.6,-.523,1.214,27.473,[.353,12.572],ultima,13.06),pisosJuego:6,elevacion:-.444,
  perspectivas:[tomaGrande('fachada','Desde la carrera 57',1.58,23.762,54.72,.262,44),
   tomaGrande('balcones','Balcones de ladrillo',-8.33,12.864,29.252,-.163,55),
   tomaGrande('lateral','Costado junto a la palma',-28.08,19.275,24.989,.198,50,0,2.5),
   tomaGrande('terraza','Terraza superior',1.286,azotea-1.249,-3.085,.304,66,4.683,-10.113)],
  fuente:'https://ddes.co/proyecto-casagrande/',dibujar:casaGrande,alcance:'Frente terminado, balcones y terraza según DDES · altura, ingreso bajo los árboles e interior estimados'}
]
for(const q of rioCasas57)q.edificio.nombre=q.n
