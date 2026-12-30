// Referencias y límites en source/barranquilla/norte/rioNati.md.
// Plantas de © colaboradores de OpenStreetMap, ODbL.
const {sin,cos,atan2}=Math
const nati=[-1694,-1115.4,2.616], arcos=[-1608.8,-1230.6,-.388],
 banda=[-1771.2,-1219.8,-.638], azotea=[-1734.6,-1237.5,2.495]
const tiza=0xf1f0eb,niebla=0xd9dad7,cuarzo=0xc6c3bf,aluminio=0xc3c8c9,
 crema=0xe2d9bd,arena=0xcabfa5,marfil=0xeae3d4,gris=0x878583,
 grafito=0x30343a,sombra=0x29373e,ahumado=0x354851,vidrio=0x57767d,
 ceniza=0x999d99,piso=0xcbb8a3,cafe=0x58382d,laurel=0x3e633a,lima=0x779541

function entorno(d,q){
 d.orientar(...q)
 const c=(x,y,z,w,h,f,t,a=0)=>d.caja(x,y,z,w,h,f,a,t)
 function vano(x,y,z,w,h,t,n=3,marco=aluminio){
  c(x,y,z,w,h,.126,marco)
  c(x,y,z+.079,w-.119,h-.11,.067,t)
  if(!d.detalle)return
  d.perfiles(x,y,z+.124,w-.06,h-.067,.035,n,false,marco)
  c(x,y-h*.5,z+.053,w+.135,.061,.273,marco)
  c(x,y+h*.42,z+.116,w-.131,.053,.021,0x8fabae)
 }
 function lateral(x,z,w,y,h,t){
  const s=Math.sign(x)
  c(x,y,z,.129,h,w,grafito)
  c(x+s*.076,y,z,.058,h-.12,w-.13,t)
  if(d.detalle){
   c(x+s*.101,y,z,.042,h-.06,.059,niebla)
   c(x+s*.041,y-h*.5,z,.233,.067,w+.144,niebla)
  }
 }
 function puerta(x,z,w,t=cafe){
  c(x,1.713,z,w,2.326,.157,grafito)
  c(x,1.704,z+.094,w-.16,2.27,.087,t)
  if(!d.detalle)return
  for(let k=1;k<8;k++)c(x,.621+k*.264,z+.139,w-.157,.016,.013,grafito)
  c(x+.342*w,1.616,z+.215,.078,.713,.063,aluminio)
 }
 function seto(x,z,w,y,t=laurel){
  c(x,y-.285,z,w,.413,.567,cuarzo)
  d.esfera(x,y,z,w*.509,.389,.39,t)
  if(!d.detalle)return
  for(let i=0;i<Math.ceil(w*2);i++){
   const u=x-w*.47+.47*i
   d.esfera(u,y+.115+.063*sin(i*21),z+.072*cos(i),.331,.31,.351,i%3?t:lima)
   if(i%2===0)d.mata(u,y-.184,z+.221,.564+.149*cos(i),i*7,lima)
  }
 }
 function equipo(x,y,z){
  c(x,y+.076,z,1.157,.152,.819,gris)
  c(x,y+.499,z,1.097,.73,.654,niebla)
  d.viga(x-.112,y+.479,z+.332,x-.112,y+.479,z+.374,.291,gris)
  if(d.detalle){
   d.viga(x-.112,y+.479,z+.38,x-.112,y+.479,z+.411,.233,grafito)
   d.viga(x-.112,y+.479,z+.414,x-.112,y+.479,z+.435,.071,aluminio)
   for(let k=-3;k<=3;k++)c(x-.112,y+.479+k*.058,z+.439,.476,.022,.021,aluminio)
  }
 }
 function arbol(x,z,h,t){
  const [X,Z,a]=q
  d.orientar()
  d.arbol(X+x*cos(a)+z*sin(a),Z-x*sin(a)+z*cos(a),h,t)
  d.orientar(...q)
 }
 return {c,vano,lateral,puerta,seto,equipo,arbol}
}

