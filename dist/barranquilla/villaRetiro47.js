// Villa Santos entre las calles 96A y 98. Ver norte/villaRetiro47.md.
// Plantas de © colaboradores de OpenStreetMap, ODbL.
// Solo el dintel de la 96A tiene foto, con asignación probable a la cuadra.
const {PI,sin,cos,atan2}=Math
const hueso=0xe6d9c3,lino=0xd6c4ad,arena=0xe1bf91,cal=0xf3f0e9,piedra=0xb2a79c,
 capa=0xb7b4ab,zocalo=0x988e83,arcilla=0xaa7052,metal=0x555754,
 vidrio=0x4c5c60,azul=0x5e7481,madera=0x795947,aluminio=0xe2e3dd

// OSM, centro, giro, frente, fondo, altura y acabado aproximado.
const casas=[
 [751630073,-3379.6,-805.825,1.120159,6.082,11.432,6.24,hueso],
 [751630074,-3376.65,-813,1.121915,7.558,11.092,6.24,lino],
 [751630075,-3371.8,-821.275,1.123781,10.153,12.86,6.24,piedra],
 [751642934,-3329.55,-796.3,-0.468113,8.63,11.09,3.33,arena],
 [751642935,-3336.45,-799.85,-0.463648,5.143,9.615,6.24,hueso],
 [751642936,-3342.575,-802.95,-0.463696,6.619,10.085,6.24,lino],
 [751642937,-3328.55,-815.8,-2.032902,17.128,21.87,6,arena],
 [751642929,-3226.5,-804.4,1.107728,27.458,12.812,6,cal],
 [751642933,-3300.6,-804,-0.46266,28.912,24.325,6,hueso],
 [751874578,-3261.275,-769.45,-0.515479,4.97,11.621,3.33,lino],
 [751874579,-3266.95,-769.35,-0.514883,3.002,5.507,3.33,arena],
 [751874580,-3272.025,-771.8,-0.517266,7.523,11.398,3.33,hueso],
 [751874581,-3261.5,-785.8,-0.516736,8.688,16.1,6.24,piedra],
 [751874582,-3272.7,-793.925,-0.514095,15.381,9.717,6,lino]
]
const punto=([,x,z,a],u,v)=>[x+cos(a)*u+sin(a)*v,z-sin(a)*u+cos(a)*v]

