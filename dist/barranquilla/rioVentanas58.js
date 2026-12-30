// Altos de Riomar. Los dos interiores de Riomar 58 son vistas de referencia.
// La orientación de las estancias y los alzados exteriores son aproximaciones.
// Posiciones, fuentes y discrepancias en norte/rioVentanas58.md.
const {PI,sin,cos,atan2,hypot}=Math
const marfil=0xf2ede3,blanco=0xf8f5ee,cemento=0xa6a199,caliza=0xd9cfc0,arena=0xd8bca4,
      nogal=0x6d4332,cedro=0xbc8050,acero=0x9e9995,oscuro=0x353837,tierra=0x79503a
const plantas=[
 // Centro, orientación del frente, pisos, color del cuerpo principal y planta
 [-2324,-1727.5,2.785,4,0xeadfce,[
  [7.25,2.635],[7.25,-12.59],[-7.24,-12.59],[-7.24,-3.419],[-4.48,-3.419],
  [-4.48,2.635],[.486,2.635],[.486,12.535],[6.409,12.535],[6.409,2.635]
 ]],
 [-2221.5,-1534,.938,4,0xe3d4bd,[
  [12.06,6.86],[12.06,1.385],[8.15,1.385],[8.15,-6.92],[-12.11,-6.92],[-12.11,6.86]
 ]],
 [-2201.1,-1556.4,.95,3,0xe6ddcb,[[-10.27,-6.99],[-10.27,6.88],[10.25,6.88],[10.25,-6.99]]],
 [-2146.3,-1497.7,.993,4,0xdabda5,[[-11.9,6.55],[11.84,6.55],[11.84,-6.67],[-11.9,-6.67]]]
]

// La sala ocupa el cuerpo de 5,92 m hacia la carrera. La cámara mira
// desde el comedor, bajo la lámpara, al hueco acristalado tras el arco.
function sala(d,c){
 const z=11.344,X=3.217,y=3.12
 const b=(x,h,v,w,l,f,t)=>c(x,h+y,v,w,l,f,t)
 // Antepecho, dintel y machones en la cara de la calle
 b(3.447,.469,12.442,5.923,.938,.186,marfil)
 b(3.447,2.826,12.442,5.923,.258,.186,marfil)
 for(const [x,w] of [[.928,.884],[5.063,.529],[6.206,.406]])b(x,1.813,12.442,w,1.778,.186,blanco)
 // Cuatro hojas y una ventana secundaria sobre el mismo paño
 for(const [x,w,n] of [[3.087,3.441,4],[5.662,.698,2]]){
  for(const h of [.965,2.678])b(x,h,12.452,w,.074,.221,oscuro)
  for(let j=0;j<=n;j++)b(x+w*(j/n-.5),1.816,12.452,j===2?.088:.046,1.727,.133,oscuro)
  d.cristalClaro(x,y+1.81,12.436,w,1.697,.017,0x9baeb5)
 }
 for(let j=0;j<5;j++)b(5.672,1.159+.313*j,12.599,.705,.029,.037,nogal)
 b(5.665,1.819,12.601,.032,1.746,.031,nogal)
 b(3.45,2.952,7.596,5.896,.123,9.578,blanco)
 b(3.449,.062,7.591,5.864,.153,9.573,0xe3d6bc)
 b(5.065,1.525,11.587,.245,2.873,1.598,blanco)
 b(1.27,1.518,11.615,.258,2.883,1.653,blanco)
 b(.909,1.541,10.583,.67,2.924,.157,marfil)
 b(5.175,1.496,10.114,.249,2.869,1.396,blanco)
 b(6.234,1.502,9.368,.191,2.881,.245,nogal)
 b(5.224,1.502,9.368,.157,2.881,.245,nogal)
 b(5.714,2.653,9.368,.966,.549,.245,nogal)
 b(6.301,1.508,9.416,.212,2.86,.195,blanco)
 b(.963,1.495,7.06,.831,2.913,6.952,marfil)
 // Dintel abovedado. Las dos caras usan la misma curva elíptica.
 d.superficie(X,y,z-.094,'Sala · arco',T=>{
  const shape=new T.Shape()
  shape.moveTo(-1.834,2.117)
  for(let i=1;i<=36;i++){
   const a=PI*i/36
   shape.lineTo(-1.834*cos(a),2.117+.498*sin(a))
  }
  shape.lineTo(1.834,2.895)
  shape.lineTo(-1.834,2.895)
  shape.closePath()
  return {geometria:new T.ExtrudeGeometry(shape,{depth:.188,bevelEnabled:false})}
 },blanco)
 if(!d.detalle)return
 b(3.541,2.737,10.896,.023,.335,.025,cemento)
 d.tronco(3.541,y+2.562,10.896,.038,.038,.062,oscuro)
 d.esfera(3.541,y+2.504,10.896,.06,.068,.06,blanco)
 for(const x of [1.401,4.935])b(x,.19,11.917,.03,.137,1.013,0xc4ae91)
 for(let j=0;j<19;j++)b(1.597+.821*(j%4),.142,11.891-.667*Math.floor(j/4),.218+.116*sin(j*2.32),.009,.167,j%3?0xcebb9e:0xc2b293)
 for(let j=0;j<5;j++)b(1.45+.84*j,.142,9.776,.009,.008,5.092,0xc9bda7)
 for(let j=0;j<7;j++)b(3.171,.142,7.516+.726*j,3.639,.007,.008,0xc9bda7)
}

