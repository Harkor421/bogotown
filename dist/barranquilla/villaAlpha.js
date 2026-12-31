// Torre de la calle 106 con carrera 49E. Planta de OpenStreetMap, ODbL.
// Galería del edificio y fuentes de altura en source/barranquilla/norte/villaAlpha.md.
const X=-4056.3,Z=-1372.3,A=1.13223306,H=49.92
const {cos,sin,atan2,PI}=Math
const marfil=0xe9e4db,crema=0xf4efe4,bronce=0x544239,perfil=0x463e36,vidrio=0x487a82,
 plomo=0x887a6d,limon=0x9ba633,verde=0x4b6a37,piedra=0xbaa187
const tintes=[0xa58c72,0xd7bd99,0xb59775,0xbfa88f,0xc4b5a1,0xa88163,0xcab396]
const alzado=7.36,alto=(H-alzado)/14
function punto(x,z){return [X+x*cos(A)+z*sin(A),Z-x*sin(A)+z*cos(A)]}

// La placa vertical tiene letras separadas que proyectan sombra sobre la piedra.
function letras(d,x,y,z){
 const trazos=[
  [[0,0,.5,1],[.5,1,1,0],[.19,.39,.81,.39]],
  [[0,1,0,0],[0,0,1,0]],
  [[0,0,0,1],[0,1,.72,1],[.72,1,.945,.82],[.945,.82,.945,.635],[.945,.635,.715,.49],[.715,.49,0,.49]],
  [[0,0,0,1],[0,.49,1,.49],[1,0,1,1]]
 ]
 for(const [i,k] of [0,1,2,3,0].entries()){
  const v=y-i*.692
  for(const [a,b,c,e] of trazos[k])d.viga(x+(a-.5)*.433,v+b*.501,z,x+(c-.5)*.433,v+e*.501,z,.047,perfil)
 }
}
function lajas(d,b,x,y,z,w,h,n){
 b(x,y,z,w,h,.117,piedra)
 if(!d.detalle)return
 const altura=h/n
 for(let j=0;j<n;j++){
  let a=0
  for(let k=0;a<w-.013;k++){
   const l=Math.min(w-a,.277+.163*((j*13+k*5)%6))
   b(x-w*.5+a+l*.5,y-h/2+(j+.5)*altura,z+.071,l-.012,altura-.009,.048+.017*((j+k)%3),tintes[(j*3+k*5)%tintes.length])
   a+=l
  }
 }
}

