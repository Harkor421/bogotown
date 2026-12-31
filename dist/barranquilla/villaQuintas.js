// Quintas de Bellavista. Fotos 1 a 15 de FazWaz U4451930.
// El trazado manda sobre la posición de cada frente. Ver villaQuintas.md.
import {casaDeMuestra,vistasMuestra} from './villaQuintasCasa.js'
import {cota} from './terreno.js'
const {sin,cos,atan2,PI,hypot}=Math
const cal=0xf7f4e9,yeso=0xeceae6,gris=0x929591,bronce=0x37393d,negro=0x272933,
 barro=0xb55739,arcilla=0xd59462,caoba=0x6e4331,vidrio=0x536467,hoja=0x5c7534,
 azul=0x215295,rojo=0xc43a30,oro=0xe8b634,verde=0x309879
const salon=[-4104.9,-1263.8,PI+.116]
function local(d,[x,z,a]){
 d.orientar(x,z,a)
 return (u,y,v,w,h,f,t=cal,g=0)=>d.caja(u,y,v,w,h,f,g,t)
}
const punto=([x,z,a],u,v)=>[x+cos(a)*u+sin(a)*v,z-sin(a)*u+cos(a)*v]
function toma(vista,nombre,lugar,u,v,h,i,j,y,campo){
 const origen=lugar.slice(0,2),[x,z]=punto(lugar,u,v),[a,b]=punto(lugar,i,j)
 return {vista,nombre,origen,ojo:[x,h,z],rumbo:atan2(a-x,z-b),inclinacion:atan2(h-y,hypot(x-a,z-b)),campo}
}

// Aberturas con arco rebajado. Los paños transparentes y las molduras
// interiores quedan a ambos lados del muro, incluido el lado del agua.
function vano(d,b,u,v,w,lateral=false,puerta=false){
 const ang=lateral?PI*.5:0
 const xy=(t,s)=>lateral?[u+s,v-t]:[u+t,v+s]
 const pieza=(t,y,s,l,h,f,c=cal)=>{
  const [x,z]=xy(t,s)
  b(x,y,z,l,h,f,c,ang)
 }
 const piso=.711,base=puerta?piso:1.584,h=2.78-base
 if(!puerta)pieza(0,(base+piso)/2,0,w,base-piso,.175)
 pieza(0,3.222,0,w,.474,.175)
 d.dintel(u,2.909,v,w,.309,.179,ang,cal)
 for(const s of [-1,1])pieza(s*(w-.061)*.5,base+h*.5,0,.066,h,.142)
 pieza(0,2.745,0,w,.076,.143)
 if(!d.detalle)return
 d.cristalClaro(u,base+h*.5,v,w-.102,h-.109,.028,0xdbe1db,ang)
 pieza(0,base+.034,0,w,.069,.14)
 pieza(0,base+h*.52,0,w,puerta?.095:.033,.117)
 if(puerta){
  pieza(0,base+h*.5,0,.105,h,.142)
  for(const s of [-1,1])pieza(s*.113,1.722,.085,.024,.245,.075,bronce)
 }else{
  for(const t of [-.334,-.167,0,.167,.334])pieza(t*w,base+h*.5,0,.031,h,.107)
 }
}

function sillas(d,b,u,v,n,c){
 for(const x of [-.201,.201])for(const z of [-.185,.185]){
  d.viga(u+x*1.255,.694,v+z*1.233,u+x,1.098,v+z,.026,c)
 }
 for(let j=0;j<n;j++){
  const h=1.087+.052*j
  b(u,h,v,.507,.049,.469,c)
  b(u,h+.36,v-.215,.476,.177,.039,c)
  b(u,h+.49,v-.215,.461,.039,.036,c)
  for(const s of [-1,1])b(u+s*.222,h+.25,v-.214,.039,.5,.039,c)
 }
}

function cocina(d,b){
 // Vista de la foto 9 hacia el mesón y la salida al agua.
 b(-3.436,1.268,.085,.168,1.141,4.645)
 b(-3.409,1.868,.085,.31,.083,4.69,0xcabab0)
 b(-4.693,1.992,-.364,.047,.457,6.08,0xe2dfd6)
 b(-4.412,2.859,.472,.624,.586,1.242,0xe3dbca)
 b(-4.044,2.764,.472,.126,.077,1.01,gris)
 b(-4.672,2.427,-1.621,.066,.297,.573,0x8a9595)
 b(-4.696,2.506,1.026,.041,.081,5.484,caoba)
 b(-4.512,2.578,-2.899,.401,.483,.383,caoba)
 b(-3.715,2.05,2.633,2.051,2.697,.142)
 b(-2.74,2.018,3.689,.122,2.682,.526)
 b(-2.74,2.023,2.707,.122,2.682,.191)
 b(-2.74,3.099,3.08,.122,.576,.748)
 b(-2.763,1.76,3.097,.073,2.078,.73,bronce)
 b(-2.786,1.52,1.943,.684,.048,1.817,0x524641)
 for(const u of [-3.054,-2.532])for(const v of [1.217,2.719])
  b(u,1.085,v,.034,.836,.034,negro)
 d.tronco(-2.24,.842,2.47,.109,.141,.282,azul)
 sillas(d,b,-4.153,-2.796,6,oro)
 sillas(d,b,-1.567,-3.256,8,yeso)
 // Baldosas, vigas oscuras y remates de madera.
 for(let j=0;j<9;j++)b(-4.464+j*.965,3.411,-.053,.111,.167,7.704,caoba)
 b(-.461,3.325,-.012,8.656,.159,.127,caoba)
 b(3.566,2.991,-.162,.201,.267,1.219,0xddd4b7)
 b(3.454,2.899,-.162,.045,.037,1.11,gris)
 b(3.617,.773,1.427,.075,.126,4.898,0x835e4e)
 b(3.337,.773,-2.468,.073,.126,2.81,0x835e4e)
 b(-.834,.773,-3.806,8.129,.126,.07,0x835e4e)
}