// El último piso y la azotea se ven desde la obra de la acera de enfrente.
// Las divisiones inferiores prolongan el ritmo observado en ese remate.
function remate(d){
 const {c,vano,lateral,equipo,puerta,seto,arbol}=entorno(d,nati)
 c(-.048,7.249,-1.014,25.623,15.401,18.553,crema)
 c(.777,8.937,8.959,3.291,12.947,2.692,arena)
 c(.769,9.035,10.149,2.977,13.091,.523,crema)
 c(-.047,15.136,-.022,25.883,.483,20.887,crema)
 c(-.031,15.516,-.08,25.858,.207,20.836,marfil)
 c(.132,15.641,-.136,25.15,.08,20.138,0xa2a09b)

 for(let j=0;j<5;j++){
  const y=.314+2.919*j
  if(j>0){
   c(-.057,y+.012,9.147,25.825,.241,2.668,marfil)
   for(const [x,w] of [[-7.005,11.319],[7.621,10.187]]){
    c(x,y+.19,10.341,w,.245,.138,marfil)
    for(const h of [.418,.712,1.046])c(x,y+h,10.312,w,.054,.056,tiza)
    if(d.detalle)for(let j=0;j<=7;j++)c(x+w*(j/7-.5),y+.639,10.318,.045,.873,.049,tiza)
   }
  }
  for(const x of [-10.647,-4.473,5.126,10.334]){
   const t=(j%3===0)?sombra:ahumado
   if(j||x<0) vano(x,y+1.388,8.295,3.623,2.368,t,3,arena)
   c(x,y+1.352,-10.315,2.912,1.404,.142,t)
  }
  for(const x of [-7.733,7.885]){
   c(x,y+1.417,9.25,1.975,2.968,2.061,marfil)
   if(j){
    c(x,y+1.64,10.319,1.415,.894,.125,ceniza)
    if(d.detalle)d.perfiles(x,y+1.64,10.414,1.267,.815,.089,8,true,niebla)
   }
  }
  for(const s of [-1,1]){
   c(12.584*s,y+1.432,9.2,.404,2.98,2.358,crema)
   for(const z of [-7.137,-1.92,4.226])lateral(s<0?-12.872:12.79,z,1.287,y+1.53,1.204,ahumado)
  }
 }
 // Cuarto de máquinas y caseta menor.
 c(.488,16.969,.953,5.615,2.842,7.303,crema)
 c(.454,18.406,.977,5.922,.238,7.649,marfil)
 c(-6.66,16.692,1.414,2.993,2.225,3.52,niebla)
 c(-6.675,17.838,1.397,3.195,.143,3.795,cuarzo)
 equipo(5.879,15.692,-4.062)
 equipo(7.523,15.692,-4.062)
 // La silueta de la antena se reconoce en la foto. Las diagonales
 // solo se distinguen en la vista cercana.
 const cx=-5.468,cz=-1.782
 for(const a of [-1,1])for(const b of [-1,1]){
  c(cx+a*.618,20.083,cz+b*.618,.073,8.834,.073,grafito)
  if(!d.detalle)continue
  for(let k=0;k<5;k++){
   const y=15.754+k*1.708
   d.viga(cx+a*.618,y,cz+b*.618,cx-a*.618,y+1.708,cz+b*.618,.027,gris)
   if(a===1)d.viga(cx+b*.618,y,cz+a*.618,cx+b*.618,y+1.708,cz-a*.618,.026,gris)
  }
 }
 for(const y of [18.514,22.26,23.824])for(const s of [-1,1]){
  c(cx+s*.709,y,cz,.082,.105,1.665,gris)
  c(cx,y,cz+s*.709,1.595,.105,.083,gris)
 }
 for(const s of [-1,1]){
  c(cx+1.092*s,23.806,cz-.058,.213,1.345,.272,cuarzo)
  c(cx+.943*s,23.863,cz-.048,.739,.14,.075,gris)
 }
 c(cx,24.462,cz,.047,2.33,.048,gris)
 c(1.239,1.725,8.399,5.48,2.556,.241,arena)
 vano(2.7,1.635,8.566,2.043,2.343,vidrio,2,aluminio)
 puerta(.095,8.535,2.395,cafe)
 c(7.528,1.598,10.123,9.774,2.673,.205,grafito)
 d.verja(7.535,1.58,10.254,9.643,2.646,.052,0,ceniza)
 for(const x of [-2.1,2.421])c(x,1.669,12.646,.24,3.18,.293,marfil)
 c(.125,3.066,11.586,5.697,.329,3.83,crema)
 d.adoquin(.152,15.728,4.413,14.758,piso)
 d.adoquin(7.465,16.473,9.915,12.609,cuarzo)
 d.adoquin(-11.391,15.176,16.028,1.882,cuarzo)
 for(const x of [-11.416,-6.92,-3.975]){
  arbol(x,18.214,x===-6.92?6.12:7.131,x===-6.92?'copa':'palma')
 }
 arbol(13.231,16.137,5.738,'copa')
 arbol(-16.703,4.412,7.032,'palma')
 seto(-7.718,21.076,9.984,.527)
 seto(13.738,21.148,2.213,.682)
 d.orientar()
}

