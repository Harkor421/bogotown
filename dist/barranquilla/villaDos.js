// Villa Santos. Las cotas de cada vivienda se toman por separado. Las
// fotografías solo sirven de referencia, la geometría se instancia por celda.
import {zonasQuintas,mejorarQuintas,verQuintas,tejaQuintas} from './villaQuintas.js'
import {cota} from './terreno.js'
const {sin,cos,sqrt,atan2}=Math
const blanco=0xf3f1ea,gris=0xc4c0b5,azul=0x517da1,marino=0x263b4c,cristal=0x59727c,
 metal=0xbac5c7,antracita=0x2a3035,marfil=0xe4dace,terracota=0xb4573d
function base(d,x,z,a){
 d.orientar(x,z,a)
 const b=(u,y,v,w,h,f,t=blanco)=>d.caja(u,y,v,w,h,f,0,t)
 const nivel=(u,v)=>cota(x+cos(a)*u+sin(a)*v,z-sin(a)*u+cos(a)*v)-cota(x,z)
 function rotulo(u,y,v,w,t,color='#fff9ee',peso=550){
  d.panel(u,y,v,0,w,w*.14,'v2-'+t,g=>{
   g.textAlign='center';g.textBaseline='middle';g.fillStyle=color
   g.font=peso+' 102px system-ui';g.fillText(t,512,67,990)
  })
 }
 function gradas(u,v,w,y,n,t){
  for(let i=0;i<n;i++){
   const h=y-i*(y-nivel(u,v+.36*n))/n
   b(u,h*.5-.9,v+.36*(i+.5),w,h+1.8,.363,t)
  }
 }
 function seto(u,v,w,y){
  b(u,y-.75,v,w,1.35,.72,antracita)
  b(u,y+.1,v,w-.11,.41,.6,0x496532)
  if(d.detalle)for(let i=.18;i<w;i+=.34)
   d.esfera(u+i-w*.5,y+.37,v,.19,.26+.17*cos(i*9),.26,cos(i*14)>.4?0x789842:0x375832)
 }
 function ventana(u,y,v,w,h,t=cristal,n=2){
  b(u,y,v,w,h,.1,t)
  if(d.detalle)for(let i=1;i<n;i++)b(u+w*(i/n-.5),y,v+.058,.045,h,.035,metal)
 }
 return {b,nivel,rotulo,gradas,seto,ventana}
}

// Las tres fotos del frente sitúan los puestos en batería a la derecha
// de la isla de palmas. +Z apunta a la calle 102.
const ejeSoho=[-3789.29,-1323.56,1.129]
const autosSoho=[0x434650,0xe4e1d9,0x8f9696,0x4d5159,0xf5f5ed]
const plazaSoho=i=>11.536+2.345*i
function sitioSoho(u,v){
 const [x,z,a]=ejeSoho
 return [x+u*cos(a)+v*sin(a),z-u*sin(a)+v*cos(a)]
}
function tomaSoho(vista,nombre,x,v,h,u,z,inclinacion,campo,encuadre){
 const [X,Z]=sitioSoho(x,v),[m,n]=sitioSoho(u,z)
 return {vista,nombre,origen:ejeSoho.slice(0,2),ojo:[X,h,Z],
  rumbo:atan2(m-X,Z-n),inclinacion,campo,encuadre}
}
function plazaOcupada(_,i){
 const x=plazaSoho(i),w=i===4?1.046:1.14,l=i===4?2.018:2.352
 return [sitioSoho(x-w,2.731-l),sitioSoho(x+w,2.731-l),
  sitioSoho(x+w,2.731+l),sitioSoho(x-w,2.731+l)].flat()
}
// Los montantes, las dos correderas y la junta superior se comparten
// entre balcones con el mismo vuelo. La altura de la torre no cambia.
function balconSoho(b){
 for(const s of [-1,1]){
  for(const m of [.126,.283])b(s*m,.85,.05,.0036,1.08,.041,metal)
  b(s*.225,1.433,-1.417,.323,2.358,.082,s<0?cristal:marino)
  for(const m of [.071,.184,.291,.379])b(s*m,1.432,-1.348,.005,2.362,.059,metal)
  b(s*.225,2.392,-1.334,.314,.057,.061,metal)
 }
 b(0,1.4,.035,.895,.05,.05,metal)
 b(0,.84,.04,.0037,1.12,.05,metal)
}
function recibidorSoho(d,b){
 // Seis metros de vestíbulo según Hábitat PCI. La foto mira desde la
 // sala de espera al tramo de escalera, con el frente acristalado a mano derecha.
 const crema=0xefe8dd,grafito=0x24282b,acero=0xa9b3b7
 const p=(x,y,z,w,h,f,c=crema)=>d.bajoMarquesina(x,y,z,w,h,f,c)
 b(-.645,.017,-5.071,24.5,1.961,10.327,crema)
 p(-.656,6.976,-5.269,24.5,.177,10.02)
 p(-.655,3.923,-10.079,24.5,6.212,.237)
 p(-7.211,3.837,-5.055,.278,6.205,9.874)
 p(8.003,3.842,-5.274,.321,6.215,9.757)
 p(1.988,2.571,-9.914,.236,3.293,.213)
 p(1.988,2.571,-6.712,.236,3.293,.287)
 p(4.762,4.115,-8.285,5.638,.273,3.516)
 p(5.386,2.467,-8.335,.2,3.172,3.459,0x8e8984)
 p(1.93,2.577,-3.73,.274,3.287,1.975)
 p(1.965,4.294,-5.035,.32,.459,9.568)
 p(4.587,4.006,-3.346,5.268,.271,6.556)
 p(4.724,2.356,-4.541,5.471,2.919,.092)
 for(let i=0;i<14;i++)p(2.227+.362*i,1.01+.096*i,-5.641,.367,.272+.192*i,1.805)
 for(const z of [-6.497,-4.779]){
  d.viga(2.115,2.064,z,7.163,4.741,z,.024,acero)
  for(const i of [0,4,8,12])d.tronco(2.233+i*.362,1.618+.192*i,z,.021,.021,.986,acero)
 }
 // Correderas, paño de vidrio al lado del jardín de piedra y acceso.
 for(const [x,w] of [[-5.498,2.953],[-1.618,4.667],[2.714,3.873]]){
  d.cristalClaro(x,2.455,-.171,w,2.907,.054,0x679ba7)
  p(x,3.879,-.157,w,.071,.107,metal)
  p(x,1.018,-.157,w,.059,.124,metal)
  p(x,2.406,-.164,.041,2.845,.072,metal)
 }
 for(const x of [-7.068,-4.008,.763,4.693])b(x,2.445,-.158,.093,3.137,.174,acero)
 for(const x of [1.854,4.614])p(x,2.256,-1.128,.3,3.394,.448)
 p(-1.156,4.312,-1.537,11.544,.385,2.693)
 for(const i of [-4.076,-.742,2.69])d.tronco(i,4.108,-1.031,.092,.092,.029,0xfff4d8)
 // Sofá y sillón oscuros, mesa de cristal y dos piezas de color.
 p(-1.094,4.216,-8.321,6.091,.414,3.561)
 p(-.093,2.54,-9.055,.256,3.162,1.713)
 p(.946,2.524,-9.315,1.712,1.045,.122,0xa89b8a)
 p(.946,1.941,-9.245,1.741,.069,.255,0x654942)
 for(const [x,z,w] of [[-.913,-8.376,2.984],[.935,-6.913,.923]]){
  p(x,1.386,z,w,.294,.86,grafito)
  p(x,1.681,z-.392,w,.732,.19,0x202124)
  for(const s of [-1,1]){
   p(x+s*(w*.5-.068),1.51,z,.138,.438,.837,grafito)
   for(const k of [-1,1])b(x+s*(w*.5-.125),1.112,z+k*.331,.031,.259,.029,acero)
  }
  if(w>1.5)for(const j of [-1,0,1])p(x+.889*j,1.776,z-.267,.871,.503,.195,0x343638)
 }
 d.cristalClaro(-1.448,1.421,-6.974,1.794,.037,.798,0x82a29b)
 for(const j of [-1,1])for(const k of [-1,1])b(-1.448+j*.785,1.22,-6.974+.324*k,.038,.424,.042,metal)
 for(const [x,z,c,h] of [[-1.746,-6.772,0xe3ac36,.237],[-1.224,-7.185,0x8da845,.345]]){
  d.tronco(x,1.44+h*.5,z,.064,.076,h,c)
  d.tronco(x,1.47+h,z,.034,.041,.082,c)
 }
 b(3.216,1.146,.381,4.747,.249,.953,0xe9e1cf)
 for(let j=0;j<14;j++)d.esfera(1.111+.304*j,1.282,.381+.169*sin(j*2.32),.179,.081,.155,j%2?0xd5d1c5:0xf0eadd)
}
function terrazaSoho(d,b){
 // Suelo bicolor de la sala exterior, sobre el retranqueo superior derecho.
 const y=32.031
 d.planta('soho-terraza',16.801,y,-13.137,0,1,t=>{
  for(let i=-10;i<=10;i++)for(let j=-6;j<=6;j++){
   const oscuro=(i+10)%2===1&&(j+6)%2===1
   t(i*.477,.019,j*.458,.473,.036,.454,oscuro?0x656670:(j+i)%2?0xdac7a5:0xede4cf)
  }
 })
 d.cristalClaro(21.849,y+.594,-13.471,.063,1.136,6.742,0x4e7895)
 d.cristalClaro(16.835,y+.592,-10.094,10.113,1.134,.049,0x51809d)
 b(21.852,y+1.169,-13.468,.109,.081,6.813,metal)
 b(16.83,y+1.169,-10.088,10.14,.081,.106,metal)
 b(21.837,y+.131,-13.443,.14,.212,6.783,marfil)
 b(16.836,y+.132,-10.069,10.165,.214,.157,marfil)
 for(let i=0;i<7;i++)b(11.8+i*1.672,y+.631,-10.096,.037,1.078,.039,metal)
 for(let i=0;i<4;i++)b(21.843,y+.631,-11.744-i*1.661,.043,1.081,.037,metal)
}
function frenteSoho(d,b){
 for(let i=0;i<autosSoho.length;i++){
  const u=plazaSoho(i)
  d.adoquin(u,2.803,2.334,5.728,0xd8d4c5,.165)
  b(u-1.156,.166,2.813,.081,.023,5.612,0xe7b845)
  b(u,.239,.234,1.498,.151,.184,0x34342e)
  d.estacionado(u,2.731,i===0?Math.PI:0,autosSoho[i],.188,i===4)
 }
 b(17.072,1.657,-3.329,10.746,5.281,1.532)
 const libre=plazaSoho(5)
 d.adoquin(libre,2.803,2.334,5.728,0xd8d4c5,.165)
 for(const s of [-1,1])b(libre+1.157*s,.169,2.795,.082,.029,5.629,0xf1bd46)
 b(libre,.239,.234,1.498,.151,.184,0x34342e)
 b(libre+1.252,.136,2.687,.171,.295,5.741,antracita)
 b(7.644,-.139,4.036,5.11,.589,3.718,0x6d8a42)
 for(const u of [5.075,10.208])b(u,.136,4.026,.144,.412,3.812,antracita)
 b(7.649,.14,5.921,5.271,.416,.154,antracita)
 for(const i of [-1,1])for(let j=0;j<8;j++)d.mata(7.476+.297*j,.249,3.991+i*.347,.518,j*.612,0x6d3543)
 d.tronco(4.917,4.187,5.845,.132,.155,8.26,0x928f83)
 d.adoquin(-.612,4.125,10.797,3.621,0x544f4d,.183)
 b(-.522,.151,2.241,10.929,.138,.236,antracita)
 for(let i=0;i<5;i++)d.mata(5.61+.41*i,.984,1.955,.822,.87*i,i%2?0x7c9049:0xc5af40)
}
// Calle 102. El volumen alto tiene dos vanos de balcones y dos alas
// retranqueadas. La derecha termina en dos terrazas a alturas diferentes.
// Cara posterior vista desde el balcón de la calle 103. En el centro
// quedan dos bandas de paños largos y las ranuras verticales. En los
// laterales cambian la altura del antepecho y el vidrio azul de las alas.
function reversoSoho(d,b){
 const lado=0x6887a3,aluminio=0xd9dcd8,bruma=0x435968
 function vano(t,u,y,v,w,h,c){
  t(u,y,v-.071,w+.184,h+.145,.172,aluminio)
  t(u,y,v-.162,w,h,.066,c)
  if(d.detalle){
   t(u,y,v-.214,.049,h,.063,metal)
   t(u,y-h*.5,v-.157,w+.176,.084,.266,blanco)
  }
 }
 function ala(t){
  vano(t,0,1.482,0,5.107,2.295,bruma)
  t(0,.093,-.39,5.376,.202,.856,blanco)
  t(0,.664,-.748,5.151,1.014,.115,0x41668c)
  t(0,1.188,-.754,5.313,.063,.076,aluminio)
  for(const s of [-1,1])t(s*2.646,1.498,-.394,.164,3.001,.858,blanco)
  if(d.detalle)for(let i=-1;i<=1;i++){
   t(i*1.284,.654,-.818,.036,1.011,.031,aluminio)
   t(i*1.301,1.535,-.207,.046,2.377,.054,aluminio)
  }
 }
 function centro(t){
  // Las bandas de los dos cuerpos tienen un desfase de nueve centímetros.
  for(const [u,v,e] of [[-9.17,-14.24,-3.495],[6.99,-14.24,.055]]){
   vano(t,u,1.419,v,4.746,2.176,bruma)
   t(u,.082,v-.328,5.069,.225,.757,blanco)
   t(u,.641,v-.626,4.939,.986,.081,0x62818f)
   t(u,1.16,v-.621,5.027,.058,.079,aluminio)
   if(d.detalle){
    for(const s of [-1,1]){
     t(u+s*2.442,1.456,v-.294,.139,2.952,.652,blanco)
     t(u+s*.848,.644,v-.682,.037,1.039,.042,metal)
     t(u+s*.786,1.422,v-.241,.046,2.194,.054,aluminio)
    }
   }
   vano(t,e,1.467,v,.854,1.853,marino)
   t(e+.894,2.064,v-.071,.313,.651,.176,cristal)
  }
 }
 for(let j=0;j<11;j++){
  const y=4.7+j*3
  d.planta('soho-reverso',0,y,0,0,1,centro)
  if(j<7)d.planta('soho-ala-azul',-17.431,y,-12.61,0,1,ala)
  if(j<9)d.planta('soho-ala-azul',16.901,y,-16.52,0,1,ala)
 }
 for(let j=0;j<4;j++){
  const y=27.324+2.915*j
  b(-13.022,y,-10.933,.118,1.267,1.22,marino)
  if(d.detalle)b(-13.083,y-.692,-10.933,.162,.084,1.368,blanco)
 }
 // Los ventanucos de ventilación se ven en pares sobre el testero claro.
 for(let j=0;j<7;j++){
  const y=6.328+3*j
  for(const t of [-9.233,-8.518])b(-22.174,y,t,.122,.548,.407,bruma)
  if(j%2)b(-22.183,y,-5.107,.112,.681,.631,cristal)
 }
 for(const [x,y,v,w] of [[-17.449,26.442,-12.471,9.135],[16.796,32.536,-16.485,10.09]]){
  d.cristalClaro(x,y,v,w,.817,.073,lado)
  b(x,y+.43,v,w+.062,.061,.081,aluminio)
  for(let k=-2;k<=2;k++)b(x+k*w*.232,y,v,.048,.831,.084,metal)
 }
 for(const x of [-12.264,-5.62,3.583,10.044])b(x,21.021,-14.346,.273,33.322,.392,blanco)
 b(-17.552,13.478,-12.852,9.289,.234,.911,marfil)
 b(-22.272,13.478,-7.812,.362,.228,9.512,marfil)
 b(-17.359,13.734,-13.099,9.343,.468,.079,azul)
 b(-22.379,13.734,-7.905,.064,.468,10.393,azul)
}

