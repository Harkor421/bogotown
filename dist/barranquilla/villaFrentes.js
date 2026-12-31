// Villa Santos · © colaboradores de OpenStreetMap, ODbL.
// Fuentes, discrepancias y límites de cada alzado en source/barranquilla/norte/villaFrentes.md.
import {cota} from './terreno.js'
const {sin,cos,atan2,PI}=Math
const luz=0xfff2c4,metal=0x34393a,marco=0xe7ebe7,vidrio=0x586f78,oscuro=0x29363b,
 baldosa=0xc8bca7,arena=0xf1ead9,laja=0xc5ac89,blanco=0xf5f4ef,hielo=0xe9efec

// +Z hacia la vía. Solo el acceso y las jardineras siguen la pendiente del andén.
function posicion([x,z,a],u,v){return [x+cos(a)*u+sin(a)*v,z-sin(a)*u+cos(a)*v]}
function acceso(d,p){
 const base=cota(p[0],p[1])
 const caja=(x,y,z,w,h,f,t)=>d.caja(x,y,z,w,h,f,0,t)
 const piso=(u,v)=>cota(...posicion(p,u,v))-base
 function escalones(x,z,w,y,n){
  const suelo=piso(x,z+n*.33),h=Math.max(.08,y-suelo)/n
  for(let j=0;j<n;j++){
   const alto=y-j*h
   caja(x,alto-.42,z+.165+j*.33,w,.84,.332,baldosa)
   if(d.detalle)caja(x,alto-.018,z+.32+j*.33,w+.025,.037,.069,blanco)
  }
 }
 return {caja,piso,escalones}
}

// El rodadero mira a la calle 102. La viga de los columpios se
// extiende hacia la reja, a la derecha al mirar desde el fondo.
function parqueInfantil(d,b){
 const madera=0x926741,azul=0x246baf,y=1.273
 b(-12.52,.47,4,6.8,1.52,8.14,0xb5aba0)
 b(-12.52,1.248,4,6.62,.05,7.96,0x58813d)
 for(const lado of [0,1]){
  for(let k=0;k<6;k++){
   if(lado)b(-15.82,1.47+k*.191,4,.062,.059,8.07,metal)
   else b(-12.52,1.47+k*.191,8,6.66,.059,.062,metal)
  }
  for(let j=0;j<4;j++){
   if(lado)b(-15.82,1.876,.02+2.66*j,.082,1.31,.08,metal)
   else b(-15.82+j*2.2,1.876,8,.082,1.31,.08,metal)
  }
 }
 for(let k=0;k<6;k++)b(-12.52,1.47+k*.191,.072,6.661,.059,.066,metal)
 for(let k=1;k<4;k++)b(-15.82+k*2.2,1.876,.072,.082,1.31,.081,metal)
 const x=-11.194,z=3.078
 b(x,y+.802,z,.739,.103,.867,madera)
 for(const s of [-1,1]){
  const u=x+s*.312
  for(const v of [z-.395,z+.395]){
   b(u,y+.88,v,.081,1.76,.081,madera)
   b(u,y+.375,v,.088,.75,.088,s<0?v<z?0xdf532d:0x438437:0x923b89)
  }
  for(let k=0;k<5;k++)d.viga(u,y+1.761,z-.44+k*.22,x,y+2.241,z-.44+k*.22,
   .047,[0x2868ba,0xe85436,0xf0c634,0x43823c,0x833963][k])
  d.viga(u,y+1.744,z-.445,u,y+1.744,z+.445,.036,madera)
  // Escalera de barras al costado opuesto de los dos columpios.
  d.viga(x+.332,y+.85,z+s*.244,x+.863,y+.074,z+s*.244,.039,madera)
 }
 for(let j=0;j<4;j++)b(x+.821-.127*j,y+.118+.189*j,z,.115,.059,.468,madera)
 d.viga(x-.312,y+1.638,z,x-2.378,y+1.638,z,.069,madera)
 b(x-2.378,y+.856,z,.115,1.712,.119,madera)
 b(x-2.378,y+.352,z,.12,.704,.124,0x7c3991)
 for(const [j,u] of [x-1.045,x-1.791].entries()){
  for(const s of [-1,1])d.viga(u+s*.246,y+1.626,z,u+s*.166,y+.387,z,.011,marco)
  b(u,y+.365,z,.428,.057,.206,j?0x343d42:0x677d7f)
 }
 for(let i=-3;i<=3;i++){
  const r=Math.abs(i)===3?.063:.043,f=x+i*.074
  d.viga(f,y+.856,z+.388,f,y+.835,z+.611,r,azul)
  d.viga(f,y+.835,z+.611,f,y+.166,z+1.941,r,i%2?azul:0x3486cc)
  d.viga(f,y+.166,z+1.941,f,y+.152,z+2.042,r,azul)
 }
 if(!d.detalle)return
 for(const v of [z-.371,z+.371])for(const h of [1.172,1.368])
  b(x,y+h,v,.467,.044,.06,madera)
 for(const i of [-1,1])d.viga(x+i*.167,y+1.372,z-.371,x+i*.167,y+1.372,z+.371,.023,madera)
}