// Dos vanos con medio punto en la cara que da a la 58.
// La entrada lateral tiene como referencia la placa de la calle 85.
function dobles(d){
 const {c,vano,lateral,puerta,seto,equipo,arbol}=entorno(d,arcos)
 c(.042,2.751,-.904,23.197,6.066,13.84,tiza)
 c(.01,4.598,6.967,23.203,3.073,2.011,tiza)
 c(.035,3.15,7.047,23.404,.215,2.327,niebla)
 c(.052,5.968,.103,23.42,.291,15.852,niebla)
 c(.029,6.251,7.941,23.302,.37,.147,tiza)
 c(.031,6.263,-7.771,23.266,.373,.154,tiza)
 for(let s of [-1,1])c(11.512*s,6.263,.046,.138,.379,15.71,tiza)
 for(const x of [-5.265,3.14]){
  for(const [r,z,t] of [[1.315,7.974,niebla],[1.143,8.099,sombra],[1.082,8.146,ahumado]]){
   d.viga(x,4.997,z-.024,x,4.997,z+.113,r,t)
   c(x,4.321,z+.042,r*2,1.354,.137,t)
  }
  c(x,3.654,8.187,2.644,.085,.338,tiza)
  if(!d.detalle)continue
  for(let i=-2;i<=2;i++){
   const h=1.296+Math.sqrt(1.176-i*i*.127)
   c(x+i*.357,3.688+h/2,8.293,.058,h,.058,niebla)
  }
  for(const [y,w] of [[4.101,2.181],[4.571,2.188],[5.017,2.142],[5.452,1.994],[5.848,1.44]])
   c(x,y,8.284,w,.059,.051,niebla)
 }
 for(const x of [-7.986,4.579,9.125]){
  vano(x,1.704,6.063,3.66,2.243,vidrio,3,niebla)
  for(const y of [1.732,4.611]) c(x,y,-7.847,2.482,1.466,.147,vidrio)
 }
 for(const x of [-11.231,-3.098,7.194,11.202])c(x,1.478,7.708,.411,3.25,.392,tiza)
 puerta(-1.242,6.105,2.347)
 c(-.973,.374,7.457,5.151,.231,3.148,piso)
 for(let i=0;i<3;i++)c(-.989,.133-i*.102,9.224+i*.398,5.161,.312,.448,cuarzo)
 for(const z of [-5.38,-1.945,2.165,5.744])for(const y of [1.798,4.732]){
  lateral(-11.58,z,1.911,y,1.298,vidrio)
  lateral(11.682,z,2.059,y,1.416,vidrio)
 }
 c(11.843,1.403,.519,.148,2.688,5.833,cafe)
 if(d.detalle)for(let i=0;i<13;i++)c(11.954,1.446,-2.216+i*.449,.112,2.526,.141,0x795037)
 d.adoquin(16.064,.51,8.531,5.88,piso)
 c(14.167,3.118,.611,4.872,.224,6.38,tiza)
 c(15.699,1.577,-2.35,.243,3.187,.293,marfil)
 for(const z of [-3.697,1.038,4.336])c(-.194,6.164,z,22.216,.067,.099,aluminio)
 equipo(-.721,6.122,-2.625)
 equipo(1.224,6.122,-2.625)
 c(-7.834,6.38,.817,3.76,.535,3.633,tiza)
 // El murete y los pilares dejan hueco hacia el garaje de la 85.
 for(const [x,w] of [[-7.355,8.712],[6.313,10.983]]){
  c(x,.369,16.333,w,.519,.245,0xb48374)
  c(x,.637,16.339,w,.074,.348,tiza)
  d.verja(x,1.207,16.345,w,1.107,.042,0,grafito)
 }
 for(const x of [-11.429,-3.138,.894,11.548]) c(x,.899,16.325,.426,1.802,.398,tiza)
 d.adoquin(-1.113,14.885,3.556,9.588,piso)
 seto(-7.78,14.466,7.656,.87)
 seto(5.78,14.723,6.131,.674)
 arbol(-10.085,13.042,7.584,'palma')
 arbol(9.311,17.078,7.863,'palma')
 arbol(14.428,-4.136,5.136,'copa')
 d.orientar()
}

