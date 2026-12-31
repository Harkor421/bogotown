// Manzana de las carreras 57 y 58 hacia la 86. Ver rioCubiertas86.md.
// Contornos de © colaboradores de OpenStreetMap, ODbL.
import {viviendaDeRiomar} from './rioEsquina58.js'

const vuelo='https://ddes.co/proyecto-arte57/'
const cal=0xf2f1ec,hueso=0xe4dfd4,marco=0x34373a,arena=0xbcae9c,cedro=0x885b42

// En el quiebro del fondo, la teja asoma sobre un paño rojizo entre
// machones claros. A la izquierda del paño queda un volumen más bajo.
function faldones({d,c,m,r,puerta,ventana,alero,persiana,jardin}){
 persiana(2.474,4.317,arena)
 puerta(8.296,1.854,cedro)
 ventana(6.199,1.791,1.49)
 ventana(10.871,1.768,1.775)
 for(const x of [2.132,6.309,10.157])ventana(x,4.42,3.013,1.576)
 alero(6.012,2.979,11.947,1.243)
 jardin(10.856,1.748,1.667)
 c(10.231,4.734,-27.393,11.707,2.515,.202,0xae6348)
 c(10.191,5.06,-27.515,6.631,.51,.131,0x754c3d)
 c(10.207,5.04,-27.594,6.384,.317,.066,marco)
 for(const x of [4.538,15.86])c(x,4.793,-27.522,.481,2.523,.757,cal)
 c(10.224,6.007,-27.541,12.191,.277,.92,cal)
 c(.991,5.955,-24.246,6.387,.221,.686,hueso)
 d.tejado(m+10.188,6.048,r-24.108,12.093,1.087,7.734,0xc97955,true)
 d.tejado(m+6.038,6.053,r-14.177,11.144,.85,15.409,0xb96240)
 d.tejado(m+1.048,6.012,r-21.852,6.419,.667,5.124,0xcf8058)
 d.tejado(m+12.438,6.039,r-10.882,7.361,.897,7.516,0xcf8869)
 if(!d.detalle)return
 c(10.206,7.157,-24.123,12.176,.098,.201,0xdd9a7a)
 for(let i=0;i<38;i++)c(4.332+.318*i,6.125,-27.962,.096,.079,.158,0xe0a286)
 for(let j=0;j<11;j++)for(const u of [5.607,14.816])
  c(u,3.739+.2*j,-27.504,1.613,.016,.03,0xd79c75)
}

// La cubierta clara conserva dos grupos oscuros. Las divisiones de panel
// se dibujan por filas y columnas sobre una sola placa por grupo.
function paneles({d,c,w,m,r,puerta,ventana,persiana}){
 persiana(11.576,4.824,hueso)
 puerta(6.89,1.613)
 ventana(3.011,1.651,3.841,1.271)
 c(7.714,3.133,.367,w,.242,.662,cal)
 c(9.857,4.572,.098,10.828,2.767,.231,0xe3d8ce)
 c(7.739,6.011,-11.241,15.698,.167,22.752,cal)
 c(7.742,6.102,-11.253,15.226,.065,22.004,0xc1c4c3)
 // Carpintería continua en la esquina que da a la 57.
 c(13.47,4.605,.265,3.697,1.484,.123,0x353e42)
 c(15.364,4.619,-1.469,.289,1.482,3.458,0x404c4d)
 c(11.528,4.553,.312,.173,2.274,.363,cal)
 c(13.557,5.579,.272,4.29,.223,.73,cal)
 c(15.542,5.582,-1.555,.48,.222,3.633,cal)
 c(15.412,4.69,-11.578,.226,2.681,15.76,0xdacfc2)
 c(15.533,4.858,-15.425,.101,.592,4.353,marco)
 // Marquesina en L, entre el retorno del vidrio y la casa de la franja.
 c(16.541,3.551,-4.419,2.462,.163,9.934,cal)
 c(17.702,3.389,-4.41,.122,.264,9.943,hueso)
 c(15.539,2.973,-4.451,.121,.957,7.719,0x747f80)
 for(const z of [-.376,-8.549])c(17.563,1.477,z,.17,4.106,.17,cal)
 if(d.detalle)for(let i=0;i<9;i++)c(16.51,3.439,-.657-i*.963,2.166,.094,.086,arena)
 ventana(2.74,4.673,3.471)
 for(const [u,v,W,F] of [[10.375,-5.786,8.58,7.862],[8.155,-15.725,13.258,5.829]]){
  c(u,6.304,v,W+.154,.241,F+.154,0x9299a1)
  c(u,6.472,v,W,.134,F,0x414f67)
  if(!d.detalle)continue
  const N=Math.round(W/1.13),K=Math.round(F/1.93)
  for(let i=0;i<=N;i++)c(u+W*(i/N-.5),6.557,v,.044,.053,F,0x97a2b5)
  for(let k=0;k<=K;k++)c(u,6.556,v+F*(k/K-.5),W,.052,.047,0x96a3b3)
 }
 c(5.146,6.496,-6.496,1.526,.792,1.552,0xbab6ad)
 c(5.141,6.911,-6.498,1.633,.106,1.635,hueso)
 if(!d.detalle)return
 for(const u of [11.786,13.568,15.357])c(u,4.605,.361,.071,1.476,.074,cal)
 for(const v of [-.066,-1.621,-3.172])c(15.556,4.615,v,.087,1.564,.091,cal)
 for(let i=0;i<9;i++)c(15.621,4.858,-17.438+.503*i,.102,.603,.027,0x9b928d)
}

