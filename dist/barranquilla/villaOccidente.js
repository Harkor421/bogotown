import {vueloPoint} from './villaTerraza96.js'
// Villa Santos. Huellas © colaboradores de OpenStreetMap (ODbL).
// Fuentes, placas y márgenes de error en source/barranquilla/norte/villaOccidente.md.
import {cota} from './terreno.js'
const {cos,sin,atan2,PI}=Math
const rosa=0xeab3a1,salmon=0xd99685,cal=0xf5ece1,laton=0xba9460,forja=0x392f2d,vidrio=0x48413e,
 ladrillo=0xb56e51,arena=0xe7d5b0,gris=0x8f8b87,aluminio=0xe4e1d8
function mundo([x,z,a],u,v){return [x+u*cos(a)+v*sin(a),z-u*sin(a)+v*cos(a)]}
function vista(id,n,dir,fuente,alcance,p,h,ancho,u,v,dx,dz,elevacion,modelo){
 const [x,z]=mundo(p,u,v),[X,Z]=mundo(p,dx,dz)
 return {id:'villa-'+id,n,dir,fuente,alcance,x,z,a:atan2(X-x,z-Z),elevacion,
  radio:114,ocultar:[[p[0],p[1]]],alturaJuego:h,
  edificio:{x:p[0],z:p[1],h,ancho,encuadre:.52,nombre:n},
  dibujar(d){
   const base=cota(p[0],p[1]),suelo=(u,v)=>cota(...mundo(p,u,v))-base
   d.orientar(...p)
   modelo(d,(x,y,z,w,h,f,t)=>d.caja(x,y,z,w,h,f,0,t),suelo)
   d.orientar()
  }}
}