// El frente de madera, las losetas con franja, el horno y el lavaplatos
// provienen de la toma de W&M. Al fondo se deja libre la zona de labores.
function cocina(d,c){
 const a=(x,y,z,w,h,f,t)=>c(x,y+3.12,z,w,h,f,t)
 a(-1.42,.063,-.488,5.927,.153,5.974,0xddd2c2)
 a(-1.42,2.926,-.49,5.927,.14,5.995,blanco)
 a(-1.578,1.463,-3.293,3.836,2.91,.168,marfil)
 a(.317,1.445,-.522,.141,2.904,5.804,marfil)
 a(-3.524,1.446,-.485,.119,2.891,5.994,marfil)
 a(-1.621,1.818,-3.177,3.711,.193,.045,arena)
 a(.232,1.818,-.498,.041,.193,5.779,arena)
 a(-.12,.529,.467,.664,.848,3.955,cedro)
 a(-.123,.997,.467,.769,.079,3.985,oscuro)
 a(-.514,.582,-.913,.059,.784,.677,oscuro)
 a(-.021,2.428,.407,.551,.762,4.038,cedro)
 a(-.049,2.021,.401,.573,.079,4.027,nogal)
 a(-.113,1.51,-2.052,.772,2.759,.861,cedro)
 a(-.018,1.995,-.919,.723,.192,.854,oscuro)
 a(-3.155,.511,-.944,.642,.833,1.138,cedro)
 a(-3.154,.966,-.936,.745,.093,1.174,blanco)
 a(-.162,1.051,.796,.441,.034,.877,acero)
 a(-.166,1.074,.796,.387,.022,.762,0x474f54)
 if(!d.detalle)return
 for(let i=0;i<8;i++){
  const z=-1.28+i*.475
  a(-.309,2.414,z,.027,.699,.451,0xbb8054)
  a(-.347,2.215,z+(i%2?-.16:.16),.063,.128,.036,0x53382e)
  if(i<2)continue
  a(-.481,.577,z,.05,.742,.449,0xb57748)
  a(-.521,.817,z+(i%2?-.16:.16),.063,.153,.036,0x50372b)
 }
 for(let i=0;i<4;i++)a(-.526,.293+.178*i,-.347,.058,.029,.348,oscuro)
 for(let i=0;i<4;i++)d.tronco(-.286+(i%2)*.297,4.19,-1.079+.309*(i>>1),.114,.114,.054,oscuro)
 a(-.551,.822,-.914,.061,.047,.634,acero)
 a(-.55,.535,-.914,.079,.427,.556,0x41484b)
 a(-.085,1.196,.864,.036,.313,.038,0x72706b)
 a(-.177,1.346,.864,.195,.038,.039,0x72706b)
 a(-.268,1.327,.864,.034,.071,.041,0x72706b)
 a(-.483,1.5,-2.118,.078,.566,.052,nogal)
 a(-.495,1.495,-1.614,.151,2.781,.055,nogal)
 a(-.096,2.858,-.629,.634,.074,5.762,nogal)
 for(let i=0;i<12;i++)a(.209,1.432,-3.122+.485*i,.017,2.704,.009,0xc5b7a4)
 for(let i=0;i<8;i++)a(-3.39+.458*i,1.432,-3.193,.013,2.704,.023,0xd8cbbb)
 for(let i=0;i<7;i++){
  a(.211,.267+i*.398,-.49,.019,.01,5.616,0xcec1ac)
  a(-1.61,.267+i*.398,-3.193,3.694,.011,.022,0xcec1ac)
  a(-3.141+i*.51,.148,-.524,.009,.008,5.778,0xbaa991)
 }
 for(let i=0;i<12;i++)a(-1.559,.147,-3.11+.491*i,3.778,.009,.01,0xb6ad9d)
}

