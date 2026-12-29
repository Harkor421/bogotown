// Calle 104 de Villa Santos. Las casas se comparan con la fotografía
// tomada desde Caminos de Alcázar. Ver norte/villaVecinas100.md.
const {atan2,PI}=Math
const cal=0xf4f3ee,yeso=0xe8e7e3,perla=0xb8baba,aluminio=0xc9cdcd,
 crema=0xeae0cf,hueso=0xf1e8d9,barro=0xb26545,bronce=0x80654d,
 granito=0x90877d,sombra=0x494543,antracita=0x353b3d,acero=0x818688,
 celeste=0x4d94a6,vidrio=0x4c6570,oscuro=0x363838
const alcazar=[-3899.7,-1315.6,4.299],terraza=[-3933.4,-1335.1,1.154],
 piedra=[-3928.3,-1350.9,1.153]

function taller(d,origen){
 d.orientar(...origen)
 const b=(x,y,z,w,h,l,c,a=0)=>d.caja(x,y,z,w,h,l,a,c)
 function vano(x,y,z,w,h,c=vidrio,n=2){
  b(x,y,z,w+.142,h+.157,.134,cal)
  b(x,y,z+.078,w,h,.077,c)
  if(!d.detalle)return
  b(x,y-.5*h-.078,z+.035,w+.187,.083,.216,perla)
  for(let i=1;i<n;i++)b(x+w*(i/n-.5),y,z+.134,.036,h,.043,yeso)
 }
 function baranda(x,y,z,w,c=acero){
  b(x,y+1.019,z,w,.062,.066,c)
  const n=Math.ceil(w/1.592)
  for(let i=0;i<=n;i++)b(x+(w-.032)*(i/n-.5),y+.512,z,.034,1.034,.044,c)
  if(d.detalle)for(let j=1;j<=4;j++)b(x,y+.205*j,z,w,.024,.033,c)
 }
 function verja(x,z,w,c=antracita){
  b(x,.612,z,w,1.207,.211,granito)
  for(const s of [-1,1])b(x+s*(w-.179)*.5,1.833,z,.239,2.779,.382,cal)
  for(const h of [1.175,2.195,3.031])b(x,h,z,w,.084,.074,c)
  const n=Math.ceil(w/(d.detalle ? .144 : .317))
  for(let j=1;j<n;j++)b(x+w*(j/n-.5),2.079,z,.036,1.932,.056,c)
 }
 function retorno(x0,z0,w,l){
  for(const s of [-1,1]){
   for(let j=0;j<2;j++){
    const y=2.665+j*3.016
    for(const u of [-.297,.025,.312]){
     if(s>0)b(x0+u*w,y,z0-l*.5-.071,1.876,1.37,.113,vidrio)
     b(x0+s*(w*.5+.026),y,z0+u*l,1.668,1.305,.134,vidrio,PI/2)
    }
   }
  }
 }
 return {b,vano,baranda,verja,retorno}
}

// En la segunda planta se distingue el paso de las correderas al
// balcón, con antepecho bajo, cuatro barras metálicas y dos sillas.
function sala(d,b,y){
 b(2.817,y+1.343,1.028,5.558,2.808,.212,crema)
 for(const x of [.119,5.47])b(x,y+1.337,3.424,.193,2.733,4.91,hueso)
 b(2.795,y+.041,3.411,5.283,.158,4.705,0xdfd4c2)
 for(const x of [1.011,4.964]){
  b(x,y+1.296,5.555,x>4?.896:1.881,2.565,.165,hueso)
 }
 b(3.286,y+2.57,5.582,3.415,.25,.211,cal)
 for(const x of [1.894,3.202,4.566])b(x,y+1.242,5.609,.055,2.437,.083,aluminio)
 for(const h of [.147,2.391])b(3.208,y+h,5.635,2.785,.072,.106,aluminio)
 b(4.533,y+1.265,5.335,.444,2.343,.194,0xc2c6a8)
 b(2.836,y+.621,1.429,3.466,1.107,.716,0x835640)
 b(2.836,y+1.192,1.447,3.546,.116,.801,granito)
 b(4.221,y+.844,3.429,1.46,.067,.928,0xb1b8b0)
 for(const s of [-1,1]){
  b(4.219+.545*s,y+.468,3.429,.081,.721,.663,yeso)
  b(1.101,y+.572,3.263+.875*s,.831,.938,.156,antracita)
 }
 b(.871,y+.531,3.263,.271,1.003,1.921,antracita)
 b(1.129,y+.418,3.263,.8,.496,1.747,antracita)
 if(!d.detalle)return
 for(let k=0;k<2;k++){
  const x=2.747+k*1.007
  b(x,y+2.429,1.941,.026,.596,.023,oscuro)
  d.tronco(x,y+2.086,1.941,.067,.136,.264,oscuro)
  d.tronco(x,y+1.954,1.941,.102,.103,.027,0xffdda6)
 }
 for(const x of [1.203,1.779]){
  b(x,y+.532,7.09,.473,.069,.466,cal)
  b(x,y+.596,7.296,.481,.121,.062,yeso)
  for(let i=0;i<7;i++){
   const u=i-3,h=.983-.008*u*u,z=7.323-.006*u*u
   b(x+u*.07,y+(h+.624)*.5,z,.042,h-.615,.051,cal)
   b(x+u*.07,y+h,z,.077,.078,.068,yeso)
  }
  for(const s of [-1,1]){
   b(x+.232*s,y+.704,7.099,.046,.043,.455,cal)
   b(x+.222*s,y+.536,6.887,.052,.372,.054,cal)
   for(const f of [-1,1])b(x+.197*s,y+.318,7.107+.195*f,.055,.415,.052,cal)
  }
 }
}

