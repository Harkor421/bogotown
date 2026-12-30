// Carrera 57, andén impar entre las calles 85 y 87.
// Contornos © colaboradores de OpenStreetMap, ODbL. Tercer piso de 696671066
// según el perfil distrital. Las aperturas tienen reparto provisional.
// Ver la correspondencia de las placas y las fotos en norte/rioEscalon57.md.
const {sin,cos,atan2}=Math
const a=2.491185
// Centro, ángulo, niveles, altura, eje del acceso y distancia del andén.
// Cada pieza se describe desde el fondo hasta la cara de la calle.
const plantas=[
 [-1751.2,-1139.7,2.454369,2,6,-1.43,27.08,
  [[-6.48,6.531,-10.46,10.624]]],
 [-1765.9,-1148.7,a,2,6.24,1.35,26.05,
  [[-8.025,4.761,-15.133,15.192],[4.761,8.21,-15.107,12.402]]],
 [-1779.8,-1162,a,3,9.36,-.841,21.6,
  [[-9.325,9.442,-7.987,14.761],[2.712,9.442,-14.718,-7.987]]],
 [-1798.6,-1172.4,a,2,6,-1.316,24.67,
  [[-8.34,8.313,-13.088,13.102]]],
 [-1828.9,-1200.8,a,2,6,-3.128,20.653,
  [[-10.465,10.317,3.249,15.813],[-10.465,9.016,-5.56,3.249],[-10.465,.887,-15.898,-5.56]]],
 [-1896.6,-1271.9,2.503457,1,3.33,0,6.011,
  [[-1.711,1.726,-2.53,2.507]]],
 [-1906,-1267.7,2.515728,1,3.33,.459,14.64,
  [[-2.71,2.633,-1.794,1.713]]],
 [-1914.7,-1255,2.503457,1,3.33,0,29.687,
  [[-1.841,1.727,-1.67,1.521]]],
 [-1921.9,-1271.1,2.515728,2,6.24,-1.122,21.72,
  [[-7.768,7.749,4.326,11.742],[-7.768,6.214,-4.091,4.326],[-.941,6.214,-11.725,-4.091]]],
 [-1888.7,-1247.4,2.429826,2,6.24,1.204,20.047,
  [[-1.214,8.763,-6.29,11.533],[-8.776,-1.214,-6.29,6.204],[-.212,8.763,-11.614,-6.29]]],
 [-1873.3,-1236.8,2.466641,2,6.24,-.62,19.396,
  [[-8.012,8.077,-8.195,8.283]]]
]
const tonos=[0xeee8da,0xece9e0,0xe1d8cb,0xd5c6b2,0xe1d7c4,0xd7d1c6,0xd8cebe,
 0xe1d8c8,0xe7dbc6,0xe4dfd7,0xeee4d5]
const blanco=0xf2efe9,ocre=0xc5a588,ceniza=0x99958e,metal=0x3d3a37,
 humo=0x38484f,teca=0x8a5a41,teja=0xaa624b
