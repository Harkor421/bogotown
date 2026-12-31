import {terrazaTrivento,patioTrivento} from './rioMalibu.js'
import {cota} from './terreno.js'
// La carrera 59B separa los accesos de Carolina y Trivento. Los giros de las torres y el de
// la calle son diferentes. Véanse la planta y las fotos en norte/rioAltos.md.
const {PI,sin,cos}=Math
const nieve=0xf5f5f1,cal=0xfbfaf5,marfil=0xece6d5,aluminio=0xc1cdcc,
      ventana=0x405661,gris=0x4e575e,celeste=0x72a2aa,bronce=0x776756
function piezas(d){
 const c=(x,y,z,w,h,f,t)=>d.caja(x,y,z,w,h,f,0,t)
 function vano(x,y,z,w,h,n,t=ventana,perfil=aluminio){
  c(x,y,z,w,h,.071,t)
  if(!d.detalle)return
  for(let k=0;k<=n;k++)c(x+w*(k/n-.5),y,z+.054,.047,h,.038,perfil)
  for(const s of [-1,1])c(x,y+s*h/2,z+.059,w+.042,.061,.039,perfil)
 }
 function seto(x,y,z,w,flor){
  const n=Math.ceil(w*(d.detalle?4.3:1.151))
  for(let i=0;i<n;i++){
   const u=x+w*((i+.5)/n-.5),v=z+.073*sin(i*5.1),h=y+.089*cos(3.83*u)
   d.esfera(u,h,v,w*.724/n,.264,.349,i%2?0x4b792e:0x5d8f45)
   if(flor&&d.detalle&&i%3!==1){
    for(let k=0;k<4;k++)d.esfera(u+sin(k*3.8)*.11,h+.189+.057*sin(k),v+.172+.082*cos(k*3.8),.071,.059,.078,flor)
   }
  }
 }
 return {c,vano,seto}
}

