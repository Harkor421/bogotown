// Calle 106 entre carreras 49E y 50. Ver norte/villaTower19.md para
// correspondencias y límites de las fotos. Plantas © colaboradores de OpenStreetMap.
const {PI,sin,cos,atan2}=Math
const eje=1.133-PI
const torre=[-3996.5,-1402.2,1.083-PI],vecina=[-4004.2,-1385.6,eje]
const sede=[-3984,-1428.1,eje],tienda=[-4022.4,-1440.1,1.162]
const cal=0xeae8dd,tiza=0xf4f4f1,arena=0xc9beb0,gris=0x969a9f,aluminio=0xc1c4c1,acero=0x737879,
 sombra=0x303636,carbon=0x323338,vidrio=0x5b7378,agua=0x88b7b2,verde=0x3a5b35
const ficha='https://www.airbnb.com/rooms/1578567961559049832'
const esquina='https://www.fincaraiz.com.co/apartamento-en-arriendo-en-villa-santos-barranquilla/193315530'
const vitrina='https://evendo.com/locations/colombia/barranquilla/villa-santos/shop/ericka-correa'

function base(d,planta){
 d.orientar(...planta)
 const b=(x,y,z,w,h,f,c)=>d.caja(x,y,z,w,h,f,0,c)
 function ventana(x,y,z,w,h,n,t=vidrio){
  b(x,y,z,w+.144,h+.131,.131,aluminio)
  if(d.detalle)b(x,y,z+.069,w,h,.043,t)
  d.cristalClaro(x,y,z+.11,w,h,.039,t)
  if(d.detalle)for(let j=1;j<n;j++)b(x+w*(j/n-.5),y,z+.157,.066,h,.052,tiza)
 }
 function jardinera(x,y,z,w,t=cal){
  b(x,y-.245,z,w,1.113,.836,t)
  b(x,y+.33,z,w-.058,.065,.795,0x66513e)
  const n=Math.ceil(w/.48)
  for(let j=0;j<n;j++)d.mata(x+w*((j+.5)/n-.5),y+.348,z,.618+.242*cos(j*2.53),j*1.77,j%3?verde:0x55703a)
 }
 function laterales(izq,der,f,pisos,nivel,arranque){
  for(let j=0;j<pisos;j++){
   const y=arranque+j*nivel+1.589
   for(const s of [-1,1])for(const v of [-.28,.032,.285]){
    const u=s<0?izq:der
    b(u,y,f*v,.12,1.415,2.119,(j+v*300)%3?vidrio:0x819496)
    if(d.detalle){
     b(u+s*.087,y,f*v,.056,1.451,.059,tiza)
     b(u+s*.066,y-.773,f*v,.212,.104,2.226,tiza)
    }
   }
  }
 }
 return {b,ventana,jardinera,laterales}
}