const punto=([x,z,A],u,v)=>[x+u*cos(A)+v*sin(A),z-u*sin(A)+v*cos(A)]
// La esquina trasera salía hacia la calle 86 al superponer el ancho
// de calzada y la planta. Se encaja el lateral dentro de su propio lote.
function pintar(d,i){
 const [x,z,A,n,h,g,,piezas]=plantas[i],f=piezas[0][3]
 const tono=tonos[i],piedra=i%2?ocre:blanco
 d.orientar(x,z,A)
 const b=(u,y,v,w,al,l,c)=>d.caja(u,y,v,w,al,l,0,c)
 function bloque([l,r,t,o],y0,y1,c,techo){
  const u=(l+r)/2,v=(t+o)/2,w=r-l,L=o-t
  b(u,(y1+y0-.144)/2,v,w,y1-y0-.144,L,c)
  b(u,y1-.106,v,w,.092,L,piedra)
  b(u,y1-.032,v,w-.018,.064,L-.018,techo)
 }
 for(const p of piezas)bloque(p,-.875,i===2?6.24:h,tono,i===1?0x7b7772:0xc2b9ab)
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
 function antepecho(l,r,v,y){
  const u=(l+r)/2
  b(u,y+.135,v,r-l,.267,.147,piedra)
  b(u,y+.981,v,r-l,.075,.095,metal)
  for(let j=0;j<2;j++){
   const w=(r-l)/2,x=u+(j-.5)*w
   b(x-w/2+.03,y+.63,v,.047,.757,.06,metal)
   if(d.detalle)d.perfiles(x,y+.618,v,w-.043,.681,.045,22,false,metal)
  }
  b(r-.03,y+.63,v,.059,.753,.073,metal)
 }
 function jardin(u,v,w,flor){
  if(!d.detalle)return
  b(u,.108,v,w,.492,.81,ocre)
  for(let j=0;j<4;j++){
   const x=u+w*(j-1.5)*.233
   d.esfera(x,.413,v,w*.168,.255+.057*(j%3),.39,j%2?0x788747:0x4d6b42)
   d.mata(x,.514,v+.23,.621,i+j,0x647f42)
   if(flor)d.racimo(x,.68,v+.134,.338,i+j,0xb24983)
  }
 }
 if(n===1){
  // Cada cubierta menuda tiene su planta independiente. El espacio
  // entre piezas queda libre. Uso y acceso exactos sin confirmar.
  puerta(-.576,f,1.099)
  ventana(.817,1.596,f,i===6?1.358:.824,.923,humo,2)
  b(-.009,2.681,f+.116,i===6?5.284:3.372,.144,.401,blanco)
 }else{
  puerta(g,f)
  b(g,2.693,f+.48,2.72,.188,1.217,piedra)
  const frentes=[
   [[-4.677,2.832],[2.778,5.177]],
   [[-5.831,3.428],[-1.858,3.413],[2.56,3.165]],
   [[-6.623,3.771],[-1.443,4.334],[4.709,5.002]],
   [[-5.331,4.114],[-.38,3.78],[5.088,4.312]],
   [[-7.256,3.932],[-2.128,3.706],[3.259,4.42],[8.328,2.667]],
   null,null,null,
   [[-5.328,3.061],[-.682,4.029],[4.633,3.984]],
   [[1.398,3.581],[6.313,3.798]],
   [[-5.627,3.115],[-.276,4.142],[5.145,3.729]]
  ]
  for(const [u,w] of frentes[i])ventana(u,h===6?4.365:4.546,f,w,1.454,w>4?humo:0x677782,w>4?5:3)
  if(i===0){
   porton(2.941,f,5.423,teca)
   ventana(-4.456,1.456,f,2.827,1.337)
   // Tramo pavimentado en tono de arcilla inspirado en el borde
   // de la foto del dron. La posición del portón es aproximada.
   d.adoquin(2.838,16.741,5.877,12.133,teja)
   jardin(-4.027,13.311,3.584,true)
  }else if(i===1){
   porton(-4.422,f,5.754,ceniza)
   ventana(3.675,1.413,f,1.576,1.371)
   for(const y of [1.416,4.512])ventana(6.547,y,12.402,2.197,1.374)
   b(-1.62,3.025,f+.168,12.802,.165,.423,blanco)
   jardin(2.768,17.958,3.05,true)
   d.adoquin(-4.149,19.731,6.043,8.884,0xd4c7b9)
  }else if(i===2){
   porton(5.173,f,6.254,0x9f816c)
   ventana(-5.922,1.392,f,4.565,1.467,humo,5)
   b(0,3.042,f+.122,18.617,.186,.451,blanco)
   jardin(-6.715,16.725,3.77,false)
   // Arranca el tercer nivel en y=6,24. Dos piezas en L según
   // retranqueos.bin. No se prolonga el último piso hasta la acera.
   d.orientar(x,z,A-.023)
   bloque([-8.712,7.438,-7.601,4.287],6.215,9.36,tono,0xe1e0db)
   bloque([2.646,7.438,-14.505,-7.601],6.215,9.36,tono,0xe1e0db)
   ventana(-5.752,7.804,4.287,3.153,1.604)
   ventana(-.64,7.733,4.287,3.616,1.888,humo)
   ventana(4.42,7.776,4.287,3.18,1.693)
   d.orientar(x,z,A)
   antepecho(-9.146,9.269,f-.154,6.24)
   for(const s of [-1,1])b(s*9.093,6.628,9.418,.156,.776,10.404,tono)
  }else if(i===3){
   porton(-5.067,f,4.817,teca)
   ventana(4.157,1.481,f,5.425,1.506,0x667177,5)
   jardin(4.18,14.042,4.976,false)
  }else if(i===4){
   porton(6.126,f,6.218,ceniza)
   ventana(-7.668,1.418,f,3.161,1.403)
   ventana(.275,1.448,f,3.62,1.456)
   jardin(.079,17.628,3.789,false)
   // La esquina de la calle 86 está junto al borde de la calzada.
   // Estos huecos tienen solo unos centímetros de relieve.
   for(const y of [1.439,4.524])for(const v of [-1.652,5.453,11.915]){
    const lateral=v<0?9.016:10.317
    b(lateral+.013,y,v,.041,1.328,2.882,metal)
    b(lateral+.039,y,v,.027,1.199,2.784,humo)
    if(d.detalle)b(lateral+.061,y,v,.019,1.253,.067,ceniza)
   }
  }else if(i===8){
   porton(4.275,f,5.691,teca)
   ventana(-5.527,1.473,f,2.854,1.577)
   jardin(-5.396,13.132,3.31,false)
  }else if(i===9){
   porton(-5.117,6.204,5.615,teca)
   ventana(-5.073,4.432,6.204,4.114,1.507,humo,5)
   ventana(5.988,1.433,f,3.885,1.511)
   b(3.748,3.017,f+.174,9.949,.178,.535,blanco)
   jardin(5.819,13.093,3.849,false)
  }else{
   porton(-4.97,f,4.924,ceniza)
   ventana(4.23,1.392,f,4.456,1.597,humo,5)
   jardin(4.197,10.144,4.305,false)
  }
 }
 d.orientar()
}

