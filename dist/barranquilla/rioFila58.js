// Cuatro plantas del costado par de la 58 vistas desde la 57.
// Fuentes y límites del registro en norte/rioFila58.md.
// Plantas de © colaboradores de OpenStreetMap (ODbL).
const {sin,cos,atan2}=Math
const tiza=0xf1f0eb,niebla=0xd9dad7,concha=0xded1c2,hueso=0xe7dfd1,
 cuarzo=0xc6c3bf,aluminio=0xc3c8c9,sombra=0x273439,grafito=0x30343a,
 gris=0x878583,agua=0x26a9bf,hielo=0x70c5ca,cristal=0x416371,
 vidrio=0x536a74,crudo=0xaea79a,piso=0xcbb8a3,cafe=0x58382d,
 laurel=0x3e633a,lima=0x779541

// Coordenadas locales. El origen es la cota de la huella. La cara +Z
// mira al andén. Las placas aproximadas se usan solo para el buscador.
const turquesa=[-1696.2,-1276.5,-.49085]
const visera=[-1673.9,-1269.4,-.4885]
const roseta=[-1658.8,-1257.6,-.44951]
const terraza=[-1644.5,-1248.6,-.44909]
function entorno(d,q){
 d.orientar(...q)
 const c=(x,y,z,w,h,f,t,a=0)=>d.caja(x,y,z,w,h,f,a,t)
 function vano(x,y,z,w,h,t,n=3,marco=aluminio){
  c(x,y,z,w,h,.126,marco)
  c(x,y,z+.079,w-.119,h-.11,.067,t)
  if(!d.detalle)return
  d.perfiles(x,y,z+.124,w-.06,h-.067,.035,n,false,marco)
  c(x,y-h*.5,z+.053,w+.135,.061,.273,marco)
  c(x,y+h*.42,z+.116,w-.131,.053,.021,0x8fabae)
 }
 function lateral(x,z,w,y,h,t){
  const s=Math.sign(x)
  c(x,y,z,.129,h,w,grafito)
  c(x+s*.076,y,z,.058,h-.12,w-.13,t)
  if(d.detalle){
   c(x+s*.101,y,z,.042,h-.06,.059,niebla)
   c(x+s*.041,y-h*.5,z,.233,.067,w+.144,niebla)
  }
 }
 function puerta(x,z,w,t=cafe){
  c(x,1.713,z,w,2.326,.157,grafito)
  c(x,1.704,z+.094,w-.16,2.27,.087,t)
  if(!d.detalle)return
  for(let k=1;k<8;k++)c(x,.621+k*.264,z+.139,w-.157,.016,.013,grafito)
  c(x+.342*w,1.616,z+.215,.078,.713,.063,aluminio)
 }
 function seto(x,z,w,y,t=laurel){
  c(x,y-.285,z,w,.413,.567,cuarzo)
  d.esfera(x,y,z,w*.509,.389,.39,t)
  if(!d.detalle)return
  for(let i=0;i<Math.ceil(w*2);i++){
   const u=x-w*.47+.47*i
   d.esfera(u,y+.115+.063*sin(i*21),z+.072*cos(i),.331,.31,.351,i%3?t:lima)
   if(i%2===0)d.mata(u,y-.184,z+.221,.564+.149*cos(i),i*7,lima)
  }
 }
 function cochera(x,z,w,p){
  c(x,.502,z,w,.229,p,piso)
  if(!d.detalle)return
  for(let i=0;i<Math.floor(p/.89);i++)c(x,.622,z-p*.5+.432+.889*i,w,.018,.024,crudo)
  for(let j=1;j<w;j++)c(x-w*.5+j,.62,z,.024,.016,p,crudo)
 }
 function equipo(x,y,z){
  c(x,y+.076,z,1.157,.152,.819,gris)
  c(x,y+.499,z,1.097,.73,.654,niebla)
  d.viga(x-.112,y+.479,z+.332,x-.112,y+.479,z+.374,.291,gris)
  if(d.detalle){
   d.viga(x-.112,y+.479,z+.38,x-.112,y+.479,z+.411,.233,grafito)
   d.viga(x-.112,y+.479,z+.414,x-.112,y+.479,z+.435,.071,aluminio)
   for(let k=-3;k<=3;k++)c(x-.112,y+.479+k*.058,z+.439,.476,.022,.021,aluminio)
  }
 }
 return {c,vano,lateral,puerta,seto,cochera,equipo}
}

