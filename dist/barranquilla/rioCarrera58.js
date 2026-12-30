// Riomar, costado impar de la carrera 58 entre las calles 84 y 85.
// Plantas © colaboradores de OpenStreetMap, ODbL.
// Comparación de la foto y las referencias de placa en source/barranquilla/norte/rioCarrera58.md.
const {atan2,cos,sin}=Math
const saint=[-1412.3,-1088.9,2.728],ala=[-1422.3,-1076.1,2.728],
 casa=[-1434.3,-1096.6,2.711],franja=[-1451.5,-1105.2,2.714],
 blanca=[-1483.5,-1116.2,2.716]
const foto='https://urbatichomes.com/wp-content/uploads/2022/02/Duville-T1-Pano1-A.jpg'
const perla=0xe8e3d8,ceniza=0xaba7a0,caliza=0xe0d6ca,marfil=0xe4d7be,
 rosa=0xdaac94,lino=0xe2d5c0,arena=0xd4b58e,barro=0xaa6850,
 humo=0x455763,azul=0x526977,noche=0x263038,metal=0x343237,
 peltre=0x898579,cal=0xefede8,madera=0x865940,hoja=0x4e6737
const punto=([x,z,a],u,v)=>[x+u*cos(a)+v*sin(a),z-u*sin(a)+v*cos(a)]

function taller(d,o){
 d.orientar(...o)
 function arbol(x,z,h,t){
  d.orientar()
  d.arbol(...punto(o,x,z),h,t)
  d.orientar(...o)
 }
 const c=(x,y,z,w,h,f,t,a=0)=>d.caja(x,y,z,w,h,f,a,t)
 function cuerpo(x,z,w,f,h,t){
  c(x,h*.5-.52,z,w,h+1.04,f,t)
 }
 function cubierta(x,z,w,f,h,t){
  c(x,h+.016,z,w,.071,f,ceniza)
  for(const s of [-1,1]){
   c(x+s*(w-.14)*.5,h+.137,z,.151,.334,f,t)
   c(x,h+.139,z+s*(f-.14)*.5,w-.148,.328,.153,t)
  }
 }
 function vano(x,y,z,w,h,t,s=-1,n=3){
  c(x,y,z,w,h,.094,metal)
  c(x,y,z+s*.058,w-.117,h-.123,.054,t)
  if(!d.detalle)return
  const luz=sin(x*17.15+y*4.73+z)
  if(y>3.9&&luz>.493)c(x-w*.209,y+h*.167,z+s*.095,w*.354,h*.511,.021,luz>.784?0xabaa9d:0x999991)
  d.cristalClaro(x,y,z+s*.123,w-.119,h-.119,.03,t)
  d.perfiles(x,y,z+s*.143,w-.126,h-.127,.043,n,false,peltre)
  c(x,y+h*.284,z+s*.152,w-.095,.046,.044,peltre)
  c(x,y-h*.5,z+s*.074,w+.113,.067,.27,lino)
 }
 function testero(x,y,z,w,h,s,t){
  c(x,y,z,.112,h,w,metal)
  d.cristalClaro(x+s*.066,y,z,.051,h-.116,w-.118,t)
  if(d.detalle){
   c(x+s*.103,y,z,.059,h-.08,.051,peltre)
   c(x+s*.067,y-h*.5,z,.249,.071,w+.082,lino)
  }
 }
 function balcon(x,y,z,w,f,s,t,macizo){
  c(x,y,z+s*f*.5,w,.171,f+.137,t)
  const a=z+s*f
  c(x,y+.269,a,w,.401,.158,t)
  c(x,y+1.075,a,w+.054,.084,.13,metal)
  if(macizo)c(x,y+.67,a,w,.56,.163,t)
  else{
   d.cristalClaro(x,y+.754,a,w,.597,.053,humo)
   if(d.detalle)d.perfiles(x,y+.738,a,w-.02,.631,.077,5,false,metal)
  }
  for(const j of [-1,1])c(x+j*(w-.145)*.5,y+.49,z+s*f*.5,.146,.914,f+.133,t)
 }
 function ingreso(x,z,w,y,t,l=7.48){
  vano(x,y+1.284,z,w,2.559,azul,1)
  c(x,y+2.783,z+.804,w+.952,.244,1.934,t)
  d.cieloRaso(x,y+2.641,z+.843,w+.73,.069,1.786,cal)
  d.adoquin(x,z+l*.5,w+.683,l,0xc6b8aa)
  if(!d.detalle)return
  for(let i=0;i<3;i++)c(x,y-.08-i*.122,z+.26+i*.351,w+.326,.168,.397,lino)
  for(const s of [-1,1]){
   c(x+s*.128,y+1.192,z+.231,.064,.846,.055,madera)
   c(x+s*(w+.309)*.5,y+1.218,z+.297,.27,2.847,.743,t)
  }
 }
 function seto(x,z,w,y){
  c(x,y-1.021,z,w,2.119,1.364,lino)
  c(x,y+.035,z,w+.097,.122,1.458,cal)
  const n=Math.ceil(w/1.374)
  for(let i=0;i<n;i++){
   let u=x+w*((i+.5)/n-.5)
   d.esfera(u,y+.35,z,.883,.492,.65,i%2?hoja:0x627e35)
   if(d.detalle){
    d.mata(u,y+.251,z+.429,.817+.114*cos(i),x-i,0x859749)
    if(i%3)d.racimo(u,y+.757,z+.327,.383,x-i,0xaf4b74)
   }
  }
 }
 function jardineras(x,y,z,w){
  c(x,y-.214,z,w,.421,.491,cal)
  if(!d.detalle)return
  const n=Math.ceil(w/.827)
  for(let i=0;i<n;i++){
   const u=x+w*((i+.5)/n-.5)
   d.mata(u,y-.044,z,.384+.147*sin(i+x),x+i,i%2?hoja:0x74914d)
  }
 }
 return {c,arbol,cuerpo,cubierta,vano,testero,balcon,ingreso,seto,jardineras}
}

