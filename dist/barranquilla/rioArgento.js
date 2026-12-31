// Carrera 64 en Altos de Riomar. Dos vistas fechadas en diciembre de
// 2016. El módulo reconstruye el frente de obra, sin elevar el proyecto
// sobre el lote. Alcance de los dos alzados parciales en rioArgento.md.
const {cos,sin,atan2}=Math
const oficina=[-2038.1,-1890.8,-.627],teja=[-2058.5,-1914.9,-.634],escalon=[-2004,-1880.3,-.725]
const fuente='https://media.emisoraatlantico.com.co/2016/12/edificio_argento2-1024x573.jpg'
const lateral='https://media.emisoraatlantico.com.co/2016/12/edificio_argentob.jpg'
const cal=0xede7d8,arena=0xd9cbaa,gris=0x7e7970,vidrio=0x48565a,
 aluminio=0xbcc5c4,oscuro=0x383a3c,ocre=0xbb7c34,azul=0x19528b
const punto=([x,z,a],u,v)=>[x+cos(a)*u+sin(a)*v,z-sin(a)*u+cos(a)*v]
function taller(d,p){
 d.orientar(...p)
 const b=(x,y,z,w,h,l,c,a=0)=>d.caja(x,y,z,w,h,l,a,c)
 function vano(x,y,z,w,h){
  b(x,y,z,w,h,.098,vidrio)
  b(x,y-h*.5,z+.037,w+.16,.097,.245,cal)
  if(d.detalle)d.perfiles(x,y,z+.084,w,h,.046,3,false,aluminio)
 }
 return {b,vano}
}

function argento(d){
 const {b}=taller(d,oficina)
 // Los dos tramos del perímetro tienen fondos de 5,3 y 3,1 m.
 b(-4.284,1.681,-.018,9.455,5.674,5.062,cal)
 b(4.724,1.681,1.142,8.491,5.674,2.931,cal)
 b(-.038,4.572,1.177,18.146,.245,3.093,azul)
 b(-4.299,4.572,-1.482,9.575,.245,2.276,azul)
 b(-5.258,4.164,2.565,7.69,1.06,.279,azul)
 b(-8.993,4.164,-.012,.214,1.06,5.136,azul)
 // Paño de esquina ahumado, perfilería clara y tirador en el retorno.
 b(-4.866,1.78,2.564,8.212,3.565,.089,0x293b44)
 b(-9.026,1.772,-.024,.103,3.598,4.905,0x293840)
 b(-8.894,1.775,2.51,.143,3.729,.183,aluminio)
 for(let k=1;k<=4;k++)b(-8.894+k*2.028,1.793,2.629,.049,3.65,.085,oscuro)
 for(const v of [-2.39,-.931,1.024])b(-9.067,1.831,v,.121,3.617,.081,oscuro)
 for(const y of [.193,3.586])b(-4.827,y,2.62,8.152,.092,.12,aluminio)
 b(-9.122,1.419,1.346,.064,.754,.053,aluminio)
 b(-9.06,2.824,.145,.128,.072,4.68,oscuro)
 b(-8.846,4.778,2.54,.076,.211,.094,oscuro)
 b(-8.773,4.876,2.602,.191,.089,.267,oscuro)
 d.panel(-7.453,4.046,2.714,0,1.704,.673,'argento-2016',g=>{
  g.fillStyle='#ede8df'
  g.font='italic 101px Georgia,serif'
  g.textAlign='center'
  g.textBaseline='middle'
  g.translate(512,63)
  g.scale(2.9,1)
  g.fillText('Argento',0,0,338)
 })
 // Persianas y bandas de la zona menos profunda.
 for(const x of [1.424,3.881,6.289]){
  b(x,2.236,2.624,1.882,2.649,.106,vidrio)
  if(d.detalle)d.perfiles(x,2.24,2.692,1.89,2.664,.041,3,false,aluminio)
 }
 b(7.858,2.217,2.628,.616,2.688,.146,oscuro)
 d.perfiles(7.858,2.217,2.722,.62,2.689,.052,8,true,gris)
 for(const y of [1.475,3.206]){
  b(8.514,y,2.615,.954,.055,.075,gris)
  b(8.999,y,1.179,.093,.056,2.82,gris)
 }
 b(9.019,1.963,1.186,.132,2.422,2.389,0x5b5953)
 b(9.162,3.17,1.177,.469,.113,2.56,0x9f9685)

 // Murete de la placa y hoja ondulada inmediatamente a la izquierda.
 b(-9.669,.982,2.423,1.376,3.982,.252,cal)
 b(-11.002,1.229,2.422,1.341,4.817,.172,gris)
 d.panel(-9.896,2.692,2.559,0,.555,.139,'placa-argento',g=>{
  g.fillStyle='#292a2b'
  g.font='bold 91px sans-serif'
  g.textAlign='center'
  g.textBaseline='middle'
  g.translate(512,64)
  g.scale(2.4,1)
  g.fillText('91 - 218',0,0,402)
 })
 for(const x of [-11.673,-10.347])b(x,1.786,2.526,.053,3.852,.086,oscuro)
 for(let i=0;i<18;i++)b(-11.014,.065+i*.201,2.52,1.292,.083,.062,i%3?aluminio:0x999d9d)
 b(-14.9,.934,2.393,6.38,3.618,.205,0xb6ab94)
 b(-14.9,2.771,2.402,6.405,.083,.261,gris)

 // Cerramiento metálico hacia la 91. El faldón inferior queda bajo
 // rasante para tapar el desnivel del terreno en el extremo oriental.
 b(17.21,.436,2.53,16.434,3.263,.122,0x959a9a)
 for(let i=0;i<12;i++)b(17.206,.13+.167*i,2.609,16.455,.064,.079,i%4?aluminio:0xb1b4b2)
 for(let i=0;i<=6;i++)b(9.032+2.727*i,1.038,2.651,.075,2.129,.037,0x646964)
 b(10.65,2.438,1.235,.083,5.764,1.111,0x888d89)
 for(const x of [10.671,10.955])b(x,4.328,.442,.041,9.112,.042,oscuro)
 b(10.813,6.204,.442,.518,.062,.141,oscuro)
 if(d.detalle){
  for(let i=0;i<18;i++)b(10.813,2.236+i*.389,.436,.288,.028,.039,gris)
  for(let i=0;i<6;i++)b(10.718,2.434,.815+i*.161,.062,5.708,.044,aluminio)
 }
 d.adoquin(-4.85,3.29,8.843,1.201,0xbeb8ac)
 d.orientar()
}

