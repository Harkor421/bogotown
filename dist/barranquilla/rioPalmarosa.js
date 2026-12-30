// Carrera 58 entre las calles 82 y 85. Los seis modelos siguen en nivel
// planta. Contornos © colaboradores de OpenStreetMap, ODbL. Contraste
// con nomenclatura y referencias visuales en norte/rioPalmarosa.md.
const {sin,cos,atan2}=Math
// Centro, giro, número de plantas, altura, eje de entrada, andén,
// piezas en coordenadas izquierda, derecha, fondo y frente.
const plantas=[
 [-1290.6,-1079.2,-.441786,2,6,.82,14.376,
  [[-6.264,6.241,-8.131,8.252]]],
 [-1366.6,-1137.7,1.153554,2,6,-3.271,21.465,
  [[-5.685,-.913,-11.458,11.439],[-.913,5.776,-6.175,4.077]]],
 [-1377.7,-1123.2,-.417243,3,9.36,7.743,18.134,
  [[-13.461,13.414,.929,8.234],[-13.461,7.309,-8.177,.929]]],
 [-1281.7,-1128.7,2.687534,2,6,-.532,19.397,
  [[-7.026,6.192,-11.281,8.994]]],
 [-1412.3,-1146.8,-.429515,2,6.24,-1.236,25.341,
  [[-9.107,9.067,-13.356,13.378]]],
 [-1396.8,-1139,-.429515,2,6.24,1.434,24.724,
  [[-4.785,4.657,-12.799,12.751]]]
]
const tonos=[0xeae4d7,0xddd4c7,0xe9e4da,0xe8dcc3,0xf0ece5,0xe7dcca]
const blanco=0xf2efe9,ocre=0xc5a588,ceniza=0x99958e,metal=0x3d3a37,
 humo=0x38484f,teca=0x8a5a41