function saintHonore(d){
 const {c,arbol,cuerpo,cubierta,vano,testero,balcon,ingreso,seto,jardineras}=taller(d,saint)
 // Cuerpo principal. Sobre la arboleda asoman el frente lineal y el testero derecho.
 cuerpo(.01,-.721,19.467,13.446,12.48,caliza)
 cubierta(.01,-.721,19.61,13.562,12.48,cal)
 c(-2.125,12.468,6.738,15.594,.447,1.683,cal)
 c(6.706,12.37,6.465,5.985,.276,1.415,lino)
 c(5.355,13.026,-2.79,6.021,1.075,6.219,rosa)
 c(5.355,13.598,-2.79,6.161,.144,6.42,perla)
 c(-5.56,12.741,-3.213,5.668,.471,5.919,ceniza)
 for(const x of [-9.62,-3.857,1.889,7.561])
  c(x,6.365,6.356,.421,12.318,.923,perla)
 c(8.718,6.346,6.573,2.024,12.262,1.343,caliza)
 for(let i=0;i<4;i++){
  const y=i*3.12
  for(const x of [-7.283,-2.387,2.422,7.003])vano(x,y+1.681,-7.457,2.987,1.527,humo)
  for(const j of [-1,1])for(const z of [-4.994,-.738,3.291])
   testero(j*9.763,y+1.663,z,2.491,1.519,j,i%2?azul:humo)
  if(!i)continue
  for(const x of [-6.718,-.955,4.714]){
   vano(x,y+1.385,6.02,5.019,2.327,i===2?azul:humo,1,5)
   balcon(x,y,6.006,5.464,1.351,1,perla,true)
  }
  c(-1.005,y+.798,7.443,17.418,.234,.231,cal)
  vano(8.648,y+1.636,7.268,1.517,1.975,noche,1,2)
  if(d.detalle&&i===2)jardineras(-6.65,y+1.156,7.731,3.411)
 }
 ingreso(-.94,6.025,3.917,.347,cal)
 for(const x of [-6.723,4.749])vano(x,1.596,6.011,5.167,2.526,humo,1,5)
 for(const [x,z,w] of [[-7.153,14.991,6.017],[5.958,14.808,6.651]])seto(x,z,w,.844)
 for(const [x,z,h] of [[-8.241,12.91,7.312],[-5.61,11.325,8.327],[5.761,11.912,7.097],[8.361,13.817,7.951]])
  arbol(x,z,h)
 // Otra planta de cuatro niveles tras la primera, sin foto individual.
 d.orientar(...ala)
 cuerpo(-.029,.019,9.928,14.259,12.48,caliza)
 cubierta(-.029,.019,10.004,14.317,12.48,perla)
 for(let i=0;i<4;i++){
  const y=1.763+i*3.088
  for(const s of [-1,1]){
   vano(s*2.215,y,-7.129,2.871,1.644,humo)
   for(const z of [-4.204,-.122,4.164])testero(s*4.98-.029,y,z,2.354,1.623,s,humo)
   c(s*4.984-.029,y-1.118,.074,.196,.237,14.061,perla)
  }
 }
 d.orientar()
}

