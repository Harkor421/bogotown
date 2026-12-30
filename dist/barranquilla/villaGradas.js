// Extremos de la tribuna y de la recta de Villa Santos. Las vistas miran
// las fachadas contrastadas en las fotos, sin trasladar las porterías.
// Ver source/barranquilla/norte/villaGradas.md para las correspondencias.

const {PI,sin,cos,atan2}=Math
const blanco=0xeeeeda,hueso=0xf3f3ee,crema=0xe5d7ad,marfil=0xf5e7c3,
 aluminio=0xd7dfe1,perla=0xc6c7c6,antracita=0x393d40,
 piedra=0x968f86,caoba=0x813d31,
 vidrio=0x42535c,oscuro=0x34383d,sombra=0x77756c
const parque=[-3487,-1223.5,1.166]
const cumbrera=[-3445.9,-1138.8,-2.282]
const ventanaLarga=[-3469.4,-1109.4,-2.087]
const escalon=[-3480.6,-1091.2,-2.038]
const obra=[-3547.1,-1127,-2.013]

function piezas(d,centro){
 d.orientar(...centro)
 const b=(x,y,z,w,h,l,c,a=0)=>d.caja(x,y,z,w,h,l,a,c)
 function vano(x,y,z,w,h,c=vidrio,a=0,n=2){
  const u=sin(a),v=cos(a)
  b(x,y,z,w+.163,h+.163,.145,perla,a)
  b(x+u*.08,y,z+v*.08,w,h,.103,c,a)
  if(d.detalle){
   for(let j=1;j<n;j++){
    const p=(j/n-.5)*w
    b(x+p*v+u*.145,y,z-p*u+v*.145,.048,h,.046,aluminio,a)
   }
   b(x+u*.048,y-h*.5-.091,z+v*.048,w+.26,.095,.396,hueso,a)
  }
 }
 function pasamanos(x,y,z,w){
  b(x,y+.968,z,w,.079,.086,antracita)
  for(const s of [-1,1])b(x+s*(w-.062)*.5,y+.48,z,.077,.956,.086,antracita)
  if(d.detalle){
   for(const h of [.198,.431,.664])b(x,y+h,z,w,.045,.058,antracita)
   for(let j=1;j<Math.ceil(w/1.37);j++)b(x+w*(j/Math.ceil(w/1.37)-.5),y+.48,z,.055,.959,.069,antracita)
  }
 }
 return {b,vano,pasamanos}
}

function trasLaTribuna(d){
 const {b,vano,pasamanos}=piezas(d,parque)
 // El filo frente al graderío tiene cinco paños de fondo distinto. La
 // secuencia de retranqueos sigue los doce vértices de la planta 751602086.
 for(const [j,[i,f,z,h]] of [
  [-10.606,-5.696,-2.962,17.88],[-5.696,-3.24,-.765,17.76],
  [-3.24,2.926,1.979,17.62],[2.926,6.093,4.001,17.58],
  [6.093,10.644,7.388,17.59]
 ].entries()){
  const x=(i+f)/2,w=f-i
  b(x,h*.5-1.513,(z-7.438)/2,w,h+3.026,z+7.438,j%2?marfil:crema)
  b(x,h+.057,(z-7.438)/2,w,.116,z+7.438,perla)
  b(x,h+.272,z,w,.586,.132,marfil)
  if(j===1||j===3)b(x,h+.285,z+1.09,.166,.614,2.228,crema)
 }
 for(let j=0;j<6;j++){
  const y=1.674+2.844*j
  for(const u of [-8.957,-7.104])vano(u,y,-2.949,1.093,.867,oscuro)
  vano(-1.451,y,1.998,1.317,1.226,antracita)
  vano(.908,y,1.998,1.119,1.234,oscuro)
  // Antepecho junto al retorno, con la carpintería un metro atrás.
  vano(4.383,y,4.033,2.386,2.022,vidrio,0,3)
  b(4.527,y-1.121,5.196,3.278,.298,2.48,marfil)
  if(j===1||j===3){
   b(4.518,y-.54,6.343,3.198,.845,.168,marfil)
   b(4.518,y-.061,6.328,3.247,.101,.244,aluminio)
  }else pasamanos(4.523,y-.969,6.319,3.023)
  vano(9.262,y+.148,7.421,.833,.61,oscuro)
  for(const z of [-5.423,-1.821,1.884,5.51])vano(10.655,y,z,1.868,1.221,vidrio,PI/2)
  for(const x of [-8.341,-4.637,.339,4.371,8.051])vano(x,y,-7.453,2.562,1.665,vidrio,PI,3)
  if(d.detalle){
   for(const x of [-2.457,1.329])b(x,y-1.126,2.267,.904,.553,.391,aluminio)
   b(5.832,y+.518,4.366,.287,1.233,.268,sombra)
  }
 }
 b(6.179,8.988,6.621,.461,18.25,1.773,crema)
 b(8.719,17.843,.342,3.481,.446,13.797,marfil)
 b(1.919,18.68,-3.357,8.467,2.486,6.159,0xbd856d)
 b(1.919,19.958,-3.357,8.633,.158,6.352,hueso)
 b(.036,19.944,-1.491,3.086,.312,2.031,piedra)
 for(const x of [-9.988,-5.417,9.974])b(x,18.054,-4.932,.616,1.198,.584,crema)
 // La foto de abril de 2018 muestra los retornos orientados hacia la
 // otra curva. Huecos cortos, un vano alto y bajantes sobre el paño ciego.
 for(const [x,z] of [[-10.647,-5.009],[-5.742,-1.789],[-3.287,.354]]){
  for(let j=0;j<6;j++){
   const y=1.732+j*2.844
   if(x< -9)vano(x,y,z,1.663,1.13,oscuro,-PI/2)
   else if(j!==3)vano(x,y,z,.764,j===2?1.106:.556,antracita,-PI/2)
  }
  b(x-.082,8.93,z+.791,.091,17.782,.103,0xccbf94)
 }
 for(const [x,z] of [[-10.397,-2.83],[-3.077,2.066],[2.977,4.089],[10.474,7.494]]){
  b(x,8.868,z,.176,18.067,.152,0xefdfb1)
  if(d.detalle)for(let i=0;i<6;i++)b(x,1.449+i*2.853,z+.063,.214,.088,.116,0xb7a67c)
 }
 // Jardín del lateral de la carrera 51.
 for(const z of [-5.563,1.184,6.671])d.arbol(12.319,z,5.399+.143*z,'palma')
 d.orientar()
}