function soho(d){
 const {b,rotulo,gradas,seto,ventana}=base(d,...ejeSoho)
 function ala(u,v,w,f,p){
  const h=4.7+p*3
  const centro=p===11
  if(centro&&d.detalle){
   b(u,(h+7.033)*.5,v-f*.5-1.45,w,h-7.033,f)
   b(u,2.417,v-f*.5-5.869,w,9.232,f-8.842)
  }else b(u,h*.5-1,v-f*.5-1.45,w,h+2,f)
  b(u,h+.16,v-f*.5-.8,w+.05,.32,f+1.5,marfil)
  for(const s of [-1,1]){
   b(u+s*(w*.5-.42),h*.5+2.3,v-.74,.84,h-4.6,1.62)
   if(d.detalle)for(let i=0;i<p;i++){
    if(s>0&&(!centro||i))b(u+w*.5,6.16+i*3,v-6.8,.13,1.7,2.64,cristal)
   }
  }
  for(let i=0;i<p;i++){
   const y=centro?6.233+2.861*i:4.7+i*3
   b(u,y+.03,v-.7,w,.55,1.53)
   d.cristalClaro(u,y+.84,v,w-1.41,1.09,.064,i%3===1?0x6595be:azul)
   if(!d.detalle)continue
   d.planta('soho-balcon',u,y,v,0,w,balconSoho)
  }
  if(p<11&&(p!==9||!d.detalle))b(u,h+.84,v-.2,w-1,1,.064,azul)
 }
 ala(-17.45,-3.11,9.38,8.05,7)
 ala(-6.71,-.09,12.55,12.7,11)
 ala(5.61,0,12.08,12.79,11)
 ala(17.09,-2.62,10.77,12.47,5)
 ala(16.8,-9.94,10.2,5.13,9)
 reversoSoho(d,b)
 // El acceso y la jardinera quedan bajo la marquesina oscura.
 if(d.detalle){
  recibidorSoho(d,b)
  terrazaSoho(d,b)
  frenteSoho(d,b)
  b(-10.041,2.139,-.941,5.75,6.274,1.345,antracita)
  b(8.469,2.139,-.941,7.457,6.274,1.345,antracita)
  b(-1.239,5.117,-.921,11.898,2.405,1.315,antracita)
 }else{
  b(-.65,2,-.94,24.54,6,1.34,antracita)
  ventana(-1.79,2.32,-.25,7.97,3,marino,5)
 }
 b(-1.66,4,.71,13,.37,2.36,gris)
 for(const x of [-8,3.75])b(x,2.07,1.53,.39,4,.42)
 gradas(-1.58,.1,5.29,.996,6,gris)
 for(const x of [-4.05,-1.58,.89]){
  for(let i=0;i<=2;i++)b(x,1.48-i*.23,.24+i*.94,.046,.93,.046,metal)
  d.viga(x,1.94,.24,x,1.49,2.12,.033,metal)
 }
 rotulo(7.88,2.77,-.225,5.2,'SOHO 102','#e0ded2',400)
 rotulo(9.27,2.14,-.225,2.07,'49E-89','#e0ded2',400)
 seto(-9.54,1.78,7.25,.85);seto(5.651,1.79,8.187,.76)
 d.arbol(-16,3.92,8.38,'palma')
 d.arbol(-14.42,3.76,5.84,'palma')
 d.arbol(8.386,4.076,8.842,'palma')
 d.arbol(5.982,2.428,5.795,'palma')
 if(d.detalle)for(const x of [-9.03,-5.31]){
  b(x,5.201,.13,3.61,1.69,.11,antracita)
  for(let k=0;k<7;k++)b(x,4.514+k*.219,.21,3.59,.039,.065,0x747e80)
 }
}

