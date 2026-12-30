// Villa Santos, calle 101B. Las piezas, las vistas y sus incertidumbres
// se detallan en source/barranquilla/norte/villaSalon.md.
// Terreno del juego y plantas © colaboradores de OpenStreetMap.
import {cota} from './terreno.js'
const {sin,cos,PI,atan2}=Math
const A=atan2(69.9,31.2),S=sin(A),C=cos(A)
// Eje x hacia la 51B, eje z hacia la calle 101B. Origen en el vértice
// posterior del cuerpo sur. El acceso principal está entre las dos plantas.
const X=-3708.6+42.32*S+13.8*C,Z=-1325.8+42.32*C-13.8*S
const mundo=(x,z)=>[X+C*x+S*z,Z-S*x+C*z]
const suelo=(x,z)=>cota(...mundo(x,z))-cota(X,Z)
const rect=(u,v,w,f)=>[...mundo(u,v),...mundo(u+w,v),...mundo(u+w,v+f),...mundo(u,v+f)]
const cal=0xebe9df,crudo=0xf5efe5,cemento=0xb5a98f,hierro=0x2d2a29,
 oscuro=0x29272c,marco=0x625c54,verde=0x55827d,bronce=0x946934,
 madera=0x674632,vidrio=0x394749,teja=0xb56647,piel=0x4b4037
const inicio=d=>{
 d.orientar(X,Z,A)
 return (x,y,z,w,h,f,c)=>d.caja(x,y,z,w,h,f,0,c)
}