// Paños turquesa, pasaje central a doble altura y ventana lateral azul.
function ventanas(d){
 const {c,vano,lateral,puerta,seto,cochera,equipo}=entorno(d,turquesa)
 // La esquina trasera de la casa es diagonal. Se conserva el retranqueo
 // escalonando el cuerpo bajo por detrás de la cornisa.
 c(.198,2.827,3.473,18.81,6.594,12.965,tiza)
 c(5.22,2.828,-8.061,8.868,6.594,10.246,tiza)
 for(let i=0;i<10;i++){
  const x=.346-i*.982,f=9.38-i*.988
  c(x,2.823,-2.989-f*.5,.997,6.594,f,tiza)
 }
 c(0,6.158,2.456,18.627,.184,14.792,niebla)
 c(5.267,6.212,-8.759,8.737,.14,8.443,niebla)
 for(const s of [-1,1]){
  const x=s*6.433
  c(x,4.76,11.474,6.384,3.194,3.858,tiza)
  c(x,3.451,11.594,6.615,.267,4.413,niebla)
  c(x,6.327,11.582,6.651,.275,4.491,tiza)
  c(x,6.544,13.54,6.632,.366,.203,tiza)
  vano(x,4.929,13.424,4.033,1.609,s>0?agua:0x26a6bc,3,tiza)
  vano(x,1.934,10.004,5.747,2.459,s>0?0x535b61:sombra,3,grafito)
  for(const u of [-1,1])c(x+u*2.998,1.914,12.99,.297,3.034,.574,tiza)
  c(x,3.687,13.666,6.584,.172,.221,tiza)
  if(d.detalle)for(let k=-4;k<5;k++)
   c(x+k*.402,4.911,13.536,.19,1.334,.016,k%2?hielo:0x32b2be)
 }
 c(0,6.073,11.383,6.834,.556,4.494,tiza)
 c(0,6.55,13.583,6.937,.379,.208,tiza)
 c(0,3.41,10.014,5.43,5.834,.139,gris)
 vano(.013,4.823,10.119,4.87,2.193,sombra,3,grafito)
 puerta(.03,10.174,2.136)
 for(const s of [-1,1]){
  c(s*2.291,3.384,12.548,.696,6.128,.921,niebla)
  c(s*2.261,3.901,11.779,1.019,.214,2.751,tiza)
  c(s*3.052,4.323,12.291,.509,4.014,2.247,tiza)
  seto(s*2.262,14.243,1.389,1.016)
 }
 for(let i=0;i<3;i++)c(0,.534+i*.091,14.916-i*.426,3.412,.201,.436,niebla)
 for(const z of [-8.493,-3.382,1.746,6.812]){
  lateral(9.603,z,2.333,4.732,1.474,cristal)
  c(9.887,5.61,z,.812,.144,2.567,0x3678b7)
 }
 for(const x of [-4.982,5.361])equipo(x,6.257,5.1)
 c(1.133,6.672,1.721,4.619,.943,2.81,tiza)
 c(1.136,7.19,1.718,4.813,.134,2.994,niebla)
 cochera(6.417,15.377,5.625,9.56)
 d.adoquin(.071,17.714,2.79,5.309,cuarzo)
 d.adoquin(6.422,20.726,5.635,1.156,cuarzo)
 c(-5.292,.698,19.214,7.442,.559,.274,tiza)
 d.verja(-5.292,1.59,19.212,7.396,1.263,.039,0,gris)
 seto(-4.764,18.847,5.91,.907)
 d.arbol(-8.316,15.28,6.724,'copa')
 d.arbol(9.615,18.276,5.597,'copa')
 d.orientar()
}