// Costado visto desde los portones y el patio de la casa del #50-39.
// Los dos machones exteriores llevan aplacado oscuro. La crujía
// central se abre con un balcón entre vanos pequeños de ventilación.
function costadoAntilia(b,cerca){
 const aplacado=0x77685a,vidrioGris=0x61717c
 function vano(x,y,z,w,h,c=vidrioGris){
  b(x,y,z,.092,h+.125,w+.117,metal)
  b(x+.064,y,z,.056,h,w,c)
  if(cerca&&w>.997)b(x+.123,y,z,.058,h+.032,.04,metal)
 }
 for(const [x,z] of [[9.44,8.238],[6.408,-10.025]]){
  b(x,1.564,z,.231,3.145,3.768,aplacado)
  if(cerca){
   for(let j=0;j<17;j++){
    const y=.09+j*.1794
    b(x+.116,y,z,.013,.017,3.749,0x918475)
    b(x+.122,y+.092,z+.718*(j%3-1),.014,.166,.024,0x908679)
   }
  }
  vano(x+.154,1.637,z,1.775,1.202)
 }
 // El retorno frontal se apoya en la esquina existente.
 vano(9.381,1.721,5.655,.593,.423,oscuro)
 vano(9.38,1.668,3.542,1.161,1.464)
 b(6.353,1.564,-2.994,.239,3.139,1.616,0xddd1b9)
 vano(6.469,1.693,-3.087,.862,1.351)
 vano(6.286,1.674,-5.25,.772,1.35)
 vano(6.286,1.67,-7.261,1.448,1.435)
 b(6.268,1.513,-.291,.113,2.572,3.509,0x4f6269)
 b(7.231,.096,-.288,2.144,.236,3.744,blanco)
 b(8.217,.357,-.288,.151,.382,3.747,blanco)
 b(8.265,.943,-.288,.076,.832,3.642,0x71818b)
 b(8.292,1.381,-.288,.081,.069,3.764,metal)
 b(7.34,1.559,-2.133,2.28,3.115,.123,0xded3c2)
 b(7.586,1.537,1.781,2.656,3.13,.307,0x867769)
 vano(8.938,1.934,1.773,.201,.42,oscuro)
 if(cerca){
  for(const z of [-1.596,-.435,.857])b(6.356,1.477,z,.059,2.529,.063,metal)
  for(const z of [-2.085,-1.186,-.288,.613,1.539])b(8.309,.94,z,.051,.927,.031,metal)
 }
}

