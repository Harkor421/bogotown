// Carrera 58 entre las calles 82 y 85. La reja y parte del jardín de la
// esquina se reconocen en vistas de 2015. Contornos © colaboradores
// de OpenStreetMap, ODbL. Ver norte/rioPalmarosa.md para referencias.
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
const tonos=[0xeae4d7,0xddd4c7,0xf3f2ed,0xe8dcc3,0xf0ece5,0xe7dcca]
const blanco=0xf2efe9,ocre=0xc5a588,ceniza=0x99958e,metal=0x3d3a37,
 humo=0x38484f,teca=0x8a5a41
const punto=([x,z,A],u,v)=>[x+u*cos(A)+v*sin(A),z-u*sin(A)+v*cos(A)]
// Mayo de 2015. Se reconocen el retorno curvo y los dos paños que
// cierran el jardín. Los apoyos siguen el trazado, no la zanja de la foto.
const aCurva=1.22524
function giro(t){
 return [7.954+5.653*sin(t*aCurva),10.504+5.653*cos(t*aCurva)]
}
const [codo,vuelta]=giro(1),pilares=[]
for(let i=0;i<=5;i++)pilares.push([-4.112+12.066*i/5,16.157])
for(let i=1;i<=4;i++)pilares.push(giro(i/4))
for(let i=1;i<=8;i++){
 const v=vuelta+(-8.461-vuelta)*i/8
 pilares.push([codo+.36*(vuelta-v),v])
}
const cerco=[]
function tramo(a,b,porton=false){
 const [u,v]=a,[x,z]=b,w=Math.hypot(x-u,z-v)
 const g=atan2(v-z,x-u),r=porton?.086:.16,t=r*sin(g),k=r*cos(g)
 const contorno=[[u-t,v-k],[u+t,v+k],[x+t,z+k],[x-t,z-k]].flatMap(([x,z])=>punto(plantas[2],x,z))
 cerco.push({u:(u+x)/2,v:(v+z)/2,g,w,porton,contorno})
}
tramo([-13.06,16.157],pilares[0],true)
for(let i=1;i<pilares.length;i++)tramo(pilares[i-1],pilares[i])

function esquina(d){
 const hierro=0x292b2c,yeso=0xf5f4ed
 for(const {u,v,g,w,porton} of cerco){
  const y=.41+.025*(v-16)
  const b=(a,h,f,c)=>d.caja(u,y+a,v,w+.061,h,f,g,c)
  if(porton){
   b(.334,.958,.119,hierro)
   b(2.058,.092,.118,hierro)
   b(.933,.078,.093,hierro)
   for(let i=0;i<3;i++){
    const x=u+(i-1)*w/3
    d.verja(x,y+1.435,v,w/3,1.487,.037,g,hierro)
    d.caja(x+w/6,y+1.042,v,.096,2.256,.129,g,hierro)
   }
  }else{
   b(.178,1.1,.316,yeso)
   b(.859,.043,.063,hierro)
   b(1.986,.051,.072,hierro)
   d.verja(u,y+1.482,v,w,1.531,.031,g,hierro)
   const x=u-w*.5*cos(g),z=v+w*.5*sin(g)
   d.caja(x,y+1.479,z,.068,1.597,.093,g,hierro)
  }
 }
 const [x,z]=pilares.at(-1)
 d.caja(x,1.263,z,.136,2.61,.136,aCurva,hierro)
 // Jardín recogido tras el muro. Las palmas no crecen sobre la acera.
 for(const [x,z,h] of [[5.82,13.27,8.44],[9.72,11.96,6.08],[11.42,12.33,6.78],[13.49,9.17,5.45]])d.arbol(x,z,h,'palma')
 for(const [x,z,r,h] of [[-.28,13.81,1.08,1.63],[1.87,14.12,1.41,1.4],
   [4.95,12.08,1.38,1.17],[9.98,12.917,1.27,.91],[13.6,7.163,.81,.965],[14.33,4.98,1.176,.83]]){
  d.esfera(x,h,z,r,h*.758,r*.69,x<5?0x526d35:0x466339)
  if(d.detalle){
   d.mata(x+.211,h*.551,z+r*.67,.925,x,0x648041)
   d.mata(x-.383,h*.548,z+r*.75,.81,x+.81,0x728b47)
  }
 }
 // Poste común a las tres imágenes. No se replica el cartel provisional.
 d.tronco(14.797,3.787,8.973,.135,.087,7.447,0xa29a87)
}