function trinitaria({d,c,m,r,puerta,persiana,w}){
 persiana(4.01,6.419,0xd6cfc2)
 puerta(9.026,1.817,0x574239)
 c(14.146,1.392,.117,7.889,3.493,.272,0xf2eee6)
 c(14.033,.575,.247,7.731,1.044,.128,arena)
 c(w/2,3.309,-3.219,w+.215,.168,6.817,cal)
 c(8.176,3.432,.033,12.991,.223,.688,arena)
 for(let j=0;j<24;j++){
  const x=2.063+j*.515,z=.139+.246*Math.sin(j*1.72)
  d.esfera(m+x,3.759+.111*Math.cos(j*2.11),r+z,.514,.355,.617,j%3?0x694654:0x5f6347)
  if(!d.detalle)continue
  for(let i=0;i<3;i++)d.esfera(m+x+.179*Math.sin(2*i+j),3.62+.255*i+.09*Math.cos(j+i),
   r+z+.488,.202,.19,.214,[0xaa3c65,0xba5169,0x852954][(i+j)%3])
 }
 for(const x of [.321,7.596,10.31])c(x,1.499,.377,.343,3.333,.522,cal)
}

function largo({d,c,m,r,w,ventana,puerta,persiana,alero,jardin}){
 // La placa se proyecta sobre el tercio de la calle 86.
 puerta(29.006,2.342,0x614335)
 alero(28.889,3.576,5.752,2.373,cal)
 for(const x of [26.375,31.345])c(x,1.668,2.139,.297,3.916,.298,arena)
 for(const x of [3.152,9.398,15.636,21.873,35.388]){
  if(x<11)persiana(x,5.481,0xcfc7b8)
  else{
   ventana(x,1.843,4.499,1.641)
   jardin(x,4.605,2.741)
  }
  ventana(x,5.662,4.469,2.096,0x4c504b)
  c(x,4.347,.448,5.161,.247,.998,cal)
 }
 c(19.422,3.779,.16,w,.326,.641,hueso)
 c(28.901,5.702,.128,4.281,2.964,.53,0xa55f43)
 for(const x of [27.866,29.952])ventana(x,5.584,1.411,1.838,0x56544b,.39)
 c(w/2,7.765,.433,w+.194,.227,1.152,0xb96549)
 d.tejado(m+19.605,8.002,r-5.735,38.464,1.067,11.216,0xb36e52)
 if(d.detalle)for(let i=0;i<8;i++)d.adoquin(m+28.985,r+1.131+i*1.161,2.835,1.122,hueso)
}