function trivento(d){
 const X=-1969.8,Z=-1767,A=-PI/2-.027
 const {c,vano}=piezas(d)
 const rojo=0xb74837
 d.orientar(X,Z,A)
 // Una sola planta recoge las dos alas, el paso hundido y los cuerpos de servicio.
 // Conservar la hendidura del frente occidental en vez de cerrar el patio.
 function bloque(x0,x1,z0,z1,h,t=nieve){
  c((x0+x1)/2,(h-1.64)/2,(z0+z1)/2,x1-x0,h+1.64,z1-z0,t)
 }
 bloque(-9.51,13.12,-.684,18.115,39.48)
 bloque(-9.51,-1.333,18.112,24.113,39.371)
 bloque(3.965,13.126,18.11,24.409,39.211)
 bloque(-9.5,4.443,-15.371,-6.867,39.168)
 bloque(-15.649,-.239,-24.404,-15.346,39.192)
 bloque(-9.487,-6.24,-6.889,-.641,38.834)
 bloque(-6.235,4.362,-6.861,-.662,5.151)
 // Galerías de las dos alas alrededor del vacío interior.
 for(let j=0;j<11;j++){
  const y=5.31+3.047*j
  c(-1.023,y,-5.805,10.856,.481,2.212,cal)
  for(const x of [-4.572,-.221,2.859])c(x,y+1.586,-6.825,1.876,1.231,.096,ventana)
  c(-1.037,y+.666,-4.713,10.738,.907,.115,nieve)
  if(d.detalle){
   for(let k=0;k<6;k++)c(-1.047,y+.388+k*.117,-4.641,10.692,.045,.032,0xc9ceca)
  }
  // Cortes profundos entre los paños lisos y las pequeñas ventanas de los costados.
  for(const x of [-7.631,-3.639,6.706,11.217])c(x,y+1.652,-.725,1.226,.683,.11,ventana)
  for(const z of [-13.146,-10.432,2.651,10.041,14.622,21.04]){
   c(-9.538,y+1.661,z,.093,.689,1.277,ventana)
  }
  c(1.312,y+1.319,18.147,3.417,2.038,.105,0x476774)
  for(const x of [-6.819,-3.382,6.288,9.416,11.906]){
   c(x,y+1.553,x<0?24.146:24.447,1.079,1.181,.097,ventana)
  }
  // Testero al fondo, próximo a la carrera 64.
  for(const x of [-13.84,-10.957,-5.127,-2.051]){
   c(x,y+1.627,-24.433,1.28,.818,.088,ventana)
  }
  c(-7.946,y+1.384,-24.485,1.626,1.812,.139,0x647780)
  for(const z of [-21.344,-19.337,-16.537])c(-15.692,y+1.537,z,.089,.863,1.012,ventana)
 }
 for(const x of [-5.609,-1.366,4.17])c(x,21.739,-4.782,.246,34.045,.268,cal)
 // El frente de balcones mira al sur. Giramos los ejes manteniendo la cota del conjunto.
 d.orientar(X,Z,A+PI/2)
 c(-12.569,3.608,13.591,23.716,3.869,.994,0xe7e8e5)
 for(const x of [-21.439,-17.632,-13.478,-9.349,-5.236,-2.105])vano(x,3.668,14.141,2.411,2.557,3)
 for(const x of [-21.082,-3.854]){
  c(x,19.141,13.853,6.533,40.072,1.561,nieve)
  c(x,39.242,13.856,6.615,.148,1.624,cal)
 }
 for(const x of [-17.754,-7.185]){
  c(x,19.287,14.102,.443,40.386,2.377,cal)
 }
 c(-12.465,21.853,14.092,.168,33.549,2.075,cal)
 for(let j=0;j<11;j++){
  const y=5.31+j*3.047
  for(const x of [-15.008,-9.918]){
   vano(x,y+1.453,13.172,4.634,2.406,4,j%3?0x375d6a:0x3f6372)
   c(x,y,14.16,5.024,.593,2.292,cal)
   c(x,y+.697,15.197,4.966,.831,.067,j%2?celeste:0x7eacb5)
   c(x,y+1.135,15.2,4.998,.059,.083,aluminio)
   if(d.detalle){
    for(let k=0;k<=5;k++)c(x+(k-2.5)*.981,y+.719,15.242,.034,.848,.026,aluminio)
    c(x,y+2.364,13.221,4.674,.04,.053,aluminio)
    d.tronco(x,y-.319,14.299,.111,.111,.044,gris)
   }
  }
  for(const x of [-22.532,-19.222,-5.802,-2.773]){
   c(x,y+1.468,14.676,1.295,1.421,.098,ventana)
   c(x,y+.728,14.751,1.428,.12,.203,cal)
   if(d.detalle)c(x,y+1.47,14.741,.058,1.421,.032,aluminio)
  }
  // Cajas laterales de rejillas horizontales.
  for(const x of [-19.215,-5.815]){
   c(x,y+.464,14.727,1.618,.872,.47,cal)
   if(d.detalle)for(let k=0;k<6;k++)c(x,y+.252+k*.101,14.971,1.244,.032,.031,0xa0a6a4)
  }
 }
 // El marco rojo envuelve únicamente el medio balcón derecho de tres plantas.
 for(const y of [23.589,32.732])c(-9.921,y,15.421,5.471,.419,.271,rojo)
 for(const x of [-12.446,-7.386])c(x,28.161,15.43,.413,9.527,.287,rojo)
 c(-12.421,38.996,14.165,10.689,.73,2.415,nieve)
 c(-12.447,39.289,14.19,10.767,.175,2.447,cal)
 d.orientar(X,Z,A)
 // Una jardinera baja y semisombra entre el cuerpo sur y el vestíbulo.
 c(16.108,.924,9.831,1.337,1.327,16.811,cal)
 c(16.087,1.606,9.825,1.17,.057,16.731,0x6a5b43)
 for(let i=0;i<26;i++)d.esfera(16.129,1.862+.104*sin(i),1.795+i*.632,.472,.447,.492,i%3?0x537338:0x6e943d)
 entradaTrivento(d)
 balconesTrivento(d)
 terrazaTrivento(d)
}

