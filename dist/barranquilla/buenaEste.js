// Cuerpos bajos de la calle 99 y la carrera 64. Cada planta se expresa en
// metros sobre el eje de la entrada ya dibujada. Las placas y portones
// principales se conservan en buenaFotos, buenaDos y patiosNorte.
// Fuentes, anclajes y partes interpretadas en norte/buenaEste.md.
const {cos,sin,atan2,hypot,PI}=Math
const cal=0xf2f2ee,frio=0xd5dedc,sombra=0x27333a,acero=0xb3bfc2,arena=0xd9c9ad,
      hueso=0xf6efd9,ocre=0xe3b779,arcilla=0xaa5137,cafe=0x754833,
      verde=0x436335,piedra=0x535a58,luz=0xffefc1
const cristales=[0x48616b,0x394f5e,0x5c7984,0x344953,0x506572,0x657e85]
const lado=[-1,1]
const brizo=[-2732.4544,-1974.1821,4.2705],bonavista=[-2700.929,-2028.327,4.14362],
      alameda=[-2573.79,-2114.51,5.93],santillana=[-2838.711,-1814.281,-1.963495]
function punto([x,z,a],u,v){
 return [x+u*cos(a)+v*sin(a),z-u*sin(a)+v*cos(a)]
}
function vista(eje,u,v,U,V,elevacion,ancho,h){
 const [x,z]=punto(eje,u,v),[X,Z]=punto(eje,U,V)
 return {x,z,a:atan2(X-x,z-Z),elevacion,radio:102,
  edificio:{x:X,z:Z,h,ancho,encuadre:.58}}
}
// En cada cara u crece a la derecha y v sale hacia el observador.
function cara(d,x,z,a=0){
 const c=cos(a),s=sin(a)
 const b=(u,y,v,l,h,f,t)=>d.caja(x+c*u+s*v,y,z-s*u+c*v,l,h,f,a,t)
 const alta=d.detalle
 function vidrio(u,y,v,w,h,n,marco,puerta=false){
  b(u,y,v,w+.082,h+.082,.127,marco)
  if(!alta){b(u,y,v+.072,w-.068,h-.068,.048,cristales[2]);return}
  for(let i=0;i<n;i++){
   const k=u+w*((i+.5)/n-.5)
   b(k,y,v+.074,w/n-.053,h-.038,.076,cristales[(3*i+Math.round(11*Math.abs(k)))%6])
   if(h>1.8)b(k,y+.337*h,v+.128,w/n-.051,.042,.052,marco)
  }
  if(puerta)for(const j of lado)b(u+.112*j,y-.202,v+.184,.04,.734,.063,acero)
 }
 function lamas(u,y,v,w,h,n,tono){
  b(u,y,v,w,h,.163,sombra)
  if(!alta)return
  for(let j=0;j<n;j++)b(u,y+h*((j+.5)/n-.5),v+.117,w,h*.55/n,.122,tono)
  for(const i of lado)b(u+i*(w*.5-.026),y,v+.157,.06,h+.051,.095,tono)
 }
 return {b,vidrio,lamas}
}
function seto(d,x,z,w){
 d.caja(x,.112,z,w,.518,.636,0,verde)
 if(!d.detalle)return
 for(let i=.185;i<w;i+=.326){
  const u=x+i-w/2,y=.409+.043*sin(16*i)
  d.esfera(u,y,z,.254,.219,.338,i%2<1?0x5f7b42:0x739443)
  if(cos(i*11)>.328)d.esfera(u+.083,y+.149,z+.129,.093,.084,.095,0xd5592f)
 }
}