// Antiguo salón. El paño de color encuadra el espejo bajo la araña.
// Se conservan las tiras ámbar y los rombos verdes del borde.
function vitral(d,b){
 b(8.01,4.097,.218,1.93,5.528,.083,marco)
 b(8.01,4.097,.268,1.777,5.38,.052,0x5d7476)
 b(8.01,5.433,.307,.049,2.731,.046,hierro)
 for(const y of [4.142,4.599])b(8.01,y,.315,1.874,.061,.066,hierro)
 for(const s of [-1,1]){
  const x=8.01+s*.801
  b(x,4.097,.326,.19,5.363,.035,0xfbf3c5)
  b(x-s*.133,4.097,.331,.036,5.391,.056,hierro)
  for(let j=0;j<8;j++){
   const y=1.776+j*.662
   b(x,y,.35,.103,.494,.019,0xe9aa36)
   for(const k of [-1,1])d.viga(x,y+.254,.363,x+k*.084,y+.331,.363,.021,0x769a78)
  }
 }
 // Las dos coronas de hierro y sus bombillas se ven a través del vidrio.
 const x=9.173,z=4.618
 d.tronco(x,5.951,z,.028,.028,2.274,oscuro)
 for(const [y,r] of [[4.736,.78],[5.203,.521]]){
  d.esfera(x,y,z,.119,.171,.119,hierro)
  for(let i=0;i<8;i++){
   const t=i*PI/4,u=x+r*cos(t),v=z+r*sin(t)
   d.viga(x,y,z,u,y-.134,v,.019,hierro)
   d.viga(u,y-.134,v,u,y+.103,v,.018,hierro)
   d.viga(u,y-.134,v,x+r*cos(t+PI/4),y-.134,z+r*sin(t+PI/4),.018,hierro)
   d.esfera(u,y+.17,v,.053,.096,.053,0xffedb9)
  }
 }
}
function sala(d,b){
 // Casetones del techo y carril sobre los espejos. Los dos cuerpos
 // quedan unidos por una franja a doble altura, sin tránsito interior.
 for(const x of [4.24,12.547,16.814]){
  b(x,2.603,4.361,.295,2.938,.28,cemento)
  b(x,3.972,3.976,.31,.264,7.63,cemento)
 }
 for(const x of [3.132,16.902]){
  for(let j=0;j<9;j++)b(x,4.003,.41+j*.837,5.667,.207,.113,cemento)
  b(x,3.846,1.782,5.41,.065,.056,hierro)
 }
 vitral(d,b)
 // Marquetería a los lados de los espejos y pies cromados.
 for(const [x,y,w,h,c] of [[5.81,3.122,.491,.846,0x848062],[6.516,2.668,.653,.693,0x785f5b],
  [6.509,3.432,.656,.591,0x89877f],[10.407,3.264,1.232,1.608,0xb79db4]]){
  b(x,y,.241,w,h,.135,0xcfb696)
  b(x,y,.314,w-.059,h-.066,.027,c)
 }
 for(let i=0;i<3;i++){
  const x=1.461+i*1.593
  b(x,2.668,.214,.935,1.873,.073,marco)
  b(x,2.668,.26,.867,1.78,.044,0x80918c)
  d.tronco(x,3.694,1.781,.097,.085,.218,hierro)
  // Sillón hidráulico y apoyapiés.
  d.tronco(x,1.189,2.092,.374,.374,.059,0x9d998d)
  d.tronco(x,1.401,2.092,.095,.095,.389,marco)
  b(x,1.633,2.092,.659,.126,.568,oscuro)
  b(x,1.879,2.373,.689,.542,.105,hierro)
  for(const s of [-1,1])b(x+s*.324,1.747,2.068,.081,.18,.541,hierro)
  b(x,1.415,1.565,.48,.074,.211,marco)
  d.viga(x,1.464,1.91,x,1.444,1.508,.037,marco)
 }
 // Lavacabezas junto a la pared de piedra. Los paños de color son
 // referencias al montaje de la galería, sin reproducir las obras.
 b(15.995,2.584,.218,8.832,2.848,.133,0x876953)
 for(let j=0;j<7;j++)for(let i=0;i<18;i++){
  const p=sin(i*2.4+j*8.7),x=11.952+i*.457+(j%2)*.204+.044*p
  d.esfera(x,1.402+j*.399+.028*p,.281,.263+.024*p,.246-.067*p,.067,
   p<-.4?0x9a7a5c:p<.45?0x85674e:0x937654)
 }
 b(16.616,2.808,.365,3.088,1.369,.074,cal)
 b(16.616,2.808,.414,2.997,1.293,.051,0x41664d)
 for(let i=0;i<3;i++){
  const x=14.673+i*1.618
  b(x,1.507,1.387,.87,.702,.898,hierro)
  d.esfera(x,1.954,1.369,.481,.215,.354,crudo)
  d.esfera(x,2.043,1.421,.384,.126,.289,0xb3afa0)
  b(x,1.572,2.205,.701,.143,.97,hierro)
  b(x,1.835,1.769,.696,.622,.19,oscuro)
 }
 // Mesa de manicura con patas negras y tablero de piedra clara.
 b(16.991,1.928,8.414,3.552,.132,.858,cal)
 for(const x of [15.351,18.631])for(const z of [8.09,8.738])
  b(x,1.49,z,.062,.832,.067,hierro)
 for(const x of [16.076,17.871])for(const k of [-1,1]){
  const z=8.414+k*.799
  d.tronco(x,1.221,z,.287,.286,.116,marco)
  d.tronco(x,1.407,z,.055,.053,.365,0xa2a398)
  b(x,1.633,z,.574,.126,.561,oscuro)
  b(x,1.848,z+k*.261,.597,.444,.111,hierro)
 }
 for(let i=0;i<2;i++){
  const x=6.962+i*1.103
  b(x,1.431,2.098,.864,.544,.83,piel)
  b(x,1.841,1.763,.876,.487,.204,piel)
  for(const s of [-1,1])b(x+s*.392,1.688,2.118,.114,.295,.792,piel)
 }
}