// El lado de la piscina se ve en la galería 7653 de Posada Gónima.
// Esta primera crujía del frente norte tiene balcones blancos y vidrio azulado.
// Curvatura, calado y abertura inferior del espaldar según la foto 4.
// El asiento y las patas se mantienen en los lotes del resto de la torre.
function sillasTrivento(d,y){
 const grafito=0x514841
 for(const [x,z,a] of [[-9.413,11.039,-2.415],[-10.329,11.137,2.088]]){
  const punto=(u,h,v)=>[x+cos(a)*u+sin(a)*v,y+h,z-sin(a)*u+cos(a)*v]
  const tubo=(p,q,r)=>d.viga(...punto(...p),...punto(...q),r,grafito)
  d.cojin(x,y+.397,z,.241,.026,.221,grafito,a)
  for(const i of [-1,1]){
   for(const j of [-1,1]){
    tubo([.23*i,.004,.209*j],[.183*i,.392,.159*j],.022)
    tubo([.217*i,.014,.203*j],[.174*i,.332,.16*j],.015)
   }
   const brazo=[[.188,.384,-.168],[.222,.576,-.132],[.227,.584,.052],
    [.225,.564,.106],[.216,.535,.144],[.187,.381,.164]]
   for(let k=1;k<brazo.length;k++){
    const m=([u,h,v])=>[u*i,h,v]
    tubo(m(brazo[k-1]),m(brazo[k]),.017)
   }
  }
  d.superficie(x,y,z,'Trivento · respaldo calado',T=>{
   const p=new T.Shape()
   p.moveTo(-.172,.393)
   p.lineTo(-.216,.579)
   p.quadraticCurveTo(-.214,.83,-.13,.84)
   p.quadraticCurveTo(0,.858,.13,.84)
   p.quadraticCurveTo(.214,.83,.216,.579)
   p.lineTo(.172,.393)
   p.lineTo(.137,.393)
   p.bezierCurveTo(.108,.596,-.108,.596,-.137,.393)
   p.closePath()
   for(let j=0;j<8;j++)for(let i=-5;i<=5;i++){
    const u=(i+.5*(j%2))*.033,h=.566+.032*j
    if(Math.abs(u)>.178-.013*Math.max(0,j-4))continue
    const o=new T.Path()
    o.absarc(u,h,.0082,0,2*PI,false)
    p.holes.push(o)
   }
   const geometria=new T.ExtrudeGeometry(p,{depth:.017,bevelEnabled:false,curveSegments:4})
   const pts=geometria.attributes.position
   for(let j=0;j<pts.count;j++){
    const u=pts.getX(j),h=pts.getY(j)
    pts.setZ(j,pts.getZ(j)-.218-.136*(h-.4)+.32*u*u)
   }
   geometria.rotateY(a)
   geometria.computeVertexNormals()
   return {geometria}
  },grafito)
 }
 const x=-9.848,z=11.093,t=0x313638
 for(const h of [.16,.493])d.tronco(x,y+h,z,.183,.182,.027,t)
 for(let j=0;j<3;j++){
  const a=2*PI*j/3
  d.tronco(x+.161*sin(a),y+.253,z+.161*cos(a),.014,.014,.501,t)
 }
 d.tronco(x,y+.548,z,.056,.048,.084,0xe1e2d5)
 for(let i=0;i<8;i++)d.mata(x,y+.583,z,.065+.028*sin(i*2.71),i*.79,0x739565)
}

function balconesTrivento(d){
 const {c,vano}=piezas(d)
 d.orientar(-1969.8,-1767,PI-.027)
 const acero=0x60777b
 for(let j=0;j<11;j++){
  const y=5.31+3.047*j,x=-10.646
  vano(x,y+1.388,9.567,4.256,2.417,4,j%2?ventana:0x53646d)
  if(j===1){
   for(const u of [-10.316,-9.601])c(u,y+1.391,10.177,.034,2.515,.043,acero)
   for(const t of [.186,2.617])c(x,y+t,10.177,4.382,.085,.062,aluminio)
   if(d.detalle)d.cristalClaro(-11.522,y+1.391,10.169,2.314,2.321,.029,0x75a9aa)
   if(d.detalle)d.cristalClaro(-8.984,y+1.391,10.178,1.185,2.321,.033,0xa8bfb3)
  }
  c(x,y,10.475,4.628,.294,2.155,nieve)
  if(j===1||d.detalle){
   d.cristalClaro(x,y+.662,11.465,4.432,1.059,.046,0x8db9bb)
   for(const s of [-1,1]){
    d.cristalClaro(x+s*2.221,y+.662,10.503,.045,1.045,2.015,0x94b9b9)
    c(x+s*2.221,y+1.224,10.501,.066,.077,2.034,acero)
    c(x+s*2.218,y+.666,11.456,.058,1.072,.055,acero)
   }
   c(x,y+.666,11.465,.036,1.072,.062,acero)
  }else c(x,y+.676,11.463,4.494,1.063,.066,celeste)
  c(x,y+1.224,11.468,4.503,.081,.088,acero)
  for(const u of [-14.111,-7.243]){
   c(u,y+1.629,9.572,1.096,1.19,.117,ventana)
   c(u,y+.987,9.695,1.246,.112,.247,nieve)
  }
 }
 c(-10.646,38.827,10.523,4.638,.29,2.094,nieve)
 if(!d.detalle)return
 const y=8.512
 sillasTrivento(d,y)
 for(const [x,h] of [[-11.251,.827],[-8.755,.429]]){
  d.tronco(x,y+.177,10.597,.204,.17,.355,gris)
  for(let j=0;j<10;j++)d.mata(x+.095*sin(j*7.9),y+.338,10.597+.096*cos(j*7.9),h+.14*cos(j*2.01),j*1.57,j%3?0x497733:0x77a03b)
 }
}


