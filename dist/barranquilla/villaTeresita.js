// Villa Santos. Tres cuerpos entre las carreras 49C y 49D junto a Santa
// Teresita. El eje +Z mira hacia la 49C. Contraste en norte/villaTeresita.md.
const {PI,cos,sin,atan2}=Math
const eje=-.4418
const marfil=[-4039.5,-1230.9],ocre=[-4023.3,-1256.1],roja=[-4011.4,-1250.1]
const cal=0xeeeae1,perla=0xdad8ce,blanco=0xf5f4ef,arena=0xe9d9b6,
 ladrillo=0xb97357,barro=0x9c533e,pizarra=0x737575,grafito=0x343639,
 aluminio=0xd3d5d3,azul=0x58717a,tostado=0x918679,acero=0x696762
function piezas(d,[x,z]){
 d.orientar(x,z,eje)
 const b=(u,y,v,w,h,f,t,a=0)=>d.caja(u,y,v,w,h,f,a,t)
 function ventana(u,y,v,w,h,a=0,n=2,color=azul){
  const s=sin(a),c=cos(a)
  b(u,y,v,w+.138,h+.16,.115,aluminio,a)
  b(u+s*.067,y,v+c*.067,w,h,.088,color,a)
  if(!d.detalle)return
  for(let i=1;i<n;i++){
   const dx=w*(i/n-.5)
   b(u+c*dx+s*.123,y,v-s*dx+c*.123,.057,h,.066,aluminio,a)
  }
  b(u+.064*s,y-h*.5-.073,v+.064*c,w+.23,.071,.296,perla,a)
 }
 function terraza(u,y,v,w,color){
  b(u,y,v-.62,w+.282,.235,1.498,color)
  b(u,y+1.083,v,w,.076,.091,acero)
  b(u,y+.582,v,w,.91,.052,0x6c7e80)
  if(d.detalle){
   const n=Math.ceil(w/1.055)
   for(let k=0;k<=n;k++)b(u+w*(k/n-.5),y+.59,v+.046,.044,.989,.056,aluminio)
   b(u,y+.248,v+.042,w,.054,.059,aluminio)
   b(u,y+.994,v+.04,w,.061,.066,aluminio)
  }
 }
 function azotea(u,v,w,f,y,t){
  b(u,y,v,w,.172,f,pizarra)
  for(const s of [-1,1]){
   b(u+s*(w-.178)/2,y+.331,v,.195,.679,f,t)
   b(u,y+.337,v+s*(f-.182)/2,w-.358,.675,.199,t)
  }
  if(!d.detalle)return
  for(let j=1;j<6;j++)b(u,y+.089,v+f*(j/6-.5),w-.4,.018,.031,acero)
  b(u,y+.089,v,.041,.023,f-.364,acero)
 }
 function puerta(u,v,w,a=0){
  ventana(u,1.352,v,w,2.555,a,4,grafito)
  b(u,2.827,v,w+.57,.192,1.334,perla,a)
  if(!d.detalle)return
  for(const s of [-1,1])b(u+.129*sin(a)+s*.102*cos(a),1.078,
   v+.129*cos(a)-s*.102*sin(a),.041,.659,.084,aluminio,a)
 }
 return {b,ventana,terraza,azotea,puerta}
}