function pieza(d,i){
 const [id,x,z,a,w,l,h,tono]=casas[i],W=w*.5,F=l*.5
 const girar=(s=0)=>d.orientar(x,z,a+s*PI/2)
 const b=(u,y,v,m,o,f,c)=>d.caja(u,y,v,m,o,f,0,c)
 // La base baja hasta el terreno en el extremo de pendiente más acusada.
 function bloque(u,v,m,f,s=-1.46,t=h,color=tono){
  b(u,(s+t-.154)*.5,v,m,t-.154-s,f,color)
  b(u,t-.107,v,m+.046,.094,f+.044,cal)
  b(u,t-.03,v,m-.036,.06,f-.036,capa)
 }
 function ventana(u,y,v,m,r=1.26,c=vidrio){
  const s=Math.sign(v)
  b(u,y,v+s*.022,m,r,.068,metal)
  b(u,y,v+s*.068,m-.103,r-.117,.043,c)
  if(!d.detalle)return
  d.perfiles(u,y,v+s*.1,m-.089,r-.081,.046,m>2.7?5:m>1.53?3:2,false,aluminio)
  b(u,y-r*.5,v+s*.105,m+.089,.079,.188,cal)
 }
 function paso(u,v,m,g=0,c=madera){
  b(u,g+1.192,v+.05,m+.151,2.458,.11,piedra)
  b(u,g+1.137,v+.127,m,2.307,.101,c)
  b(u,g+2.467,v+.239,m+.326,.12,.539,cal)
  b(u,g-.117,v+.242,m+.303,.281,.547,zocalo)
  if(!d.detalle)return
  b(u,g+2.095,v+.181,m-.103,.258,.044,vidrio)
  b(u+.339*m,g+1.19,v+.203,.046,.428,.053,aluminio)
 }
 function porton(u,v,m,g=0,c=metal){
  b(u,g+1.145,v+.023,m,2.317,.077,c)
  for(const s of [-1,1])b(u+s*m*.5,g+1.174,v+.062,.105,2.47,.154,piedra)
  b(u,g+2.412,v+.134,m+.217,.193,.322,cal)
  d.perfiles(u,g+1.145,v+.088,m-.12,2.237,.054,8,true,zocalo)
 }
 girar()
 if(i===8){
  // Cinco rectángulos, conservando las dos entradas del fondo y la
  // escotadura delantera. Las tres cotas de terreno son distintas.
  bloque(-8.405,-6.88,12.17,10.72)
  bloque(10.76,-5.405,7.32,7.77)
  bloque(-9.585,5.295,9.81,13.63)
  bloque(-1.475,2.963,6.41,8.966)
  bloque(8.075,5.27,12.69,13.58)
  paso(-1.52,7.446,1.889,.24,vidrio)
  ventana(-1.582,4.53,7.446,2.525)
  for(const [u,y,v] of [[-12.163,1.22,12.11],[-8.012,1.387,12.11],[4.678,1.967,12.06],[8.37,2.217,12.06],[12.02,2.463,12.06]]){
   ventana(u,y,v,2.447)
   ventana(u,4.56,v,2.476,1.448,azul)
  }
  for(const u of [-12.14,-8.34,-4.622])ventana(u,4.632,-12.24,2.081)
  for(const u of [9.117,12.383])ventana(u,4.632,-9.29,1.848)
  for(const u of [0,3.722])ventana(u,4.632,-1.52,1.894)
  for(const s of [-1,1]){
   girar(s)
   for(const u of [-6.281,-1.653,2.837,7.374])ventana(u,4.47,s===1?14.42:14.49,2.298)
  }
  return
 }
 if(id===751874581){
  // El segundo piso ocupa solo la L del perfil de alturas. Dejar libre
  // la franja lateral y el rincón de fondo sobre la placa baja.
  bloque(0,-.05,w,l,-.97,3.12)
  bloque(-.904,1.613,6.646,12.408,3.12,h,hueso)
  bloque(-2.169,-6.101,4.116,3.02,3.12,h,hueso)
  paso(-.188,F-.05,1.202,.129)
  for(const u of [-2.493,2.259])ventana(u,1.596,F-.05,1.811)
  for(const u of [-2.443,.734])ventana(u,4.57,7.817,1.813)
  ventana(-2.204,4.568,-7.611,2.063)
  ventana(1.123,4.568,-4.591,1.254)
  girar(1)
  for(const u of [-5.75,-1.765,2.224])ventana(u,4.639,2.419,1.744)
  return
 }
 if(i===7){
  // El informe histórico de la esquina describe un vuelo de 1 m
  // sobre la 96A y 2 m sobre la 48. Conservar el contorno de cubierta.
  const junta=4.03
  bloque((junta-W)/2,0,W+junta,l)
  bloque((W+junta)/2,0,W-junta,l,2.96)
  b((junta+W-2)/2,.875,-.5,W-2-junta,4.17,l-1,hueso)
  b((W+junta)/2,3.038,0,W-junta+.044,.158,l+.048,piedra)
  b((W+junta)/2,2.944,0,W-junta-.005,.032,l-.005,cal)
  // Recorte del anuncio 3557073. Dintel blanco escalonado, moldura y
  // franja acristalada a la izquierda. El resto queda sin atribución.
  const U=.972
  for(const [u,y,v,m,r,f,c] of [
   [-.066,1.73,.021,2.068,2.66,.091,lino],[-.0565,1.582,.081,1.541,2.37,.096,metal],
   [-.0485,1.531,.144,1.239,2.264,.052,0x6e584a],[-.047,1.53,.181,1.137,2.17,.041,0x796457],
   [0,3.574,.42,1.806,.388,.872,cal],[0,3.342,.397,1.588,.096,.802,cal],
   [0,3.218,.355,1.32,.166,.726,cal]
  ])b(U+u,y,F+v,m,r,f,c)
  b(U-.528,1.531,F+.245,.054,.587,.086,aluminio)
  b(U-.046,.249,F+.312,2.217,.332,.684,piedra)
  b(U-1.499,3.334,F+.129,5.849,.454,.283,cal)
  ventana(U-2.328,2.128,F,2.288,1.534,azul)
  b(U-2.328,2.56,F+.125,2.288,.049,.094,cal)
  if(d.detalle){
   d.perfiles(U-2.328,2.14,F+.165,2.278,1.484,.048,22,false,aluminio)
   d.cieloRaso(U,3.118,F+.492,1.277,.042,.421,cal)
  }
  porton(8.925,F-1,4.54,.29,0xbaada1)
  paso(5.319,F-1,1.159,.346)
  for(const u of [U-2.513,U,5.721,8.831,11.798])ventana(u,4.712,F,2.02,1.138)
  paso(-4.332,F,1.526,.502)
  porton(-9.933,F,4.525,.553,zocalo)
  for(const u of [-11.379,-7.604,-4.233])ventana(u,4.626,F,2.052,1.438,azul)
  for(const u of [-10.374,-5.181,1.44,6.672,10.934])ventana(u,4.52,-F,2.107)
  girar(1)
  for(const u of [-3.797,.174,3.855]){
   ventana(u,4.578,W,2.205)
   ventana(u,1.674,W-2,1.924)
  }
  return
 }
 bloque(0,0,w,l)
 if(i===6){
  paso(-3.557,F,1.862,-.574,metal)
  porton(3.011,F,5.617,-.431)
  for(const u of [-6.776,-.888,7.095])ventana(u,.951,F,1.859,1.461)
  for(const u of [-6.334,-2.095,2.177,6.082])ventana(u,4.13,F,2.713,1.694,azul)
  for(const u of [-5.925,-1.515,3.813])ventana(u,4.138,-F,2.577)
  for(const s of [-1,1]){
   girar(s)
   for(const u of [-7.811,-3.637,.518,4.665,8.284])ventana(u,4.315,W,1.922)
  }
  return
 }
 if(i===13){
  paso(-2.702,F,1.337,-.07)
  for(const u of [-5.794,.859,4.904])ventana(u,1.534+u*.055,F,2.021)
  for(const u of [-5.19,-.988,3.862]){
   ventana(u,4.572,F,2.36)
   ventana(u,4.572,-F,2.104)
  }
  return
 }
 // Frentes hacia cada calle. El hueco entre ellas no se cierra
 // con muros, verjas ni plataformas de conjunto.
 const [u,p,g,r,m]={
  0:[-.921,1.135,.231,.992,1.616],
  1:[1.473,1.186,.158,-1.471,2.516],
  2:[1.475,1.382,.159,-2.264,3.426],
  3:[-2.169,1.331,.087,1.356,3.017],
  4:[1.15,1.041,.211,-.882,1.612],
  5:[-1.424,1.126,.112,.995,2.282],
  9:[1.109,1.232,.151,-.887,1.863],
  10:[.087,1.997,.105,0,0],
  11:[-2.031,1.376,.084,1.134,2.509]
 }[i]
 paso(u,F,p,g,i===10?metal:madera)
 if(i===2||i===11)porton(r,F,m,g+.154)
 else if(m)ventana(r,1.496+g,F,m,1.387)
 if(i===2)ventana(3.677,1.478,F,1.31,1.411)
 if(h>4){
  b(0,3.226,F+.085,w-.154,.143,.213,i===1?arcilla:cal)
  for(const n of [-1,1])ventana(n*W*.478,4.682,F,W*.709,1.412,azul)
  ventana(-.03,4.49,-F,w*.432,1.143)
 }else b(0,2.951,F+.051,w-.062,.195,.197,zocalo)
 if(i===2||i===5){
  girar(i===2?1:-1)
  for(const n of [-1,0,1]){
   ventana(n*F*.628,1.562,W,1.693)
   ventana(n*F*.628,4.592,W,1.986,1.344)
  }
 }
}