function acceso(d,b){
 // La fachada inferior queda por dentro del vuelo de los apartamentos.
 // Abrir el vestíbulo central da profundidad a la escalinata y a la puerta.
 b(0,2.983,-3.291,22.159,8.441,8.588,marfil)
 b(-7.694,2.983,3.35,6.762,8.443,4.842,marfil)
 b(7.824,2.983,3.35,6.532,8.443,4.84,marfil)
 b(.132,.118,3.467,9.011,2.399,4.997,0xe2d3c0)
 b(.028,4.38,.965,8.801,5.901,.156,0x887566)
 for(const [x,w] of [[-7.943,5.92],[7.846,5.291]]){
  for(const y of [2.743,5.723]){
   b(x,y,5.768,w,2.788,.113,0x326068)
   b(x,y,5.846,w+.084,.104,.144,perfil)
   for(let i=0;i<=5;i++)b(x+w*(i/5-.5),y,5.85,.076,2.828,.143,perfil)
  }
  b(x,4.217,5.905,w+.362,.359,.476,0xc9b9a5)
  b(x,1.353,5.88,w+.359,.334,.433,marfil)
 }
 for(const x of [-11.045,-4.697,-1.693,4.803,11.036]){
  b(x,4.115,5.823,.671,6.221,.946,0x9b8875)
  if(d.detalle)for(let j=1;j<7;j++)b(x,1.106+j*.892,6.301,.672,.016,.014,plomo)
 }
 lajas(d,b,-3.181,4.231,5.989,2.377,5.851,37)
 letras(d,-3.18,5.757,6.174)
 // Peldaños y baranda acristalada de la escalera vista desde recepción.
 b(.312,4.25,1.632,7.862,.231,1.411,crema)
 b(.572,4.852,2.277,7.231,.912,.066,0x54948a)
 for(let i=0;i<17;i++){
  const x=3.806-i*.262,y=1.392+i*.173
  b(x,y,3.422,.289,.165,1.483,crema)
  b(x,y+.519,4.131,.263,.965,.052,0x418782)
 }
 d.viga(3.956,2.301,4.109,-.537,5.226,4.109,.03,perfil)
 // Sala bajo el descanso.
 b(-1.858,1.555,1.926,2.214,.44,.84,0x837e72)
 b(-1.858,1.921,1.574,2.217,.545,.169,0x6a706c)
 b(-1.72,1.717,2.953,1.291,.083,.613,crema)
 for(const x of [-2.225,-1.241])b(x,1.504,2.96,.059,.418,.523,bronce)
 for(const x of [-2.615,-1.883,-1.125])b(x,1.766,1.997,.702,.168,.608,0xb5ab9b)
 // Doble marco de piedra y cristal alto. La franja central transparente
 // permite distinguir desde la calle los muebles y los peldaños elevados.
 b(1.551,5.789,5.438,5.837,2.841,.127,0x285a5a)
 for(const x of [-.345,3.441]){
  b(x,2.864,5.621,.353,3.282,.541,0xcebca8)
  b(x,2.727,5.703,.173,2.971,.466,perfil)
 }
 b(1.553,4.373,5.592,4.128,.314,.554,0xd3c4ac)
 b(1.552,4.101,5.707,3.893,.175,.451,perfil)
 for(const x of [-.975,4.017])b(x,2.829,5.507,.871,3.23,.181,0x2b535a)
 for(const x of [-.159,1.551,3.258])b(x,2.654,5.711,.049,2.773,.103,perfil)
 for(const x of [1.428,1.684])b(x,2.41,5.812,.044,.541,.094,0xbaaa92)
 b(1.547,3.751,5.716,3.355,.538,.067,0x2f5659)
 b(1.541,1.563,5.743,3.337,.387,.051,0x315f65)
 d.panel(1.544,3.763,5.765,0,2.183,.235,'alpha-placa',g=>{
  g.fillStyle='#d4d3c7'
  g.textAlign='center'
  g.textBaseline='middle'
  g.font='500 94px system-ui'
  g.fillText('CALLE 106  49E-21',512,66)
 })
 b(1.589,.474,6.327,4.394,1.682,1.209,0xd5c1ab)
 for(let i=0;i<7;i++){
  const z=7.121+i*.274+(i>=3?.386:0),y=1.169-i*.153,l=i===2?.679:.295
  b(1.581,y-.376,z+(i===2?.191:0),i<3?4.328:5.917,.784,l,0xb9a795)
  b(1.582,y+.019,z+(i===2?.191:0),i<3?4.384:5.992,.048,l+.018,0xe2d4be)
 }
 // Conservar el borde de la calle a unos 9,7 m en el eje local.
 d.adoquin(7.914,7.747,6.681,3.43,0xada9a3)
 d.adoquin(-8.657,8.12,6.587,2.765,0xb9b6ab)
 for(const x of [3.645,4.476]){
  for(let i=0;i<4;i++)b(x,1.708+i*.205,6.147,.029,.035,.762,0xb2ac9c)
  for(const z of [5.818,6.477])b(x,1.829,z,.039,1.019,.037,0xb9b5a7)
 }
 b(7.326,1.147,6.145,7.371,.309,1.107,marfil)
 for(let j=0;j<4;j++)b(6.314,1.57+.236*j,6.463,5.4,.04,.047,0xb9b8b3)
 for(const x of [3.61,5.436,7.264,9.02])b(x,1.803,6.46,.046,1.077,.049,0xb9b7b2)
 // Focos empotrados bajo la losa saliente.
 if(d.detalle)for(let j=0;j<17;j++)d.tronco(-9.573+1.157*j,7.107,6.859,.058,.058,.042,0xffe2ad)
}