// Casa Elixir. El nivel más alto del ala izquierda es una terraza escalonada.
function elixir(d,b,suelo){
 const barandal=(x,y,z,w,h,n)=>{
  b(x,y,z,w,h,.085,vidrio)
  for(const u of [-1,1])b(x,y+u*h/2,z+.055,w+.05,.06,.09,laton)
  for(let i=0;i<=n;i++)b(x+(i/n-.5)*w,y,z+.056,.048,h,.08,laton)
 }
 // Volumen alto que vuelve sobre la terraza y ala de los solarios.
 b(.25,4.12,-3.17,10.2,10.66,7.36,rosa)
 b(-6.33,1.73,-4.25,8.02,6.04,4.98,cal)
 b(-7.47,1.71,-1.83,5.45,6.18,7.46,salmon)
 b(-6.334,2.021,-9.851,8.028,6.7,6.18,cal)
 b(-6.803,4.892,-1.661,6.646,.177,8.217,cal)
 b(-6.221,4.079,-5.952,7.945,1.571,1.498,cal)
 // El antepecho inferior vuela 1,32 m por delante del superior.
 b(-7.038,2.3675,4.052,6.176,1.465,.34,rosa)
 b(-7.038,1.738,2.839,6.176,.206,2.217,cal)
 for(const x of [-10.012,-4.064])b(x,2.3675,2.882,.228,1.465,2.001,rosa)
 b(-6.803,4.624,2.662,6.646,.974,.484,rosa)
 barandal(-7.495,2.986,1.976,5.303,2.096,4)
 if(d.detalle)d.cristalClaro(-7.495,2.986,2.084,5.196,2.023,.03,0x6f7778)
 b(-7.407,1.292,1.941,5.671,1.064,.102,0x442f2b)
 // Huecos alineados detrás de las tres bandas de antepechos.
 for(const [y,h,w,x] of [[1.8,1.09,5.34,-.56],[4.23,1.65,5.14,-.55],[7.41,1.73,4.61,-.16]]){
  barandal(x,y,.493,w,h,4)
  if(d.detalle)for(let i=1;i<4*9;i++)
   b(x+w*(i/36-.5),y,.624,.014,h,.027,i%3?0x705c42:0x877252)
 }
 for(const [x,y,z,w,h,f] of [
  [-.436,.849,1.583,5.64,1.02,.478],[-.496,3.11,1.616,5.65,1.25,.63],
  [-.428,5.425,1.475,5.77,.537,.582],[.878,6.342,1.628,3.09,1.77,.551],
  [-2.07,6.166,2.108,3.183,1.343,1.363],[-.466,8.516,1.197,5.943,1.166,1.293],
  [-1.816,8.804,1.635,3.248,1.292,1.792],[-4.398,8.563,1.349,1.918,1.108,1.79],
  [3.887,3.327,1.228,3.328,2.303,1.602],[4.397,6.293,1.32,2.504,2.561,1.874],
  [4.34,8.244,1.379,2.391,1.043,1.493]
 ])b(x,y,z,w,h,f,rosa)
 for(const [y,z,w,x] of [[1.24,1.14,5.67,-.48],[3.34,1.063,5.72,-.51],[5.234,1.21,5.741,-.49],[7.019,1.098,3.241,.791]]){
  b(x,y,z,w,.182,1.513,rosa)
 }
 b(4.37,5.817,.554,2.34,4.14,.163,vidrio)
 barandal(3.9,4.757,.578,3.15,.63,3)
 b(2.79,7.228,.472,.665,.51,.11,vidrio)
 b(4.612,6.589,2.268,2.014,2.095,.06,0xe7ab9a)
 b(3.893,1.31,.569,2.814,1.863,.16,0x201f20)
 b(3.18,1.322,.685,.072,1.901,.105,forja)
 b(3.826,.394,1.226,2.981,.222,1.837,cal)
 b(2.91,5.715,.895,.736,4.41,.816,rosa)
 // Hamaca, alero y plataformas en el costado abierto.
 b(-6.019,5.118,-.88,2.823,.285,4.35,cal)
 b(-6.136,5.516,1.117,2.725,1.087,.318,rosa)
 b(-7.341,5.433,-.642,.285,.965,3.783,rosa)
 b(-5.81,7.398,-.616,2.793,.366,4.798,rosa)
 b(-5.733,7.646,1.679,2.783,.536,.279,rosa)
 b(-6.339,5.373,-9.841,8.039,.191,6.214,cal)
 b(-4.834,7.132,-4.64,.31,4.409,3.298,cal)
 d.ventanaArco(-5.004,6.119,-4.62,1.741,2.011,.104,0x675040,-PI/2)
 for(let j=0;j<3;j++)b(-6.31,4.986+.158*j,-5.855-.345*j,2.954,.21,.433,cal)
 b(-9.029,5.629,-6.721,2.607,1.34,.484,cal)
 // Pérgola de listones vista desde las azoteas.
 for(const x of [-9.747,-5.543])for(const z of [-12.54,-8.51])b(x,6.756,z,.127,2.809,.136,laton)
 for(const z of [-12.541,-8.51])b(-7.647,8.13,z,4.39,.18,.14,laton)
 for(let j=0;j<14;j++)b(-9.76+j*.324,8.271,-10.536,.162,.124,4.315,0xbe986c)
 b(-7.658,6.101,-12.831,5.318,1.315,.21,cal)
 // Jardín tropical y buganvilla sobre la medianera.
 for(const [x,z,h] of [[-5.307,5.061,2.43],[-3.381,3.476,1.99],[-.664,3.291,2.27],[5.382,3.5,2.114]]){
  const y=suelo(x,z)
  d.esfera(x,y+.348,z,.69,.552,.715,0x425724)
  for(let i=0;i<(d.detalle?9:5);i++){
   const a=i*2.4,l=h*(.197+.125*sin(3*i)),f=y+h*(.81-.124*cos(i))
   d.viga(x,y+.13,z,x+sin(a)*l,f,z+cos(a)*l,.084,0x52672e)
   d.esfera(x+sin(a)*l,f-.14,z+cos(a)*l,.16,.349,.192,i%2?0x697f3f:0x597130)
  }
 }
 for(let j=0;j<9;j++){
  const y=.03+j*.676,x=-10.554+.246*sin(j*4),z=2.171+.288*cos(j)
  d.esfera(x,y,z,.71,.856,.92,0x425225)
  for(let k=0;k<(d.detalle?11:2);k++){
   const a=k*2.39+j
   d.esfera(x+.652*cos(a),y+.391*sin(5*a),z+.846*sin(a),.201,.185,.243,k%2?0xc62d62:0xdd3d77)
  }
 }
 if(!d.detalle)return
 // Jardineras, barro del acceso y rejilla diagonal.
 d.adoquin(-8.488,4.342,4.421,4.554,0xb15a43)
 d.adoquin(3.27,4.312,3.704,4.493,0xb26147)
 d.adoquin(-2.422,6.137,7.679,.679,0xac5946)
 for(let j=0;j<11;j++){
  const x=-5.931+.702*j,z=5.519
  d.esfera(x,suelo(x,z)+.222,z,.382,.281,.27,0x677738)
 }
 for(let i=0;i<6;i++){
  const x=3.253+i*.295
  for(const s of [-1,1])for(let j=0;j<3;j++){
   const x0=x+(s<0?.295:0),y=.491+j*.533
   d.viga(x0,y,.713,x0+s*.295,y+.53,.713,.015,0x736550)
  }
 }
 // En la foto oblicua se distinguen tres jardineras alargadas
 // al pie del vidrio y, un nivel arriba, tres macetas de barro.
 for(const x of [-8.912,-7.038,-5.164]){
  b(x,3.192,3.981,1.312,.24,.401,cal)
  b(x,3.307,3.981,1.254,.027,.368,0x795f47)
  for(let j=0;j<8;j++)d.mata(x-.517+.149*j,3.315,3.981,.37+.146*cos(5*j),j,sin(j)>-.5?0x87733f:0xa48f5a)
 }
 for(const x of [-9.174,-7.702,-6.23]){
  d.tronco(x,5.297,2.37,.263,.225,.382,0xca9567)
  d.mata(x,5.476,2.37,1.121,x,0x517031)
  d.mata(x,5.485,2.37,.879,x+2,0x7e8a4a)
 }
 for(const [x,y,z,w,n] of [[-.508,3.81,1.628,4.894,6],[.923,7.287,1.494,2.467,3],
  [3.931,4.644,1.83,2.81,4],[-4.474,8.132,1.31,1.394,2]]){
  for(let i=0;i<n;i++){
   const u=x+w*((i+.5)/n-.5)
   b(u,y,z,w/n*.877,.224,.377,cal)
   for(let j=0;j<6;j++)d.esfera(u+.246*cos(j),y+.176+.041*sin(i+j),z+.069*sin(j),.117,.145+.07*cos(i+j),.12,j%2?0x627a30:0x7b843a)
  }
 }
 for(let j=0;j<22;j++)b(-10.275,5.846,-6.46+j*.34,.029,1.837,.023,forja)
 for(let j=0;j<7;j++)b(-10.278,5.178+j*.228,-2.901,.026,.024,7.561,forja)
 b(-8.684,5.62,-2.976,.815,.128,2.739,0xd2a16f)
 for(const x of [-9.397,-7.992])for(const z of [-4.107,-2.885,-1.832]){
  b(x,5.209,z,.441,.487,.453,0x975136)
  b(x+Math.sign(x+8.7)*.214,5.532,z,.054,.493,.423,0x9e5033)
 }
 for(let j=0;j<11;j++){
  const a=j/10
  d.viga(-6.948+a*1.827,7.203,-1.985,-6.818+a*1.49,5.965-.265*sin(a*PI),-.485,.045,cal)
  d.viga(-6.818+a*1.49,5.965-.265*sin(a*PI),-.485,-6.869+a*1.654,7.178,.742,.027,cal)
 }
 for(const x of [-9.743,-5.54])for(let j=0;j<17;j++)
  d.viga(x,8.087,-12.29+j*.234,x+.136*sin(j),5.728+.21*sin(j*4),-12.29+j*.234,.018,0xe5c09a)
}

