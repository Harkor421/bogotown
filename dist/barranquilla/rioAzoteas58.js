// Plantas contiguas al respaldo de la casa de la palma. OSM, ODbL.
// Dos vuelos de DDES permiten ubicar los cuerpos traseros de la 58.
// No hay una toma frontal. Véanse las reservas de norte/rioAzoteas58.md.
const {cos,sin,atan2,PI}=Math
const larga=[-1701,-1213.7,2.493593],clara=[-1682.3,-1204.8,2.593593]
const cal=0xf1f0ea,marfil=0xe1dbcc,ocre=0xbba37e,piedra=0xc0bbae,
 humo=0x425058,vidrio=0x466271,marco=0xb8c0ba,piso=0xb9b1a4
function patio(d,Q){
 d.orientar(...Q)
 const b=(x,y,z,w,h,f,c=cal,a=0)=>d.caja(x,y,z,w,h,f,a,c)
 function azotea(x,z,w,f,y,color){
  b(x,y,z,w,.195,f,color)
  for(const r of [-1,1]){
   b(x+r*(w-.107)*.5,y+.157,z,.107,.325,f,cal)
   b(x,y+.154,z+r*(f-.107)*.5,w-.219,.316,.107,cal)
  }
  if(d.detalle){
   const n=Math.ceil(w/1.071)
   for(let i=1;i<n;i++)b(x+w*(i/n-.5),y+.096,z,.018,.014,f-.193,0x95928c)
   for(let i=1;i<f/4;i++)b(x,y+.096,z+f*.5-i*4,w-.209,.016,.021,0x999896)
  }
 }
 function ducto(x,z,y,a=0){
  b(x,y+.372,z,1.17,.657,.897,0xd6d6cd,a)
  b(x,y+.716,z,1.209,.046,.919,cal,a)
  if(!d.detalle)return
  b(x,y+.756,z,.891,.035,.633,0x8c8f8a,a)
  for(let i=-3;i<=3;i++)b(x+cos(a)*i*.117,y+.782,z-sin(a)*i*.117,.029,.032,.639,marco,a)
 }
 function ventana(x,y,z,w,h,n=3,trasera=false){
  const t=trasera?-1:1
  b(x,y,z,w+.133,h+.184,.12,marco)
  b(x,y,z+t*.053,w,h,.082,vidrio)
  if(d.detalle){
   d.perfiles(x,y,z+t*.117,w,h,.046,n,false,marco)
   b(x,y-h*.5-.04,z+t*.092,w+.241,.074,.241,cal)
   b(x,y+h*.5+.085,z+t*.145,w+.386,.106,.456,piedra)
  }
 }
 function antejardin(x,z,w,alto){
  b(x,.073,z,w,.376,1.108,ocre)
  b(x,.254,z,w+.113,.097,1.195,marfil)
  b(x,.305,z,w-.096,.063,.935,0x664e3d)
  if(!d.detalle)b(x,.31+alto/2,z,w-.13,alto,.78,0x5d7d38)
  if(d.detalle)for(let j=0,n=Math.ceil(w/.454);j<n;j++){
   const u=x+w*((j+.5)/n-.5)
   d.mata(u,.322,z,alto*(.764+.25*cos(j)),j*.94,j%2?0x54833d:0x608046)
  }
 }
 function acceso(x,z,w){
  b(x,1.271,z,w,2.579,.091,humo)
  if(d.detalle){
   b(x,1.295,z+.058,w-.126,2.488,.081,0x906248)
   for(let j=0;j<12;j++)b(x,.221+.197*j,z+.112,w-.168,.029,.035,0x644839)
   b(x-w*.319,1.27,z+.146,.051,.54,.054,marco)
  }
  b(x,2.808,z+.686,w+.553,.211,1.655,cal)
  d.cieloRaso(x,2.677,z+.653,w+.24,.071,1.392,piedra)
 }
 return {azotea,ducto,ventana,antejardin,b,acceso}
}

function pabellones(d){
 const {azotea,ducto,ventana,antejardin,b,acceso}=patio(d,larga)
 // Lateral con patio abierto en mitad de la parcela y dos techos de
 // ancho completo a los extremos. Planta de la cartografía de dos pisos.
 b(-2.411,2.041,.002,12.107,7.967,28.122,marfil)
 b(6.041,2.044,9.938,4.77,7.962,8.172)
 b(6.043,2.036,-6.899,4.78,7.99,14.459)
 azotea(0,-6.916,17.031,14.557,6.075,0xd2d6d3)
 azotea(-2.447,2.996,12.137,5.261,6.068,0xc9c7bf)
 azotea(.028,9.931,17.034,8.327,6.077,0xdddcd6)
 // En ambas fotos se distinguen volúmenes blancos escalonados,
 // un equipo gris y un pequeño cuerpo en la azotea junto a Arte 57.
 b(2.152,6.616,-7.24,8.952,1.047,5.842,cal)
 b(2.166,7.181,-7.24,9.262,.147,6.041,0xe8eae2)
 b(3.843,7.431,-6.975,2.225,.577,2.167,piedra)
 b(3.825,7.766,-7.014,2.423,.135,2.284)
 b(3.839,7.454,-8.075,1.813,.351,.045,humo)
 ducto(-2.124,-12.114,6.191)
 ducto(-3.446,-12.114,6.191)
 for(let i=0;i<3;i++){
  const z=-11.09+i*3.142
  b(-8.519,4.549,z,.106,.841,1.381,humo)
  b(-8.697,5.1,z,.514,.121,1.818)
  if(d.detalle){
   b(-8.596,4.547,z,.053,.728,1.263,vidrio)
   b(-8.648,4.544,z,.047,.768,.053,cal)
  }
 }
 for(const x of [-5.871,-1.973,3.972]){
  ventana(x,4.464,-14.142,2.417,1.371,3,true)
  ventana(x,1.578,-14.142,2.435,1.572,3,true)
 }
 // Vista hacia el patio desde el costado este.
 d.adoquin(6.14,3.084,4.658,5.112,0xc8b59b)
 ventana(5.921,1.562,.358,3.635,2.191)
 ventana(5.926,4.648,.358,3.161,1.714)
 antejardin(6.067,5.014,3.461,1.529)
 // Calle 58. Se conserva la planta y se estima el cerramiento frontal.
 acceso(-1.96,14.108,1.941)
 acceso(4.793,14.095,5.932)
 ventana(-6.031,1.513,14.123,3.887,1.912,5)
 for(const x of [-5.819,-1.444,4.558])ventana(x,4.606,14.103,x>0?5.596:3.342,1.747,5)
 b(-3.955,3.063,14.437,8.775,.301,1.196)
 for(const x of [-8.023,.021])b(x,1.467,14.798,.249,3.071,.248,piedra)
 antejardin(-5.913,16.084,4.318,.973)
 d.adoquin(4.819,18.644,6.083,9.016,piso)
 d.adoquin(-1.977,18.654,1.911,9.042,marfil)
 d.arbol(-6.034,19.641,5.601,'copa')
 d.orientar()
}