// Los dos extremos obstaculizan visuales distintas de las fotos. Las
// ventanas a la vía y los pisos se estiman sin atribuir nombres ni placas.
function costadoTeja(d){
 const {b,vano}=taller(d,teja)
 b(.38,4.281,-.036,23.369,10.998,15.52,0xd2a95c)
 b(-11.81,4.281,-2.709,1.034,10.998,10.06,arena)
 b(.391,9.818,-.034,23.627,.176,15.683,cal)
 // La última franja del costado de la 94 es acanalada y tiene un
 // pequeño vuelo oscuro sobre las ventanas del extremo trasero.
 b(11.967,4.683,-.211,.49,10.49,9.51,ocre)
 b(11.99,5.03,-5.844,.456,10.156,1.87,ocre)
 b(11.943,5.183,-7.572,.487,10.522,.43,ocre)
 b(11.184,10.061,-5.523,2.162,.736,4.41,ocre)
 b(11.182,10.447,-5.647,2.197,.108,4.284,oscuro)
 b(11.288,10.573,-5.61,1.964,.188,4.263,0x644b36)
 b(11.357,10.757,-7.693,1.787,.107,.297,oscuro)
 for(const z of [-7.63,-5.781,-3.591])b(12.194,10.381,z,.063,.694,.068,gris)
 if(d.detalle){
  for(let j=0;j<17;j++)b(11.335,10.723,-7.597+j*.235,1.789,.143,.114,0x6c4b36)
  for(let j=0;j<23;j++)b(12.226,5.005,-4.787+j*.403,.079,9.815,.083,0xc1873b)
 }
 for(let i=0;i<3;i++){
  const y=3.251*i
  b(12.061,y+1.834,-7.037,.131,1.684,.982,vidrio)
  b(12.153,y+.848,-7.034,.198,.325,1.05,ocre)
  if(d.detalle)b(12.157,y+1.83,-7.026,.048,1.646,.039,aluminio)
  b(12.154,y+1.838,5.697,.101,1.649,1.404,vidrio)
  for(const x of [-9.195,-6.19,-2.563,3.681,7.227,10.048]){
   vano(x,y+1.782,7.767,1.804,1.517)
   if(d.detalle)b(x,y+2.621,7.914,2.112,.083,.414,cal)
  }
  if(i) vano(.615,y+1.65,7.753,1.701,1.678)
  for(const x of [-9.025,-4.042,1.233,6.318,10.032])b(x,y+1.794,-7.828,1.911,1.379,.131,vidrio)
 }
 for(const x of [-10.842,-4.518,2.196,8.699])b(x,4.905,7.819,.385,9.919,.341,ocre)
 b(.603,1.407,7.838,2.41,2.773,.209,oscuro)
 b(.658,2.941,8.153,3.536,.165,1.108,cal)
 d.adoquin(.625,8.503,3.019,1.604,0x989b99)
 d.orientar()
}
function costadoEscalon(d){
 const {b,vano}=taller(d,escalon)
 b(.128,4.022,.084,11.278,10.547,22.835,0xd8c8aa)
 b(.12,9.357,.086,11.389,.186,22.916,cal)
 for(const [z,l,h] of [[-8.68,5.187,9.168],[-2.359,7.316,9.457],[4.846,6.887,9.903],[9.86,3.083,10.164]]){
  b(-5.497,h*.5,z,.518,h,l,0xceb37b)
  b(-5.5,h+.075,z,.661,.15,l+.041,cal)
 }
 for(let i=0;i<3;i++){
  const y=i*3.078
  for(const z of [-9.013,-3.343,2.055,8.426]){
   b(-5.769,y+1.824,z,.094,1.283,1.277,vidrio)
   b(-5.84,y+1.152,z,.213,.083,1.484,cal)
   if(d.detalle){
    for(const u of [-.652,.136,.652])b(-5.825,y+1.824,z+u,.049,1.291,.042,aluminio)
    b(-5.84,y+2.517,z,.244,.132,1.484,arena)
   }
  }
  for(const x of [-3.589,3.693]){
   vano(x,y+1.66,11.549,2.63,1.818)
   b(x,y+.647,11.629,2.877,.328,.209,cal)
  }
  if(i) vano(.048,y+1.721,11.549,1.204,1.122)
  for(const x of [-3.346,.042,3.631])b(x,y+1.783,-11.387,1.829,1.485,.129,vidrio)
 }
 for(const x of [-1.484,1.534])b(x,4.763,11.581,.381,9.346,.246,arena)
 b(.025,1.417,11.591,2.236,2.78,.179,oscuro)
 b(.09,2.887,11.906,3.203,.168,1.144,cal)
 d.adoquin(.06,12.565,2.481,2.092,0xb3a998)
 d.orientar()
}