// Foto 9 de Sales 18354. Zócalo gris, paso a cubierto y machón
// revestido entre el salón y el patio. El paso se deja abierto.
function ladoAgua(d,b){
 const piedra=0x8f8a81
 for(const [u,w] of [[-4.035,1.55],[.9,5.081]])b(u,.949,-4.017,w,1.104,.074,piedra)
 b(-1.229,.949,-4.017,.794,1.104,.074,piedra)
 b(-.422,.161,-5.671,8.789,.505,3.286,0x996049)
 b(-2.452,.512,-4.237,1.653,.353,.502,0xbf9981)
 b(-2.452,.69,-4.239,1.681,.038,.505,0xb58771)
 b(-5.842,3.125,-3.459,2.228,.231,1.428)
 b(-6.512,1.689,-3.511,.821,3.106,1.216,0xc7beaf)
 b(-6.531,1.698,-4.172,.846,3.071,.125,0x958e85)
 b(-6.578,.451,-4.136,.967,.139,.376,0xab998f)
 if(!d.detalle)return
 d.planta('quintas-piedra-agua',-6.532,1.727,-4.246,0,1,t=>{
  for(let j=0;j<21;j++)for(let k=0;k<3;k++){
   const u=(k-1)*.272
   t(u,(j-10)*.144,0,.266,.136,.031,[0xa39b91,0x89817c,0xb7b2a5,0x9d948e][(j*j+k+Math.floor(j/3))%4])
  }
 })
 for(const u of [-4.394,-3.72])b(u,2.167,-4.043,.438,.676,.034,cal)
 for(let i=0;i<4;i++)b(-3.721,2.347-i*.103,-4.067,.298,.031,.038,0x686a61)
 for(let j=0;j<2;j++)b(-2.438+(j?1:-1)*.103,1.723,-4.017,.024,.246,.099,bronce)
}

function salonSocial(d){
 const b=local(d,salon)
 // Dos basamentos mantienen el recorte suroccidental del pabellón.
 b(-.443,-.024,1.417,8.748,1.449,5.065,0xa46f58)
 b(-.683,-.024,-2.551,8.268,1.449,2.872,0xa46f58)
 b(-.445,.687,1.408,8.732,.042,5.091,0xb48a76)
 b(-.688,.687,-2.554,8.243,.042,2.85,0xb48a76)
 b(-4.755,2.06,-.037,.142,2.76,7.894)
 b(-.448,3.504,-.05,8.78,.179,7.932,0x674332)
 d.tejado(-.442,3.584,-.051,9.012,1.066,8.149,barro)
 b(-.443,3.397,3.917,8.927,.16,.198,yeso)
 // Cara norte, vista desde el adoquín que lleva a la cancha.
 b(-3.051,2.046,3.862,3.513,2.746,.181)
 b(-1.038,2.046,3.862,.546,2.746,.181,arcilla)
 b(-1.654,2.046,3.985,1.14,2.746,.123,0xc08d68)
 b(.831,2.046,3.862,.392,2.746,.181)
 b(2.319,2.046,3.862,.315,2.746,.181)
 b(3.79,2.046,3.862,.278,2.746,.181)
 vano(d,b,-.061,3.862,1.397,false,true)
 vano(d,b,1.597,3.862,1.138)
 vano(d,b,3.064,3.862,1.177)
 b(-3.667,2.416,3.966,.662,.488,.093,yeso)
 b(-3.667,2.416,4.022,.563,.394,.044,vidrio)
 // Tres paños sobre la calle interior y dos hacia la terraza.
 b(3.838,2.047,3.503,.181,2.746,.631)
 b(3.838,2.047,1.815,.181,2.746,.284)
 b(3.838,2.047,.048,.181,2.746,.366)
 b(3.838,2.047,-.979,.181,2.746,.274)
 b(3.565,2.047,-1.113,.722,2.746,.19)
 b(3.36,2.047,-1.385,.177,2.746,.519)
 b(3.36,2.047,-3.624,.177,2.746,.658)
 vano(d,b,3.838,2.568,1.23,true)
 vano(d,b,3.838,.954,1.441,true)
 vano(d,b,3.838,-.483,.73,true)
 vano(d,b,3.36,-2.471,1.659,true)
 b(-4.015,2.047,-3.902,1.581,2.746,.18)
 b(-1.473,2.047,-3.902,.391,2.746,.18)
 b(.624,2.047,-3.902,.402,2.746,.18)
 b(3.038,2.047,-3.902,.776,2.746,.18)
 vano(d,b,-2.442,-3.902,1.564,false,true)
 vano(d,b,-.426,-3.902,1.718)
 vano(d,b,1.736,-3.902,1.839)
 ladoAgua(d,b)
 // Peldaños con la huella de entrada más ancha que el umbral.
 for(let j=0;j<6;j++){
  const v=4.023+.272*j,h=.688-.113*j
  b(-.076,(h-.365)*.5,v,2.012+.086*j,h+.365,.29,0xaca096)
  b(-.076,h,v,2.053+.086*j,.034,.303,0xc9baab)
 }
 for(const [x,w] of [[-2.793,2.989],[2.394,2.383]]){
  b(x,.115,4.463,w,.671,1.103,0xc68a66)
  b(x,.468,4.463,w+.051,.088,1.154,0xa8a498)
  b(x,.621,4.465,w-.111,.316,.763,hoja)
  if(d.detalle){
   for(let i=0;i<8;i++)d.mata(x+w*((i+.5)/8-.5),.51,4.449,.58,i*.95,hoja)
  }
 }
 if(!d.detalle)return
 cocina(d,b)
 d.panel(-.065,3.158,3.982,0,1.393,.254,'quintas-salon-social',g=>{
  g.fillStyle='#f7f4e9';g.fillRect(0,0,1024,128)
  g.textAlign='center';g.textBaseline='middle';g.font='italic bold 107px serif'
  g.fillStyle='#352d2c';g.fillText('Salón Social',512,65,969)
 })
 for(const x of [-.954,.825]){
  b(x,3.072,4.002,.161,.108,.09,bronce)
  b(x,3.076,4.05,.118,.061,.012,yeso)
 }
 d.planta('quintas-clinker',-1.652,2.037,4.05,0,1.129,t=>{
  for(let j=-11;j<=11;j++)t(0,.113*j,0,1,.009,.013,0xa37456)
 })
 for(const x of [-2.021,1.676]){
  const [u,v]=punto(salon,x,4.43)
  d.orientar();d.arbol(u,v,5.32,'palma')
 }
}

