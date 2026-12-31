// Retorno de la carrera 49D. Plantas de © colaboradores de OpenStreetMap.
// Cierre blanco y acceso a dos aguas según la vista oblicua de La Rebeca.
import {casa} from './villaCasas49C.js'
import {cota} from './terreno.js'

const cal=0xf5f4e9,claro=0xe7e3d5,tinta=0x242426,vidrio=0x3d545a
const X=-3221.1,Z=-980.6,A=Math.atan2(5.8,-12.7),C=Math.cos(A),S=Math.sin(A)
const mundo=(u,v)=>[X+11.4+C*u+S*v,Z-8-S*u+C*v]
const altura=(u,v)=>cota(...mundo(u,v))-cota(X,Z)
const postes=[.263,3.628,6.49,8.86,11.352,13.732]
const linea=4.845
function portada({d,u,v,caja:b,barra}){
 // El piso alto tiene dos bandas de sombra bajo las losas blancas.
 for(const [y,h] of [[3.143,.283],[6.242,.242],[6.867,.206]]){
  b(6.965,y,.471,13.96,h,1.044,cal)
  b(6.965,y-.169,.582,13.87,.086,.773,0xc5bfb1)
 }
 b(6.964,6.527,.191,13.874,.647,.321,claro)
 for(const y of [1.746,4.688]){
  for(const x of [2.288,6.623,10.714]){
   const w=x<3?3.107:2.849
   b(x,y,.079,w,1.862,.129,tinta)
   b(x,y,.156,w-.138,1.752,.037,vidrio)
   if(d.detalle)for(const s of [-1,1])b(x+s*w*.161,y,.203,.047,1.785,.051,claro)
  }
  for(const x of [.283,4.526,9.104,13.676])b(x,y,.29,.499,3.406,.72,cal)
 }
 b(6.977,3.538,.728,13.89,.591,.376,cal)
 for(let i=0;i<postes.length;i++){
  const x=postes[i],y=altura(x,linea),p=i===2||i===3
  b(x,y+1.036,linea,p ? .423:.334,3.153,.449,cal)
  b(x,y+2.634,linea,p ? .529:.421,.135,.544,claro)
  if(i===0||i===3)continue
  const a=postes[i-1],w=x-a,m=(x+a)/2,h=altura(m,linea)
  if(i!==1)b(m,h+.095,linea,w,1.038,.309,claro)
  const bajo=i===1 ? .074:.629
  for(const t of [bajo,1.178,2.438])b(m,h+t,linea,w,.073,.085,tinta)
  if(d.detalle){
   const n=Math.ceil(w/.139)
   for(let k=1;k<n;k++)b(a+w*k/n,h+1.218+bajo*.5,linea,.036,2.437-bajo,.05,tinta)
  }else b(m,h+1.218+bajo*.5,linea,w,2.437-bajo,.064,0x474340)
 }
 const m=7.675,h=altura(m,linea)
 b(m,h+1.335,linea,1.994,2.736,.128,0x3a2b26)
 b(m,h+2.804,linea,3.236,.281,1.957,cal)
 for(const s of [-1,1]){
  b(m+s*.946,h+1.391,linea+.109,.071,2.787,.137,tinta)
  b(m+s*1.087,h+.103,linea+.272,.738,.779,.297,claro)
  for(const z of [linea-.947,linea+.955])
   barra(m+s*1.7,h+2.934,z,m,h+3.535,z,.084,cal)
 }
 d.orientar(X,Z,A+Math.PI/2)
 d.tejado(-v-linea,h+2.942,u+m,2.013,.615,3.374,claro,true)
 d.orientar(X,Z,A)
 b(m,h+.034,linea+.58,1.679,.098,1.199,0xa88673)
 b(m+.612,h+1.27,linea+.118,.038,.463,.053,0xb29468)
 if(d.detalle)for(let i=-8;i<=8;i++)b(m+i*.106,h+1.327,linea+.076,.015,2.582,.028,tinta)
 // Señal de entrada junto al paso. Salvo el recorte de la foto,
 // la profundidad del jardín y este pavimento son aproximados.
 d.adoquin(u+1.94,v+4.102,3.457,7.118,0xc1b6a7)
 d.adoquin(u+m,v+4.264,1.534,8.052,0xbfa18e)
 for(const x of [6.935,7.411,7.887,8.363]){
  b(x,h+2.453,linea+.084,.405,.423,.044,vidrio)
 }
 if(d.detalle){
  for(const x of [6.627,10.926]){
   d.tronco(u+x,altura(x,5.54)+.322,v+5.54,.149,.041,.637,0xd56636)
   d.tronco(u+x,altura(x,5.54)+.357,v+5.54,.09,.087,.104,cal)
  }
 }
 for(const [x,z,l] of [[4.982,3.227,6.998],[10.903,3.062,5.902],[12.89,2.303,5.184]]){
  d.arbol(u+x,v+z,l,'palma')
  for(let k=0;k<6;k++)d.mata(u+x+.716*Math.sin(k),altura(x,z)-.065,v+z+.713*Math.cos(k),.923,k*1.01,k%2?0x5a7732:0x386235)
 }
}