// Frente a la calzada oriental de la 106. Arco, retranqueo, montantes
// y coronamiento son volúmenes distintos para conservar relieve lateral.
// El eje largo de la nave se desvía unos 16° del pórtico. El origen
// común fija la misma cota en el escalón y en los cuatro lados.
function naveTeresita(d){
 const {b}=base(d,-4061.4,-1264.3,-1.293)
 const cal=0xeceae5,piedra=0xaba9a3,alero=0xd8d7ce,humo=0x404343
 const eje=2.68,semi=10.02,perfil=Math.PI/2
 // Las caras traseras se cierran en chaflán, como en 751942757.
 b(2.69,5.15,-13.06,27.56,13.86,13.13,cal)
 b(2.6,5.15,-21.94,17.36,13.86,6.23,cal)
 b(13.35,5.14,-19.9,6.24,13.84,2.72,cal)
 for(const [x,z,w,a] of [[-8.58,-22.31,7.38,.82],[13.87,-23.16,6.45,-.64]]){
  d.caja(x+2.19*sin(a),5.155,z+2.19*cos(a),w,13.87,4.4,a,cal)
  for(const y of [7.1,10.22,12.14])d.caja(x,y,z,w+.15,.182,.29,a,alero)
 }
 d.caja(-8.24,5.13,-6.39,6.15,13.82,2.02,-.344,cal)
 b(.86,5.15,-5.95,17.72,13.86,2.76,cal)
 b(4.17,5.11,-4.32,10.86,13.8,1.95,cal)
 b(11.65,5.18,-4.91,9.65,13.83,3.87,cal)
 b(15.1,5.14,-2.22,3.47,13.79,1.97,cal)
 b(7.1,4.81,-2.54,6.51,12.71,2.9,cal)
 for(const y of [7.11,10.23,12.09]){
  b(2.6,y,-25.065,17.45,.171,.282,alero)
  b(15.1,y,-1.23,3.55,.181,.31,alero)
  b(11.75,y,-2.96,5,.182,.245,alero)
 }
 // Dos arcos con una faja ciega de separación y dos rejillas en alto.
 for(const [x,largo,v,n] of [[16.47,19.98,-11.27,1],[-11.09,13.1,-13.06,-1]]){
  for(const y of [7.11,10.23,12.14])
   b(x,y,v,.31,.19,largo+.12,alero)
  b(x,11.78,v,.42,.34,largo+.06,blanco)
  for(const z of n>0?[-5.24,-16.83]:[-9.6,-16.65]){
   const w=n>0?5.12:4.37
   d.ventanaArco(x+n*.108,3.57,z,w+.48,6.57,.37,blanco,perfil)
   d.ventanaArco(x+n*.221,3.38,z,w,6.39,.213,humo,perfil)
   b(x+n*.234,2.38,z,.24,4.07,w-.23,n>0&&z<-10?0x895138:0x636b69)
   b(x+n*.37,4.43,z,.12,.137,w-.07,piedra)
   b(x+n*.132,8.82,z,.112,1.98,w*.57,0x90999b)
   if(!d.detalle)continue
   b(x+n*.405,2.39,z,.066,4.03,.075,antracita)
   for(let k=-3;k<=3;k++)
    b(x+n*.39,5.31,z+k*w*.121,.088,1.75-.101*k*k,.092,piedra)
   for(let k=0;k<10;k++)b(x+n*.24,7.91+k*.196,z,.157,.069,w*.59,gris)
  }
 }
 // El remate curvo del costado se levanta sobre el peto.
 for(let k=-10;k<=10;k++){
  const h=sqrt(3.31**2-(k*.32)**2)*.63
  b(16.49,12.15+h*.5,-16.82+k*.32,.34,h,.328,blanco)
 }
 // Los dos faldones y la cumbrera comparten una malla por nivel de
 // detalle. Las juntas se dibujan de cerca sin cargar mapas de imagen.
 d.planta('santa-teresita-cubierta',eje,12,-12.54,0,1,c=>{
  const n=d.detalle?45:19,paso=semi/n
  for(const lado of [-1,1])for(let j=0;j<n;j++){
   const u=(j+.5)*paso,h=1.44-u*.115
   c(lado*u,h*.5,0,paso+.006,h,14.96,lado>0?0x726d66:0x414957)
  }
  c(0,1.442,0,.255,.115,15.12,antracita)
  for(const s of [-1,1]){
   c(s*semi,.32,0,.18,.18,15.11,piedra)
   c(0,.22,s*7.51,semi*2+.28,.36,.27,alero)
  }
 })
 if(d.detalle)for(let i=0;i<14;i++){
  const z=-5.2-i*1.129
  d.viga(eje,13.487,z,eje+semi,12.33,z,.053,0x4a4742)
  d.viga(eje,13.487,z,eje-semi,12.33,z,.037,0x717982)
 }
}
function teresita(d){
 naveTeresita(d)
 const {b,rotulo,gradas,seto}=base(d,-4061.4,-1264.3,-Math.PI/2)
 b(0,5.22,-3.24,17.55,14.38,2.99)
 b(0,11.73,-1.03,15.3,2.69,1.52)
 b(0,12.76,-.9,15.64,.26,1.68,gris)
 b(0,10.54,-.97,15.6,.14,1.53,gris)
 // Dos hojas y el travesaño de la vidriera.
 for(const s of [-1,1]){
  b(s*1.98,2.73,-1.68,3.17,4.45,.19,0x302925)
  b(s*6.26,4.05,-.84,2.84,9.15,1.68)
  b(s*6.42,6.86,.028,2.58,.126,.136,gris)
  b(s*8.64,5.55,-2.32,4.4,12.28,2.93)
  b(s*8.93,7.38,-.782,1.61,4.71,.105,0x707e87)
  b(s*8.93,4.93,-.74,1.85,.172,.27,blanco)
  b(s*8.93,4.11,-.76,1.42,.133,.171,antracita)
  if(d.detalle)for(const cara of [-1,1])for(let k=0;k<18;k++){
   const v=3.58+k*.34,y=Math.max(5.045,v),t=Math.min(9.71,v+1.57)
   d.viga(s*8.93+cara*(y-v-.785),y,-.704,s*8.93+cara*(t-v-.785),t,-.704,.031,metal)
  }
  for(let i=0;i<3;i++)b(s*9.14,6.58+i*2.14,-.86,3.45,.119,.2,gris)
 }
 // Los tramos horizontales de la vidriera siguen un semicírculo.
 for(let i=-18;i<=18;i++){
  const x=i*.26,h=4.81+sqrt(4.83**2-x*x)
  b(x,(h+10.46)*.5,-.75,.266,10.54-h,1.48)
  b(x,12.8+sqrt(5.09**2-x*x)*.35,-1.11,.266,sqrt(5.09**2-x*x)*.7,1.74)
  if(Math.abs(i)<=15)b(x,(4.9+h-.29)*.5,-1.66,.267,h-5.19,.16,marino)
 }
 if(d.detalle){
  // En el paño central la retícula y los pequeños motivos se
  // apoyan sobre el vidrio. La moldura acompaña al intradós.
  for(let i=0;i<24;i++){
   const a=i*Math.PI/24,t=(i+1)*Math.PI/24
   d.viga(4.82*cos(a),4.82+4.82*sin(a),-.036,
    4.82*cos(t),4.82+4.82*sin(t),-.036,.081,blanco)
  }
  for(const s of [-1,1]){
   d.viga(0,7.46,-1.47,s*.65,6.71,-1.47,.103,0xd6d4bd)
   for(let i=0;i<10;i++){
    const a=i*Math.PI/5,t=(i+1)*Math.PI/5
    d.viga(s*1.72+.55*cos(a),6.61+.81*sin(a),-1.46,
     s*1.72+.55*cos(t),6.61+.81*sin(t),-1.46,.068,0x888fa1)
   }
   b(s*4.11,2.51,-1.608,.47,.51,.25,gris)
  }
  for(let i=-5;i<=5;i++){
   const h=4.81+sqrt(4.83**2-(i*.72)**2)-.29
   b(i*.72,(4.85+h)*.5,-1.55,.056,h-4.85,.08,metal)
  }
  for(let i=0;i<7;i++){
   const y=4.93+i*.642
   b(0,y,-1.54,Math.min(8.06,sqrt(4.51**2-(y-4.81)**2)*2),.061,.07,metal)
  }
 }
 b(0,16.47,-1,.145,2.04,.195,gris)
 b(0,16.85,-1,1.21,.15,.195,gris)
 b(0,.04,-.54,16,1.37,3.62,gris)
 gradas(0,1.23,13.1,.72,6,gris)
 b(7.91,1.23,1.98,4.17,1.64,.51,0x464442)
 for(const [i,t] of ['PARROQUIA','SANTA TERESITA','DEL NIÑO JESÚS'].entries())
  rotulo(7.91,1.73-i*.456,2.255,3.84,t)
 for(const x of [-9.88,10.74]){
  seto(x,1.26,2,.64)
  d.arbol(x,2.41,7.7,'arbol')
 }
 d.farol(8.45,1.07)
}


