// Calle 91 entre las carreras 57 y 58. Registro, fotografías y límites en rio91Ventanas.md.
// Un solo anclaje para la barra de Contemporary y El Oriente, dos para las piezas de enfrente.
const {cos,sin,PI,atan2,hypot}=Math
const conjunto=[-2113.2,-1562.1,PI+.552], enfrente=[-2155.3,-1583,.574],
 entrante=[-2172.8,-1596,-.699]
const punto=([x,z,a],u,v)=>[x+u*cos(a)+v*sin(a),z-u*sin(a)+v*cos(a)]
const piedra=0xd3c5af,blanco=0xe5dece,cal=0xf4f0df,ocre=0xb4a38b,banda=0xc4baa9,
 gris=0x8b887d,tierra=0x886e58,ladrillo=0xa65740,metal=0x777b76,bronce=0x544636,
 aluminio=0xaaa496,oscuro=0x292d31,hueco=0x25282a,sombra=0x686054,tabaco=0x6b4033,
 palma=0x487532,cesped=0x738d3b,laurel=0x44632b,jazmin=0xfff7df
const reflejos=[0x38464d,0x415057,0x546771,0x47545c,0x465159,0x2f3d43,0x354147,0x5b6971]

function taller(d,o){
 d.orientar(...o)
 const c=(x,y,z,w,h,f,t,a=0)=>d.caja(x,y,z,w,h,f,a,t)
 function vano(x,y,z,w,h,k,n,a=0){
  const pieza=(u,v,p,l,H,f,t)=>c(x+u*cos(a)+p*sin(a),y+v,z-u*sin(a)+p*cos(a),l,H,f,t,a)
  pieza(0,0,.011,w+.092,h+.085,.129,oscuro)
  pieza(0,0,.079,w,h,.042,reflejos[k%8])
  if(!d.detalle)return
  for(let j=0;j<=n;j++)pieza(w*(j/n-.5),0,.108,.046,h+.065,.053,aluminio)
  for(const s of [-1,1])pieza(0,s*h*.5,.128,w+.15,.05,.096,aluminio)
  d.cristalClaro(x+.116*sin(a),y,z+.116*cos(a),w-.019,h-.031,.02,0x707987,a)
 }
 function arista(x,z,X,Z,y,h,e,t){
  c((x+X)*.5,y,(z+Z)*.5,hypot(X-x,Z-z)+.052,h,e,t,atan2(z-Z,X-x))
 }
 return {c,vano,arista}
}

// Loseta de la sala. Se mantiene el patrón moteado a las dos escalas del visor.
function terrazo(T){
 let s=579124
 const azar=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296
 const n=256,b=new Uint8Array(n*n*4)
 for(let i=0;i<n*n;i++){
  const v=azar()*11
  b.set([215+v,211+v,199+v,255],i*4)
 }
 const tonos=[0x686259,0xfeeace,0x978977,0xf4f2e7,0x998f7d,0x533e32]
 for(let j=0;j<5930;j++){
  const p=4*Math.floor(azar()*(n*n-n-2)),t=tonos[Math.floor(azar()*6)]
  const grano=i=>b.set([t>>>16,t>>>8&255,t&255,255],i)
  grano(p)
  if(azar()>.46)grano(p+4)
  if(azar()>.74)grano(p+4*n)
 }
 const map=new T.DataTexture(b,n,n)
 map.wrapT=map.wrapS=T.RepeatWrapping
 map.repeat.set(4.86,5.59);map.anisotropy=4
 map.colorSpace=T.SRGBColorSpace
 map.magFilter=T.LinearFilter;map.minFilter=T.LinearMipmapLinearFilter
 map.generateMipmaps=true;map.needsUpdate=true
 return {map,geometria:new T.PlaneGeometry(8.942,10.361).rotateX(-PI/2)}
}