function antilia(d,{caja:b,escalones}){
 const base=6.4,H=31.52,medio=(base+H)/2,alto=H-base
 // Ala corta a la 102 y retorno más profundo a la 50. La esquina trasera
 // conserva el entrante de la planta sin prolongar el bloque sobre el vecino.
 b(-.39,(base+H)/2,-1.04,13.25,H-base,21.62,arena)
 b(1.2,(base+H)/2,6.16,16.28,H-base,8.14,arena)
 b(-.31,2.62,-1.19,12.83,7.04,20.85,arena)
 b(6.73,2.62,7.15,5.07,7.04,7.55,0xe0d9ca)
 b(-.31,6.146,5.82,19.31,.51,13.91,arena)
 b(-1.19,6.14,-5.92,15.22,.52,12.23,arena)
 b(-8.04,medio,-9,.886,alto,5.64,laja)
 b(-6.99,medio-.15,-8.83,1.29,alto-.3,5.77,laja)
 b(-6.108,medio-.06,11.39,6.095,alto-.12,2.313,arena)
 b(-8.223,medio,8.606,2.298,alto-.09,4.028,arena)
 b(5.897,medio,11.33,6.876,alto-.03,2.36,arena)
 // En las dos vistas de la calle se ven en este orden las hojas
 // verticales entre machones, el balcón y la ventana angosta.
 for(const u of [-2.966,-.338])b(u,medio,11.44,.316,alto-.09,2.56,laja)
 b(-1.65,medio,11.31,2.38,alto-.1,2.28,arena)
 b(-8.95,medio,2.166,.68,alto,.51,laja)
 for(let j=0;j<8;j++){
  const y=base+j*3.14,t=j%4===1?0x68828c:vidrio
  b(-5.666,y+1.5,12.59,.776,2.84,.108,t)
  b(-8.261,y+2.139,12.58,.45,.61,.095,oscuro)
  b(-9.407,y+1.497,9.764,.123,2.89,1.279,oscuro)
  b(3.557,y+1.5,12.605,.631,1.617,.17,t)
  b(5.11,y+2.26,12.605,.55,.557,.17,oscuro)
  b(.05,y,12.37,18.81,.205,1.012,arena)
  b(-.16,y,11.04,8.8,.195,1.73,arena)
  b(1.137,y+1.46,10.263,2.566,2.64,.104,t)
  d.cristalClaro(1.137,y+.58,12.598,2.646,.927,.04,0x7c929c)
  b(1.137,y+1.07,12.582,2.716,.056,.096,metal)
  b(-1.652,y+1.568,12.489,2.314,1.74,.166,t)
  b(-1.652,y+.425,12.487,2.322,.546,.121,0xbac4c5)
  for(const v of [-3.79,4.33]){
   const x=v<0?-7.042:-7.011
   b(x,y+1.418,v,.089,2.656,4.358,t)
   b(-8.275,y,v,2.53,.203,4.742,arena)
   b(-9.474,y+.576,v,.09,.924,4.501,0x76888e)
   b(-9.491,y+1.073,v,.117,.061,4.57,metal)
   if(d.detalle)for(const dz of [-1.122,0,1.122])b(-9.538,y+.583,v+dz,.035,.923,.042,metal)
  }
  b(-8.31,y+1.548,.173,2.449,3.08,2.999,laja)
  b(-9.559,y+1.539,.174,.099,2.79,2.671,t)
  d.planta('antilia-102',0,y,0,0,1,m=>costadoAntilia(m,d.detalle))
  for(const sign of [-1,1]){
   b(-.4+sign*3.17,y+1.487,-11.907,2.479,1.759,.12,t)
  }
  if(!d.detalle)continue
  for(let i=-1;i<=1;i++)b(1.137+i*.843,y+.586,12.653,.043,.941,.031,metal)
  for(const u of [.697,1.577])b(u,y+1.481,10.348,.061,2.646,.089,marco)
  for(const u of [-2.043,-1.261])b(u,y+1.567,12.604,.048,1.776,.074,metal)
  b(-5.666,y+1.5,12.658,.038,2.842,.049,metal)
  b(-5.666,y+.833,12.658,.813,.036,.05,metal)
  for(const v of [-.37,.66])b(-9.64,y+1.518,v,.062,2.78,.045,metal)
  for(let k=0;k<9;k++)b(-9.503,y+.224+.313*k,9.764,.077,.04,1.29,0x52544f)
 }
 // El patio de la 103 revela tres franjas verticales en sombra, el
 // retorno claro del testero y las losas salientes del último piso.
 for(let j=0;j<8;j++){
  const y=base+j*3.14
  d.planta('antilia-testero-103',0,y,0,0,1,t=>{
   t(-8.493,1.565,-8.947,.093,3.129,5.461,0x9c805f)
   t(-8.565,1.704,-10.269,.102,1.836,1.432,0x46443d)
   t(-8.644,1.704,-10.269,.049,1.727,1.257,vidrio)
   t(-8.604,1.382,-7.922,.143,.937,.718,0x525752)
   t(-9.473,.121,.135,.336,.193,13.479,blanco)
   t(-9.462,1.497,6.913,.193,3.037,.313,blanco)
   t(-9.497,1.55,-6.147,.231,3.104,.283,blanco)
   if(d.detalle){
    t(-8.679,1.728,-10.269,.04,1.719,.046,metal)
    t(-8.712,.841,-10.269,.139,.07,1.528,arena)
    t(-9.556,1.49,.137,.167,2.897,.17,arena)
   }
  })
 }
 b(-8.334,H-.077,.324,2.593,.153,13.697,blanco)
 b(-8.341,H-.082,-7.982,1.913,.163,3.077,blanco)
 b(-.08,H-.155,7.76,19.32,.31,10.173,arena)
 b(-1.28,H-.125,-4.89,16.62,.25,14.78,arena)

 // Los dos pilares no son simétricos. El de la esquina es más
 // ancho. El montante negro de la carrera retorna detrás del pilar.
 b(-3.714,3.593,10.278,5.106,5.037,.119,0x556571)
 b(-6.207,3.584,8.521,.172,5.038,3.623,0x556571)
 b(-7.77,3.53,5.077,.299,5.184,5.263,0x526a72)
 b(-7.267,2.942,1.43,1.279,6.322,2.768,arena)
 b(-8.476,.384,4.063,1.598,1.691,8.171,0xbab6ab)
 b(-7.262,3.228,-2.34,.743,5.687,4.646,0x889599)
 b(-6.064,3.603,10.111,1.399,5.063,1.289,laja)
 b(-1.408,3.54,10.816,.877,5.284,.833,laja)
 b(.846,3.56,10.968,3.199,5.032,.311,0x45592a)
 b(.848,1.937,10.986,3.182,1.47,.755,laja)
 b(3.296,3.368,10.849,1.512,5.505,.197,arena)
 b(6.59,1.655,11.027,4.523,2.44,.189,oscuro)
 b(6.59,4.68,11.034,4.295,1.755,.206,metal)
 b(-3.845,.532,12.53,6.467,1.597,5.721,baldosa)
 b(.811,.557,12.973,3.613,1.561,4.875,0xd4ccbd)
 b(.811,1.341,13.068,3.373,.086,4.503,0x879b48)
 escalones(-3.736,15.395,3.448,1.329,3)
 d.adoquin(-3.736,19.173,3.534,5.588,0xb2987f)
 d.adoquin(6.61,16.838,4.73,11.23,0xada598)
 b(-9.91,.482,11.815,5.706,1.157,7.592,0xbcb9af)
 b(-9.91,1.051,11.815,5.473,.094,7.378,0x869842)
 b(-12.708,1.063,11.803,.112,.088,7.508,blanco)
 d.tronco(-9.477,1.126,11.586,1.132,1.132,.101,0x826746)
 d.tronco(-9.477,1.947,11.586,.244,.07,1.665,0x536e2d)
 for(let i=0;i<10;i++){
  const h=1.496+i*.136,p=.238-.016*i
  d.esfera(-9.477+cos(i*1.91)*p*.49,h,11.586+sin(i*1.91)*p*.49,p,.151,p,i%3?0x5f792f:0x789441)
 }
 parqueInfantil(d,b)
 if(!d.detalle)return
 d.panel(.848,2.165,11.389,0,2.908,.545,'villa-antilia-nombre',g=>{
  g.fillStyle='#4e4a3d';g.textAlign='center';g.textBaseline='middle'
  g.font='500 114px Georgia, serif';g.fillText('A N T I L I A',512,65,982)
 })
 for(let k=0;k<15;k++)b(6.59,.873+k*.126,11.158,4.482,.04,.044,metal)
 for(let k=0;k<27;k++)b(4.523+k*.159,4.677,11.163,.037,1.71,.043,oscuro)
 for(const u of [-5.154,-4.048,-2.942,-1.836])b(u,3.611,10.357,.067,4.975,.097,metal)
 for(const v of [3,4.27,5.54,6.81])b(-7.951,3.61,v,.073,4.975,.061,metal)
 for(const y of [1.332,3.762,4.946,5.894]){
  b(-3.714,y,10.351,5.106,.067,.097,metal)
  b(-7.941,y,5.111,.073,.072,5.248,metal)
 }
 for(const u of [-3.083,-2.792])b(u,2.565,10.469,.034,.75,.085,marco)
 d.planta('antilia-pilares',0,0,0,0,1,c=>{
  for(const [u,z,w,f] of [[-6.064,10.774,1.402,1.132],[-1.408,11.245,.877,.79]]){
   for(let k=0;k<26;k++){
    const h=1.377+.176*k
    c(u,h,z,w,.014,.052,0xae987a)
    c(u+.13*(k%4-2),h+.083,z,.018,.155,.051,0xddcaaa)
    c(u-w*.5-.005,h,z-f*.5,.028,.014,f,0xae987a)
   }
  }
 })
 b(-7.961,3.637,5.89,.09,4.924,1.373,metal)
 b(-7.989,3.894,4.425,.089,.742,3.042,arena)
 for(let k=0;k<39;k++)b(-8.023,1.389+.118*k,5.889,.056,.032,1.329,0x515251)
 for(let i=0;i<13;i++)for(let j=0;j<14;j++){
  const x=-.618+i*.243,y=2.83+j*.227+sin(19*i+j)*.046
  const t=sin(i+j*.8)>.6?0x668431:j>5+.35*i&&j<9+.35*i?0x672835:0x395725
  d.esfera(x,y,11.174,.161,.169,.166+sin(i*23-j)*.06,t)
 }
 for(let k=0;k<21;k++){
  const a=k*2*PI/21
  d.esfera(-9.477+cos(a)*.989,1.247,11.586+sin(a)*.985,.192,.148,.18,
   k%3===1?0xede8d2:k%3===2?0xb84867:0x773148)
 }
 for(const u of [-6.45,-2.58,.96])b(u,5.872,11.877,.219,.054,.223,luz)
}