const agua=[-4101.45,-1249,0],cancha=[-4095.1,-1283,-.28]
function balas(d,b,x,z,w,lateral=false){
 for(const h of [.433,1.063])b(x,h,z,lateral?.164:w,.09,lateral?w:.164,gris)
 b(x,.321,z,lateral?.138:w,.235,lateral?w:.138,0xa8aba3)
 if(!d.detalle)return
 const n=Math.round(w/.215)
 for(let j=0;j<n;j++){
  const t=w*((j+.5)/n-.5)
  d.balaustre(x+(lateral?0:t),.47,z+(lateral?t:0),.117,.556,0xadaba4)
 }
}

function infantil(d){
 const b=local(d,agua)
 // La cámara peatonal junto al agua mira sobre la balaustrada baja.
 balas(d,b,-1.194,6.512,6.918)
 balas(d,b,-4.68,2.316,8.41,true)
 balas(d,b,-4.68,7.762,2.423,true)
 for(const u of [-4.681,-2.117,1.043,2.274])b(u,.663,6.511,.171,.915,.191,gris)
 b(-1.147,.062,8.539,6.516,.346,3.712,verde)
 b(-4.411,.196,8.535,.185,.582,3.787,arcilla)
 for(const u of [-1,1]){
  // Las dos torrecitas unidas por pasarela y túnel.
  const x=-.576+u*1.694
  b(x,.976,9.009,1.16,.123,1.042,caoba)
  for(const h of [-.46,.46])for(const k of [-.47,.47]){
   b(x+h,1.396,9.009+k,.101,2.413,.102,caoba)
   b(x+h,.553,9.009+k,.122,.661,.122,h<0?azul:rojo)
  }
  for(let i=0;i<5;i++){
   const u=x-.46+.23*i
   for(const s of [-1,1])d.viga(u,2.573,9.009+.647*s,u,3.073,9.009,.078,[azul,rojo,verde,oro,azul][i])
  }
  b(x,2.576,9.009,1.238,.096,.115,caoba)
 }
 if(!d.detalle)return
 // Túnel abierto con caras amarillas por fuera y boca azul.
 for(let i=0;i<22;i++){
  const phi=i*PI/11
  for(const [r,color] of [[.408,oro],[.367,azul]]){
   const y=1.434+r*cos(phi),z=9.012+r*sin(phi)
   d.viga(-1.791,y,z,-.466,y,z,.068,color)
  }
 }
 for(let j=0;j<9;j++){
  const x=-.515+.139*j,y=.852+.171*((j-4)/4)**2
  d.viga(x,y,8.655,x,y,9.371,.077,caoba)
  for(const z of [8.612,9.414]){
   d.redondo(x,y,z,.061,.061,.052,[rojo,azul,oro][j%3])
   if(j%2===0)d.viga(x,y+.027,z,x,1.427,z,.01,gris)
  }
 }
 for(const z of [8.612,9.414])d.viga(-.516,1.426,z,.63,1.426,z,.048,caoba)
 for(const u of [-2.573,-1.962])d.viga(u,.32,7.818,u,1.04,8.556,.046,caoba)
 for(let j=0;j<4;j++)d.viga(-2.629,.414+j*.18,7.91+j*.18,-1.913,.414+j*.18,7.91+j*.18,.039,j%2?rojo:azul)
 b(1.139,.462,7.64,.111,.69,.112,caoba)
 d.viga(.527,.412,7.554,1.901,1.012,7.554,.077,azul)
 d.viga(.826,.553,7.554,1.409,.779,7.554,.084,oro)
 // Pares de pasamanos de acero cromado en el borde largo del vaso.
 for(const s of [3.593,4.095]){
  const x=3.56+(s-3.59)*.025
  const p=[[x-.19,.209],[x-.19,.526],[x-.168,.609],[x-.128,.668],[x-.078,.697],
   [x+.014,.71],[x+.132,.708],[x+.203,.675],[x+.236,.597],[x+.236,.229]]
  for(let j=1;j<p.length;j++){
   const [u,y]=p[j-1],[v,h]=p[j]
   d.viga(u,y,s,v,h,s,.025,0xc8cbca)
  }
  d.tronco(x+.236,.238,s,.057,.048,.032,gris)
 }
}