// La cámara mira desde el comedor. El cuarto se abre al balcón, para que se vea
// la calle a través del vano. El nivel y su posición lateral son ilustrativos.
function apartamento(d,c){
 const x0=33.846,z0=12.35,Y=5.14
 const b=(u,y,z,w,h,f,t,a=0)=>c(x0-u,Y+y,z0-z,w,h,f,t,a)
 const r=(u,y,v,w,h,f,t)=>d.esfera(x0-u,Y+y,z0-v,w,h,f,t)
 const tono=0xf2eee4,hueso=0xe9dfcf,cafe=0x715338,arena=0xccbda5,azul=0x738995,
 marmol=0xe0d9c9,ceniza=0x77716e,acero=0x67645e
 // Muros, antepecho, cortinas y separador entre la sala y la zona de televisión.
 b(4.465,-.075,5.177,8.988,.149,10.403,marmol)
 b(4.465,2.919,5.177,8.988,.144,10.403,tono)
 b(-.057,1.418,5.193,.124,2.849,10.465,tono)
 b(9.006,1.419,5.19,.119,2.86,10.508,tono)
 b(4.47,1.419,10.415,9.071,2.856,.112,hueso)
 b(4.46,.38,-.03,8.941,.763,.117,tono)
 b(4.46,2.755,-.03,8.948,.198,.117,tono)
 b(5.53,1.437,1.652,.324,2.884,.314,tono)
 b(5.53,.385,.787,.216,.783,1.554,tono)
 b(7.695,1.419,3.443,2.651,2.85,.194,tono)
 b(6.96,1.419,4.08,1.181,2.85,1.157,tono)
 for(const [u,w] of [[1.397,2.811],[5.103,.547],[7.379,3.254]])b(u,1.73,.045,w,1.937,.043,0xe5d8c5)
 b(3.823,2.524,.047,2.018,.385,.046,0xe5d8c5)
 for(const u of [0,1.444,2.803,3.824,4.837,5.511,7.432,8.91])b(u,1.717,-.011,.052,1.941,.069,metal)
 d.cristalClaro(x0-3.822,Y+1.681,z0+.026,2.012,1.832,.021,0x99a7a9)
 if(!d.detalle)return
 d.superficie(x0-4.472,Y+.004,z0-5.178,'Contemporary · terrazo',terrazo)
 for(let j=0;j<6;j++)b(.083+j*1.75,.006,5.166,.006,.006,10.296,0xb6b0a1)
 for(let j=0;j<7;j++)b(4.47,.006,.198+j*1.677,8.919,.006,.006,0xb6b0a1)
 b(.031,.086,5.152,.067,.174,10.296,0xc4bcb0)
 b(4.485,.071,.075,8.897,.151,.108,0xc4bcb0)
 function sofa(x,u,y,f,tono,t){
  b(x,.224,u,y,.391,f,tono)
  b(x,.447,u,y+.012,.147,f+.04,t)
 }
 sofa(1.711,.968,2.914,.906,arena,0xdfcfb7)
 sofa(.762,2.143,.997,1.51,arena,0xdfcfb7)
 b(1.675,.699,.493,2.906,.613,.21,arena)
 b(.267,.689,1.653,.216,.575,2.255,arena)
 for(const [u,v,w,t] of [[.629,.674,.607,hueso],[1.309,.654,.658,hueso],
  [1.91,.684,.637,arena],[2.673,.676,.714,hueso],[1.54,.798,.331,azul],[2.224,.809,.363,azul]]){
  b(u,.746,v,w,.416,.186,t)
  r(u,.762,v,w*.562,.307,.169,t)
 }
 b(3.142,.583,1.005,.218,.425,1.05,arena)
 b(2.504,.198,2.019,1.218,.355,.877,arena)
 b(2.506,.399,2.016,1.249,.08,.914,marmol)
 b(2.294,.463,2.008,.352,.049,.269,bronce,.078)
 b(2.286,.498,2.014,.332,.023,.241,cal,.078)
 d.tronco(x0-4.431,Y+.555,z0-.728,.269,.269,.053,hueso)
 for(let j=-1;j<2;j++)d.viga(x0-4.431,Y+.532,z0-.728,x0-4.431-.173*sin(j*2.094),Y,z0-.728-.173*cos(j*2.094),.022,cafe)
 r(4.438,.667,.726,.088,.118,.086,0xb68748)
 b(.225,.487,4.733,.427,.74,2.763,hueso)
 b(.226,.868,4.733,.458,.062,2.798,tono)
 b(.127,2.253,4.89,.241,.369,1.391,cal)
 b(.231,2.149,4.889,.091,.06,1.301,metal)
 sofa(7.286,.821,3.049,.848,ceniza,0x93877e)
 sofa(8.355,1.752,.912,1.069,ceniza,0x93877e)
 b(7.305,.729,.367,3.057,.594,.252,ceniza)
 for(const u of [6.243,6.942,7.601,8.257])b(u,.715,.552,.594,.472,.196,0x887d75)
 for(const h of [.149,.461])d.tronco(x0-7.13,Y+h,z0-1.851,.521,.521,.041,cafe)
 for(const u of [6.698,7.561])b(u,.241,1.851,.041,.399,.041,oscuro)
 b(7.652,.33,3.093,2.518,.604,.496,hueso)
 b(7.757,1.23,3.233,1.733,1.008,.062,oscuro)
 b(7.758,1.234,3.182,1.658,.926,.021,0x17212b)
 b(6.313,1.562,4.098,.094,1.001,.69,hueso)
 b(6.245,1.561,4.141,.042,.51,.289,ocre)
 b(6.242,1.51,3.92,.044,.34,.179,tabaco)
 b(6.219,1.379,4.154,.045,.167,.292,oscuro)
 b(6.941,1.584,4.703,.795,1.019,.058,blanco)
 for(const [u,v,w,h,t] of [[7.36,1.723,.31,.421,bronce],[7.192,1.581,.18,.394,ladrillo],
  [7.025,1.735,.126,.194,ocre],[7.332,1.35,.257,.153,acero]])b(u-.286,v,4.744,w,h,.046,t)
 b(2.946,.783,7.015,1.18,.102,2.928,cafe)
 for(const i of [-1,1]){
  for(const j of [-1,1])b(2.946+i*.491,.384,7.018+j*1.29,.09,.747,.089,cafe)
  for(const j of [-1,0,1]){
   b(2.946+i*.775,.468,7.014+j*.961,.475,.103,.541,0xa3b2b7)
   b(2.946+i*.98,.698,7.014+j*.961,.068,.505,.536,0x97abb3)
   for(const k of [-1,1])b(2.946+i*.771,.213,7.014+j*.961+k*.205,.037,.41,.041,acero)
  }
 }
 // Dos ventiladores de techo con lámpara.
 for(const [u,v] of [[2.473,1.928],[7.251,1.686]]){
  b(u,2.695,v,.067,.354,.067,acero)
  d.tronco(x0-u,Y+2.542,z0-v,.149,.149,.126,bronce)
  r(u,2.464,v,.118,.06,.118,0xfff5df)
  for(let j=0;j<5;j++){
   const a=2*PI*j/5+.341
   b(u+.397*cos(a),2.551,v-.397*sin(a),.615,.034,.107,bronce,a)
  }
 }
}