// Vivesco, toma desde la 101B. A la izquierda de la casa de balcón
// verde se ven la testa blanca bajo la teja y su óculo oscuro.
function testero(d,b){
 const x=20.774,z=9.783,y=6.022
 d.esfera(x,y,z,.045,.552,.552,0x262627)
 b(x+.031,y,z,.041,.979,.048,marco)
 for(let i=0;i<24;i++){
  const a=i*PI/12,t=a+PI/12
  d.viga(x+.037,y+.562*sin(a),z+.562*cos(a),
   x+.037,y+.562*sin(t),z+.562*cos(t),.047,oscuro)
 }
 b(x,4.827,z,.098,1.077,1.66,marco)
 b(x+.062,4.818,z,.051,.936,1.512,vidrio)
 b(x+.091,4.818,z,.042,.939,.057,cal)
 b(x,6.977,z,.198,.192,3.713,oscuro)
}
function ala(d,b,x0,x1,f){
 const x=(x0+x1)/2,w=x1-x0
 b(x,4.154,f/2,w,.211,f,cemento)
 b(x,5.677,f/2,w-.045,3.014,f-.061,cal)
 b(x,7.231,f/2,w+.194,.217,f+.212,oscuro)
 b(x,7.397,f/2,w+.468,.139,f+.52,cal)
 d.tejado(x,7.444,f/2,w+.691,1.125,f+.769,teja)
 for(const k of [-1,1]){
  const u=x+w*k*.253
  d.ventanaArco(u,5.777,f,.243*w+.181,1.767,.11,0xdcd6c8)
  d.ventanaArco(u,5.777,f+.074,.243*w,1.622,.083,vidrio)
  b(u,4.995,f+.144,.243*w+.292,.132,.302,cal)
  if(d.detalle){
   for(const s of [-1,1])b(u+s*w*.096,5.614,f+.122,.064,1.303,.035,0x917640)
   b(u,5.777,f+.128,.051,1.577,.054,marco)
   b(u,6.305,f+.132,.243*w,.051,.051,marco)
  }
  b(u,5.625,.033,.227*w,1.504,.12,vidrio)
 }
 for(const u of [x0+.166,x,x1-.166]){
  b(u,2.653,f-.158,.303,2.988,.294,cal)
  b(u,3.883,f-.158,.45,.204,.482,crudo)
 }
 b(x,4.112,f+.111,w+.322,.278,.406,crudo)
 b(x,4.248,f+.32,w+.384,.067,.131,cemento)
}
function cristalera(d,b,x0,x1,z,acceso=false){
 const x=(x1+x0)/2,w=x1-x0
 d.cristalClaro(x,2.586,z,w,2.914,.043,d.detalle?0xadc9c2:vidrio)
 if(!acceso)b(x,3.526,z+.016,w,.059,.078,marco)
 for(const y of [1.187,acceso?4.467:3.978])b(x,y,z+.027,w,.102,.081,hierro)
 for(let i=0;i<=4;i++)b(x0+w*i/4,2.6,z+.028,.055,2.824,.093,hierro)
}
function salon(d){
 const b=inicio(d)
 // Dos alas sobre las plantas cartográficas y un zaguán retranqueado.
 for(const [x,w,f] of [[3.401,6.802,7.79],[9.973,6.342,7.401],[16.948,7.608,11.823]]){
  b(x,.15,f/2,w,2.019,f,0x847e72)
  b(x,4.061,.086,w,5.903,.172,cal)
 }
 b(.093,2.537,3.894,.186,2.991,7.788,cal)
 b(20.658,2.536,5.912,.188,2.994,11.824,cal)
 b(13.271,2.588,9.583,.254,2.981,4.478,cal)
 for(const [x0,x1,f] of [[0,6.802,7.79],[13.144,20.752,11.823]]){
  ala(d,b,x0,x1,f)
  cristalera(d,b,x0+.151,x1-.151,f-.103)
 }
 b(9.973,5.872,7.301,6.344,2.694,.2,cal)
 d.cristalClaro(9.973,4.232,7.309,6.344,.568,.043,d.detalle?0xadc9c2:vidrio)
 b(9.973,7.154,3.649,6.501,.192,7.298,cemento)
 for(const x of [6.783,13.156])b(x,5.614,3.688,.105,3.032,7.329,cal)
 d.tejado(9.971,7.248,3.65,6.718,.876,7.826,teja)
 b(9.973,4.626,7.624,6.582,.183,.889,cal)
 b(9.973,4.726,8.035,6.594,.077,.146,cemento)
 cristalera(d,b,6.8,13.145,7.309,true)
 for(const x of [9.831,10.116])b(x,2.263,7.416,.027,.594,.059,bronce)
 d.ventanaArco(9.986,5.869,7.419,1.477,2.08,.115,cemento)
 d.ventanaArco(9.986,5.869,7.51,1.323,1.966,.102,vidrio)
 if(d.detalle){
  b(9.986,5.869,7.591,.048,1.824,.064,marco)
  for(const y of [5.73,6.46])b(9.986,y,7.589,1.301,.044,.051,marco)
  for(let i=-2;i<=2;i++)b(9.973+i*1.586,4.221,7.316,.048,.592,.065,marco)
 }
 testero(d,b)
 // Segunda cara hacia la carrera 50. Aperturas y proporción estimadas.
 for(const z of [2.085,5.674]){
  for(const y of [2.585,5.663]){
   b(0,y,z,.171,1.802,1.915,cal)
   b(-.107,y,z,.083,1.635,1.717,vidrio)
   b(-.165,y,z,.049,1.636,.063,marco)
  }
 }
 b(6.644,.826,8.076,12.99,.624,.54,0xc9bba2)
 b(6.644,.704,8.552,12.99,.477,.44,0xbcae95)
 b(16.949,.968,12.025,7.596,.326,.404,0xc5baa7)
 if(d.detalle){
  sala(d,b)
  for(const x of [1.004,11.998,14.526,19.714]){
   const z=x<13?9.381:12.976,h=suelo(x,z)
   d.tronco(x,h+.262,z,.289,.233,.571,0x786854)
   d.mata(x,h+.465,z,1.113,x,0x3c6029)
  }
 }
 d.orientar()
}

