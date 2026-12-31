// Dos casas de las carreras 58 y 52B. El frente local apunta a +Z.
// Fuentes, elección de planta y dudas en norte/rioCasas.md.
const {cos,sin,PI}=Math
const cal=0xf3f1e9,nieve=0xf8f8f4,marfil=0xe5e2d9,cobre=0x9e7455,
      hierro=0x373236,arena=0xc8b79c,sombra=0x38363c,cristal=0x3a555b

function elementos(d){
 const c=(x,y,z,w,h,f,t,a=0)=>d.caja(x,y,z,w,h,f,a,t)
 function reja(x,y,z,w,h,n,r=.034,puntas=false){
  const pasos=d.detalle?n:Math.ceil(n/3)
  for(let j=0;j<=pasos;j++){
   const u=x+w*(j/pasos-.5)
   c(u,y,z,r,h,r,nieve)
   if(d.detalle&&puntas)d.tronco(u,y+h*.5+.071,z,r*.98,.005,.148,marfil)
  }
  for(const k of [-.406,.359])c(x,y+k*h,z+.008,w+.052,r*1.16,r+.012,nieve)
 }
 function mata(x,y,z,w,t=0x52742f){
  const n=Math.ceil(w*(d.detalle?4.67:1.45))
  for(let j=0;j<n;j++)d.esfera(x+((j+.5)/n-.5)*w,y+.047*cos(j*2.93),z+.029*sin(j*4.68),
   w*.714/n,.148+.052*sin(j),.234,j%3?t:0x73923d)
 }
 function marco(x,y,z,w,h,n){
  c(x,y,z,w,h,.091,cristal)
  if(!d.detalle)return
  for(let i=0;i<=n;i++)c(x+(i/n-.5)*w,y,z+.066,.052,h,.054,marfil)
  for(const s of [-1,1])c(x,y+s*h/2,z+.068,w+.057,.049,.054,marfil)
 }
 return {c,reja,mata,marco}
}


// Fachada del patio. Vistas 3 y 8 del MLS. Esquema de medidas en rioCasas.md.
const origenAletas=[-1773.8,-1341.4]
function sitio(x,z){
 const a=.689338
 return [origenAletas[0]+cos(a)*x-sin(a)*z,origenAletas[1]+sin(a)*x+cos(a)*z]
}

function reflejos(g,w,h){
 const fondo=g.createLinearGradient(0,h,w,0)
 fondo.addColorStop(0,'#348f9c')
 fondo.addColorStop(.51,'#83c7c7')
 fondo.addColorStop(1,'#49a8b7')
 g.fillStyle=fondo
 g.fillRect(0,0,w,h)
 g.lineWidth=2
 g.strokeStyle='rgba(0,62,98,.22)'
 g.beginPath()
 for(let x=0;x<=w;x+=w/52){g.moveTo(x,0);g.lineTo(x,h)}
 for(let y=0;y<=h;y+=h/27){g.moveTo(0,y);g.lineTo(w,y)}
 g.stroke()
 // Arcos pequeños y discontinuos, sin incorporar píxeles del aviso.
 for(let i=0;i<483;i++){
  const x=(.754877666*i%1)*w,y=(.569840291*i%1)*h
  g.strokeStyle=i%5?'rgba(208,253,247,.37)':'rgba(24,100,104,.24)'
  g.beginPath()
  g.moveTo(x,y)
  g.quadraticCurveTo(x+13,y+8*sin(i),x+18+12*cos(i*3),y-1.8)
  g.stroke()
 }
}