function celosia(d,c,x,y,z,w,h){
 c(x,y,z,w,h,.109,0x514c40)
 for(const s of [-1,1]){
  c(x+s*w*.5,y,z+.063,.133,h+.088,.166,piedra)
  c(x,y+s*h*.5,z+.082,w+.229,.099,.194,blanco)
 }
 if(!d.detalle)return
 // Barras diagonales recortadas contra los dos montantes de la celosía.
 for(let k=0;k<12;k++){
  const u=x-w*.5+k*w/9
  const l=Math.max(x-w*.5,u-w/3),r=Math.min(x+w*.5,u)
  if(r<=l+.02)continue
  for(const s of [-1,1]){
   const b=t=>y+s*h*(.5+3*(t-u)/w)
   d.viga(l,b(l),z+.119,r,b(r),z+.119,.048,0xb7a98d)
  }
 }
}

function entrada(d,c){
 const m=17.03
 const b=(u,y,v,w,h,f,t)=>c(m+u,y,v,w,h,f,t)
 b(0,2.163,7.778,8.175,4.636,.196,0x513e34)
 b(0,3.61,8.005,5.711,2.189,.252,0x282b27)
 for(let i=-2;i<=2;i++)b(i*1.071,3.583,8.164,1.047,2.017,.067,i?0x3a3930:0x4b4038)
 b(0,5.397,10.439,8.514,.471,5.426,banda)
 b(0,5.59,12.113,5.12,.626,2.711,piedra)
 b(0,5.228,12.035,4.626,.138,2.768,blanco)
 b(0,1.154,10.326,8.499,2.817,5.105,gris)
 b(0,.41,15.522,9.015,1.719,2.781,blanco)
 b(0,.293,19.25,12.891,.485,.988,piedra)
 for(let i=0;i<7;i++)b(0,.455+i*.091,14.908-i*.351,2.701,1.779+i*.181,.365,blanco)
 for(const s of [-1,1]){
  b(s*3.27,.318,14.641,2.494,2.041,4.601,piedra)
  b(s*4.662,.159,17.013,2.548,1.338,1.044,piedra)
  for(let j=0;j<5;j++)b(s*2.802,.369+.061*j,18.538-j*.353,1.67,1.164+.122*j,.364,blanco)
  for(let j=0;j<3;j++)b(s*2.788,.228+.072*j+s*.026,20.688-j*.381,1.741,.726+.144*j,.394,blanco)
  d.viga(m+s*2.057,1.741,18.499,m+s*1.986,2.274,16.926,.037,metal)
  for(const [x,y,z] of [[2.057,1.323,18.491],[1.986,1.778,16.926]])b(s*x,y,z,.073,1.013,.082,metal)
  d.viga(m+s*1.28,2.307,14.855,m+s*1.28,3.464,12.822,.041,metal)
  for(const [y,z] of [[1.858,14.855],[3.044,12.822]])b(s*1.28,y,z,.067,.977,.073,metal)
  for(let i=0;i<24;i++){
   const a=i*2.398,x=m+s*(3.337+.536*cos(a)),z=14.827+.789*sin(a)
   d.mata(x,1.065,z,1.169+.447*cos(i),a,palma)
  }
  for(let i=-4;i<=4;i++)d.esfera(m+s*4.603+i*.271,.93,16.982,.294,.316,.394,i%2?cesped:laurel)
 }
 b(0,.737,17.929,3.87,1.631,1.841,piedra)
 b(0,1.482,18.794,3.966,.098,.209,blanco)
 for(let j=0;j<23;j++){
  const u=-1.801+j*.163
  d.esfera(m+u,1.648+.049*sin(j*j),18.155+.057*cos(j),.301,.316+.033*cos(2*j),.559,j%3?cesped:laurel)
  if(!d.detalle)continue
  d.esfera(m+u,.597,20.052,.231,.256+.038*cos(2*j),.468,palma)
  d.esfera(m+u,.816+.075*sin(j),20.315,.072,.066,.079,j%2?0xefaaad:0xb96167)
 }
 d.panel(m,1.126,18.876,0,3.35,.467,'contemporary-91',g=>{
  g.textAlign='center';g.textBaseline='middle'
  for(const s of [1,0]){
   g.fillStyle=s?'#dfd4c0':'#64584a';g.font='bold 63px sans-serif'
   g.fillText('C O N T E M P O R A R Y',512+s*3,39+s*3)
   g.font='bold 47px sans-serif';g.fillText('57-24',512+s*3,97+s*3)
  }
 })
 // Dos árboles en flor y la franja de jardín elevada. En este lado la acera cae a la izquierda.
 for(const [x,z,y] of [[6.473,19.252,.094],[27.16,19.743,.793]]){
  for(let i=-3;i<=3;i++)c(x+1.181*i,y-.115+i*.038,z,1.197,.318,2.613,cesped)
  d.tronco(x,y+1.38,z,.174,.119,2.775,tierra)
  for(let j=0;j<8;j++){
   const a=2.397*j,u=x+1.02*cos(a),v=z+.896*sin(a),h=3.231+.422*cos(2*j)
   d.viga(x,y+1.861,z,u,y+h,v,.049,tierra)
   d.esfera(u,y+h,v,.785,.834,.819,j%2?laurel:palma)
   if(!d.detalle)continue
   for(let k=0;k<4;k++)d.esfera(u+.421*cos(a+k),y+h+.583+.087*cos(j*k),v+.399*sin(a+k),.266,.193,.272,jazmin)
  }
 }
}