function casaDeLaRecta(d){
 const {b,vano,pasamanos}=piezas(d,cumbrera)
 b(0,2.73,0,15.198,10.23,11.843,hueso)
 // Dos planos continuos, hastiales blancos y canalón claro. El borde
 // longitudinal se ve en las tomas de abril y noviembre de 2018.
 b(0,7.858,0,15.196,.176,11.922,hueso)
 d.tejado(0,7.913,0,15.859,2.09,12.579,0x797a7b,true)
 b(0,10.081,0,15.959,.143,.186,perla)
 for(const s of [-1,1]){
  d.tejado(7.94*s,7.877,0,.108,2.092,12.568,hueso,true)
  for(const x of [-7.999,7.999])d.viga(x,10.07,0,x,7.948,s*6.268,.098,hueso)
  b(0,7.904,s*6.221,15.893,.202,.175,aluminio)
  for(let j=0;j<2;j++){
   const y=1.927+j*3.31
   for(const z of [-3.55,-.584,3.41])vano(s*7.628,y,z,1.872,1.544,oscuro,s*PI/2)
   for(const x of [-5.177,-.112,5.031])vano(x,y,-5.947,3.575,1.852,vidrio,PI,3)
  }
 }
 // Las cajas de los equipos se proyectan sobre la pared, por debajo de
 // las ventanas de servicio. El último paño mira a la torre de luz.
 for(let j=0;j<2;j++){
  const y=1.947+j*3.614
  for(const [x,w] of [[-6.339,1.448],[-4.321,1.126],[-1.716,1.811],[.548,1.257],[3.586,1.856],[5.811,1.22]])
   if(x<2||!j)vano(x,y+.387,5.961,w,1.442,oscuro,0,w>1.5?2:1)
  for(const x of (j?[-5.947,-1.464]:[-5.947,3.479])){
   b(x,y-.822,6.246,1.304,.824,.559,0xc3b6aa)
   b(x,y-.756,6.533,1.064,.573,.039,0x827b73)
   if(d.detalle){
    d.perfiles(x,y-.748,6.58,1.07,.592,.05,8,true,aluminio)
    for(const s of [-1,1])b(x+s*.513,y-1.282,6.269,.071,.104,.747,sombra)
    b(x+.695,y-.691,6.098,.06,1.375,.068,piedra)
   }
  }
 }
 b(0,3.811,6.047,15.508,.142,.332,perla)
 // El anuncio más reciente muestra además una terraza al extremo derecho.
 b(5.147,3.728,7.017,4.983,.219,2.272,hueso)
 vano(5.086,5.419,6.092,4.647,2.729,vidrio,0,4)
 pasamanos(5.146,3.849,8.065,4.917)
 for(const x of [2.717,7.544])b(x,1.826,7.987,.158,3.726,.156,hueso)
 // El toldo azul aparece también en la ortofoto, contra el muro de la casa.
 b(4.797,2.983,7.839,5.708,.107,3.888,0x2b5791)
 b(4.797,2.872,9.734,5.755,.214,.105,0x24416b)
 for(const x of [2.055,7.564])b(x,1.464,9.541,.098,3.015,.102,perla)
 if(d.detalle)for(let j=0;j<15;j++)b(2.187+.373*j,3.049,7.834,.051,.039,3.861,0x4068a2)
 // Hasta el muro gris de la recta, tres bancales se ajustan al lindero
 // oblicuo del patio contiguo, con árboles agrupados en el jardín.
 for(let j=0;j<3;j++){
  const iz=-10.227-j*.503
  b((8.227+iz)*.5,-2.352,8.001+4.206*j,8.227-iz,4.491,4.216,0x758956)
 }
 b(-1.802,-2.252,18.744,20.377,4.508,.284,0x79828d)
 // Entrante donde termina el muro de la piscina vecina.
 b(-11.369,-2.223,16.437,.712,4.39,4.437,0x858c91,-.124)
 b(-11.921,-1.863,19.388,.229,5.253,1.724,0x858c91,-.124)
 b(-11.787,-.111,18.444,.437,.172,3.043,perla,-.124)
 b(-1.477,-.708,18.956,19.862,1.551,.315,0x697583)
 b(-1.477,.091,18.906,19.886,.099,.459,0x9299a2)
 b(8.274,-1.488,12.373,.238,5.742,12.986,0x948883)
 b(8.274,1.366,12.373,.293,.128,13.048,perla)
 for(const [x,z,r] of [[-6.491,11.727,4.264],[-1.177,13.46,5.229],[5.154,11.959,5.734]]){
  d.arbol(x,z,r)
  d.mata(x+.764,-.071,z+1.432,r*.364,x,0x355535)
 }
 for(let j=0;j<9;j++)d.esfera(-9.945+j*2.077,.314,17.684,1.221,.649,1.071,j%2?0x536c39:0x486238)
 d.orientar()
}