// The Point. Ocho bandas de apartamentos sobre el zócalo, terraza
// comunitaria bajo vigas grises y caseta de ladrillo encima de la cubierta.
function thePoint(d,b){
 const azulado=0x657483,claro=0xa2b0b4,oscuro=0x434a52,p=2.82,y0=4.52,fin=y0+8*p
 const vidrioEn=(x,y,z,w,h,n)=>{
  b(x,y,z,w,h,.08,azulado)
  if(!d.detalle)return
  for(let j=0;j<=n;j++)b(x+(j/n-.5)*w,y,z+.044,.038,h,.04,aluminio)
  b(x,y+h/2,z+.056,w,.068,.041,aluminio)
 }
 const pretil=(x,y,z,w)=>{
  b(x,y+.557,z,w,.744,.049,claro)
  b(x,y+.99,z,w,.047,.052,aluminio)
  if(d.detalle){
   const n=Math.ceil(w/.919)
   for(let i=0;i<=n;i++)b(x+w*(i/n-.5),y+.555,z+.034,.034,.87,.047,aluminio)
  }
 }
 // Fondo que asoma entre las palmas de la carrera 50. La espina
 // interrumpe la serie de huecos pequeños. Los balcones son más
 // cortos que los de la fachada de la calle 96A.
 b(0,15.854,-10.452,1.694,23.271,1.769,0xe7d5ab)
 b(0,27.44,-10.442,1.809,.168,1.939,cal)
 for(const s of [-1,1]){
  const u=(x,y,z,w,h,f,c)=>b(s*x,y,z,w,h,f,c)
  u(4.245,15.793,-9.778,6.85,22.657,.562,0xf0e5cd)
  u(6.918,15.784,-10.382,1.553,22.625,1.106,0xe4d9c3)
  u(2.801,15.811,-10.368,.338,22.669,1.117,cal)
  u(7.979,15.788,-10.984,.641,22.632,.231,ladrillo)
  u(4.286,27.11,-10.085,6.965,.202,2.206,cal)
  for(let j=0;j<8;j++){
   const y=y0+j*p
   const vidrio=(x,h,z,w,l,n)=>{
    u(x,y+h,z,w+.173,l+.171,.091,oscuro)
    u(x,y+h,z-.054,w,l,.071,j%4===1?0x748491:0x505e6a)
    if(!d.detalle)return
    for(let k=0;k<=n;k++)u(x+w*(k/n-.5),y+h,z-.104,.046,l,.045,aluminio)
    u(x,y+h-l*.5-.048,z-.066,w+.218,.089,.234,cal)
   }
   vidrio(1.632,1.617,-10.092,.777,1.154,1)
   vidrio(7.007,1.606,-10.972,.95,1.298,2)
   const balcon=j<7&&j!==0
   vidrio(4.492,balcon?1.273:1.522,-10.087,2.702,balcon?2.089:1.405,3)
   u(4.555,y+.085,-10.526,3.251,.195,1.37,arena)
   if(!balcon)continue
   u(4.551,y+.364,-11.1,3.315,.415,.148,0xe9ddc7)
   u(4.553,y+.797,-11.135,3.208,.471,.055,claro)
   u(4.551,y+1.051,-11.154,3.276,.049,.064,aluminio)
   if(d.detalle){
    for(let a=0;a<=3;a++)u(2.986+1.041*a,y+.793,-11.179,.042,.493,.044,aluminio)
    for(let a=0;a<4;a++)u(2.139,y+.549+.082*a,-10.147,.681,.038,.122,aluminio)
   }
  }
 }
 // El paño principal queda en retranqueo. Los testeros ocupan las esquinas.
 b(0,12.837,-1.244,21.849,28.474,16.741,arena)
 b(.013,15.056,-2.091,10.956,31.088,13.849,gris)
 b(0,1.597,7.349,21.887,5.794,3.225,0xb7ac9d)
 b(0,4.415,8.906,22.887,.274,2.563,gris)
 b(0,2.921,9.155,6.876,3.04,1.067,0x50636a)
 b(0,4.326,10.639,12.812,.356,2.465,0xe6d8ce)
 b(4.98,2.731,10.156,3.925,3.255,2.313,0xae674c)
 b(-4.968,2.781,10.156,3.865,3.187,2.312,0xa6a096)
 // Dos ejes de balcones enmarcados. Dintel y espina prolongada por
 // encima del último piso, como en la imagen aérea de la obra terminada.
 b(0,17.877,9.754,.304,26.975,3.197,arena)
 for(const s of [-1,1]){
  b(s*9.443,15.789,6.021,4.075,22.629,6.249,ladrillo)
  b(s*9.581,15.791,-8.598,3.823,22.652,4.568,ladrillo)
  b(s*7.012,15.761,7.688,.902,22.634,2.136,arena)
  b(s*6.264,17.52,8.968,.573,26.027,3.488,gris)
  b(s*4.711,15.802,7.861,2.595,22.618,1.683,arena)
  b(s*2.131,15.792,7.243,2.694,22.615,.319,0x6d6762)
  // Lado con vistas a la piscina del vecino.
  const l=(x,y,z,w,h,f,c)=>b(s*x,y,z,w,h,f,c)
  l(11.206,15.804,2.133,.823,22.604,1.385,gris)
  l(11.207,15.796,-5.398,.842,22.633,1.914,gris)
  l(10.492,15.792,-9.927,1.863,22.61,1.843,ladrillo)
  l(11.184,15.797,.859,.864,22.595,1.359,arena)
  for(let i=0;i<8;i++){
   const y=y0+p*i,w=i>5||i===0?5.812:3.861,x=s*(.147+w/2)
   vidrioEn(s*2.221,y+1.141,7.422,2.127,2.098,3)
   vidrioEn(s*4.653,y+1.479,8.729,1.392,1.553,2)
   vidrioEn(s*6.976,y+1.725,8.79,.574,.557,1)
   b(x,y+.103,9.371,w,.232,3.471,i===0?gris:arena)
   pretil(x,y,11.041,w-.084)
   b(x,y+.311,11.059,w,.356,.122,i===0?gris:arena)
   l(11.497,y+1.449,4.572,.087,1.475,1.437,azulado)
   l(11.487,y+1.711,-7.688,.127,.408,.761,oscuro)
   l(11.632,y+1.422,2.185,.077,1.57,1.046,oscuro)
   l(11.643,y+1.658,-5.279,.078,.417,.709,azulado)
   l(11.629,y+1.411,.839,.079,1.344,.804,azulado)
   l(10.948,y+1.167,-1.752,.129,2.135,3.321,azulado)
   l(11.012,y+1.418,-3.927,.196,1.597,.934,oscuro)
   l(11.503,y+.125,-1.881,1.294,.271,4.156,gris)
   l(12.089,y+.376,-1.893,.132,.396,4.174,gris)
   l(12.134,y+.781,-1.861,.049,.481,4.081,claro)
   l(12.141,y+1.058,-1.859,.051,.048,4.142,aluminio)
   if(d.detalle){
    // Pinzas de los vidrios y lamas de los balcones técnicos.
    for(let j=0;j<5;j++)l(12.158,y+.784,-3.88+j*1.01,.041,.58,.046,aluminio)
    for(let j=0;j<6;j++)for(const z of [2.191,-3.921])
     l(z>0?11.701:11.153,y+.63+j*.095,z,.05,.043,.968,aluminio)
    for(const z of [4.573,.839,-1.378,-2.318])
     l(z>4?11.561:z>0?11.709:11.046,y+1.49,z,.043,1.376,.034,aluminio)
   }
  }
  // Barandas sobre ambos macizos laterales y visuales en la terraza.
  pretil(s*9.403,fin,9.067,4.017)
  l(11.415,fin+.686,5.976,.036,.66,6.213,claro)
  l(11.415,fin+1.031,5.976,.039,.052,6.219,aluminio)
  b(s*3.178,fin+.448,10.331,6.05,.774,.431,gris)
  b(s*3.144,fin+2.754,10.335,6.154,1.317,.664,gris)
  b(s*3.17,fin+1.468,5.655,5.771,1.754,1.514,oscuro)
  b(s*3.186,fin+1.4,10.36,5.971,.047,.042,aluminio)
  b(s*3.192,fin+1.033,10.358,5.97,.047,.042,aluminio)
 }
 b(0,27.069,-.941,21.974,.155,17.161,cal)
 b(0,28.354,-5.732,21.845,2.597,6.304,gris)
 b(0,30.39,-5.753,22.051,.412,7.298,gris)
 b(0,30.384,5.419,13.052,.414,10.514,gris)
 b(0,30.572,5.404,12.905,.085,10.417,cal)
 b(0,30.569,-5.812,21.895,.08,7.181,cal)
 b(-2.221,31.465,-3.018,3.265,1.861,3.512,gris)
 b(-2.187,33.417,-3.02,4.614,2.174,4.311,ladrillo)
 // Rampa y escalinata con jardineras a ambos lados de la entrada.
 d.adoquin(0,14.878,6.253,8.689,0xb7a9a1)
 for(const s of [-1,1]){
  d.adoquin(s*9.454,14.137,4.34,9.801,0xa6a3a0)
  b(s*9.365,2.383,9.002,3.982,2.753,.128,0x5d5854)
  b(s*5.084,.955,14.986,4.146,1.976,6.735,ladrillo)
  b(s*5.088,1.954,15.012,4.146,.124,6.731,0xbda496)
  b(s*5.079,2.06,15.325,3.913,.212,5.944,0x577036)
  if(d.detalle){
   for(let j=0;j<15;j++)b(s*9.384,1.441+j*.145,9.079,3.869,.043,.048,0x989188)
   for(let j=0;j<23;j++)d.esfera(s*(5.083+1.576*sin(2.4*j)),2.172+.132*cos(j),12.874+.219*j,.324,.224,.227,j%2?0x466426:0x748444)
  }
 }
 b(-.035,1.225,13.339,6.166,.987,7.32,0xb6aca5)
 for(let j=0;j<4;j++)b(-.028,1.563-.135*j,17.129+.341*j,6.172,.273,.404,0xdbcfc2)
 if(!d.detalle)return
 for(let j=-3;j<=3;j++)b(j*.924,2.945,9.728,.055,2.511,.085,aluminio)
 for(let j=0;j<4;j++)b(-3.378+j*.839,33.524,-.842,.297,.561,.064,vidrio)
 d.panel(4.971,3.125,11.341,0,2.807,.581,'villa-the-point',g=>{
  g.fillStyle='#392b23';g.font='600 109px Arial';g.textAlign='center'
  g.fillText('THE POINT',518,109)
  g.fillStyle='#f3efea';g.fillText('THE POINT',512,104)
 })
}