function umbral({d,c,m,r,ventana,persiana,jardin}){
 persiana(4.367,6.967,0x9f9689)
 c(10.198,1.437,-1.439,2.35,2.951,.288,cedro)
 c(10.229,4.647,-1.426,2.214,2.406,.269,0x516265)
 c(10.201,3.224,-.088,2.67,.225,3.15,cal)
 c(10.197,6.097,-.523,2.834,.185,2.21,hueso)
 for(const x of [2.274,6.461])ventana(x,4.682,2.923)
 ventana(14.251,1.554,3.658)
 ventana(14.251,4.579,3.833)
 jardin(14.26,4.713,2.208)
 if(d.detalle)for(let k=0;k<9;k++)d.adoquin(m+10.149,r-.919+k*1.068,2.61,1.022,arena)
}

function brazos({c,w,ventana,puerta,alero,jardin}){
 puerta(4.838,1.775)
 ventana(1.811,1.688,3.174)
 ventana(6.921,1.828,1.637)
 ventana(4.143,4.703,5.787,1.559)
 alero(w*.5,3.055,w+.081,1.363)
 c(10.688,2.91,-3.096,5.083,.209,1.154,hueso)
 jardin(10.737,4.377,-1.837)
}

function naranja({d,c,w,m,r,ventana,puerta,alero,jardin}){
 puerta(5.359,1.654)
 ventana(2.243,1.779,2.834)
 ventana(2.083,4.401,2.711)
 ventana(5.974,4.401,2.898)
 alero(w*.5,2.976,w,1.279)
 jardin(2.122,3.222,1.452)
 c(11.827,3.076,-1.801,7.373,.206,1.493,cal)
 d.tejado(m+4.069,6.013,r-4.594,8.147,1.008,9.363,0xd28b64)
 d.tejado(m+5.765,6.033,r-14.377,15.356,1.317,9.772,0xd47e54)
 d.tejado(m+2.814,6.015,r-22.377,9.179,.841,7.501,0xc18062)
}

function ala({d,c,w,m,r,ventana,puerta,alero}){
 ventana(1.948,1.61,3.183,1.442)
 puerta(4.995,1.398)
 alero(w/2,2.906,w+.135,.894)
 c(10.871,3.148,-16.401,8.532,.126,7.232,0xcabfb1)
 if(d.detalle)for(let j=0;j<11;j++)d.adoquin(m+4.945,r+.781+j*1.367,1.639,1.231,arena)
}

function pabellon({c,ventana,persiana}){
 persiana(2.246,3.927,0x836b57)
 ventana(5.44,2.058,1.358,.798)
 c(5.431,1.094,.156,1.928,2.297,.166,hueso)
 c(3.358,3.121,.237,6.963,.162,.719,cal)
}

function fondo({c,puerta,w}){
 puerta(2.711,1.648,0x665b55)
 c(.747,2.067,.129,.674,.743,.142,0x667378)
 c(w/2,3.331,-2.847,w+.138,.14,5.683,arena)
}

function lateral({c,w,ventana,puerta,jardin,alero}){
 ventana(2.161,1.659,2.822,1.718)
 puerta(5.113,1.801)
 alero(w/2,3.164,w,.996)
 ventana(3.295,4.613,4.729,1.487)
 c(11.794,3.193,-2.532,9.265,.202,2.034,hueso)
 c(8.089,6.016,-19.781,10.671,.164,6.66,0xdbdcd8)
 jardin(11.367,7.792,-1.073)
}

function paralelos({c,d,w,m,r,ventana,persiana,puerta,alero,jardin}){
 persiana(2.927,5.086,0xd8d8cf)
 puerta(7.595,1.912)
 for(const x of [2.835,7.807])ventana(x,4.285,3.556,1.664)
 alero(w/2,2.997,w+.081,1.185)
 c(14,2.982,-.613,6.227,.186,1.329,hueso)
 jardin(13.867,4.418,1.573)
 d.tejado(m+8.797,6.024,r-14.236,16.827,.722,8.991,0xbe8065)
}

