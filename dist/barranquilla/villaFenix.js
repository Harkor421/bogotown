// Fénix, Villa Santos. Huella OSM 674131144. +Z local hacia la carrera 51.
// Ver source/barranquilla/norte/villaFenix.md para fotos, ubicación y alcance.
import {plantaFenix,fotosSalaFenix} from './villaSalaFenix.js'
import {cota} from './terreno.js'
const {sin,cos,atan2,PI}=Math
const X=-3136.4,Z=-1124.9,A=atan2(7.9,-15.2),alto=53.04,planta=2.98,vestibulo=5.36
const punto=(u,v)=>[X+cos(A)*u+sin(A)*v,Z-sin(A)*u+cos(A)*v]
const arcilla=0xa56550,oxido=0x985c4d,blanco=0xf3f4f2,marco=0xc9c9c8,antracita=0x393539,
 piedra=0xdad5c9,acero=0x969ea1,bronce=0x48403d
const vidrio=[0x536470,0x687985,0x51616d,0x708590,0x4f646d,0x73828d,0x394d5a]

// La planta de acceso queda por encima del andén. La calle desciende
// unos 8 cm por metro de izquierda a derecha en el terreno del juego.
function portal(d,b,suelo){
 const umbral=1.65
 b(-2.64,.11,-.189,17.266,3.08,19.836,0x908980)
 b(8.362,.11,-1.623,6.74,3.08,16.965,0x908980)
 // La planta baja acristalada es continua hasta el retorno de la izquierda.
 // En la foto lateral se ve el cielo raso a través de las dos esquinas.
 b(-2.48,1.566,-.181,17.42,.166,19.852,piedra)
 b(8.476,1.566,-1.648,6.682,.166,16.977,piedra)
 b(-.8,3.293,-2.214,18.27,3.321,.171,0xbab5a8)
 b(9.981,3.284,1.546,.216,3.349,12.241,0x787470)
 b(-5.71,3.224,2.346,.198,3.387,9.106,0x8a837a)
 b(-.69,3.277,.784,4.066,3.606,.239,0x846249)
 b(-3.239,5.173,0,17.134,.36,20.707,blanco)
 b(8.566,5.173,-1.588,6.552,.36,17.497,blanco)
 b(-.136,4.925,5.097,21.744,.161,7.931,0xeae7df)
 const cristal=(x,z,w,f,t)=>d.cristalClaro(x,3.271,z,w,3.275,f,t)
 // El dintel y las puertas se ajustan con respecto al eje de la escalera.
 const e=-.427,g=9.016
 for(const [m,r,n,v] of [[-11.166,e-1.118,5,g],[e+1.118,5.215,2,g],[5.215,11.671,3,6.971]]){
  const w=(r-m)/n
  for(let j=0;j<n;j++){
   const x=m+j*w
   cristal(x+w/2,v,w-.012,.036,j%2?0x91b6bf:0x74969f)
   b(x,3.275,v,.027,3.281,.081,0x596569)
   if(d.detalle){
    b(x+w*.5,1.679,v,w,.051,.074,acero)
    b(x+w*.5,4.859,v,w,.052,.074,acero)
   }
  }
 }
 cristal(5.215,7.987,.039,2.039,0x86a9b4)
 for(let i=0;i<8;i++){
  const z=7.827-2.378*i
  cristal(-11.166,z,.041,2.338,0x7c9fa9)
  b(-11.166,3.278,z-1.176,.067,3.285,.038,acero)
 }
 for(const x of [-10.276,-5.042,4.801,10.483])b(x,3.289,x>5?6.269:8.155,.384,3.543,.454,blanco)
 for(const x of [e-1.13,e+1.13])b(x,3.24,g,.056,3.287,.144,bronce)
 for(const x of [e-.555,e+.555]){
  d.cristalClaro(x,2.764,g,1.09,2.226,.056,0x5e7b83)
  b(x+Math.sign(e-x)*.536,2.759,g,.032,2.215,.064,bronce)
 }
 b(e,3.9,g,2.252,.072,.144,acero)
 d.cristalClaro(e,4.39,g,2.184,.909,.039,0x769ba6)
 b(e,4.97,11.919,3.632,.234,5.964,blanco)
 if(d.detalle){
  for(const x of [e-.109,e+.109])b(x,2.711,g+.067,.032,.602,.052,acero)
  for(const x of [e-1.146,e+1.146])for(const z of [9.844,11.952,14.092]){
   b(x,4.846,z,.182,.019,.182,0x737675)
   b(x,4.83,z,.131,.017,.13,0xfff2d6)
  }
  // Interior aproximado detrás del vidrio. No se oculta la línea de visión
  // por la doble puerta cuando el jugador se acerca al descansillo.
  for(let i=0;i<6;i++)for(const v of [2.427,5.683,8.153])b(-9.21+i*3.31,4.825,v,.231,.06,.166,0xfff4d7)
  b(.288,2.055,3.096,3.446,.816,.822,0xb0a392)
  b(.288,2.496,3.096,3.594,.081,.94,0x4f5150)
  for(const u of [-8.9,-6.84,2.97]){
   b(u,1.827,6.372,1.944,.289,.844,0x514c4c)
   d.cojin(u,2.014,6.385,1.949,.229,.829,0xc2bbb2)
   d.cojin(u,2.234,6.091,1.932,.719,.214,0xcac2b8)
  }
  for(const u of [-1.708,1.61,-4.97]){
   d.tronco(u,1.868,7.87,.287,.198,.458,0xc1bcb0)
   d.mata(u,2.033,7.87,1.077,u,0x366336)
  }
 }
 b(e,1.498,10.388,3.093,.305,1.659,piedra)
 const bajo=suelo(e,14.81)+.042,h=(umbral-bajo)/11
 for(let j=0;j<11;j++){
  const z=11.38+j*.327,y=umbral-j*h
  b(e,(y+bajo)/2-.19,z,2.913,y-bajo+.38,.33,piedra)
  if(d.detalle){
   b(e,y-.027,z+.147,2.936,.037,.051,marco)
   b(e,y-.007,z+.113,2.94,.017,.11,blanco)
   for(const x of [-1.155,.302])b(x,y-.076,z+.166,.011,.143,.012,0x9a968d)
  }
 }
 for(const y of [.28,.58,.99]){
  d.viga(-1.789,umbral+y,11.21,-1.789,bajo+y,14.816,.027,acero)
  d.viga(-1.789,umbral+y,9.942,-1.789,umbral+y,11.21,.026,acero)
 }
 for(const i of [0,3,7,10])d.viga(-1.789,umbral-i*h,11.294+i*.327,-1.789,umbral-i*h+.989,11.294+i*.327,.026,acero)
 d.adoquin(e,15.323,5.54,1.018,0xb08772)
 b(8.193,.309,8.349,6.489,2.629,3.142,0x89857d)
 b(8.192,1.539,8.368,6.472,.196,3.165,piedra)
 b(8.382,5.135,8.667,6.455,.422,3.228,blanco)
 for(let j=0;j<5;j++)b(5.799+j*1.286,5.832,10.238,1.263,1.026,.067,vidrio[1])
 b(8.384,6.356,10.224,6.529,.069,.106,acero)
 rampas(d,b,suelo)
}