function entradaTrivento(d){
 const {c,vano,seto}=piezas(d)
 // Este tramo de la carrera gira respecto a los dos cuerpos del edificio.
 d.orientar(-1997.06,-1757.733,-.823777)
 const azul=0x305664,cristal=0x628c95,arena=0xd7c6a3,piedra=0xada99f
 for(let j=0;j<5;j++){
  const h=.163*(5-j)
  c(.686,h/2-.083,2.311+j*.439,6.159,h+.217,.454,piedra)
  c(.686,h+.031,2.311+j*.439,6.192,.056,.464,marfil)
 }
 c(.69,.147,-1.833,7.74,1.349,7.945,marfil)
 c(-2.981,2.911,-1.577,1.938,4.63,4.667,nieve)
 c(3.776,2.885,-1.649,1.542,4.496,4.624,nieve)
 c(.385,5.084,-1.591,8.114,.446,4.896,cal)
 c(.407,2.987,-3.723,5.538,4.379,.122,arena)
 c(.491,4.621,.577,5.114,.591,.114,cristal)
 c(3.744,2.762,.711,1.048,1.261,.118,gris)
 vano(-1.464,2.546,.575,1.03,3.505,2,azul)
 vano(2.416,2.546,.573,1.17,3.505,2,azul)
 // Por la puerta se ve una versión de la recepción del proyecto de IZA.
 c(-.133,1.318,-2.728,2.847,.987,.766,marfil)
 c(-.132,1.837,-2.728,2.935,.096,.801,0x45342b)
 for(const x of [-.937,1.834])c(x,2.574,.631,.089,3.517,.125,aluminio)
 c(.456,4.331,.63,5.104,.096,.131,aluminio)
 if(d.detalle){
  for(const y of [1.556,2.799,4.009]){
   c(1.9,y,-3.637,1.67,.663,.074,0x554235)
   c(1.9,y,-3.586,1.553,.546,.053,arena)
  }
  for(const x of [-1.355,-.292,.771,1.834])d.tronco(x,4.843,-1.919,.089,.089,.043,0xfff8d6)
  for(let i=0;i<4;i++){
   c(.877,.837,-1.779+i*.608,1.43,.026,.429,bronce)
   c(.877,.855,-1.779+i*.608,1.332,.026,.331,arena)
  }
 }
 c(.48,4.376,1.53,5.777,.097,2.083,cristal)
 for(const x of [-2.384,-1.239,-.092,1.057,2.201,3.347]){
  c(x,4.316,1.551,.063,.129,2.34,aluminio)
  d.viga(x,4.921,.79,x,4.401,2.543,.025,gris)
 }
 // Placa exenta y plantas floridas de la entrada.
 c(-3.941,.966,1.896,4.144,2.534,.289,nieve)
 c(-3.939,2.261,1.894,4.171,.078,.329,cal)
 d.panel(-3.366,1.789,2.058,0,2.273,.521,'trivento-59b',g=>{
  g.fillStyle='#657785';g.scale(2,1);g.textAlign='left'
  g.fillRect(17,17,6,96);g.fillRect(54,17,6,96)
  for(const y of [17,107])g.fillRect(17,y,43,6)
  for(let j=0;j<3;j++)g.fillRect(65+3*j,17+j*8,28,4)
  g.font='81px sans-serif';g.fillText('Trivento',68,102,429)
 })
 c(-4.259,.225,2.793,3.78,.918,1.474,cal)
 seto(-4.231,.878,2.791,3.477,0xc24470)
 seto(-4.256,.452,3.933,3.307,0xc94e4b)
 seto(4.529,.395,1.923,1.385,0xd9b2c3)
 d.adoquin(.481,5.363,6.371,2.103,0xaaa491)
 d.orientar()
}