// La base anterior era una casa de seis metros que asomaba detrás de
// los lucernarios. Se separan las dos alas y el volumen del fondo.
function pabellonBrizo(d){
 d.orientar(...brizo)
 const {b,lamas}=cara(d,0,0)
 b(1.362,2.341,-11.947,30.773,6.978,5.953,frio)
 b(1.352,5.724,-11.963,30.902,.208,6.157,cal)
 b(1.358,5.853,-11.983,30.343,.095,5.496,0xa3a8a4)
 for(const [x,w] of [[-13.006,2.029]]){
  b(x,2.222,-7.313,w,6.629,3.442,cal)
  b(x,5.666,-7.41,w+.012,.313,3.825,cal)
  b(x,2.956,-5.548,w,.091,.138,acero)
 }
 lamas(-12.99,1.361,-5.499,1.608,2.8,17,0x626a65)
 for(const k of lado){
  const {b,vidrio}=cara(d,k<0?-14.027:16.751,-10.297,k*PI/2)
  b(0,3.876,0,9.333,1.727,.127,cal)
  b(0,5.699,0,9.397,.251,.248,cal)
  b(0,.268,.012,9.31,1.902,.161,arena)
  vidrio(-1.409,2.06,.055,5.534,1.603,5,sombra)
  if(d.detalle)for(let j=-4;j<=4;j++)b(j,3.934,.079,.017,1.426,.015,acero)
 }
 const posterior=cara(d,1.366,-14.927,PI)
 posterior.b(0,.372,.034,30.716,2.144,.147,arena)
 for(let j=-2;j<=2;j++){
  posterior.vidrio(j*5.86,2.217,.048,4.92,1.496,5,sombra)
  posterior.b(j*5.86,3.052,.114,5.184,.157,.524,cal)
 }
 // El borde superior del muro frontal recibe un reflector. Los bancos
 // fotografiados tienen un vaciado curvo bajo una losa de piedra.
 d.orientar(...punto(brizo,10.964,0),brizo[2])
 b(1.298,4.812,-4.511,9.454,.092,.197,frio)
 for(const x of [-3.234,1.284,5.412]){
  b(x,4.976,-4.403,.389,.279,.133,sombra)
  b(x,4.953,-4.331,.316,.185,.04,luz)
 }

 seto(d,-7.394,-2.692,4.381)
 seto(d,8.787,-2.434,2.521)
 d.adoquin(2.758,-1.049,5.96,2.44,0xc5beb0)
 if(d.detalle){

  for(const x of [3.54,5.46]){
   for(let j=0;j<12;j++){
    const puntoArco=a=>[x+.726*cos(a),.186+.403*sin(a),-2.371]
    d.viga(...puntoArco(j*PI/12),...puntoArco((j+1)*PI/12),.037,0xb2a596)
   }
   b(x,.643,-2.397,1.697,.12,.097,0xd1c8b9)
  }
  for(let j=0;j<8;j++)b(5.127+.593*(j-3.5),1.834,-3.789,.035,1.663,.089,0x253435)
  for(const s of lado)for(let j=0;j<22;j++){
   const u=s*(8.443+j*.165)
   d.esfera(u,.109,-1.529+.127*cos(j*6.87),.12,.076,.113,j%3?0xe5e6dc:0xc3b3a1)
  }
 }
 d.orientar()
}