function contemporary(d,c,vano){
 // El vacío central separa dos alas asimétricas. En el ala derecha se reserva la sala.
 c(8.252,7.178,-5.208,17.036,16.844,16.219,piedra)
 c(25.472,7.186,-5.727,17.416,16.828,15.194,piedra)
 c(16.943,7.501,5.219,8.236,15.107,4.764,banda)
 c(6.294,7.184,7.969,13.189,16.832,10.223,piedra)
 c(22.841,7.179,7.542,3.978,16.842,11.431,piedra)
 c(29.529,2.013,7.081,9.375,6.015,10.528,piedra)
 c(29.528,11.821,7.084,9.378,7.558,10.523,piedra)
 c(29.527,6.605,1.912,9.371,3.135,.136,piedra)
 c(34.084,6.608,7.549,.328,3.102,9.55,piedra)
 c(17.032,15.674,-2.988,34.61,.151,20.792,blanco)
 c(17.062,15.756,-2.975,34.308,.061,20.51,gris)
 for(const [x,z,w,f] of [[6.292,10.33,13.471,5.954],[27.503,10.319,13.533,5.93]]){
  c(x,15.669,z,w,.156,f,blanco)
  c(x,15.781,z,w-.22,.071,f-.227,gris)
  c(x,1.058,13.191,w-.32,1.938,.248,ocre)
  c(x,1.666,13.337,w-1.052,.456,.093,hueco)
  for(let i=-1;i<=1;i++)c(x+i*4.28,1.669,13.38,.277,.567,.148,ocre)
 }
 c(7.813,8.622,13.41,2.652,13.808,.346,ladrillo)
 if(d.detalle)for(let j=0;j<31;j++)for(let i=0;i<8;i++){
  if((i+j)%4===0)continue
  c(6.661+i*.327,2.127+j*.425+((i%2)*.196),13.605,.316,.414,.048,
   [0x995139,0xbd6850,0xae5e42,0xb35838,0xa05b40,0xc07657][(i*13+j*17+i*j*2)%6])
 }
 for(let j=0;j<4;j++){
  const y=2.044+j*3.102
  for(const [x,w,n] of [[3.237,6.352,6],[10.968,3.491,4]]){
   c(x,y+.831,13.396,w+.093,1.722,.763,piedra)
   c(x,y+.06,13.59,w+.123,.164,.442,blanco)
   vano(x,y+2.394,13.195,w-.023,1.279,j+n,n)
  }
  c(12.893,y+.832,12.504,.177,1.713,2.396,piedra)
  vano(12.919,y+2.401,12.565,1.441,1.249,j+1,2,PI/2)
  // Paños ciegos con junta central y dos franjas de celosías en el otro lado.
  for(const h of [.18,1.289,2.964])c(22.956,y+h,13.332,4.408,.045,.144,blanco)
  c(23.13,y+1.541,13.344,.048,3.092,.165,blanco)
  c(29.566,y+.079,12.944,9.124,.219,1.843,blanco)
  c(29.545,y+1.211,13.719,9.198,.131,.236,piedra)
  c(28.519,y+.665,13.699,1.659,1.203,.211,piedra)
  c(33.421,y+.666,13.698,1.266,1.177,.251,piedra)
  for(const x of [26.453,30.787])celosia(d,c,x,y+.656,13.668,2.429,.922)
  if(j!==1)for(const x of [26.618,30.646,32.873])vano(x,y+2.108,12.383,x>32?1.988:3.051,1.733,j+4,3)
  c(28.549,y+2.143,12.384,.756,1.955,.326,piedra)
  const Y=5.326+2.517*j
  c(16.953,Y+.536,7.614,7.752,1.081,.349,banda)
  vano(16.945,Y+1.754,7.595,7.471,1.238,1+j,7)
  if(j<3)celosia(d,c,13.947,Y+.507,7.783,.998,.598)
  for(const x of [1.489,4.607,8.154,11.341,14.476,17.887,21.836,25.261,28.762,32.148])
   vano(x,y+1.639,-13.341,1.978,1.473,j+x|0,2,PI)
  for(const [x,a] of [[-.31,-PI/2],[34.209,PI/2]])for(const z of [-10.479,-6.421,-2.069,2.289,6.672,10.683])
   vano(x,y+1.761,z,2.452,1.577,j+1,2,a)
 }
 for(const [x,w] of [[3.18,6.463],[10.98,3.765]])c(x,15.008,13.341,w,1.177,.718,piedra)
 // Solo se ve el arranque de la estructura metálica sobre la cubierta.
 for(const x of [15.779,17.179]){
  c(x,17.028,-1.507,.068,2.493,.079,metal)
  if(d.detalle)for(let j=0;j<3;j++){
   const s=j%2?1:-1
   d.viga(16.479-.7*s,15.812+j*.815,-1.507,16.479+.7*s,16.627+j*.815,-1.507,.027,metal)
  }
 }
 entrada(d,c)
 apartamento(d,c)
}