// Bandas pequeñas de ventana de baño y galerías salientes a cada
// lado de la franja central de huecos dobles.
function pisos(d,b){
 b(0,(H+alzado)/2,-.629,24.734,H-alzado,13.914,marfil)
 b(0,alzado-.122,.051,24.881,.281,15.246,crema)
 b(.018,(H+alzado)/2,6.913,7.421,H-alzado,1.382,0xd6cec3)
 lajas(d,b,0,(H+alzado)/2,7.627,.625,H-alzado,128)
 for(const s of [-1,1]){
  const u=s*10.756
  // El relieve se despieza en vez de proyectar la foto sobre el muro.
  lajas(d,b,u,(H+alzado)/2,7.542,3.282,H-alzado,93)
  b(u,(H+alzado)/2,6.934,3.352,H-alzado,1.282,piedra)
  b(s*6.423,(H+alzado)/2,7.053,.291,H-alzado,1.471,bronce)
  b(s*6.427,7.251,6.798,.322,.318,2.334,bronce)
  b(s*3.733,(H+alzado)/2,7.039,.214,H-alzado,1.388,marfil)
  // Retorno de la pared hacia las dos calles.
  b(s*12.366,(H+alzado)/2,-.899,.203,H-alzado,3.627,0xceb396)
  b(s*12.381,(H+alzado)/2,.951,.219,H-alzado,.218,bronce)
 }
 for(let i=0;i<14;i++){
  const y=alzado+i*alto
  for(const s of [-1,1]){
   const tono=[0x648895,0x527883,0x779ba2,0x4d7880][(7*i+s+4)%4]
   const u=s*1.941
   if(d.detalle)b(u,y+1.594,7.622,2.583,1.415,.134,perfil)
   b(u,y+1.589,7.699,2.455,1.265,.068,tono)
   if(d.detalle)b(u,y+1.592,7.751,.054,1.273,.047,perfil)
   for(const j of [0,1]){
    const x=s*(5.077+j*2.675)
    if(d.detalle)b(x,y+1.337,6.339,2.32,2.249,.109,perfil)
    b(x,y+1.348,6.409,2.216,2.133,.075,vidrio)
    if(d.detalle)b(x,y+1.281,6.468,.046,2.248,.048,perfil)
    b(x,y+.244,6.977,2.671,.521,1.406,crema)
    b(x,y+.767,7.617,2.528,.651,.072,tono)
    b(x,y+1.106,7.617,2.526,.044,.081,perfil)
    d.perfiles(x,y+.805,7.668,1.626,.589,.039,3,false,perfil)
    if(d.detalle&&i%5===2)b(x,y+2.398,6.51,2.229,.134,.179,0xcfc1ad)
   }
   for(let j=0;j<3;j++){
    const x=s*(9.864+j*.893)
    if(d.detalle)b(x,y+2.024,7.681,.627,.571,.117,0x7d6a5a)
    b(x,y+2.032,7.759,.502,.437,.087,0x344c4f)
    if(d.detalle)b(x,y+1.752,7.762,.748,.072,.213,0xc2ad95)
   }
   if(s<0)continue
   for(const z of [-5.396,2.521,5.128]){
    if(d.detalle)b(s*12.381,y+1.578,z,.139,1.307,1.971,perfil)
    b(s*12.467,y+1.585,z,.059,1.189,1.875,tono)
    if(d.detalle)b(s*12.509,y+1.579,z,.032,1.191,.047,perfil)
   }
   b(s*12.493,y+1.918,-1.582,.102,.532,1.186,vidrio)
   if(!d.detalle)continue
   b(s*6.269,y+.301,7.689,5.146,.012,.019,0xb7a99a)
   b(s*1.992,y+.286,7.612,3.323,.013,.021,0xa99a8d)
   for(let j=0;j<2;j++)b(s*12.491,y+.322+j*.244,-.887,.044,.018,3.629,0x9f856d)
  }
 }
}