function bloqueMarfil(d){
 const {b,ventana,terraza,azotea,puerta}=piezas(d,marfil)
 // La planta se ensancha en el último tramo del balcón derecho.
 b(0,8.68,-1.33,9.092,22.76,21.27,cal)
 b(-.037,8.684,9.974,1.882,22.766,1.382,cal)
 b(-4.396,8.692,10.015,.296,22.751,1.433,cal)
 b(4.415,8.678,10.558,.268,22.758,2.574,cal)
 puerta(2.467,9.326,2.422)
 ventana(-2.551,1.671,9.331,2.917,1.793)
 // Franja horizontal oscura bajo la cubierta. Ventanas menores en los
 // niveles inferiores, con dos hileras y un vano algo más alto al extremo.
 for(let i=0;i<6;i++){
  const h=3.013+i*2.823
  for(const [u,w,v] of [[-2.596,3.334,10.572],[2.588,3.243,11.701]]){
   ventana(u,h+1.282,9.327,w-.269,2.334,0,3,i%3===1?azul:grafito)
   terraza(u,h,v,w,blanco)
  }
  b(2.587,h,9.841,3.469,.231,1.173,blanco)
  b(.994,h+1.393,11.106,.253,2.866,1.217,cal)
  if(i===5)ventana(-4.567,h+1.397,-.33,14.24,1.39,-PI/2,10,0x696c70)
  else for(const v of [-7.843,-2.013,4.367])
   ventana(-4.559,h+1.413,v,1.153,v>0?1.281:.942,-PI/2,2,acero)
  for(const v of [-6.424,3.572])ventana(4.556,h+1.49,v,1.744,1.274,PI/2)
  for(const u of [-2.155,2.155])ventana(u,h+1.38,-11.978,2.173,1.354,PI)
 }
 azotea(0,-.827,9.204,22.562,20.142,blanco)
 b(1.53,21.17,4.078,3.55,2.094,4.793,cal)
 ventana(-.261,21.331,3.874,1.783,.517,-PI/2,3,tostado)
 b(1.526,22.277,4.078,3.738,.162,4.956,perla)
 b(2.393,20.576,-8.22,1.928,.733,1.375,aluminio)
 for(let i=0;i<6;i++){
  b(-4.357,1.501,-8.732+i*3.375,.603,3.281,.388,perla)
  if(i<5){
   b(-4.557,1.476,-7.049+i*3.375,.127,2.276,2.967,acero)
   if(d.detalle)for(let k=0;k<14;k++)b(-4.633,.473+k*.147,-7.049+i*3.375,.046,.061,2.956,aluminio)
  }
 }
 d.orientar()
}

function bloqueOcre(d){
 const {b,ventana,azotea}=piezas(d,ocre)
 // Costado visto entre la cubierta marfil y el ladrillo. El saliente
 // de la caja de escaleras sigue el quiebro en el lado de la parroquia.
 b(.698,9.567,1.012,9.219,23.996,23.027,arena)
 b(-4.681,9.628,-3.91,1.51,24.079,5.934,perla)
 for(let j=0;j<7;j++){
  const y=1.691+j*3.049
  ventana(3.572,y,12.541,.824,1.199,0,1,acero)
  ventana(-2.581,y+.168,12.55,.629,.785,0,1,acero)
  ventana(-5.437,y+.534,-3.563,2.565,.956,-PI/2,2,acero)
  ventana(-3.923,y,5.644,1.242,1.024,-PI/2)
  for(const v of [-6.027,4.018])ventana(5.335,y,v,1.424,1.254,PI/2)
 }
 azotea(.716,.19,9.331,24.845,21.674,perla)
 b(.121,22.613,7.126,5.277,2.168,5.094,arena)
 b(.129,23.77,7.126,5.49,.151,5.288,blanco)
 ventana(.197,22.708,9.686,4.57,.838,0,3,grafito)
 accesoEllenton(d,b,ventana)
 d.orientar()
}

function bloqueTeja(d){
 const {b,ventana,azotea}=piezas(d,roja)
 b(.005,10.248,-.152,9.067,25.646,20.165,ladrillo)
 b(.958,10.26,11.411,7.152,25.62,3.009,ladrillo)
 b(-3.597,10.259,10.056,1.922,25.593,.335,barro)
 b(-4.372,10.251,12.841,.144,25.613,.152,barro)
 b(-2.655,10.25,12.845,.112,25.627,.138,barro)
 // El tramo oscuro vertical es abierto hacia el bloque crema. La foto
 // deja ver los cantos de las losas, sin un frente acristalado continuo.
 for(let j=0;j<8;j++){
  const h=j*2.876
  b(-3.581,h+.069,11.586,1.937,.157,2.751,barro)
  b(-3.562,h+.874,12.908,1.863,.068,.068,grafito)
  b(-3.57,h+1.596,10.259,1.703,2.574,.108,acero)
  if(j>=6){
   for(const u of [-.536,2.623])ventana(u,h+1.59,12.945,2.167,1.218,0,2,acero)
  }else for(const u of [-1.103,1.892])ventana(u,h+1.581,12.948,.773,.781,0,1,tostado)
  if(d.detalle){
   for(let k=0;k<6;k++)b(-4.341+k*.308,h+.464,12.903,.042,.795,.058,acero)
   for(const u of [-2.397,4.283])b(u,h+1.445,12.963,.042,2.897,.07,barro)
  }
  for(const s of [-1,1]){
   for(const v of [-7.384,3.077])ventana(s*4.55,h+1.578,v,1.853,.915,s*PI/2,2,acero)
  }
 }
 azotea(.003,-.007,9.187,26.198,23.119,ladrillo)
 b(-.698,23.687,3.079,4.495,1.102,6.01,perla)
 b(-.683,24.283,3.092,4.619,.116,6.181,blanco)
 accesoRiver(d,b,ventana)
 d.orientar()
}