const esquina102=[-3779.553,-1383.566,1.142848]
function cercaAntilia(){
 function vista(vista,nombre,u,y,v,dir,inclinacion,campo,encuadre){
  const [x,z]=posicion(esquina102,u,v)
  return {vista,nombre,origen:esquina102.slice(0,2),ojo:[x,y,z],rumbo:dir-esquina102[2],
   inclinacion,campo,encuadre}
 }
 return [
  vista('recepcion','Recepción desde la esquina',-14.519,2.491,16.612,.82098,-.22754,59.147,.749),
  vista('jardin','Jardín vertical y acceso',3.728,2.653,20.349,-.26373,-.2995,66.941,.653),
  vista('rodadero','Rodadero junto a la reja',-9.268,2.651,6.712,-.752,.11,60.558,.535),
  vista('columpios','Columpios desde el fondo',-14.0326,2.381,.7104,2.5544,-.05462,50.115,.46)
 ]
}

// La cara hacia la carrera 49C tiene 15,12 m y el fondo se estrecha por la derecha.
const monte=[-3740.3,-1077,2.780472]
function balconMonte(b,cerca){
 b(.09,0,11.586,4.544,.245,2.032,hielo)
 if(cerca)b(.09,-.132,11.568,4.397,.033,1.748,0xb9c6c6)
 b(.09,1.436,10.703,4.285,2.573,.108,0x69868a)
 b(.09,1.144,12.482,4.482,.068,.076,marco)
 b(.09,.251,12.482,4.484,.073,.069,marco)
 for(const s of [-1,1]){
  const x=.09+s*4.453
  b(x,1.568,12.528,2.147,1.571,.122,0x648080)
  b(x,1.568,12.593,2.04,1.452,.08,0x87abae)
  b(x,1.558,12.646,.042,1.521,.039,marco)
  for(const z of [-9.322,-4.939,.49,5.743]){
   const t=s<0?-7.45:5.87
   b(t,1.612,z,.132,1.53,1.589,0x657c7f)
   if(cerca)b(t+s*.071,1.603,z,.056,1.552,.045,marco)
  }
  const a=-.79+s*3.09
  b(a,1.556,-12.428,2.344,1.466,.12,vidrio)
  if(!cerca)continue
  b(a,1.556,-12.493,.039,1.472,.046,marco)
  b(.09+s*1.047,1.448,10.786,.057,2.612,.087,marco)
  b(x,.785,12.542,2.228,.061,.249,marco)
  b(x,2.346,12.603,2.197,.04,.091,hielo)
  b(.09+s*2.071,1.175,11.307,.047,2.053,1.302,0xc7d2d0)
  b(.09+s*2.194,.689,12.482,.079,.992,.092,marco)
 }
 if(!cerca)for(let j=-4;j<=4;j++)b(.09+j*.478,.687,12.482,.042,.96,.044,marco)
}

