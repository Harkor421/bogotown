// Villa Santos. Plantas © colaboradores de OpenStreetMap, ODbL.
// Sin fotos atribuibles de las fachadas. Las cinco composiciones se
// ajustan al contorno y a los niveles, con vanos y materiales estimados.
// Fuentes y discrepancias de dirección en norte/villa49C96.md.
const {sin,cos,PI,atan2}=Math,h=12.48
const solares=[
 // x, z, orientación, ancho, punto inicial (u,v), punto en planta (u,v), muro, cerco
 [-3174.4,-927.6,-.445187,32.473,-2.417,21.636,0,-5.37,0xdec4a0,0x966d54],
 [-3203.6,-941.9,-.443938,22.825,.02,21.778,3.672,5.191,0xd6d1c7,0x938578],
 [-3278.4,-826.2,2.680396,15.491,-1.712,25.831,-1.595,3.393,0xd2d2cc,0x565e61],
 [-3353.7,-857.8,1.120807,25.728,-3.096,20.776,0,0,0xe0d3bc,0x9f7d63],
 [-3464,-906.5,-2.01475,21.29,-1.05,18.652,5.231,1.992,0xe2d9c7,0xa17d67]
]
const punto=([x,z,A],u,v)=>[x+u*cos(A)+v*sin(A),z-u*sin(A)+v*cos(A)]
const cal=0xeee7da,metal=0x353e41,aluminio=0xabb0ad,piso=0xbba993
const reflejos=[0x52636c,0x575b5d,0x384756,0x786d61,0x3d505b]
function dibujar(d,i){
 const [x,z,A,,,,,,color,borde]=solares[i]
 const girar=(k=0)=>d.orientar(x,z,A+k*PI/2)
 const b=(u,y,v,w,l,f,c)=>d.caja(u,y,v,w,l,f,0,c)
 // Cada rectángulo llega a su propio borde de cubierta. Los huecos
 // entre las alas no se cierran con forjados ni cubiertas comunes.
 function bloque(a,c,g,f,t=color){
  const u=(a+c)/2,v=(g+f)/2,w=c-a,l=f-g
  b(u,5.546,v,w,13.292,l,t)
  b(u,12.316,v,w,.248,l,borde)
  b(u,12.46,v,w-.053,.04,l-.053,0xbcb8af)
 }
 function hueco(u,v,y,w,l,c,n=3){
  b(u,y,v+.024,w,l,.068,metal)
  b(u,y,v+.069,w-.074,l-.091,.046,c)
  if(!d.detalle)return
  d.perfiles(u,y,v+.118,w-.066,l-.092,.041,n,false,aluminio)
  if(y<2.7&&i!==2)d.cuadricula(u,y,v+.174,w-.043,l-.071,0x7b7870)
  else d.cristalClaro(u,y,v+.147,w-.11,l-.106,.04,0x7d8990)
  b(u,y-.5*l-.039,v+.091,w+.083,.078,.18,cal)
 }
 function serie(u,v,w,l=1.3,inicio=0,n=3){
  for(let j=inicio;j<4;j++){
   const y=1.979+3.019*j+(i===0?.161:0)
   hueco(u,v,y,w,l,reflejos[(Math.round(Math.abs(u)*4)+2*j+i)%5],n)
  }
 }
 function puerta(u,v,cota,w){
  b(u,cota+1.158,v+.027,w+.423,2.48,.093,borde)
  b(u,cota+1.122,v+.116,w,2.231,.099,metal)
  b(u,cota+1.146,v+.197,w-.138,2.017,.097,0x494344)
  d.perfiles(u,cota+1.146,v+.272,w-.19,1.976,.046,3,false,aluminio)
  b(u,cota+2.45,v+.527,w+.588,.139,1.111,cal)
  b(u,cota-.114,v+.375,w+.484,.229,.795,piso)
  if(d.detalle)b(u-.093,cota+1.163,v+.319,.047,.766,.065,cal)
 }
 function patio(u,v,w,f,y,c){
  b(u,y-.56,v,w,1.12,f,c)
  if(d.detalle)d.adoquin(u,v,w,f,c,y+.012,true)
 }
 girar()
 if(i===0){
  // La U abre a la 49C. En la consulta de Invías figura al menos
  // un garaje en semisótano. Posición del vado pendiente de imagen.
  bloque(-16.215,16.258,-11.383,.092)
  bloque(-16.215,-5.787,.092,11.404)
  bloque(6.088,16.258,.092,11.522)
  for(const [f,u] of [[11.404,-11.039],[11.522,11.167]]){
   for(const a of [-3.136,3.136])serie(u+a,f,1.693)
   serie(u,f,2.853,1.354,0,5)
   for(const y of [3.51,6.529,9.548])b(u,y,f+.091,9.982,.126,.227,cal)
  }
  serie(3.601,.092,2.167,1.373,1)
  serie(-1.682,.092,1.581,1.47,1)
  serie(-4.118,.092,1.454,1.47,1)
  puerta(3.601,.092,.45,1.772)
  b(-2.417,.562,.163,4.591,1.829,.151,0x2a2725)
  b(-2.417,1.544,.288,4.831,.18,.614,borde)
  for(let k=0;k<12;k++){
   const y=-.081+.029*k
   b(-2.417,y-.451,.837+k*1.39,4.217,.902,1.391,0x43403e+k*0x060606)
   for(const a of [-4.607,-.227])b(a,y-.1,.837+k*1.39,.153,.753,1.391,piso)
  }
  patio(3.068,7.873,5.61,14.193,.427,0xb5997c)
  for(const s of [-1,1]){
   girar(-s)
   for(const f of [2.318,5.82,9.153])serie(s*f,s===1?-6.088:-5.787,1.71)
   girar(s)
   for(const f of [-8.437,-3.358,2.814,7.696])serie(s*f,s===1?16.258:16.215,2.044)
  }
  girar(2)
  for(const u of [-13.353,-9.371,-5.17,-1.44,2.466,6.513,10.62,14.33])serie(u,11.383,1.947)
 }else if(i===1){
  // Mantener el entrante del testero derecho y las dos cotas de fondo.
  bloque(-11.505,-5.961,-5.585,4.228)
  bloque(-5.961,-1.217,-2.28,3.554)
  bloque(-8.861,-3.532,4.228,5.334)
  bloque(-5.961,-3.532,3.554,4.228)
  bloque(-1.217,1.564,-2.28,8.788)
  bloque(1.096,1.564,8.788,10.947)
  bloque(1.564,9.497,-10.943,10.947)
  bloque(9.497,11.32,-10.943,-1.406)
  bloque(9.497,11.32,2.196,10.947)
  for(const u of [3.582,8.578])serie(u,10.947,3.018,1.563,0,5)
  b(6.062,6.23,10.936,.527,12.231,.167,borde)
  serie(.02,8.788,1.23,1.764,1,2)
  puerta(.02,8.788,.253,1.353)
  for(const u of [-7.504,-4.927])serie(u,5.334,1.699)
  serie(-10.107,4.228,1.292)
  serie(-2.412,3.554,1.217,1.046,0,2)
  girar(1)
  for(const u of [-8.244,-4.277,3.977,7.787])serie(u,11.32,1.842)
  serie(-.322,9.497,1.33)
  girar(-1)
  for(const u of [-3.23,.991])serie(u,11.505,1.939)
  for(const u of [-8.471,-4.085])serie(u,-1.564,1.617)
  for(const u of [5.623,7.682])serie(u,1.217,1.049,1.235,0,2)
  girar(2)
  for(const u of [-8.731,-4.222])serie(u,10.943,2.072)
  serie(8.861,5.585,2.242)
  for(const u of [1.12,4.059])serie(u,2.28,1.512)
 }else if(i===2){
  // Placa comercial frente al retorno de la carrera 48.
  bloque(-7.737,7.754,-11.516,-2.356)
  bloque(-7.737,3.969,-2.356,11.556)
  for(const u of [-5.508,-1.712,2.079])serie(u,11.556,2.934,1.734,1,5)
  for(const u of [-5.508,2.079])hueco(u,11.556,1.424,2.948,2.282,0x495b62,3)
  puerta(-1.712,11.556,.135,2.237)
  for(const u of [-3.657,.193])b(u,6.322,11.673,.185,12.151,.289,borde)
  for(const y of [3.065,6.166,9.269])b(-1.882,y,11.778,11.658,.185,.513,borde)
  serie(5.853,-2.356,1.623)
  girar(1)
  for(const u of [-8.583,-4.627,-.383])serie(u,3.969,1.971)
  for(const u of [4.996,8.74])serie(u,7.754,1.724)
  girar(-1)
  for(const u of [-8.909,-3.336,1.142,5.328,8.59])serie(u,7.737,2.021)
  girar(2)
  for(const u of [-5.597,-1.486,2.412,5.648])serie(u,11.516,1.924)
 }else if(i===3){
  // El perfil [4,1] no proporciona anillos superiores. La planta
  // conserva el quiebre de 1,63 m en el frente de la calle 98.
  bloque(-12.87,5.189,-7.201,5.672)
  bloque(5.189,12.858,-7.201,7.302,0xd0b29a)
  serie(9.019,7.302,3.592,1.669,0,5)
  for(const u of [-10.521,-6.413,.288,3.452])serie(u,5.672,1.918)
  serie(-3.096,5.672,1.33,1.791,1,2)
  puerta(-3.096,5.672,.616,1.677)
  for(const u of [-4.294,-1.898])b(u,6.569,5.828,.204,11.417,.327,borde)
  for(const s of [-1,1]){
   girar(s)
   for(const u of [-3.023,2.747])serie(u,s===1?12.858:12.87,2.399)
  }
  girar(2)
  for(const u of [-10.472,-6.069,-1.872,1.748,5.662,10.107])serie(u,7.201,1.787)
 }else{
  // Tajamares. El patio entra por la 99. La pared corta del
  // extremo derecho se orienta hacia la carrera 48.
  bloque(-10.623,-5.465,-5.802,5.814)
  bloque(-5.465,-5.112,-5.802,6.441)
  bloque(-5.112,-3.044,-6.511,6.441)
  bloque(-3.044,-1.981,-6.511,.56)
  bloque(-1.981,.893,-5.802,.56)
  bloque(.893,2.423,-5.802,6.441)
  bloque(2.423,5.447,-6.364,6.441)
  bloque(5.447,10.667,-5.802,5.907)
  serie(-8.103,5.814,2.581)
  serie(7.912,5.907,2.581)
  serie(-4.213,6.441,1.321,1.176,0,2)
  serie(3.151,6.441,2.655)
  serie(-1.05,.56,1.66,1.402,1)
  puerta(-1.05,.56,.207,1.517)
  patio(-1.05,3.952,3.613,5.22,.264,0xc1af9a)
  for(const s of [-1,1]){
   girar(-s)
   serie(s*3.549,s===1?-.893:-3.044,1.31)
   girar(s)
   for(const u of [-3.663,.021,3.488])serie(u,s===1?10.667:10.623,1.991)
  }
  girar(2)
  for(const u of [-8.084,-.131,7.679])serie(u,5.802,2.137)
  serie(-3.932,6.364,1.811)
  serie(3.612,6.511,1.811)
 }
 d.orientar()
}