// El eje de los frentes se invierte respecto a los testeros que se
// ven desde La Ría. Las cotas se miden desde el centro de cada planta.
const calle=eje+PI
function balcon49D(d,b,u,y,v,w,tono){
 const borde=v+1.193
 b(u,y,v+.579,w+.162,.199,1.285,cal)
 b(u,y+.157,borde,w+.123,.213,.134,tono)
 b(u,y-.136,borde-.03,w+.056,.079,.104,blanco)
 d.cristalClaro(u,y+.656,borde,w,.818,.039,0x699499)
 b(u,y+1.094,borde,w+.103,.048,.069,aluminio)
 for(const s of [-1,1]){
  const x=u+s*w*.5
  d.cristalClaro(x,y+.649,v+.59,.037,.812,1.189,0x668988)
  b(x,y+1.094,v+.59,.056,.045,1.231,aluminio)
  b(x,y+.661,borde,.048,.871,.048,aluminio)
 }
 if(d.detalle){
  for(const x of [u-w/6,u+w/6]){
   b(x,y+.668,borde+.024,.027,.853,.032,aluminio)
   b(x,y+.269,borde+.047,.061,.109,.062,acero)
  }
 }
}
function accesoRiver(d,b,ventana){
 d.orientar(...roja,calle)
 const l=0xb26f54,piedra=0xe1ccb0,bronce=0x6d5949,marco=0xcacac1
 // Zaguán acristalado sobre el estacionamiento. Un segundo garaje,
 // independiente del vano bajo, abre por el lindero izquierdo.
 b(-.02,1.032,11.612,8.966,2.095,2.852,barro)
 b(-.073,2.132,11.693,8.964,.261,3.237,l)
 b(-.094,2.253,11.7,8.952,.053,3.268,piedra)
 b(-3.511,3.486,10.692,1.846,2.615,1.316,l)
 b(.315,3.492,10.677,.157,2.622,.804,barro)
 b(3.579,3.494,10.692,1.77,2.604,1.807,l)
 ventana(-1.155,3.471,10.351,2.692,2.093,0,2,0x595e5e)
 ventana(1.619,3.468,10.351,2.392,2.226,0,2,0x343c3b)
 b(.084,4.371,10.546,5.341,.065,.061,marco)
 b(-.07,4.706,11.456,8.933,.209,2.55,cal)
 b(1.196,4.519,12.101,4.792,.217,1.372,l)
 b(1.196,4.367,12.101,4.881,.101,1.415,cal)
 // Paño de ventilación del patio y antepecho de barrotes.
 const lamas=0x763f30
 b(4.059,3.366,12.07,1.012,2.308,.101,lamas)
 for(let k=0;k<4;k++)b(4.042,2.341+.632*k,12.151,1.126,.381,.154,l)
 for(let i=0;i<=5;i++)b(3.549+i*.201,3.235,12.152,.114,2.153,.152,l)
 b(5.752,2.083,8.927,2.456,4.568,.271,barro)
 b(5.298,4.298,10.919,2.981,.265,2.556,l)
 if(d.detalle){
  for(let j=0;j<3;j++)for(let i=0;i<7;i++)
   b(4.72+i*.301,2.646+j*.625,9.079,.141,.293,.078,0x463228)
  for(let i=0;i<3;i++)b(2.667,2.45+i*.352,12.509,1.967,.041,.044,marco)
  for(const x of [1.494,1.736])b(x,3.33,10.512,.031,.578,.047,marco)
 }
 // Diez peldaños de piedra y pasamanos en el lado derecho.
 const h=.1746,run=.32
 b(2.627,.105,14.847,2.552,.696,3.421,barro)
 b(2.627,.326,16.645,2.525,.296,.371,piedra)
 for(let i=0;i<10;i++){
  const y=.48+(i+1)*h,v=16.344-i*run
  b(2.618,(y+.409)/2,v,2.378,y-.409,run+.007,piedra)
  if(d.detalle)b(2.618,y-.037,v+.141,2.409,.061,.074,cal)
  if(i%3===0)d.viga(3.753,y,v,3.753,y+.907,v,.022,acero)
 }
 d.viga(3.753,1.567,16.344,3.753,3.139,13.464,.029,aluminio)
 d.viga(3.753,3.139,13.464,3.753,3.139,12.607,.029,aluminio)
 if(d.detalle)for(let j=0;j<3;j++)d.viga(3.753,.855+j*.218,16.344,3.753,2.427+j*.218,13.464,.014,acero)
 // Cochera inferior. El terreno de la calle sigue siendo el del mapa.
 for(const [x,y,v,w,h] of [[-.057,1.185,13.098,2.646,1.636],[-5.856,2.756,10.78,2.718,2.499]]){
  b(x,y,v,w,h,.142,0xe0dddc)
  b(x,y+h*.423,v+.082,w-.046,.228,.058,grafito)
  if(d.detalle){
   for(let i=1;i<13;i++)b(x+w*(i/13-.5),y+h*.423,v+.119,.046,.236,.053,aluminio)
   for(let i=1;i<6;i++)b(x,y+h*(i/7-.5),v+.078,w-.046,.014,.013,0xaeaba5)
  }
 }
 b(-5.931,2.057,10.43,3.661,4.249,.382,l)
 b(-5.931,4.089,10.591,3.726,.392,.67,l)
 const filas=d.detalle?34:10
 for(let j=0;j<filas;j++){
  const r=(j+.5)/filas,h=1.519-r*1.092
  b(-5.931,(h-.236)/2,10.714+r*5.928,3.516,h+.236,5.928/filas+.012,piedra)
  if(d.detalle)for(const x of [-7.539,-4.34])b(x,h+.069,10.714+r*5.928,.096,.162,5.928/filas+.022,l)
 }
 for(const x of [-1.516,1.374])b(x,1.036,14.37,.229,1.967,2.61,l)
 for(let i=0;i<3;i++){
  const v=13.049+i*1.106,y=2.042-i*.462
  b(-3.115,y/2,v,2.826,y,1.156,l)
  b(-3.114,y+.014,v,2.708,.079,1.026,0x644938)
  for(let j=0;j<5;j++)d.mata(-4.126+j*.522,y+.037,v,(i===0?.93:.54)+.1*(j%2),i+j,j%2?0x648238:0x849d42)
 }
 b(-4.372,.464,15.899,.31,.866,1.357,l)
 b(-1.793,.447,15.899,.281,.865,1.357,l)
 d.panel(-3.494,3.54,11.36,0,1.539,.51,'rio-49d',g=>{
  g.font='italic 105px Georgia,serif';g.textAlign='center';g.fillStyle='#e3d4c4'
  g.fillText('River View',512,104)
 })
 for(let i=0;i<7;i++){
  const y=4.841+i*2.603
  b(-2.026,y+1.248,11.479,4.96,2.661,2.65,ladrillo)
  b(2.509,y+1.251,10.955,4.122,2.639,1.666,barro)
  ventana(-1.902,y+1.418,12.813,2.256,1.201,0,2,i%3?azul:0x80909c)
  ventana(2.374,y+1.34,11.799,3.284,2.249,0,2,i%3?acero:azul)
  balcon49D(d,b,2.483,y,11.838,3.879,ladrillo)
  if(d.detalle)b(.426,y+1.274,12.529,.124,2.563,.652,barro)
 }
}
function accesoEllenton(d,b,ventana){
 d.orientar(...ocre,calle)
 const crema=0xe3d7bc,vidrio=0x34544e,l=0xc47c60
 b(-1.414,1.482,11.987,7.619,3.619,.363,crema)
 b(-4.549,1.551,12.104,1.298,3.438,1.013,crema)
 b(-2.293,1.532,12.193,2.97,3.475,.612,cal)
 b(-2.483,.236,12.546,3.471,.532,.187,0x7f776d)
 b(1.523,1.717,12.241,4.384,3.236,.117,vidrio)
 b(1.505,1.788,12.322,.057,3.049,.078,acero)
 b(3.817,1.472,12.293,.201,3.491,.87,crema)
 b(-.687,3.217,12.485,9.289,.294,1.157,crema)
 for(let i=0;i<3;i++){
  b(-4.484,1.152+i*.481,12.624,1.014,.147,.062,0x65594e)
  b(-4.484,1.256+i*.481,12.689,1.106,.059,.193,cal)
 }
 // Placa de piedra con el monograma encima del nombre.
 d.panel(-2.196,1.638,12.512,0,2.396,.456,'ellenton-49d',g=>{
  g.fillStyle='#312d29';g.font='bold 112px Arial,sans-serif';g.textAlign='center'
  g.fillText('ELLENTON',512,104)
 })
 for(const [x,y,w,h] of [[-2.433,2.245,.073,.628],[-2.279,2.523,.366,.073],[-2.296,2.252,.295,.063],[-2.277,1.966,.368,.072],[-1.933,2.245,.071,.628],[-1.963,2.523,.271,.068],[-1.98,1.993,.221,.066]]){
  b(x,y,12.536,w,h,.079,grafito)
 }
 for(let j=0;j<6;j++){
  const y=3.454+j*3.016
  b(-3.677,y+1.399,11.554,3.261,3.105,2.098,l)
  b(.825,y+1.437,10.991,5.898,3.06,1.216,crema)
  ventana(.474,y+1.41,11.608,3.91,2.404,0,3,0x3a655e)
  balcon49D(d,b,.573,y,11.638,4.925,l)
  b(-1.853,y+.499,12.734,.323,1.073,.365,cal)
  b(-1.823,y+.536,12.948,.334,1.103,.087,cal)
  b(3.46,y+1.407,12.064,.743,3.141,1.195,crema)
 }
}