// Patio al este de la piscina. Las dos crujías se ven en la foto 9.
// Ocupan la franja entre la baldosa existente y el borde de la vía.
function pergola(d){
 const b=local(d,agua),madera=0x68442d
 b(6.467,.016,-4.153,3.249,.398,6.926,0xa26955)
 b(7.986,1.287,-4.238,.146,2.531,6.908,0x857a72)
 b(7.797,.429,-4.253,.489,.413,6.794,cal)
 for(const v of [-7.374,-4.196,-1.018]){
  for(const u of [5.116,7.797]){
   b(u,1.398,v,.113,2.454,.114,madera)
   b(u,.319,v,.239,.231,.243,0xb56d57)
  }
  b(6.43,2.653,v,3.164,.148,.11,madera)
 }
 for(const u of [5.116,7.797])b(u,2.519,-4.196,.145,.199,6.844,madera)
 if(!d.detalle)return
 for(let k=0;k<23;k++)b(6.43,2.752,-7.43+.294*k,3.036,.082,.062,0x714e37)
 for(const v of [-6.45,-5.14,-3.18,-1.84])d.mata(7.605,.592,v,.59,v,hoja)
}

function porterias(d){
 const b=local(d,cancha)
 for(const k of [-1,1]){
  const v=6.837*k,t=5.844*k
  for(const u of [-1.288,1.288]){
   d.viga(u,.233,v,u,2.321,v,.038,cal)
   d.viga(u,2.321,v,u,.217,7.164*k,.031,cal)
   d.viga(u,2.321,v,u*.554,3.878,t,.028,cal)
  }
  b(0,2.32,v,2.669,.079,.064)
  b(0,3.71,t,1.622,.926,.055,0xb9c2ba)
  b(0,3.667,t-.041*k,.742,.475,.037)
  b(0,3.667,t-.063*k,.659,.376,.036,0x889697)
  if(!d.detalle)continue
  for(let j=0;j<14;j++){
   const a=PI*j/7,c=PI*(j+1)/7
   d.viga(.215*cos(a),3.326,t-k*.275+.215*sin(a),.215*cos(c),3.326,t-k*.275+.215*sin(c),.022,barro)
  }
  for(const u of [-4.038,4.038]){
   b(u,2.804,v,.063,5.223,.063)
   d.viga(u,.255,v-.912*k,u,1.708,v,.036,cal)
  }
  // La malla tras cada portería se corta a media altura.
  d.verja(0,3.866,k*7.143,8.023,2.167,.022,0,0xaaa89e)
  d.perfiles(0,3.866,k*7.142,8.011,2.181,.022,8,true,0xaaa89e)
 }
}

// Los paños de ladrillo combinan huecos de arco rebajado y dos
// basculantes cuadrados. Se comparte una moldura por pareja de casas.
const pares=new Set([13,16,22,23,27,32,33,75,86])
const retiros={13:4.64,16:3.75,22:1.83,23:1.74,27:2.38,32:6.37,33:4.417,75:4.714,86:4.493,50:4.86,51:1.617}
function juntas(t){
 for(let j=0;j<25;j++){
  const y=-1.523+.127*j
  t(0,y,0,1,.008,.013,0xae7952)
  for(let i=0;i<15;i++){
   const x=-.5+(i+.21+.51*(j%2))/15
   t(x,y+.063,.001,.0018,.125,.012,0xbd805a)
  }
 }
}

function ventilacion(d,b,x,v){
 b(x,4.639,v+.044,.521,.547,.113,0xe0cfac)
 b(x,4.637,v+.108,.431,.456,.068,negro)
 if(d.detalle){
  for(let i=0;i<4;i++)b(x,4.781-.099*i,v+.155+.031*i,.417,.107,.041,vidrio)
  b(x,4.414,v+.249,.469,.041,.047)
 }
}
function arqueada(d,b,x,y,v,w,h){
 d.ventanaArco(x,y,v,w,h,.086,cal)
 d.ventanaArco(x,y-.009,v+.059,w-.109,h-.113,.043,vidrio)
 if(!d.detalle)return
 d.perfiles(x,y-.12,v+.098,w-.154,h-.35,.043,3,false,cal)
 b(x,y-.073,v+.098,w-.127,.029,.049)
 b(x,y+h*.31,v+.098,w-.127,.037,.044)
 b(x,y-h*.5,v+.033,w+.101,.065,.184,0xaf9d83)
}