// Empalme continuo de la acera con las dos jardineras, recortado a los
// costados de la escalera. Una superficie por jardín a ambas distancias.
function talud(d,a,b,suelo){
 d.superficie(0,0,0,'Talud de Fénix',T=>{
  const vertices=[],colores=[],indices=[],n=d.detalle?24:6,m=d.detalle?13:3
  const tono=new T.Color()
  for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){
   const u=i/n,t=j/m,x=a+u*(b-a),z=9.712+t*5.105
   const y=1.639+(suelo(x,14.817)-1.583)*t
   vertices.push(x,y,z)
   const cerca=Math.exp(-5*Math.min(u,1-u))
   tono.set(0x628239).multiplyScalar(.824-.145*cerca+.239*t+.09*sin(u*33+t*7.59)*sin(t*29))
   colores.push(tono.r,tono.g,tono.b)
   if(i<n&&j<m){
    const k=j*(n+1)+i
    indices.push(k,k+n+1,k+1,k+1,k+n+1,k+n+2)
   }
  }
  const geometria=new T.BufferGeometry()
  geometria.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
  geometria.setAttribute('color',new T.Float32BufferAttribute(colores,3))
  geometria.setIndex(indices);geometria.computeVertexNormals()
  return {geometria,coloresPropios:true}
 })
 for(const x of [a,b]){
  // Murete de contención rematado con piedra fina en el canto inclinado.
  const nivel=suelo(x,14.817)+.04
  d.viga(x,1.641,9.712,x,nivel,14.817,.045,piedra)
  d.superficie(x,0,0,'Perfil del jardín',T=>{
   const cara=new T.Shape()
   cara.moveTo(9.712,-1.514);cara.lineTo(14.817,-1.514)
   cara.lineTo(14.817,nivel);cara.lineTo(9.712,1.641);cara.closePath()
   const geometria=new T.ExtrudeGeometry(cara,{bevelEnabled:false,depth:.059})
   geometria.rotateY(-PI/2).translate(.0295,0,0)
   return {geometria}
  },0xbcb5a4)
 }
}