function patioAletas(d,c){
 const mocha=0x403836,lino=0xe0cdb4,loza=0xe7d8bf,azul=0x2f6490
 // Ventanal de dos tramos. Las divisiones del tramo derecho se estiman.
 c(3.52,1.588,-8.899,10.571,3.134,.179,mocha)
 for(let j=0;j<6;j++){
  const x=-.878+1.759*j
  c(x,1.329,-8.999,1.695,2.42,.068,[0x647271,0x46534e,0x7b817a,0x525958][j%4])
  c(x,2.846,-8.999,1.695,.506,.068,0x849794)
  if(!d.detalle)continue
  d.cristalClaro(x,1.329,-9.043,1.675,2.387,.035,0x9caba4)
  d.cristalClaro(x,2.846,-9.043,1.675,.492,.035,0xa2b4b1)
  c(x-.871,1.586,-9.026,.053,3.13,.118,mocha)
  if(j===1||j===4)c(x+.77,1.099,-9.089,.041,.41,.063,0xb9bbb2)
 }
 for(const y of [.082,2.557,3.129])c(3.52,y,-9.048,10.625,.068,.089,mocha)
 c(3.508,3.201,-9.016,10.831,.149,.454,marfil)
 c(3.508,6.578,-8.916,10.831,.164,.233,nieve)
 for(const x of [-.796,7.978]){
  c(x,4.943,-8.86,1.244,1.609,.152,marfil)
  c(x,4.943,-8.959,1.121,1.49,.073,0x546565)
  for(const k of [-1,1])c(x+k*.575,4.959,-9.018,.113,1.652,.298,cal)
  c(x,4.116,-9.054,1.319,.102,.359,nieve)
  if(d.detalle)for(let j=0;j<6;j++)c(x,4.262+.235*j,-9.027,1.097,.054,.091,0xb9bbb2)
 }
 // El suelo desciende hacia el fondo. La terraza se apoya en un zócalo.
 c(3.519,-.315,-12.966,11.585,.572,8.25,lino)
 for(const x of [-2.177,9.218])c(x,1.034,-14.246,.184,3.183,5.671,marfil)
 c(9.218,1.034,-10.114,.184,3.183,2.691,marfil)
 c(3.519,1.034,-17.037,11.571,3.183,.149,marfil)
 c(3.519,2.648,-17.037,11.603,.091,.217,lino)
 // Andén en cuatro paños. El vaso rectangular queda por debajo del borde.
 for(const [x,z,w,f] of [[3.519,-10.196,11.243,2.724],[3.519,-16.23,11.243,1.481],
  [-.854,-13.524,2.507,3.932],[8.56,-13.524,1.161,3.932]]){
  c(x,.019,z,w,.109,f,loza)
  if(d.detalle)d.adoquin(x,z,w,f,loza,.089,true)
 }
 c(4.19,-.022,-13.524,7.598,.088,3.948,0x58aab4)
 if(d.detalle)d.losa(4.19,.031,-13.524,7.598,3.948,reflejos,true)
 // Filete azul y albardilla blanca. El hidromasaje comparte dos bordes.
 for(const [x,z,w,f] of [[4.19,-11.58,7.729,.154],[4.19,-15.469,7.729,.154],
  [.427,-13.51,.154,3.882],[7.953,-13.51,.154,3.882],
  [1.623,-12.91,2.406,.177],[2.81,-14.189,.177,2.643]]){
  c(x,.057,z,w,.101,f,azul)
  c(x,.127,z,w+.047,.061,f+.047,nieve)
 }
 if(!d.detalle)return
 // Redondeo en el testero largo. La parte recta mantiene los dos escalones de color.
 for(const s of [-1,1]){
  const z=-13.524+s*.938,n=12
  for(let j=0;j<n;j++){
   const a=(j+.5)*PI/(2*n),X=6.936+cos(a),Z=z+s*sin(a),l=8.069-X
   c(8.069-l/2,.097,Z,l,.055,2*sin(PI/(4*n))*cos(a)+.001,loza)
   d.caja(X,.057,Z,.156,.094,.152,-s*a,azul)
   d.caja(X,.148,Z,.21,.062,.167,-s*a,nieve)
  }
 }
 // Peldaños azules contiguos a la pileta pequeña.
 for(let j=0;j<3;j++){
  c(2.629+j*.262,.044+j*.037,-12.486,.247,.122,.731,0x5791a5)
  c(2.519+j*.262,.092+j*.037,-12.489,.057,.06,.743,azul)
 }
 for(const x of [.301,3.832,7.608]){
  c(x,2.237,-16.944,.212,.097,.116,mocha)
  c(x,2.209,-16.893,.17,.041,.09,loza)
 }
}

function vistaPatio(){
 const [x,z]=sitio(-1.356,-14.623),[u,v]=sitio(5.615,-9.558)
 return {vista:'piscina',nombre:'Ventanal y piscina del patio',origen:origenAletas,
  ojo:[x,1.565,z],rumbo:Math.atan2(u-x,z-v),inclinacion:-.042,campo:61}
}