function carolina(d){
 const {c,vano,seto}=piezas(d)
 const X=-2118.6,Z=-1815.6,A=2.48
 d.orientar(X,Z,A)
 const ladrillo=0xad5e48,salmon=0xc07b60,crema=0xf3eddb
 c(0,5.608,-.918,17.242,13.744,24.937,marfil)
 for(const x of [-7.966,-2.063,7.922]){
  c(x,5.629,12.415,1.193,13.679,2.01,ladrillo)
 }
 for(const s of [-1,1]){
  for(let j=0;j<4;j++){
   const y=1.927+2.883*j
   for(const z of [-10.057,-3.486,3.165,9.021])c(s*8.651,y,z,.077,1.531,2.386,ventana)
   for(const u of [2.149,6.081])c(s*u,y,-13.43,2.371,1.539,.091,ventana)
  }
 }
 for(let j=1;j<4;j++){
  const y=3.611+(j-1)*2.878
  for(const [x,w,n] of [[-5.035,4.875,5],[2.948,8.821,9]]){
   vano(x,y+1.37,11.613,w-.44,2.336,n,j===3?0x43565b:0x354549,bronce)
   c(x,y,12.458,w,.274,2.005,crema)
   c(x,y+2.795,12.453,w,.213,1.986,cal)
   for(const h of [.257,1.078])c(x,y+h,13.38,w,.124,.142,crema)
   for(let k=0;k<=n;k++)c(x+w*(k/n-.5),y+.674,13.382,.068,.821,.104,crema)
   if(d.detalle)for(let k=0;k<n;k++){
    const u=x+w*((k+.5)/n-.5),a=w/n*.404
    for(const t of [-1,1])d.viga(u-a*t,y+.317,13.365,u+a*t,y+1.024,13.365,.025,crema)
    d.tronco(u,y+.667,13.419,.074,.074,.104,cal)
   }
  }
 }
 c(0,12.365,12.47,17.271,.213,2.142,cal)
 // El vestíbulo queda por encima de la calle y detrás de las jardineras.
 vano(-.532,2.119,11.61,3.697,2.59,4,0x283c40,bronce)
 for(const x of [-4.923,4.613])vano(x,2.212,11.631,4.254,2.132,4,0x2c393c,bronce)
 c(.007,.216,12.806,16.537,1.329,2.674,marfil)
 c(-.492,.537,14.472,2.801,.681,.833,crema)
 for(let k=0;k<9;k++){
  const h=.735-.159*k
  c(-.493,(h-.948)*.5,15.063+.432*k,2.703,h+.948,.445,marfil)
  c(-.492,h+.019,15.063+.432*k,2.713,.064,.447,crema)
 }
 for(const [x,w] of [[-5.016,6.302],[4.596,7.411]]){
  c(x,-.067,16.352,w,1.998,4.631,salmon)
  c(x,.986,16.354,w+.078,.134,4.742,crema)
  c(x,1.133,14.596,w-.179,.292,1.579,crema)
  seto(x,1.44,14.69,w-.232)
  seto(x,1.279,17.749,w-.227)
  if(d.detalle){
   for(let j=0;j<5;j++)c(x,-.413+j*.277,18.675,w-.138,.019,.023,ladrillo)
  }
 }
 c(3.682,1.487,17.98,4.012,1.03,.261,0x875448)
 d.panel(3.688,1.566,18.123,0,3.357,.624,'carolina-59b',g=>{
  g.scale(2,1);g.textAlign='center';g.fillStyle='#efeadd';g.font='italic 99px serif'
  g.fillText('Carolina',256,101,493)
 })
 d.orientar()
 for(const [x,z,h] of [[-5.755,19.426,7.77],[7.288,18.982,8.268]]){
  d.arbol(X+cos(A)*x+sin(A)*z,Z-sin(A)*x+cos(A)*z,h,'arbol')
 }
}