// Ocho bandas altas. Las ventanas extremas doblan la esquina y tienen
// un peto opaco gris. La franja central lleva dos hojas por planta.
function tower19(d){
 const {b,ventana,jardinera,laterales}=base(d,torre)
 const h=3.068,arranque=4.375,techo=arranque+h*8
 b(.082,1.377,-.496,11.972,6.039,15.338,cal)
 b(.046,arranque+12.273,-.193,12.146,24.549,16.129,cal)
 b(.04,arranque-.104,-.067,12.265,.21,16.494,tiza)
 b(.076,arranque+12.28,7.992,10.136,24.554,.327,cal)
 b(.018,techo+.175,-.1,12.188,.346,16.288,cal)
 b(-1.989,techo+1.124,-1.212,3.315,1.645,4.382,cal)
 b(-1.985,techo+1.995,-1.212,3.528,.14,4.586,tiza)
 for(let j=0;j<8;j++){
  const y=arranque+j*h
  b(.074,y+.026,8.172,10.192,.043,.039,0xada99e)
  for(const s of [-1,1]){
   const x=.024+s*4.892,f=j===0?0x778789:j===6?0x657377:vidrio
   b(x,y+1.539,7.919,2.245,h,.83,cal)
   ventana(x,y+1.855,8.363,2.035,1.42,2,f)
   b(x,y+.988,8.574,2.313,.812,.27,gris)
   b(x,y+2.699,8.535,2.293,.171,.434,tiza)
   b(.028+s*6.185,y+1.907,7.637,.119,1.358,1.211,f)
   b(.028+s*6.185,y+.988,7.726,.266,.815,1.961,gris)
   b(.028+s*6.168,y+2.703,7.741,.278,.173,1.871,tiza)
   if(d.detalle){
    b(x,y+1.406,8.581,2.303,.054,.312,aluminio)
    b(.028+s*6.25,y+1.897,7.535,.058,1.389,.075,aluminio)
    b(x+s*.973,y+1.856,8.49,.062,1.399,.139,tiza)
    if((j===2&&s>0)||(j===5&&s<0))
     d.caja(x+s*.43,y+1.971,8.695,.924,1.091,.065,-s*.413,0x8c9a99)
   }
   b(s*3.267,y+1.741,-8.271,3.319,1.743,.181,vidrio)
   if(d.detalle)b(s*3.267,y+1.741,-8.389,.073,1.757,.111,tiza)
  }
  const u=-.669
  b(u,y+1.536,8.205,1.849,h,.128,0x314352)
  const cielo=j<2?0x82acc4:j<5?0x6089ad:0x506e97
  if(d.detalle)b(u,y+1.538,8.275,1.776,2.941,.044,cielo)
  d.cristalClaro(u,y+.782,8.319,1.765,1.432,.084,cielo)
  d.cristalClaro(u,y+2.276,8.317,1.765,1.462,.085,cielo)
  if(d.detalle&&[1,3,5].includes(j)){
   b(u+.414,y+1.526,8.38,.778,.168,.109,0x2d3643)
   b(u+.414,y+1.644,8.465,.793,.052,.289,acero)
  }
 }
 b(-.669,techo+.177,8.206,1.839,.358,.227,0x617f9e)
 laterales(-6.062,6.116,16.109,8,h,arranque)
 for(let j=0;j<8;j++){
  const y=arranque+j*h
  b(-6.329,y-.05,-2.414,.737,.198,4.631,cal)
  b(-6.615,y+.544,-2.417,.111,1.081,4.592,aluminio)
  if(d.detalle)b(-6.607,y+1.114,-2.416,.172,.103,4.69,cal)
 }

 // Portal 49E-70. El muro con el nombre termina junto a la casa
 // con balcón. La escalera y la rampa tienen el pasamanos en común.
 ventana(-2.634,2.321,7.23,4.783,1.973,3,0x79928d)
 b(2.927,2.319,7.224,2.834,3.693,.192,sombra)
 ventana(2.921,3.66,7.339,2.654,.713,1,0x51756c)
 ventana(2.94,1.91,7.316,2.647,2.652,2,0x364f4c)
 for(const x of [2.684,3.206])b(x,1.911,7.505,.056,.785,.064,aluminio)
 d.panel(1.076,3.323,7.421,0,.793,.741,'villa-tower19-numero',g=>{
  g.font='bold 48px system-ui'
  g.fillStyle='#56544f'
  g.textBaseline='middle'
  g.save()
  g.scale(6.5,1)
  g.fillText('49',3,26,52)
  g.fillText('E',61,61,34)
  g.fillText('70',89,96,61)
  g.restore()
 })
 if(d.detalle){
  b(5.524,3.707,7.262,.331,.348,.182,0x1f6345)
  for(const s of [-1,1])for(const t of [-1,1])
   d.viga(5.524+s*.103,3.71+t*.105,7.359,5.524+s*.039,3.71+t*.042,7.359,.014,tiza)
 }
 b(7.586,1.35,7.409,5.509,3.961,.583,cal)
 b(7.588,3.371,7.383,5.566,.096,.661,acero)
 for(const y of [.893,2.267])b(7.591,y,7.71,5.461,.026,.026,0xb7b4a8)
 d.panel(7.592,1.756,7.741,0,2.361,.849,'villa-tower19',g=>{
  g.fillStyle='#797e82'
  g.font='500 72px system-ui'
  g.textAlign='center'
  g.textBaseline='middle'
  g.save()
  g.translate(512,0)
  g.scale(3.42,1)
  g.fillText('Tower',0,44,269)
  g.fillText('19',-3,95,114)
  g.restore()
 })
 if(d.detalle){
  for(let i=0;i<6;i++)b(2.497,.045-i*.084,7.661+i*.354,2.955,1.059-i*.161,.378,0xc9c1b4)
  for(let i=0;i<15;i++)b(4.59,.059-i*.032,7.532+i*.144,1.239,1.03-i*.065,.156,cal)
  for(const x of [3.907,4.003]){
   for(const z of [7.687,9.447])d.tronco(x,1.007-(z-7.687)*.469,z,.029,.029,.956,acero)
   for(const h of [.424,.79,1.051])d.viga(x,.548+h,7.621,x,-.434+h,9.78,.028,acero)
  }
 }else b(3.065,.085,8.457,4.181,.862,2.246,0xc9c1b4)
 jardinera(7.62,-.109,8.409,4.948)
 jardinera(-2.545,-.073,8.017,5.305)
 d.arbol(-5.761,9.255,6.036,'palma')
 d.orientar()
}