// Los 93 cuerpos cartográficos no equivalen a 93
// apartamentos. Cada tupla representa una pieza de la planta existente.
// Centro, ancho y fondo en metros y ángulo del frente hacia la vía interna.
// Altura hasta la cubierta, color y niveles por pieza de villaQuintas.md.
const medidasQuintas={
 751946923:[10.042,0xf3f1ea,3], 751946924:[7.781,0xf3f1ea,2], 751946926:[7.339,0xf3f1ea,2],
 751946927:[7.255,0xf3f1ea,2], 751946928:[7.851,0xf3f1ea,2], 751946929:[7.302,0xf3f1ea,2],
 751946930:[7.053,0xf3f1ea,2], 751946931:[10.042,0xf3f1ea,3], 751946932:[7.027,0xf3f1ea,2],
 751946933:[7.599,0xf3f1ea,2], 751946934:[7.287,0xf3f1ea,2], 751946935:[7.807,0xf3f1ea,2],
 751946936:[7.138,0xf3f1ea,2], 751946937:[9.993,0xeceae6,3], 751946938:[7.755,0xf3f1ea,2],
 751946939:[7.625,0xf3f1ea,2], 751946940:[9.993,0xeceae6,3], 751946941:[7.235,0xf3f1ea,2],
 751946942:[10.042,0xf3f1ea,3], 751946943:[7.851,0xf3f1ea,2], 751946944:[10.042,0xf3f1ea,3],
 751946945:[7.232,0xf3f1ea,2], 751946946:[9.993,0xeceae6,3], 751946947:[9.993,0xeceae6,3],
 751946948:[7.349,0xf3f1ea,2], 751946949:[7.391,0xf3f1ea,2], 751946950:[7.209,0xf3f1ea,2],
 751946951:[9.993,0xeceae6,3], 751946952:[7.255,0xf3f1ea,2], 751946953:[7.495,0xf3f1ea,2],
 751946954:[7.232,0xf3f1ea,2], 751946955:[10.042,0xf3f1ea,3], 751946956:[9.993,0xeceae6,3],
 753677980:[9.993,0xeceae6,3], 753677982:[7.851,0xf3f1ea,2], 707252865:[4.65,0xf7f4e9,1],
 751913399:[7.184,0xf3f1ea,2], 751913400:[7.261,0xf3f1ea,2], 751913401:[7.208,0xf3f1ea,2],
 751913402:[9.686,0xf3f1ea,3], 751913403:[7.043,0xf3f1ea,2], 751913404:[6.95,0xf3f1ea,2],
 751913405:[6.973,0xf3f1ea,2], 751913406:[7.279,0xf3f1ea,2], 751913407:[10.042,0xf3f1ea,3],
 751913408:[9.686,0xf3f1ea,3], 751913409:[9.819,0xf3f1ea,3], 751913410:[9.553,0xf3f1ea,3],
 751913411:[6.926,0xf3f1ea,2], 751913412:[7.396,0xf3f1ea,2], 751913413:[9.993,0xeceae6,3],
 751913414:[9.993,0xeceae6,3], 751913415:[7.02,0xe5ddd0,2], 751913416:[7.184,0xe5ddd0,2],
 751913417:[9.857,0xe5ddd0,3], 751913418:[9.819,0xe5ddd0,3], 751913419:[9.819,0xe5ddd0,3],
 751913420:[7.443,0xf3f1ea,2], 751913421:[10.042,0xf3f1ea,3], 751913422:[7.339,0xf3f1ea,2],
 751913423:[7.495,0xf3f1ea,2], 751913424:[7.325,0xf3f1ea,2], 751913425:[9.781,0xf3f1ea,3],
 751913426:[7.851,0xf3f1ea,2], 751913427:[7.819,0xf3f1ea,2], 751913428:[7.607,0xf3f1ea,2],
 751913429:[9.952,0xf3f1ea,3], 751913430:[7.851,0xf3f1ea,2], 751913431:[7.851,0xf3f1ea,2],
 751913432:[7.851,0xf3f1ea,2], 751913433:[7.851,0xf3f1ea,2], 751913434:[7.851,0xf3f1ea,2],
 751946920:[6.975,0xf3f1ea,2], 751946921:[7.851,0xf3f1ea,2], 751946922:[7.851,0xf3f1ea,2],
 751946959:[9.993,0xeceae6,3], 751946960:[7.325,0xf3f1ea,2], 751946961:[7.105,0xf3f1ea,2],
 751946962:[7.208,0xf3f1ea,2], 751946963:[7.067,0xf3f1ea,2], 751946964:[7.373,0xf3f1ea,2],
 751946965:[7.043,0xf3f1ea,2], 751946966:[6.975,0xf3f1ea,2], 751946967:[7.067,0xf3f1ea,2],
 751946968:[6.926,0xf3f1ea,2], 751946969:[7.184,0xf3f1ea,2], 753677981:[9.993,0xeceae6,3],
 707252866:[3.33,0xf3f1ea,1], 707252867:[7.851,0xf3f1ea,2], 751899918:[9.762,0xf3f1ea,3],
 751899919:[9.819,0xf3f1ea,3], 751899920:[9.591,0xf3f1ea,3], 751899921:[7.537,0xf3f1ea,2],
}
const piezas=[
 [-4204.1,-1282.9,7.1,7.8,1.7],[-4201.1,-1290.6,7.8,6,1.7],[-4206.6,-1307.9,6.2,4.3,1.7],
 [-4209,-1320.5,4.4,4.8,1.7],[-4207.5,-1314.7,7.5,10.4,1.7],[-4143.4,-1320.1,4.6,6,3.262],
 [-4147.6,-1318.2,4,3.2,3.262],[-4153.4,-1318.9,7.1,5.8,3.262],[-4159.4,-1317,4.7,3.1,3.262],
 [-4166.4,-1317.4,8.9,5.3,3.262],[-4173.3,-1315,4.9,4.1,3.262],[-4180.3,-1315.3,8.5,6.1,3.262],
 [-4186.4,-1312.8,3.9,5.1,3.262],[-4140.8,-1310.2,10.2,6.5,0.12],[-4124.7,-1311.9,7.1,5.9,0.12],
 [-4132.4,-1313.4,6.5,5.4,0.12],[-4151.3,-1308.3,10.4,7.8,0.12],[-4159.5,-1309.5,5.3,3.9,0.12],
 [-4165.7,-1306.4,7.4,6.4,0.12],[-4173.2,-1306.3,7,7.4,0.12],[-4180.1,-1304.8,6.7,6,0.12],
 [-4185.9,-1306,4.3,5.3,0.12],[-4143.9,-1291,10.9,6.3,3.262],[-4132.4,-1292.3,11.4,6.8,3.262],
 [-4113.1,-1298.4,4.8,7.1,1.67],[-4156,-1290.3,12.6,4.5,3.262],[-4165.3,-1287.4,5.8,3.8,3.262],
 [-4173.9,-1286.6,11,6.8,3.262],[-4111.8,-1291.5,4.4,5.7,1.67],[-4112.7,-1286.2,5.6,4.9,1.67],
 [-4111.3,-1281.2,4.3,7.2,1.67],[-4122.3,-1284.9,7.2,5.5,0.12],[-4131.6,-1284,10.9,7.1,0.12],
 [-4143.5,-1280.7,11.4,7,0.12],[-4203.3,-1299.9,7.5,9,1.67],[-4104.9,-1263.8,7.7,9.6,-1.45],
 [-4151.8,-1209.6,4.1,4,0.12],[-4143.2,-1210,5.1,4,0.12],[-4147.7,-1209,4.2,5.3,0.12],
 [-4155.9,-1208.2,4.6,6.5,0.12],[-4099.7,-1225,3.5,5.6,3.245],[-4115.7,-1213.6,3.1,3.6,0.12],
 [-4100.7,-1215.5,3.2,3.9,0.12],[-4104.4,-1214.5,4.5,5.6,0.12],[-4110.3,-1212.8,7.8,5.8,0.12],
 [-4122,-1207.7,4.6,5.9,-1.45],[-4120.9,-1213.5,5.3,5.3,-1.45],[-4123.3,-1217.9,3.9,6.1,-1.45],
 [-4122.4,-1221.5,3,3.7,-1.45],[-4124.1,-1225.4,5,6.2,-1.45],[-4103.8,-1223,5.2,4.2,3.245],
 [-4110.7,-1223.6,8.4,5.9,3.245],[-4112.2,-1241.3,3.4,6.3,0.12],[-4115.5,-1240.5,4.1,7.7,0.12],
 [-4119.8,-1240.4,5.5,7.8,0.12],[-4124.6,-1240.3,5.3,7.8,0.12],[-4129.3,-1240.2,5.3,7.8,0.12],
 [-4117.1,-1253.1,5.2,7.8,3.245],[-4127.3,-1253.7,6.7,10.8,3.245],[-4145.8,-1249.5,6.2,4.3,1.69],
 [-4156.7,-1248.9,7.1,4.9,-1.45],[-4145.5,-1242.7,4.7,6.3,1.69],[-4155.3,-1241.9,5.1,6.1,-1.45],
 [-4145.2,-1236,7,7.4,1.69],[-4155,-1234.8,6.8,6.4,-1.45],[-4145.8,-1228.3,5.9,6.2,1.69],
 [-4154.9,-1227.4,6,8,-1.45],[-4145,-1219.9,9.1,6.5,1.69],[-4153.2,-1219,9.5,8,-1.45],
 [-4176.3,-1222,10.4,12.1,1.93],[-4179,-1233.1,11.4,12.9,1.93],[-4185.4,-1245.7,10.4,12.2,1.93],
 [-4118.6,-1258.6,3.4,2.9,3.245],[-4195.3,-1272.5,10.1,8.3,2],[-4189.5,-1262.9,10.5,7.7,2],
 [-4168.3,-1278.1,11.4,7,0.12],[-4115.6,-1266.8,4.7,4.4,3.245],[-4119.9,-1264.7,4,3.4,3.245],
 [-4124.2,-1265.3,4.2,3.9,3.245],[-4128.2,-1263.8,3.6,3.9,3.245],[-4132.6,-1264.3,4.9,5.6,3.245],
 [-4144.3,-1262.4,3.5,5,3.245],[-4149,-1261,5.7,2.9,3.245],[-4153.9,-1261.7,3.6,5,3.245],
 [-4157.1,-1260,3,3.6,3.245],[-4160.9,-1260.6,4.1,5.4,3.245],[-4155.8,-1279.4,11.4,7,0.12],
 [-4085.7,-1300.4,4.8,6.3,2.63],[-4094.2,-1301.7,8.8,11,2.63],[-4092.5,-1211.4,5,6.5,-1.57],
 [-4094.2,-1217.3,5.3,6.1,-1.57],[-4093.8,-1222.2,4.1,6.8,-1.57],[-4093.8,-1229.2,5.6,7,-1.57],
]
const altos=new Set([0,7,13,16,18,20,22,23,27,31,32,33,39,44,45,46,47,54,55,56,58,62,66,75,86,89,90,91])
// Planta local de los dos vasos. Ancla OSM 1244655641 y contorno interior
// ajustado a la foto 15 de U4451930. El giro del lienzo lleva (x,z) a (z,-x).
const grande=[[-.267,6.124],[3.59,4.84],[3.414,-2.18],[-.272,-6.05],[-3.786,-5.677],[-3.615,-4.206],
 [-3.988,-4.017],[-4.304,-3.775],[-4.481,-3.619],[-4.6,-3.415],[-4.635,-3.19],[-4.628,-2.89],
 [-4.581,-2.651],[-4.491,-2.402],[-4.335,-2.16],[-4.106,-1.868],[-3.866,-1.721],[-3.626,-1.621],
 [-3.262,-1.552],[-3.134,-.292],[-2.272,-.418],[-.608,1.106]]