function casaMarfil(d){
 const {c,arbol,cuerpo,cubierta,vano,testero,ingreso,seto}=taller(d,casa)
 // Cuerpo bajo con el plano café enmarcado y un gran hueco junto a la esquina.
 cuerpo(-.038,-1.824,16.289,27.13,6.71,marfil)
 cubierta(-.038,-1.824,16.427,27.282,6.71,cal)
 c(1.18,6.841,-4.61,13.676,.392,17.441,cal)
 c(.283,6.953,10.807,15.318,.591,8.471,arena)
 c(.29,7.313,10.811,15.478,.207,8.577,marfil)
 c(.348,4.863,13.505,15.482,2.923,3.518,cal)
 c(-.841,3.452,13.42,13.419,.296,4.612,perla)
 c(-.608,6.175,15.304,12.871,.834,.266,arena)
 vano(4.161,4.735,15.297,2.611,1.981,humo,1)
 vano(-3.751,4.793,15.288,4.638,1.813,azul,1,5)
 for(const s of [-1,1]){
  for(const z of [-10.857,-3.274,4.64])for(const y of [1.662,4.848])
   testero(-.038+s*8.178,y,z,3.198,1.453,s,azul)
  for(const y of [1.777,4.783])vano(4.044*s,y,-15.414,5.088,1.798,azul)
 }
 ingreso(2.562,11.766,3.655,.383,perla,6.637)
 vano(-4.977,1.762,11.765,5.308,2.631,noche,1,5)
 for(const x of [-6.815,.228,7.166])
  c(x,1.449,14.962,.523,3.842,.692,cal)
 seto(-4.912,17.344,6.319,.803)
 seto(6.922,17.568,2.013,1.219)
 arbol(-5.834,15.82,5.573,'palma')
 d.orientar()
}

function bandaBlanca(d){
 const {c,arbol,cuerpo,cubierta,vano,testero,ingreso,seto,jardineras}=taller(d,franja)
 cuerpo(.016,-2.157,17.831,19.479,9.36,perla)
 cubierta(.016,-2.157,17.949,19.658,9.36,cal)
 cuerpo(.516,9.691,2.934,4.691,9.36,caliza)
 cuerpo(5.591,8.813,6.687,2.686,8.922,cal)
 c(-5.098,9.377,5.517,8.173,.486,7.512,cal)
 c(4.541,8.991,9.311,9.275,.273,2.617,perla)
 c(-5.156,9.642,-4.136,6.95,.552,8.271,cal)
 for(let i=0;i<3;i++){
  const y=i*3.12
  for(const s of [-1,1])for(const z of [-8.176,-1.672,4.412])
   testero(.016+8.944*s,y+1.663,z,2.701,1.588,s,humo)
  for(const x of [-5.832,.022,5.731])vano(x,y+1.696,-11.916,3.768,1.541,azul)
  if(i){
   vano(-5.077,y+1.518,7.615,7.374,1.926,humo,1,5)
   c(-5.038,y+.642,8.234,8.069,.532,1.403,perla)
   c(-5.051,y+2.517,8.041,8.2,.143,1.112,cal)
   vano(.503,y+1.61,12.049,1.346,1.496,azul,1,2)
   vano(5.389,y+1.571,10.182,5.062,1.69,humo,1,5)
  }
 }
 ingreso(.542,12.068,2.514,.347,cal,6.118)
 vano(-4.842,1.642,7.614,6.271,2.53,noche,1,5)
 vano(5.358,1.77,10.182,5.204,2.315,azul,1,5)
 jardineras(-5.071,4.053,8.888,7.62)
 for(const [x,y,w] of [[-5.531,.932,7.041],[6.273,1.42,6.228]])seto(x,16.8,w,y)
 arbol(7.795,14.076,6.549,'palma')
 d.orientar()
}

function edificioCasablanca(d){
 const {c,arbol,cuerpo,cubierta,vano,testero,ingreso,seto,jardineras}=taller(d,blanca)
 cuerpo(.021,-1.351,33.161,20.108,12.48,perla)
 cubierta(.021,-1.351,33.249,20.216,12.48,cal)
 // Dos planos de balcón y machones crema separados por el paño vertical.
 for(const x of [-15.713,-7.683,-.059,7.696,15.749])
  cuerpo(x,9.862,x===-.059?2.337:1.418,2.739,12.48,cal)
 c(-.06,13.131,-2.654,7.977,1.291,9.836,perla)
 c(-.06,13.853,-2.654,8.199,.177,10.067,cal)
 for(const s of [-1,1]){
  c(8.485*s,12.627,7.031,16.678,.391,9.139,lino)
  c(9.087*s,12.583,-3.991,11.952,.134,9.743,cal)
 }
 for(let i=0;i<4;i++){
  const y=3.12*i
  for(const s of [-1,1]){
   for(const z of [-8.013,-2.432,3.049,6.842])
    testero(.021+s*16.604,y+1.797,z,2.264,1.431,s,i%2?humo:azul)
   for(const x of [3.047,8.349,13.582])vano(x*s,y+1.743,-11.426,3.358,1.526,azul)
   if(!i)continue
   for(const [x,w] of [[4.171,5.485],[11.646,6.18]]){
    vano(s*x,y+1.307,8.729,w,2.271,humo,1,5)
    c(s*x,y,9.911,w+1.047,.191,2.623,cal)
    c(s*x,y+.508,11.197,w+.992,.906,.23,x>6?rosa:marfil)
    c(s*x,y+1.011,11.204,w+1.026,.119,.295,cal)
    if(d.detalle&&Math.floor(i+s+x)%3===0)jardineras(s*x,y+1.211,11.222,w-.326)
   }
  }
 }
 ingreso(-.03,11.256,2.273,.33,lino)
 for(const s of [-1,1]){
  vano(4.096*s,1.717,8.719,5.352,2.598,azul,1,5)
  vano(11.839*s,1.68,8.724,5.971,2.39,humo,1,5)
  for(const x of [6.51,13.052])arbol(s*x,15.266,7.815+.83*cos(s+x),'palma')
  seto(8.518*s,19.173,11.58,1.272+.5*s)
 }
 d.orientar()
}