// El lateral hacia Quintas se distingue desde el balcón y la piscina.
// En el último tramo los huecos se repliegan y los vuelos cambian de eje.
function testero(d,b){
 const fondo=0xe0c6a2,cenefa=0xdbc6ad,metal=0x6d6157,oscuro=0x48403c
 b(-12.514,(H+alzado)*.5,-.081,.081,H-alzado,15.014,fondo)
 b(-12.584,(H+alzado)*.5,-6.372,.153,H-alzado,.255,cenefa)
 b(-12.595,(H+alzado)*.5,6.79,.168,H-alzado,.221,0xc7a88a)
 b(-12.631,H-.143,.082,.228,.259,15.604,cenefa)
 for(let j=0;j<14;j++){
  const y=alzado+j*alto,remate=j>=11
  // Los dos balcones desiguales y las ventanillas entre ambos se
  // instancian como un único paño por nivel.
  d.planta(remate?'alpha-quintas-corona':'alpha-quintas-ala',-12.559,y,0,0,1,t=>{
   function vano(v,h,w,l,c){
    t(-.044,h,v,.091,l,w,c)
    if(!d.detalle)return
    t(-.126,h-l*.5,v,.214,.086,w+.118,metal)
    if(w>1.2)t(-.103,h,v,.035,l,.043,cenefa)
   }
   vano(-5.411,1.863,.684,.482,oscuro)
   if(remate){
    vano(-3.104,1.645,1.62,.964,0x506365)
    vano(1.175,1.389,2.047,1.913,0x384749)
    vano(5.877,1.976,1.083,.736,oscuro)
   }else{
    vano(1.029,1.774,.766,1.035,oscuro)
    vano(-1.962,1.341,2.508,2.233,0x3e5254)
    vano(4.108,1.308,1.511,2.053,0x4b4741)
   }
   for(const [z,w,f] of remate?[[1.165,2.487,.545]]:[[-1.957,2.986,.794],[4.084,1.985,.67]]){
    t(-f*.5,.173,z,f,.276,w,cenefa)
    t(-f,.413,z,.097,.245,w,0xcdb69e)
    t(-f,.778,z,.058,.517,w-.042,0x728984)
    t(-f,1.084,z,.09,.069,w+.011,metal)
    if(!d.detalle)continue
    t(-f,.299,z,.062,.058,w+.011,metal)
    for(const i of [-1,0,1])t(-f,.743,z+i*(w-.065)*.5,.097,.621,.049,metal)
    for(const i of [-1,1])t(-f*.5,1.078,z+i*(w-.043)*.5,f,.06,.051,metal)
   }
  })
  if(d.detalle&&!remate&&j%4===1)b(-13.299,.831+y,-1.947,.058,.314,2.809,0x95aeaa)
 }
}