function caminos(d){
 const {b,vano,baranda}=taller(d,alcazar)
 // Los anuncios describen pocas unidades, ascensor y terraza.
 // La planta baja de calle y la repetición del balcón se estiman.
 b(0,.551,-.423,12.441,5.122,14.633,yeso)
 b(0,8.838,-3.349,12.435,11.652,8.997,crema)
 b(-3.072,8.833,3.506,6.295,11.642,4.779,crema)
 b(.013,1.193,6.908,11.284,2.614,.072,sombra)
 vano(-1.372,1.227,7.003,2.446,2.517,vidrio,3)
 for(const [x,w] of [[-4.679,2.978],[2.908,5.286]]){
  b(x,1.217,6.991,w,2.518,.147,antracita)
  for(let j=0;j<(d.detalle?17:8);j++)b(x,.1+j*(d.detalle ? .141 : .303),7.072,w-.063,.077,.07,acero)
 }
 for(const x of [-5.944,-3.018,.051,5.807])b(x,.776,7.016,.395,4.872,.639,cal)
 b(-1.404,2.731,7.672,3.171,.221,1.84,cal)
 b(-1.419,-.827,8.039,2.719,1.646,2.288,perla)
 for(let i=0;i<3;i++)b(-1.419,-.718,9.349+i*.372,2.778,1.232-i*.249,.394,granito)
 for(let j=0;j<4;j++){
  const y=3.026+j*2.916
  b(0,y,-.04,12.548,.247,15.675,cal)
  if(j===0)sala(d,b,y)
  else{
   b(3.056,y+1.482,3.321,6.245,2.861,4.411,crema)
   vano(3.218,y+1.294,5.568,2.708,2.193,vidrio,2)
  }
  vano(-3.157,y+1.292,5.935,3.043,2.283,vidrio,3)
  for(const x of [-3.132,3.167]){
   b(x,y+.203,7.692,5.688,.263,.174,cal)
   baranda(x,y+.258,7.684,5.509,acero)
  }
  for(const x of [-6.057,.047,5.946])b(x,y+1.474,6.604,.355,2.934,2.364,yeso)
  for(const s of [-1,1]){
   for(const z of [-5.538,-2.113,.662,3.671]){
    b(s*6.237,y+1.648,z,1.325,1.124,.121,vidrio,PI/2)
    if(d.detalle)b(s*6.313,y+1.64,z,.047,1.131,.046,aluminio,PI/2)
   }
   for(const u of [1.209,4.346]){
    b(s*u,y+1.672,-7.916,1.619,1.332,.165,vidrio)
    if(d.detalle)b(s*u,y+1.677,-8.015,.061,1.352,.056,aluminio)
   }
  }
 }
 b(0,14.707,-.069,12.833,.28,15.945,cal)
 for(const z of [-7.713,7.603])b(0,15.226,z,12.554,.91,.198,cal)
 for(const x of [-6.174,6.174])b(x,15.223,-.039,.191,.921,15.426,cal)
 b(.522,15.931,-2.748,4.162,2.355,5.648,crema)
 b(.522,17.192,-2.748,4.464,.17,5.892,yeso)
 d.orientar()
}