// El polígono largo llega hasta la carrera 58. La rotonda está cartografiada.
// El tratamiento de sus fachadas es una aproximación independiente del de Contemporary.
function oriente(d,c,vano){
 const x=-29.862,z=8.701,r=4.522
 c(-13.688,7.203,-.05,23.126,16.794,26.471,blanco)
 c(-13.714,15.671,-.041,23.331,.171,26.727,piedra)
 c(-27.57,7.204,8.892,4.673,16.792,8.977,blanco)
 d.tronco(x,7.198,z,r,r,16.804,blanco)
 c(-13.766,1.639,13.296,22.616,3.054,.212,gris)
 c(-25.373,1.631,-2.139,.349,2.889,4.115,hueco)
 c(-26.256,3.127,-2.142,1.931,.174,5.594,piedra)
 for(let j=0;j<4;j++){
  const y=4.805+j*3.067
  for(const u of [-22.936,-18.682,-14.301,-9.784,-5.219]){
   vano(u,y,13.199,3.017,1.527,j+2,3)
   vano(u,y,-13.297,2.219,1.49,j+1,2,PI)
  }
  for(const v of [-10.228,-5.719,-1.59,2.119])vano(-25.239,y,v,2.624,1.618,j+1,2,-PI/2)
  for(let i=0;i<9;i++){
   const a=-PI*(i+.5)/9
   vano(x+4.479*sin(a),y,z+4.479*cos(a),1.415,1.784,j+1,1,a)
  }
  for(const u of [-26.957,-28.825])vano(u,y,13.344,1.738,1.776,j+1,2)
  d.tronco(x,y+1.083,z,r+.183,r+.183,.181,ocre)
  c(-16.119,y+1.113,13.432,27.319,.174,.478,piedra)
 }
 d.tronco(x,15.656,z,r+.159,r+.159,.204,piedra)
}
function barra(d){
 const {c,vano}=taller(d,conjunto)
 contemporary(d,c,vano)
 oriente(d,c,vano)
 d.orientar()
}