// Vista de la cara trasera desde la terraza de Elisa. El lado que
// mira hacia Luxor reúne las bandejas de los equipos de climatización.
function fondo(d,b){
 const muro=0xe4c797,aluminio=0x574b41,opaco=0x2f3c3d,gris=0xd8d0bd
 b(0,(alzado+H)*.5,-7.608,24.712,H-alzado,.117,muro)
 b(-2.264,(alzado+H)*.5,-7.827,.467,H-alzado,.571,0xc19e82)
 b(-2.47,(alzado+H)*.5,-8.112,.112,H-alzado,.079,aluminio)
 function ventana(x,y,w,h,t,doble=false){
  b(x,y,-7.718,w,h,.131,t)
  if(!d.detalle)return
  b(x,y+h*.5,-7.785,w+.153,.093,.191,gris)
  b(x,y-h*.5,-7.769,w+.128,.066,.145,aluminio)
  if(doble)b(x,y,-7.796,.064,h,.065,aluminio)
 }
 for(let i=0;i<14;i++){
  const y=alzado+i*alto
  const tono=[0x63838a,0x485758,0x67807b,0x8eabad][i%4]
  // Las galerías de los niveles inferiores son más anchas. En los
  // superiores se distingue un hueco de dos hojas, sin vuelo.
  if(i<5){
   ventana(3.31,y+1.391,2.754,2.21,i%2?0x3f7877:0x56837f,true)
   b(3.315,y+.859,-7.833,2.754,.094,.115,aluminio)
   ventana(.359,y+1.557,.857,1.02,tono)
  }else ventana(1.769,y+1.624,2.033,1.198,tono,true)
  ventana(6.682,y+1.481,1.154,1.802,opaco)
  ventana(10.903,y+1.976,.803,.409,opaco,true)
  ventana(-1.082,y+1.44,1.351,.864,opaco,true)
  ventana(-3.579,y+1.44,.914,.857,i%3?opaco:tono)
  ventana(-5.58,y+1.679,.879,1.117,i%2?tono:opaco)
  ventana(-8.873,y+1.519,.936,1.142,i%3?tono:opaco)
  if(i%4!==2)ventana(-8.052,y+1.781,.546,.485,opaco)
  if(i>4)ventana(4.39,y+1.99,.745,.379,opaco,true)
  // Agrupar la losa bicolor y los perfiles de cada bandeja.
  d.planta('alpha-bandeja',6.122,y,-7.727,0,1,c=>{
   c(0,.098,-.503,3.242,.223,1.193,0xd4bb9f)
   c(0,.461,-1.061,3.218,.579,.144,0xf2dcba)
   c(0,.594,-1.143,3.221,.116,.056,aluminio)
   c(0,.241,-1.131,3.241,.095,.065,0x876951)
   c(0,.818,-1.067,3.255,.084,.099,aluminio)
   c(0,1.044,-1.067,3.255,.075,.099,aluminio)
   if(d.detalle)for(const x of [-1.55,-.53,.53,1.55])c(x,.907,-1.082,.05,.341,.073,aluminio)
  })
  if(!d.detalle||![1,2,3,5,8,12].includes(i))continue
  const x=6.071+(i%3-1)*.474
  b(x,y+.987,-8.152,1.11,.816,.558,gris)
  d.esfera(x+.126,y+1.009,-8.433,.307,.307,.054,0x66645c)
  d.esfera(x+.126,y+1.009,-8.487,.224,.224,.039,gris)
  if(i===2||i===3)b(x,y+1.769,-8.134,1.005,.698,.506,0xd6d6c8)
 }
}