// Vistas desde la calzada. Conservar los destinos y accesos del mapa.
function desde49D(id,n,dir,centro,u,v,pisos,altura,dibujar,vistaCerca){
 const [x,z]=posicion(centro,u,v)
 return {...vista(id,n,centro,0,0,-.228,pisos,altura,dibujar,
  'Vista de la 49D y reverso desde La Ría · pisos superiores y medidas aproximados'),
  dir,x,z,a:-calle-(id==='teja'?.162:0),perspectivas:[
   {vista:'entrada',nombre:vistaCerca,origen:centro,
    ojo:[x,id==='teja'?2.637:2.165,z],rumbo:-calle,inclinacion:-.012,campo:67.06,encuadre:.604},
   {vista:'torres',nombre:'Las dos fachadas',origen:roja,
    ojo:mirador,rumbo:-calle+.033,inclinacion:-.464,campo:72,encuadre:.695}
  ]}
}
function posicion([x,z],u,v){return [x+cos(calle)*u+sin(calle)*v,z-sin(calle)*u+cos(calle)*v]}
const [mx,mz]=posicion(roja,6.72,31.48)
const mirador=[mx,2.32,mz]
const fuente='https://cdn2.infocasas.com.uy/repo/img/69cbd11281ee8_infocdn__2dd80556-ddb0-4c7d-aa9d-76ab73c17e24.jpeg'
function vista(id,n,centro,u,v,elevacion,pisosJuego,alturaJuego,dibujar,alcance){
 const x=marfil[0]+u*cos(eje)+v*sin(eje),z=marfil[1]-u*sin(eje)+v*cos(eje)
 return {id:'villa-teresita-'+id,n,dir:'Entre las carreras 49C y 49D · cerca de la calle 106',
  x,z,a:atan2(centro[0]-x,z-centro[1]),elevacion,fuente,alcance,
  radio:121,ocultar:[centro],pisosJuego,alturaJuego,dibujar}
}
export const villaTeresita=[
 vista('marfil','Balcones junto a Santa Teresita',marfil,-17.26,24.81,-.394,7,22.36,bloqueMarfil,
  'Balcones y franja lateral · altura, acceso y caras ocultas aproximados'),
 desde49D('ocre','Ellenton','Carrera 49D #102-169',ocre,-1.72,22.03,7,23.85,bloqueOcre,'Placa de Ellenton'),
 desde49D('teja','River View','Carrera 49D #102-155',roja,1.84,22.12,8,24.35,bloqueTeja,'Escalera y garajes')
]