const punto=([x,z,A],u,v)=>[x+u*cos(A)+v*sin(A),z-u*sin(A)+v*cos(A)]
function pintar(d,i){
 const [x,z,A,n,h,g,,piezas]=plantas[i],f=piezas[0][3]
 const tono=tonos[i],piedra=i%2?ocre:blanco
 d.orientar(x,z,A)
 const b=(u,y,v,w,al,l,c)=>d.caja(u,y,v,w,al,l,0,c)
 function bloque([l,r,t,o],alto=h){
  const u=(l+r)/2,v=(t+o)/2,w=r-l,L=o-t
  b(u,(alto-1.214)/2,v,w,alto+.926,L,tono)
  b(u,alto-.106,v,w,.092,L,piedra)
  b(u,alto-.032,v,w-.018,.064,L-.018,0xbdb6ab)
 }
 for(const p of piezas)bloque(p)
 function ventana(u,y,v,w,alto,vidrio=0x60737b,k=3){
  b(u,y,v+.026,w,alto,.106,metal)
  b(u,y,v+.092,w-.102,alto-.114,.045,vidrio)
  if(!d.detalle)return
  if(sin(u*2.41+y)>.31)b(u-w*.248,y,v+.136,w*.399,alto-.173,.025,0xaea99c)
  d.cristalClaro(u,y,v+.171,w-.141,alto-.118,.032,0x6e787b)
  d.perfiles(u,y,v+.21,w-.08,alto-.061,.055,k,false,metal)
  b(u,y-alto*.5,v+.098,w+.123,.084,.333,piedra)
 }
 function porton(u,v,w,c){
  b(u,1.002,v+.083,w,2.911,.185,metal)
  if(d.detalle){
   b(u,1.052,v+.173,w-.219,2.637,.044,c)
   d.perfiles(u,1.075,v+.205,w-.142,2.464,.043,8,true,metal)
   b(u,1.128,v+.217,.063,2.4,.074,metal)
  }
 }
 function puerta(u,v,w=1.485){
  b(u,.945,v+.056,w,2.981,.158,metal)
  b(u,.918,v+.149,w-.163,2.806,.066,i%2?teca:0x694c3a)
  if(!d.detalle)return
  b(u-w*.34,1.088,v+.242,.043,.608,.079,ceniza)
  b(u,2.211,v+.198,w-.203,.176,.037,humo)
 }
 function jardin(u,v,w,flor){
  if(!d.detalle)return
  b(u,.166,v,w,.755,.81,ocre)
  for(let j=0;j<4;j++){
   const x=u+w*(j-1.5)*.233
   d.esfera(x,.611,v,w*.168,.255+.057*(j%3),.39,j%2?0x788747:0x4d6b42)
   d.mata(x,.713,v+.23,.621,i+j,0x647f42)
   if(flor)d.racimo(x,.829,v+.134,.338,i+j,0xb24983)
  }
 }
 function lateral(u,v,w,signo=1){
  for(let j=0;j<n;j++){
   const y=1.684+j*3.033
   b(u+.018*signo,y,v,.048,1.473,w,metal)
   b(u+.053*signo,y,v,.04,1.336,w-.118,0x687577)
   if(d.detalle){
    b(u+.065*signo,y-.734,v,.195,.074,w+.12,piedra)
    b(u+.087*signo,y,v,.034,1.376,.053,metal)
   }
  }
 }
 // Umbrales con distinta cota. La acera de la 59 está casi 1 m
 // más abajo que la referencia de terreno en el centro del lote.
 if(i===0){
  puerta(g,f)
  porton(-3.442,f,4.763,ceniza)
  ventana(3.918,1.711,f,3.125,1.584)
  b(.82,2.775,f+.418,2.574,.163,1.096,piedra)
  for(const u of [-3.511,3.427])ventana(u,4.406,f,4.58,1.664,humo,5)
  ventana(-.056,4.392,f,.735,1.921,0x72858a,2)
  lateral(6.241,-4.723,2.275)
  lateral(6.241,3.172,2.391)
  jardin(4.311,9.629,2.94,false)
 }else if(i===1){
  // El eje de la T se orienta a la 84. Ni el acceso ni el uso se
  // deducen de la forma del contorno. La segunda pieza es más corta.
  puerta(g,f,1.726)
  ventana(-3.287,4.419,f,3.366,1.376)
  for(const y of [1.502,4.338]){
   ventana(2.367,y,4.077,4.484,1.647,humo,5)
   lateralCorto(y,-5.685,-7.517)
   lateralCorto(y,-5.685,6.583)
  }
  function lateralCorto(y,u,v){
   b(u-.044,y,v,.163,1.238,2.782,metal)
   b(u-.13,y,v,.043,1.128,2.654,humo)
  }
  b(-3.334,2.698,f+.241,2.826,.161,.697,piedra)
  jardin(3.676,5.721,2.739,false)
 }else if(i===2){
  // La placa 84-18 se proyecta en el último tercio, cerca del codo.
  puerta(g,f,1.84)
  b(g,2.776,f+.53,3.106,.201,1.395,piedra)
  porton(-9.465,f,6.279,ceniza)
  for(const u of [-3.398,2.036,11.165])ventana(u,1.682,f,u>9?2.84:4.377,1.523)
  for(const y of [4.623,7.73]){
   for(const u of [-10.494,-5.158,.298,5.651,10.492])
    ventana(u,y,f,u>10?4.104:4.694,1.767,humo,5)
   b(-.035,y-.992,f+.159,26.845,.129,.421,piedra)
  }
  lateral(13.414,4.617,4.61)
  lateral(7.309,-3.714,4.818)
  jardin(1.856,10.725,4.171,true)
 }else if(i===3){
  // La última crujía sigue el borde oblicuo de 13,20 m sobre la 59.
  d.orientar(x,z,2.76954)
  bloque([-7.77,5.282,7.963,10.815],5.92)
  puerta(-1.394,10.815)
  porton(-5.142,10.815,4.621,teca)
  ventana(2.453,1.363,10.815,4.044,1.612,humo)
  for(const u of [-5.682,-1.527,2.657])ventana(u,4.263,10.815,3.54,1.582)
  b(-1.327,2.919,10.991,12.783,.218,.445,piedra)
  for(let j=0;j<4;j++)b(-1.422,-.5-j*.126,11.132+j*.322,2.392,1.092,.332,0xd7cfc1)
  d.orientar(x,z,A)
  lateral(-7.026,-4.097,2.453,-1)
 }else if(i===4){
  puerta(g,f)
  porton(4.421,f,6.996,ceniza)
  ventana(-5.503,1.718,f,5.226,1.574,humo,5)
  for(const u of [-6.969,-2.785,1.418,5.957])ventana(u,4.516,f,u>5?4.574:3.526,1.637)
  b(g,2.756,f+.424,2.625,.196,1.132,piedra)
  for(const v of [-8.279,-1.006,6.811])lateral(9.067,v,3.718)
  jardin(-5.934,15.145,4.546,true)
 }else{
  puerta(g,f,1.327)
  porton(-2.124,f,4.717,teca)
  ventana(3.397,1.43,f,1.501,1.386,humo,2)
  ventana(-2.057,4.504,f,4.412,1.746,0x70858b,5)
  ventana(2.466,4.504,f,3.204,1.746)
  b(-.081,3.016,f+.148,9.421,.19,.487,piedra)
  for(const v of [-7.148,1.057,8.431])lateral(4.657,v,3.033)
  jardin(3.575,14.972,1.83,false)
 }
 d.orientar()
}

