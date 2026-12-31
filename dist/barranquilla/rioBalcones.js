// Frentes independientes de Altos de Riomar. Véase el cruce por
// dirección, fotografía y planta en norte/rioBalcones.md.
const {PI,sin,cos}=Math
const humo=0x394858,azul=0x536976,bronce=0x564238,marfil=0xf3f0e7,
      blanco=0xf8f8f5,metal=0x343337,arena=0xd2c5b0,piedra=0xb3aba2

function elementos(d){
 const c=(x,y,z,w,h,l,t,a=0)=>d.caja(x,y,z,w,h,l,a,t)
 function vidrio(x,y,z,w,h,n,t=humo,b=bronce){
  c(x,y,z,w,h,.102,t)
  if(!d.detalle)return
  for(let j=0;j<=n;j++)c(x+w*(j/n-.5),y,z+.067,.05,h,.059,b)
  for(const s of [-1,1])c(x,y+s*h*.5,z+.066,w+.061,.054,.058,b)
 }
 function mata(x,y,z,w){
  if(!d.detalle){c(x,y,z,w,.432,.509,0x638639);return}
  const n=Math.ceil(w*4.07)
  for(let j=0;j<n;j++)d.esfera(x+w*((j+.5)/n-.5),y+.063*cos(j*5.48),z,.196,.219,.294,j%3?0x57763b:0x799136)
 }
 function jardin(x,z,w,y,b){
  c(x,y*.5-.482,z,w,y+.964,.718,b)
  c(x,y+.027,z,w+.022,.068,.796,piedra)
  mata(x,y+.19,z,w-.086)
 }
 return {c,vidrio,jardin}
}

// Dos alas en el fondo, el paño salmón saliente sobre la calle 94
// y el volumen blanco de la caja de escalera a la izquierda.
function dinamarca(d){
 d.orientar(-2206.8,-1742.9,-2.263295)
 const {c,vidrio,jardin}=elementos(d)
 const salmon=0xd58d76,friso=0xb96e59,muro=0x9c5240,tiza=0xe2ddd1
 c(1.913,5.608,3.118,11.245,13.744,9.824,salmon)
 c(1.916,7.814,9.751,11.216,9.288,3.523,salmon)
 c(-5.206,5.616,-5.296,5.748,13.683,12.197,marfil)
 c(5.126,5.601,-5.046,5.368,13.654,11.905,marfil)
 c(.137,5.622,-2.36,4.739,13.624,2.184,salmon)
 c(-4.862,5.632,4.004,2.711,13.597,6.614,blanco)
 c(1.941,3.269,9.916,11.308,.46,3.529,friso)
 // Las celosías cortas están delante de las esquinas del ventanal.
 for(let k=0;k<4;k++){
  const y=3.12*k
  for(const s of [-1,1]){
   const x=1.914+s*4.702,z=k?11.546:8.052
   vidrio(x,y+1.585,z,1.673,2.267,2,azul,tiza)
   c(x,y+.877,z+.176,1.741,.886,.119,d.detalle?azul:tiza)
   if(d.detalle){
    for(let j=0;j<=4;j++)c(x,y+.469+j*.207,z+.257,1.758,.032,.069,marfil)
    for(let j=0;j<8;j++)for(let n=0;n<4;n++){
     const u=x-.868+j*.217,v=y+.471+n*.207
     for(const t of [0,1])d.viga(u,v+t*.207,z+.257,u+.217,v+(1-t)*.207,z+.257,.021,marfil)
    }
   }
   for(const v of [-8.865,-3.547])c(s*8.024,y+1.599,v,.267,1.573,2.15,humo)
   c(s*5.228,y+1.596,s<0?-11.447:-11.035,2.14,1.499,.128,azul)
  }
  vidrio(-4.939,y+1.598,7.333,2.123,1.804,2,k%2?humo:azul,blanco)
  if(k){
   vidrio(2.156,y+2.201,11.544,.949,.609,2,humo,tiza)
   c(-3.564,y+1.623,9.473,.438,2.166,1.589,friso)
  }else{
   vidrio(1.04,1.673,8.078,3.943,1.864,3,azul,tiza)
   for(const x of [-3.386,2.923,7.156])c(x,1.447,10.93,.359,3.309,.488,friso)
  }
 }
 c(1.936,12.347,11.437,11.347,.158,.425,tiza)
 jardin(1.251,13.112,10.534,.398,muro)
 d.adoquin(-3.879,12.704,1.509,10.343,arena)
 // Zócalo de arcilla con ranuras de hormigón, hoja de acceso y placa.
 for(const [x,w] of [[-7.561,1.994],[2.544,11.682]]){
  c(x,-.203,17.899,w,1.097,.238,muro)
  c(x,1.991,17.902,w,.146,.247,muro)
  const n=Math.ceil(w/(d.detalle?.304:.582))
  for(let j=0;j<n;j++)c(x+w*((j+.5)/n-.5),1.141,17.886,.133,1.596,.218,tiza)
 }
 c(-5.749,.769,17.914,2.319,2.575,.298,muro)
 c(-5.782,2.054,17.909,2.452,.086,.401,friso)
 d.panel(-5.746,1.794,18.091,0,2.143,.306,'dinamarca-94',g=>{
  g.textAlign='center';g.font='bold 101px Arial';g.fillStyle='#4b3931';g.fillText('DINAMARCA',516,107,982)
  g.fillStyle='#dddcd5';g.fillText('DINAMARCA',510,101,982)
 })
 c(-3.971,1.975,17.904,1.362,.096,.117,metal)
 for(let j=0;j<11;j++)c(-4.582+j*.119,.861,17.887,.046,2.231,.051,metal)
 for(const x of [-3.293,5.226,8.34])c(x,.804,17.872,.221,2.544,.294,muro)
 d.adoquin(-3.966,19.022,1.481,2.302,piedra)
 d.orientar()
 for(const [x,h,p] of [[-8.433,7.801],[2.114,8.424],[6.117,6.91,'palma']]){
  const a=-2.263295,z=19.014
  d.arbol(-2206.8+cos(a)*x+sin(a)*z,-1742.9-sin(a)*x+cos(a)*z,h,p)
 }
}

