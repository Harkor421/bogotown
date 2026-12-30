// Primera cuadra de la calle 96A al norte de la 47. Plantas de
// © colaboradores de OpenStreetMap. Criterio visual en villaPalmas96A.md.
const {sin,cos,PI,atan2}=Math
const A=1.119,central=[-3243.2,-772.8],baja=[-3244.6,-756.3],arco=[-3238,-784.9]
const blanco=0xeeeae1,cal=0xf4f4f1,marfil=0xe7e3d7,borde=0xcbc5b6,carbon=0x22272a,
 humo=0x384348,vidrio=0x588084,aluminio=0xa4a7a3,piso=0xaf6858,grava=0x999081,
 verde=0x688344,hoja=0x4f7436,ocre=0xe2ad48
const fuente='https://evendo.com/locations/colombia/barranquilla/villa-santos/restaurant/perreo-in-artesanal'
const sitio=(o,u,v)=>[o[0]+u*cos(A)+v*sin(A),o[1]-u*sin(A)+v*cos(A)]

function base(d,o){
 d.orientar(...o,A)
 const b=(x,y,z,w,h,f,t=blanco)=>d.caja(x,y,z,w,h,f,0,t)
 function vano(x,y,z,w,h,n=2){
  b(x,y,z,w+.121,h+.136,.087,aluminio)
  b(x,y,z+.057,w,h,.081,humo)
  if(!d.detalle)return
  d.cristalClaro(x,y,z+.116,w,h,.045,vidrio)
  for(let j=1;j<n;j++)b(x+w*(j/n-.5),y,z+.162,.049,h,.057,carbon)
  b(x,y-h*.5-.051,z+.127,w+.143,.071,.224,marfil)
 }
 function reja(x,y,z,w,h,c){
  for(const k of [-1,1]){
   b(x,y+k*h*.399,z,w,.051,.078,c)
   b(x+k*(w*.5-.032),y,z,.094,h+.018,.103,c)
  }
  d.verja(x,y,z,w,h,.051,0,c)
  if(!d.detalle)for(let k=1;k<6;k++)b(x+w*(k/6-.5),y,z,.058,h,.057,c)
 }
 return {b,vano,reja}
}

function dosPalmas(d){
 const {b,vano,reja}=base(d,central)
 // El cuerpo alto tiene una única ventana horizontal entre dos machones.
 b(-.049,2.321,-.623,8.611,6.055,11.337,cal)
 b(-.052,5.569,-.146,8.782,.224,11.858,blanco)
 b(-.028,2.389,5.46,8.788,3.124,2.002,cal)
 b(-2.773,4.779,5.592,3.242,1.802,1.681,cal)
 b(2.69,4.781,5.585,3.24,1.767,1.623,cal)
 b(-.035,5.539,5.951,8.691,.148,1.026,cal)
 vano(-.031,4.491,5.099,2.957,1.138,3)
 b(-3.846,4.486,6.472,.277,.853,.066,borde)
 if(d.detalle)for(let j=0;j<5;j++)b(-3.846,4.179+j*.139,6.523,.16,.067,.037,grava)
 // Un zócalo oculta el acceso desde la calle. El portón está en el extremo derecho.
 b(-4.376,2.096,6.263,2.254,3.566,1.926,blanco)
 b(4.126,2.082,6.395,1.325,3.448,1.056,blanco)
 b(5.871,1.562,5.824,1.816,2.219,.863,humo)
 b(5.864,2.71,6.136,2.064,.153,1.524,blanco)
 b(.363,1.002,9.232,11.292,1.928,.459,borde)
 for(let k=0;k<4;k++)reja(-3.826+k*2.807,2.426,9.259,2.802,.979,carbon)
 reja(6.667,2.105,9.274,1.424,1.62,carbon)
 b(6.643,.611,9.489,1.562,1.255,1.171,marfil)
 // Los dos tramos de piso de arcilla llevan rectángulos de distinto tono.
 // La pendiente baja al andén por ocho hiladas. Solo las tres del fondo
 // llevan bandas grises y el paso de la derecha es de hormigón claro.
 for(let j=0;j<8;j++){
  const v=9.554+j*.611,h=1.461-j*.075
  b(1.069,h-.423,v,12.858,.846,.614,piso)
  b(6.432,h+.011,v,2.119,.036,.612,borde)
  if(j<4)for(let i=0;i<6;i++){
   const x=-4.343+i*1.617+(i>2?.446:0)
   b(x,h+.013,v,1.332,.037,.581,grava)
  }
  if(!d.detalle)continue
  for(let i=0;i<19;i++)b(-5.152+i*.573,h+.016,v,.029,.037,.598,0xdca594)
  b(-.028,h+.026,v+.287,10.674,.023,.023,0xcdab9c)
 }
 for(const k of [-1,1])b(k*3.223+.516,.686,8.221,4.746,1.206,1.789,verde)
 d.arbol(-2.111,10.461,4.719,'palma')
 d.arbol(1.828,10.588,5.986,'palma')
 // Barrera móvil amarilla junto al final del andén.
 b(6.785,2.204,11.897,1.436,.077,.092,ocre)
 for(const k of [-1,1]){
  const x=6.791+k*.706
  b(x,1.774,11.891,.065,.879,.076,ocre)
  b(x,1.205,11.861,.248,.273,.703,grava)
  if(d.detalle)b(6.787+k*.267,2.211,11.895,.147,.084,.098,blanco)
 }
 if(d.detalle){
  d.orientar(...central,A+PI/2)
  for(const v of [-2.757,.659,3.717])for(const y of [1.784,4.344])vano(v,y,4.275,1.393,.966)
  d.orientar(...central,A+PI)
  for(const v of [-2.522,.28,2.683])for(const y of [1.857,4.435])vano(v,y,6.329,1.38,1.168)
 }
 d.orientar()
}