function casaHorizontal(d){
 const {b,vano}=piezas(d,ventanaLarga)
 b(0,2.157,3.195,14.587,8.905,9.506,hueso)
 b(1.816,2.191,-4.857,7.742,8.827,6.378,hueso)
 b(6.376,2.248,-1.751,1.809,8.732,.84,blanco)
 // Paño horizontal inciso y celosía color ladrillo de la ventana derecha.
 vano(-3.308,4.69,7.991,6.112,1.267,oscuro,0,4)
 b(-3.31,4.668,8.161,6.287,.053,.05,aluminio)
 vano(2.051,5.53,7.991,3.189,.913,caoba,0,3)
 if(d.detalle)for(let j=0;j<7;j++)b(2.071,5.143+.126*j,8.126,3.286,.052,.104,0xb7806d)
 b(5.815,4.577,7.96,2.96,4.055,.331,hueso)
 for(const x of [-4.804,-.284,4.206])vano(x,1.714,7.991,3.859,2.312,vidrio,0,3)
 b(.128,3.238,8.948,14.561,.261,2.571,hueso)
 for(const x of [-6.883,.014,6.925])b(x,1.517,9.986,.238,3.277,.246,blanco)
 for(const s of [-1,1])for(let i=0;i<2;i++){
  const y=1.781+i*3.205
  for(const z of [.357,4.823])vano(7.324*s,y,z,2.263,1.37,vidrio,s*PI/2)
  vano(1.724+s*2.017,y,-8.004,2.856,1.451,vidrio,PI)
 }
 b(.102,6.679,3.179,14.985,.172,9.876,perla)
 b(-.086,6.899,7.983,14.737,.518,.184,hueso)
 b(1.815,6.751,-4.762,8.061,.319,6.473,perla)
 b(-.964,7.059,1.467,5.625,.627,3.691,blanco)
 b(0,-1.054,10.603,15.297,1.966,5.613,piedra)
 b(0,-.088,10.603,15.341,.088,5.621,0x829355)
 b(0,.116,13.372,15.371,.392,.21,blanco)
 for(const x of [-6.872,6.419])d.arbol(x,12.693,x<0?3.56:5.486)
 for(let j=0;j<9;j++)d.esfera(-7.109+j*1.772,.298,11.105,1.075,.587,.707,j%2?0x517d39:0x367345)
 d.orientar()
}