function toma(t,vista,nombre,u,v,y,a,b,altura,campo){
 const [x,z]=punto(t,u,v),[X,Z]=punto(t,a,b)
 return {vista,nombre,origen:t.slice(1,3),ojo:[x,y,z],rumbo:atan2(X-x,z-Z),
  inclinacion:atan2(y-altura,Math.hypot(x-X,z-Z)),campo}
}
function visita(id,n,dir,ids,u,v,alcance,perspectivas,fuente){
 const t=casas[ids[0]],[x,z]=punto(t,u,v)
 return {id:'villa-'+id,n,dir,x,z,a:atan2(-u,v-t[5]*.5)-t[3],radio:138,
  elevacion:t[6]>4?-.081:-.037,alcance,perspectivas,fuente:fuente||'https://www.openstreetmap.org/way/'+t[0],
  ocultar:ids.map(i=>casas[i].slice(1,3)),
  dibujar(d){for(const i of ids)pieza(d,i);d.orientar()}
 }
}
const sinFoto=' Acabados, alturas y vanos estimados.'
export const villaRetiro47=[
 visita('fila-98-47','Fila de la calle 98','Calle 98 entre carreras 47 y 48',[1,0,2],-.224,13.131,
  'Tres casas de dos pisos. Oficina anunciada en la esquina del número 47-55, sin foto de la entrada.'+sinFoto,[
   toma(casas[1],'fila','Los tres frentes',-2.677,20.185,6.012,1.465,5.579,3.24,61),
   toma(casas[2],'esquina','Costado de la 48',11.551,10.005,4.106,4.684,1.446,2.83,65)
  ],'https://abunda.world/'),
 visita('frentes-47-98','Frentes cerca de la 98','Carrera 47 entre calles 96A y 98',[4,5,3],.243,10.866,
  'Dos casas de dos pisos y un volumen sin altura registrada.'+sinFoto,[
   toma(casas[4],'fila','Desfase de las cubiertas',1.815,17.617,8.863,.713,4.723,2.63,62)
  ]),
 visita('retiro-98-47','Retiro de la calle 98','Calle 98 cerca del número 47-28',[6],-3.663,21.274,
  'Volumen de fondo frente a la placa distrital. Nombre pendiente de comprobar.'+sinFoto,[
   toma(casas[6],'retiro','Profundidad del antejardín',-11.34,23.041,9.718,-1.92,10.917,3.48,62)
  ]),
 visita('dintel-96a','Dintel escalonado de la 96A','Calle 96A entre carreras 47 y 48',[7],.019,15.43,
  'Detalle de puerta y reja según fotografía de la cuadra. Posición aproximada. Vuelos de la esquina según informe histórico, resto estimado.',[
   toma(casas[7],'dintel','Reja y moldura de entrada',.548,9.353,1.832,.398,6.516,3.279,34.12),
   toma(casas[7],'vuelos','Voladizos hacia la 48',18.825,12.047,2.065,9.153,2.885,3.359,61),
   toma(casas[7],'frente','Frente hacia la 96A',-3.024,23.184,7.024,.53,6.369,2.803,61)
  ],'https://www.ciencuadras.com/inmueble/casa-en-venta-en-villa-santos-barranquilla-3557073'),
 visita('entrante-47','Casa con tres retiros','Carrera 47 entre calles 96A y 98',[8],-1.111,27.731,
  'Tres quiebres en el contorno. Altura del segundo nivel provisional.'+sinFoto,[
   toma(casas[8],'entrada','Entrante de la 47',-5.861,21.001,8.546,-1.592,7.502,2.325,61),
   toma(casas[8],'planta','Entrantes del fondo',-3.109,19,32.981,.853,-4.716,1.481,56)
  ]),
 visita('patio-47-96a','Cinco cuerpos de la carrera 47','Carrera 47 cerca del número 96A-30',[11,10,9,12,13],2.762,11.527,
  'Tres frentes y dos edificios detrás, uno con segunda planta en L. Usos sin atribuir.'+sinFoto,[
   toma(casas[11],'fila','Frentes de la 47',4.871,18.221,5.692,4.992,1.878,1.65,58),
   toma(casas[11],'cubiertas','Segundo piso en L',5.791,11.233,25.824,1.74,-17.382,4.827,58)
  ])
]