function toma(i,vista,nombre,u,v,y,tu,tv,ty,campo=57){
 const o=plantas[i],[x,z]=punto(o,u,v),[X,Z]=punto(o,tu,tv)
 return {vista,nombre,origen:o.slice(0,2),ojo:[x,y,z],rumbo:atan2(X-x,z-Z),
  inclinacion:atan2(y-ty,Math.hypot(x-X,z-Z)),campo}
}
function destino(i,numero,n,osm,extra=[]){
 const o=plantas[i],[X,Z,A,pisos,h,u,v,piezas]=o,[x,z]=punto(o,u,v)
 const f=piezas[0][3],ancho=piezas[0][1]-piezas[0][0]
 const indices=i===5?[5,6,7]:[i]
 const perspectivas=[toma(i,'acceso','Desde la carrera 57',u,v,1.704,u,f,1.765,58),...extra]
 if(i!==5)perspectivas.push(toma(i,'planta','Retiro y contorno de cubierta',
  0,v,h+17.2,0,1.163,h-.67,61))
 return {id:'riomar-57-'+numero,n,dir:'Carrera 57 · cerca de '+numero+' · Riomar',x,z,a:-A,radio:133,
  elevacion:-.052,alturaJuego:h,pisosJuego:pisos,perspectivas,ocultar:indices.map(j=>plantas[j].slice(0,2)),
  edificio:{x:X,z:Z,h,ancho,nombre:n,encuadre:.542},
  fuente:'https://www.openstreetmap.org/way/'+osm,
  alcance:i===2?'Perfil de tres pisos con retranqueo distrital. Vanos, baranda y acceso estimados.':
   i===5?'Tres cubiertas pequeñas separadas. Ubicación de las puertas, alturas y uso aún por confirmar.':
   'Planta y placa cercana. Accesos, vanos y acabados estimados. Falta una foto individual del frente.',
  dibujar(d){for(const j of indices)pintar(d,j)}}
}
export const rioEscalon57=[
 destino(0,'85-77','Casa del retiro junto a E57',712389542),
 destino(1,'85-85','Vivienda con entrada lateral',696671065),
 destino(2,'85-115','Casa del tercer piso retirado',696671066,[
  toma(2,'terraza','Retiro del tercer piso',-1.736,13.147,7.871,-.644,4.287,7.693,66)
 ]),
 destino(3,'85-135','Casa de la planta rectangular',696671067),
 destino(4,'85-163','Esquina de la calle 86',696671068,[
  toma(4,'ochava','Retorno hacia la calle 86',10.97,19.896,3.722,9.714,13.496,2.997,62)
 ]),
 destino(10,'86-27','Casa del frente ancho',675452127),
 destino(9,'86-41','Vivienda del garaje retirado',675026365),
 destino(5,'86-61','Tres cuerpos entre las casas de la 57',675453301,[
  toma(6,'centro','Segundo cuerpo',.347,8.841,1.725,.347,1.713,1.53),
  toma(7,'fondo','Cubierta posterior',0,8.145,5.329,0,.052,2.405),
  toma(5,'fila','Las tres cubiertas separadas',2.141,5.784,25.829,4.85,-9.51,2.447,62)
 ]),
 destino(8,'86-81','Casa del patio lateral',675026364)
]
