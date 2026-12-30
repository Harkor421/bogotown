// Carrera 50. La foto alcanza un fragmento de la planta 683777933.
// La ficha villaAcera50 separa ese fragmento de los alzados provisionales.
import {destinoPlanta} from './plantasNorte.js'
import {cota} from './terreno.js'
const {cos,sin,atan2,hypot}=Math
const blanco=0xf3efe3,cal=0xe4ded0,forja=0x43433e,madera=0x704c3a,azul=0x486575,
 arena=0xc6b397,teja=0xa85e3c,gris=0x7b8689
function carpinteria(d){
 const b=(x,y,z,w,h,f,c)=>d.caja(x,y,z,w,h,f,0,c)
 function vano(x,y,z,w,h,n,t,barrotes=false){
  b(x,y,z+.059,w+.148,h+.158,.134,forja)
  b(x,y,z+.143,w,h,.039,t)
  b(x,y-h*.5-.072,z+.161,w+.247,.103,.324,blanco)
  if(!d.detalle)return
  // Persianas interiores, marcos y rejas ocupan planos distintos.
  b(x-w*.31,y,z+.175,w*.319,h-.031,.034,0xadafa6)
  d.cristalClaro(x,y,z+.217,w,h,.046,0x78919a)
  d.perfiles(x,y,z+.253,w+.055,h+.04,.044,n,false,cal)
  if(barrotes){
   const m=Math.round(w/.16)
   for(let i=0;i<=m;i++)b(x+w*(i/m-.5),y,z+.312,.026,h+.061,.036,forja)
   for(let s of [-1,1])b(x,y+h*.287*s,z+.314,w+.09,.028,.027,forja)
  }
 }
 return {b,vano}
}
function jardinera(d,x,y,z,w,flor){
 const {b}=carpinteria(d)
 b(x,y-.285,z,w,1.309,.949,arena)
 b(x,y+.386,z,w+.082,.118,1.026,cal)
 b(x,y+.449,z,w-.102,.044,.819,0x594b37)
 const n=Math.floor(w/.39)
 for(let i=0;i<n;i++){
  const u=x+w*((i+.5)/n-.5),a=u*7.1
  d.mata(u,y+.433,z+.112*cos(a),.799+.179*sin(a),a,i%2?0x48672d:0x5a773d)
  if(flor)d.racimo(u,y+.954,z+.283,.378,a,i%2?0xb6442c:0xe76545)
 }
}
// Vivienda al lado de la casa del balcón semicircular. La altura del paño
// de la izquierda se ajustó al borde visible de la medianera del archivo.
function medianera(d,q){
 d.orientar(q.x,q.z,q.a)
 const {b,vano}=carpinteria(d)
 const nivel=(x,z)=>cota(q.x+x*cos(q.a)+z*sin(q.a),q.z-x*sin(q.a)+z*cos(q.a))-cota(q.x,q.z)
 b(-3.653,1.574,-.042,7.847,6.278,14.784,0xe3d9c7)
 b(-3.675,4.727,-.054,7.915,.107,14.895,0xf3eddf)
 b(3.825,2.478,-.016,7.524,7.524,14.827,blanco)
 b(3.834,6.157,.069,7.789,.198,15.227,cal)
 d.tejado(3.835,6.244,.082,7.957,1.37,15.478,teja,true)
 b(3.847,6.268,7.819,7.953,.212,.148,madera)
 if(d.detalle){
  for(let j=0;j<40;j++){
   const x=-.019+.196*j
   d.viga(x,6.298,7.814,x,7.654,.082,.044,j%3?0xb96843:0xbd7754)
  }
  d.viga(-.107,7.633,.08,7.812,7.633,.08,.103,0xbf7750)
 }
 // En el borde de la toma hay una línea oscura bajo un alero tostado.
 // Se omiten huecos en el testero ciego junto al número 74.
 b(-5.129,2.173,7.387,3.439,1.956,.151,0x686456)
 for(let j=0;j<3;j++)b(-6.837+j*1.683,2.181,7.523,.154,2.34,.212,cal)
 for(let x of [-5.919,-4.214])vano(x,2.179,7.507,1.401,1.685,2,azul,true)
 b(-1.613,1.547,7.429,1.648,2.988,.164,madera)
 b(-1.598,2.749,7.557,1.433,.327,.061,0x302a26)
 b(-1.564,3.281,7.918,2.863,.17,1.128,cal)
 for(let j=0;j<3;j++)b(-1.608,.393-j*.123,7.779+j*.319,2.284,.159,.402,arena)
 b(3.78,1.663,7.443,6.615,2.851,.137,forja)
 for(let x of [2.111,5.442]){
  b(x,1.683,7.563,3.161,2.641,.145,0x746458)
  d.perfiles(x,1.683,7.657,3.094,2.595,.047,8,true,0x50483e)
  vano(x,4.866,7.405,2.749,1.583,3,0x354349,true)
 }
 b(3.843,3.336,7.679,7.662,.179,1.01,cal)
 b(.114,4.757,7.522,.278,2.988,.45,blanco)
 b(-7.499,2.486,7.397,.131,4.423,.099,0xb9ae99)
 for(const u of [-5.385,-1.889,2.214,5.638])for(const y of u<0?[1.998]:[1.998,4.774])
  b(u,y,-7.465,1.982,1.271,.117,0x506069)
 for(const v of [-4.689,-1.514,2.478,5.125]){
  b(7.603,4.946,v,.069,1.233,1.591,azul)
  b(7.624,4.266,v,.213,.099,1.787,blanco)
 }
 // La reja del predio no continúa a lo largo de la calzada.
 d.adoquin(3.747,10.783,6.697,6.411,0xb0a395)
 d.adoquin(-1.637,11.082,2.12,5.539,0xb89578)
 const y=nivel(-5.165,11.997)
 b(-5.199,y-.296,11.999,4.769,1.293,.234,blanco)
 for(let i=0;i<4;i++){
  const x=-6.961+1.175*i
  if(!d.detalle)b(x,y+1.461,12.014,1.17,2.21,.049,0x6c7669)
  if(d.detalle){
   for(let k=0;k<8;k++){
    const a=x-.515+k*.147
    b(a,y+1.503,12.106,.034,2.342,.039,blanco)
    d.tronco(a,y+2.725,12.106,.039,.002,.174,blanco)
   }
   for(let r of [.48,2.37,2.56])b(x,y+r,12.117,1.182,.045,.05,blanco)
  }
 }
 for(let x of [-7.536,-2.862,-.393])b(x,y+1.219,12.022,.181,3.097,.246,cal)
 jardinera(d,-5.203,.069,10.687,4.067,true)
 d.arbol(-5.998,10.827,4.224,'palma')
 d.arbol(-3.314,11.17,6.791,'palma')
 d.arbol(-.461,10.864,5.344,'palma')
 for(let j=0;j<15;j++){
  const a=j*2.417,x=-5.447+.875*cos(a),h=y+2.645+.617*sin(a*1.8)
  d.esfera(x,h,10.632+.6*sin(a),.452,.393,.479,j%3?0x456127:0x263922)
  d.racimo(x,h+.237,11.228+.567*sin(a),.468,a,j%2?0xd9503b:0xb32921)
 }
 d.orientar()
}