// La vista desde la sala muestra una banda de ladrillo con huecos apaisados
// y un retorno blanco con huecos estrechos. La entrada y el resto del alzado se estiman.
function vecino(d){
 const {c,vano,arista}=taller(d,enfrente),t=0xb46853
 c(.242,7.165,.026,24.398,16.87,9.514,t)
 // La trasera se estrecha siguiendo los quiebros de la planta trapezoidal.
 for(let i=0;i<60;i++){
  const x=-14.49+i*.493
  const u=Math.min(4.814,-4.563+(x+14.752)*3.538)
  let v=-4.547-.329*(x+14.783)
  if(x>7.633)v=-11.929+(x-7.634)*2.514
  if(x>9.211)v=-7.982-(x-9.21)*.384
  if(x>10.327)v=-8.384+(x-10.34)*2.637
  if(u<=v+.13)continue
  c(x,7.079,(u+v)*.5,.494,16.763,u-v,blanco)
  c(x,15.603,(u+v)*.5,.491,.122,u-v+.052,piedra)
 }
 arista(-14.667,-4.591,7.642,-11.914,7.261,16.681,.352,blanco)
 arista(-14.716,-4.582,-12.043,4.987,7.262,16.676,.306,piedra)
 arista(10.234,-8.312,15.119,4.503,7.198,16.804,.258,blanco)
 arista(7.615,-11.881,9.168,-7.949,7.196,16.81,.271,piedra)
 arista(9.168,-7.948,10.268,-8.31,7.217,16.756,.297,blanco)
 c(.206,15.661,.029,24.512,.186,9.624,piedra)
 c(-4.42,7.709,4.926,15.413,15.524,.481,t)
 c(8.474,7.704,4.711,11.312,15.547,.557,blanco)
 c(1.484,7.786,5.182,3.136,15.539,.35,piedra)
 for(let j=0;j<5;j++){
  const y=1.707+3.074*j
  for(const [x,w] of [[-9.54,3.618],[-4.141,3.772]])vano(x,y,5.181,w,1.068,j+1,3)
  vano(7.029,y,5.006,3.614,.944,j,3)
  vano(10.987,y,5.007,1.518,.94,j,2)
  if(j) {
   vano(1.513,y+.116,5.415,2.271,1.964,j+1,2)
   c(1.518,y-1.099,5.839,3.317,.138,1.47,blanco)
   c(1.523,y-.672,6.447,3.313,.771,.128,blanco)
  }
  for(let i=0;i<5;i++){
   const x=-11.542+i*3.848
   vano(x,y-.011,-4.787-.326*(x+14.696),2.086,1.358,j+i,2,PI+.316)
  }
  for(let i=0;i<3;i++)vano(11.157+i*1.446,y,-6.084+i*3.793,2.04,1.431,j+i,2,1.933)
 }
 for(let i=0;i<8;i++){
  const x=-11.741+i*1.894
  c(x,7.842,5.157,.078,15.249,.077,0x9f513a)
  if(d.detalle)for(let j=0;j<5;j++)c(x+.836,.143+j*3.077,5.176,1.873,.073,.04,0xc88069)
 }
 c(1.535,1.415,5.36,2.571,2.735,.189,oscuro)
 c(1.533,2.914,6.638,4.852,.216,2.895,blanco)
 for(let i=-2;i<=2;i++)c(1.536+i*.575,1.433,5.473,.052,2.671,.046,metal)
 c(1.549,-.098,6.764,4.86,.587,3.332,ocre)
 d.orientar()
}