// Casa pareada de referencia de la foto 1. La dirección vista desde
// el balcón sitúa el ejemplo en esta hilera, sin dar por leída la placa.
function cochera(d,b,w,f,m){
 const v=f*.5,retiro=4.759,t=v-retiro
 b(0,-.975,0,w,2.02,f,yeso)
 b(-w*.25,1.465,0,w*.5,2.927,f,yeso)
 b(m*.5,1.464,-retiro*.5,m,2.925,f-retiro,yeso)
 b((w*.5+m)*.5,1.467,0,w*.5-m,2.923,f,cal)
 b(m*.5,2.785,(v+t)*.5,m,.302,retiro+.033,cal)
 b(m*.5,.047,(v+t)*.5,m,.102,retiro+.051,0xba9681)
 b(.048,1.383,(v+t)*.5,.106,2.745,retiro+.087)
 b(m-.067,1.38,(v+t)*.5,.139,2.759,retiro+.05)
 b(m*.5,1.332,t+.038,m-.231,2.641,.078,0xad714c)
 b(m-.73,1.211,t+.111,1.08,2.303,.087,cal)
 b(m-.73,1.184,t+.169,.961,2.217,.072,0x44392f)
 b(m*.5,2.756,v+.695,m+.058,.366,.167)
 b(m+.31,2.311,v+.096,.413,.135,.045,0xd2c8b8)
 if(!d.detalle)return
 d.estacionado(m*.485,v-2.284,PI,0xe5e7e8,.103,true,.952)
 for(let j=1;j<5;j++)b(m*.198*j,.101,(v+t)*.5,.009,.007,retiro,0x966f59)
 for(let j=1;j<9;j++)b(m*.5,.101,v-j*.535,m-.208,.007,.009,0x966f59)
 for(const a of [-1,1])for(const k of [-1,1]){
  d.viga(.718+a*.158,1.814,t+.136,.718,1.814+k*.158,t+.136,.024,cal)
 }
 b(.718,1.814,t+.106,.178,.178,.047,negro)
 b(m-.383,1.246,t+.214,.041,.213,.048,bronce)
 b(m-.042,.261,v+1.489,.144,.159,.081,negro)
}