function rampas(d,b,suelo){
 for(const [u,w] of [[-6.476,9.196],[6.122,10.174]]){
  talud(d,u-w/2,u+w/2,suelo)
  const centro=u-.34,s=1.639+(suelo(centro,14.68)-1.55)*.24
  d.tronco(centro,s+.254,10.904,.119,.085,.766,0x654933)
  for(let j=0;j<12;j++){
   const a=j*PI/6,t=j%2===0
   d.viga(centro,s+.622,10.904,centro+sin(a)*.587,s+(t?1.054:.886),10.904+cos(a)*.587,.076,0x29482d)
   if(d.detalle)d.esfera(centro+sin(a)*1.059,s+.063-.314*cos(a),10.904+cos(a)*1.059,.349,.206,.349,0x31552f)
  }
 }
 // El cerramiento de lamas del lateral izquierdo se ve en la toma oblicua.
 b(-13.421,1.972,9.413,3.956,2.202,.163,0x6b7073)
 for(const x of [-15.359,-13.421,-11.488])b(x,1.953,9.542,.102,2.315,.105,marco)
 if(d.detalle)for(let j=0;j<16;j++)b(-13.421,1.096+j*.127,9.518,3.877,.055,.083,acero)
 // El adoquín se divide en paños de arcilla con juntas claras, en la
 // misma pendiente que la vía. Las juntas son el fondo entre las piezas.
 d.adoquin(-13.411,12.609,3.959,5.969,0xb69e88)
 if(d.detalle){
  for(const u of [-15.335,-13.42,-11.494]){
   for(let j=0;j<3;j++){
    const a=9.566+2*j,b=a+2
    d.viga(u,suelo(u,a)+.057,a,u,suelo(u,b)+.057,b,.037,0xead6bd)
   }
  }
  for(const v of [9.721,12.536,15.462])d.viga(-15.341,suelo(-15.341,v)+.056,v,-11.482,suelo(-11.482,v)+.056,v,.037,0xead6bd)
  // El descansillo recorre el muro de vidrio antes de llegar a la escalera.
  b(-6.532,1.553,9.622,9.133,.189,.672,piedra)
  for(const y of [1.872,2.167,2.581])b(-6.547,y,9.964,9.184,.037,.046,acero)
  for(let j=0;j<7;j++)b(-11.109+1.525*j,2.123,9.964,.054,.963,.055,acero)
  b(-11.19,1.38,9.853,.396,1.174,.432,arcilla)
  d.esfera(-11.19,2.098,9.853,.353,.333,.317,0x65833c)
 }
}