function jardines(d,b){
 const parterre=(x,z,w,h,l,color)=>{
  b(x,h/2-.073,z,w,h+.144,l,0xbaa28e)
  b(x,h,z,w+.156,.082,l+.117,0xe1cbb1)
  b(x,h+.051,z,w-.207,.03,l-.155,color)
 }
 parterre(-3.228,6.534,2.327,1.524,.824,0x685844)
 parterre(-4.438,7.704,5.799,.883,1.385,0x688044)
 parterre(-4.691,8.899,5.422,.653,.932,0x7f9354)
 parterre(7.439,7.691,5.488,.855,2.475,0x595c37)
 const hojas=(x,y,z,t,escala)=>{
  d.esfera(x,y+.134,z,.224,.228,.201,t)
  if(!d.detalle)return
  for(let j=0;j<8;j++){
   const a=j*2.4,f=escala*(.28+.119*(j%3))
   d.viga(x,y,z,x+cos(a)*f,y+.638*escala-.34*f,z+sin(a)*f,.047*escala,j%3?t:0xbbc64e)
  }
 }
 for(let j=0;j<6;j++)hojas(-4.056+j*.324,1.583,6.502,0xb6ba22,.822)
 for(let j=0;j<9;j++)hojas(5.184+j*.562,.928,7.253+.525*(j%2),j%2?limon:verde,1.109)
 for(const x of [-6.382,-3.135])hojas(x,.958,7.762,x< -5?verde:0x8c3941,1.046)
 hojas(-6.477,.731,8.902,verde,1.266)
 // El área infantil se ve al costado del ventanal del vestíbulo.
 const x=14.243,z=3.485
 d.adoquin(x,z,3.567,4.787,0xccac89)
 b(x,.972,z,1.183,.161,1.423,0x7c5e43)
 for(const s of [-1,1])for(const t of [-1,1])b(x+s*.527,1.142,z+t*.646,.081,2.476,.084,0xa87042)
 for(let j=0;j<7;j++)for(const s of [-1,1]){
  const u=x+s*.858,v=z-.699+j*.241
  d.viga(x,2.758,v,u,2.216,v,.139,[0x507893,0xe6ba3d,0x567843,0xc97133][j%4])
 }
 for(let j=0;j<5;j++)b(x,.219+j*.173,z-.937,.793,.054,.084,bronce)
 for(let j=0;j<8;j++)b(x,1.038-j*.12,z+.696+j*.158,.683,.131,.197,0xd77b42)
}