// El retranqueo es de la huella OSM. No se adjudican a esta torre los dos
// balcones que se ven junto a Azure, mucho más cerca del ventanal de Canoa.
function carrera(d){
 const {c,vano}=taller(d,entrante)
 c(.063,8.775,-1.518,11.462,19.89,23.478,blanco)
 c(-2.98,8.759,11.665,5.301,19.922,3.1,piedra)
 c(4.29,8.757,11.659,2.997,19.926,2.948,piedra)
 c(.063,18.79,-1.486,11.693,.149,23.759,cal)
 c(1.21,10.882,10.236,3.104,15.677,.227,banda)
 for(let j=0;j<6;j++){
  const y=1.607+3.082*j
  if(j)vano(1.245,y+.164,10.362,1.215,1.957,j,2)
  vano(-3.064,y,13.241,3.895,1.852,2+j,4)
  vano(4.294,y,13.171,1.836,1.845,2+j,2)
  for(const [x,w,z] of [[-2.997,5.436,13.276],[4.306,3.079,13.195]])
   c(x,y+1.243,z,w,.211,.594,cal)
  for(const s of [-1,1]){
   vano(s*2.618,y,-13.272,2.137,1.532,j+1,2,PI)
   for(const z of [-10.146,-4.238,1.501,6.644])
    vano(.066+s*5.753,y,z,2.048,1.471,j+2,2,s*PI*.5)
  }
 }
 c(1.218,1.553,10.312,2.808,2.91,.239,bronce)
 c(1.22,1.569,10.458,2.384,2.608,.171,reflejos[0])
 c(1.228,3.189,12.273,3.311,.173,4.404,blanco)
 c(1.236,-.29,12.756,3.156,.901,5.178,banda)
 for(let j=0;j<3;j++)c(1.234,.003-.076*j,15.56+j*.34,3.244,.269,.373,blanco)
 for(const x of [-.096,1.219,2.549])c(x,1.48,10.578,.061,2.718,.047,bronce)
 d.orientar()
}