// La planta de Altos de Bonavista es un trapecio irregular. Cada cara se
// ajusta a su arista y las franjas de cubierta se recortan al perímetro.
const cuatro=[[-6.02,-6.87],[7.48,-6.36],[4.51,-17.87],[-8.2,-14.73]]
function pabellonBonavista(d){
 d.orientar(...bonavista)
 for(let i=0;i<4;i++){
  const [x,z]=cuatro[i],[X,Z]=cuatro[(i+1)%4]
  const w=hypot(X-x,Z-z),a=atan2(z-Z,X-x)
  const {b,vidrio,lamas}=cara(d,(x+X)/2,(z+Z)/2,a)
  b(0,2.15,-.168,w+.097,6.857,.337,cal)
  b(0,.316,-.006,w+.043,2.229,.096,frio)
  b(0,5.471,-.292,w+.332,.536,.879,cal)
  b(0,5.813,-.213,w+.345,.149,.728,piedra)
  if(!i)continue
  vidrio(-.176*w,3.078,.049,w*.552,3.112,5,acero)
  lamas(.292*w,3.057,.063,w*.268,3.12,23,cal)
  b(0,1.452,.042,w-.068,.131,.364,cal)
  for(const k of lado)b(.478*w*k,3.157,.057,.261,3.82,.272,cal)
  if(d.detalle)for(let j=1;j<=3;j++)b((j*.238-.475)*w,5.135,.031,.004+w*.011,.081,.226,luz)
 }
 const {b}=cara(d,0,0)
 const n=29,dz=11.51/n
 for(let j=0;j<n;j++){
  const v=-17.87+dz*(j+.5)
  const iz=v< -14.73?4.51-(v+17.87)*12.71/3.14:-8.2+(v+14.73)*2.18/7.86
  const der=v< -6.87?4.51+(v+17.87)*2.97/11.51:-6.02+(v+6.87)*13.5/.51
  b((iz+der)/2,5.529,v,der-iz,.301,dz,0xafb5b3)
 }
 // El pasamanos ocupa la misma escalera de buenaDos. La línea de servicio
 // de la base cartográfica cruza este tramo sin respetar dicha escalera.
 // Peldaños, celosía y placa principal pertenecen al frente existente.
 // La foto lateral muestra un pasamanos central y el retorno a la derecha.
 for(const s of [-1,0,1]){
  const x=-1.951
  b(x,1.143-.534*s,-2.249+1.094*s,.043,.998,.052,acero)
 }
 d.viga(-1.951,2.19,-3.46,-1.951,1.042,-1.027,.039,acero)
 b(6.06,1.491,-3.627,2.983,.176,.36,cal)
 b(6.053,1.069,-3.61,2.613,.624,.159,sombra)
 seto(d,8.512,-4.694,1.775)
 if(d.detalle){
  for(let j=0;j<12;j++)b(4.897+j*.21,1.072,-3.507,.057,.574,.057,acero)
  for(const x of [-5.84,-2.83,.176])b(x,3.72,-5.331,.048,2.827,.082,acero)
  for(const x of [-7.82,-8.131])for(let j=0;j<4;j++){
   const z=-4.121-j*.28
   d.esfera(x,.267,z,.251,.238,.213,0x42632c)
  }
  for(let j=0;j<8;j++){
   const u=8.399+j*.577
   b(u,1.549,-3.867,.054,1.51,.08,cal)
   for(let i=1;i<=4;i++)b(u+.115*i,1.649,-3.861,.022,1.27,.057,frio)
  }
  b(10.675,2.326,-3.867,4.758,.058,.085,cal)
 }
 d.orientar()
}