function toma(i,vista,nombre,u,v,y,a,b,alto,campo){
 const o=solares[i],[x,z]=punto(o,u,v),[X,Z]=punto(o,a,b)
 return {vista,nombre,origen:o.slice(0,2),ojo:[x,y,z],rumbo:atan2(X-x,z-Z),
  inclinacion:atan2(y-alto,Math.hypot(x-X,z-Z)),campo}
}
function destino(i,id,n,dir,fuente,alcance,otra){
 const lot=solares[i],[X,Z,A,ancho,u,v,U,V]=lot,[x,z]=punto(lot,u,v)
 return {id:'villa-'+id,n,dir:dir+' · Villa Santos',x,z,a:-A,elevacion:-.194,radio:146,
  alturaJuego:h,pisosJuego:4,ocultar:[punto(lot,U,V)],
  edificio:{x:X,z:Z,h,ancho,nombre:n,encuadre:.52},
  perspectivas:[toma(i,'planta','Contorno y retiros',0,v,32.261,U,V,h-.87,64),otra],
  fuente,alcance:alcance+' Fachada sin foto. Alturas, accesos, acabados y vanos estimados.',
  dibujar(d){dibujar(d,i)}}
}
export const villa49C96=[
 destino(0,'linda-vista-2','Linda Vista 2','Carrera 49C #96A-16',
  'https://valortotal.com.co/edificio/barranquilla/carrera-49c-96a-16',
  'Nombre probable y cuatro pisos registrados. Garaje en semisótano documentado, vado aproximado.',
  toma(0,'patio','Apertura hacia la 49C',4.812,21.735,5.273,-2.417,.21,1.015,55)),
 destino(1,'escalonado-49c','Frente escalonado de la 49C','Carrera 49C entre 96A y 98',
  'https://www.openstreetmap.org/way/751615020',
  'La posición y la dirección del marcador Luisa María discrepan. Identidad pendiente.',
  toma(1,'escalones','Cuerpos a distinta profundidad',-12.149,19.355,9.179,-.18,8.72,5.926,55)),
 destino(2,'comercio-96a-65','Local del retorno de la 48','Carrera 48 #96A-65',
  'https://valortotal.com.co/propiedad/barranquilla/carrera-48-96a-65',
  'Uso comercial según la ficha. El área publicada no confirma cuatro plantas completas.',
  toma(2,'lateral','Entrante lateral',10.717,10.016,13.638,3.89,4.132,6.287,64)),
 destino(3,'saliente-98','Edificio del saliente de la 98','Calle 98 entre carreras 48 y 49C',
  'https://www.openstreetmap.org/way/751630086',
  'Placa sin identificar. Saliente registrado en el extremo hacia la 49C.',
  toma(3,'saliente','Quiebre del frente',-10.626,10.234,8.39,6.593,7.249,6.388,53)),
 destino(4,'tajamares-99','Tajamares de Villa Santos','Calle 99 #48-16',
  'https://www.mineducacion.gov.co/1780/articles-397373_pdf.pdf#page=4',
  'Nombre y dirección documentados. Asociación probable con la única planta compatible de cuatro pisos.',
  toma(4,'costado','Costado de la carrera 48',16.372,13.172,7.179,10.53,2.695,4.572,58))
]