function vista(o,vista,nombre,u,h,v,i,j,inclinacion,campo){
 const [x,z]=punto(o,u,v),[X,Z]=punto(o,i,j)
 return {vista,nombre,origen:o.slice(0,2),ojo:[x,h,z],rumbo:atan2(X-x,z-Z),inclinacion,campo}
}
function modelo(o,id,n,dir,calle,h,pisos,alto,ancho,fuente,alcance,dibujar,perspectivas){
 const [u,v,i,j,elevacion]=calle,[x,z]=punto(o,u,v),[X,Z]=punto(o,i,j)
 return {id,n,dir,x,z,a:atan2(X-x,z-Z),radio:179,elevacion,ocultar:[o.slice(0,2)],
  alturaJuego:h,pisosJuego:pisos,alto,edificio:{x:o[0],z:o[1],h,ancho,nombre:n,encuadre:.461},
  fuente,alcance,dibujar,perspectivas}
}
export const rio91Ventanas=[
 modelo(conjunto,'riomar-contemporary','Edificio Contemporary','Calle 91 #57-24 · Altos de Riomar',
  [18.461,25.863,17.053,14.113,-.158],15.6,5,18.281,59.71,
  'https://areaproco.com/propiedad/apartamento-en-venta-en-riomar-barranquilla/',
  'Placa, dos alas y cuatro plantas sobre semisótano en la foto de Área Pro. La sala reproduce las fotos interiores. Su piso, la separación del cuerpo oriental y los alzados hacia la carrera 58 son aproximados.',
  barra,[
   vista(conjunto,'calle','Fachada de la calle 91',21.752,2.267,30.282,16.95,13.351,-.13,51),
   vista(conjunto,'sala','Vista desde el comedor',30.628,6.664,4.661,29.148,12.271,.064,53),
   vista(conjunto,'estar','Estar junto a la ventana',28.861,6.412,8.357,26.248,11.613,.083,56),
   vista(conjunto,'placa','Terraza y placa',16.741,1.819,22.663,17.14,15.771,-.002,48)
  ]),
 modelo(enfrente,'riomar-ventanas-91','Ventanas de la calle 91','Calle 91 frente a Contemporary · Altos de Riomar',
  [-2.667,14.135,.708,5.256,-.305],15.6,5,15.754,27.11,
  'https://areaproco.com/wp-content/uploads/2026/08/WhatsApp-Image-2026-08-27-at-11.43.14-1.jpeg',
  'Franja de ladrillo y ventanas apaisadas visibles desde la sala de Contemporary. Atribución probable a esta huella. Los cinco niveles vienen del mapa. Entrada, balcones y color de fondo estimados.',
  vecino,[vista(enfrente,'calle','Desde el otro andén',-6.436,3.609,19.355,-2.277,4.865,-.156,56)]),
 modelo(entrante,'riomar-retiro-57','Edificio de la carrera 57','Carrera 57 entre las calles 91 y 94 · Altos de Riomar',
  [2.596,21.202,.749,12.214,-.332],18.72,6,18.865,11.52,
  'https://www.openstreetmap.org/way/674645883',
  'Planta de seis pisos con entrante de casi tres metros. Posible Los Ángeles, sin placa o foto confirmada. Todos los alzados son aproximados.',
  carrera,[vista(entrante,'ingreso','Entrante hacia la calle 91',7.453,6.611,22.226,.721,12.232,-.118,61)])
]