function caribe(d){
 const X=-1957.9,Z=-1728.2,A=-.853
 const base=cota(X,Z),punto=(u,v)=>[X+cos(A)*u+sin(A)*v,Z-sin(A)*u+cos(A)*v]
 const suelo=(u,v)=>cota(...punto(u,v))-base
 const {c,vano,seto}=piezas(d),azul=0x495866,acero=0x384642
 d.orientar(X,Z,A)
 // La planta rodea dos patios por detrás. El acceso queda cuatro metros
 // más atrás que las franjas horizontales blancas a ambos lados.
 function cuerpo(l,r,i,k){
  c((l+r)*.5,5.468,(i+k)*.5,r-l,14.024,k-i,nieve)
  c((l+r)*.5,12.441,(i+k)*.5,r-l+.069,.163,k-i+.061,cal)
 }
 cuerpo(-16.389,-10.116,-9.083,8.101)
 cuerpo(-10.116,-5.958,-4.274,10.184)
 cuerpo(-5.958,-.814,-10.19,10.184)
 cuerpo(-.814,2.931,.531,6.566)
 cuerpo(2.931,16.363,-10.917,9.387)
 for(let i=0;i<4;i++){
  const y=.718+2.931*i
  // Cinta larga y balcón profundo a la izquierda de la junta. Los macizos
  // interrumpen la franja de vidrio a la altura de los pilares.
  for(const [x,w,v,n] of [[-13.263,6.244,8.659,4],[-5.487,9.149,10.815,6],[9.644,13.316,10.041,9]]){
   c(x,y+.081,v-.243,w+.082,.257,1.607,cal)
   vano(x,y+1.383,v-.591,w-.318,2.157,n,i%2?ventana:azul,aluminio)
   c(x,y+.517,v+.463,w-.063,.932,.214,nieve)
   c(x,y+.995,v+.458,w+.016,.069,.248,cal)
   c(x,y+2.614,v-.109,w+.065,.427,1.446,cal)
   for(const lado of [-1,1])c(x+lado*(w*.5-.163),y+1.387,v-.06,.325,2.824,1.257,nieve)
   if(w>8)c(x+.68,y+1.388,v-.029,.44,2.837,1.251,nieve)
   if(d.detalle){
    c(x,y+1.201,v+.388,w,.047,.066,acero)
    c(x,y+2.353,v-.088,w-.031,.046,1.097,marfil)
    for(let t=0;t<n;t++)c(x+w*((t+.5)/n-.5),y+1.09,v+.394,.041,.255,.055,acero)
   }
  }
  if(i)vano(1.114,y+1.529,6.612,3.381,2.161,3,0x53616a)
  for(const [x,v,w] of [[-13.2,-9.105,4.177],[-8.037,-4.325,2.317],[-3.514,-10.247,2.922],[6.514,-10.976,3.432],[12.843,-10.976,3.336]]){
   c(x,y+1.617,v,w,1.235,.103,azul)
   if(d.detalle)c(x,y+1.611,v-.071,.071,1.242,.042,aluminio)
  }
  for(const u of [-16.394,16.371])for(const v of [-5.847,-.931,4.537]){
   c(u,y+1.538,v,.108,1.563,3.156,ventana)
   if(d.detalle){
    c(u,y+.724,v,.266,.093,3.328,cal)
    c(u+Math.sign(u)*.074,y+1.539,v,.047,1.552,.045,aluminio)
   }
  }
 }
 c(1.107,2.012,6.638,3.391,2.639,.083,gris)
 vano(1.107,2.032,6.711,2.079,2.422,2,ventana)
 c(1.114,3.438,8.471,3.748,.287,4.02,cal)
 c(1.153,.449,8.591,3.591,.534,4.182,0xcfbda2)
 d.adoquin(1.124,13.247,3.193,5.881,0xc6ad93)
 for(const [x,w] of [[-8.739,15.668],[9.787,13.247]]){
  const partes=5
  for(let j=0;j<partes;j++){
   const u=x+w*((j+.5)/partes-.5),paso=w/partes,z=14.665,y=suelo(u,z)
   c(u,y-.114,z,paso+.019,.825,.194,nieve)
   c(u-paso/2,y+.96,z,.087,2.371,.125,acero)
   for(const dy of [.416,1.925])c(u,y+dy,z,paso+.012,.069,.058,acero)
   if(d.detalle)for(let k=0;k<15;k++)c(u+paso*((k+.5)/15-.5),y+1.173,z,.031,1.821,.029,acero)
  }
  seto(x,suelo(x,14.22)+.3,14.23,w-.458,x>0?0xb3497b:0)
 }
 d.orientar()
 for(const u of [-14.71,-11.085,-5.127,6.4,9.111,14.193])d.arbol(...punto(u,12.918),5.383+1.089*cos(u),'palma')
}