export const villaRetorno49=[
 casa({x:-3221.1,z:-980.6,h:6.24,filas:2,pisos:2,t:0xeceadf,ancho:13.96,frentePropio:4,portada:true,
  p:[[-1.3,-13.8],[-11.4,8],[-7.9,9.6],[1.3,13.8],[11.4,-8]]},
  'retorno-blanco','Casa blanca frente al retorno','Retorno de la carrera 49D · Villa Santos',
  'https://images.wasi.co/inmuebles/gr1907655120260905052507.jpeg',
  'Reja, cubierta de la puerta y palmas según la vista desde La Rebeca. Asociación probable. Acceso de vehículos, fondo y alturas aproximados.',
  [-3211.779,-1000.851],[-3205.74,22.979,-997.224],5.65,1,portada,[
   ["reja","Reja y cubierta",6.18,1.825,14.98,7.38,4.4,-0.127,55]
  ]),
 casa({x:-3200.7,z:-974.9,h:6.24,filas:2,pisos:2,t:0xe5ceac,ancho:15.93,frentePropio:3,
  p:[[-2.4,-13.8],[-12.1,7.2],[2.4,13.8],[12.1,-7.2]]},
  'retorno-83','Casa del 96A-83 · placa probable','Carrera 49D junto al retorno',
  'https://www.openstreetmap.org/way/683777956',
  'La placa 96A-83 queda entre las dos primeras casas. El mapa indica dos pisos. Portón, divisiones y colores por comprobar.',
  [-3192.345,-993.1],[-3198.29,22.979,-996.937],4.13,-1),
 casa({x:-3185.1,z:-967.3,h:6.24,filas:2,pisos:2,t:0xf1e9da,ancho:10.87,frentePropio:3,
  p:[[0.4,-13.9],[-10.3,9.3],[-0.4,13.8],[10.3,-9.4]]},
  'retorno-centro','Frente de once metros','Carrera 49D entre la 96A y el retorno',
  'https://www.openstreetmap.org/way/683777957',
  'Dos niveles del mapa, antejardín estimado. No se distingue la casa en la foto del retorno.',
  [-3173.833,-991.968],[-3169.45,22.979,-984.693],10.2,1),
 casa({x:-3167.2,z:-956.9,h:6,filas:2,pisos:0,t:0xecdac4,ancho:17.27,frentePropio:3,
  p:[[-2.7,-14.9],[-13.1,7.7],[2.6,14.9],[13,-7.7]]},
  'retorno-29','Casa en la 49D · placa probable','Carrera 49D cerca del 96A-29',
  'https://www.openstreetmap.org/way/683777958',
  'El punto 96A-29 queda a pocos metros del frente. Altura, pisos y accesos sin verificar.',
  [-3155.647,-982.162],[-3164.457,22.739,-979.744],11.5,-1),
 casa({x:-3239.9,z:-995.8,h:6.24,filas:2,pisos:2,t:0xf1eee5,ancho:18.38,frentePropio:0,medianeras:[1],
  p:[[-1.9,-11.3],[-10.2,5.1],[2,11.2],[10.3,-5.1]]},
  'retorno-98','Costado de la calle 98','Calle 98 entre la 49C y el paso al retorno',
  'https://www.openstreetmap.org/way/753506760',
  'Volumen de dos plantas según el mapa. La vista de la 49D deja esta parcela detrás de las copas. Dirección y alzados por contrastar.',
  [-3262.501,-1007.276],[-3251.256,22.979,-1009.431],12.24,1),
 casa({x:-3247.5,z:-978.4,h:6,filas:2,pisos:0,t:0xe5d2b9,ancho:11.45,frentePropio:0,medianeras:[3],
  p:[[-5.2,-8.8],[-10.2,1.5],[5.3,8.9],[10.3,-1.5]]},
  'retorno-98-sur','Casa entre las carreras 49C y 49D','Calle 98 cerca de la carrera 49C',
  'https://www.openstreetmap.org/way/753506759',
  'La hilera de placas del distrito no basta para asignar una a esta planta. Fachada y altura estimadas.',
  [-3272.023,-990.216],[-3266.794,22.739,-979.897],11.79,-1),
 casa({x:-3230.2,z:-953.1,h:6,filas:2,pisos:0,t:0xf0ebe3,ancho:11.41,frentePropio:1,medianeras:[3,7,8,9,10,11],
  p:[[-4,9.4],[-2.5,6.3],[7.8,11.2],[15.2,-4.2],[6.4,-8.3],[2.8,-0.7],[-1.1,-2.5],[2.5,-10.2],[-5.9,-14.1],[-9.4,-6.7],[-7,-5.5],[-9.1,-1.2],[-12.1,-2.6],[-15.3,4.1]]},
  'retorno-49c','Patios interiores de la 49C','Carrera 49C antes de la 98',
  'https://www.openstreetmap.org/way/751615021',
  'Dos entrantes y catorce vértices según la planta. Pendiente saber si las alas tienen accesos independientes. Pisos y fachada aproximados.',
  [-3235.626,-927.373],[-3237.948,22.739,-938.787],14.45,1),
 casa({x:-3251.3,z:-960.3,h:6.24,filas:2,pisos:2,t:0xd7b597,ancho:10.66,frentePropio:0,medianeras:[3],
  p:[[-7.5,2.6],[1.8,7.8],[7.6,-2.6],[-1.7,-7.8]]},
  'retorno-110','Vivienda de la 49C','Carrera 49C cerca del 96A-110',
  'https://www.openstreetmap.org/way/751615022',
  'Dos pisos registrados. La dirección se usa como referencia de la calle. Fachada, función y acceso sin confirmar.',
  [-3262.29,-940.541],[-3252.672,22.979,-943.401],12.91,1),
 casa({x:-3261.7,z:-965.7,h:6.24,filas:2,pisos:2,t:0xeae5d8,ancho:9.13,frentePropio:0,medianeras:[1],
  p:[[-7,4.3],[1.3,8.1],[7,-4.4],[-1.3,-8.1]]},
  'retorno-49c-98','Esquina de la 49C y la 98','Carrera 49C con calle 98',
  'https://www.openstreetmap.org/way/751615023',
  'Dos pisos según el mapa. Aberturas a las dos vías y acceso desde la 49C interpretativos.',
  [-3271.352,-944.643],[-3274.865,22.979,-953.785],12.51,-1),
 casa({x:-3231.2,z:-1025.9,h:6.24,filas:2,pisos:2,t:0xebd9c3,ancho:5.82,frentePropio:4,medianeras:[1,3],
  p:[[1.9,-6.7],[0.1,-3.4],[-4.2,-5.7],[-6.1,-2.2],[-4.9,-1.5],[-7.7,3.6],[2.5,9],[8.9,-2.9]]},
  'retorno-98-80','Planta escalonada de la 98','Calle 98 cerca del 49C-80',
  'https://www.openstreetmap.org/way/751617075',
  'Se conserva el entrante junto al punto de numeración del 49C-80. Dos plantas registradas. La foto del retorno no muestra su fachada a la calle 98.',
  [-3251.534,-1032.555],[-3249.188,22.979,-1023.281],7.9,1),
 casa({x:-3143.8,z:-1001.4,h:6.24,filas:2,pisos:2,t:0xd9cab1,ancho:13.78,frentePropio:0,medianeras:[2],
  p:[[-7.5,-0.5],[4.7,5.9],[7.6,0.5],[-4.7,-5.9]]},
  '96a-lateral','Pieza corta junto a la 96A','Carrera 49D entre la calle 96A y el retorno',
  'https://www.openstreetmap.org/way/683777941',
  'Frente de 13,8 m y dos plantas cartográficas. Se desconoce si tiene relación con el bloque interior.',
  [-3154.235,-981.476],[-3155.807,22.979,-993.548],14.5,-1),
 casa({x:-3170,z:-1014.1,h:6.24,filas:2,pisos:2,t:0xf0e8da,ancho:14.58,frentePropio:0,medianeras:[2],
  p:[[-8.4,0.2],[4.5,7],[8.4,-0.2],[-4.6,-7]]},
  '96a-antes-retorno','Casa antes del separador','Carrera 49D antes del retorno',
  'https://www.openstreetmap.org/way/683777942',
  'Dos niveles según la planta. Sin asignar la dirección 96A-60 del predio contiguo. Acceso y materiales provisionales.',
  [-3179.565,-996.054],[-3170.183,22.979,-998.841],8.19,1),
 casa({x:-3149.6,z:-1021.1,h:6.24,filas:2,pisos:2,t:0xe5c5a4,ancho:40.3,frentePropio:1,medianeras:[2],
  p:[[-15,-14.6],[-20.6,-4.1],[15.1,14.6],[20.6,4.1]]},
  '96a-doble-placa','Bloque interior de la 49D','Carrera 49D a la altura de 96A-44 y 96A-60',
  'https://www.openstreetmap.org/way/683777943',
  'Los dos números constan en el mismo punto. No se conoce la división de viviendas. Acceso estimado por el paso entre dos casas.',
  [-3166.595,-988.655],[-3162.954,22.979,-1010.692],3.04,1),
 casa({x:-3109,z:-1033,h:6.24,filas:2,pisos:2,t:0xf3ebdd,ancho:7.52,frentePropio:3,medianeras:[2],
  p:[[7.4,-0.4],[-3.9,-6.3],[-7.4,0.3],[3.8,6.2]]},
  '96a-51','Esquina de la 96A con la 50','Calle 96A cerca de 49D-51',
  'https://www.openstreetmap.org/way/683777950',
  'Dos niveles cartográficos. La ubicación de la placa sugiere la entrada sobre la 96A. Acabados estimados.',
  [-3089.354,-1022.438],[-3091.717,22.979,-1031.701],11.94,1),
 casa({x:-3112.8,z:-1025.7,h:6.24,filas:2,pisos:2,t:0xebd1b6,ancho:7.11,frentePropio:3,medianeras:[0,2],
  p:[[7.3,-0.2],[-4.1,-6.2],[-7.4,0.2],[4,6.1]]},
  '96a-entre-35-51','Frente entre dos placas','Calle 96A entre 49D-35 y 49D-51',
  'https://www.openstreetmap.org/way/683777951',
  'Casa de dos pisos con menos de un metro de separación de las vecinas. Puerta y garaje aproximados.',
  [-3093.003,-1015.34],[-3101.992,22.979,-1012.146],11.5,-1),
 casa({x:-3116.8,z:-1018,h:6.24,filas:2,pisos:2,t:0xe7d8c0,ancho:7.83,frentePropio:3,medianeras:[0,2],
  p:[[7.6,-0.4],[-3.8,-6.4],[-7.5,0.5],[3.9,6.5]]},
  '96a-35','Vivienda de la 96A · placa probable','Calle 96A cerca de 49D-35',
  'https://www.openstreetmap.org/way/683777952',
  'Frente de 7,8 m y dos niveles según el mapa. Nomenclatura de la acera por verificar. Aberturas y color estimados.',
  [-3097.214,-1007.531],[-3099.379,22.979,-1016.634],11.68,1),
 casa({x:-3122.1,z:-1007.2,h:6.24,filas:2,pisos:2,t:0xe1b298,ancho:11.54,frentePropio:3,medianeras:[0,2],
  p:[[9.2,-1.7],[-3.8,-8.5],[-9.2,1.7],[3.8,8.5]]},
  '96a-25','Fachada de once metros en la 96A','Calle 96A cerca de 49D-25',
  'https://www.openstreetmap.org/way/683777953',
  'Dos plantas. La ubicación coincide con la línea de placas impares. Alzado y acceso provisionales.',
  [-3103.041,-997.151],[-3110.488,22.979,-993.173],10.39,1),
 casa({x:-3127.1,z:-994.3,h:6.24,filas:2,pisos:2,t:0xe5e0d2,ancho:12.52,frentePropio:4,medianeras:[5],
  p:[[-2.4,-3.1],[-3.2,-1.3],[-6.3,-2.7],[-9,2.4],[3.1,8.7],[8.9,-2.4],[-3.1,-8.7],[-5.3,-4.6]]},
  '96a-15','Esquina escalonada de la 49D','Calle 96A cerca de 49D-15',
  'https://www.openstreetmap.org/way/683777954',
  'Se mantiene el recorte posterior de ocho vértices y dos pisos. No se atribuye una empresa a la esquina sin verificación del acceso.',
  [-3109.294,-984.981],[-3109.447,22.979,-992.959],9.47,-1),
]

const blanca=villaRetorno49[0]
blanca.perspectivas.push({
 vista:'calzada',nombre:'Desde el extremo del retorno',
 origen:[-3190,-1030.2],ojo:[-3182.48123,3.85901,-1000.62133],
 rumbo:-1.0300995,inclinacion:-.15624,campo:86.08453,encuadre:1.198})
blanca.solidos=[[...mundo(.085,4.62),...mundo(13.913,4.62),...mundo(13.913,5.07),...mundo(.085,5.07)]]
blanca.altosSolidos=[2.98]