// Casa situada entre el salón y Villa Rosa. En el costado derecho
// quedan el marco de hormigón, el vidrio verde y el balcón abierto.
function balconVerde(d){
 const b=inicio(d)
 b(31.523,.647,-.207,18.453,3.026,13.545,cal)
 b(31.523,2.908,-.207,18.453,2.37,13.545,cal)
 b(31.523,4.105,-.127,18.779,.223,13.993,crudo)
 b(31.523,5.724,-1.006,18.301,3.143,11.731,cal)
 b(31.523,7.414,-.189,18.954,.263,14.093,cal)
 b(31.523,7.73,6.663,18.949,.459,.386,cal)
 b(31.523,7.373,6.857,18.949,.102,.142,0xd2cab5)
 b(31.523,7.957,6.671,19.039,.096,.494,crudo)
 for(const x of [22.342,40.704])b(x,7.733,-.288,.301,.462,13.985,cal)
 for(const x of [22.632,28.728,34.438,40.412]){
  b(x,5.734,5.796,.391,3.121,1.977,cal)
  b(x,2.586,6.512,.391,2.833,.389,cal)
 }
 for(const [x,w] of [[25.669,5.655],[31.577,5.347],[37.419,5.51]]){
  b(x,5.587,4.862,w-.314,2.718,.117,verde)
  b(x,4.236,6.632,w,.123,.251,cal)
  d.cristalClaro(x,4.778,6.672,w,1.006,.041,0x7baea4)
  b(x,5.286,6.678,w,.059,.069,0x9baaa5)
  if(!d.detalle)continue
  b(x,6.955,4.969,w-.249,.164,.233,0xe6e1d0)
  for(const k of [-1,1])b(x+k*(w-.28)*.5,5.584,4.914,.132,2.794,.118,0xb4b8ae)
  d.perfiles(x,5.574,4.934,w-.354,2.683,.071,5,false,0xb4bab3)
  for(let j=-1;j<=1;j++)b(x+j*w*.244,4.782,6.682,.031,.979,.052,0xb0bfbb)
 }
 for(const x of [22.322,40.726])for(const z of [-4.758,-.826,3.111]){
  b(x,5.671,z,.121,1.93,2.289,verde)
  b(x,2.741,z,.142,1.665,2.56,vidrio)
  if(d.detalle)for(const y of [5.671,2.741]){
   b(x,y,z,.196,1.682,.064,0xabb5aa)
   b(x,y-.903,z,.329,.084,2.612,crudo)
  }
 }
 b(26.145,2.446,6.599,5.727,2.657,.123,0x827f73)
 b(31.286,2.445,6.637,1.633,2.611,.161,madera)
 b(36.972,2.668,6.583,5.598,2.315,.107,verde)
 if(d.detalle){
  for(let i=0;i<10;i++)b(26.145,1.275+i*.264,6.694,5.771,.188,.111,0xdcded6)
  b(31.872,2.457,6.758,.033,.614,.061,0xaaa797)
  d.perfiles(36.972,2.668,6.683,5.517,2.313,.084,5,false,cal)
  d.adoquin(26.168,10.053,5.765,6.889,0xb8b2a6)
 }
 const z=13.58
 for(const x of [22.483,29.121,32.66,39.284]){
  const y=suelo(x,z)
  b(x,y+.991,z,.343,2.183,.364,cal)
  b(x,y+2.122,z,.411,.116,.434,crudo)
 }
 for(const [x,w] of [[25.804,6.326],[30.891,3.218],[35.977,6.316]]){
  const y=suelo(x,z)
  for(let j=0;j<9;j++)b(x,y+.167+j*.22,z,w,.148,.099,cal)
  for(const k of [-1,1])b(x+k*w*.271,y+.981,z-.064,.075,1.903,.077,0xb5b4a9)
 }
 d.orientar()
}
const casa='https://www.vivesco.co/wp-content/uploads/2024/03/1L1A6789-1024x683.jpg'
const salonWeb='https://yerlihernandez.com/una-experiencia-exclusiva-en-barranquilla-yerli-hernandez-presenta-k18-futureiq-la-nueva-era-de-la-longevidad-capilar/'
function camara(u,v,destino,zMeta,elevacion){
 const [x,z]=mundo(u,v),[m,n]=mundo(destino,zMeta)
 return {x,z,a:atan2(m-x,z-n),elevacion}
}
function foto(vista,nombre,cam,campo,encuadre){
 const {x,z,a,elevacion}=cam
 return {vista,nombre,origen:[x,z],ojo:[x,1.65,z],rumbo:a,inclinacion:elevacion,campo,encuadre}
}
const calle=camara(5.81,26.194,10.32,8.21,-.113)
const frente=camara(32.816,25.49,31.21,6.458,-.108)
export const villaSalon=[
 {
  id:'villa-yerli',n:'Yerli Hernández',dir:'Calle 101B #50-15',alias:'Carlos Zambrano Beauty Art Gallery',
  ...calle,fuente:salonWeb,alcance:'Costado del edificio y salón según fotografías. Unión, fachada de calle y distribución del interior estimadas',
  ocultar:[[-3659.3,-1322.6],[-3652,-1334.2]],radio:126,pisosJuego:2,alturaJuego:8.299,
  solidos:[rect(6.658,.014,6.748,7.405)],alto:7.22,dibujar:salon,
  perspectivas:[foto('fachada','Esquina de la 101B',calle,46,.686),
   foto('salon','Salón de la galería',camara(9.655,10.534,8.256,1.078,-.168),54,.675)]
 },
 {
  id:'villa-101b-balcon',n:'Casa de balcón verde',dir:'Calle 101B · junto a Villa Rosa',
  ...frente,fuente:casa,alcance:'Balcón, alero y reja vistos en diagonal. Planta baja y resto del alzado estimados',
  ocultar:[[-3651.8,-1350.1]],radio:124,pisosJuego:2,alturaJuego:7.439,
  solidos:[rect(22.31,13.391,17.148,.381)],alto:2.19,dibujar:balconVerde,
  perspectivas:[foto('fachada','Balcón y reja',frente,44,.578),
   foto('calle','Vista desde Villa Rosa',camara(53.318,27.14,30.352,6.757,-.089),37,.515)]
 }
]