const chico=Array.from({length:56},(_,i)=>{
 const a=-i*Math.PI/28
 return [-2.647+1.698*cos(a),2.267+1.698*sin(a)]
})
const vasos=[grande,chico]
const cerrarVaso=(g,m)=>{
 g.moveTo(...m[0])
 for(let i=1;i<m.length;i++)g.lineTo(...m[i])
 g.closePath()
}

function terrazaQuintas(g,w,h){
 g.save()
 g.scale(w/15,h/9.7)
 g.translate(7.5,4.85)
 g.rotate(-Math.PI/2)
 g.fillStyle='#915e49'
 g.fillRect(-4.85,-7.5,9.7,15)
 // Tabletas de gres, juntas lavadas y cambio de tono al pie de la baranda.
 const tonos=['#ad7c61','#ae7b5f','#b47e60','#b18166','#a47156','#ab7c63']
 for(let j=-18;j<18;j++)for(let i=-12;i<12;i++){
  g.fillStyle=tonos[(i*i+j*j+Math.abs(j*17+i*23))%tonos.length]
  g.fillRect(.457*i,.457*j,.442,.442)
 }
 const sombra=g.createLinearGradient(-4.71,0,-3.82,0)
 sombra.addColorStop(0,'rgba(35,36,40,.57)')
 sombra.addColorStop(1,'rgba(35,36,40,0)')
 g.fillStyle=sombra;g.fillRect(-4.85,-7.5,1.12,15)
 g.beginPath()
 for(const m of vasos)cerrarVaso(g,m)
 g.strokeStyle='rgba(68,53,48,.43)';g.lineWidth=.536;g.stroke()
 g.strokeStyle='#e8e0cb';g.lineWidth=.461;g.stroke()
 g.clip()
 const agua=g.createLinearGradient(-3.95,2.3,1.57,-3.1)
 agua.addColorStop(0,'#6dc5dd')
 agua.addColorStop(.31,'#1994b9')
 agua.addColorStop(1,'#137ba5')
 g.fillStyle=agua;g.fillRect(-4.85,-7.5,9.7,15)
 g.strokeStyle='#1e688d';g.lineWidth=.148;g.stroke()
 g.strokeStyle='#70c4d1';g.lineWidth=.034;g.stroke()
 g.beginPath()
 for(let n=-41;n<=41;n++){
  const l=n*.157
  g.moveTo(l,-6.1);g.lineTo(l,6.21)
  g.moveTo(-4.85,l);g.lineTo(4.85,l)
 }
 g.lineWidth=.012;g.strokeStyle='rgba(235,255,255,.29)';g.stroke()
 // Tres peldaños redondeados sumergidos. El recorte conserva la junta blanca.
 for(let j=0;j<3;j++){
  g.beginPath()
  g.moveTo(-3.64+j*.186,-4.37)
  g.quadraticCurveTo(-3.47+j*.17,-2.87,-3.25+j*.163,-1.45)
  g.lineTo(-4.91,-1.45);g.lineTo(-4.91,-4.37);g.closePath()
  g.fillStyle='rgba(95,197,211,.24)';g.fill()
  g.strokeStyle='#245b7b';g.lineWidth=.034;g.stroke()
 }
 g.restore()
}

function recreoQuintas(d){
 // El extremo largo del lienzo sigue el eje Z. La terraza cubre el
 // relleno genérico del vaso sin alterar las vías ni el terreno.
 const {b}=base(d,-4101.45,-1249,-Math.PI/2)
 b(0,-.195,0,15,.81,9.7,0x965538)
 if(d.detalle)d.losa(0,.221,0,15,9.7,terrazaQuintas,true)
 else{
  b(1.76,.215,-1.91,8.42,.061,3.88,0x2dabc4)
  d.caja(-3.1,.222,.52,6.39,.078,3.82,-.56,0x3ebace)
  d.tronco(2.267,.216,2.647,1.698,1.698,.081,0x78d9df)
 }
 // El eje de cada albardilla va por fuera de la línea mojada.
 if(d.detalle){
  for(const m of vasos)for(let i=0;i<m.length;i++){
   const [x,z]=m[i],[u,v]=m[(i+1)%m.length],dx=u-x,dz=v-z,w=Math.hypot(dx,dz)
   const k=.106/w,a=Math.atan2(dx,dz)
   const n=m===chico?1:Math.max(1,Math.round(w/.468))
   for(let j=0;j<n;j++){
    const t=(j+.5)/n,c=[0xefe8d9,0xeeeade,0xeae5d4,0xf3eddc][(i+j)%4]
    d.caja(z+t*dz+k*dx,.229,-x-t*dx+k*dz,w/n+(n===1?.024:-.006),.029,.212,a,c)
   }
  }
 }
 // La cancha azul y la marca roja asoman entre los árboles de la 106.
 const cancha=base(d,-4095.1,-1283,-.28).b
 cancha(0,-.248,0,8.4,.93,14.6,0x396596)
 if(d.detalle){
  for(const s of [-1,1]){
   cancha(s*3.88,.225,0,.06,.017,13.96)
   cancha(0,.225,s*6.95,7.76,.017,.063)
   cancha(0,.228,s*5.47,2.85,.021,2.84,0xa64b46)
   d.tronco(0,.227,s*4.06,1.06,1.06,.035,blanco)
   d.tronco(0,.236,s*4.06,1,1,.035,0xa64b46)
  }
  d.tronco(0,.231,0,.92,.92,.041,blanco)
  d.tronco(0,.238,0,.86,.86,.041,0xa64b46)
  cancha(0,.252,0,7.76,.022,.055)
 }
 for(const [x,z,h] of [[-4091.9,-1267,6.4],[-4103.3,-1273.5,5.7],[-4095,-1293.3,6.9]]){
  d.orientar(x,z);d.arbol(0,0,h,'arbol')
 }
}

const tejasQuintas=[0xb0573d,0x9b4933,0xb15a40,0xa34c36]
function quintas(d){
 recreoQuintas(d)
 zonasQuintas(d)
 const rosa=0xd6a277,rosado=0xd29268
 piezas.forEach(([x,z,w,f,a],i)=>{
  if(mejorarQuintas(d,x,z,w,f,a,i))return
  // La garita del costado oriental de la puerta tiene su propia planta.
  const {b}=base(d,x,z,a),v=f*.5,t=i%3===0?rosado:rosa
  if(i===87){
   b(0,.66,0,w,4.79,f,marfil)
   b(0,1.72,v,w*.7,1.29,.1,cristal)
   b(w*.5,1.72,0,.14,1.29,f*.74,cristal)
   b(0,3.18,0,w+.36,.3,f+.48,terracota)
   return
  }
  // La hilera junto a la piscina mira hacia la calle privada.
  // Ventanas corridas hacia el frente y aleros claros bajo la teja.
  const borde=i>=52&&i<=56
  const teja=tejasQuintas[i%4]
  b(0,2,0,w,8,f,borde?0xe5ddd0:blanco)
  b(w*.192,4.59,v,w*.556,3.06,1.05,t)
  b(0,6.13,0,w+.23,.21,f+.61)
  if(altos.has(i))d.tejado(0,6.221,0,w+.32,.57,f+.69,teja)
  else tejaQuintas(d,x,z,a,i,w+.32,f+.69,0,6.221,Math.min(1.63,w*.235,f*.26),teja)
  b(w*.192,4.63,v+.533,w*(borde ? .48:.238),1.34,.115,borde?marino:cristal)
  b(-w*.29,4.4,v,w*.282,2.35,.1,marino)
  b(-w*.265,3.32,v+.39,w*.45,.75,.66,marfil)
  b(-w*.23,1.45,v+.04,.94,2.37,.14,0x734731)
  b(w*.204,1.65,v+.03,w*.419,1.56,.15,i%4?cristal:marino)
  if(altos.has(i)){
   b(0,7.35,-f*.108,w*.98,2.57,f*.7,marfil)
   b(0,8.72,-f*.108,w+.12,.21,f*.76)
   tejaQuintas(d,x,z,a,i,w+.265,f*.79,-f*.108,8.812,Math.min(1.23,w*.19),teja)
   b(.03,7.45,f*.24,w*.51,1.34,.115,cristal)
  }
  if(!d.detalle)return
  if(borde){
   d.perfiles(w*.192,4.63,v+.617,w*.48,1.36,.065,5,false,blanco)
   b(w*.192,4.68,v+.637,w*.48,.067,.073)
   b(-w*.37,4.391,v+.039,w*.045,2.36,.113)
   b(-w*.225,4.391,v+.039,w*.042,2.36,.113)
   b(w*.192,5.39,v+.644,w*.49,.184,.215)
   if(altos.has(i))d.perfiles(.03,7.45,f*.24+.086,w*.51,1.38,.073,5,false,blanco)
  }else b(w*.192,4.63,v+.617,.06,1.35,.045)
  b(w*.204,1.65,v+.13,.072,1.59,.068)
  b(w*.204,1.65,v+.13,w*.421,.072,.07)
  b(-w*.26,3.44,v+.732,w*.437,.082,.036,antracita)
  b(0,.045,v+.48,w,.56,1.13,terracota)
  b(-w*.24,.003,v+1.21,1.47,.33,.37,terracota)
  b(-w*.43,1.58,v+.53,.17,2.76,.17)
  b(w*.192,6.068,v+.388,w*.602,.18,.79)
  // Faldones y canalones del saliente.
  if(borde)d.tejado(w*.192,6.21,v+.284,w*.614,.72,1.15,teja)
  else{
   for(let k=0;k<4;k++)b(w*.192,6.245+k*.15,v+.26,w*(.57-k*.14),.167,1.11,t)
   for(const s of [-1,1])
    d.viga(w*.192,6.88,v+.854,w*(.192+.302*s),6.158,v+.854,.095,terracota)
  }
  if(i%2===0){
   d.esfera(w*.23,.52,v+.97,w*.21,.33,.28,i%4?0x44682d:0x56783e)
   if(i%4===0)d.arbol(w*.33,v+1.19,3.28,'palma')
  }
 })
 const {b,rotulo,gradas,seto}=base(d,-4101.51,-1312.89,2.66)
 // Tanto la portería como el ancho del acceso siguen la boca de la vía
 // de servicio. La placa se coloca junto al tramo peatonal.
 for(const u of [-4.1,4.1]){
  b(u,.97,-.34,.64,4.33,.89,marfil)
  b(u,3.29,-.33,.81,.24,1.18,terracota)
  seto(u*1.61,.09,4.17,.51)
 }
 b(0,3.62,-.52,9.45,.61,2.65,rosa)
 b(0,3.98,-.52,9.78,.22,2.87,terracota)
 b(0,3.28,.84,7.7,.94,.176,0x6d4942)
 rotulo(0,3.29,.96,7.36,'QUINTAS DE BELLAVISTA')
 for(const u of [-6.38,6.38])d.arbol(u,-1.19,5.4,'palma')
 for(const p of [-3.73,-2.23,0,2.23,3.73])b(p,1.41,-.02,.09,2.89,.123,antracita)
 for(const y of [.31,1.56,2.52])b(0,y,-.02,7.58,.065,.11,antracita)
 if(d.detalle)for(let j=0;j<28;j++)b(-3.62+j*.267,1.39,-.02,.036,2.41,.052,antracita)
 gradas(-5.32,.09,1.26,.45,3,marfil)
}