function toldo(d){
 const {azotea,ducto,ventana,antejardin,b,acceso}=patio(d,clara)
 // Cuerpo bajo con prolongación posterior hacia el poniente.
 // Las cubiertas se parten para no cerrar el retranqueo.
 b(-.008,.887,1.868,15.999,4.954,21.092,marfil)
 b(5.409,.916,-10.527,5.168,4.898,3.773,0xd9cebb)
 azotea(-.01,1.853,16.128,21.318,3.364,0xcacac4)
 azotea(5.409,-10.611,5.428,3.697,3.366,0xe0e0de)
 // Cubo, cubierta de tono azul, equipos y bajante.
 b(-3.776,3.824,-3.929,5.21,1.042,6.012,0xd9d7c8)
 b(-3.776,4.384,-3.899,5.493,.157,6.239,cal)
 b(-4.173,3.832,-7.125,2.483,.121,1.319,0x4782ae)
 b(-4.172,3.536,-7.752,2.499,.548,.079,0x32769d)
 ducto(.952,-5.077,3.475)
 ducto(2.181,-4.799,3.475)
 ducto(5.829,-8.872,3.465)
 if(d.detalle){
  for(let j=0;j<7;j++)b(-5.307+j*.381,3.912,-7.156,.021,.033,1.335,0x6794ad)
  for(const x of [.295,4.672]){
   b(x,3.594,-3.53,.121,.095,7.22,marco)
   b(x,3.603,.023,2.422,.092,.118,marco)
  }
  d.tronco(2.641,1.731,-8.838,.061,.061,3.398,marco)
 }
 for(const x of [-6.438,-2.911,.784])ventana(x,1.592,-8.725,2.575,1.731,3,true)
 ventana(5.441,1.622,-12.47,3.378,1.812,5,true)
 for(let j=0;j<4;j++)b(-7.996,1.667,-5.708+j*4.522,.141,1.29,2.49,vidrio)
 ventana(1.251,1.642,12.464,2.396,1.784)
 ventana(5.621,1.638,12.459,3.846,1.786,5)
 acceso(-1.606,12.46,1.977)
 acceso(-5.306,12.459,4.318)
 b(.043,3.194,12.745,16.438,.237,1.246)
 antejardin(4.036,13.88,6.951,1.269)
 d.adoquin(-5.344,17.56,4.608,9.942,0xaaa59a)
 d.adoquin(-1.603,17.595,1.929,10.198,piso)
 d.arbol(5.568,17.009,5.263,'copa')
 d.orientar()
}

function sitio(id,n,Q,dir,v,pisosJuego,alturaJuego,dibujar,alcance){
 const [X,Z,A]=Q
 const pos=(u,v)=>[X+u*cos(A)+v*sin(A),Z-u*sin(A)+v*cos(A)]
 const [x,z]=pos(1.057,v),[u,w]=pos(-.37,9.928)
 const [m,h]=pos(-6.81,-17.825),[r,t]=pos(.53,-4.37)
 return {id,n,dir,x,z,a:atan2(u-x,z-w),elevacion:pisosJuego===1?-.055:-.138,
  radio:124,pisosJuego,alturaJuego,dibujar,alcance,ocultar:[[X,Z]],
  fuente:'https://ddes.co/proyecto-arte57/',
  perspectivas:[{vista:'azotea',nombre:'Desde la manzana de la 57',origen:[X,Z],
   ojo:[m,23.79,h],rumbo:atan2(r-m,h-t),inclinacion:pisosJuego===1 ? .941 : .867,campo:54}]}
}
export const rioAzoteas58=[
 sitio('riomar-pabellones-58','Casa de las cubiertas escalonadas',larga,'Carrera 58 · cerca de 85-83',31.15,2,6.4,pabellones,
  'Perfil de la cubierta y costado hacia el patio contiguo según dos fotos. Frente y acceso estimados.'),
 sitio('riomar-toldo-58','Casa del toldo azul',clara,'Carrera 58 · cerca de 85-59',30.219,1,3.69,toldo,
  'Azotea con volumen claro y paño azul hacia el patio. Altura, uso del paño y fachada a la calle estimados.')
]