function construir(d,k){
 const [X,Z,A,pisos,tono,planta]=plantas[k],h=pisos*3.12
 d.orientar(X,Z,A)
 const c=(x,y,z,w,l,f,t,a=0)=>d.caja(x,y,z,w,l,f,a,t)
 const bloque=(i,j,u,v,y=-1.164,r=h,t=tono)=>c((i+j)*.5,(y+r)*.5,(u+v)*.5,j-i,r-y,v-u,t)
 function cara(x,z,a=0){
  const m=cos(a),s=sin(a)
  const b=(u,y,v,w,l,f,t)=>c(x+u*m+v*s,y,z-u*s+v*m,w,l,f,t,a)
  function vano(u,j,w,l=1.64,n=3,t=caliza,alto=1.733){
   const y=j*3.12+alto
   b(u,y,.019,w+.162,l+.147,.094,t)
   b(u,y,.099,w,l,.089,[0x414e51,0x4c6463,0x393d3c,0x435256,0x5b625b][Math.abs(Math.floor(u*5+j))%5])
   if(l<2.06)b(u,y-l*.5-.085,.132,w+.244,.116,.302,marfil)
   if(!d.detalle)return
   for(let i=1;i<n;i++)b(u+w*(i/n-.5),y,.155,.046,l,.029,oscuro)
   if(w>2.36)b(u,y+l*.288,.154,w,.045,.027,t)
   if((j+Math.round(Math.abs(u)*4))%4===0)b(u-w*.33,y,.15,w*.316,l-.062,.01,0xaca594)
   d.cristalClaro(x+u*m+.183*s,y,z-u*s+.183*m,w-.033,l-.018,.017,0x9eb2b2,a)
  }
  function fila(u,w,l,n,j0=0,t){
   for(let j=j0;j<pisos;j++)vano(u,j,w,l,n,t)
  }
  function baranda(u,j,w,r,t){
   const y=j*3.12
   b(u,y+.121,r*.5,w,.214,r,t)
   b(u,y+.416,r-.103,w,.456,.206,t)
   b(u,y+1.183,r-.114,w,.089,.112,oscuro)
   for(const s of [-1,1])b(u+s*(w*.5-.079),y+.684,r*.5,.134,1.085,r,t)
   const n=d.detalle?Math.floor(w/.18):4
   for(let j=1;j<n;j++)b(u+w*(j/n-.5),y+.903,r-.116,.033,.585,.039,oscuro)
  }
  return {vano,fila,baranda,b}
 }
 function portal(u,z,w,t,l){
  const f=cara(0,z)
  f.b(u,1.434,.094,w,2.937,.227,t)
  f.b(u,1.398,.213,w-.318,2.652,.125,oscuro)
  f.b(u,1.398,.302,.912,2.549,.084,nogal)
  f.b(u-.348,1.356,.37,.047,.548,.062,acero)
  for(const v of [-1,1]){
   f.b(u+v*.511,1.385,.33,.066,2.664,.079,caliza)
   if(d.detalle)for(let j=0;j<5;j++)f.b(u+v*(w*.246+.215),.507+.423*j,.319,w*.5-.716,.037,.061,cemento)
  }
  f.b(u,2.856,l*.5,w+.844,.225,l,marfil)
  // La carrera 58 desciende unos 80 cm hacia la acera. El umbral
  // de cada puerta y los pasos compensan su propia pendiente.
  const [umbral,num,paso]=[[.176,5,.151],[.44,1,.095],[.38,1,.089],[.157,2,.116]][k]
  f.b(u,(umbral-1.23)*.5,l*.5,w+.63,1.23+umbral,l+.06,cemento)
  for(let j=1;j<=num;j++)f.b(u,(umbral-j*paso-1.215)*.5,l-.168+.349*j,w+.68,1.215+umbral-j*paso,.351,caliza)
  if(d.detalle)d.cieloRaso(u,2.727,z+l*.72,.462,.043,.199,0xffdfac)
 }
 function enSuelo(u,v){
  d.orientar(X+u*cos(A)+v*sin(A),Z-u*sin(A)+v*cos(A),A)
 }
 function arbol(u,v,h,tipo){
  enSuelo(u,v)
  d.arbol(0,0,h,tipo)
  d.orientar(X,Z,A)
 }
 function reja(u,v,w,h,t){
  enSuelo(u,v)
  const x=0,z=0
  c(x,-.44,z,w,1.624,.215,t)
  c(x,1.572,z,w,.081,.103,oscuro)
  for(let s of [-1,1])c(x+s*w*.5,.144,z,.232,3.015,.223,t)
  const n=d.detalle?Math.ceil(w/.153):5
  for(let j=1;j<n;j++)c(x+w*(j/n-.5),.955,z,.041,1.167,.051,oscuro)
  for(let j=0;j<h;j++)d.mata(x+w*((j+.5)/h-.5),.09,z-.64,.979+.216*sin(j),1.32*j,[0x6a833c,0x568041,0x81733c][j%3])
  d.orientar(X,Z,A)
 }
 function garaje(u,z,w,t){
  c(u,1.36,z+.068,w,2.785,.147,t)
  c(u,1.225,z+.163,w-.264,2.625,.086,oscuro)
  const n=d.detalle?Math.ceil(w/.131):8
  for(let j=1;j<n;j++)c(u+(j/n-.5)*(w-.268),1.234,z+.224,.052,2.624,.054,t)
  c(u,1.357,z+.237,w-.188,.162,.063,t)
 }
 for(let i=0;i<planta.length;i++){
  const [x,z]=planta[i],[u,v]=planta[(i+1)%planta.length],a=atan2(z-v,u-x),w=hypot(x-u,z-v)
  const banda=(y,l,f,t)=>c((x+u)*.5,y,(z+v)*.5,w+.072,l,f,t,a)
  banda(-.47,1.563,.123,cemento)
  banda(h+.153,.342,.143,marfil)
  if(d.detalle){
   banda(h+.328,.062,.229,blanco)
   for(let j=1;j<pisos;j++)banda(3.12*j,.116,.104,marfil)
  }
 }
 if(k===0){
  // El centro de la planta tiene el salón y la cocina, en dos huecos
  // delimitados por losas. Se conserva el cuerpo posterior más ancho.
  bloque(-7.24,7.25,-12.59,-3.419)
  bloque(-4.48,7.25,-3.419,2.635,-1.164,3.12)
  bloque(-4.48,7.25,-3.419,2.635,6.116)
  bloque(-4.48,-3.592,-3.419,2.635,3.12,6.116)
  bloque(.387,7.25,-3.419,2.635,3.12,6.116)
  bloque(-3.592,.387,2.434,2.635,3.12,6.116)
  bloque(.486,6.409,2.635,12.535,-1.164,3.12)
  bloque(.486,6.409,2.635,12.535,6.116)
  bloque(.486,.723,2.635,12.535,3.12,6.116)
  bloque(6.207,6.409,2.635,12.535,3.12,6.116)
  sala(d,c)
  cocina(d,c)
  const frente=cara(0,12.535),corto=cara(0,2.635)
  portal(3.356,12.535,3.39,caliza,2.662)
  garaje(-1.963,2.635,4.843,cemento)
  frente.b(3.445,5.901,.092,5.975,.381,.467,marfil)
  frente.b(3.445,4.082,.098,5.98,.118,.41,marfil)
  for(let j=2;j<4;j++){
   frente.vano(3.09,j,3.413,1.703,4,oscuro,1.818)
   frente.vano(5.659,j,.701,1.703,2,oscuro,1.818)
   frente.b(3.445,j*3.12+2.842,.098,5.975,.403,.468,marfil)
  }
  corto.fila(-1.693,3.549,1.634,4,1)
  for(let j=1;j<4;j++)corto.baranda(-1.747,j,4.345,1.227,caliza)
  for(const [u,v] of [[.486,-1],[6.409,1]]){
   const f=cara(u,0,PI*v*.5)
   for(let j=0;j<4;j++)if(j!==1||v===1)f.vano(-v*6.748,j,2.236,1.695)
   f.fila(-v*9.806,1.465,1.452,2,2)
  }
  for(const [u,v] of [[-7.24,-1],[7.25,1]]){
   const f=cara(u,0,PI*v*.5)
   f.fila(5.655*v,2.219,1.132,3)
   f.fila(9.679*v,2.668,1.681,3)
   if(v>0)f.fila(.123,2.149,1.432,2)
  }
  const fondo=cara(0,-12.59,PI)
  for(const u of [-4.831,-1.585,1.594,4.702])fondo.fila(u,2.179,1.465,2)
  reja(.024,17.627,2.524,4,caliza)
  reja(6.934,17.627,2.945,4,caliza)
  d.adoquin(3.327,18.414,3.933,4.43,0xc3b9a9)
  d.adoquin(-2.81,11.667,3.048,17.827,0xa89f94,null,true)
  arbol(7.028,16.167,5.747,'palma')
 }else if(k===1){
  // Dos frentes a calles distintas. El rincón de la carrera queda al
  // extremo izquierdo de la elevación sobre la 91.
  bloque(-12.11,8.15,-6.92,6.86)
  bloque(8.15,12.06,1.385,6.86)
  const f=cara(0,6.86),g=cara(-12.11,0,-PI*.5)
  portal(-1.721,6.86,3.368,nogal,1.387)
  garaje(5.86,6.86,4.53,arena)
  for(let j=0;j<4;j++){
   f.vano(-9.353,j,4.638,1.836,5,marfil)
   g.vano(5.441,j,2.642,1.836,3,marfil)
   f.b(-9.376,j*3.12+2.788,.216,5.757,.49,.731,blanco)
   g.b(5.368,j*3.12+2.788,.236,3.856,.49,.721,blanco)
   if(j>0){
    f.vano(-1.611,j,3.49,1.687,4)
    f.vano(5.917,j,4.16,2.33,4)
    f.baranda(5.924,j,4.932,1.176,arena)
   }
  }
  for(const u of [-5.097,1.802,10.423])f.fila(u,1.684,1.467,2)
  for(const u of [-4.611,.77])g.fila(u,3.399,1.439,4)
  f.b(-6.624,6.135,.124,.481,12.735,.291,0xb16c49)
  f.b(-3.757,6.135,.114,.412,12.737,.277,0xb16c49)
  const costado=cara(8.15,0,PI*.5)
  costado.fila(3.574,2.731,1.348,3)
  cara(12.06,0,PI*.5).fila(-4.143,2.923,1.417,3)
  const fondo=cara(0,-6.92,PI)
  for(const u of [-5.215,-.726,3.985,9.044])fondo.fila(u,2.581,1.471,3)
  reja(-8.157,9.94,6.722,9,arena)
  reja(9.934,11.242,2.669,4,arena)
  d.adoquin(-1.721,10.55,3.341,4.04,0xb8ae9c)
  d.adoquin(5.855,9.813,4.064,5.541,0xbba999,null,true)
  arbol(-13.846,4.549,6.213,'palma')
 }else if(k===2){
  bloque(-10.27,10.25,-6.99,6.88)
  const f=cara(0,6.88),izq=cara(-10.27,0,-PI*.5),der=cara(10.25,0,PI*.5)
  portal(.032,6.88,3.615,marfil,1.945)
  garaje(-6.548,6.88,4.739,cemento)
  f.fila(6.379,4.33,1.578,4)
  for(let j=1;j<3;j++){
   f.vano(.053,j,2.133,1.095,2)
   f.vano(-6.479,j,4.184,1.924,4)
   for(const u of [-6.505,6.336])f.baranda(u,j,5.596,1.171,marfil)
  }
  for(let s of [-1,1]){
   f.b(3.143*s,4.515,.093,.382,9.873,.539,caliza)
   for(let j=0;j<3;j++)f.vano(2.322*s,j,.62,1.771,1)
  }
  const atras=cara(0,-6.99,PI)
  for(const u of [-7.675,-2.753,2.467,7.326])atras.fila(u,2.517,1.651,3)
  for(const u of [-4.56,.225,4.79]){
   izq.fila(u,2.377,1.573,2)
   der.fila(u,2.424,1.524,2)
  }
  reja(6.248,13.535,8.024,8,marfil)
  reja(-2.987,11.331,1.735,3,marfil)
  d.adoquin(.122,11.749,3.781,5.287,0xb5a593)
  d.adoquin(-6.453,9.418,4.177,4.794,0xac9987,null,true)
  arbol(11.613,9.114,6.164)
 }else{
  bloque(-11.9,11.84,-6.67,6.55)
  const f=cara(0,6.55),l=cara(11.84,0,PI*.5)
  portal(1.212,6.55,3.642,caliza,2.136)
  garaje(-8.519,6.55,5.125,acero)
  f.fila(8.27,5.952,1.761,6)
  l.fila(-4.432,3.153,1.761,3)
  f.fila(-3.367,2.726,1.413,3)
  for(let j=0;j<4;j++){
   f.b(8.365,j*3.12+2.782,.199,7.83,.426,.731,marfil)
   l.b(-4.242,j*3.12+2.782,.185,5.691,.426,.703,marfil)
   if(j>0){
    f.vano(-8.443,j,4.637,2.284,4)
    f.baranda(-8.435,j,5.663,.969,caliza)
    f.vano(1.198,j,1.736,1.392,2)
   }
  }
  for(const u of [-1.487,3.869])f.b(u,6.002,.208,.385,12.972,.438,marfil)
  for(const u of [.308,3.965])l.fila(u,1.738,1.641,3)
  const fondo=cara(0,-6.67,PI)
  for(const u of [-9.033,-4.526,-.053,4.63,9.086])fondo.fila(u,2.897,1.436,3)
  for(const u of [-4.247,.011,4.071])cara(-11.9,0,-PI*.5).fila(u,2.044,1.539,2)
  reja(7.18,10.889,6.146,9,marfil)
  reja(-3.49,10.889,3.862,6,marfil)
  d.adoquin(1.212,12.114,3.433,5.653,0xbaa58f)
  d.adoquin(-8.389,10.63,4.781,7.99,0xbfb4a1,null,true)
  arbol(-12.152,10.674,5.412)
 }
}