function murosPatio(){
 return [[-2.177,-14.246,.184,5.671],[9.218,-12.947,.184,8.367],
  [3.519,-17.037,11.571,.149]].map(([x,z,w,f])=>[
   ...sitio(x-w/2,z-f/2),...sitio(x-w/2,z+f/2),
   ...sitio(x+w/2,z+f/2),...sitio(x+w/2,z-f/2)])
}

function aletas(d){
 d.orientar(-1773.8,-1341.4,-.689338)
 const {c,mata,marco}=elementos(d)
 const hueso=0xf2eee8,coral=0xe2dbce,vino=0x80354b
 c(.021,2.82,-2.465,17.678,7.56,12.76,hueso)
 c(-5.268,2.765,-10.17,6.83,7.49,2.793,cal)
 patioAletas(d,c)
 c(.041,6.592,-2.497,17.807,.114,12.844,marfil)
 // El balcón de la izquierda cubre el portón doble y su puerta auxiliar.
 c(-6.366,1.546,4.264,4.796,3.641,.834,cal)
 c(-4.747,1.823,4.722,5.573,2.75,.154,marfil)
 c(-8.062,1.759,4.722,.927,2.668,.149,sombra)
 c(-8.07,1.722,4.81,.831,2.544,.115,hueso)
 c(-5.648,3.427,5.024,6.346,.346,2.3,nieve)
 c(-5.654,3.978,6.081,6.315,.93,.177,hueso)
 c(-8.721,3.988,5.022,.175,.928,2.208,hueso)
 c(-5.654,4.474,6.094,6.399,.087,.247,coral)
 c(-5.812,6.263,4.679,6.072,.442,1.688,hueso)
 marco(-4.975,4.894,3.943,4.074,2.174,3)
 marco(-7.785,5.489,3.941,1.103,.491,4)
 if(d.detalle){
  for(let j=0;j<7;j++){
   const x=-7.088+j*.781
   c(x,2.873,4.807,.707,.364,.047,arena)
   c(x,2.873,4.833,.627,.292,.038,cal)
   c(x,2.873,4.851,.572,.23,.025,marfil)
  }
  for(let j=0;j<37;j++)c(-7.422+j*.148,1.488,4.807,.013,2.174,.021,0xd6d3cd)
  c(-7.762,1.747,4.882,.052,.446,.037,hierro)
 }
 // Caja de piedra con cuatro aletas independientes, separadas por ranuras oscuras.
 c(-.594,2.951,7.674,4.21,7.298,7.559,coral)
 c(-.716,3.552,11.463,3.843,5.85,.086,sombra)
 for(let j=0;j<4;j++){
  const x=-2.356+j*1.052
  c(x,3.403,11.679,.596,6.418,.679,cal)
  c(x+.276,3.37,11.701,.051,6.22,.658,0xd4cbbb)
 }
 c(1.239,3.399,11.656,.524,6.402,.616,cal)
 c(-.612,6.561,11.611,4.223,.122,.937,marfil)
 c(-.595,6.631,7.939,4.303,.087,8.129,coral)
 if(d.detalle){
  // Poros irregulares y estrías en el canto que se ve desde el acceso.
  for(let j=0;j<109;j++){
   const y=.767+5.661*((j*.24512233)%1),z=9.971+1.444*sin(j*1.421)
   c(1.516,y,z,.018,.017+.009*(j%4),.023,j%4?0xb1a697:0x9f9687)
   c(-2.357+j%4*1.052+.199*cos(j*7.44),y,12.029,.018,.023+(j%3)*.007,.018,0xbab6aa)
  }
 }
 // Bajo el volumen ciego se hunden la hoja de madera y la pared ocre.
 c(5.171,1.492,6.179,7.364,3.749,4.573,cobre)
 c(5.169,4.954,7.476,7.453,3.218,7.178,hueso)
 c(5.16,6.578,7.498,7.58,.143,7.331,marfil)
 c(5.18,3.336,9.665,7.417,.219,2.788,nieve)
 c(2.802,1.866,8.482,2.536,2.791,.118,sombra)
 for(const x of [2.226,3.377])c(x,1.857,8.562,1.105,2.703,.109,0xb6a18a)
 if(d.detalle){
  for(let j=0;j<5;j++)c(2.797,.912+j*.441,8.627,2.23,.014,.015,0x846d58)
  c(2.683,1.756,8.667,.037,.696,.053,hierro)
  const colores=[0xb08a65,0x956b4d,0xac7950,0xc19c73,0x9f7652]
  for(let j=0;j<9;j++){
   const n=j%2?6:5,w=4.767/n
   for(let k=0;k<n;k++)c(4.066+(k+.5)*w,.56+j*.319,8.484,w-.015,.304,.08,colores[(j*3+k*2)%5])
  }
  for(const y of [3.704,5.91,6.228])c(5.187,y,11.075,7.387,.017,.021,0xbdb6ad)
  // Farol y pequeña placa sobre el portal, sin rótulo comercial.
  c(4.434,2.756,8.702,.08,.079,.398,hierro)
  c(4.434,2.527,8.877,.164,.327,.161,0xe8c188)
  for(const y of [2.323,2.721])c(4.434,y,8.877,.247,.081,.239,hierro)
  for(const x of [4.343,4.529])c(x,2.527,8.976,.025,.372,.022,hierro)
  c(3.036,3.432,11.093,.667,.192,.055,0x837a68)
  d.panel(3.036,3.432,11.132,0,.616,.149,'placa-aletas-58',g=>{
   g.fillStyle='#d8c8ab';g.fillRect(0,0,1024,128)
   g.fillStyle='#41372e';g.textAlign='center';g.font='bold 120px serif';g.fillText('85-216',512,107,948)
  })
 }
 // Sendero con cama central de coralina y bordes de césped.
 c(-1.174,.265,14.618,5.417,.837,5.128,arena)
 c(-1.177,.699,14.618,5.511,.096,5.216,coral)
 c(-1.197,.763,14.603,5.004,.069,4.757,0x7c9a49)
 mata(-1.261,.921,12.862,4.728)
 mata(-2.86,1.069,13.492,.947,vino)
 mata(.409,.942,13.53,1.065,vino)
 if(d.detalle){
  for(const x of [-1.92,-.814,.764])for(let j=0;j<9;j++){
   const a=2.4*j
   d.viga(x,.789,13.248,x+.259*sin(a),1.169+.322*cos(j*2.68),13.248+.221*cos(a),.032,0x466531)
  }
  for(let i=0;i<5;i++){
   const z=6.619+i*3.753
   d.adoquin(-6.452,z,5.012,3.708,0xe1d9cc)
   d.adoquin(2.798,z+3.73,2.355,3.71,0xece5d8)
  }
  d.adoquin(-1.188,21.817,5.33,9.085,0x8baa4a)
  d.adoquin(6.301,19.552,4.463,12.868,0x83a24f)
 }
 mata(6.45,.717,9.376,3.73,vino)
 c(-8.869,.575,12.938,.182,1.596,16.651,nieve)
 // Las rejas laterales pertenecen al lindero, no atraviesan la rampa.
 for(let i=0;i<6;i++){
  const z=5.034+i*2.926
  c(-8.863,1.967,z,.102,1.436,.115,nieve)
  if(d.detalle)for(let j=1;j<14;j++)c(-8.862,1.894,z+.209*j,.037,1.207,.037,nieve)
 }
 for(const y of [1.491,2.322])c(-8.864,y,13.074,.057,.053,16.203,nieve)
 d.orientar()
 for(const [x,z,h] of [[7.537,14.354,7.579],[6.76,14.86,8.83],[7.956,15.542,7.325],[7.133,15.822,9.431]]){
  d.arbol(-1773.8+cos(.689338)*x-sin(.689338)*z,-1341.4+sin(.689338)*x+cos(.689338)*z,h,'palma')
 }
}