function toma(i,vista,nombre,u,v,y,tu,tv,ty,campo=57){
 const o=plantas[i],[x,z]=punto(o,u,v),[X,Z]=punto(o,tu,tv)
 return {vista,nombre,origen:o.slice(0,2),ojo:[x,y,z],rumbo:atan2(X-x,z-Z),
  inclinacion:atan2(y-ty,Math.hypot(x-X,z-Z)),campo}
}
function destino(i,id,n,dir,osm,alcance,extra=[]){
 const o=plantas[i],[X,Z,A,pisos,h,u,v,piezas]=o,[x,z]=punto(o,u,v)
 const f=i===3?10.886:piezas[0][3],ancho=i===1?11.46:piezas[0][1]-piezas[0][0]
 const y=i===3?.89:i===1?1.785:2.013
 return {id:'riomar-'+id,n,dir:dir+' · Riomar',x,z,a:-A,radio:133,
  elevacion:i===3?-.095:-.045,alturaJuego:h,pisosJuego:pisos,ocultar:[[X,Z]],
  perspectivas:[
   toma(i,'acera','Desde el andén',u,v,y,u,f,1.733,58),
   toma(i,'planta','Planta y retiro',0,v,h+18.33,0,.711,h-.845,66),
   ...extra
  ],
  edificio:{x:X,z:Z,h,ancho,nombre:n,encuadre:.532},
  fuente:i===0?'https://barranquilla.gov.co/documento/res_0035-2011/?version=1#page=2':
   'https://www.openstreetmap.org/way/'+osm,
  alcance:alcance+' Distribución de vanos, entrada y acabados estimados.',
  dibujar(d){pintar(d,i)}}
}
export const rioPalmarosa=[
 destino(0,'palmarosa-58','Edificio Palmarosa','Carrera 58 #82-40',697240951,
  'Identificación probable por placa y ubicación. Dos niveles provisionales, sin foto propia.'),
 destino(1,'ala-84-58','Planta en T junto a la 84','Calle 84 entre carreras 58 y 59',697242598,
  'Contorno de dos brazos desiguales. Altura, uso y orientación del acceso pendientes.',[
   toma(1,'ala','Cuerpo transversal',5.837,14.471,4.761,1.415,4.077,3.55,61)
  ]),
 destino(2,'58-84-18','Esquina de la 58 con la 84','Carrera 58 cerca de #84-18',697242599,
  'Planta en L de tres pisos. La vista aérea no distingue el frente.',[
   toma(2,'retorno','Costado de la calle 84',17.825,-3.235,3.981,7.309,-3.715,3.637,62)
  ]),
 destino(3,'59-junto-angolo','Costado de la 59 junto a L’Angolo','Carrera 59 entre calles 82 y 84',1417001795,
  'Dos niveles provisionales. Planta junto al ala del hotel. Relación entre edificios sin confirmar.'),
 destino(4,'58-84-62','Planta de 18 metros sobre la 58','Carrera 58 cerca de #84-62',696668464,
  'Planta de unos 18 m de frente y dos pisos.'),
 destino(5,'58-84-38','Frente angosto de la 58','Carrera 58 cerca de #84-38',696668465,
  'Planta de 9,45 m de ancho y dos niveles.')
]