const frenteCaribe=(()=>{
 const x=-1977.88,z=-1718.75,a=-.853
 const X=-1957.9-2.5*cos(a)+10*sin(a),Z=-1728.2+2.5*sin(a)+10*cos(a)
 return {x,z,a:Math.atan2(X-x,z-Z),elevacion:-.206}
})()

function esquinaVerde(d){
 const X=-2010.3,Z=-1776.5,A=-.782
 const {c,vano,seto}=piezas(d)
 const verde=0x709f91,canto=0x649383,oscuro=0x384442,patio=0xefece5
 const punto=(u,v)=>[X+u*cos(A)+v*sin(A),Z+v*cos(A)-u*sin(A)]
 const y0=(u,v)=>cota(...punto(u,v))-cota(X,Z)
 d.orientar(X,Z,A)
 // Entre el marco verde de la esquina y el muro blanco del fondo se
 // alcanzan a ver la reja y los vanos de ventilación sobre el antepecho.
 c(-.36,5.584,-.32,11.816,13.232,8.792,patio)
 for(let j=0;j<4;j++){
  const y=.36+j*2.937
  c(0,y,0,12.651,.298,9.574,canto)
  c(4.196,y+1.452,3.617,4.203,2.416,2.294,verde)
  c(4.217,y+2.729,3.591,4.174,.252,2.351,gris)
  c(5.881,y+1.591,1.936,.084,2.778,1.013,oscuro)
  c(6.046,y+1.449,-1.417,.278,2.411,5.473,patio)
  c(5.866,y+1.426,-4.42,.821,2.717,.545,verde)
  for(const v of [-3.271,.694])c(5.846,y+1.495,v,.841,2.753,.199,marfil)
  c(6.183,y+1.878,-.81,.068,.556,1.748,ventana)
  c(6.183,y+1.878,-2.356,.068,.556,.951,ventana)
  c(6.224,y+1.185,-1.202,.097,1.176,4.253,nieve)
  c(6.186,y+2.533,-1.362,.21,.647,4.406,patio)
  if(d.detalle){
   for(let k=0;k<8;k++)c(6.269,y+1.44,1.429+k*.133,.033,2.803,.027,oscuro)
   for(const h of [.481,1.777,2.543])c(6.271,y+h,1.926,.043,.039,1.042,oscuro)
   for(const z of [-1.628,-1.05,-.47,.089])c(6.237,y+1.88,z,.06,.558,.047,aluminio)
   c(6.233,y+1.549,-1.192,.132,.071,4.288,cal)
  }
  // El lado de la calle queda oculto en parte por las copas de los árboles.
  for(const [u,w] of [[-4.713,2.664],[-.385,4.085]]){
   if(!j&&u> -1)continue
   vano(u,y+1.421,4.12,w,2.153,3,ventana,nieve)
   c(u,y+.583,4.69,w+.052,.938,.188,verde)
   c(u,y+1.067,4.692,w+.111,.041,.206,cal)
   for(const lado of [-1,1])c(u+lado*(w*.5+.023),y+1.486,4.382,.161,2.861,.694,verde)
  }
  c(-2.717,y+1.441,4.136,.851,2.313,.124,gris)
  for(const u of [-4.638,-1.321,2.414])c(u,y+1.481,-4.753,2.268,1.27,.123,ventana)
  for(const z of [-2.577,1.588])c(-6.293,y+1.576,z,.078,1.62,2.561,ventana)
 }
 c(0,12.192,.004,12.758,.378,9.611,canto)
 c(0,12.396,.004,12.816,.06,9.629,verde)
 // Unidad de aire sobre soportes en la primera franja que se ve en la foto.
 c(6.544,4.824,2.747,.513,.732,1.067,cal)
 if(d.detalle){
  for(let j=0;j<13;j++)c(6.808,4.826,2.435+j*.058,.038,.532,.026,gris)
  for(const z of [2.434,3.054])c(6.525,4.43,z,.62,.075,.069,gris)
  d.viga(6.355,5.14,2.33,6.354,5.683,2.27,.029,marfil)
 }
 vano(-.609,1.699,4.157,2.838,2.436,3,ventana,gris)
 c(-.609,2.955,5.215,3.746,.196,2.568,verde)
 d.adoquin(-.584,7.875,2.538,6.534,0xc4b6a1)
 for(const [u,w] of [[-4.265,4.738],[3.561,5.621]]){
  const y=y0(u,9.548)
  c(u,y+.104,9.548,w,.881,.268,patio)
  for(const h of [.596,1.904])c(u,y+h,9.547,w,.054,.062,oscuro)
  if(d.detalle)for(let i=0;i<35;i++)c(u+w*((i+.5)/35-.5),y+1.278,9.546,.034,1.568,.034,oscuro)
  seto(u,y+.672,9.241,w-.082,0)
 }
 d.orientar()
 d.arbol(...punto(-4.436,7.788),5.518,'arbol')
}