function casaBaja(d){
 const {b,vano,reja}=base(d,baja)
 b(-1.454,1.161,.01,9.656,4.267,12.629,blanco)
 b(-1.337,3.433,.019,9.984,.238,12.867,marfil)
 b(4.094,1.264,-3.088,4.374,4.502,6.233,cal)
 b(4.391,3.549,-3.105,4.906,.248,6.47,cal)
 b(5.389,3.028,.113,1.124,.307,.137,humo)
 // El alero claro deja en sombra una puerta y una franja de vegetación.
 b(5.997,2.626,-1.463,5.483,.508,5.322,blanco)
 b(6.007,2.937,-1.467,5.556,.094,5.373,grava)
 b(5.961,1.813,.306,1.16,2.267,.638,0x764833)
 b(7.253,1.721,.266,1.417,2.229,.851,blanco)
 reja(8.308,1.515,.339,.828,2.081,carbon)
 b(5.836,.209,3.834,4.593,.982,6.079,0x89a45d)
 for(let j=0;j<8;j++){
  const x=4.603+j*.371
  d.esfera(x,.949,1.199,.352,.384+.098*sin(j*1.535),.432,j%2?verde:hoja)
  d.mata(x,.859,1.352,.726,j*2.1,verde)
 }
 for(const u of [-4.132,-1.128])vano(u,1.682,6.352,1.924,1.444)
 b(1.405,1.273,6.391,1.615,2.482,.163,humo)
 if(d.detalle){
  d.orientar(...baja,A-PI/2)
  for(const v of [-3.092,.357,3.44])vano(v,1.738,6.342,2.073,1.494)
  d.orientar(...baja,A+PI)
  for(const v of [-4.217,-.145,3.778])vano(v,1.824,6.392,1.999,1.127)
 }
 d.orientar()
}

function vecino(d){
 const {b,vano}=base(d,arco)
 b(-.042,1.146,-.387,7.095,4.106,11.218,blanco)
 b(-.042,4.45,-1.79,7.095,3.002,8.412,blanco)
 b(.062,6.021,-1.771,7.352,.225,8.813,marfil)
 b(.041,3.101,5.387,7.269,.218,1.723,cal)
 b(1.246,1.216,5.389,4.571,3.632,.853,blanco)
 d.ventanaArco(1.455,1.856,5.889,1.386,2.016,.168,0x352b29)
 d.dintel(1.458,2.679,5.982,1.585,.664,.14,0,cal)
 b(2.971,1.737,5.882,1.023,2.307,.152,carbon)
 for(let j=0;j<4;j++)b(2.968,.967+j*.497,5.986,.994,.048,.052,humo)
 b(-1.894,.541,7.698,3.886,1.217,2.417,marfil)
 b(-1.861,.189,10.137,4.311,.881,2.539,verde)
 for(const x of [-1.757,1.903])vano(x,4.611,2.421,2.049,1.619,3)
 vano(-2.077,1.788,5.249,1.862,1.684,3)
 d.arbol(-2.199,9.057,5.26,'copa')
 if(d.detalle){
  d.orientar(...arco,A+PI)
  for(const v of [-1.638,1.851])for(const y of [1.807,4.692])vano(v,y,6.024,1.739,1.297)
 }
 d.orientar()
}

function punto(id,n,o,u,v,pisosJuego,alturaJuego,dibujar,alcance){
 const [x,z]=sitio(o,u,v)
 return {id,n,x,z,a:atan2(o[0]-x,z-o[1]),dir:'Calle 96A, sector de la carrera 47',
  elevacion:-.182,radio:112,fuente,ocultar:[o],pisosJuego,alturaJuego,dibujar,alcance}
}
export const villaPalmas96A=[
 {...punto('villa-96a-palmas','Frente de las dos palmas',central,1.845,22.833,2,5.681,dosPalmas,
   'Muro, ventana, reja y parqueo según la foto · fondo estimado'),
  perspectivas:[{vista:'palmas',nombre:'Adoquines y palmas',origen:central,ojo:[-3226.2,2.958,-766.329],
   rumbo:-A,inclinacion:.001,campo:67.06,encuadre:.518}]},
 punto('villa-96a-alero','Alero junto a la 47',baja,1.551,16.557,1,3.673,casaBaja,
  'Parte del lateral y el alero · acceso de la esquina aproximado'),
 punto('villa-96a-arco','Portal bajo el árbol',arco,2.731,24.938,2,6.134,vecino,
  'Extremo inferior en arco · planta alta y costados aproximados')
]