// Gran Logia. El eje de la reja y de la vidriera queda desplazado a la
// izquierda del centro del bloque. La columnata está entre ésta y el ala baja.
function logia(d){
 const {b,rotulo,ventana,gradas,seto}=base(d,-3847.27,-1255.72,-.421)
 const caliza=0xe3dccc,bronce=0xad9565
 b(-12.72,5.07,-10.23,12.42,13.87,20.42)
 b(-9.32,12.93,-10.55,5.54,2.51,20.91)
 b(10.74,3.94,-11.52,21.27,11.57,18.02)
 b(14.48,6.03,-1.78,13.26,7.07,2.92)
 b(-2.78,2.98,-11.57,7.52,9.6,16.62,marino)
 b(-12.72,11.92,-.14,12.74,.39,.47,marfil)
 b(-9.3,14.19,-.15,5.8,.22,.4,caliza)
 for(const y of [2.83,3.17,10.43])b(-12.72,y,.065,12.51,.142,.28,marfil)
 ventana(-15.16,6.77,.087,3.16,6.63,marino,3)
 for(const i of [-3,-2,-1,0,1,2,3])b(-15.16,6.77+i*.97,.17,3.25,.075,.11,metal)
 // Compás y escuadra sobre el pretil escalonado.
 for(const s of [-1,1]){
  d.viga(-9.34,13.48,.136,-9.34+s*.94,12.01,.136,.073,metal)
  d.viga(-9.34,12.11,.17,-9.34+s*1.15,12.97,.17,.087,gris)
 }
 for(const u of [3.17,6.42]){
  d.tronco(u,4.97,-.23,.39,.39,7.79,blanco)
  for(const y of [1.03,5.1,8.62,8.86])d.tronco(u,y,-.23,.49,.49,.18,marfil)
  b(u,8.98,-.23,1.17,.27,1.17,caliza)
 }
 b(4.79,9.64,-1.21,7.41,1.13,4.04)
 b(14.4,9.62,-1.63,13.94,.8,3.76)
 for(let i=0;i<3;i++){
  b(14.42,8.91+i*.179,-.027,13.97,.124,.38,marfil)
  b(4.75,9.15+i*.188,.853,7.55,.118,.31,marfil)
 }
 for(const x of [10.18,12.47,17.35,19.64]){
  ventana(x,7.05,-.282,1.91,1.83,marino,3)
  b(x,7.28,-.19,1.94,.079,.1,metal)
  b(x,2.56,-.286,1.99,1.9,.17,cristal)
 }
 // Lucernario azul curvo. Las teselas se modelan en vez de desplegar una foto.
 for(let i=-13;i<=13;i++){
  const x=i*.28,h=sqrt(3.795**2-x*x)*.85
  b(x-2.76,7.68+h*.5,-1.88,.29,h+.11,3.51,Math.abs(i)>9?0x18356d:0x2f68a4)
  if(d.detalle&&i%6===0)b(x-2.76,7.68+h*.5,-.087,.081,h+.1,.141,metal)
 }
 const tonos=[0x254d70,0x97464a,0x995539,0x335779,0xb98f42,0xc6bb83,0x18374c]
 for(let i=-3;i<=3;i++){
  b(i*1.08-2.78,4.45,-.33,.078,6.63,.11,metal)
  if(d.detalle)for(let j=0;j<6;j++)
   b(i*1.08-2.78,7.27-j*.77,-.45,1.05,.75,.13,tonos[(Math.abs(i)*j+2*j+3)%7])
 }
 for(let j=0;j<7;j++)b(-2.78,7.68-j*.775,-.244,7.43,.067,.11,metal)
 b(-2.78,1.95,-.77,4.95,3.6,.27,marino)
 gradas(-2.78,1.82,8.94,.56,4,caliza)
 // Cerramiento calado, con una arquería de paso y columnas de sillar.
 for(const s of [-1,1]){
  b(-2.78+s*2.16,1.73,2.18,.46,3.56,.65)
  for(let i=0;i<4;i++){
   const u=-2.78+s*(4.55+4.13*i)
   b(u,0,2.18,4.16,2.45,.44,caliza)
   b(u,2.94,2.18,4.15,.22,.54)
   b(u+s*1.98,1.28,2.19,.43,3.48,.6)
   b(u+s*1.98,3.14,2.19,.58,.23,.69)
   if(d.detalle)for(const h of [-1,1])for(let j=-1;j<=1;j++)
    d.viga(u+j*1.09-h*.55,1.23,2.18,u+j*1.09+h*.55,2.86,2.18,.109,blanco)
  }
 }
 if(d.detalle)for(let i=0;i<=16;i++){
  const p=Math.PI*i/17,q=Math.PI*(i+1)/17
  d.viga(-2.78+2.16*cos(p),3.44+1.78*sin(p),2.18,-2.78+2.16*cos(q),3.44+1.78*sin(q),2.18,.224,blanco)
 }
 for(let i=0;i<=17;i++)b(-4.67+i*.223,1.94,2.23,.054,2.99,.078,antracita)
 for(const y of [.64,2.5,3.44])b(-2.78,y,2.23,4.19,.105,.105,antracita)
 for(const u of [-10.91,4.93])seto(u,3.36,4.12,.45)
 b(-6.71,1.38,2.5,3.28,1.08,.24,0x595148)
 rotulo(-6.71,1.56,2.638,3.08,'GRAN LOGIA')
 rotulo(-6.71,1.14,2.638,2.93,'NACIONAL DE COLOMBIA')
}


// Lanzerotti 2. Acabados de las perspectivas de ALB. Se dibujan el
// travertino y el mosaico en metros locales, sin cargar material externo.
function mosaicoALB(g,w,h){
 g.save();g.scale(w/10,h/13)
 g.fillStyle='#bca68b';g.fillRect(0,0,10,13)
 const piedra=['#dccab2','#e6d3bb','#e4ceb0','#d7c4ae','#e2cdb6']
 for(let i=0;i<20;i++)for(let j=0;j<26;j++){
  g.fillStyle=piedra[(i*7+j*3+i*j+j*j)%5]
  g.fillRect(i*.5+.004,j*.5+.004,.49,.49)
 }
 // Esquinas redondeadas. La franja clara queda fuera del agua.
 const borde=(r)=>{
  g.beginPath()
  g.moveTo(5.2,2.35-r);g.lineTo(8.62,2.35-r)
  g.quadraticCurveTo(8.62+r,2.35-r,8.62+r,2.35)
  g.lineTo(8.62+r,8.09);g.quadraticCurveTo(8.62+r,8.09+r,8.62,8.09+r)
  g.lineTo(5.2,8.09+r);g.quadraticCurveTo(5.2-r,8.09+r,5.2-r,8.09)
  g.lineTo(5.2-r,2.35);g.quadraticCurveTo(5.2-r,2.35-r,5.2,2.35-r);g.closePath()
 }
 borde(.76);g.clip()
 g.fillStyle='#e3e7ec';g.fillRect(4,1,6,8)
 for(let i=0;i<56;i++)for(let j=0;j<82;j++){
  if(i>14&&i<42&&j>16&&j<61)continue
  g.fillStyle=['#87a8ce','#7098c2','#abcded','#95b5ce'][(i*i+i*j+3*j)%4]
  g.fillRect(4+.1*i,1+.1*j,.09,.09)
 }
 borde(.43);g.clip()
 const agua=g.createLinearGradient(4.8,1.92,9.05,8.52)
 agua.addColorStop(0,'#328494');agua.addColorStop(.65,'#52a2ae');agua.addColorStop(1,'#5396b7')
 g.fillStyle=agua;g.fillRect(4,1,6,8)
 g.lineWidth=.021;g.strokeStyle='#ffffff2b';g.beginPath()
 for(let i=0;i<51;i++){
  g.moveTo(4+i*.147,1);g.lineTo(4+i*.147,9)
  g.moveTo(4,1+i*.147);g.lineTo(10,1+i*.147)
 }
 g.stroke()
 borde(.43);g.lineWidth=.19;g.strokeStyle='#2b5c71';g.stroke()
 g.restore()
}