// Extremo contiguo al muro de Tower 19. La planta conserva el retranqueo
// de casi tres metros entre las dos alas que miran a la calle.
function casaBalcon(d){
 const {b,ventana,laterales}=base(d,vecina)
 b(.013,2.553,-1.486,15.844,7.277,13.685,tiza)
 for(const [x,w] of [[-5.804,4.183],[4.669,6.45]]){
  b(x,2.561,6.348,w,7.252,2.48,cal)
  b(x,3.256,7.402,w+.118,.438,1.717,tiza)
  b(x,6.184,7.331,w+.172,.245,1.858,tiza)
  ventana(x,4.889,7.627,x>0?1.782:w*.737,2.207,x>0?2:3,0x6f9996)
  d.cristalClaro(x,4.016,8.281,w-.11,1.117,.081,agua)
  b(x,4.601,8.285,w+.016,.059,.079,acero)
  for(const s of [-1,1]){
   const u=x+s*(w*.5-.044)
   d.cristalClaro(u,4.016,7.925,.079,1.113,.67,agua)
   b(u,4.042,8.302,.053,1.15,.071,acero)
  }
  if(d.detalle){
   for(const t of [-1,1])b(x+t*w*.17,4.043,8.318,.034,1.118,.04,acero)
   d.esfera(x,6.012,7.934,.084,.044,.084,0xefebd3)
  }
 }
 b(.029,6.254,-1.436,15.987,.184,13.901,tiza)
 b(-1.155,6.225,6.679,5.044,.231,3.041,tiza)
 b(-1.173,1.43,5.398,1.948,2.675,.139,carbon)
 ventana(-1.155,4.748,5.4,3.258,1.598,3)
 ventana(4.78,1.703,7.68,4.633,1.791,4)
 b(-5.873,1.346,7.656,3.881,2.882,.133,sombra)
 // Zócalo, travesaños, puntas y perfiles del portón visibles en la foto.
 for(const [x,w] of [[-5.804,4.203],[-1.123,4.832]]){
  b(x,-.25,8.668,w,.61,.257,gris)
  for(const y of [.172,1.804,2.142])b(x,y,8.673,w,.081,.123,aluminio)
  d.verja(x,1.202,8.669,w,2.22,.085,0,gris)
  for(const s of [-1,1])b(x+s*(w*.5-.032),1.085,8.673,.118,2.558,.178,aluminio)
 }
 // La toma desde los hastiales permite completar la segunda terraza.
 b(4.648,6.606,8.203,4.443,1.293,.256,tiza)
 b(4.734,3.485,8.352,5.249,.619,.225,tiza)
 for(const k of [-1,1]){
  const u=4.702+1.787*k
  b(u,3.799,7.925,.583,.329,.516,carbon)
  if(d.detalle)b(u+.25*k,4.012,7.909,.093,.408,.534,sombra)
 }
 b(4.672,.753,8.674,6.673,2.067,.33,cal)
 for(const x of [1.456,7.889])b(x,.878,8.689,.286,2.588,.421,tiza)
 b(4.672,1.941,8.672,6.678,.182,.451,tiza)
 d.verja(5.996,1.977,8.619,3.799,.566,.083,0,gris)
 if(d.detalle){
  for(const x of [2.241,3.403,4.565]){
   b(x,1.132,8.866,1.007,1.294,.077,tiza)
   b(x,1.187,8.918,.855,.844,.033,arena)
   for(let j=0;j<3;j++)b(x,.478+.079*j,8.918,.598,.031,.052,gris)
  }
  d.verja(7.542,4.662,7.986,.651,.922,.049,0,aluminio)
 }
 laterales(-7.928,7.911,15.892,2,3.082,.042)
 for(const x of [-5.331,.248,5.503])for(const y of [1.593,4.536])b(x,y,-8.407,2.471,1.472,.162,vidrio)
 d.orientar()
}