function lugar(id,n,dir,p,ancho,h,pisosJuego,dibujar,desde,fuente,alcance,perspectivas){
 const [X,Z,A]=p,[u,v,m,s,elevacion]=desde,[x,z]=punto(p,u,v)
 return {id:'riomar-'+id,n,dir:dir+' · Altos de Riomar',x,z,a:atan2(m-u,v-s)-A,elevacion,
  alturaJuego:h,pisosJuego,dibujar,radio:128,fuente,alcance,ocultar:[[X,Z]],
  edificio:{x:X,z:Z,nombre:n,h,ancho,encuadre:.512},perspectivas}
}
function vista(p,vista,nombre,u,h,v,rumbo,inclinacion,campo){
 const [x,z]=punto(p,u,v)
 return {vista,nombre,origen:p.slice(0,2),ojo:[x,h,z],rumbo:rumbo-p[2],inclinacion,campo}
}
const sala=lugar('argento-2016','Sala Argento · 2016','Carrera 64 #91-218',oficina,18.095,4.694,1,argento,
 [-4.732,10.268,-7.68,2.549,-.136],fuente,
 'Dos fotos de la oficina y los cerramientos de obra en 2016. Costado, fondo y vigencia del uso por confirmar.',
 [vista(oficina,'placa','Placa de la 64 en 2016',-10.366437,2.229085,9.591608,.109976,-.181192,31.873226),
  vista(oficina,'obra','Vista del lindero en 2016',24.027383,2.49569,16.088139,-.393965,-.108075,37.337918)])
function caja(a,b,c,e){
 return [...punto(oficina,a,c),...punto(oficina,b,c),...punto(oficina,b,e),...punto(oficina,a,e)]
}
sala.solidos=[caja(-18.1,-11.66,2.277,2.538),caja(-11.66,-10.335,2.295,2.563),
 caja(-10.335,-9.04,2.282,2.552),caja(8.93,25.46,2.407,2.684),
 caja(10.594,10.776,.652,1.823),caja(10.572,11.045,.392,.496)]
sala.altosSolidos=[2.81,3.71,2.973,2.068,5.32,8.884]

export const rioArgento=[
 sala,
 lugar('testero-mostaza-64','Testero mostaza de la 64','Carrera 64 junto a la 94',teja,24.625,9.78,3,costadoTeja,
  [3.101,17.29,1.86,7.81,-.213],fuente,
  'La esquina del costado, el paño ocre y el alero se distinguen en los dos ángulos. Tres niveles estimados. Fachada y puerta sin contrastar.',
  [vista(teja,'alero','Ventanas bajo el alero',20.403,7.742,-3.419,-1.237,-.018,53)]),
 lugar('costado-64-obra','Costado junto al solar','Carrera 64 entre calles 91 y 94',escalon,11.856,9.45,3,costadoEscalon,
  [.033,21.997,0,11.49,-.193],lateral,
  'En el borde de la foto lateral se ve un remate escalonado claro. Ubicación probable, tres alturas y huecos aproximados. Frente sin comprobar.',
  [vista(escalon,'perfil','Perfil del costado',-14.032,6.291,9.32,1.012,-.016,57)])
]