// Segunda casa desde el arco hacia la calle 86, con la planta en T.
function franja(d){
 const {c,vano,lateral,equipo,puerta,seto,arbol}=entorno(d,banda)
 c(.046,2.764,-2.538,14.585,6.067,7.493,tiza)
 c(.907,2.764,3.666,7.428,6.067,5.247,tiza)
 c(.913,3.151,6.251,8.115,.287,.69,0xc7c3b8)
 c(.062,5.852,-2.529,14.741,.269,7.663,niebla)
 c(.908,5.879,3.779,7.612,.295,5.283,niebla)
 c(.851,6.175,6.314,7.643,.458,.192,tiza)
 for(const x of [-2.791,4.647])c(x,6.156,3.677,.144,.475,5.282,tiza)
 for(const x of [-7.248,7.313])c(x,6.159,-2.506,.147,.473,7.52,tiza)
 c(.12,6.156,-6.264,14.72,.46,.157,tiza)
 c(.882,4.654,6.327,6.045,1.718,.196,grafito)
 vano(.877,4.659,6.456,5.734,1.498,ahumado,5,grafito)
 c(.866,5.642,6.589,6.392,.179,.726,tiza)
 vano(-5.007,4.624,1.267,3.247,1.502,vidrio,3,gris)
 vano(6.033,4.689,1.259,1.849,1.301,vidrio,2,gris)
 for(const y of [1.738,4.696]){
  for(const s of [-1,1])for(const z of [-4.714,-1.883])lateral(7.342*s,z,1.68,y,1.51,vidrio)
  for(let i=0;i<4;i++) c(-5.327+i*3.566,y,-6.316,2.3,1.473,.185,ahumado)
 }
 c(2.119,6.145,-3.145,5.536,.418,3.968,cuarzo)
 c(-1.663,6.274,-3.91,1.813,.584,1.717,arena)
 equipo(-4.993,6.027,-.017)
 equipo(-3.389,6.027,-.017)
 puerta(-1.41,6.364,1.656)
 vano(1.873,1.811,6.38,3.791,2.241,vidrio,3,gris)
 c(-5.297,1.668,1.397,4.029,2.684,.21,grafito)
 if(d.detalle)d.perfiles(-5.287,1.651,1.556,3.863,2.54,.112,8,true,ceniza)
 c(-5.162,3.127,4.34,4.719,.248,6.658,niebla)
 c(-7.236,1.57,7.209,.236,3.178,.249,tiza)
 d.adoquin(-5.495,10.608,4.015,18.379,cuarzo)
 d.adoquin(-1.357,13.241,1.603,13.043,piso)
 d.adoquin(2.267,16.374,7.158,1.556,cuarzo)
 arbol(6.465,12.924,7.465,'copa')
 arbol(-7.997,16.438,5.05,'copa')
 arbol(3.948,17.493,3.436,'copa')
 seto(3.69,14.851,7.882,.766)
 seto(3.986,9.021,2.886,.695)
 if(d.detalle){
  for(let i=0;i<13;i++)d.esfera(1.458+.178*i,1.092+.047*sin(i*2),14.843+.185*sin(i),.111,.091,.109,0xede6cf)
 }
 d.orientar()
}

// Peto con franjas verdiazules por el fondo de la casa de la 57.
// La planta pequeña delante del acceso sigue en el inventario genérico.
function celeste(d){
 const {c,vano,lateral,equipo,seto,puerta,arbol}=entorno(d,azotea)
 const franja=0x67c5c6
 c(-.097,2.626,-.024,17.571,6.451,26.997,marfil)
 c(-.065,5.943,-.037,17.934,.237,27.365,tiza)
 for(const x of [-8.921,8.746])c(x,6.291,-.124,.178,.54,27.309,tiza)
 for(const z of [-13.579,13.513])c(-.051,6.297,z,17.773,.553,.15,tiza)
 c(.188,6.138,1.267,5.204,.178,9.258,ceniza)
 c(.418,6.259,-8.31,12.57,.426,4.442,niebla)
 c(.919,6.469,-9.849,11.287,.167,1.633,franja)
 c(-8.362,6.18,9.092,.708,.32,4.324,franja)
 c(7.817,6.208,-3.62,1.024,.319,5.175,franja)
 c(-5.724,6.612,5.897,4.106,1.16,4.05,tiza)
 c(-5.678,7.241,5.881,4.373,.14,4.36,cuarzo)
 for(const z of [-4.236,-.971,2.713])equipo(5.712,6.087,z)
 c(.059,4.707,-13.592,14.083,1.788,.168,cuarzo)
 for(const x of [-5.445,-2.558,.463,3.388,6.382])c(x,4.685,-13.704,2.461,1.398,.102,ahumado)
 c(.188,5.723,-13.898,15.277,.174,1.123,tiza)
 for(const s of [-1,1]){
  for(const z of [-9.97,-5.28,-.34,4.697,9.09])for(const y of [1.574,4.538]){
   lateral(s<0?-8.891:8.706,z,2.886,y,1.293,vidrio)
  }
  vano(5.074*s,4.62,13.537,5.741,1.648,vidrio,5,niebla)
 }
 c(-.029,4.722,13.593,3.365,2.189,.228,niebla)
 vano(.123,4.647,13.718,2.262,1.589,ahumado,2,grafito)
 vano(5.112,1.688,13.554,5.263,2.364,vidrio,3,niebla)
 puerta(1.477,13.631,1.739,0x8a5141)
 c(-5.13,1.541,13.583,5.762,2.685,.21,grafito)
 d.verja(-5.176,1.513,13.756,5.694,2.685,.061,0,ceniza)
 c(-5.143,2.968,14.81,6.174,.263,2.481,tiza)
 d.adoquin(-5.224,19.243,5.631,11.487,piso)
 d.adoquin(2.226,19.139,1.638,11.04,piso)
 seto(6.217,20.329,5.237,.574)
 arbol(7.298,18.049,5.636,'palma')
 arbol(-8.312,21.756,4.93,'copa')
 d.orientar()
}