function montearagon(d,{caja:b,escalones}){
 const H=21.84,turquesa=0x87abae
 b(-.79,(H+3.6)/2,-.889,13.32,H-3.6,23.113,hielo)
 b(6.737,(H+3.6)/2,9.127,1.864,H-3.6,3.084,hielo)
 b(-.79,1.336,-.778,13.193,5.161,23.174,0xbfcac6)
 b(6.632,1.348,9.365,1.872,5.122,3.462,0xbfcac6)
 for(const s of [-1,1]){
  b(.09+s*4.879,(H+3.594)/2,11.534,5.363,H-3.594,1.871,hielo)
  b(.09+s*4.88,1.396,11.456,5.378,4.797,1.723,hielo)
 }
 for(let j=0;j<6;j++){
  const y=3.6+j*3.04
  d.planta('montearagon-49c-balcon',0,y,0,0,1,c=>balconMonte(c,d.detalle))
  if(d.detalle)d.verja(.09,y+.687,12.481,4.196,.891,.037,0,blanco)
 }
 b(.095,H-.134,11.611,15.263,.268,2.194,hielo)
 b(.092,3.682,11.794,15.271,.284,2.653,hielo)
 b(.09,1.835,10.87,4.417,2.918,.14,vidrio)
 b(-4.741,1.728,12.352,4.247,2.999,.184,oscuro)
 b(4.781,1.956,12.356,3.898,1.972,.167,turquesa)
 b(.09,-.359,11.698,4.435,1.528,1.882,0xc1bbb0)
 escalones(.09,12.639,3.645,.405,2)
 d.adoquin(-4.75,12.878,4.465,1.025,0xbdbaaf)
 if(d.detalle){
  for(const x of [-2.03,-.824,.09,1.004,2.21])b(x,1.828,10.967,.064,2.857,.078,marco)
  for(const x of [-.022,.211])b(x,1.839,11.052,.033,.512,.077,metal)
  for(let i=0;i<23;i++)b(-4.738,.359+i*.124,12.478,4.173,.043,.064,0x636862)
  for(const s of [-1,1]){
   b(4.781+s*.674,1.956,12.469,.064,1.991,.071,marco)
   b(.09+s*1.451,3.518,11.662,.175,.052,.171,luz)
  }
  b(4.658,-.223,12.852,4.618,.943,.784,0xd6d5cb)
  for(let i=0;i<14;i++)d.esfera(2.718+i*.297,.342,12.828,.208,.153+.079*sin(i*1.44),.264,
   i%3===1?0x607435:0x486531)
 }
 d.orientar()
 d.arbol(...posicion(monte,4.523,12.947),8.673,'palma')
 d.arbol(...posicion(monte,-8.069,12.441),6.022,'arbol')
}