// La sede de la carrera 64 tiene dos óculos. El superior es un hueco
// abierto a través del remate, el inferior es vidrio junto a la firma.
function inurbanas(d){
 d.orientar(-1893,-1688.7,2.094372)
 const {c,vidrio,jardin}=elementos(d)
 const gris=0xb5b1aa,crema=0xe8e4df,plata=0xc6c9ca,oscuro=0x25292f
 c(0,5.69,-1.131,10.931,13.58,8.753,blanco)
 c(0,7.497,4.013,10.646,9.874,1.646,blanco)
 c(0,9.181,5.154,3.701,6.567,.884,gris)
 for(let k=0;k<3;k++){
  const y=3.061+k*3.12
  for(const s of [-1,1]){
   const x=s*3.521
   vidrio(x,y+1.781,4.882,3.114,1.385,4,k%2?humo:azul,oscuro)
   c(x,y+.414,5.128,3.606,1.282,.653,blanco)
   c(s*5.209,y+1.553,5.059,.227,3.139,.588,blanco)
   c(x,y+2.807,5.101,3.565,.67,.568,crema)
   if(k){
    c(x,y+.935,5.513,3.374,.108,.185,piedra)
    c(x-s*.279,y+.734,5.477,2.403,.15,.151,crema)
    c(x-s*.495,y+.571,5.477,1.662,.123,.151,crema)
   }
   for(const z of [-3.717,.466])c(s*5.477,y+1.611,z,.098,1.301,1.786,humo)
   c(s*2.851,y+1.667,-5.523,3.604,1.532,.108,humo)
  }
 }
 c(0,4.266,5.098,3.664,3.26,.724,blanco)
 const n=d.detalle?26:10
 function aro(y,z,r,t){
  for(let j=0;j<n;j++){
   const a=2*PI*j/n,b=2*PI*(j+1)/n
   d.viga(r*cos(a),y+r*sin(a),z,r*cos(b),y+r*sin(b),z,t,gris)
  }
 }
 for(let j=0;j<n;j++){
  const u=(j+.5)/n*2-1,h=Math.sqrt(1-u*u)
  c(.333*u,4.716,5.487,.668/n,.666*h,.081,oscuro)
  // Dos tiras por columna dejan libre el círculo del ático.
  const r=.422*h
  c(.423*u,12.775-r*.5,5.163,.848/n,.703-r,.832,gris)
  c(.423*u,13.529+r*.5,5.163,.848/n,.823-r,.832,gris)
 }
 aro(4.716,5.533,.354,.039)
 aro(13.126,5.596,.424,.052)
 for(const s of [-1,1])for(let k=0;k<5;k++){
  const h=1.367-.177*k
  c(s*(.564+k*.282),12.432+h*.5,5.163,.283,h,.831,gris)
 }
 for(const s of [-1,1])c(s*3.631,12.406,5.151,3.589,.188,.731,marfil)
 // Acceso, local y marquesina que comparten los dos negocios de la foto.
 c(-3.048,1.261,3.501,3.928,2.752,.445,0x464753)
 c(3.064,1.457,3.442,3.489,2.513,.339,oscuro)
 vidrio(3.062,1.41,3.653,2.983,2.147,3,humo,metal)
 for(const x of [1.42,4.731])c(x,1.406,4.423,.204,2.636,2.046,blanco)
 c(3.082,.007,4.622,3.426,.708,2.173,marfil)
 c(.119,2.683,4.486,10.391,.349,2.006,marfil)
 for(let j=0;j<5;j++){
  c(3.101,-.048-.13*j,5.886+.378*j,3.483,.757,.386,0xe6d7bf)
  c(3.101,.329-.13*j,5.887+.378*j,3.497,.037,.389,marfil)
 }
 d.panel(3.261,3.341,5.498,0,2.182,.472,'inurbanas-64',g=>{
  g.textAlign='left';g.strokeStyle='#26262a';g.lineWidth=9
  g.beginPath();g.moveTo(48,64);g.lineTo(141,17);g.lineTo(237,64);g.lineTo(141,111);g.closePath();g.stroke()
  g.beginPath();g.moveTo(104,84);g.lineTo(104,54);g.lineTo(141,36);g.lineTo(180,54);g.lineTo(180,85);g.stroke()
  g.fillStyle='#26262a';g.font='bold 75px Arial';g.fillText('INURBANAS',246,81,750)
  g.font='24px Arial';g.fillText('INMOBILIARIA',266,111,669)
 })
 d.panel(-3.104,1.993,3.751,0,2.654,.447,'catwalk-64',g=>{
  g.fillStyle='#e2dfdb';g.font='67px Arial';g.textAlign='center'
  g.fillText('CATWALK',512,77,958);g.font='29px Arial';g.fillText('M O D E L S',512,113)
 })
 if(d.detalle){
  for(const x of [-4.961,-3.135,-2.267,-1.116])c(x,1.253,3.758,.037,2.677,.045,plata)
  for(const x of [-2.811,-2.576])c(x,1.045,3.787,.042,.384,.048,plata)
 }
 jardin(.048,6.304,2.136,.399,blanco)
 d.adoquin(-3.193,8.381,4.192,9.033,0xb4a799)
 d.adoquin(3.115,10.481,3.368,5.347,arena)
 c(5.417,.387,8.331,.251,1.467,6.741,blanco)
 c(5.41,-.048,8.322,.271,.59,6.778,0xa46659)
 d.orientar()
 d.arbol(-1888.184,-1697.548,6.413,'palma')
}

