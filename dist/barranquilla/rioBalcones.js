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

// Alhambra. La torre tiene un ala posterior estrecha. Las losas de
// balcón giran hacia el muro de la escalera en el frente más ancho.
function alhambra(d){
 d.orientar(-2009.6,-1528.4,-.744927)
 const {c,vidrio,jardin}=elementos(d)
 const barro=0xb86750,ocre=0xa4553f,granito=0xd5cbbf,crema=0xf0e7dc,hierro=0x472f30
 c(-2.698,8.606,-4.405,7.703,19.988,22.636,barro)
 c(-2.749,8.571,5.186,7.488,19.983,8.147,barro)
 c(3.237,8.532,3.135,4.974,19.973,8.687,barro)
 c(4.91,8.546,3.931,5.566,19.957,4.958,barro,-.712)
 c(-.071,10.395,9.57,1.378,16.403,1.647,barro)
 // Jardineras de losa con borde curvo y baranda oscura.
 const n=d.detalle?16:6
 for(let k=0;k<5;k++){
  const y=3.085+k*3.103
  vidrio(-3.513,y+1.434,9.266,5.027,2.807,5,k%2?azul:humo,hierro)
  c(-3.855,y+1.451,9.402,.576,3.069,.338,barro)
  c(-6.271,y+1.271,10.21,.419,3.086,2.086,ocre)
  vidrio(3.388,y+1.4,7.512,3.392,2.734,3,humo,hierro)
  c(5.021,y+1.379,7.474,.321,3.09,.34,ocre)
  for(const s of [-1,1]){
   for(const z of [-12.044,-6.717])c(-2.698+s*3.861,y+1.426,z,.098,1.829,2.017,azul)
   c(-2.714+s*1.862,y+1.421,-15.752,2.464,1.791,.136,humo)
  }
  const frente=u=>11.378+.912*(1-u*u)
  for(let j=0;j<n;j++){
   const a=2*j/n-1,b=a+2/n,x=-3.496+2.781*(a+b)*.5,z=frente((a+b)*.5)
   c(x,y-.126,(9.14+z)*.5,5.565/n,.383,z-9.14,granito)
   const x1=-3.496+2.781*a,x2=-3.496+2.781*b
   d.viga(x1,y+.963,frente(a)-.058,x2,y+.963,frente(b)-.058,.031,hierro)
   d.viga(x1,y+.071,frente(a)-.058,x2,y+.071,frente(b)-.058,.026,hierro)
   if(d.detalle){
    for(let m=0;m<2;m++){
     const u=a+(b-a)*m*.5
     c(-3.496+2.781*u,y+.51,frente(u)-.058,.026,.942,.032,hierro)
    }
   }else c(x,y+.477,z-.089,.047,.982,.051,hierro)
  }
  for(const x of [-6.238,-.753]){
   c(x,y+.954,10.387,.052,.049,1.949,hierro)
   if(d.detalle)for(let j=0;j<12;j++)c(x,y+.509,9.502+.159*j,.031,.909,.033,hierro)
  }
 }
 c(-2.651,18.507,10.248,7.044,.234,2.528,crema)
 c(2.834,18.475,7.359,4.497,.246,.829,crema)
 // Placa junto al acceso, techo de piedra y vestíbulo.
 c(2.824,4.574,7.967,4.371,3.328,1.517,barro)
 vidrio(2.593,4.489,8.761,3.179,2.86,3,humo,hierro)
 c(2.716,5.996,10.175,4.374,.283,3.816,granito)
 c(4.594,4.484,11.723,.306,3.023,.291,barro)
 c(.042,4.253,10.421,1.029,.423,.071,granito)
 d.panel(.039,4.263,10.489,0,1.018,.327,'alhambra-90',g=>{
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
 jardin(5.159,15.624,1.848,1.378,granito)
 d.adoquin(2.422,18.286,3.28,3.344,arena)
 d.orientar()
 for(const [x,z,h,p] of [[5.473,13.629,7.998,'palma'],[-6.417,15.382,8.53]]){
  d.arbol(-2009.6+cos(.744927)*x-sin(.744927)*z,-1528.4+sin(.744927)*x+cos(.744927)*z,h,p)
 }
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
  ocultar:[[-2009.6,-1528.4]],dibujar:alhambra,alcance:'Escalinata, reja, placa y losas curvas de la carrera 58',
  edificio:{x:-2009.6,z:-1528.4,h:18.6,ancho:16.95,encuadre:.531,nombre:'Edificio Alhambra'},
  fuente:'https://saesas.gov.co/transparencia-y-acceso-a-la-informacion-publica/5-tramites-y-servicios/arriendos/arrendamientos/apartamento-040-238956-1'}
]
