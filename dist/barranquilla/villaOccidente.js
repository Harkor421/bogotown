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

// La puerta conserva el calado de la calle. La unión del comedor y el
// recibidor se deduce de las fotos contrapuestas, sin plano de interiores.
function atrio(d,b){
 const hueso=0xfff0d7,miel=0xe6b970,oro=0xc49d56,oscuro=0x392d28,luz=0xffdb90,verde=0x04463e
 const X=-1.93,Z=-3.159
 b(.25,-.365,-3.17,10.2,1.74,7.36,cal)
 b(.25,9.269,-3.17,10.2,.362,7.36,rosa)
 b(-3.44,4.8,-3.17,2.82,8.61,7.36,rosa)
 b(5.28,4.802,-3.17,.14,8.62,7.36,rosa)
 b(1.59,4.8,-6.735,7.28,8.61,.23,rosa)
 b(.158,4.8,.415,4.406,8.61,.19,rosa)
 b(3.784,5.633,.415,2.896,6.95,.19,rosa)
 b(2.408,1.346,.425,.118,1.7,.162,forja)
 // Desde fuera se ve el vestíbulo solo a corta distancia.
 if(!d.detalle){b(3.831,1.344,.569,2.749,1.704,.16,0x302829);return}
 d.cristalClaro(3.819,1.335,.569,2.748,1.668,.027,0xaaa296)
 b(1.586,.502,-3.158,7.263,.024,6.954,0xe4d4bc)
 b(1.586,4.79,-6.601,7.244,8.596,.04,hueso)
 b(5.202,4.79,-3.138,.036,8.596,6.918,hueso)
 b(-2.013,4.79,-3.138,.042,8.596,6.918,hueso)
 b(1.586,9.073,-3.158,7.244,.04,6.954,hueso)
 b(.166,4.785,.298,4.394,8.596,.044,hueso)
 b(3.783,5.636,.29,2.869,6.954,.06,hueso)
 // Fachada interior del mostrador, copas, lámparas y panel de grecas.
 b(X,2.2,Z,.132,3.49,3.44,cal)
 d.ventanaArco(X+.074,1.816,Z,2.975,2.56,.046,oscuro,PI/2)
 for(const y of [1.682,2.066,2.451,2.784]){
  const w=y>2.68?1.51:y>2.3?2.114:2.66
  b(X+.119,y,Z,.103,.038,w,oro)
  for(let i=-3;i<=3;i++)if(i%2||y!==2.784)d.tronco(X+.142,y+.112,Z+w*i/8,.041,.038,.178,i%2?laton:0x704633)
 }
 for(let i=0;i<15;i++){
  const t=i*PI/15
  d.viga(X+.107,1.752+1.415*sin(t),Z+1.53*cos(t),X+.107,1.752+1.415*sin(t+PI/15),Z+1.53*cos(t+PI/15),.037,arena)
 }
 for(const s of [-1,1]){
  b(X+.167,2.011,Z+.57*s,.055,1.844,.041,oro)
  d.esfera(X+.084,3.043,Z+1.287*s,.066,.179,.182,arena)
  b(X+.019,6.311,Z+1.706*s,.087,4.95,.094,cal)
 }
 for(const y of [3.352,3.417,3.8,3.873,8.779])b(X+.087,y,Z,.157,.061,3.566,cal)
 b(X+.048,3.601,Z,.109,.3,3.45,0xecd5b7)
 b(X,6.331,Z,.08,4.845,3.41,oscuro)
 // Celosía de nueve paños. Las grecas giran hacia el centro de cada paño.
 for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){
  const y=6.331+1.569*j,z=Z+1.093*i
  for(const s of [-1,1]){
   b(X+.086,y+.778*s,z,.056,.028,1.09,miel)
   b(X+.086,y,z+.539*s,.056,1.567,.022,miel)
  }
  if(i||j){
   d.planta('elixir-greca',X+.084,y,z,PI/2,1,c=>{
    for(const s of [-1,1])for(const t of [-1,1]){
     let a=.042,f=.682
     for(const [u,v] of [[.452,.682],[.452,.067],[.257,.067],[.257,.431],[.356,.431],[.356,.22],[.144,.22],[.144,.521],[.041,.521],[.041,.087]]){
      c(s*(a+u)/2,t*(f+v)/2,0,Math.abs(a-u)+.032,Math.abs(f-v)+.032,.031,oro)
      a=u;f=v
     }
    }
   })
  }else{
   // Letras en relieve sobre el paño central.
   const trazo=(a,f,u,v)=>d.viga(X+.09,y+.214*f,z-.125*a,X+.09,y+.214*v,z-.125*u,.014,miel)
   for(const k of [-3.72,-2.38,-.942,1.777,2.613])trazo(k,0,k,1)
   for(const h of [0,.5,1])trazo(-3.72,h,-2.819,h)
   trazo(-2.38,0,-1.52,0)
   trazo(-.37,0,1.024,1);trazo(1.024,0,-.37,1)
   trazo(2.613,1,3.619,1);trazo(3.619,1,3.619,.52)
   trazo(3.619,.52,2.611,.52);trazo(2.993,.5,3.716,0)
   trazo(-2.418,-.473,2.418,-.473)
  }
 }
 b(-1.135,1.043,Z,.492,1.052,3.159,hueso)
 b(-1.111,1.596,Z,.591,.071,3.27,oro)
 b(-.882,1.515,Z,.048,.071,3.129,luz)
 for(let i=-1;i<=1;i++){
  b(-.864,1.003,Z+1.041*i,.059,.91,1.014,arena)
  b(-.83,1.003,Z+1.041*i,.041,.822,.931,cal)
  d.esfera(-.8,1,Z+1.041*i,.028,.052,.082,oro)
 }
 for(const s of [-1,1]){
  const z=Z+1.289*s
  d.tronco(-1.12,1.838,z,.027,.027,.421,laton)
  d.tronco(-1.12,2.069,z,.129,.097,.166,luz)
  for(let j=-1;j<=1;j++)d.tronco(-1.049,1.757,z+.213*s+j*.049,.017,.016,.237,0xa84e39)
 }
 for(const [x,y,z] of [[-.329,4.148,-2.17],[.118,5.29,-2.53],[.381,3.326,-2.949],[-.426,3.797,-3.183],[.148,6.118,-3.782],[.026,4.267,-4.201],[-.389,3.144,-3.717],[.632,5.624,-3.542]]){
  b(x,(y+9.04)/2,z,.009,9.04-y,.009,oscuro)
  d.esfera(x,y,z,.129,.226,.129,0xa35c20)
  d.esfera(x,y+.023,z,.118,.108,.141,luz)
  d.tronco(x,y+.183,z,.074,.053,.106,oro)
 }
 // Sofá curvo modular y mesas bajas de distinto diámetro.
 for(let j=-4;j<=4;j++){
  const a=PI/2+j*.336,x=1.989+1.435*sin(a),z=-3.644+1.435*cos(a)
  d.planta('elixir-sofa',x,.516,z,a,1,c=>{
   c(0,.096,.24,.041,.192,.048,oro)
   c(0,.096,-.243,.041,.192,.048,oro)
   c(0,.188,0,.54,.073,.668,oro)
   c(0,.299,0,.532,.175,.653,verde)
   c(0,.531,.271,.565,.408,.16,verde)
   c(0,.407,.365,.551,.042,.034,oro)
  })
  if(j===-3||j===1||j===2||j===4)d.caja(x,1.043,z,.318,.313,.141,a,j%2?0xf0d9b9:0xc58568)
 }
 for(const [x,z,h,r] of [[1.729,-3.401,.401,.438],[1.411,-4.04,.516,.276]]){
  d.tronco(x,.516+h,z,r,r,.035,0x513c32)
  d.tronco(x,.541,z,r*.84,r*.84,.024,oro)
  for(let i=0;i<3;i++)d.tronco(x+.74*r*cos(i*2.094),.52+h/2,z+.74*r*sin(i*2.094),.01,.01,h,oro)
 }
 // La hornacina vidriada mira al arco del lado contrario.
 d.ventanaArco(5.157,1.862,-3.482,2.192,2.651,.067,luz,-PI/2)
 for(let j=-2;j<=2;j++)b(5.092,1.728,-3.482+.424*j,.071,2.115-.124*j*j,.035,oro)
 for(let j=0;j<4;j++){
  b(5.094,.826+j*.554,-3.482,.084,.031,j===3?1.767:2.137,oro)
  for(let k=-1;k<2;k++)d.tronco(5.104,.942+j*.554,-3.481+.443*k,.062,.038,.192,k?miel:oscuro)
 }
 // Tramo de escalera al fondo y vuelta al balcón de los dormitorios.
 d.planta('elixir-escalones',-.169,.688,-6.012,0,1,c=>{
  for(let j=0;j<18;j++){
   const x=j*.243,y=j*.177
   c(x,y-.125,0,.251,.25,1.036,cal)
   c(x,y+.427,.484,.021,.925,.021,oro)
  }
 })
 d.viga(-.241,1.542,-5.528,4.131,4.725,-5.528,.03,oro)
 b(4.637,3.564,-5.938,1.134,.269,1.299,hueso)
 for(const h of [3.627,6.468]){
  b(4.721,h,-2.55,.989,.189,5.778,cal)
  b(4.198,h+.427,-2.567,.055,.842,5.727,cal)
  b(4.198,h+.964,-2.567,.055,.049,5.727,miel)
  d.planta('elixir-barandilla',4.198,h+.866,-5.251,0,1,c=>{
   for(let j=0;j<19;j++)c(0,0,j*.298,.02,.188,.024,oro)
  })
  b(-.912,h,-5.862,2.184,.203,1.464,cal)
  b(-1.301,h+1.105,-6.527,.975,1.972,.079,oscuro)
  d.dintel(-.943,h+2.358,-5.15,2.11,.894,.145,0,hueso)
  d.tronco(-.193,h+1.37,-5.176,.141,.141,2.74,cal)
  for(const dx of [.116,.439,.814]){
   d.mata(4.428,h+.85,-2.524+dx,.765,dx*6,0x4a6034)
   d.mata(-1.88+dx,h+.073,-5.33,.632,dx*6,0x5b7338)
  }
 }
 for(const [x,z,y,l] of [[-.659,-5.052,6.982,4.48],[-1.853,-5.003,4.626,2.57],[4.152,-2.338,7.319,4.47],[4.151,-4.741,4.468,2.51],[4.151,-1.949,4.481,2.61]]){
  d.viga(x,y,z,x,y-l,z,.01,0x597341)
  for(let i=0;i<=15;i++)d.esfera(x+.057*sin(i),y-l*i/15,z+.066*cos(i*3),.061,.095,.075,i%3?0x4d5c2c:0x677a3b)
 }
 // Comedor bajo el vuelo de la fachada, abierto hacia el sofá.
 b(.226,2.913,-.628,4.452,.185,1.877,cal)
 b(.217,1.654,.233,4.37,2.303,.079,0x624835)
 b(2.364,1.664,.016,.161,2.314,.642,cal)
 b(-1.946,1.662,-.675,.063,2.306,1.658,0x543628)
 d.ventanaArco(-1.91,1.52,-.675,1.17,1.921,.036,0x7d3528,PI/2)
 for(let j=0;j<5;j++)for(let k=0;k<2;k++){
  const x=-1.542+j*.862,z=-.259-k*.843
  b(x,2.813,z,.702,.044,.702,0xac4c29)
  d.esfera(x,2.71,z,.067,.097,.067,luz)
 }
 b(.108,1.237,-.54,2.698,.193,.977,0xc09d78)
 b(.115,1.362,-.537,1.766,.062,.296,0x6a4028)
 for(const s of [-1,1]){
  b(.109+s*.957,.833,-.541,.164,.639,.778,0xb08f6a)
  d.esfera(.218+s*1.023,2.098,.166,.273,.282,.041,laton)
  for(let j=-1;j<=1;j++)d.tronco(.089+.814*j,1.34,-.538+s*.303,.149,.149,.017,0x845233)
 }
}
function desdeElixir(vista,nombre,x,h,z,u,v,w,campo){
 const ancla=[-3257.6,-867,-.463648],[X,Z]=mundo(ancla,x,z),[P,Q]=mundo(ancla,u,w)
 return {vista,nombre,origen:ancla.slice(0,2),ojo:[X,h,Z],rumbo:atan2(P-X,Z-Q),
  inclinacion:atan2(h-v,Math.hypot(P-X,Q-Z)),campo,encuadre:.663}
}