// Todas las viviendas de esta función conservan el centro de su huella.
// Solo 50 y 51 se añaden al grupo de tres niveles por la toma del agua.
function casaPar(d,x,z,w,f,a,i){
 const par=pares.has(i)
 if(!par&&i!==50&&i!==51)return false
 const b=local(d,[x,z,a]),v=f*.5,ancho=par?w*.48:w*.51,s=par?0:w*(i===51?-.213:.213)
 const m=ancho*.5,frente=v+.253,r=retiros[i]
 const ejemplo=i===13,balcones=ejemplo||i===16||i===22
 if(ejemplo){
  b(0,-.971,0,w,1.981,f,yeso)
  b(w*.25,.521,0,w*.5,5.013,f,yeso)
  casaDeMuestra(d)
 }else if(i===22)cochera(d,b,w,f,m)
 else b(0,.521,0,w,5.013,f,yeso)
 b(0,4.397,-.842,w,2.786,f-1.667,cal)
 b(ejemplo?w*.25:0,7.166,-f*.142,ejemplo?w*.5-.056:w-.112,2.912,f*.728,cal)
 b(0,8.689,-f*.143,w+.142,.202,f*.795)
 d.tejado(0,8.782,-f*.143,w+.276,1.211,f*.809,barro,true)
 // En las cuatro parejas identificables desde La Ría, la cubierta termina
 // con cantos claros sobre los testeros y una franja continua al pie.
 if(i===13||i===16||i===23||i===86){
  for(const s of [-1,1]){
   const u=s*(w*.5+.114),alto=8.782,c=-f*.143
   b(0,alto-.072,c+s*f*.405,w+.214,.139,.072,yeso)
   if(d.detalle)for(const k of [-1,1]){
    d.viga(u,alto+.03,c+k*f*.404,u,alto+1.219,c,.063,cal)
   }
  }
 }
 // Cuerpo central, balcones altos y alero del estacionamiento.
 b(s,4.458,v-.665,ancho,3.137,1.822,arcilla)
 b(ejemplo?m*.5:s,7.31,v-.868,ejemplo?m+.012:ancho+.024,2.715,.218,cal)
 b(s,6.219,v+.089,ancho+.014,.425,.336,arcilla)
 b(s,6.973,v+.188,ancho+.092,.095,.202,gris)
 b(s,8.692,v-.466,ancho+.339,.176,1.881)
 // Saliente pareado. La silueta del tejado y los hastiales claros
 // se distinguen por encima de la baranda en la foto 12 de Sales.
 if(balcones&&i!==16){
  const ridge=.603,vuelo=v+.522-ridge
  d.tejado(0,8.658,ridge,ancho+.533,1.019,2*vuelo,barro,true)
  for(const k of [-1,1]){
   const u=k*(m+.254)
   d.tejado(u,8.639,ridge,.068,1.004,2*vuelo-.062,cal,true)
   b(u,8.574,v-.461,.058,.207,1.907,cal)
   if(d.detalle)d.viga(u,9.699,ridge,u,8.681,v+.471,.057,cal)
  }
  b(0,8.579,v+.452,ancho+.522,.154,.182,yeso)
  if(d.detalle){
   b(0,8.437,v-.022,.081,.252,.932,cal)
   for(const k of [-1,1])d.tronco(k*m*.5,8.548,v-.215,.122,.122,.047,yeso)
  }
 }else d.tejado(s,8.774,v-.463,ancho+.362,.635,1.971,barro)
 b(s,2.708,v+.214,ancho+.04,.141,.982)
 d.tejado(s,2.776,v+.291,ancho+.071,.583,1.088,barro)
 if(i===22)b(-m*.5,1.484,v+.07,m,.933*2.711,.157,0xb77a54)
 else b(ejemplo?m*.5:s,1.484,v+.07,ejemplo?m:ancho,.933*2.711,.157,0xb77a54)
 if(d.detalle)d.planta('quintas-ladrillo',s,4.458,frente,0,ancho,juntas)
 const lados=par?[-1,1]:[i===51?1:-1]
 if(d.detalle)for(const x of [-1,0,1]){
  b(s+x*(m-.084),6.658,frente-.081,.172,.652,.173,arcilla)
 }
 for(const lado of lados){
  const ax=s+lado*m*.651,ala=lado<0?(s-m-w/2)*.5:(s+m+w/2)*.5
  const l=lado<0?s-m+w/2:w/2-s-m
  const abrir=ejemplo&&lado<0
  const garaje=i===22&&lado>0
  if(!abrir&&!garaje)b(ax,1.36,v+.194,1.092,2.476,.104,0xdbc3ad)
  arqueada(d,b,ax,4.501,frente+.041,Math.min(1.449,m*.74),1.387)
  if(!abrir)arqueada(d,b,s+lado*m*.487,7.375,v-.747,m*.735,1.873)
  ventilacion(d,b,s+lado*m*.163,frente)
  if(d.detalle){
   for(let j=0;j<7;j++)d.balaustre(s+lado*m*(.114+j*.128),6.398,v+.203,.098,.527,gris)
   if(!abrir&&!garaje)b(ax-lado*.348,1.23,v+.262,.036,.39,.047,bronce)
  }
  const faldon=balcones&&(i!==16||lado>0)
  b(ala,2.927,v-.228,l,.151,.876)
  if(!faldon)d.tejado(ala,3.002,v-.669,l,.885,1.894,barro,true)
  if(!abrir)b(ala,1.652,v+.042,l*.709,1.796,.104,vidrio)
  if(faldon){
   const pared=v-f*.278
   arqueada(d,b,ala,7.36,pared+.105,l*.765,.985)
   // Faldón de las alas bajas entre los dos cuerpos de ladrillo.
   const borde=v+.516,centro=pared+.149
   d.tejado(ala,3.285,centro,l-.034,3.463,2*(borde-centro),barro,true)
   b(ala,3.146,borde-.286,l-.021,.295,.578,cal)
   if(d.detalle){
    for(const j of [-1,1])d.viga(ala+j*(l*.5-.037),3.3,borde,ala+j*(l*.5-.037),6.764,centro,.042,yeso)
    for(let j=0;j<14;j++){
     const u=ala+l*((j+.5)/14-.5)
     d.viga(u,3.284,borde,u,6.749,centro,.033,j%3?0x9e4833:0xb86548)
    }
   }
  }else arqueada(d,b,ala,4.931,v-1.628,l*.643,.937)
  b(ala,.078,v+.724,l-.142,.23,1.448,0x728452)
  if(d.detalle){
   if(!abrir)d.perfiles(ala,1.669,v+.127,l*.712,1.792,.038,3,false,cal)
   if(!abrir)b(ala,1.598,v+.13,l*.719,.031,.038)
   b(ala,.784,v+.144,l*.795,.095,.257,gris)
   b(ala,.121,v+1.438,l-.03,.404,.102)
   d.mata(ala,.189,v+.824,.72,.137,0x537237)
   d.redondo(ala+lado*.587,1.019,v+.893,.281,.958,.29,0x395633)
  }
 }
 if(d.detalle){
  const h=cota(...punto([x,z,a],0,v+r))-cota(x,z)
  const solado=Math.max(.881,r-.126)
  d.adoquin(s,v+solado*.5,ancho-.091,solado,0xb26446,Math.max(.051,h+.064),true)
  b(s,.261,v+.314,.151,.621,.817)
 }
 return true
}