// El extremo junto a la torre muestra paños altos de vidrio, acceso
// oscuro y jardinera. El cuerpo central se distingue desde la calle 106.
function bloque106(d){
 const {b,ventana,laterales,jardinera}=base(d,sede)
 b(-.029,2.545,-.226,35.672,7.357,17.449,cal)
 b(-.036,6.246,-.187,35.882,.18,17.667,tiza)
 for(const [x,w] of [[14.849,5.703],[7.966,7.985]]){
  b(x,4.883,8.599,w,3.177,.928,tiza)
  b(x,6.515,8.553,w+.083,.112,1.134,gris)
  b(x,3.212,8.83,w+.046,.198,1.423,tiza)
 }
 ventana(14.65,4.916,9.124,3.668,2.134,3,0x708680)
 for(const x of [5.405,7.385,9.361])ventana(x,4.847,9.125,1.439,2.286,1,sombra)
 ventana(15.123,1.645,8.602,2.155,2.723,2,0x334346)
 b(15.133,3.057,9.002,2.923,.147,1.222,sombra)
 b(17.181,1.537,8.569,1.026,2.523,.157,gris)
 d.perfiles(17.177,1.551,8.698,1.041,2.466,.107,8,true,cal)
 for(const x of [6.842,10.747])ventana(x,1.669,8.575,2.827,1.845,2)
 jardinera(9.411,-.128,9.772,8.428)
 d.arbol(9.034,10.39,5.946,'palma')
 if(d.detalle){
  for(let i=0;i<4;i++)b(15.126,.119-i*.063,8.904+i*.321,2.151,.433-i*.12,.343,arena)
  for(const x of [13.529,16.834])d.esfera(x,.729,9.511,.532,.978,.542,verde)
 }
 // Frente de dos niveles en Nexdu. La pantalla superior de tres
 // paños se adelanta al acceso. Falta una vista del último módulo izquierdo.
 b(-13.169,3.173,8.739,9.184,.265,.944,tiza)
 for(const x of [-15.193,-10.977]){
  ventana(x,4.769,8.556,3.005,1.917,3)
  ventana(x,1.643,8.546,3.022,2.754,2,0x5a6968)
  b(x,5.989,8.881,3.377,.16,.737,aluminio)
 }
 jardinera(-14.11,-.103,9.486,4.321)
 // Cornisa baja, ranura vertical y hueco horizontal en el cuerpo izquierdo.
 b(-6.56,3.039,8.599,4.117,6.657,.282,tiza)
 b(-6.592,6.385,8.611,4.168,.137,.521,acero)
 ventana(-6.374,4.736,8.779,1.892,1.286,2,0x677677)
 ventana(-6.466,1.507,8.775,2.544,2.866,3,0x52605e)
 b(-3.815,3.741,8.539,1.443,4.98,.257,cal)
 ventana(-3.869,4.126,8.735,.961,1.682,1,0x778380)
 // El módulo central avanza sobre la franja de entrada.
 b(.451,4.759,8.792,6.992,3.243,.883,tiza)
 b(.486,6.43,8.869,7.084,.134,.928,acero)
 b(.456,3.211,8.991,7.092,.208,1.276,tiza)
 b(.398,3.033,9.093,5.646,.158,1.189,0xbcc2bd)
 ventana(.129,4.848,9.267,5.807,1.864,3,0xabc2ba)
 ventana(.119,1.389,8.575,5.403,3.029,4,0x50747c)
 for(const x of [-2.954,3.226])b(x,1.457,8.636,.394,3.411,.401,tiza)
 b(.105,-.261,8.902,5.768,.428,.814,0xc5c7be)
 // Reja, franjas verdes de aparcamiento y palma en primer término.
 b(-8.212,-.317,10.328,.144,.346,3.342,aluminio)
 for(let k=0;k<3;k++)b(-8.207,-.091+k*.84,10.33,.147,.073,3.492,acero)
 for(let k=0;k<4;k++)b(-8.217,.669,8.654+k*1.121,.137,2.12,.085,acero)
 b(-.516,-.298,11.501,1.279,.349,1.12,arena)
 b(-.514,-.112,11.503,1.118,.038,.966,0x695744)
 d.mata(-.794,-.104,11.324,.551,1.514,0x5b6f3e)
 d.mata(-.244,-.104,11.658,.416,2.548,0x496134)
 d.arbol(-.518,11.506,2.971,'palma')
 if(d.detalle){
  b(-3.878,4.184,8.935,.951,.058,.094,tiza)
  b(.112,2.423,8.796,5.412,.067,.059,aluminio)
  for(const x of [.051,.199])b(x,1.149,8.825,.037,.601,.037,acero)
  for(let k=0;k<18;k++)b(-8.218,.656,8.679+k*.187,.139,1.883,.034,gris)
  for(let k=0;k<14;k++){
   const x=-7.689+k*.847
   d.adoquin(x,10.442,.843,2.788,k%2?0x9b9c6e:0xe7e2d4)
   d.adoquin(x,11.933,.846,.178,0xd4d1c7)
  }
 }
 for(const i of [0,1])for(let j=0;j<7;j++)b((j-3)*5.065,1.741+i*3.013,-8.998,2.04,1.444,.151,vidrio)
 laterales(-17.89,17.85,16.811,2,3.08,.052)
 d.orientar()
}