function plantas(d,b){
 const lateral=(x,y,z,w,h,f,c)=>b(z,y,-x,f,h,w,c)
 const atras=(x,y,z,w,h,f,c)=>b(-x,y,-z,w,h,f,c)
 const izq=(x,y,z,w,h,f,c)=>b(-z,y,x,f,h,w,c)
 function vano(c,x,y,z,w,h,i){
  c(x,y,z+.039,w+.128,h+.131,.103,marco)
  c(x,y,z+.124,w,h,.083,vidrio[i%7])
  if(!d.detalle)return
  c(x,y-h*.5-.061,z+.149,w+.186,.047,.143,blanco)
  if(w>1)c(x,y,z+.183,.048,h,.079,marco)
 }
 function balcon(c,x,y,z,w,j,i){
  const antepecho=i>1?.391:.127
  c(x,y+1.289,z-1.38,w-.12,2.441,.146,vidrio[(i+j)%7])
  c(x,y-.147,z-.639,w,.254,1.627,0xddd9ce)
  c(x,y+antepecho/2-.227,z+.172,w+.084,antepecho+.221,.198,i>1?antracita:arcilla)
  c(x,y+(.971+antepecho)*.5,z+.075,w-.04,1.047-antepecho,.078,vidrio[(i+2*j+2)%7])
  c(x,y+1.082,z+.078,w+.113,.054,.108,marco)
  if(!d.detalle)return
  for(const m of [-1,0,1]){
   c(x+m*(w-.049)*.5,y+.561,z+.123,.034,1.011,.046,acero)
   c(x+m*(w-.26)*.5,y+1.252,z-1.29,.051,2.365,.061,marco)
  }
  c(x,y+2.71,z-.751,.135,.037,.135,0xffe7bd)
  if((i+j)%6===0)c(x+w*.5-.327,y+1.596,z-1.173,.437,1.784,.084,0xd9d4c8)
 }
 const H=16*planta,R=14*planta
 // El cuerpo de la derecha queda 3,2 m atrás y remata más abajo.
 plantaFenix(d,b,vestibulo,alto,vestibulo+R,arcilla,oxido)
 for(const [x,w] of [[-9.807,3.932],[-5.011,.694],[-.644,2.762]])b(x,alto-H*.5,9.588,w,H,1.69,arcilla)
 b(1.567,alto-H*.5,9.592,1.672,H,1.686,blanco)
 b(10.645,vestibulo+R*.5,6.456,2.539,R,1.558,oxido)
 for(let i=0;i<16;i++){
  const y=vestibulo+i*planta
  vano(b,-10.868,y+1.562,10.433,1.697,1.467,i)
  // Retorno estrecho de vidrio sobre el ladrillo y travesaño a media altura.
  const iz=vidrio[i%7]
  b(-11.844,y+1.562,10.14,.107,1.47,.843,iz)
  b(-11.841,y+1.562,9.722,.177,1.539,.048,marco)
  if(d.detalle){
   b(-10.868,y+1.399,10.615,1.996,.048,.056,marco)
   b(-11.906,y+1.399,10.142,.073,.048,.88,marco)
  }
  vano(b,-.625,y+1.541,10.433,1.583,1.333,i+2)
  // El paño blanco sigue por encima y debajo del vidrio. El hueco
  // continúa al doblar la esquina, visible desde la alcoba.
  b(3.851,y+.368,9.609,2.897,.982,1.651,blanco)
  b(3.851,y+2.689,9.609,2.897,.384,1.651,blanco)
  b(2.48,y+1.684,9.332,.161,1.658,1.093,blanco)
  b(4.821,y+1.684,8.982,.962,1.658,.334,0xe7e6e1)
  const c=vidrio[(i+3)%7]
  if(i===4){
   d.cristalClaro(3.476,y+1.684,9.872,1.852,1.621,.025,0x86aab0)
   d.cristalClaro(4.408,y+1.684,9.505,.026,1.62,.747,0x86aab0)
  }else{
   b(3.481,y+1.684,9.872,1.851,1.621,.05,c)
   b(4.408,y+1.684,9.505,.05,1.622,.747,c)
  }
  for(const u of [2.561,4.408])b(u,y+1.683,9.884,.048,1.653,.09,marco)
  b(3.481,y+1.987,9.896,.043,1.029,.073,marco)
  if(d.detalle)for(const h of [.887,1.472,2.45]){
   b(3.482,y+h,9.895,1.901,.044,.091,marco)
   b(4.411,y+h,9.509,.089,.044,.771,marco)
  }
  balcon(b,-6.593,y,10.236,2.481,1,i)
  if(i<11)balcon(b,-3.339,y,10.236,2.641,3,i)
  else{
   b(-3.339,y+1.465,9.578,2.655,3.005,1.687,arcilla)
   vano(b,-3.339,y+1.518,10.422,1.095,1.453,i+2)
  }
  if(i<14){
   if(i!==4)balcon(b,7.354,y,7.125,4.063,4,i+2)
   vano(b,10.541,y+1.507,7.235,.401,1.523,i)
   for(const u of [-4.237,.109,3.15,7.573])vano(lateral,u,y+1.473,11.902,1.545,1.562,i+4)
  }else vano(lateral,-1.8,y+1.49,5.3,2.106,1.597,i)
  for(const u of [-7.828,-3.308,1.265,5.523,7.833])vano(izq,u,y+1.47,11.792,1.383,1.492,i+9+Math.floor(u))
  // Eje de balcones hacia la carrera 50. Se ven los cinco vanos
  // contiguos en la toma frontal de la casa al lado de Baskonia.
  balcon(atras,-.28,y,11.32,3.237,4,i+2)
  for(const [u,ancho] of [[-9.131,.672],[-6.758,1.605],[-3.449,1.563],[2.847,1.533],[5.293,.532]]){
   if(i>=14&&u< -5)continue
   vano(atras,u,y+1.47,u< -5?9.6895:9.971,ancho,1.517,i+12+Math.floor(u))
  }
 }
 b(8.601,vestibulo+R-.081,-1.597,6.691,.217,17.711,blanco)
}