// Los dos pabellones de Santillana tienen un desnivel de 2,15 m entre
// centros. El zócalo compensa la pendiente sin inclinar los ventanales.
function pabellonesSantillana(d){
 for(const [x,z,a,w,f,j] of [[-2828.7,-1801.2,-1.9828,9.24,9.574,0],[-2834.9,-1789.3,-1.9848,10.31,8.19,1]]){
  d.orientar(x,z,a)
  const {b}=cara(d,0,0),tono=j?0xd7d0c1:0xecc782,h=3.297
  b(0,.812,0,w,4.937,f,tono)
  b(0,-.398,0,w+.061,2.24,f+.061,j?0xbfb7a5:0x994f3d)
  b(0,.764,0,w+.168,.148,f+.162,hueso)
  b(0,h-.386,0,w+.224,.148,f+.213,hueso)
  b(0,h-.155,0,w+.57,.316,f+.584,hueso)
  if(j){
   // Testero tras la pérgola. El balcón mira a la piscina y los juegos.
   b(0,h+1.574,0,w-.28,3.103,f-.237,tono)
   for(let i=-1;i<=1;i++){
    const u=i*2.976
    b(u,h+1.514,-f*.5+.083,2.684,2.586,.126,hueso)
    b(u,h+1.51,-f*.5+.005,2.511,2.442,.101,0x586270)
    b(u,h+1.51,-f*.5-.052,.067,2.41,.055,cal)
    if(!d.detalle)b(u,h+.666,-f*.5-1.376,2.962,.974,.047,0xc7c4b8)
    if(d.detalle)d.verja(u,h+.699,-f*.5-1.426,2.916,.926,.038,0,cal)
   }
   b(0,h+.087,-f*.5-.615,9.149,.251,1.742,cal)
   b(0,h+1.19,-f*.5-1.415,9.031,.084,.091,cal)
   for(const k of lado){
    b(k*4.469,h+.702,-f*.5-.669,.071,.978,1.516,cal)
    b(k*4.466,h+.72,-f*.5-1.41,.129,1.064,.122,cal)
   }
   b(0,h+3.113,0,w+.411,.243,f+.454,cal)
   b(0,h+3.307,0,w+.594,.152,f+.566,hueso)
   d.tejado(0,h+3.382,0,w+.653,1.024,f+.65,0xcfb9a4)
   b(0,h+4.406,0,w-f+.143,.169,.223,0xc0af9f)
  }else{
   b(0,h+.041,0,w+.474,.103,f+.48,0xb8a68a)
   b(0,h+.193,0,w-.39,.254,f-.417,0xe0ca9f)
  }
  for(let k=0;k<4;k++){
   const r=k*PI/2,L=k%2?f:w,v=(k%2?w:f)/2
   const {b,vidrio}=cara(d,v*sin(r),v*cos(r),r)
   const n=j?3:2
   for(let i=0;i<n;i++){
    const u=L*((i+.5)/n-.5)
    vidrio(u,1.87,.034,.784*L/n,1.777,j?2:3,hueso)
    b(u,.978,.114,.847*L/n,.128,.411,hueso)
   }
   for(let t=0;t<=n;t++){
    const u=(L-.364)*(t/n-.5)
    b(u,1.127,.082,.34,3.619,.272,j?0xe5dfd2:hueso)
    b(u,2.858,.107,.465,.164,.358,hueso)
    if(d.detalle)b(u,.654,.129,.411,.218,.317,hueso)
   }
  }
  if(d.detalle){
   for(const t of lado){
    const v=t*(f*.5+.215)
    for(let j=0;j<3;j++)b((j-1)*3.13,2.982,v,.217,.058,.182,luz)
    if(j){
     for(let i=-23;i<=23;i++)d.viga(i*.228,6.718,v,i*.221,6.83,v-.45*t,.049,i%2?0xd4c5b3:0xc5b6a2)
    }
   }
   for(const t of lado){
    b((w*.5-.453)*t,1.046,f/2+.31,.184,3.996,.181,cafe)
    d.viga((w*.5-.453)*t,2.543,f/2+.36,(w*.5-.983)*t,2.981,f/2+.36,.058,cafe)
   }
  }
 }
 d.orientar()
}