// Estar del último piso. Los dos paños de vidrio forman una esquina.
// Medidas locales en los ejes de los balcones, girados 0,81 respecto a la vía.
// El centro de esta referencia coincide con el ojo de la toma de abril de 2026.
const eje=.81,cs=cos(eje),sn=sin(eje)
function salaAlhambra(d){
 const cal=0xeee9e3,grano=0xd0c2ad,pasta=0xe7d9c0,metal=0x3b3a36,ocre=0xbd6e56
 const P=(x,z)=>[-1.5+x*cs+z*sn,2.8-x*sn+z*cs]
 const b=(x,y,z,w,h,l,t,a=0,acabado)=>d.caja(P(x,z)[0],y,P(x,z)[1],w,h,l,eje+a,t,acabado)
 const v=(x,y,z,u,h,w,r,t)=>{
  const [i,j]=P(x,z),[s,k]=P(u,w)
  d.viga(i,y,j,s,h,k,r,t)
 }
 // Perímetro del estar. El vano principal mide 7,08 m, con montantes
 // oscuros y travesaño alto. El vano perpendicular tiene menor altura.
 const Y=15.53
 b(-1.28,Y-.167,2.484,13.986,.322,10.493,grano)
 b(-1.295,Y-.016,2.484,13.924,.032,10.418,0xe4d9cb)
 b(-1.27,18.428,2.531,14.087,.297,10.517,cal)
 b(-1.32,18.251,2.516,13.949,.056,10.4,0x8d5938)
 if(d.detalle){
  for(let i=0;i<43;i++){
   const x=-8.074+.321*i
   b(x,18.201,2.521,.31,.074,10.361,[0x895237,0x945f3f,0x88563c,0x8a5331][i%4])
  }
  for(const x of [-6.682,-2.914,1.33])for(const z of [1.347,5.209]){
   b(x,18.163,z,.157,.028,.151,metal)
   b(x,18.147,z,.104,.021,.102,0xf6ebdb)
  }
  // El suelo pulido toma el vano izquierdo en el plano X mínimo y el
  // derecho en Z mínimo. Girar un cuarto de vuelta sitúa los marcos en
  // esos dos bordes sin variar la cota de referencia de Alhambra.
  const u=-2.275,v=-.139,W=9.774,F=10.938
  d.orientar(-2009.6,-1528.4,-.744927+eje+PI/2)
  d.superficie(1.5*sn-2.8*cs+u,Y+.004,-1.5*cs-2.8*sn+v,'Alhambra · suelo del estar',T=>({
   geometria:new T.PlaneGeometry(W,F).rotateX(-PI/2),
   vanosEsquina:[[W,F],[-7.185-v,.031,-.085-v,2.538],[-1.835-u,.029,1.766-u,2.138]]
  }))
  d.orientar(-2009.6,-1528.4,-.744927)
 }
 b(-7.741,16.932,7.223,1.167,2.873,.186,cal)
 b(-7.574,16.946,4.675,.195,2.834,5.138,cal)
 b(-6.819,16.929,2.317,2.945,2.842,.224,cal)
 b(-7.316,16.039,4.787,.442,1.037,2.946,0xe8e3dd)
 b(-7.317,16.568,4.799,.446,.053,2.971,0xbba68d)
 b(-5.419,16.934,2.153,.523,2.864,.63,cal)
 b(-5.468,16.926,-2.254,.341,2.87,.949,cal)
 b(-5.619,18.015,.037,.208,.647,4.019,cal)
 b(2.726,16.939,7.262,5.851,2.852,.174,cal)
 b(5.451,16.953,2.166,.207,2.864,10.152,cal)
 b(-.096,16.926,-2.688,11.364,2.858,.147,cal)
 for(const y of [Y+.03,17.648,18.072])b(-3.641,y,7.162,7.146,.055,.093,metal)
 for(const x of [-7.185,-5.443,-3.651,-1.861,-.085])b(x,16.8,7.16,.064,2.574,.077,metal)
 for(const y of [Y+.024,17.684])b(-5.608,y,.022,.086,.056,3.703,metal)
 for(const z of [-1.766,.051,1.835])b(-5.601,16.611,z,.07,2.167,.046,metal)
 // La ladera y la torre opuesta se ven a través de los dos huecos.
 // Solo hay cristales en los fijos altos, para no ocultar la vista a media distancia.
 if(d.detalle){
  const [x,z]=P(-3.638,7.166)
  d.cristalClaro(x,17.861,z,7.011,.34,.025,0x9aa9ac,eje)
 }
 for(let j=0;j<5;j++){
  const y=3.118+j*3.103
  // Altura y profundidad de las losas se ajustan al pasamanos visible.
  if(j){
   b(-3.772,y-.177,8.037,8.064,.318,2.071,grano)
   b(-3.714,y-.033,8.106,7.678,.064,1.947,pasta)
   b(-7.744,y+.532,8.196,.347,1.075,2.048,cal)
   for(const h of [y+.097,y+1.017])b(-3.764,h,9.028,6.931,.044,.036,metal)
   const n=d.detalle?40:16
   for(let k=0;k<=n;k++)b(-7.139+6.795*k/n,y+.494,9.035,.022,.923,.029,metal)
   for(let k=0;k<7;k++){
    const x=-7.026+k*1.106
    for(const s of [-1,1])v(x+s*.107,y+1.012,9.031,x-s*.107,y+.821,9.031,.014,metal)
   }
   // Los extremos vistos de perfil rodean el borde de la placa.
   for(let k=0;k<8;k++){
    const t=(k+.5)*PI/16
    b(-.152,y-.006-.319*sin(t),9.008+.312*cos(t),.494,.08,.09,grano)
   }
  }
  b(-6.542,y-.155,.309,2.058,.277,3.988,grano)
  b(-6.481,y+.527,2.087,1.946,1.083,.238,ocre,0,'lajas')
  for(const h of [y+.091,y+1.022])b(-7.436,h,.198,.038,.042,3.67,metal)
  const n=d.detalle?20:9
  for(let k=0;k<=n;k++)b(-7.429,y+.488,-1.614+3.581*k/n,.037,.982,.036,metal)
  if(j===4)continue
  b(-3.642,y+1.256,7.172,6.957,2.501,.106,humo)
  for(const x of [-7.155,-5.441,-3.651,-1.865,-.12])b(x,y+1.27,7.26,.068,2.523,.079,metal)
  b(-3.635,y+2.139,7.243,7.012,.068,.054,metal)
  b(-5.623,y+1.092,.014,.129,2.143,3.666,humo)
 }
 b(.099,10.438,8.112,.612,16.408,2.331,ocre,0,'lajas')
 b(-7.979,8.939,6.599,.61,13.082,5.196,ocre,0,'lajas')
 b(-7.979,16.962,5.579,.61,3.044,3.156,ocre,0,'lajas')
 b(-7.276,18.112,4.798,.568,.184,4.828,cal)
 b(-7.419,16.933,4.746,.121,2.816,5.027,cal)
 b(-7.095,16.568,4.859,.042,.065,2.854,0x9e8c76)
 b(-7.842,16.042,8.114,.41,1.124,1.924,cal)
 b(-6.534,10.447,2.037,1.972,16.256,.13,ocre,0,'lajas')
 b(-6.47,18.453,.087,2.143,.291,4.187,grano)
 b(-3.641,18.414,8.11,7.984,.321,1.988,grano)
}