// El vidrio oscuro del fondo se reconoce por encima del pabellón bajo.
// La copa redondeada oculta buena parte de la entrada en las fotos.
function viseraNegra(d){
 const {c,vano,lateral,puerta,seto,cochera,equipo}=entorno(d,visera)
 c(-4.484,2.805,-8.585,7.093,6.56,10.443,tiza)
 c(-.62,2.829,-4.509,4.08,6.596,2.878,tiza)
 c(-.015,2.822,1.195,15.892,6.574,9.082,tiza)
 c(-.038,1.399,9.579,15.937,3.847,8.348,tiza)
 c(-.06,3.397,9.847,16.287,.25,8.596,niebla)
 for(const s of [-1,1]){
  const x=s*7.869
  c(x,3.838,.948,.252,7.051,9.354,tiza)
  c(x,3.833,9.936,.232,.677,8.416,tiza)
  c(x,6.882,.181,.326,.513,7.024,tiza)
  c(x,6.114,5.998,.324,1.74,1.342,tiza)
  for(const z of [.324,3.528])lateral(x,z,2.111,4.949,1.632,vidrio)
 }
 c(.037,3.8,14.021,16.162,.691,.256,tiza)
 c(1.046,4.89,5.746,11.942,2.312,.324,grafito)
 vano(.985,4.903,5.955,11.491,2.19,0x263e43,5,grafito)
 c(0,6.221,1.537,16.26,.255,9.697,tiza)
 c(0,6.495,6.284,16.142,.315,.227,grafito)
 c(0,6.444,6.592,15.957,.197,.528,sombra)
 c(-6.411,4.914,5.846,2.26,2.907,.616,tiza)
 c(2.263,6.815,-.35,4.223,1.094,4.646,tiza)
 c(2.272,7.384,-.372,4.458,.109,4.827,cuarzo)
 c(-4.533,6.28,-8.945,7.147,.399,9.983,tiza)
 equipo(-6.133,6.37,1.684)
 vano(-3.764,1.884,13.808,6.376,2.457,vidrio,3,grafito)
 puerta(.916,13.806,1.574)
 vano(4.721,1.938,13.81,4.316,1.886,sombra,3,grafito)
 c(-3.019,3.178,14.531,9.811,.221,2.113,niebla)
 for(const x of [-7.622,.408])c(x,1.93,15.176,.214,2.822,.271,tiza)
 cochera(-3.837,19.611,6.002,11.886)
 d.adoquin(-3.821,26.241,6.012,1.268,piso)
 d.adoquin(.811,20.442,1.759,12.654,crudo)
 d.arbol(-5.07,20.451,7.802,'copa')
 d.arbol(5.121,19.961,5.838,'copa')
 for(const x of [2.541,4.867,7.03]){
  seto(x,24.323,2.163,1.137)
  if(d.detalle)for(let j=0;j<6;j++)d.mata(x-.786+j*.313,.867,23.744,1.092+.109*sin(j),j,laurel)
 }
 c(4.898,.817,25.161,6.153,.473,.311,tiza)
 for(let i=0;i<4;i++){
  c(1.867+i*2.016,1.531,25.16,.124,2.062,.123,grafito)
  if(i<3)d.verja(2.874+i*2.016,1.688,25.164,1.911,1.24,.042,0,grafito)
 }
 d.orientar()
}