// Frente en el plano del lado que da a la calle, sin redondear la parcela.
function alzado(d,q){
 const {b,vano}=carpinteria(d)
 const {a,tipo,ancho:w,fondo:f,h}=q,L=w*.5
 d.orientar(q.x,q.z,a)
 const u=q.centro
 function acceso(x,y,z,m,c){
  b(x,y,z+.073,m+.186,2.586,.167,forja)
  b(x,y,z+.18,m,2.439,.092,c)
  if(!d.detalle)return
  b(x,y+.809,z+.241,m-.139,.516,.03,azul)
  for(let k=1;k<6;k++)b(x,y-1.268+.317*k,z+.239,m-.147,.019,.029,forja)
  b(x+m*.335,y-.088,z+.283,.041,.348,.08,cal)
 }
 function porton(x,z,m,t){
  b(x,1.192,z+.062,m+.238,2.842,.138,forja)
  b(x,1.148,z+.147,m,2.753,.094,t)
  d.perfiles(x,1.162,z+.225,m,2.731,.044,8,true,0x453d36)
  b(x,1.118,z+.241,.066,2.824,.072,forja)
 }
 function visera(x,z,y,w,s,t){
  b(x,y,z+s*.48,w,.157,s,t)
  b(x,y-.052,z+s-.032,w,.214,.087,cal)
  if(d.detalle)d.bajoMarquesina(x,y-.093,z+s*.475,w-.12,.044,s-.15,0x80715c)
 }
 if(tipo==='huella40'||tipo==='calle98'){
  const lado=tipo==='huella40'?1:-1
  // Esquina y casa entre medianeras con anchos y accesos distintos.
  const hueco=lado*3.562
  porton(hueco,f,4.624,lado>0?madera:gris)
  acceso(-.523*lado,1.382,f,1.454,0x80543b)
  vano(-3.752*lado,1.762,f,3.755,1.644,3,azul,lado>0)
  visera(-.474*lado,f,2.849,2.313,1.33,0xd8cbb8)
  jardinera(d,-3.88*lado,.066,f+1.31,3.723,false)
  d.adoquin(hueco,f+1.862,4.884,3.551,0xb5aaa0)
  d.adoquin(-.472*lado,f+1.962,1.771,3.776,0xc6b6a2)
  b(0,3.053,f+.147,w+.071,.182,.367,cal)
  if(lado>0){
   vano(3.571,4.711,f,3.508,1.531,3,0x44515a)
   vano(.132,4.765,f,1.347,1.436,2,azul)
   vano(-3.486,4.418,f,4.088,2.379,3,0x64717e)
   b(-3.476,3.148,f+.686,4.589,.177,1.384,blanco)
   b(-3.482,3.667,f+1.317,4.542,.976,.118,0xba9a7b)
   for(const s of [-1,1])b(-3.469+2.213*s,3.663,f+.679,.119,.983,1.267,0xc3a785)
   visera(-3.477,f,5.926,4.826,1.514,arena)
  }else{
   for(const i of [-1,0,1]){
    const a=i*4.134
    vano(a,4.63,f,3.253,1.761,5,0x61717b)
    if(d.detalle)for(let j=0;j<4;j++)b(a,5.385+j*.1,f+.307-j*.042,3.638,.041,.452,cal)
   }
   b(0,5.987,f+.273,w+.077,.19,.666,blanco)
   for(const s of [-1,1])b(s*2.072,4.496,f+.306,.266,2.975,.747,0x95705f)
  }
 }else if(tipo.startsWith('hilera')){
  const j=Number(tipo.slice(-1)),s=j===1?-1:1
  // El frente de las tres casas tiene un vértice compartido en cada lindero.
  // Se contienen los aleros dentro del ancho de su propia casa.
  const v=u+s*(L-1.469),c=u-s*(L-1.833)
  const m=[0x9d6548,0x795946,0x5f6766][j]
  if(j===0){
   porton(v,f,2.412,m)
   acceso(u-.656,1.361,f,1.061,m)
   vano(u-2.44,1.803,f,1.811,1.239,2,0x465260,true)
   d.adoquin(v,f+1.672,2.673,3.248,0xafa692)
  }else{
   acceso(v,1.332,f,1.238,m)
   vano(c,1.636,f,2.532,1.377,j===1?3:2,0x486475,true)
   if(j===2)vano(u+.456,1.759,f,.972,1.31,2,azul,true)
   else b(u-.338,1.491,f+.158,.491,3.122,.339,0xc5967f)
   jardinera(d,c,.04,f+.926,2.922,j===1)
  }
  const longitud=w-.079
  visera(u,f,2.862,longitud,j===2?1.435:.989,j===0?0xb99c7e:cal)
  if(j===1){
   b(u,3.285,f+.116,longitud,.453,.21,0xc89780)
   b(u,3.526,f+.144,longitud+.021,.076,.292,blanco)
  }else{
   const z=f+(j===2?.69:.476)
   d.tejado(u,2.914,z,longitud,.305,j===2?1.534:1.071,teja,true)
   if(d.detalle)for(let k=0;k<33;k++){
    const l=u+longitud*((k+.5)/33-.5)
    d.viga(l,3.239,z,l,2.952,z+(j===2?.768:.535),.035,k%3?0xb9714c:0xb06543)
   }
  }
  if(d.detalle)for(let a of [-1,1])b(u+a*(L-.127),1.413,f+.098,.155,3.039,.283,cal)
 }else{
  // Tres volúmenes secundarios. Sin extender rampas ni cierres a otros lotes.
  const largo=tipo==='fondo',reja=tipo==='extremo'
  acceso(u+(reja?-1:1)*(L-1.187),1.29,f,1.19,gris)
  if(largo){
   for(let i=0;i<4;i++)vano(u-L+1.783+3.224*i,1.912,f,2.238,1.128,2,0x485462,true)
  }else if(reja){
   porton(u+1.086,f,2.671,gris)
  }else{
   vano(u-2.536,1.78,f,3.021,1.408,3,0x62717e,true)
   vano(u+1.183,1.762,f,2.041,1.433,2,azul,true)
  }
  visera(u,f,2.925,w-.062,.506,0xb7b7a9)
  b(u,h+.092,f-.105,w,.204,.191,0xd9d6c8)
 }
 d.orientar()
}
function finca(q,id,n,dir,fuente,nota,calle,mira,ojo){
 const base=destinoPlanta(q,id,n,dir,fuente,nota,calle,mira,ojo)
 const [a,b]=q.p[q.frentePropio],[u,v]=q.p[(q.frentePropio+1)%q.p.length]
 q.a=atan2(b-v,u-a)
 q.centro=((a+u)*cos(q.a)-(b+v)*sin(q.a))/2
 q.fondo=((a+u)*sin(q.a)+(b+v)*cos(q.a))/2
 q.ancho=hypot(u-a,b-v)
 const especial=q.tipo==='medianera'
 return {...base,pisosJuego:q.pisos,dibujar(d){
  if(especial)return medianera(d,q)
  base.dibujar(d)
  alzado(d,q)
 }}
}