// Local 1. La parte verificable es el escaparate fotografiado por Evendo.
// Las prendas, los bustos y los focos se construyen detrás de la puerta.
function escaparate(d){
 const {b,ventana}=base(d,tienda)
 b(.009,1.202,-1.024,7.548,4.291,6.467,tiza)
 for(const s of [-1,1]){
  b(s*3.696,1.219,3.246,.189,4.283,2.446,cal)
  b(s*3.513,1.766,4.405,.554,3.239,.192,cal)
 }
 b(0,3.316,.038,7.681,.251,8.847,tiza)
 b(0,3.478,4.393,7.731,.272,.184,cal)
 b(-1.213,1.794,4.357,4.001,3.361,.143,0x315457)
 b(-1.218,1.788,4.436,3.772,3.173,.08,vidrio)
 // Dos hojas oscuras con cerradura ovalada y tirador vertical.
 for(const u of [-1.217,.689,3.194])b(u,1.783,4.474,.057,3.156,.087,0x616865)
 b(-1.217,1.709,5.013,.318,.149,.067,aluminio)
 d.tronco(-1.416,1.74,5.096,.027,.027,1.201,aluminio)
 for(const y of [1.179,2.302])b(-1.417,y,5.048,.052,.047,.158,acero)
 b(.76,1.751,4.376,.136,3.271,.2,tiza)
 b(1.997,1.652,4.486,2.377,2.886,.122,0x29494c)
 b(0,.117,3.308,7.281,.196,2.389,0x6f716a)
 if(d.detalle){
  // Panel de vidrio de la derecha. Las figuras se asoman al fondo
  // por delante del respaldo oscuro, que actúa como sombra interior.
  for(const [x,z,h,tono] of [[-.849,4.676,1.906,0x35403f],[.136,4.672,1.883,0x222b32]]){
   d.tronco(x,.719,z,x<0 ? .199 : .252,.124,.977,tono)
   d.tronco(x,1.357,z,.163,.127,.485,tono)
   d.esfera(x,1.522,z,.195,.109,.096,tono)
   d.esfera(x,h-.106,z,.103,.142,.094,0x9baea1)
   d.tronco(x,h-.255,z,.055,.052,.133,0x9baea1)
   for(const s of [-1,1]){
    const gesto=x>0&&s<0
    const codo=x+s*(gesto ? .277 : .223)
    d.viga(x+s*.148,1.531,z,codo,1.257,z+.013,.041,0x9baea1)
    d.viga(codo,1.257,z+.013,x+s*(gesto ? .094 : .183),gesto?1.595:.951,z+.093,.036,0x9baea1)
   }
  }
  for(const x of [-2.574,-1.127,.234]){
   b(x,3.113,4.547,.147,.329,.125,sombra)
   d.esfera(x,2.925,4.547,.071,.064,.079,0xfff0c8)
  }
  b(-1.585,2.451,4.994,.291,.08,.018,0xb45343)
  b(-1.585,2.384,4.994,.291,.047,.018,tiza)
 }
 d.cristalClaro(-1.224,1.738,4.963,3.781,3.022,.045,0x759e9e)
 b(-1.218,1.739,4.994,.027,3.037,.02,acero)
 b(-1.22,.179,4.686,3.948,.139,.716,acero)
 b(-1.22,3.257,4.686,3.948,.141,.716,cal)
 for(const s of [-1,1])b(-1.218+s*1.929,1.704,4.679,.139,3.109,.731,tiza)
 for(const x of [-1.931,1.838])b(x,1.697,-4.301,1.833,1.267,.122,vidrio)
 d.orientar()
}