// Abertura redonda en el antepecho, retorno blanco y color arcilla
// a la izquierda. La copa cubre el paño inferior derecho.
function patio(d){
 const {c,vano,lateral,puerta,seto,cochera,equipo}=entorno(d,roseta)
 c(0,2.839,1.586,12.529,6.672,14.814,tiza)
 c(1.54,2.824,-6.833,9.298,6.66,2.367,tiza)
 c(-1.099,2.821,-9.184,3.971,6.673,3.244,tiza)
 c(.018,4.674,9.678,12.529,2.871,1.977,tiza)
 c(.047,3.378,9.776,12.846,.247,2.662,niebla)
 c(.051,6.176,1.883,12.734,.234,17.692,niebla)
 c(.04,6.337,10.621,12.709,.366,.21,tiza)
 for(const x of [-6.141,6.106]){
  c(x,6.362,1.712,.184,.411,17.916,tiza)
  for(const z of [-4.214,-.727,2.43,5.748]){
   lateral(x*1.019,z,1.719,4.692,1.375,cristal)
   lateral(x*1.019,z,1.726,1.904,1.487,vidrio)
  }
 }
 c(3.752,6.46,-1.491,3.788,.39,4.486,cuarzo)
 equipo(-4.764,6.304,5.821)
 equipo(-3.357,6.304,5.821)
 c(-3.691,4.827,10.688,3.71,.984,.172,gris)
 vano(-3.691,4.836,10.771,3.462,.864,0x273139,2,grafito)
 d.viga(.076,5.086,10.602,.076,5.086,10.789,.363,cuarzo)
 d.viga(.076,5.086,10.796,.076,5.086,10.847,.246,sombra)
 d.ventanaArco(3.263,4.559,10.681,2.307,2.113,.16,hueso)
 d.ventanaArco(3.259,4.554,10.795,2.029,1.864,.108,sombra)
 if(d.detalle){
  c(3.254,4.521,10.868,.077,1.796,.067,gris)
  c(3.254,4.872,10.864,1.984,.063,.063,gris)
 }
 c(-4.026,1.91,9.015,4.206,2.603,.149,0xa97155)
 vano(-3.892,1.923,9.093,3.439,1.766,vidrio,3,grafito)
 puerta(-.998,9.068,1.451,0x884d37)
 vano(2.885,1.933,9.063,5.029,2.391,cristal,3,niebla)
 c(-.416,3.094,10.903,11.591,.169,3.845,tiza)
 for(const x of [-5.928,-.029,5.125])c(x,1.691,12.377,.139,2.777,.158,gris)
 cochera(-3.032,15.607,5.694,12.74)
 d.adoquin(-3.028,22.522,5.661,1.206,piso)
 d.adoquin(.856,15.879,1.782,12.797,cuarzo)
 d.arbol(3.626,17.513,7.274,'copa')
 d.arbol(-6.085,15.726,6.001,'palma')
 seto(3.674,20.68,4.953,.973)
 c(4.047,.662,21.141,4.512,.421,.26,tiza)
 d.verja(4.047,1.348,21.139,4.391,1.004,.043,0,grafito)
 d.orientar()
}

// Una segunda fachada estrecha, con paños gris azulado y una
// marquesina oscura sobre la terraza.
function cubierta(d){
 const {c,vano,lateral,puerta,seto,cochera,equipo}=entorno(d,terraza)
 c(.032,2.779,-1.276,8.997,6.586,12.513,concha)
 c(.027,4.739,6.082,8.963,2.699,2.549,concha)
 c(.041,3.383,6.101,9.193,.266,3.624,hueso)
 c(.033,6.143,.018,9.237,.201,15.418,niebla)
 vano(.147,4.764,7.414,7.88,2.063,0x314d5e,5,grafito)
 for(const s of [-1,1]){
  const x=s*4.145
  c(x,4.794,7.338,.606,2.529,.602,hueso)
  c(x,1.883,7.182,.317,2.855,.385,hueso)
  c(x,6.526,1.573,.185,.623,12.277,tiza)
  for(const z of [-5.51,-1.657,2.087]){
   lateral(s*4.501,z,1.711,1.949,1.271,cristal)
   lateral(s*4.501,z,1.586,4.603,1.451,vidrio)
  }
 }
 c(0,6.419,7.523,8.519,.338,.242,tiza)
 c(-.027,6.303,3.747,8.037,.115,7.331,gris)
 for(const x of [-3.747,.212,3.979])for(const z of [.113,6.064])
  c(x,7.124,z,.112,1.575,.111,grafito)
 c(.116,7.913,3.037,7.972,.166,6.352,sombra)
 c(.104,8.027,3.033,7.832,.082,6.229,0x575f65)
 c(.024,7.151,-2.747,6.559,1.846,4.841,tiza)
 c(.036,8.067,-2.746,6.767,.131,5.12,cuarzo)
 vano(.485,7.182,-.254,4.191,1.456,vidrio,3,grafito)
 equipo(1.426,6.242,-6.182)
 if(d.detalle)for(let j=0;j<12;j++)c(-3.5+j*.641,8.091,3.048,.041,.064,6.179,gris)
 vano(-1.714,1.832,5.02,4.616,2.453,vidrio,3,grafito)
 puerta(1.55,5.031,1.646)
 c(3.187,1.921,5.203,1.455,2.819,.549,hueso)
 cochera(-1.939,13.471,4.392,15.127)
 d.adoquin(1.517,13.827,1.614,14.742,piso)
 c(3.304,.852,19.224,1.964,.53,.248,tiza)
 d.verja(3.304,1.48,19.219,1.896,.796,.039,0,gris)
 seto(3.014,15.336,2.278,.915)
 d.arbol(-4.185,14.642,4.996,'copa')
 d.arbol(4.948,17.396,6.31,'palma')
 d.orientar()
}