// Viviendas y anexos cuya correspondencia individual no está probada.
// Mantienen la medida de planta y la altura del inventario.
// Cinco contornos de 751913415 a 419. La línea de ventanas de la
// panorámica A pasa por tres cotas de cornisa. La separación entre
// vanos no equivale necesariamente a una división entre viviendas.
function filaPiscina(d,x,z,w,f,a,i){
 const b=local(d,[x,z,a]),v=f*.5,alto=i>=54
 const cristal=0x303839,teja=0x995239,tabique=0xb67551
 // Limitar los paños al punto medio de los solapes de las plantas.
 const [u,l]=[[.085,3.224],[.02,3.668],[-.008,4.773],[.027,4.708],[-.149,4.97]][i-52]
 const alero=alto?8.462:6.168,retiro=i===53?2.259:i===52?1.347:-.498
 const frente=v-retiro
 const cima=alto?8.812+Math.min(1.23,w*.19):6.221+w*.235
 const longitudinal=f-retiro
 b(u,.511,0,l,5.032,f,yeso)
 b(u,(3+alero)*.5,-retiro*.5,l,alero-3,longitudinal,cal)
 b(u,alero-.061,-retiro*.5,l+.012,.174,longitudinal+.334,yeso)
 d.tejado(u,alero+.036,-retiro*.5,l+.022,cima-alero-.036,longitudinal+.414,teja,true)
 function ventana(s,y,t,m,h,n){
  b(s,y,t+.027,m+.214,h+.173,.119,yeso)
  b(s,y,t+.102,m,h,.068,cristal)
  b(s,y-h*.5-.049,t+.125,m+.311,.081,.231,cal)
  if(!d.detalle)return
  d.perfiles(s,y,t+.159,m,h,.034,n,false,yeso)
  b(s,y+.099,t+.162,m,.048,.038,yeso)
 }
 // Las ventanas corridas están separadas por paños que avanzan por
 // delante del muro claro. Bajo los voladizos se estima la carpintería.
 if(i===56||i===55){
  ventana(i===56?-.881:.232,7.205,frente,3.001,1.426,5)
 }else if(i===54){
  ventana(-.181,7.681,frente-.012,3.81,.633,5)
 }else{
  ventana(u,4.882,frente,l-.457,1.434,i===52?3:5)
  b(u,3.022,v-retiro*.5,l,.176,retiro+.294,yeso)
  d.tejado(u,3.094,v-retiro*.5,l,.534,retiro+.351,teja,true)
 }
 if(alto){
  if(i!==54)ventana(i===56?-.881:.232,4.351,frente,2.748,1.28,5)
  if(i!==55){
   const m=i===54?3.348:1.429,s=i===54?0:1.437
   b(s,4.746,frente+.144,m,4.106,.339,tabique)
   b(s,6.83,frente+.188,m+.084,.156,.494,yeso)
   d.tejado(s,6.899,frente+.143,m+.087,.496,.868,barro,true)
   ventana(s,4.241,frente+.322,m*.62,1.129,3)
  }
 }
 // Estas puertas no se distinguen en la foto. Se conserva el ritmo
 // del piso bajo anterior y el espacio para las jardineras.
 b(-l*.23,1.45,v+.04,.94,2.37,.14,0x734731)
 ventana(l*.205,1.65,v,l*.382,1.56,3)
 b(u,.045,v+.48,l,.56,1.13,barro)
 if(!d.detalle)return
 b(-l*.24,.003,v+1.21,1.47,.33,.37,barro)
 b(-l*.409,1.58,v+.36,.17,2.76,.17)
 b(u,alero-.047,frente+.231,l+.041,.097,.131,gris)
 b(u,cima-.049,-retiro*.5,l,.085,.161,teja)
 for(const j of [-1,1])for(const k of [-1,1])d.viga(u+j*l*.5,cima+.013,-retiro*.5,
  u+j*l*.5,alero+.061,k>0?frente+.156:-v-.169,.049,yeso)
 if(i%2===0){
  d.esfera(l*.23,.52,v+.97,l*.21,.33,.28,i%4?0x44682d:0x56783e)
  if(i%4===0)d.arbol(l*.33,v+1.19,3.28,'palma')
 }
}

function ajuste(d,w,v,i){
 if(!d.detalle)return
 const b=(x,y,z,l,h,f,c)=>d.caja(x,y,z,l,h,f,0,c)
 if(i%2===0){
  b(w*.192,5.452,v+.577,w*.391,.075,.22,yeso)
  b(w*.192,3.891,v+.577,w*.391,.077,.22,gris)
 }
 if(i%3!==0)for(const s of [-1,1]){
  b(w*(.204+.149*s),1.64,v+.123,.042,1.537,.044,cal)
 }
}

// Franjas de adoquín sobre los dos ramales largos, sin cambiar el
// ancho transitable ni el trazado. Las juntas cruzan la calle en tramos.
function paseo(d){
 if(!d.detalle)return
 const eje=[salon[0],salon[1],.116]
 for(const [x,z,u,v,n] of [[-76,-39.14,-6,-39.372,13],[-70,-9.93,-36.7,-10.3,6],[-36.7,-10.3,-20.3,-9.3,3],[-20.3,-9.3,-6.5,-9.3,3]]){
  const w=hypot(u-x,v-z)/n,a=atan2(z-v,u-x)+eje[2]
  for(let i=0;i<n;i++){
   const [X,Z]=punto(eje,x+(i+.5)*(u-x)/n,z+(i+.5)*(v-z)/n)
   d.orientar(X,Z,a)
   d.adoquin(0,0,w-.139,4.127,i%2?0xb06b57:0xa5624e,.061)
   d.adoquin(.5*w,0,.138,4.117,0xb4b0a4)
  }
 }
 for(const [u,v] of [[-65,-36.515],[-35.128,-36.725],[-57,-12.683],[-45.48,-12.766],[-25.948,-12.305]]){
  const [x,z]=punto(eje,u,v)
  const b=local(d,[x,z,.116])
  b(0,1.117,0,.066,2.521,.066)
  b(0,2.252,0,.751,.061,.054)
  for(const j of [-1,0,1]){
   b(j*.329,2.395,0,.142,.248,.142,0xe1dcc3)
   b(j*.329,2.532,0,.202,.054,.205)
   d.tronco(j*.329,2.631,0,.049,.021,.149,cal)
  }
 }
}