// Alhambra. La torre tiene un ala posterior estrecha. Las losas de
// balcón giran hacia el muro de la escalera en el frente más ancho.
function alhambra(d){
 d.orientar(-2009.6,-1528.4,-.744927)
 const {c,vidrio,jardin}=elementos(d)
 const barro=0xb86750,ocre=0xa4553f,granito=0xd5cbbf,crema=0xf0e7dc,hierro=0x472f30
 c(-2.698,8.606,-6.897,7.703,19.988,17.655,barro)
 c(-2.749,6.969,5.186,7.488,16.779,8.147,barro)
 c(3.237,6.948,3.135,4.974,16.77,8.687,barro)
 c(4.91,6.935,3.931,5.566,16.742,4.958,barro,-.712)
 c(-.071,8.795,9.57,1.378,13.203,1.647,barro)
 for(let k=0;k<5;k++){
  const y=3.085+k*3.103
  for(const s of [-1,1]){
   for(const z of [-12.044,-6.717])c(-2.698+s*3.861,y+1.426,z,.098,1.829,2.017,azul)
   c(-2.714+s*1.862,y+1.421,-15.752,2.464,1.791,.136,humo)
  }
 }
 salaAlhambra(d)
 // Placa junto al acceso, techo de piedra y vestíbulo.
 c(2.824,4.574,7.967,4.371,3.328,1.517,barro)
 vidrio(2.593,4.489,8.761,3.179,2.86,3,humo,hierro)
 c(2.716,5.996,10.175,4.374,.283,3.816,granito)
 c(4.594,4.484,11.723,.306,3.023,.291,barro)
 c(-.096,4.15,13.833,1.231,4.18,.467,barro)
 c(-.096,4.253,14.099,1.081,.423,.084,granito)
 d.panel(-.095,4.263,14.151,0,1.018,.327,'alhambra-90',g=>{
  g.font='italic bold 89px Georgia';g.textAlign='center';g.fillStyle='#674535'
  g.fillText('Alhambra',512,96,972)
 })
 c(2.364,1.487,9.926,3.493,3.048,2.447,ocre)
 const nEsc=14
 for(let k=0;k<nEsc;k++){
  const z=11.327+.394*k,y=2.998-.158*k
  c(2.424,y*.5,z,3.156,y,.399,crema)
  c(2.423,y-.015,z+.186,3.213,.058,.074,marfil)
 }
 for(const s of [-1,1]){
  const x=2.423+s*1.489
  d.viga(x,3.917,11.301,x,2.599,14.608,.027,hierro)
  for(let k=0;k<9;k++){
   c(x,3.452-.158*k,11.327+.394*k,.033,.946,.037,hierro)
  }
  c(x,3.923,10.477,.055,.052,1.663,hierro)
 }
 // Reja de puntas vueltas y zócalo de enchape escalonado con el terreno.
 c(-2.816,1.084,16.799,6.793,1.276,.413,ocre)
 for(const y of [1.846,2.854])c(-2.832,y,16.779,6.773,.054,.064,hierro)
 const barras=d.detalle?39:14
 for(let k=0;k<barras;k++){
  const x=-6.113+6.599*k/(barras-1)
  c(x,2.483,16.827,.044,1.561,.053,hierro)
  if(d.detalle){
   d.viga(x,3.227,16.826,x,3.278,16.935,.024,hierro)
   d.viga(x,3.278,16.935,x,3.211,16.986,.024,hierro)
  }
 }
 c(.694,2.429,14.654,.069,.069,4.273,hierro)
 for(let k=0;k<19;k++)c(.69,1.737,12.583+.23*k,.038,2.062,.044,hierro)
 jardin(-2.964,14.759,5.655,1.123,ocre)

 d.adoquin(2.422,18.286,3.28,3.344,arena)
 // El acceso al sótano discurre a la derecha de la escalera.
 // Pendiente según las cotas del terreno. El portón está cerrado.
 const tierra=0xb66754,verdes=0x5b793e
 c(8.16,1.518,10.239,3.514,2.555,.179,0x493a34)
 c(8.16,1.502,10.359,3.287,2.122,.109,0xa46c63)
 c(8.158,2.728,10.34,3.453,.131,.197,ocre)
 c(9.914,1.427,13.676,.196,3.324,6.957,tierra,0,'lajas')
 c(9.867,3.126,13.712,.314,.128,7.044,granito)
 c(6.264,1.052,13.686,.314,2.123,6.862,tierra,0,'lajas')
 c(6.241,2.18,13.761,.433,.146,6.826,granito)
 c(8.207,3.014,9.781,3.577,.54,1.918,tierra)
 c(7.133,3.369,9.734,5.422,.137,2.058,granito)
 c(7.051,5.847,9.598,5.234,.365,2.552,granito)
 c(9.566,4.476,9.642,.674,2.631,2.434,crema)
 c(7.37,4.17,8.321,4.583,2.889,.158,humo)
 c(5.546,1.342,12.914,1.91,2.209,3.949,ocre,0,'lajas')
 c(5.43,1.191,15.786,2.01,1.105,2.219,tierra,0,'lajas')
 c(5.137,1.689,15.624,2.217,.134,2.484,granito)
 for(let i=0;i<10;i++){
  const x=4.393+.491*(i%4),z=14.795+.634*Math.floor(i/4)
  d.esfera(x,1.838,z,.409,.274,.429,i%3?0x638038:0x426328)
 }
 for(let j=0;j<3;j++){
  const y=7.384+j*3.103
  vidrio(5.991,y,7.358,2.407,2.417,3,humo,hierro)
  c(5.987,y-1.341,7.825,2.781,.296,1.098,granito)
  c(5.987,y-.482,8.304,2.623,.062,.052,hierro)
  for(let i=0;i<=13;i++)c(4.734+.196*i,y-.843,8.29,.041,.746,.044,hierro)
 }
 for(let j=0;j<16;j++){
  const z=10.671+j*.561,y=.181+.0247*j
  c(8.152,y,z,3.362,.386,.565,tierra)
  if(d.detalle)d.adoquin(8.152,z,3.345,.558,tierra,y+.198,'trenzado')
 }
 if(d.detalle){
  for(let j=0;j<4;j++){
   c(6.819+j*.867,2.645,10.425,.733,.061,.062,ocre)
   for(let k=0;k<4;k++)c(6.926+j*.818,.737+k*.502,10.445,.693,.358,.062,0xb57b6d)
  }
 }
 for(let j=0;j<14;j++){
  const x=5.087+.274*j
  c(x,3.606,10.538,.044,.942,.047,hierro)
  d.esfera(x,3.439+.165*cos(5*j),10.863,.348,.298,.287,verdes)
  if(d.detalle){
   const y=2.814+.634*cos(j*.618)**2
   d.esfera(x,y+.219,10.997,.221,.228,.24,0x608044)
   d.racimo(x,y,11.171,.467,j*.551,0xf5ecd1)
  }
 }
 c(6.975,4.104,10.538,3.977,.076,.072,hierro)
 c(5.056,1.856,15.523,.204,1.112,.209,metal)
 c(5.056,2.364,15.523,.218,.155,.218,0xf2dfa9)
 c(5.056,2.481,15.523,.214,.088,.214,metal)
 d.orientar()
 for(const [x,z,h,p] of [[5.473,13.629,7.998,'palma'],[-6.417,15.382,8.53]]){
  d.arbol(-2009.6+cos(.744927)*x-sin(.744927)*z,-1528.4+sin(.744927)*x+cos(.744927)*z,h,p)
 }
}