function vistasMonte(){
 return [[1.478,32.721,-.376,55,.62,'calle','Frente de la carrera 49C'],
  [9.142,21.87,-.608,40.7,.407,'balcones','Balcones y palma']].map(([u,v,inclinacion,campo,encuadre,vista,nombre])=>{
  const [x,z]=posicion(monte,u,v),[r,s]=posicion(monte,vista==='calle'?0:1.576,12.436)
  return {vista,nombre,origen:[x,z],ojo:[x,1.65,z],rumbo:atan2(r-x,z-s),inclinacion,campo,encuadre}
 })
}

function palmagua(d,{caja:b,piso}){
 const H=12.48,claro=0x91b2ba
 b(.027,(H+3.3)/2,-.941,11.212,H-3.3,7.68,blanco)
 b(.044,1.131,-.846,11.12,4.239,7.712,blanco)
 b(2.245,(H+3.3)/2,3.793,6.627,H-3.3,1.985,blanco)
 b(-3.292,H-1.526,3.794,4.544,3.052,1.987,blanco)
 b(2.95,1.562,3.086,4.581,2.713,.209,oscuro)
 b(-3.071,1.734,3.075,4.327,2.539,.159,vidrio)
 b(.059,3.298,3.946,11.439,.272,2.226,blanco)
 for(let j=0;j<3;j++){
  const y=3.3+j*3.06
  for(const x of j<2?[3.396]:[-3.258,3.396]){
   d.ventanaArco(x,y+1.67,4.831,2.273,1.897,.132,marco)
   d.ventanaArco(x,y+1.674,4.911,2.102,1.78,.066,claro)
   b(x,y+1.627,4.985,.062,1.71,.061,blanco)
   for(const h of [1.156,1.689,2.142])b(x,y+h,4.995,2.101,.067,.046,blanco)
  }
  for(const s of [-1,1]){
   d.ventanaArco(s*5.669,y+1.667,-1.776,1.988,1.864,.123,vidrio,PI/2)
   b(s*5.749,y+1.623,-1.776,.082,1.718,.054,blanco)
   b(s*5.748,y+1.7,-1.776,.081,.062,1.987,blanco)
   b(s*3.22,y+1.543,-4.818,1.849,1.421,.146,claro)
  }
  // Los ojos de buey se forman con lamas cuya cuerda se acorta en los extremos.
  for(let i=-4;i<=4;i++){
   const w=.786*Math.sqrt(1-(i/4.29)**2)
   b(.026,y+1.701+i*.084,4.833,w,.081,.101,0x485859)
   if(d.detalle&&i%2===0)b(.026,y+1.733+i*.084,4.919,w,.034,.083,marco)
  }
  if(j===2)continue
  b(-3.379,y+1.409,2.927,3.638,2.557,.104,vidrio)
  b(-3.387,y+1.491,3.024,.067,2.612,.12,marco)
  b(-3.348,y,4.024,4.665,.235,2.321,blanco)
  for(const h of [.306,.602,.9,1.09]){
   b(-3.361,y+h,5.064,4.622,.039,.049,marco)
   b(-5.582,y+h,3.986,.051,.039,2.18,marco)
  }
  for(let k=0;k<5;k++)b(-5.596+1.12*k,y+.566,5.064,.054,1.069,.063,marco)
 }
 b(-3.349,9.414,4.024,4.679,.249,2.326,blanco)
 b(.004,H-.105,0,12.513,.21,10.766,marco)
 d.tejado(0,H,0,12.58,.97,10.822,0x919488)
 // El cerramiento sigue la Calle 110, separado del bloque por la entrada.
 // Se deja libre la franja exterior del andén.
 for(const [x,w] of [[-3.083,8.49],[2.134,1.358],[5.266,4.074]]){
  const h=piso(x,9.1)
  for(const alto of [.178,1.743,2.102])b(x,h+alto,9.183,w,.088,.105,blanco)
  if(x<0)b(x,h+.91,9.11,w,1.62,.144,blanco)
  const n=Math.ceil(w/(d.detalle?.222:.448))
  for(let i=1;i<n;i++)b(x+w*(i/n-.5),h+1.116,9.188,.067,2.061,.067,blanco)
 }
 for(const x of [-7.216,1.306,3.031,7.296]){
  const h=piso(x,9.16)
  b(x,h+1.036,9.16,.345,2.561,.371,blanco)
  b(x,h+2.299,9.16,.428,.093,.444,marco)
  if(d.detalle)d.tejado(x,h+2.353,9.16,.459,.128,.464,laja)
 }
 d.adoquin(3.94,7.512,6.617,8.682,0xe0d6c6)
 for(const x of [-5.807,-2.601,.453]){
  d.arbol(x,9.942,x<0?3.94:4.676,'palma')
  if(d.detalle)for(const s of [-1,1])d.arbol(x+s*.29,9.899,2.773+s*.38,'palma')
 }
 if(!d.detalle)return
 for(let i=0;i<12;i++)b(2.974,.314+i*.207,3.212,4.506,.044,.072,metal)
 for(const x of [-4.14,-3.072,-2.004])b(x,1.716,3.188,.064,2.54,.086,blanco)
 for(let i=0;i<13;i++){
  const x=-7.124+i*.617
  b(x,piso(x,9.974)-.067,9.985,.624,.224,1.262,0x6b843c)
 }
}