function vista(id,n,dir,origen,u,v,t,elevacion,pisosJuego,alturaJuego,fuente,alcance,dibujar){
 const [X,Z,A]=origen
 const x=X+u*cos(A)+v*sin(A),z=Z-u*sin(A)+v*cos(A)
 return {id,n,dir,x,z,a:atan2(X+t*cos(A)-x,z-Z+t*sin(A)),elevacion,pisosJuego,alturaJuego,
  fuente,alcance,dibujar,ocultar:[[X,Z]],radio:115}
}
// Las dos tomas usan el mismo eje local del edificio para conservar su
// posición cuando se actualiza el relieve. La segunda encuadra el rótulo.
function foto(vista,nombre,u,v,h,inclinacion,campo,origen=torre){
 const [x,z,a]=origen
 return {vista,nombre,origen:[x,z],ojo:[x+u*cos(a)+v*sin(a),h,z-u*sin(a)+v*cos(a)],
  rumbo:-a,inclinacion,campo}
}
export const villaTower19=[
 {...vista('villa-tower19','Tower 19','Calle 106 #49E-70',torre,5.57,22.084,3.937,-.362,9,30.984,ficha,
  'Acceso y frente según dos galerías · remate y fondo aproximados',tower19),
  perspectivas:[foto('fachada','Torre completa',.082,24.159,1.747,-.445,79),
   {...foto('portal','Placa y acceso',4.822,16.444,1.688,-.092,51),encuadre:.514}]},
 vista('villa-106-balcon','Casa de balcón acristalado','Calle 106 · junto a Tower 19',vecina,-5.314,22.042,-3.148,-.209,2,7.253,ficha,
  'Dos alas según fotos de calle · fondo aproximado',casaBalcon),
 {...vista('villa-106-ventanales','Ventanales de la calle 106','Calle 106 · hacia la carrera 50',sede,12.674,22.979,12.319,-.197,2,6.571,esquina,
  'Frente central y extremo contiguo a Tower 19. El fondo y el ala de la carrera 50 son aproximaciones.',bloque106),
  perspectivas:[foto('centro','Ventanales hacia el centro de la fachada',-1.651,23.361,1.729,-.119,39,sede)]},
 vista('villa-106-vitrina','Vitrina de Ericka Correa','Calle 106 #49E-89 · Local 1',tienda,-1.013,16.478,-1.146,-.094,1,3.614,vitrina,
  'Escaparate según foto · posición probable y envolvente estimada',escaparate)
]