// Retorno de planta en L. En la junta entre los dos planos se ve un
// listón vertical de tono arena. La cubierta tiene un antepecho azul.
function casaTerraza(d){
 const {b,vano,baranda,verja,retorno}=taller(d,terraza)
 b(0,2.777,-2.003,13.749,8.843,12.233,cal)
 b(4.157,2.869,6.131,5.516,8.824,4.158,yeso)
 retorno(0,-2.003,13.749,12.233)
 for(const [x,z,w] of [[-2.741,4.107,8.287],[4.156,8.211,5.61]]){
  b(x,3.936,z+.188,w,.392,.589,cal)
  b(x,7.148,z+.364,w,.369,.99,cal)
  b(x,7.535,z+.505,w,.53,.263,cal)
  baranda(x,7.714,z+.522,w-.158,aluminio)
 }
 // Bajo los árboles se alcanza a ver el portón y la reja del jardín.
 b(-4.792,2.287,4.164,3.595,2.619,.183,0x80533a)
 b(-4.784,2.249,4.275,3.394,2.482,.097,0xbbb7ae)
 if(d.detalle)for(let j=0;j<13;j++)b(-4.784,1.107+.182*j,4.353,3.364,.041,.095,yeso)
 vano(-.584,2.495,4.161,2.943,2.329,vidrio,3)
 vano(4.571,2.646,8.26,3.23,2.137,vidrio,3)
 vano(-3.472,5.467,4.144,2.914,2.06,celeste)
 vano(.434,5.794,4.186,1.267,1.045,vidrio)
 vano(3.901,5.675,8.264,3.155,1.973,celeste,3)
 baranda(-3.569,4.119,4.545,4.611,acero)
 b(1.548,6.926,8.239,.979,5.755,.272,0xc0a483)
 if(d.detalle)for(let i=0;i<23;i++)b(1.565,4.267+i*.239,8.382,.926,.023,.086,0xa3876e)
 // Terraza superior con tres respiraderos y huecos de distinto ancho.
 b(-2.736,8.533,1.667,8.311,2.639,4.9,yeso)
 b(4.207,8.374,3.489,5.435,2.461,7.16,cal)
 b(-2.736,9.859,1.78,8.634,.265,5.397,cal)
 b(4.206,9.683,3.491,5.607,.275,7.683,cal)
 b(-2.732,10.051,4.412,8.599,.092,.147,granito)
 for(const x of [-5.862,-4.361,-3.134])b(x,9.362,4.153,.673,.329,.122,oscuro)
 vano(-1.532,8.786,4.186,1.371,1.269,antracita,2)
 for(const x of [2.676,4.58,5.571])vano(x,8.527,7.107,.638,1.389,vidrio,1)
 b(4.344,8.134,8.787,4.476,.252,.121,0x5c9cbe)
 b(-4.469,.147,8.723,4.396,1.548,9.336,barro)
 b(-4.461,.362,14.375,4.425,1.207,2.368,barro)
 b(-.957,.413,14.722,2.384,1.172,2.912,0x788852)
 b(-.697,.225,10.984,2.641,1.42,4.551,0x75865c)
 for(const [x,w] of [[-4.371,4.281],[-1.351,1.788],[2.916,6.327]]){
  verja(x,13.097,w,antracita)
  if(x>-1.4)b(x,3.157,13.094,w+.18,.208,.521,cal)
 }
 b(5.804,.414,10.993,2.188,1.254,4.31,granito)
 if(d.detalle){
  for(let j=0;j<7;j++)b(-6.387+.647*j,.912,8.721,.021,.041,8.551,0x87533e)
  for(let i=0;i<11;i++)b(-4.45,.912,4.476+.823*i,4.142,.04,.023,0x92543d)
 }
 for(const x of [2.434,3.311,4.174])d.esfera(x,2.318,12.419,.659,1.292,.719,0x476c36)
 b(-2.794,1.924,4.41,.269,3.237,.564,0xbeb7a9)
 // Copa redondeada sobre el límite del predio, sin llevarla a la calzada.
 d.tronco(-.911,2.763,15.266,.153,.21,4.869,0x6d5c49)
 for(const s of [-1,1])d.viga(-.919,2.831,15.267,-.92+s*1.243,4.662,15.298,.119,0x675543)
 d.esfera(-.978,4.897,15.298,3.279,2.324,2.213,0x47642b)
 if(d.detalle)for(let j=0;j<12;j++){
  const a=j*PI/6
  d.esfera(-.991+2.615*Math.cos(a),4.765+.363*(j%3),15.27+1.422*Math.sin(a),
   1.083,1.292,1.071,j%2 ? 0x456326 : 0x537730)
 }
 d.orientar()
}