function destino(o,id,n,dir,ancho,h,pisosJuego,alto,dibujar,calle,vistas,alcance){
 const [X,Z]=o,[u,v,i,j,elevacion]=calle,[x,z]=punto(o,u,v),[a,b]=punto(o,i,j)
 return {id:'riomar-'+id,n,dir:dir+' · Riomar',
  x,z,a:atan2(a-x,z-b),elevacion,radio:166,ocultar:o===saint?[[X,Z],ala.slice(0,2)]:[[X,Z]],fuente:foto,alcance,
  edificio:{x:X,z:Z,h,ancho,nombre:n,encuadre:.465},
  alturaJuego:h,pisosJuego,alto,dibujar,
  perspectivas:vistas.map(([vista,nombre,u,v,h,i,j,inclinacion,campo])=>{
   const [X1,Z1]=punto(o,u,v),[X2,Z2]=punto(o,i,j)
   return {vista,nombre,origen:[X,Z],ojo:[X1,h,Z1],rumbo:atan2(X2-X1,Z1-Z2),inclinacion,campo}
  })}
}

export const rioCarrera58=[
 destino(saint,'saint-honore','Saint Honoré · ubicación probable','Carrera 58 #84-23',19.98,12.48,4,13.81,saintHonore,
  [-.981,22.206,-.915,7.342,-.269],[
   ['frente','Bandas claras sobre las copas',2.119,27.316,11.473,-.626,6.981,.154,61],
   ['volumen','Dos bloques de cuatro niveles',-21.264,17.01,28.945,.387,-4.19,.678,59],
   ['ala','Cuerpo posterior estimado',-12.418,-17.128,13.595,1.552,-15.333,.414,58]
  ],'Se reconocen la franja de vanos y el costado sobre los árboles. El marcador cruza la calle respecto a la placa. El volumen posterior carece de foto propia.'),
 destino(casa,'marfil-49','Casa marfil de la 58','Carrera 58 cerca del 84-49',16.63,6.71,2,7.583,casaMarfil,
  [3.058,24.372,1.149,15.21,-.202],[
   ['ventana','Marco del segundo piso',7.497,27.306,4.415,2.996,15.391,-.044,56],
   ['cubierta','Parapeto y cubierta clara',-6.711,26.257,15.731,.481,6.211,.506,61]
  ],'En la vista aérea asoman un vano oscuro y el remate pardo del frente. Se estiman dos pisos. Fondo, portón y puerta bajo la losa pendientes.'),
 destino(franja,'franja-69','Casa de la banda blanca','Carrera 58 cerca del 84-69',18.12,9.36,3,10.161,bandaBlanca,
  [-3.79,23.718,-1.821,8.389,-.262],[
   ['visera','Visera y galería de ventanas',-6.996,25.184,7.726,-3.681,8.233,.023,50],
   ['escalon','Cuerpos escalonados',3.234,33.2,18.726,.227,6.34,.48,53]
  ],'Ventanas bajo una banda blanca. El saliente sigue el trazado de planta. Acceso, altura exacta y nombre por confirmar.'),
 destino(blanca,'casablanca-58','Casablanca','Carrera 58 #84-115',33.4,12.48,4,14.085,edificioCasablanca,
  [3.532,27.062,-.14,11.371,-.299],[
   ['balcones','Balcones y palmas',-9.426,33.124,9.527,-7.371,10.271,.112,59],
   ['fila','Vista hacia la calle 84',9.667,48.694,22.647,-14.794,9.294,.367,67],
   ['vestibulo','Acceso estimado',-.104,24.991,2.144,-.06,11.309,-.067,52]
  ],'El directorio coincide con el predio. Catastro indica un cuarto piso. Se ven palmas y antepechos de tono cálido. La planta baja y la parte posterior se estiman.')
]