// El acceso peatonal conserva el eje de la planta 706183746.
// El muro con el nombre del conjunto se dibuja al otro lado del carril
// en buenaFotos. El pabellón es la única recepción de este frente.
function pabellonAlameda(d){
 d.orientar(-2559.6,-2114.5,-.23)
 const {b}=cara(d,0,0)
 const muro=0xe8dfcf,marco=0xf6f2e6,gris=0xa19885,empedrado=0xb27354
 // El fondo se conserva bajo el alero visto desde la calle 99.
 b(-.592,1.147,-1.907,8.193,4.387,4.251,0xe6cda1)
 b(2.894,1.043,1.606,1.114,4.036,3.193,muro)
 b(-.592,3.139,-.3,8.259,.52,7.47,0xede4d0)
 b(3.175,3.139,3.529,.56,.52,.394,0xede4d0)
 b(-.592,3.452,0,8.417,.134,7.423,hueso)
 d.tejado(-.592,3.51,0,8.447,.954,7.452,arcilla)
 for(const [x,z,a,w,n] of [[3.498,-.401,PI/2,6.711,5],[-.592,-4.055,PI,6.791,6],[-4.714,-.471,-PI/2,6.552,4]]){
  const {b,vidrio}=cara(d,x,z,a)
  vidrio(0,1.736,.033,w,2.041,n,hueso)
  b(0,.527,.028,w+.14,.217,.387,arena)
  if(d.detalle)for(let i=0;i<=n;i++){
   const u=w*(i/n-.5)
   b(u,1.682,.176,.068,2.076,.094,hueso)
  }
 }
 // Frente visto desde la 64A · El Heraldo, foto de Josefina Villarreal.
 // Los antepechos dan a una sala común. La piedra queda detrás del
 // paño de vidrio y la ventana izquierda permite ver el tabique.
 const luna=0x97afb4,caliza=0xe1d4b3
 b(-4.579,1.358,1.723,.198,3.353,3.107,muro)
 b(-.124,1.382,1.766,.224,3.493,3.16,muro)
 b(-2.361,.164,1.794,4.41,.259,3.241,arena)
 b(-2.436,.298,3.221,4.474,.771,.374,caliza)
 b(-2.436,2.486,3.218,4.474,.739,.376,caliza)
 b(-3.04,1.406,3.216,.334,1.449,.383,caliza)
 b(-.298,1.406,3.216,.205,1.449,.393,caliza)
 for(const [x,w,i] of [[-3.864,1.319,0],[-1.637,2.475,1]]){
  b(x,.704,3.361,w+.059,.063,.149,marco)
  b(x,2.121,3.367,w+.051,.052,.104,marco)
  if(d.detalle)d.cristalClaro(x,1.413,3.371,w-.056,1.372,.016,luna)
  else b(x,1.413,3.37,w-.054,1.376,.032,i?sombra:cristales[3])
  for(const t of lado){
   const u=x+t*(w/2-.017)
   b(u,1.409,3.399,.043,1.437,.06,marco)
   if(!i&&t<0)continue
   b(u-t*.296,1.408,3.401,.038,1.426,.048,marco)
   if(d.detalle)for(let j=1;j<5;j++)b(u-t*.147,.704+j*.283,3.404,.272,.031,.04,marco)
  }
  b(x-(i?0:.172),1.397,3.406,.046,1.383,.037,marco)
  if(d.detalle){
   b(x-(i?0:.165),1.962,3.368,w-(i?.628:.314),.264,.018,0xb9a982)
   b(x-(i?0:.165),1.815,3.391,w-(i?.628:.314),.033,.041,marco)
  }
 }
 if(d.detalle){
  // Mostrador, hoja de la puerta y estantes. Su profundidad se estima.
  b(-1.593,.659,2.664,2.741,.768,.411,0x9e876c)
  b(-1.593,1.093,2.656,2.803,.101,.584,0x625443)
  for(let j=0;j<6;j++)for(let k=0;k<10;k++){
   const u=-1.597+(k-4.5)*.251+(j%2?.057:-.052)
   b(u,.525+j*.093,2.88,.244,.087,.028,[arena,gris,0xccb497,0xa28870,0xbdad88][(j*2+k*3)%5])
  }
  b(-1.277,1.62,.326,2.483,2.186,.17,0x53483e)
  for(let j=0;j<4;j++){
   b(-1.277,1.036+j*.407,.513,2.427,.042,.374,0x8b7967)
   for(let i=0;i<7;i++){
    const h=.117+.053*((i*3+j)%4)
    b(-2.241+i*.317,1.061+j*.407+h/2,.453,.144,h,.149,[0xb0a088,0x574647,0xad8970,0xc6cace][(i+j*3)%4])
   }
  }
  b(-3.592,1.273,.284,1.176,2.096,.074,0xddcdb6)
  b(-3.118,1.185,.338,.108,.034,.054,acero)
  b(-3.951,.893,2.079,1.047,.072,.596,cafe)
  b(-3.926,1.15,2.163,.418,.289,.059,0x343437)
  b(-3.926,.964,2.163,.071,.105,.057,acero)
  b(-.298,1.431,2.062,.142,2.42,1.908,caliza)
 }
 b(-1.637,2.381,3.456,2.423,.284,.132,0xede0bd)
 d.panel(-1.637,2.368,3.538,0,1.192,.161,'alameda-placa-64a',g=>{
  g.font='bold 103px Georgia'
  g.textAlign='center'
  g.fillStyle='#383533'
  g.fillText('CAR. 64 N°  98 90',512,102,976)
 })
 // Cornisa y tres focos empotrados en la cara inferior.
 b(-2.504,3.088,3.537,4.625,.472,.782,muro)
 for(const y of [3.363,3.444])b(-2.504,y,3.614,4.659,.063,.738,marco)
 for(const x of [-4.451,-2.677,-.904]){
  d.tronco(x,2.832,3.73,.082,.082,.042,luz)
  if(d.detalle)d.tronco(x,2.853,3.73,.105,.105,.028,gris)
 }
 // Los bordes del arco principal y el de la puerta tienen centros
 // distintos en la fotografía. Ambos conservan la luz por debajo.
 function arco(x,y,z,r,h,f,a,b,cima,tono){
  d.superficie(x,y,z-f/2,'Arco de Alameda Campestre',T=>{
   const s=new T.Shape()
   s.moveTo(a-x,0)
   s.lineTo(-r,0)
   s.quadraticCurveTo(0,h*2,r,0)
   s.lineTo(b-x,0)
   s.lineTo(b-x,cima-y)
   s.lineTo(a-x,cima-y)
   s.closePath()
   const geometria=new T.ExtrudeGeometry(s,{depth:f,curveSegments:d.detalle?28:12,bevelEnabled:false})
   geometria.translate(0,0,-f/2)
   return {geometria}
  },tono)
 }
 arco(1.235,2.753,3.82,.932,.7,.352,-.466,2.898,3.764,marco)
 arco(.988,2.045,3.46,.923,.665,.256,-.082,2.426,2.931,0xd6c695)
 const paso=1.172
 for(const s of lado){
  const x=paso+s*1.373
  b(x,1.229,3.511,.426,3.048,.599,muro)
  b(x,2.697,3.514,.434,.094,.609,0xd9cebd)
  b(1.186+s*1.046,1.161,3.29,.058,1.861,.097,marco)
  if(d.detalle)d.cristalClaro(1.186+s*.931,1.164,3.29,.206,1.786,.034,luna)
  else b(1.186+s*.931,1.164,3.29,.206,1.786,.034,cristales[1])
 }
 b(paso,.071,1.975,2.356,.292,3.746,0xc0ad90)
 b(paso,.191,3.856,2.339,.094,.194,arena)
 b(paso,.241,3.284,2.126,.05,.103,marco)
 b(paso,1.496,.319,1.951,2.675,.135,sombra)
 d.ventanaArco(paso,1.281,.402,1.514,2.233,.073,0x192326)
 d.tronco(.991,2.581,3.234,.074,.063,.175,luz)
 for(const [x,a] of [[2.319,-PI/2],[.004,PI/2]]){
  const {b,vidrio}=cara(d,x,1.791,a)
  vidrio(0,1.542,.023,2.644,1.681,4,marco)
  b(0,.464,.051,2.772,.509,.13,hueso)
  b(0,1.518,.129,2.727,.051,.056,marco)
 }
 if(d.detalle){
  for(const t of lado){
   b(paso+t*.821,1.148,3.338,.042,1.817,.048,marco)
   b(paso+t*.867,1.274,3.43,.033,.357,.046,acero)
   for(const h of [1.113,1.437])b(paso+t*.867,h,3.389,.029,.026,.109,acero)
  }
  // Cerramiento plegado contra la jamba derecha.
  b(2.08,1.189,3.39,.189,1.803,.023,0xe4e4d9)
  d.cristalClaro(2.164,1.244,3.439,.164,1.766,.024,luna)
  b(2.083,1.192,3.43,.022,1.801,.044,marco)
  for(const y of [3.696,3.58])b(1.215,y,3.83,3.353,.014,.014,0xb2ab9f)
  for(const t of lado)for(let j=0;j<41;j++){
   const u=(j-20)*.203
   if(t>0&&u>-.004&&u<3.553)continue
   d.viga(u-.592,3.528,t*3.702,u*.802-.592,3.721,t*2.928,.065,j%3?0xb65137:0xbe603b)
  }
 }
 // El frontón aparece de perfil en la vista diurna desde la calle.
 d.superficie(1.216,3.732,3.655,'Frontón del acceso',T=>{
  const s=new T.Shape()
  s.moveTo(-1.682,0)
  s.lineTo(-1.682,.273)
  s.lineTo(0,.682)
  s.lineTo(1.682,.273)
  s.lineTo(1.682,0)
  s.closePath()
  const geometria=new T.ExtrudeGeometry(s,{depth:.164,bevelEnabled:false})
  return {geometria}
 },marco)
 for(const t of lado){
  d.viga(1.216,4.409,3.819,1.216+1.714*t,3.991,3.819,.097,marco)
  d.viga(1.216,4.282,3.818,1.216+1.583*t,3.906,3.818,.029,gris)
 }
 b(-2.61,3.458,3.666,4.261,.369,.619,muro)
 b(-2.612,3.671,3.754,4.297,.085,.514,hueso)
 b(-2.618,3.736,3.748,4.309,.057,.589,marco)
 b(-4.625,1.424,3.52,.194,2.949,.245,muro)
 b(3.172,3.487,3.492,.556,.383,.517,marco)
 // Reja lateral y jardines de la foto. El carril de las casas pasa a la derecha.
 b(2.958,.338,3.883,1.013,.62,.137,marco)
 b(2.958,1.535,3.883,1.013,.087,.137,marco)
 d.perfiles(2.952,1.042,3.887,.938,.901,.064,5,false,marco)
 d.adoquin(paso,7.383,2.233,5.745,empedrado)
 // El seto bajo deja libre la ventanilla. El arbusto más alto se
 // eleva ante el montante central. Alternar las hojas evita la cuadrícula.
 b(-2.301,.185,5.615,4.247,.507,.633,0x34492d)
 b(-2.283,.177,6.81,4.193,.488,.576,0x324431)
 b(2.929,.291,5.114,.855,.61,1.61,marco)
 b(2.929,.582,5.114,.873,.078,1.647,muro)
 for(let j=0;j<2;j++)for(let i=0;i<14;i++){
  const x=-4.212+i*.294+.034*sin(i*17),z=5.611+1.19*j+.076*cos(7*i)
  d.esfera(x,.445,z,.246,.18,.318,j?0x446331:0x5b722f)
  if(d.detalle){
   d.mata(x,.354,z+.089,.452+.1*sin(11*i),i*1.71,0x76923e)
   d.mata(x,.353,z-.144,.407+.07*cos(9*i),i*3.71,0xacc951)
   d.mata(x,.172,z+.304,.403,i*2.49,0x39592c)
  }
 }
 for(let j=0;j<4;j++){
  const z=4.565+j*.37
  d.esfera(2.981,.812,z,.491,.37+.08*sin(j*7),.399,0x305330)
  if(d.detalle)for(let i=0;i<3;i++)d.mata(2.744+.182*i,.562,z,.62+.106*cos(i*3+j),i*2.13+j,0x3f5b37)
 }
 d.tronco(-1.705,.733,5.136,.074,.101,1.385,0x5b442d)
 for(let i=0;i<5;i++){
  const h=.321-i*.052
  d.esfera(-1.705,.647+i*.262,5.136,h,.286,h,0x325431)
  if(d.detalle)for(let j=0;j<4;j++){
   const a=i+.5*PI*j
   d.mata(-1.705+h*.82*cos(a),.52+i*.272,5.136+h*.82*sin(a),.475-i*.044,a,0x416435)
  }
 }
 if(d.detalle)for(let i=0;i<19;i++){
  const x=-2.124+i*.108,z=7.042+.176*sin(i*3.42)
  d.racimo(x,.58+.071*cos(i*4.67),z,.18,i*.72,i%3?0xcb4b82:0xe679ab)
 }
 d.orientar()
}
export const buenaEste=[
 {id:'buena-brizo-pabellon',n:'Brizo · Caseta y acceso',dir:'Calle 99 #58-46',
  fuente:'https://images.trvl-media.com/lodging/35000000/34760000/34758300/34758245/2b89a128.jpg?impolicy=resizecrop&ra=fill&rh=575&rw=575',
  alcance:'Acceso y ventanal desde la calle 99. El fondo del pabellón es estimado.',...vista(brizo,13.94,6.591,15.25,-3.92,-.072,16,5.99),
  ocultar:[[-2723.7,-1968.5]],dibujar:pabellonBrizo},
 {id:'buena-bonavista-pabellon',n:'Altos de Bonavista · Escalinata',dir:'Calle 99 #58-112',
  fuente:'https://cdn2.infocasas.com.uy/repo/img/6827858db3071_infocdn__365222320231109024150jpeg.jpeg',
  alcance:'Foto de la entrada',...vista(bonavista,-1.4,5.2,-1.95,-2.56,-.017,13.4,5.89),
  ocultar:[[-2691.8,-2022.9]],dibujar:pabellonBonavista},
 {id:'buena-santillana-entrada',n:'Santillana · Pabellones',dir:'Calle 99 #56-48 · Carrera 56',
  fuente:'https://image1.slideserve.com/1937231/slide6-l.jpg',
  alcance:'Planta del proyecto y vista desde los juegos. Frente y huecos estimados',...vista(santillana,7.8,2.2,8.27,-9.3,.012,17,6.68),
  ocultar:[[-2834.9,-1789.3],[-2828.7,-1801.2]],dibujar:pabellonesSantillana},
 {id:'buena-alameda-entrada',n:'Alameda Campestre · Pabellón de la carrera 64',dir:'Carrera 64 #98-90',
  fuente:'https://www.elheraldo.co/resizer/v2/JSVUXBQP2JCWJMVSECWOFBJK3Y.jpeg?auth=fa7a619bc5798f9168856333fba5f321e3c514c5fcc8883c1b00d0702807393d&height=675&quality=70&smart=true&width=1200',
  alcance:'Frente y arco según dos fotos · altura y fondo estimados',...vista(alameda,13.56,6.74,13.75,-.101,-.096,8.6,4.46),
  perspectivas:[
   {vista:'ventanillas',nombre:'Ventanillas de la portería',origen:[-2559.6,-2114.5],
    ojo:[-2562.52597,1.58705,-2105.46866],rumbo:.274533,inclinacion:-.0453,campo:47.00748,alabeo:.017545,encuadre:.77245},
   {vista:'doble-arco',nombre:'Paso de doble arco',origen:[-2559.6,-2114.5],
    ojo:[-2562.52597,1.58705,-2105.46866],rumbo:.572,inclinacion:-.064,campo:55,alabeo:0,encuadre:.245}
  ],
  ocultar:[[-2559.6,-2114.5]],dibujar:pabellonAlameda}
]