// Casa con tres toldos de lona. La foto no muestra un letrero de hotel.
function toldos(d){
 d.orientar(-2532.8,-1209.2,3.005888)
 const {c,reja,mata,marco}=elementos(d)
 const rosa=0xf2eae7,granate=0x7f1931,lona=0x92223a,terracota=0xb56147
 function semicirculo(x,y,z,w,h,r,t){
  const n=d.detalle?16:8
  for(let j=0;j<n;j++){
   const a=PI*j/n,b=PI*(j+1)/n
   d.viga(x+w*cos(a),y+h*sin(a),z,x+w*cos(b),y+h*sin(b),z,r,t)
  }
 }
 // Cuartos de elipsoide por gajos. Las nervaduras siguen las costuras.
 function toldo(x,y,z,w,h,f){
  const n=d.detalle?11:6,m=d.detalle?7:4
  function punto(a,b){
   return [x+w*cos(a)*cos(b),y+h*sin(b),z+f*sin(a)*cos(b)]
  }
  for(let j=0;j<m;j++){
   const b=PI*.5*(j+.5)/m
   for(let k=0;k<n;k++){
    const a=PI*k/n,A=PI*(k+1)/n
    const [u,v,p]=punto(a,b),[U,,P]=punto(A,b)
    c((u+U)*.5,v,(p+P)*.5,Math.hypot(U-u,P-p)+.024,h*PI*.539*cos(b)/m+.013,
     f*PI*.544*sin(b)/m+.046,k%2?granate:lona,Math.atan2(p-P,U-u))
   }
  }
  if(!d.detalle)return
  for(let k=1;k<6;k++){
   for(let j=0;j<m;j++){
    const a=PI*k/6
    d.viga(...punto(a,PI*.5*j/m),...punto(a,PI*.5*(j+1)/m),.017,0xc68a8d)
   }
  }
 }
 c(-.489,3.974,-.547,6.064,10.772,6.753,rosa)
 c(-4.015,2.86,-.173,1.043,7.532,7.144,rosa)
 c(3.582,3.07,-.263,2.141,7.645,7.578,rosa)
 c(-3.166,2.835,3.328,2.853,7.115,1.668,rosa)
 c(-.806,3.615,3.268,1.93,8.923,1.849,rosa)
 c(-2.507,7.058,2.935,1.58,1.302,.878,rosa)
 c(.968,7.162,3.215,2.3,3.862,1.111,rosa)
 c(2.285,1.623,3.507,4.621,3.816,1.514,rosa)
 c(1.272,4.41,3.167,2.363,2.243,1.156,rosa)
 c(-.45,9.366,-.639,6.105,.148,6.865,marfil)
 c(-.815,8.087,3.254,2.036,.093,1.988,nieve)
 // Acceso y ventanal en arco, a dos planos de la cancela exterior.
 d.ventanaArco(-3.144,1.978,4.188,1.855,2.349,.094,sombra)
 d.ventanaArco(-.846,1.832,4.228,1.176,2.669,.094,hierro)
 reja(-3.144,1.799,4.266,1.839,1.981,10)
 semicirculo(-3.144,2.778,4.287,.931,.378,.041,marfil)
 for(const x of [-1.477,-.213])c(x,1.846,4.264,.113,2.72,.181,nieve)
 for(let j=0;j<3;j++){
  c(-.879,-.064+j*.162,5.503-.383*j,1.724,.896,1.216,terracota)
  c(-.879,.406+j*.162,5.503-.383*j,1.763,.065,1.254,0xcd7861)
 }
 toldo(-.835,3.188,4.241,.711,.648,.76)
 // Aberturas altas, vanos enrejados, balcón corto y rosetón calado.
 for(const [x,y,z,w,h] of [[-2.642,6.751,3.393,1.481,.821],[1.157,7.633,3.821,1.573,1.104]]){
  c(x,y,z,w,h,.116,sombra)
  reja(x,y,z+.091,w,h,10,.026)
  toldo(x,y+h*.429,z+.154,w*.588,.815,.947)
 }
 marco(1.344,4.622,3.796,1.489,1.14,3)
 reja(1.344,4.63,3.894,1.516,1.243,9)
 c(1.172,6.087,4.038,1.925,.811,.739,rosa)
 c(1.174,5.661,4.055,2.041,.127,.859,marfil)
 c(-2.731,5.917,4.137,1.674,.796,.226,rosa)
 d.esfera(-.765,6.831,4.171,.382,.382,.096,0x57433e)
 if(d.detalle)for(let k=0;k<10;k++){
  const a=k*.2*PI
  d.viga(-.765,6.831,4.281,-.765+.375*cos(a),6.831+.375*sin(a),4.281,.023,nieve)
 }
 for(const s of [-1,1]){
  semicirculo(-.765,6.831,4.298,.348,.348*s,.034,marfil)
  if(d.detalle)semicirculo(-.765,6.831,4.303,.196,.196*s,.024,nieve)
 }
 // Calados de la galería superior y del friso sobre el garaje.
 function calado(x,y,z,w,h,n,m){
  c(x,y,z,w,h,.086,0x574e4c)
  if(!d.detalle)return
  for(let j=0;j<n;j++)for(let k=0;k<m;k++){
   const u=x+w*((j+.5)/n-.5),v=y+h*((k+.5)/m-.5)
   for(const s of [-1,1])d.viga(u-w*.5/n,v-h*.5*s/m,z+.062,u+w*.5/n,v+h*.5*s/m,z+.062,.039,nieve)
  }
 }
 calado(3.899,4.669,3.549,1.078,1.181,5,6)
 calado(2.369,3.071,4.298,4.313,.367,21,2)
 c(2.354,1.539,4.336,4.209,2.664,.139,marfil)
 if(d.detalle)for(let k=0;k<29;k++)c(.356+k*.142,1.542,4.418,.013,2.514,.022,0xd4cec6)
 c(2.366,3.439,4.373,4.526,.177,.575,nieve)
 mata(2.37,3.612,4.298,3.888)
 for(const x of [-1.67,-.047]){
  d.tronco(x,.755,5.414,.217,.167,.443,terracota)
  mata(x,1.086,5.414,.373)
  for(const k of [-1,0,1])d.viga(x,.912,5.41,x+.181*k,1.631-.255*k*k,5.442,.027,0x547431)
 }
 // Cierre de lanzas, puerta de peatones y corredera del garaje.
 c(-3.212,.196,10.054,2.939,1.711,.235,rosa)
 for(const x of [-4.643,-1.779,-.104,4.662])c(x,1.371,10.067,.111,3.616,.161,nieve)
 reja(-3.228,2.049,10.123,2.818,2.048,14,.039,true)
 reja(-.944,1.685,10.123,1.59,2.802,7,.044,true)
 reja(2.278,1.741,10.122,4.675,2.722,20,.044,true)
 c(-.937,.343,10.162,1.604,.569,.101,nieve)
 for(const x of [-4.603,-1.763,-.094,4.652])c(x,3.165,10.071,.138,.083,.193,marfil)
 if(d.detalle){
  for(let k=0;k<6;k++)d.adoquin(2.328,5.731+2.199*k,4.716,2.158,terracota)
  d.adoquin(-.92,11.538,1.64,10.92,0xc5755a)
  d.adoquin(-3.372,14.448,2.947,7.368,0x719645)
 }
 d.orientar()
 for(const [x,z,h] of [[-3.873,8.653,7.514],[-3.359,8.421,6.712]]){
  d.arbol(-2532.8+cos(3.005888)*x+sin(3.005888)*z,-1209.2-sin(3.005888)*x+cos(3.005888)*z,h,'palma')
 }
}