function sitio(k,id,n,dir,calle,tomas,fuente,alcance){
 const [X,Z,a,pisosJuego,,poly]=plantas[k],h=pisosJuego*3.12
 const g=(u,v)=>[X+u*cos(a)+v*sin(a),Z-u*sin(a)+v*cos(a)]
 const [m,l,p,r,elevacion]=calle,[x,z]=g(m,l),[t,s]=g(p,r)
 const perspectivas=tomas.map(([vista,nombre,u,Y,v,o,j,inclinacion,campo])=>{
  const [i,b]=g(u,v)
  return {vista,nombre,origen:[X,Z],ojo:[i,Y,b],rumbo:atan2(o-u,v-j)-a,inclinacion,campo}
 })
 const xs=poly.map(p=>p[0]),ancho=Math.max(...xs)-Math.min(...xs)
 return {id:'riomar-'+id,n,dir:dir+' · Altos de Riomar',x,z,a:atan2(t-x,z-s),elevacion,radio:136,
  ocultar:[[X,Z]],alturaJuego:h,pisosJuego,alto:h+.359,
  edificio:{x:X,z:Z,h,ancho,nombre:n,encuadre:.431},perspectivas,
  dibujar:d=>construir(d,k),fuente,alcance}
}
export const rioVentanas58=[
 sitio(0,'edificio-58','Edificio Riomar 58','Carrera 58 #94-59',
  [-3.127,24.283,3.156,12.521,-.319],[
   ['porteria','Portería y crujía hacia la carrera',6.355,1.731,21.731,3.031,12.488,-.125,51],
   ['sala','Comedor, arco y ventanal',3.645,4.652,7.519,3.56,12.387,.116,57],
   ['cocina','Muebles, mesón y enchape',-2.247,4.648,1.921,1.095,-3.124,.117,53],
   ['planta','Planta escalonada hacia la calle 94',-17.695,23.842,18.653,1.271,1.154,.546,51]
  ],'https://co.inmuebles.eu.org/propiedad/43331-apartamento-en-venta-altos-de-riomar-barranquilla',
  'Sala y cocina contrastadas con dos fotos. Piso y disposición interior elegidos para las vistas. Planta y cuatro niveles en mapa. La fachada sigue pendiente de foto.'),
 sitio(1,'ejecutivos-91','Esquina de Los Ejecutivos','Calle 91 con carrera 56',
  [-.191,16.317,-1.55,6.86,-.35],[
   ['carrera','Frente hacia la carrera 56',-20.486,1.601,-3.485,-12.11,-1.215,-.356,61],
   ['calle','Calle 91 hacia El Lago',-14.909,12.297,19.663,-.179,5.352,.263,59]
  ],'https://www.sedima.com.co/contactus',
  'La placa 56-19 aparece en registros de Los Ejecutivos. El punto distrital 56-23 cae en esta planta. Cuatro pisos en mapa, pendiente de confirmar el penthouse y la fachada.'),
 sitio(2,'lago-91','Edificio El Lago','Calle 91 #56-47',
  [.411,18.554,.012,6.869,-.261],[
   ['costado','Lateral hacia la carrera 57',27.235,2.021,1.675,10.25,1.415,-.193,53]
  ],'https://www.planpahoy.com/venue/otras-latitudes',
  'El marcador de la galería queda junto a este costado. Se representan tres pisos como mínimo por el registro de 3B. Fachada e ingreso estimados sin foto propia.'),
 sitio(3,'esquina-90b-57','Esquina de la calle 90B','Calle 90B con carrera 57',
  [1.225,19.256,1.267,6.55,-.285],[
   ['ventanas','Remate sobre la carrera 57',25.329,3.375,-11.824,11.84,.861,-.123,51]
  ],'https://www.openstreetmap.org/way/674742666',
  'Cuatro pisos y planta de esquina según cartografía. Sin atribución de nombre ni placa. Balcones, ventanas e ingresos provisionales, sin foto del sitio.')
]