export const rioAltos=[
 {id:'riomar-verde-59b',pisosJuego:4,n:'Esquina verde junto a Trivento',dir:'Carrera 59B · Altos de Riomar',
  x:-2007.385,z:-1755.133,a:-.054,elevacion:-.239,radio:108,
  ocultar:[[-2010.3,-1776.5]],dibujar:esquinaVerde,
  alcance:'Posible Edificio Amsterdam. Costado documentado · altura, entrada y frente estimados',
  edificio:{x:-2010.3,z:-1776.5,h:12.2,ancho:12.62,encuadre:.515,nombre:'Esquina verde'},
  fuente:'https://www.construiza.com/gal_trivento/img/04.jpg'},
 {id:'riomar-caribe-59b',pisosJuego:4,n:'Edificio Caribe',dir:'Carrera 59B #91-22 · Altos de Riomar',
  ...frenteCaribe,radio:121,ocultar:[[-1957.9,-1728.2]],dibujar:caribe,
  alcance:'Frente probable por la vista desde la calle de Trivento · fondo y entrada aproximados',
  edificio:{x:-1957.9,z:-1728.2,h:12.48,ancho:33.311,encuadre:.542,nombre:'Edificio Caribe'},
  fuente:'https://www.construiza.com/gal_trivento/img/01.jpg'},
 {id:'riomar-trivento',pisosJuego:12,n:'Edificio Trivento',dir:'Carrera 59B #91-74 · Altos de Riomar',
  x:-2006.353,z:-1751.907,a:.823777,elevacion:-.226,radio:153,
  ...patioTrivento,ocultar:[[-1969.8,-1767]],dibujar:trivento,alcance:'Acceso, balcón y dos vasos de piscina según fotos. Planta de terraza estimada. Recepción según el proyecto.',
  edificio:{x:-1969.8,z:-1767,h:39.48,ancho:40.682,encuadre:.575,nombre:'Edificio Trivento'},
  fuente:'https://www.construiza.com/gal_trivento/'},
 {id:'riomar-carolina-59b',pisosJuego:4,n:'Edificio Carolina',dir:'Carrera 59B #91-203 · Altos de Riomar',
  x:-2105.729,z:-1835.91,a:-2.576762,elevacion:-.157,radio:112,
  ocultar:[[-2118.6,-1815.6]],dibujar:carolina,alcance:'Escalera y balcones desde la 59B. Posición del rótulo y colores aproximados',
  edificio:{x:-2118.6,z:-1815.6,h:12.48,ancho:17.439,encuadre:.508,nombre:'Edificio Carolina'},
  fuente:'https://www.waze.com/live-map/directions/edificio-carolina-carrera-59-b-91-203-barranquilla?to=place.w.186908782.1868956750.13058666'}
]