export const rioCubiertas86=[
 viviendaDeRiomar({osm:675452130,x:-1750.2,z:-1248.2,h:6,filas:2,pisos:0,frentePropio:13,t:0xeadcc9,
  medianeras:[7],fuente:vuelo,vuelo:[-1727.96,-1135.218,98.038,8.48,6.323,-24.354,.414,33,3],
  p:[[4.1,-14],[-0.4,-8.2],[-3.3,-10.4],[-7.7,-4.7],[-6.4,-3.8],[-10,1],[-11.3,0],[-15.5,5.6],[-6.1,12.6],[-4.2,10],[0.9,13.9],[3.9,10],[2,8.6],[13.8,-6.8]]},
  '58-133','Casa de los faldones rojos','Carrera 58 cerca de 85-133',
  'Se distinguen varios planos de teja, una banda de ladrillo y una ranura horizontal desde la 57. Entrada y altura aproximadas.',
  [4.455,5.858,12.575,2.634],[26,22.413,7.952],faldones),
 viviendaDeRiomar({osm:712389544,x:-1786.6,z:-1236.4,h:6,filas:2,pisos:0,frentePropio:0,t:0xe9e1d9,
  medianeras:[1,3],fuente:vuelo,vuelo:[-1718.929,-1134.313,95.85,8.067,6.033,-3.437,.327,33,4],
  p:[[-12.5,5.7],[0.8,13.6],[12.5,-5.8],[-0.7,-13.7]]},
  '57-paneles','Casa de la ventana en esquina','Carrera 57 cerca de 85-158',
  'Ventana que dobla el testero, peto crema y grupos de paneles en el vuelo de Arte 57. Fondo y nivel bajo estimados.',
  [22.463,14.661,11.937,4.67],[-7.33,27.45,13.293],paneles),
 viviendaDeRiomar({osm:675452135,x:-1796.2,z:-1222.5,h:3.33,filas:1,pisos:0,frentePropio:3,t:0xeae8e4,
  fuente:vuelo,
  p:[[5.3,8.1],[9.3,2.9],[-5.2,-8.3],[-9.3,-3]]},
  '57-trinitaria','Franja de la trinitaria','Carrera 57 cerca de 85-158',
  'Franja baja ante la casa de paneles. El vuelo muestra un paño claro y vegetación fucsia. Función y linderos estimados.',
  [8.776,7.851,4.676,1.813],[-6.282,14.655,9.376],trinitaria),
 viviendaDeRiomar({osm:674912672,x:-1822,z:-1306.1,h:8,filas:2,pisos:0,frentePropio:8,t:0xe8d6bf,
  fuente:'https://asertium.com/en/contact/',
  p:[[-10.9,-16.8],[-11.9,-17.5],[-16.6,-11.4],[2,2.6],[-1.5,7.3],[3.5,11.1],[0.7,14.8],[9.1,21.1],[22.9,3],[-8.2,-20.4]]},
  '58-227','Bloque del frente largo','Carrera 58 cerca de 85-227',
  'La placa cae sobre el tramo más próximo a la 86. Planta de varias alas. Alzado estimado por fotos del sector. Sin conteo confirmado.',
  [23.396,26.085,12.886,3.322],[43.355,32.782,16.374],largo),
 viviendaDeRiomar({osm:674912665,x:-1843.7,z:-1300,h:6.24,filas:2,pisos:2,frentePropio:7,t:0xf2eee6,
  medianeras:[1],
  p:[[-6.8,-5],[-5.6,-4],[-7.3,-1.9],[-8.5,-3],[-12,1.3],[1.2,12],[12,-1.2],[-1.2,-11.9]]},
  '86-57-32','Casa del umbral central','Calle 86 cerca de 57-32',
  'Entrada retranqueada alineada con la placa. Dos pisos, dimensión de los vanos y color estimados.',
  [10.837,10.118,11.832,2.588],[-8.365,19.786,8.264],umbral),
 viviendaDeRiomar({osm:674912666,x:-1834.9,z:-1270.1,h:6.24,filas:2,pisos:2,frentePropio:6,t:0xf0ede6,
  p:[[12,-1.9],[6.5,-6.5],[7.9,-8.2],[1.2,-13.8],[-11.4,1.1],[-9.4,2.9],[-11.4,5.2],[-5.2,10.4],[-2.9,7.6],[1.1,10.9]]},
  '57-232','Casa de los dos brazos','Carrera 57 cerca de 85-232',
  'Dos plantas, testero adelantado y cuerpos de diferente fondo. No se atribuye el tejado visible tras los paneles.',
  [5.814,4.364,10.754,2.607],[17.675,21.981,12.716],brazos),
 viviendaDeRiomar({osm:674912667,x:-1818.1,z:-1258.5,h:6,filas:2,pisos:0,frentePropio:8,t:0xefe5d4,
  p:[[5,8],[3.2,6.6],[8.9,-0.9],[4,-4.5],[8.3,-10.1],[1,-15.7],[-10.3,-0.9],[-8.8,0.3],[-13.4,6.2],[-6.9,11.1],[-5.5,9.2],[0.6,13.8]]},
  '57-200','Casa de la cubierta anaranjada','Carrera 57 cerca de 85-200',
  'Tras los paneles se ve una cumbrera naranja, sin límite de predio reconocible. Se usa como referencia del sector.',
  [3.997,4.814,9.656,2.29],[21.411,29.064,8.195],naranja),
 viviendaDeRiomar({osm:674912668,x:-1800.8,z:-1251.2,h:3.12,filas:1,pisos:1,frentePropio:4,t:0xe9dbcc,
  interior:[4.74,-10.71],
  p:[[0.4,-2.7],[7.5,2.6],[12.2,-3.6],[0.1,-12.7],[-12.3,3.6],[-7.3,7.3]]},
  '57-ala-178','Ala baja tras el retiro','Carrera 57 cerca de 85-178',
  'Un nivel en L. Una segunda planta cartográfica ocupa el costado. Sin foto propia ni acceso común acreditado.',
  [0.317,1.779,16.919,1.749],[-10.433,17.786,5.438],ala),
 viviendaDeRiomar({osm:675452134,x:-1804,z:-1239,h:3.12,filas:1,pisos:1,frentePropio:3,t:0xd3ccc1,
  p:[[-0.2,5.8],[5.5,-1.7],[0.1,-5.7],[-5.5,1.7]]},
  '57-bajo-178','Pabellón del andén','Carrera 57 cerca de 85-178',
  'Cuerpo de un nivel paralelo al ala de fondo. El punto de número queda entre las dos plantas. Acceso estimado.',
  [1.34,2.478,10.946,1.651],[-5,14.483,6.386],pabellon),
 viviendaDeRiomar({osm:675452132,x:-1770.3,z:-1232.3,h:3.33,filas:1,pisos:0,frentePropio:0,t:0xd6d3ce,
  p:[[-3.6,0.9],[0.1,3.7],[3.6,-0.8],[-0.1,-3.6]]},
  '57-fondo-138','Patio detrás de la franja oscura','Interior de la manzana de la carrera 57',
  'Huella pequeña detrás de la casa de la franja. Función y acabados pendientes de foto individual.',
  [-2.032,2.652,4.936,1.38],[-6.371,13.316,6.374],fondo),
 viviendaDeRiomar({osm:674912669,x:-1780.2,z:-1273.4,h:6.24,filas:2,pisos:2,frentePropio:0,t:0xeee8df,
  p:[[15.9,-6.4],[10.6,-10.7],[8.5,-8.2],[0.9,-14.2],[-11.8,1.5],[-2.7,8.7],[-6.8,13.7],[-2.9,16.9]]},
  '58-181','Casa del retranqueo lateral','Carrera 58 cerca de 85-181',
  'Dos pisos. La numeración apunta al entrante del frente. Las copas impiden separar su cara trasera de las vecinas.',
  [8.168,4.923,7.809,2.188],[-11.946,25.861,11.51],lateral),
 viviendaDeRiomar({osm:674912670,x:-1765.5,z:-1260.1,h:6,filas:2,pisos:0,frentePropio:0,t:0xe6d9ca,
  p:[[15.7,-5.8],[7.1,-12.4],[6.4,-11.5],[1.1,-15.6],[-15.7,5.9],[-1.8,16.6]]},
  '58-169','Casa de los frentes paralelos','Carrera 58 cerca de 85-169',
  'Frente con un salto de 1,1 metros. La teja y los paños claros se interpretan a partir de la hilera vista desde la 57.',
  [11.892,8.617,10.562,2.175],[-9.747,25.728,8.091],paralelos)
]