function azotea(d,b){
 // Piscina rectangular y jacuzzi elevado unidos por el borde corto.
 const piso=H+.137
 b(0,H+.009,0,24.976,.253,15.478,0xdacdba)
 for(const s of [-1,1]){
  b(0,piso+.434,s*7.47,24.511,.891,.21,marfil)
  b(0,piso+.893,s*7.47,24.693,.101,.263,0xb8a893)
  b(s*12.208,piso+.475,0,.231,.953,14.806,marfil)
  b(s*12.216,piso+.964,0,.284,.096,14.804,0xb7aa92)
  for(let i=0;i<5;i++)b(i*4.988-9.994,piso+.439,s*7.355,.868,.663,.072,piedra)
 }
 const agua=(x,z,w,l,y)=>{
  b(x,y-.039,z,w,.07,l,0x2e7591)
  if(w<3||!d.detalle)return
  d.losa(x,y+.006,z,w,l,(g,W,L)=>{
   const gradiente=g.createLinearGradient(0,0,0,L)
   gradiente.addColorStop(0,'#18536d')
   gradiente.addColorStop(.52,'#256989')
   gradiente.addColorStop(1,'#204962')
   g.fillStyle=gradiente
   g.fillRect(0,0,W,L)
   g.fillStyle='rgba(164,223,230,.22)'
   for(let j=0;j<132;j++)g.fillRect(W*((j*.7331)%1),L*((j*.1982)%1),13+19*sin(j*7)**2,1.32)
  },true)
 }
 const x=5.714,z=3.46,w=9.646,l=4.792,y=piso+.081
 agua(x,z,w,l,y)
 for(const s of [-1,1]){
  b(x,y,z+s*(l/2+.174),w+.711,.162,.354,crema)
  b(x+s*(w/2+.181),y,z,.364,.156,l,crema)
 }
 b(-.781,piso+.355,3.218,3.15,.717,3.148,piedra)
 agua(-.796,3.21,2.682,2.726,piso+.729)
 for(const s of [-1,1]){
  b(-.79,piso+.738,3.217+s*1.493,3.331,.106,.257,crema)
  b(-.79+s*1.479,piso+.743,3.214,.259,.109,2.741,crema)
  for(let j=0;j<5;j++)b(-.781,piso+.112+j*.142,3.214+s*1.582,3.108,.119,.025,tintes[j])
  const t=z+.346*s
  d.viga(10.788,y,t,10.79,y+.668,t,.031,grisAcero)
  d.viga(10.79,y+.668,t,10.269,y+.684,t,.031,grisAcero)
  d.viga(10.269,y+.684,t,10.117,y,t,.031,grisAcero)
 }
 for(let j=0;j<3;j++)b(-1.023,piso+.119+j*.117,5.609-j*.329,1.518,.233+j*.234,.353,0x8e857d)
 // Pérgola oscura con listones sobre los bancos blancos de obra.
 const oscuro=0x4c453f
 for(const u of [1.857,9.742])for(const v of [-.742,-4.265])b(u,piso+1.346,v,.193,2.711,.191,oscuro)
 for(const v of [-.742,-4.271])b(5.799,piso+2.604,v,8.604,.219,.192,oscuro)
 for(let i=0;i<24;i++)b(1.649+i*.359,piso+2.786,-2.523,.132,.203,4.217,0x554b44)
 for(let j=0;j<3;j++){
  const u=2.797+j*2.558
  b(u,piso+.325,-3.709,2.382,.479,.717,crema)
  b(u,piso+.694,-4.019,2.394,.441,.174,crema)
  b(u,piso+.284,-2.282,1.935,.556,.842,marfil)
 }
 // Volumen acristalado y terraza del gimnasio. El lado del pabellón
 // se deduce de la vista al horizonte y se mantiene como estimación.
 b(-6.184,piso+1.393,-2.588,9.493,2.821,7.008,marfil)
 b(-6.223,piso+2.858,-2.521,10.132,.209,7.683,crema)
 for(let j=0;j<5;j++){
  const u=-9.815+1.772*j
  b(u,piso+1.451,.931,1.735,2.386,.111,perfil)
  b(u,piso+1.452,1.004,1.621,2.271,.069,0x62969a)
 }
 for(const s of [-1,1])for(let j=0;j<4;j++){
  const v=-5.089+j*1.592
  b(-6.184+s*4.774,piso+1.451,v,.11,2.324,1.589,perfil)
  b(-6.184+s*4.831,piso+1.451,v,.072,2.193,1.481,vidrio)
 }
 b(-7.16,piso+1.176,7.462,8.872,.592,.069,0x659e9e)
 if(!d.detalle)return
 for(let i=0;i<16;i++)b(i*.777-11.279,piso+.003,3.926,.011,.013,6.471,0x968e84)
 for(let j=0;j<9;j++)b(-5.404,piso+.003,.831+j*.769,11.913,.013,.012,0xb3a799)
}
const grisAcero=0xb8b7ad
const [x,z]=punto(5.185,17.124),[u,v]=punto(-.477,6.209)
export const villaAlpha=[{
 id:'villa-alpha',n:'Edificio Alpha',dir:'Calle 106 #49E-21',
 fuente:'https://www.puntopropiedad.com/inmueble/8cce-8e53-19a9fb9-187564ee025-7eb7',
 alcance:'Acceso y terraza en la galería de Alpha · cara posterior probable desde Elisa · costado hacia Quintas en dos fotos · lateral opuesto y remate estimados',
 x,z,a:atan2(u-x,z-v),elevacion:-.261,radio:151,
 ocultar:[[X,Z]],alturaJuego:H,pisosJuego:16,
 perspectivas:[{vista:'quintas',nombre:'Galerías hacia Quintas de Bellavista',origen:[X,Z],
  ojo:[-4099.21,12.42,-1276.772],rumbo:.42,inclinacion:-.182,campo:33,encuadre:.236}],
 edificio:{x:X,z:Z,h:H,ancho:24.962,encuadre:.51,nombre:'Edificio Alpha'},
 dibujar(d){
  d.orientar(X,Z,A)
  const b=(x,y,z,w,h,f,t)=>d.caja(x,y,z,w,h,f,0,t)
  acceso(d,b)
  jardines(d,b)
  pisos(d,b)
  fondo(d,b)
  testero(d,b)
  azotea(d,b)
  d.orientar()
 }
}]