const g='https://ddes.co/proyecto-casagrande/',f='https://ddes.co/proyecto-arte57/'
function destino(id,n,dir,Q,calle,mira,elevacion,h,ancho,dibujar,dron,alcance,fuente){
 const [X,Z,A]=Q
 const pos=(u,v)=>[X+u*cos(A)+v*sin(A),Z-u*sin(A)+v*cos(A)]
 const [x,z]=pos(...calle),[u,v]=pos(...mira)
 function vista(vista,nombre,i,j,y,r,s,inclinacion,campo){
  const [m,l]=pos(i,j),[k,o]=pos(r,s)
  return {vista,nombre,origen:[X,Z],ojo:[m,y,l],rumbo:atan2(k-m,l-o),inclinacion,campo}
 }
 return {id:'riomar-'+id,n,dir:dir+' · Riomar',x,z,a:atan2(u-x,z-v),radio:135,elevacion,
  pisosJuego:Q===nati?5:2,alturaJuego:h,ocultar:[[X,Z]],dibujar,
  edificio:{x:X,z:Z,h,ancho,encuadre:.503,nombre:n},
  perspectivas:[
   vista('costado','Vista lateral elevada',...dron),
   vista('cubierta','Vista de la azotea',
    -.99,calle[1]+2.424,h+15.236,0,-.016,.492,53)
  ],alcance,fuente}
}
export const rioNati=[
 destino('nati','Edificio Nati','Carrera 57 #85-25',nati,[1.716,27.118],[1.036,9.721],-.346,15.62,25.9,remate,
  [-8.398,35.34,19.64,-1.375,8.41,.159,46],
  'Remate crema, barandas, bandas de vidrio y antena desde Casa Grande. Cinco pisos según registro secundario. Balcones inferiores y acceso aproximados.',g),
 destino('dos-arcos-58','Casa de los dos arcos','Calle 85 #58-17',arcos,[.485,24.438],[-.778,8.02],-.165,6.44,23.548,dobles,
  [-6.027,27.005,10.342,-2.37,7.981,.275,45],
  'Dos huecos arqueados hacia la carrera 58. Esquina probable según las vistas de obra. Entrada de la 85, lindero y jardín estimados.',g),
 destino('franja-57','Casa de la franja oscura','Carrera 57 · cerca de 85-138',banda,[-1.18,23.83],[.667,6.263],-.153,6.39,14.804,franja,
  [6.238,24.808,11.174,.775,5.335,.264,41],
  'En dos ángulos del vuelo se aprecia la ventana negra en el paño saliente, la cubierta plana y el árbol vecino. Planta baja estimada.',f),
 destino('azotea-celeste-58','Azotea de las franjas celestes','Carrera 58 · entre las calles 85 y 86',azotea,[-4.553,29.599],[-3.503,13.591],-.163,6.57,18.21,celeste,
  [2.873,-23.852,15.288,-.263,-8.721,.581,53],
  'Se reconocen franjas verdiazules sobre la cubierta por detrás de las casas de la carrera 57. Dos plantas estimadas. El frente a la 58 requiere foto.',f)
]
