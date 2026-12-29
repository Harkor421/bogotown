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
 for(const [x,w] of [[-13.006,2.029],[14.374,4.742]]){
  b(x,2.222,-7.313,w,6.629,3.442,cal)
  b(x,5.666,-7.41,w+.012,.313,3.825,cal)
  b(x,2.956,-5.548,w,.091,.138,acero)
 }
 lamas(14.32,1.695,-5.514,4.202,2.353,17,0x596264)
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
 b(0,5.071,-4.511,21.411,.092,.197,frio)
 for(const x of [-6.271,1.284,7.412]){
  b(x,5.202,-4.403,.389,.279,.133,sombra)
  b(x,5.186,-4.331,.316,.185,.04,luz)
 }
 b(-4.783,3.053,-4.571,1.293,5.912,.132,0xc58758)
 seto(d,-7.394,-2.692,4.381)
 seto(d,8.787,-2.434,2.521)
 d.adoquin(2.758,-1.049,5.96,2.44,0xc5beb0)
 if(d.detalle){
  for(let i=0;i<53;i++)b(-4.783,.159+.109*i,-4.494,1.286,.009,.036,0xa36649)
  for(const x of [3.54,5.91]){
   for(let j=0;j<12;j++){
    const puntoArco=a=>[x+.726*cos(a),.186+.403*sin(a),-2.371]
    d.viga(...puntoArco(j*PI/12),...puntoArco((j+1)*PI/12),.037,0xb2a596)
   }
   b(x,.643,-2.397,1.697,.12,.097,0xd1c8b9)
  }
  for(let j=0;j<8;j++)b(4.735+.593*(j-3.5),1.625,-3.912,.035,1.297,.089,0x253435)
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
  const {b}=cara(d,0,0),tono=j?ocre:0xecc782,h=3.297
  b(0,.812,0,w,4.937,f,tono)
  b(0,-.398,0,w+.061,2.24,f+.061,0x994f3d)
  b(0,.764,0,w+.168,.148,f+.162,hueso)
  b(0,h-.386,0,w+.224,.148,f+.213,hueso)
  b(0,h-.155,0,w+.57,.316,f+.584,hueso)
  if(j){
   d.tejado(0,h+.018,0,w+.653,1.024,f+.65,arcilla)
   b(0,h+1.042,0,w-f+.143,.169,.223,0x9d5236)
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
    b(u,1.127,.082,.34,3.619,.272,j?0xc88b66:hueso)
    b(u,2.858,.107,.465,.164,.358,hueso)
    if(d.detalle)b(u,.654,.129,.411,.218,.317,hueso)
   }
  }
  if(d.detalle){
   for(const t of lado){
    const v=t*(f*.5+.215)
    for(let j=0;j<3;j++)b((j-1)*3.13,2.982,v,.217,.058,.182,luz)
    if(j){
     for(let i=-23;i<=23;i++)d.viga(i*.228,3.319,v,i*.221,3.431,v-.45*t,.049,i%2?0xb86144:0xbe6a43)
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

// Entre el paso curvo de la portería y el carril que llega a las casas.
// El alero gira con la planta en vez de seguir el eje del cerramiento.
function pabellonAlameda(d){
 d.orientar(-2559.6,-2114.5,-.23)
 const {b}=cara(d,0,0)
 // Retiro bajo la cubierta para conservar la palma y el seto existentes.
 b(-.592,1.147,-1.907,8.193,4.387,4.251,0xe6cda1)
 b(1.23,1.089,1.959,4.536,4.445,3.722,0xefdfc0)
 b(-.592,3.139,0,8.259,.52,8.07,0xede4d0)
 b(-.592,3.452,0,8.417,.134,8.21,hueso)
 d.tejado(-.592,3.51,0,8.447,.954,8.229,arcilla)
 for(const [x,z,a,w,n] of [[1.218,3.837,0,4.107,4],[-2.806,.234,0,3.199,2],
   [3.498,0,PI/2,6.711,5],[-.592,-4.055,PI,6.791,6],[-4.714,-1.901,-PI/2,3.536,3]]){
  const {b,vidrio}=cara(d,x,z,a)
  vidrio(0,1.736,.033,w,2.041,n,hueso)
  b(0,.527,.028,w+.14,.217,.387,arena)
  if(d.detalle)for(let i=0;i<=n;i++){
   const u=w*(i/n-.5)
   b(u,1.682,.176,.068,2.076,.094,hueso)
  }
 }
 b(-3.996,1.224,3.482,.321,3.617,.374,hueso)
 if(d.detalle){
  for(const t of lado)for(let j=0;j<41;j++){
   const u=(j-20)*.203
   d.viga(u-.592,3.528,t*4.127,u*.802-.592,3.721,t*3.293,.065,j%3?0xb65137:0xbe603b)
  }
  b(-2.821,2.846,3.416,2.724,.104,.296,luz)
 }
 d.orientar()
}
export const buenaEste=[
 {id:'buena-brizo-pabellon',n:'Brizo · Caseta y acceso',dir:'Calle 99 #58-46',
  fuente:'https://images.trvl-media.com/lodging/35000000/34760000/34758300/34758245/2b89a128.jpg?impolicy=resizecrop&ra=fill&rh=575&rw=575',
  alcance:'Foto de la entrada',...vista(brizo,-8.08,5.12,-5.03,-4.58,-.101,16,5.99),
  ocultar:[[-2723.7,-1968.5]],dibujar:pabellonBrizo},
 {id:'buena-bonavista-pabellon',n:'Altos de Bonavista · Escalinata',dir:'Calle 99 #58-112',
  fuente:'https://cdn2.infocasas.com.uy/repo/img/6827858db3071_infocdn__365222320231109024150jpeg.jpeg',
  alcance:'Foto de la entrada',...vista(bonavista,-1.4,5.2,-1.95,-2.56,-.017,13.4,5.89),
  ocultar:[[-2691.8,-2022.9]],dibujar:pabellonBonavista},
 {id:'buena-santillana-entrada',n:'Santillana · Pabellones',dir:'Calle 99 #56-48 · Carrera 56',
  fuente:'https://image1.slideserve.com/1937231/slide6-l.jpg',
  alcance:'Planta del proyecto y foto parcial',...vista(santillana,7.8,2.2,8.27,-9.3,.012,17,3.55),
  ocultar:[[-2834.9,-1789.3],[-2828.7,-1801.2]],dibujar:pabellonesSantillana},
 {id:'buena-alameda-entrada',n:'Alameda Campestre · Pabellón de la carrera 64',dir:'Carrera 64 #98-90',
  fuente:'https://caracoltv.brightspotcdn.com/dims4/default/c7d25b9/2147483647/strip/true/crop/1280x720%2B0%2B0/resize/1280x720%21/format/webp/quality/75/?url=https%3A%2F%2Fcaracol-brightspot.s3.us-west-2.amazonaws.com%2F88%2F22%2Fc14c1efb44d5b0d29aaa9cee2e75%2Fconjunto-con-fraudes-de-energia.jpg',
  alcance:'Foto parcial de la entrada',...vista(alameda,13.21,6.74,14.549,-1.04,-.074,8.6,4.46),
  ocultar:[[-2559.6,-2114.5]],dibujar:pabellonAlameda}
]