// El extremo con tejas entra solo en el borde del encuadre. Se conserva
// su silueta sin extender la galería a la siguiente parcela de la calle.
function casaPiedra(d){
 const {b,vano,baranda,verja,retorno}=taller(d,piedra)
 b(0,2.586,-.121,15.068,8.625,12.566,yeso)
 retorno(0,-.121,15.068,12.566)
 for(const x of [-4.648,4.613]){
  vano(x,2.576,6.21,3.594,2.469,vidrio,4)
  vano(x,5.441,6.218,3.228,2.231,celeste,3)
  b(x,4.066,6.399,4.304,.317,.659,cal)
  b(x,7.024,6.586,5.773,.351,1.157,cal)
  b(x,7.691,7.043,5.716,1.091,.215,cal)
  baranda(x,7.416,7.126,5.633,acero)
 }
 b(.041,2.601,6.24,2.498,2.882,.194,antracita)
 // Banda alta en antracita y remate de piedra sobre la puerta intermedia.
 b(.062,5.687,6.355,2.259,8.647,.272,0x4d4b49)
 if(d.detalle)for(let j=0;j<24;j++)b(.074,2.109+j*.326,6.523,2.237,.019,.073,0x847c72)
 b(-4.161,8.326,1.66,6.346,2.684,8.988,yeso)
 b(-4.127,9.627,1.781,6.816,.239,9.971,cal)
 for(const x of [-5.199,-2.352])vano(x,8.667,6.202,1.11,.977,sombra,2)
 b(3.754,8.389,3.061,4.889,2.787,6.186,hueso)
 vano(3.684,8.652,6.218,1.622,1.682,vidrio)
 d.tejado(3.778,9.667,3.09,5.746,1.211,7.37,barro)
 b(0,.18,11.949,15.092,1.444,5.949,granito)
 b(.013,.084,7.652,14.961,1.398,2.945,0xb5aa9e)
 b(-.014,.162,15.806,10.589,1.536,1.609,0xaca69b)
 b(-6.731,.203,15.806,2.346,1.574,1.701,0x75835b)
 for(const z of [7.353,10.617,14.023])b(-7.399,1.385,z,.208,2.916,3.452,cal)
 for(const [x,w] of [[-5.551,3.226],[-2.279,3.287],[.149,1.494],[3.831,5.884]]){
  verja(x,14.814,w,oscuro)
  b(x,3.208,14.821,w+.149,.272,.596,cal)
 }
 for(const x of [-7.176,-.635,.943,6.882])b(x,2.13,14.866,.389,2.672,.529,cal)
 for(let i=0;i<5;i++)d.esfera(-6.24+.951*i,3.371+.119*(i%3),13.866,.777,.661,.762,i%2 ? 0x4d722d : 0x597b34)
 d.arbol(6.614,15.27,6.837,'arbol')
 d.orientar()
}

const balcon='https://tuvivienda.co/wp-content/uploads/2026/03/214465-271286-1459367132333240-scaled.jpeg'
function vista([X,Z],x,z,elevacion,alturaJuego,pisosJuego){
 return {x,z,a:atan2(X-x,z-Z),elevacion,radio:96,ocultar:[[X,Z]],alturaJuego,pisosJuego}
}
export const villaVecinas100=[
 {id:'villa-caminos-alcazar',n:'Caminos de Alcázar',dir:'Calle 104 #49E-30',fuente:balcon,
  alcance:'Balcón, corredera y parte de la sala · altura, acceso y repetición aproximados',
  ...vista(alcazar,-3917.479,-1324.731,-.276,17.28,5),dibujar:caminos},
 {id:'villa-104-terraza',n:'Casa de la terraza azul',dir:'Calle 104 frente a Caminos de Alcázar',fuente:balcon,
  alcance:'Paño blanco con retorno y baranda azul · placa y planta baja por verificar',
  ...vista(terraza,-3908.6,-1333.56,-.163,10.1,3),dibujar:casaTerraza},
 {id:'villa-104-piedra',n:'Casa del remate en teja',dir:'Calle 104 entre carreras 49E y 50',fuente:balcon,
  alcance:'Franja de piedra, baranda y extremo con tejas · asignación por posición y acabados parciales',
  ...vista(piedra,-3908.322,-1340.696,-.189,10.88,3),dibujar:casaPiedra}
]