function terrazaALB(d,b){
 const y=36.31,teca=0x926951
 b(.8,y-.22,-10.25,10,.42,13,marfil)
 if(d.detalle)d.losa(.8,y,-10.25,10,13,mosaicoALB,true)
 else b(2.71,y+.01,-11.53,4.27,.056,6.6,0x528b9a)
 const vidrio=(x,z,w,f)=>{
  d.cristalClaro(x,y+.56,z,w,1.07,f,0x3a9990)
  b(x,y+1.113,z,Math.max(.055,w),.051,Math.max(.055,f),metal)
  if(!d.detalle)return
  const n=Math.ceil(Math.max(w,f)/1.6)
  for(let i=0;i<n;i++)b(x+w*(i/n-.5),y+.544,z+f*(i/n-.5),.031,1.084,.031,metal)
 }
 vidrio(.8,-16.74,10,.028);vidrio(.8,-3.76,10,.028)
 for(const x of [-4.19,5.79])vidrio(x,-10.25,.028,13)
 b(-4.32,y+2.68,-12.4,.19,.29,8.84)
 for(const z of [-16.5,-8.21])b(-4.32,y+1.32,z,.17,2.64,.15)
 for(const x of [-1.7,-3.29])b(x,y+2.71,-12.4,.183,.19,8.84)
 for(let i=0;i<15;i++)b(-3.01,y+2.68,-16.58+i*.61,2.6,.12,.096)
 const U=-1.28,V=-14.46
 d.tronco(U,y+1.25,V,.037,.037,2.5,teca)
 d.tronco(U,y+2.34,V,1.62,.03,.32,0xa02229)
 if(!d.detalle)return
 d.tronco(U,y+.737,V,.753,.753,.092,teca)
 for(let j=0;j<8;j++){
  const a=j*Math.PI/4
  d.viga(U,y+1.94,V,U+1.45*sin(a),y+2.2,V+1.45*cos(a),.019,teca)
  if(j%2)continue
  const u=sin(a),v=cos(a)
  d.caja(U+u,y+.46,V+v,.54,.072,.52,a,teca)
  for(const s of [-1,1])d.caja(U+u+s*v*.2,y+.243,V+v-s*u*.2,.061,.47,.41,a,teca)
  for(let i=-3;i<=3;i++)d.caja(U+u*1.236+i*v*.074,y+.741,V+v*1.236-u*i*.074,.038,.56,.042,a,teca)
 }
 for(const x of [2.99,4.49]){
  b(x,y+.29,-6.14,.95,.12,2.29,teca)
  b(x,y+.447,-6.55,.925,.194,1.51,blanco)
  for(let j=0;j<9;j++)b(x,y+.47+.055*j,-5.78+.078*j,.921,.192,.101,blanco)
  for(const z of [-6.97,-5.26])b(x,y+.146,z,.86,.292,.132,teca)
 }
}

function recepcionALB(d,b,rotulo){
 b(.56,.21,-1.12,6.011,.585,4.71,0xe8d7b6)
 d.cieloRaso(.62,3.82,-1.02,6.18,.242,4.54,blanco)
 b(.58,2.07,-3.12,6.06,3.45,.167,marfil)
 for(const u of [-2.345,3.473])b(u,2.061,-1.068,.31,3.38,4.04,marfil)
 d.cristalClaro(.58,2.085,1.004,5.59,3.26,.051,0x93bebe)
 for(const x of [-2.24,-.46,.59,1.64,3.4])b(x,2.066,1.045,.057,3.3,.086,metal)
 b(-1.04,1.023,-1.34,2.154,1.037,.66,0x493732)
 b(-1.04,.599,-1.003,2.1,.052,.031,metal)
 b(-1.04,1.501,-1.003,2.1,.027,.031,metal)
 b(-1.04,1.589,-1.34,2.274,.088,.724,marfil)
 if(!d.detalle)return
 for(const x of [.48,.69])b(x,1.632,1.115,.031,.484,.047,metal)
 d.bajoMarquesina(-.38,2.07,-2.975,3.79,3.27,.206,0xf3e8d2)
 rotulo(-1.08,2.805,-2.862,1.973,'Lanzerotti 2','#867c71')
 d.tronco(2.827,2.06,-.514,.277,.277,3.25,0x4b382e)
 for(const y of [.71,1.34,2.08,2.82,3.48])d.tronco(2.827,y,-.514,.279,.279,.011,0xad9f92)
 b(2.385,.667,-2.653,.997,.311,.536,marfil)
 b(2.385,.853,-2.653,.806,.075,.367,0x637875)
 for(let i=0;i<22;i++)b(2.718,1+i*.113,-2.893,.97,.108,.12+.017*sin(i*3),[0xa29075,0x958267,0x837663][i%3])
 d.tronco(.16,.717,-2.44,.143,.097,.422,0xd1c5b3)
 d.tronco(.16,1.483,-2.44,.027,.024,1.116,0x806441)
 for(let i=0;i<12;i++)d.mata(.16,1.4+.061*i,-2.44,.5,i*2.4,0x526947)
 b(1.484,.801,-2.142,2.029,.501,.977,blanco)
 b(1.484,1.253,-2.51,2.048,.495,.259,blanco)
 for(const u of [.83,1.479,2.119])b(u,1.079,-2.044,.626,.159,.807,0xfcfaf4)
 for(const u of [.662,1.894])d.caja(u,1.326,-2.183,.401,.418,.214,-.19,u<1?0xc7bca9:0x817c75)
 b(2.109,.8,-1.404,.784,.506,.64,blanco)
 for(const x of [.705,1.612]){
  b(x,2.293,-2.822,.729,1.048,.133,0x564535)
  b(x,2.293,-2.732,.629,.952,.072,blanco)
  d.panel(x,2.293,-2.689,0,.523,.788,'alb-arte-'+x,g=>{
   g.fillStyle='#86391e';g.fillRect(0,0,1024,128)
   const paleta=['#bf432a','#ffb24e','#ff791e','#84221e','#56333b','#215258']
   for(let j=0;j<63;j++){
    g.fillStyle=paleta[Math.floor(Math.abs(sin(x*j*3.71))*5.998)]
    g.fillRect(461+409*sin(j*x*.67),61+61*cos(j*.72),81+101*sin(j),16+12*cos(j*.339))
   }
  })
 }
}

// Lanzerotti 2. Las dos caras de la planta no comparten el eje de la
// calle. Se giran por separado sobre los dos tramos de la huella de OSM.
// Dos ángulos del apartamento bajo que da al 100-78. Los retornos
// laterales hacia el fondo, el otro cuerpo y la repetición se estiman.
function lateral102(d,b,ladrillo){
 const junta=0xd39b7b,negro=0x272b33,acero=0xbec0bc
 for(let i=0;i<10;i++){
  const y=4.259+3.142*i
  d.planta('lanzerotti-2-lateral',3.547,y,-7.312,Math.PI/2,1,m=>{
   const c=(x,y,z,w,h,f,t)=>m(-x,y,z,w,h,f,t)
   c(0,.059,.755,4.581,.198,1.592,ladrillo)
   c(0,.177,.822,4.241,.055,1.51,0xcfc0b6)
   c(0,2.941,.771,4.482,.209,1.543,marfil)
   for(const k of [-1,1])c(k*2.19,1.53,.746,.227,3.033,1.551,ladrillo)
   c(0,1.444,.023,3.256,2.542,.136,marino)
   c(.865,1.457,.103,.046,2.48,.048,acero)
   c(0,.184,1.461,4.247,.27,.192,ladrillo)
   c(.012,1.202,1.462,4.311,.054,.06,acero)
   c(0,2.836,1.458,4.206,.223,.159,ladrillo)
   c(1.637,.764,1.457,.074,.91,.059,acero)
   for(const t of [.49,.731,.974])c(1.868,t,1.453,.441,.031,.043,negro)
   c(-4.274,1.569,.041,1.553,1.456,.103,cristal)
   c(-8.534,1.761,.047,1.344,1.417,.106,marino)
   if(!d.detalle)return
   c(-4.284,1.563,.104,.048,1.494,.052,acero)
   c(-4.284,.873,.114,1.631,.055,.169,acero)
   for(let j=0;j<21;j++)c(-1.985+j*.194,2.837,1.545,.013,.211,.032,junta)
   for(let j=0;j<24;j++)c(2.066,.319+j*.104,.807,.023,.009,1.425,junta)
   c(-.374,.744,1.478,.023,.913,.029,acero)
   c(-.356,1.378,.129,.053,2.363,.074,negro)
  })
  d.cristalClaro(5.012,y+.76,-7.529,3.706,.894,.051,0x98aab2,Math.PI/2)
 }
 // Divisoria junto a la bajada del garaje y banda de precaución.
 b(8.024,1.176,-6.892,.22,4.389,18.085,blanco)
 b(8.032,3.917,-6.91,.233,1.115,18.026,0xaf9283)
 b(8.025,4.492,-6.925,.266,.092,18.062,0xc2aa97)
 for(const [y,h,c] of [[1.764,.194,0xe4ac31],[1.762,.084,negro]])
  b(7.897-(c===negro?.016:0),y,-6.874,.024,h,18.024,c)
 b(7.937,1.838,2.111,.328,3.012,.236,marfil)
 b(5.807,3.297,2.112,4.396,.174,.141,metal)
 b(7.005,3.079,2.104,.391,.323,.441,gris)
 d.adoquin(5.767,-3.151,4.154,16.379,0xb3ada2)
 if(!d.detalle)return
 for(let j=0;j<8;j++)b(5.835,.534+j*.321,-11.46,4.083,.326,.113,j%2?gris:metal)
 for(let j=0;j<6;j++)b(5.817,.871+j*.372,2.107,4.164,.058,.072,antracita)
 for(const u of [3.741,5.81,7.861])b(u,1.997,2.107,.064,2.507,.063,metal)
 for(let j=0;j<14;j++)b(7.899,3.908,-9.594+.379*j,.048,1.059,.022,0xb59e8c)
}