export const rioCasas=[
 {id:'riomar-aletas',pisosJuego:2,alturaJuego:6.6,n:'Casa de las aletas',dir:'Carrera 58 #85-216 · Riomar',
  x:-1793.342,z:-1317.69,a:.689338,elevacion:-.085,radio:109,
  ocultar:[[-1773.8,-1341.4]],dibujar:aletas,solidos:murosPatio(),altosSolidos:[2.69,2.69,2.69],
  perspectivas:[vistaPatio()],alcance:'Fachada de piedra, aletas, balcón y jardín de la carrera 58. Patio con ventanales y piscina, dimensiones estimadas',
  edificio:{x:-1773.8,z:-1341.4,h:6.6,ancho:17.84,encuadre:.521,nombre:'Casa de las aletas'},
  fuente:'https://www.fincaraiz.com.co/casa-en-venta-en-altos-de-riomar-barranquilla/191544876'},
 {id:'riomar-toldos',pisosJuego:3,alturaJuego:9.36,n:'Casa de los tres toldos',dir:'Carrera 52B #92-23 · Altos de Riomar',
  x:-2529.696,z:-1231.933,a:-3.005888,elevacion:-.144,radio:108,
  ocultar:[[-2532.8,-1209.2]],dibujar:toldos,alcance:'Toldos, rosetón, calados y reja de la 52B · ubicación probable',
  edificio:{x:-2532.8,z:-1209.2,h:9.36,ancho:9.55,encuadre:.532,nombre:'Casa de los tres toldos'},
  fuente:'https://cl.theinformationspot.com/c/barranquilla/hotel/hotel-viva-barranquilla'}
]