function casa(id,n,dir,Q,calle,mira,h,ancho,dibujar,dron,alcance){
 const [X,Z,A]=Q
 const pos=(u,v)=>[X+u*cos(A)+v*sin(A),Z-u*sin(A)+v*cos(A)]
 const [x,z]=pos(...calle),[u,v]=pos(...mira)
 function vista(vista,nombre,i,j,y,r,s,inclinacion,campo){
  const [m,l]=pos(i,j),[k,g]=pos(r,s)
  return {vista,nombre,origen:[X,Z],ojo:[m,y,l],rumbo:atan2(k-m,l-g),inclinacion,campo}
 }
 return {id:'riomar-'+id+'-58',n,dir:'Carrera 58 · cerca de 85-'+dir+' · Riomar',
  x,z,a:atan2(u-x,z-v),radio:130,elevacion:-.143,
  pisosJuego:2,alturaJuego:h,ocultar:[[X,Z]],dibujar,
  edificio:{x:X,z:Z,h,ancho,encuadre:.505,nombre:n},
  perspectivas:[
   vista('aerea','Desde el costado de la 57',...dron),
   vista('cubierta','Vista elevada del frente',
    1.091,calle[1]+1.822,17.343,0,mira[1]-3.456,.713,58)
  ],
  alcance,fuente:'https://ddes.co/proyecto-arte57/'}
}
export const rioFila58=[
 casa('turquesa','Casa de las ventanas turquesa',112,turquesa,[1.34,24.851],[.512,12.814],6.73,19.733,ventanas,
  [-9.871,27.92,9.582,-.482,13.176,.264,45],
  'Frente blanco, dos vanos turquesa, pórtico y toldo lateral vistos desde Arte 57. Fondo y distribución inferior estimados.'),
 casa('visera','Casa de la visera negra',80,visera,[.337,30.939],[.337,9.402],6.65,16.192,viseraNegra,
  [7.818,30.639,11.616,-.379,7.518,.278,42],
  'Volumen oscuro retranqueado tras el árbol, pabellón y azotea claros. Posición del paño de vidrio y acceso aproximados.'),
 casa('oculo','Casa del patio y la ventana redonda',62,roseta,[-1.34,26.879],[-.45,10.323],6.56,12.651,patio,
  [-8.716,27.068,10.357,-.267,9.881,.257,43],
  'Segundo nivel blanco con óculo y abertura arqueada. Los árboles tapan parte del frente. Acceso, laterales y cubierta aproximados.'),
 casa('terraza','Casa de la terraza cubierta',48,terraza,[1.342,25.011],[.224,7.262],6.59,9.21,cubierta,
  [-3.188,23.181,10.618,-.218,6.623,.269,38],
  'Paños azul gris y cubierta oscura en dos vistas de dron. Ubicación probable por secuencia de casas, planta baja y fondo estimados.')
]