function bloque49(d){
 const {b,vano,pasamanos}=piezas(d,escalon)
 // Cuerpo blanco de la esquina, con dos entrantes de 90 cm en la medianera.
 b(.024,4.986,-6.241,14.598,15.106,6.261,hueso)
 b(.45,4.989,.067,13.688,15.117,6.526,blanco)
 b(.867,5.019,6.319,12.873,15.092,6.054,hueso)
 b(-5.181,5.148,7.06,1.795,14.855,4.665,hueso)
 for(let j=0;j<4;j++){
  const y=1.668+3.116*j
  // Tres vanos oscuros superpuestos y un balcón en el nivel inferior.
  vano(1.742,y,9.371,2.413,1.913,antracita,0,3)
  b(-3.532,y,9.399,3.718,2.779,.164,aluminio)
  vano(-3.504,y,9.535,3.096,2.219,vidrio,0,3)
  b(-3.518,y-1.147,9.981,3.842,.259,1.316,hueso)
  pasamanos(-3.518,y-1.013,10.518,3.742)
  if(j===0){
   vano(4.944,1.756,9.424,2.531,1.697,oscuro)
   b(1.574,3.11,10.451,10.136,.287,2.25,hueso)
  }
  for(const [x,z] of [[-7.361,-7.365],[-7.361,-4.621],[-6.437,.311],[-6.124,6.865]])vano(x,y,z,1.615,1.482,vidrio,-PI/2)
  for(const z of [-6.826,-1.798,3.212,7.381])vano(7.391,y,z,2.512,1.865,vidrio,PI/2)
  for(const x of [-4.577,.125,4.511])vano(x,y,-9.404,3.052,1.717,vidrio,PI,3)
 }
 b(-5.701,6.342,9.809,.318,12.763,1.681,hueso)
 b(-1.471,6.34,9.773,.289,12.767,1.666,hueso)
 b(.674,12.611,5.72,13.721,.26,9.566,hueso)
 b(-.054,12.751,-2.926,14.8,.424,12.932,hueso)
 b(1.817,13.455,-4.712,5.217,1.526,5.819,hueso)
 b(1.805,14.297,-4.701,5.492,.191,6.17,perla)
 b(-3.231,12.83,9.302,5.843,.291,.21,hueso)
 b(.534,-1.215,11.839,13.563,2.369,5.111,piedra)
 b(.534,-.061,11.839,13.622,.112,5.147,0x799355)
 for(const x of [-4.136,5.406])d.arbol(x,13.072,x>0?5.736:3.779)
 d.orientar()
}

function estructura49(d){
 const {b}=piezas(d,obra)
 const losa=0x9a988c,hierro=0x608d7b,oxido=0x8f684e
 // Forjado en L y saliente del frente. El ala de mayor fondo se alinea
 // con el muro que queda junto al canal, donde la pendiente es más fuerte.
 for(const [x,z,w,l] of [[.06,6.662,30.33,15.776],[-13.387,-8.876,3.677,15.358],[-.427,15.584,6.051,2.079]]){
  b(x,2.869,z,w,.472,l,losa)
  b(x,3.116,z,w-.229,.058,l-.229,0xafa891)
  b(x,-1.849,z,w-.344,3.169,l-.427,0x746c5d)
  b(x,1.111,z,w-.566,3.112,l-.686,0x393730)
 }
 // Vanos abiertos bajo losas escalonadas. No se dibujan cristaleras,
 // pisos residenciales ni rótulos sobre la estructura sin terminar.
 for(const x of [-14.784,-11.216,-7.122,-3.171,2.505,6.88,10.95,14.821]){
  const z=x===2.505||x===-3.171?16.399:14.336
  b(x,.876,z,.571,4.061,.659,piedra)
  b(x,2.31,z-.044,.816,.648,.784,losa)
  if(d.detalle){
   for(let j=0;j<3;j++)b(x+(j-1)*.125,1.052+.361*cos(x+j),z+.332,.071,1.546+.401*sin(x+3*j),.016,oxido)
  }
 }
 for(let i=0;i<8;i++)b(-14.899,.713,-16.161+4.306*i,.611,4.143,.758,losa)
 for(const s of [-1,1]){
  b(s*14.997,2.548,6.504,.557,.745,15.864,piedra)
  b(s*14.961,3.231,6.504,.287,.353,15.891,losa)
  for(let i=0;i<6;i++)b(s*14.913,.818,-.511+2.882*i,.728,4.311,.674,losa)
 }
 for(let j=0;j<2;j++)b(-13.334,2.504,-8.99-j*4.141,3.651,.771,.595,losa)
 for(const z of [-.824,4.14,8.159]){
  for(const x of [-14.236,-10.871,-5.921,-1.065,3.793,8.749,13.611]){
   const h=2.968+.328*cos(x*.641+z)
   for(const s of [-1,1])b(x+.142*s,3.123+h/2,z,.109,h,.236,hierro)
   if(d.detalle)for(let j=0;j<8;j++)b(x,3.186+j*h*.123,z,.368,.039,.296,0x7aa289)
   b(x,3.165,z,.488,.156,.418,sombra)
  }
 }
 for(let j=0;j<13;j++){
  b(-14.663,4.523,-15.971+j*1.109,.174,2.853,.167,hierro)
  if(d.detalle)b(-14.335,4.439,-15.971+j*1.109,.091,2.688,.079,oxido)
 }
 if(d.detalle){
  for(let j=0;j<9;j++)b(-13.823+j*3.38,3.151,6.448,.041,.018,15.022,0x7a7062)
  for(let j=0;j<5;j++)b(0,3.15,-.618+3.619*j,29.738,.021,.053,0x80796c)
 }
 for(let j=0;j<7;j++)d.esfera(-13.478+4.397*j,-.172,17.313,2.689,1.838,1.644,j%2?0x486233:0x6d853f)
 d.orientar()
 d.arbol(-3546.74,-1145.84,6.433)
 d.arbol(-3568.29,-1122.84,6.826)
}