// Terraza de baño. El vidrio perimetral se marca con aristas finas
// para mantener visible la piscina en la órbita de la cámara.
function terraza(d,b){
 const baldosa=0xc7bdb1,agua=0x40c4cc
 const T=alto+.125
 b(-3.246,alto+.041,0,17.142,.158,20.748,baldosa)
 b(-3.402,T+.036,7.468,14.274,.087,3.38,agua)
 b(-7.766,T+.036,4.807,5.549,.082,2.053,0x58c8cc)
 b(1.996,T+.033,3.872,3.558,.079,2.986,0x6abac2)
 b(-3.398,T+.071,9.345,14.665,.14,.365,piedra)
 b(-10.718,T+.068,6.477,.355,.155,5.77,piedra)
 b(3.951,T+.068,5.756,.355,.155,6.79,piedra)
 b(-.492,T+.066,5.607,9.023,.175,.341,piedra)
 b(-7.824,T+.066,3.599,6.08,.172,.364,piedra)
 b(-3.31,T+.206,10.136,17.132,.425,.359,0xbfb8ab)
 b(-3.306,T+1.493,10.182,17.122,.067,.058,0x547779)
 for(let i=0;i<=14;i++)b(-11.794+i*1.21,T+.947,10.179,.033,1.081,.045,0x779497)
 for(const x of [-11.637,5.109]){
  b(x,T+.239,0,.27,.475,20.636,0xbab4aa)
  b(x,T+1.493,0,.057,.059,20.636,0x547779)
  for(let j=0;j<14;j++)b(x,T+.947,10.139-j*1.561,.038,1.081,.035,0x779497)
 }
 b(-3.249,T+.61,-10.211,17.1,1.22,.269,blanco)
 b(-4.17,T+1.523,-6.833,11.897,3.045,5.921,arcilla)
 b(1.672,T+1.52,-3.96,3.055,3.039,10.628,0xc4694b)
 b(-3.154,T+3.134,-4.394,15.7,.242,12.216,blanco)
 for(const x of [-8.302,-1.769])b(x,T+1.369,-3.805,1.406,2.632,.158,vidrio[2])
 if(!d.detalle)return
 for(let j=0;j<3;j++)b(-3.347,T+.081,6.736+j*.812,13.525,.004,.032,0x56c8cf)
 for(const x of [-8.059,-5.953,-3.651,-1.712]){
  for(const z of [-.56,.551])b(x,T+.175,z,.513,.351,.118,bronce)
  b(x,T+.362,.133,.735,.127,1.926,0x283b46)
  for(const dx of [-.318,.318])d.viga(x+dx,T+.449,-.555,x+dx,T+.952,-1.32,.044,acero)
  for(let j=0;j<5;j++)b(x,T+.47+j*.118,-.638-j*.163,.716,.12,.188,0x2b3b46)
 }
 for(const x of [-9.462,-6.658,-3.673])for(const y of [T+.71,T+1.27])b(x,y,-3.787,.178,.132,.222,0xffefda)
}

const [x,z]=punto(-16.18,47.375),[u,v]=punto(-1.056,8.881)
function foto(vista,nombre,u,y,v,a,inclinacion,campo,encuadre){
 const [x,z]=punto(u,v)
 return {vista,nombre,origen:[X,Z],ojo:[x,y,z],rumbo:a-A,inclinacion,campo,encuadre}
}
export const villaFenix=[{
 perspectivas:[
  foto('torre','Desde el pie de la escalera',-0.838646,0.774401,19.470641,0.052296,-0.720237,89,0.930011),
  foto('marquesina','Vestíbulo de la 51',2.060245,1.595648,21.782398,-0.261837,-0.128906,67.63301,0.893682),
  foto('porton','Costado del portón',-12.506943,1.762637,25.11128,0.595729,-0.634856,89,1.758147),
  ...fotosSalaFenix(foto),
 ],
 id:'villa-fenix',n:'Edificio Fénix',dir:'Carrera 51 #96A-79',
 fuente:'https://cdn2.infocasas.com.uy/repo/img/696919c163256_infocdn__47fe3921-a056-4f57-a17d-10391595cfcb.jpeg',
 alcance:'Acceso, fachada, piscina y sala de muestra · piso del interior y caras secundarias estimados',
 x,z,a:atan2(u-x,z-v),elevacion:-.45,radio:118,ocultar:[[X,Z]],pisosJuego:17,alturaJuego:alto,
 edificio:{x:X,z:Z,h:alto,ancho:23.71,encuadre:.55,nombre:'Edificio Fénix'},
 dibujar(d){
  const base=cota(X,Z),suelo=(u,v)=>cota(...punto(u,v))-base
  const b=(x,y,z,w,h,f,t)=>d.caja(x,y,z,w,h,f,0,t,t===0x846249?'chapa':t===piedra?'lavado':undefined)
  d.orientar(X,Z,A)
  portal(d,b,suelo)
  plantas(d,b)
  terraza(d,b)
  d.orientar()
 }
}]