// Casa Elixir. El nivel más alto del ala izquierda es una terraza escalonada.
function elixir(d,b,suelo){
 const barandal=(x,y,z,w,h,n)=>{
  b(x,y,z,w,h,.085,vidrio)
  for(const u of [-1,1])b(x,y+u*h/2,z+.055,w+.05,.06,.09,laton)
  for(let i=0;i<=n;i++)b(x+(i/n-.5)*w,y,z+.056,.048,h,.08,laton)
 }
 // Volumen alto que vuelve sobre la terraza y ala de los solarios.
 atrio(d,b)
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
  if(d.detalle)d.planta('elixir-frente-'+y,x,y,.624,0,1,c=>{
   for(let i=1;i<36;i++)c(w*(i/36-.5),0,0,.014,h,.027,i%3?0x705c42:0x877252)
  })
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
 // La sala al aire libre queda resguardada por la pérgola y el calado.
 for(let i=-3;i<=3;i++){
  const x=-7.678+i*.578
  b(x,5.715,-12.132,.122,.513,.572,cal)
  b(x,5.995,-12.132,.583,.119,.645,0xaba393)
  d.caja(x,6.231,-12.367,.467,.417,.161,.081*sin(2*i),i%3?0xf5e7cf:0xe8c694)
 }
 b(-7.491,5.691,-10.767,1.298,.447,.846,cal)
 for(const s of [-1,1]){
  b(-7.511+s*1.068,5.673,-10.534,.547,.407,.653,cal)
  d.tronco(-7.463+s*1.766,5.819,-9.243,.307,.233,.701,cal)
  d.mata(-7.471+s*1.769,6.129,-9.224,1.27,s,0x747c3d)
  d.tronco(-7.453+s*.241,6.056,-10.739,.054,.047,.184,0xe4a551)
 }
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
 d.planta('elixir-valla',-10.275,5.846,-2.901,0,1,c=>{
  for(let j=0;j<22;j++)c(0,0,-3.559+j*.34,.029,1.837,.023,forja)
  for(let j=0;j<7;j++)c(-.003,-.668+j*.228,0,.026,.024,7.561,forja)
 })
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
   'Frente, solario y vestíbulo · distribución interior y escala aproximadas',
   [-3257.6,-867,-.463648],9.45,16.01,-1.65,21.69,-2.45,1.52,-.134,elixir),
   perspectivas:[
    {vista:'frente',nombre:'Jardineras y antepechos',origen:[-3257.6,-867],
     ojo:[-3268.366,3.304,-843.696],rumbo:.341385,inclinacion:-.092966,campo:35.774},
    {vista:'solario',nombre:'Terrazas y pérgola',origen:[-3257.6,-867],
     ojo:[-3280.608,17.935,-855.763],rumbo:.865531,inclinacion:.514532,campo:31.511},
    desdeElixir('umbral','Desde la reja',4.691,1.574,1.687,2.309,1.69,-3.664,63),
    desdeElixir('recepcion','Mostrador y galería',4.866,1.851,-2.831,-1.827,3.046,-4.192,67),
    desdeElixir('galeria','Vista desde el balcón',4.399,5.348,-4.966,-.905,3.486,-3.11,72),
    desdeElixir('escalera','Sofá y escalera',-.563,1.79,-1.627,2.669,1.789,-4.609,76),
    desdeElixir('comedor','Comedor del vestíbulo',3.55,1.646,-1.116,-1.876,1.681,-.622,57),
    desdeElixir('pergola','Sala de la terraza',-6.091,6.747,-7.764,-7.747,6.173,-11.97,49)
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