function lanzerotti(d){
 const x=-3761.31,z=-1031.87,a=-.231
 const ladrillo=0xb5694c,barro=0xa85e43
 const {b,rotulo,ventana,gradas,seto}=base(d,x,z,a)
 b(1,17.07,-14.376,8.17,37.21,20.908,barro)
 b(1,5.35,-12.481,7.1,14.5,16.998,antracita)
 b(.64,4.086,-1.55,6.063,.663,3.18,antracita)
 b(.66,19.877,-1.711,1.842,31.18,3.113,antracita)
 recepcionALB(d,b,rotulo)
 b(.63,4.19,1.54,7,.84,1.8,gris)
 rotulo(.63,4.17,2.462,6.39,'LANZEROTTI 2','#393733')
 gradas(.64,1.21,4.91,.52,4,marfil)
 terrazaALB(d,b)
 b(-.4,36.32,-2.02,4.844,2.55,3.008,marfil)
 for(const s of [-1,1]){
  const u=s<0?-2.65:4.55,v=s<0?-.77:-1.05
  const {b,ventana}=base(d,x+cos(a)*u+sin(a)*v,z-sin(a)*u+cos(a)*v,a+(s<0?.191:-.12))
  b(0,20.1,-13.92,7.08,31.44,20.84,ladrillo)
  b(0,21.68,-2.26,7.08,28.28,2.496,ladrillo)
  // Reserva media alcoba en la planta de la fotografía.
  b(s*1.783,5.955,-2.261,3.521,3.187,2.494,ladrillo)
  b(0,1.21,-15.08,7.08,6.34,18.52,ladrillo)
  b(s*2.56,1.21,-3.43,1.96,6.34,4.82,ladrillo)
  // Los pies de las dos alas están a cotas diferentes en la pendiente.
  // Las cubiertas se nivelan con el centro de la piscina.
  const desnivel=cota(x+cos(a)*u+sin(a)*v,z-sin(a)*u+cos(a)*v)-cota(x,z)
  b(0,35.982-desnivel,-12.03,7.46,.46,24.2,marfil)
  b(0,36.76,-.37,7.13,1.1,.11,azul)
  b(s*2.21,20.138,-.58,2.66,31.31,1.13,barro)
  b(-s*3.3,20.12,-1.533,.36,31.03,3.22,ladrillo)
  // El 100-102 registra apartamentos desde el piso 2. La vista
  // hacia la 48 muestra vidrio continuo, pasamanos y ladrillo a sardinel.
  if(s===1)lateral102(d,b,ladrillo)
  for(let i=0;i<10;i++){
   const y=4.259+3.142*i
   if(i)ventana(-s*1.263,y+1.326,-.984,3.454,2.439,i%4?cristal:marino,3)
   else{
    b(-s*1.617,5.811,-3.463,3.081,2.852,.141,marfil)
    b(-s*1.617,4.36,-2.16,3.081,.126,2.528,marfil)
    b(-s*1.617,7.258,-2.16,3.081,.143,2.528,blanco)
    b(-s*.091,5.814,-2.24,.214,2.931,2.529,marfil)
    b(-s*2.823,5.751,-1.019,.561,2.637,.145,antracita)
    b(-s*2.819,5.748,-1.104,.596,2.644,.064,blanco)
    b(-s*.092,5.771,-1.042,.231,2.729,.112,blanco)
   }
   ventana(s*2.24,y+1.57,.009,1.74,1.6,cristal)
   d.planta('lanzerotti-2-48',-s*1.139,y,0,0,1,c=>{
    c(0,.012,-.262,4.182,.219,1.616,barro)
    c(0,.136,-.279,4.119,.069,1.518,0xd6cbbb)
    c(0,2.967,-.261,4.136,.208,1.628,marfil)
    c(0,.192,.413,4.105,.253,.193,ladrillo)
    c(0,2.851,.397,4.136,.224,.194,ladrillo)
    c(0,1.215,.419,4.116,.055,.074,metal)
    for(const j of [-1,1]){
     c(j*1.985,1.514,-.269,.189,2.987,1.554,ladrillo)
     if(!d.detalle)continue
     c(j*.713,.764,.419,.022,.881,.023,metal)
     for(let v=0;v<26;v++)c(j*1.889,.229+v*.101,-.278,.032,.009,1.509,0xcf9573)
    }
    if(!d.detalle)return
    for(let j=-9;j<10;j++)for(const h of [.218,2.842])
     c(j*.198,h,.506,.014,.207,.019,0xd3a178)
   })
   d.cristalClaro(-s*1.137,y+.748,.414,3.968,.882,.043,0x97acb6)
   if(s<0)b(-3.52,y+1.57,-5.62,.1,1.52,2.56,marino)
   b(s*3.52,y+1.57,-17.6,.1,1.73,2.15,cristal)
   if(!d.detalle)continue
   for(const p of s<0?[-9.12,-12.32,-21]:[-3.21,-21])b(s*3.52,y+1.36,p,.1,1.48,1.17,cristal)
   for(const p of [-1.83,1.45])b(p,y+1.52,-24.33,1.96,1.71,.11,marino)
   b(s*3.55,y+.08,-12.42,.08,.068,23.8,0x8f4e39)
   b(2.2*s,y+.08,.04,2.58,.063,.042,0x8f4e39)
  }
  b(s*2.18,1.98,-.11,2.51,4.43,.16,cristal)
  b(s*3.17,2.02,.06,.63,4.51,.7,ladrillo)
 }
 d.orientar(x,z,a)
 seto(-4.45,1.7,3.98,.7)
 seto(5.82,1.59,3.83,.66)
 for(const u of [-5.3,6.9])d.arbol(u,2.07,6.51,'palma')
}

function ficha(id,n,dir,fuente,[x,z,elevacion],[u,v],ocultar,dibujo,residenciaPropia){
 return {id:'villa-'+id,n,dir,fuente,x,z,elevacion,a:atan2(u-x,z-v),radio:96,ocultar,residenciaPropia,
  dibujar(d){dibujo(d);d.orientar()}}
}
export const villaDos=[
 {...ficha('quintas-bellavista','Quintas de Bellavista','Carrera 49D #106-17',
  'https://cdn2.infocasas.com.uy/repo/img/68f147ee803ae_infocdn__gr89698620251007022159jpeg.jpeg',
  [-4095,-1321,-.115],[-4112,-1292],piezas.map(([x,z])=>[x,z]),quintas,814812906),
  radio:206,medidasPorHuella:medidasQuintas,perspectivas:verQuintas(piezas),
  alcance:'Salón, cancha, juegos y casas pareadas según la galería. Distribución entre hileras, detalles de portería y medidas estimados.'},
 ficha('gran-logia','Gran Logia Nacional de Colombia','Carrera 49E #102-30',
  'https://granlogianacionaldecolombia.com/Images/GLNC03.jpeg',
  [-3839,-1239,-.198],[-3851,-1257],[[-3843,-1265.2]],logia),
 {...ficha('lanzerotti-2','Lanzerotti 2','Carrera 48 #100-102',
  'https://www.metrocuadrado.com/m2-content/microsites/proyectos/temp/lanzeroty2/img/listGallery/plantaph.jpg',
  [-3753,-1015,-.283],[-3760,-1033],[[-3756.1,-1044.1]],lanzerotti),
  alcance:'Balcones hacia la carrera 48 y la rampa. Vestíbulo y piscina según proyecto de ALB.',
  perspectivas:[
   {vista:'terraza',nombre:'Piscina · proyecto ALB',origen:[-3761.31,-1031.87],
    ojo:[-3763.28,37.9,-1038.42],rumbo:1.043,inclinacion:.203},
   {vista:'recepcion',nombre:'Vestíbulo · proyecto ALB',origen:[-3761.31,-1031.87],
    ojo:[-3762.738,2.001,-1031.419],rumbo:.711,inclinacion:.035,campo:77},
   {vista:'alcoba',nombre:'Balcón hacia Alameda Towers',origen:[-3756.64046,-1031.85038],
    ojo:[-3757.736,6.06,-1034.181],rumbo:3.116,inclinacion:.04,campo:59.21,encuadre:.613},
   {vista:'lateral',nombre:'Balcón sobre el garaje',origen:[-3756.64046,-1031.85038],
    ojo:[-3749.877,5.926,-1038.775],rumbo:2.481,inclinacion:.182,campo:84.33,encuadre:.788}
  ]},
 {...ficha('soho-102','Soho 102','Calle 102 #49E-89',
  'https://cdn2.infocasas.com.uy/repo/img/698b61d41f14b_infocdn__142b4e42-da18-41fc-b7cd-fb6c3a87b947.jpeg',
  [-3769,-1335,-.27],[-3790,-1325],[[-3796.7,-1327.1]],soho,1244655616),
  solidos:autosSoho.map(plazaOcupada),alto:1.837,
  alcance:'Frente, palmas y parqueo hacia la 102. Vestíbulo y terraza según fotos. Trasera y alas escalonadas desde la 103. Cotas estimadas.',
  perspectivas:[
   tomaSoho('calle','Desde la calle 102',21.86,15.42,1.966,11.152,0,-.37,79,.91),
   tomaSoho('escalones','Acceso y palmas',3.335,9.461,1.854,1.947,.123,-.157,54,.813),
   tomaSoho('vestibulo','Vestíbulo y escalera',-4.863,-5.831,2.415,1.41,-4.317,.031,54,.829),
   tomaSoho('espera','Sala de espera',-5.846,-3.394,2.405,-.197,-6.712,.035,52,.709),
   tomaSoho('terraza','Terraza hacia Buenavista',14.185,-14.517,33.531,21.849,-10.094,.136,51,.796)
  ]},
 ficha('santa-teresita','Parroquia Santa Teresita del Niño Jesús','Calle 106 #49C-28',
  'https://i0.wp.com/agendacolombia.com/wp-content/uploads/2022/08/santa-teresita-barranquilla.jpg?resize=768%2C480&ssl=1',
  [-4089,-1264,-.207],[-4058,-1262],[[-4048.7,-1265.1]],teresita)
]

// El colisionador sigue los mismos vértices del borde interior.
export const patioQuintas=[{
 id:'villa-quintas-piscina',n:'Quintas de Bellavista · Piscinas y terraza',dir:'Carrera 49D #106-17 · Patio',
 x:-4101.24,z:-1238.84,a:Math.atan2(.381,10.16),elevacion:.148,alto:.82,
 solidos:vasos.map(m=>m.flatMap(([x,z])=>[-4101.45+x,-1249+z])),
 fuente:'https://cdn2.infocasas.com.uy/repo/img/673e77a1c90f2_infocdn__eis11fliv3sdegtfrzbyyhdqre4kmyzbimkiwdzujpg.jpg',
 alcance:'Piscina de OSM 1244655641 con los dos bordes ajustados a la foto 15 de U4451930'
}]