export const villaAcera50=[
 finca({x:-3127.6,z:-1086.4,h:6.24,filas:2,pisos:2,t:0xe3d9c7,tipo:'medianera',ancho:15.16,frentePropio:1,
  p:[[-3.3,-10.2],[-10.3,2.9],[3.1,10],[10.2,-3]]},
  'villa-50-medianera','Casa de la trinitaria','Carrera 50 · entre el 74 y la calle 96A',
  'https://cloudfront-us-east-1.images.arcpublishing.com/elheraldoco/QJ4KQXMFX5AYRDTX3UUZMLZ6SY.jpg',
  'Extremo del muro, reja y jardín en la foto de la casa vecina. La parte derecha, el garaje y la azotea son aproximaciones.',
  [-3139.135,-1069.374],[-3131.263,-1079.831],[-3141.829,20.979,-1074.842]),
 finca({x:-3109.8,z:-1078.2,h:6,filas:2,pisos:0,t:0xdac9b6,tipo:'huella40',ancho:12.8,frentePropio:0,
  p:[[-9.2,3.2],[2,9.4],[9.2,-3.3],[-1.9,-9.5]]},
  'villa-50-retiro','Casa de la carrera 50','Carrera 50 · cerca del 96A-40',
  'https://www.openstreetmap.org/way/683777935',
  'La placa del 40 es cercana, sin cruce directo con el polígono. Planta del mapa. El balcón y la cochera son estimados.',
  [-3118.687,-1060.865],[-3113.465,-1071.782],[-3112.747,20.739,-1060.691]),
 finca({x:-3176.1,z:-1104.8,h:3.33,filas:1,pisos:0,t:0xe2d7bc,tipo:'hilera0',ancho:7.48,frentePropio:3,medianeras:[2],
  p:[[-0.1,7.8],[6.6,-4.1],[0.2,-7.7],[-6.6,4.1]]},
  'villa-50-102','Casa del 102','Carrera 50 #96A-102',
  'https://www.openstreetmap.org/way/674131138',
  'Primer tramo de la hilera junto a Baskonia. La dirección y la planta aparecen en el mapa. Portón, vano y alero estimados.',
  [-3185.146,-1091.236],[-3179.517,-1098.733],[-3190.228,18.069,-1094.065]),
 finca({x:-3182.6,z:-1108.4,h:3.33,filas:1,pisos:0,t:0xebdfce,tipo:'hilera1',ancho:7.43,frentePropio:3,medianeras:[0,2],
  p:[[-0.1,7.7],[6.7,-4.1],[0.1,-7.8],[-6.6,4.1]]},
  'villa-50-116','Casa del 116','Carrera 50 #96A-116',
  'https://www.openstreetmap.org/way/674131139',
  'Vivienda entre dos medianeras compartidas. Planta y dirección de mapa. Muro, acceso del lado izquierdo y jardinera sin foto propia.',
  [-3190.238,-1093.885],[-3185.434,-1102.06],[-3185.299,18.069,-1091.291]),
 finca({x:-3189,z:-1112,h:3.33,filas:1,pisos:0,t:0xd3d0bc,tipo:'hilera2',ancho:7.26,frentePropio:3,medianeras:[0],
  p:[[-0.2,7.7],[6.5,-4.2],[0.2,-7.7],[-6.5,4.1]]},
  'villa-50-hilera','Extremo de la hilera','Carrera 50 · hacia la calle 98',
  'https://www.openstreetmap.org/way/674131140',
  'Planta contigua a la del 116. El punto del 126 cae fuera. Techumbre, rejas y distribución por contrastar.',
  [-3195.487,-1096.961],[-3192.417,-1105.983],[-3203.136,18.069,-1101.333]),
 finca({x:-3176.4,z:-1127.5,h:6,filas:2,pisos:0,t:0xeedec9,tipo:'calle98',ancho:13.66,frentePropio:2,
  p:[[2.7,9.4],[9.4,-2.5],[-2.8,-9.4],[-9.5,2.5]]},
  'villa-98-anden','Casa junto a Forest Hills','Calle 98 · cerca del 50-30',
  'https://www.openstreetmap.org/way/674131141',
  'El punto del 30 queda separado de la planta. Los dos niveles, las viseras y la entrada lateral son provisionales.',
  [-3192.311,-1140.416],[-3182.668,-1131.016],[-3193.763,20.739,-1130.378]),
 finca({x:-3105.7,z:-1090.4,h:3.33,filas:1,pisos:0,t:0xdbd3c3,tipo:'fondo',ancho:15.99,frentePropio:0,
  p:[[-8.5,-0.5],[6.2,5.8],[8.4,0.6],[-6.2,-5.7]]},
  'villa-50-patio','Cuerpo bajo del patio','Interior de la manzana de la 50',
  'https://www.openstreetmap.org/way/683777930',
  'Planta de dieciséis metros entre las dos calles. Sin confirmar si pertenece a una de las viviendas. Techo y huecos estimados.',
  [-3100.162,-1079.213],[-3100.784,-1085.004],[-3117.022,18.069,-1081.785]),
 finca({x:-3202.1,z:-1102.5,h:3.33,filas:1,pisos:0,t:0xd6c7b7,tipo:'corta',ancho:10.96,frentePropio:3,
  p:[[3.9,4.7],[6.1,0.1],[-3.8,-4.6],[-6,0]]},
  'villa-50-angulo','Casa baja de la esquina','Carrera 50 con calle 98',
  'https://www.openstreetmap.org/way/751607554',
  'Huella y orientación de mapa. El ventanal, la puerta del extremo y los colores están pendientes de contraste.',
  [-3209.432,-1093.15],[-3203.208,-1100.028],[-3201.8,18.069,-1089.004]),
 finca({x:-3198.6,z:-1108.6,h:3.33,filas:1,pisos:0,t:0xe5ddd0,tipo:'extremo',ancho:7.57,frentePropio:2,
  p:[[0.6,4.7],[4.4,-1.8],[-0.7,-4.7],[-4.4,1.9]]},
  'villa-98-corta','Casa baja sobre la 98','Calle 98 con carrera 50',
  'https://www.openstreetmap.org/way/751607555',
  'Segundo cuerpo de la esquina, con frente a la calle 98. La relación entre las dos viviendas y el garaje son hipótesis.',
  [-3210.03,-1112.886],[-3201.268,-1110.066],[-3206.005,18.069,-1120.747]),
]