// Tramos opacos y escalera, sin invadir la franja transitable del andén.
function limitesAlhambra(){
 const c=cos(.744927),s=sin(.744927)
 const P=(x,z)=>[-2009.6+x*c-z*s,-1528.4+x*s+z*c]
 return [[-6.212,16.614,.601,16.996],[.844,9.468,3.969,16.676],[4.254,10.123,6.406,16.946],
   [6.375,10.129,9.872,10.443],[9.822,10.241,10.01,17.147]]
   .map(([x,z,u,v])=>[...P(x,z),...P(x,v),...P(u,v),...P(u,z)])
}

export const rioBalcones=[
 {id:'riomar-dinamarca',pisosJuego:4,n:'Edificio Dinamarca',dir:'Calle 94 #58-40 · Altos de Riomar',
  x:-2222.86,z:-1761.42,a:2.263295,elevacion:-.124,radio:113,
  ocultar:[[-2206.8,-1742.9]],dibujar:dinamarca,alcance:'Celosías, paño salmón y cerramiento de la calle 94',
  edificio:{x:-2206.8,z:-1742.9,h:12.48,ancho:16.28,encuadre:.526,nombre:'Edificio Dinamarca'},
  fuente:'https://pisoreal.com/venta/colombia/barranquilla/e2e4d0e4-b549-4159-96d5-6c6daf06e453'},
 {id:'riomar-inurbanas',pisosJuego:4,n:'Inurbanas · Carrera 64',dir:'Carrera 64 #90-25 · Altos de Riomar',
  x:-1877.2,z:-1699.9,a:-2.19,elevacion:-.223,radio:111,
  ocultar:[[-1893,-1688.7]],dibujar:inurbanas,alcance:'Primer piso, óculos, ventanas y remate de la sede',
  edificio:{x:-1893,z:-1688.7,h:12.48,ancho:11.2,encuadre:.527,nombre:'Inurbanas'},
  fuente:'https://cl.theinformationspot.com/c/barranquilla/agencia-inmobiliaria/inmobiliaria-inurbanas-barranquilla-bogota-cartagena-medellin'},
 {id:'riomar-alhambra',pisosJuego:5,n:'Edificio Alhambra',dir:'Carrera 58 #90-48 · Altos de Riomar',
  x:-2024.89,z:-1509.04,a:.631,elevacion:-.211,radio:121,
  solidos:limitesAlhambra(),altosSolidos:[2.48,2.83,2.81,2.81,2.86],
  perspectivas:[{
   vista:'sala',nombre:'Estar y dos balcones del último piso',
   origen:[-2009.6,-1528.4],ojo:[-2012.60088,17.024,-1527.35849],
   rumbo:PI+.016+.744927,inclinacion:-.052,campo:48.2675
  },{
   vista:'garaje',nombre:'Portón y acceso al sótano',origen:[-2009.6,-1528.4],
   ojo:[-2017.978555,2.56,-1507.941204],rumbo:.634,inclinacion:-.078,campo:66
  }],
  ocultar:[[-2009.6,-1528.4]],dibujar:alhambra,alcance:'Escalinata, reja, placa, acceso al garaje y sala con balcones del quinto piso',
  edificio:{x:-2009.6,z:-1528.4,h:18.6,ancho:16.95,encuadre:.531,nombre:'Edificio Alhambra'},
  fuente:'https://saesas.gov.co/transparencia-y-acceso-a-la-informacion-publica/5-tramites-y-servicios/arriendos/arrendamientos/apartamento-040-238956-1'}
]