function vistaCerco(){
 const [x,z]=punto(plantas[2],19.7925,31.988)
 return {vista:'jardin',nombre:'Jardín de la esquina · referencia de 2015',origen:plantas[2].slice(0,2),
  ojo:[x,2.5634,z],rumbo:-.42833-plantas[2][2],inclinacion:-.036,campo:42}
}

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
 if(i===2){
  // El paño blanco elevado acaba antes del jardín en la foto de la 84.
  // La altura del retorno es tentativa. Se conserva el contorno al suelo.
  bloque([-13.461,10.152,.929,8.234])
  bloque([10.152,13.414,.929,8.234],3.104)
  bloque(piezas[1])
 }else if(i===1){
  bloque([-5.685,-.913,-11.458,7.715])
  bloque([-5.685,-.913,7.715,11.439],3.15)
  bloque(piezas[1])
 }else for(const p of piezas)bloque(p)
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
  ventana(-3.287,4.419,7.715,3.366,1.376)
  for(const y of [1.502,4.338]){
   ventana(2.367,y,4.077,4.484,1.647,humo,5)
   lateralCorto(y,-5.685,-7.517)
   lateralCorto(y,-5.685,5.483)
  }
  function lateralCorto(y,u,v){
   b(u-.044,y,v,.163,1.238,2.782,metal)
   b(u-.13,y,v,.043,1.128,2.654,humo)
  }
  // Al fondo del jardín se insinúa un alero crema. Su relación
  // con esta pieza es probable. No se asigna el faldón verde.
  b(-3.31,3.204,f+.432,5.273,.196,1.126,0xe7d6bb)
  b(-3.31,3.334,f+.917,5.338,.111,.217,blanco)
  for(const u of [-4.713,-1.967])b(u,3.701,10.94,1.739,1.121,.291,blanco)
  b(-5.725,1.512,9.685,.113,3.328,2.954,0xb5a79c)
  jardin(3.676,5.721,2.739,false)
 }else if(i===2){
  // La placa 84-18 se proyecta en el último tercio, cerca del codo.
  puerta(g,f,1.84)
  b(g,2.776,f+.53,3.106,.201,1.395,piedra)
  porton(-9.465,f,6.279,0x513b2c)
  for(const u of [-3.398,2.036,11.165])ventana(u,1.682,f,u>9?2.84:4.377,1.523)
  // Celosías claras y delantal sobre el portón, detrás de la reja.
  b(-9.467,2.953,f+.835,7.409,.364,1.933,blanco)
  b(-9.467,3.23,f+.397,7.179,.232,1.168,blanco)
  for(const y of [4.623,7.73]){
   for(const u of [-10.53,-5.021,.739,5.791])ventana(u,y,f,u>4?3.252:4.341,1.733,humo,5)
   b(-1.664,y-.992,f+.159,23.515,.129,.421,blanco)
   if(d.detalle){
    for(const u of [-12.174,-8.829,-6.604]){
     const v=f+.271
     d.perfiles(u,y,v,.881,1.683,.086,8,true,blanco)
     for(const t of [-1,1])b(u+t*.461,y,v,.042,1.731,.133,blanco)
    }
   }
  }
  // Paño claro hacia la calle 84 detrás de las palmas.
  b(10.183,6.174,4.581,.127,6.14,7.23,blanco)
  b(13.45,1.304,4.581,.124,3.747,7.229,blanco)
  b(11.826,3.221,8.171,3.365,.256,.286,blanco)
  b(13.392,3.215,4.598,.254,.273,7.4,blanco)
  lateral(7.309,-3.714,4.818)
  esquina(d)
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
 const y=i===2?3.243:i===3?.89:i===1?1.785:2.013
 return {id:'riomar-'+id,n,dir:dir+' · Riomar',x,z,a:-A,radio:133,
  elevacion:i===2?-.361:i===3?-.095:-.045,alturaJuego:h,pisosJuego:pisos,ocultar:[[X,Z]],
  perspectivas:[
   toma(i,'acera','Desde el andén',u,v,y,u,f,1.733,58),
   toma(i,'planta','Planta y retiro',0,v,h+18.33,0,.711,h-.845,66),
   ...extra
  ],
  edificio:{x:X,z:Z,h,ancho,nombre:n,encuadre:.532},
  fuente:i===0?'https://barranquilla.gov.co/documento/res_0035-2011/?version=1#page=2':
   i===2?'https://www.elheraldo.co/barranquilla/2015/05/01/fotos-asi-quedaron-las-obras-de-canalizacion-en-arroyo-de-la-calle-84-con-carrera-58-193614/?openSidebar=true':
   'https://www.openstreetmap.org/way/'+osm,
  ...(i===2?{solidos:cerco.map(p=>p.contorno),altosSolidos:cerco.map(p=>p.porton?2.16:2.25)}:{}),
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
  'Reja curva, zócalo blanco y palmas según fotos de 2015. El alzado de tres pisos y el estado actual siguen por contrastar.',[
   toma(2,'retorno','Costado de la calle 84',17.825,-3.235,3.981,7.309,-3.715,3.637,62),
   vistaCerco()
  ]),
 destino(3,'59-junto-angolo','Costado de la 59 junto a L’Angolo','Carrera 59 entre calles 82 y 84',1417001795,
  'Dos niveles provisionales. Planta junto al ala del hotel. Relación entre edificios sin confirmar.'),
 destino(4,'58-84-62','Planta de 18 metros sobre la 58','Carrera 58 cerca de #84-62',696668464,
  'Planta de unos 18 m de frente y dos pisos.'),
 destino(5,'58-84-38','Frente angosto de la 58','Carrera 58 cerca de #84-38',696668465,
  'Planta de 9,45 m de ancho y dos niveles.')
]