const fotos='https://cl.theinformationspot.com/c/barranquilla/'
function frente(id,n,dir,ruta,alcance,p,u,v,objetivo,elevacion,modelo,pisosJuego){
 const [x,z]=posicion(p,u,v),[X,Z]=posicion(p,0,objetivo)
 return {id:'villa-'+id,n,dir,pisosJuego,fuente:fotos+ruta,alcance,x,z,a:atan2(X-x,z-Z),elevacion,
  radio:108,ocultar:[[p[0],p[1]]],
  dibujar(d){d.orientar(...p);modelo(d,acceso(d,p));d.orientar()}}
}
export const villaFrentes=[
 {...frente('antilia','Edificio Antilia','Calle 102 #50-15','edificio/edificio-antilia',
  'Esquina, acceso y juegos. Ocho niveles de apartamentos sobre vestíbulo alto según el encaje desde la 103. Altura estimada.',
  esquina102,-17.75,30.94,9.24,-.224,antilia,10),perspectivas:[
   {vista:'lateral',nombre:'El costado de la 102',origen:[-3764.38,-1401.88],
    ojo:[-3752.545,2.537,-1393.548],rumbo:-1.91715,inclinacion:-.491,campo:65,encuadre:.835},
   {vista:'patio',nombre:'Balcones vistos desde el patio',origen:[-3764.38,-1401.88],
    ojo:[-3771.446,2.331,-1412.148],rumbo:-2.9283,inclinacion:-.459,campo:52,encuadre:.668},
   ...cercaAntilia()
  ]},
 {...frente('montearagon','Edificio Montearagón','Carrera 49C #100-103','edificio/edificio-montearag%C3%B3n',
  'Balcones y ventanas · acceso estimado',
  monte,1.478,32.721,12.436,-.376,montearagon,7),alturaJuego:21.84,perspectivas:vistasMonte()},
 {...frente('palmagua','Conjunto Trifamiliar Palmagua','Calle 110 #49E-104','edificio-de-apartamentos/palmagua',
   'Portón, balcones y ventanas en arco',
   [-4242.507,-1561.036,-2.014839],-4.46,19.76,4.64,-.21,palmagua,4),
  residenciaPropia:707107805}
]