export const villaOccidente=[
 {...vista('elixir','Casa Elixir Boutique','Carrera 48 #96A-68',
   'https://es.planetofhotels.com/colombia/barranquilla/casa-elixir-boutique',
   'Frente y terraza escalonada · fondo y ancho aproximados',
   [-3257.6,-867,-.463648],9.45,16.01,-1.65,21.69,-2.45,1.52,-.134,elixir),
   perspectivas:[
    {vista:'frente',nombre:'Jardineras y antepechos',origen:[-3257.6,-867],
     ojo:[-3268.366,3.304,-843.696],rumbo:.341385,inclinacion:-.092966,campo:35.774},
    {vista:'solario',nombre:'Terrazas y pérgola',origen:[-3257.6,-867],
     ojo:[-3280.608,17.935,-855.763],rumbo:.865531,inclinacion:.514532,campo:31.511}
   ],
   pisosJuego:3},
 {...vista('the-point','Edificio The Point','Calle 96A #50-59',
   'https://martinezangulo.com/proyectos/edificio-the-point/',
   'Frente y costado · placa confirmada por el Distrito, altura y acceso estimados',
   [-3071,-1103.2,1.0491],30.6,23.06,-20.327,24.75,.353,7.327,-.328,thePoint),
   perspectivas:[vueloPoint,{vista:'posterior',nombre:'Balcones hacia la carrera 50',origen:[-3071,-1103.2],
    ojo:[-3099.631,17.948,-1111.583],rumbo:1.7395,inclinacion:.027,campo:57,encuadre:.62}],
   pisosJuego:9}
]