const balcon='https://cdn2.infocasas.com.uy/repo/img/682de8e278eb4_infocdn__ysp6dwcbdxvwdnvupykh6xekmixgqth20jdamihnjpg.jpg'
function vista([X,Z],x,z,elevacion,alturaJuego,pisosJuego){
 return {x,z,a:atan2(X-x,z-Z),elevacion,radio:119,ocultar:[[X,Z]],alturaJuego,pisosJuego}
}
export const villaGradas=[
 {id:'villa-park-tribuna',n:'Park 100 · Costado de la tribuna',dir:'Calle 100 con carrera 51',
  fuente:'https://pbs.twimg.com/media/Df2glTSWkAAwALE.jpg',
  alcance:'Bloque escalonado junto a la tribuna · la foto no identifica la portería',
  perspectivas:[{vista:'retornos',nombre:'Retornos de Park 100',origen:[-3471.986,-1174.126],ojo:[-3507.828,20.6,-1179.453],
   rumbo:0.44690,inclinacion:0.23933,campo:31,encuadre:0.45}],
  ...vista(parque,-3460.08,-1222.85,-.337,20.1,6),dibujar:trasLaTribuna},
 {id:'villa-recta-gris',n:'Casa de la recta',dir:'Calle 99 · Villa Santos',
  fuente:balcon,alcance:'Ventanas, equipos y toldo hacia la pista · frente de calle estimado',
  perspectivas:[{vista:'jardin',nombre:'Toldo y jardín de la recta',origen:[-3471.986,-1174.126],ojo:[-3480.456,13,-1146.229],
   rumbo:1.68718,inclinacion:0.15552,campo:39,encuadre:0.617}],
  ...vista(cumbrera,-3467.359,-1167.524,-.239,10.16,3),dibujar:casaDeLaRecta},
 {id:'villa-recta-ventana',n:'Casa de la ventana horizontal',dir:'Calle 99 · Villa Santos',
  fuente:balcon,alcance:'Banda horizontal y ventana alta · fachada posterior',
  ...vista(ventanaLarga,-3491.756,-1146.792,-.184,7.37,2),dibujar:casaHorizontal},
 {id:'villa-curva-49d',n:'Edificio blanco de la curva',dir:'Calle 99 junto a la 49D',
  fuente:balcon,alcance:'Vanos oscuros y ala escalonada · la planta baja y la altura son estimaciones',
  ...vista(escalon,-3501.254,-1140.894,-.201,14.4,4),dibujar:bloque49},
 {id:'villa-obra-49d',n:'Estructura de la 49D',dir:'Carrera 49D junto al patinódromo',
  fuente:balcon,alcance:'Losa y refuerzos expuestos en el anuncio de venta · estado actual por comprobar',
  ...vista(obra,-3552.349,-1162.627,-.109,6.43,1),dibujar:estructura49}
]