// Pendientes y hastiales que se distinguen al fondo del balcón de La Ría.
// Los índices corresponden a piezas de villaDos. Solo se ajusta el tejado
// superior. En los pisos ocultos se conserva el tipo de casa anterior.
const aleroContinuo=new Set([14,15,21,24,25,28,29,30,31,
 57,58,59,60,61,63,76,77,78,79,80,81,82,83,84,85])
export function tejaQuintas(d,x,z,a,i,w,f,u,y,h,c){
 if(!aleroContinuo.has(i)){
  d.tejado(0,y,u,w,h,f,c)
  return
 }
 // Tras la hilera junto a los vasos, dos hastiales de fondo claro miran hacia la piscina.
 const fondo=i===57||i===58
 const ala=i>=76
 if(fondo){
  d.orientar(x,z,a+PI/2)
  const anterior=w;w=f;f=anterior
 }
 const e=fondo?-u:0,v=fondo?0:u
 const teja=fondo?0xb45b40:ala?0xad5439:c
 d.tejado(e,y,v,w,h,f,teja,true)
 const lateral=w*.5-.094
 // Frisos claros y canal bajo el faldón. Mantenerlos dentro del vuelo.
 for(const s of [-1,1]){
  const j=v+s*(f*.5-.029)
  d.caja(e,y-.053,j,w-.028,.113,.088,0,cal)
  if(fondo)d.tejado(e+lateral*s+s*.094,y-.012,v,.053,h-.012,f-.04,cal,true)
  if(!d.detalle)continue
  d.viga(e-lateral,y-.043,j+s*.05,e+lateral,y-.043,j+s*.05,.038,0xbba993)
  const t=e+s*lateral
  for(const k of [-1,1]){
   d.viga(t,y+.044,v+k*(f*.5-.043),t,y+h+.018,v,.065,yeso)
  }
 }
 if(d.detalle)d.viga(e-lateral,y+h-.025,v,e+lateral,y+h-.025,v,.097,teja)
 if(fondo)d.orientar(x,z,a)
}

export function zonasQuintas(d){
 paseo(d)
 salonSocial(d)
 infantil(d)
 pergola(d)
 porterias(d)
 d.orientar()
}

export function mejorarQuintas(d,x,z,w,f,a,i){
 if(i===35)return true
 if(i>=52&&i<=56){filaPiscina(d,x,z,w,f,a,i);return true}
 const hecho=casaPar(d,x,z,w,f,a,i)
 if(!hecho&&i!==87){
  d.orientar(x,z,a)
  ajuste(d,w,f*.5,i)
 }
 return hecho
}

export function verQuintas(piezas){
 const p=piezas[33],par=[p[0],p[1],p[4]]
 return [
  toma('portico','Entrada al salón social',salon,.813,11.903,1.849,-.308,3.82,2.038,46),
  toma('meson','Mesón y salida a la piscina',salon,2.124,1.221,2.066,-3.076,-1.088,1.978,62),
  toma('galeria','Ventanas y carpintería',salon,-1.413,2.209,2.017,3.676,-.744,2.071,58),
  toma('agua','Vasos y fachada frente a la piscina',agua,-3.348741,-9.312208,1.879046,-1.203543,-1.690061,0.221,31.664831),
  toma('parque','Puente y túnel de colores',agua,-4.234,6.998,1.839,-1.138,9.022,1.349,64),
  toma('cancha','Arcos sobre la placa azul',cancha,-4.734,-7.643,1.949,.326,1.007,.256,58),
  toma('pares','Balcones de la calle interior',par,1.143,14.036,1.681,.134,3.24,4.158,56),
  toma('adoquin','Jardines y estacionamientos',par,-19.713,14.465,6.68,2.708,3.536,3.778,53),
  ...vistasMuestra(piezas[13]),
  {vista:'hileras',nombre:'Tejados desde La Ría',origen:piezas[35].slice(0,2),
   ojo:[-4110.793,99.601-cota(piezas[35][0],piezas[35][1]),-1181.995],
   rumbo:-.39485,inclinacion:.45634,campo:50.2,encuadre:.689},
  toma('hastiales','Hastiales junto a la piscina',piezas[55].slice(0,2).concat(.12),
   -4.016,17.379,20.336,1.43,-2.874,8.493,48),
  toma('medianeras','Hileras y medianeras de teja',piezas[80].slice(0,2).concat(.116),
   -5.779,17.046,17.671,-.245,.092,7.041,55),
  toma('ventanales','Ventanas de la hilera junto a la piscina',piezas[55].slice(0,2).concat(.12),
   2.951,18.229,10.635,3.381,4.014,5.014,56),
  toma('cochera','Porche con jardinera · casa de ejemplo',[piezas[22][0],piezas[22][1],piezas[22][4]],
   3.58,8.057,1.599,2.166,2.776,3.727,80),
  {vista:'balcones-107',nombre:'Galerías de ladrillo hacia la calle 107',origen:piezas[22].slice(0,2),
   ojo:[-4148.569,8.341,-1295.172],rumbo:.638,inclinacion:.102,campo:41,encuadre:.486},
  {vista:'pergola',nombre:'Salón social y pérgola junto al agua',origen:agua.slice(0,2),
   ojo:[-4106.196,2.287,-1245.573],rumbo:.3385,inclinacion:.046,campo:67,encuadre:1.046}
 ]
}
