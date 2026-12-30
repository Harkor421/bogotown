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
 b(-2.445,1.061,1.601,4.465,4.012,3.159,muro)
 b(2.894,1.043,1.606,1.114,4.036,3.193,muro)
 b(-.592,3.139,-.482,8.259,.52,7.106,0xede4d0)
 b(2.955,3.139,3.489,1.056,.52,.922,0xede4d0)
 b(-.592,3.452,0,8.417,.134,8.21,hueso)
 d.tejado(-.592,3.51,0,8.447,.954,8.229,arcilla)
 for(const [x,z,a,w,n] of [[3.498,-.401,PI/2,6.711,5],[-.592,-4.055,PI,6.791,6],[-4.714,-.471,-PI/2,6.552,4]]){
  const {b,vidrio}=cara(d,x,z,a)
  vidrio(0,1.736,.033,w,2.041,n,hueso)
  b(0,.527,.028,w+.14,.217,.387,arena)
  if(d.detalle)for(let i=0;i<=n;i++){
   const u=w*(i/n-.5)
   b(u,1.682,.176,.068,2.076,.094,hueso)
  }
 }
 // Dos ventanillas divididas por montantes y vidrios pequeños en los bordes.
 // El antepecho de la derecha está revestido de piedra por dentro.
 b(-2.418,.272,3.229,4.542,1.036,.447,muro)
 b(-2.418,2.521,3.24,4.549,.646,.498,muro)
 for(const [x,i] of [[-3.556,0],[-1.339,1]]){
  b(x,1.495,3.222,2.163,1.449,.119,marco)
  b(x,1.49,3.304,2.067,1.332,.072,i?sombra:cristales[3])
  b(x,1.392,3.396,.067,1.207,.061,marco)
  b(x+.297,1.938,3.364,.716,.386,.053,0x948671)
  b(x,1.768,3.392,1.348,.039,.051,marco)
  b(x,.811,3.441,2.211,.065,.184,marco)
  if(d.detalle){
   for(const t of lado){
    b(x+t*.781,1.496,3.394,.043,1.411,.067,marco)
    b(x+t*1.032,1.497,3.412,.039,1.435,.065,marco)
    for(let j=-2;j<=2;j++)b(x+t*.906,1.493+j*.267,3.407,.236,.034,.052,marco)
   }
   if(i){
    for(let j=0;j<5;j++)for(let k=0;k<6;k++){
     const u=x+(k-2.5)*.234+(j%2?.038:-.028)
     b(u,.881+j*.086,3.361,.222,.083,.035,[arena,gris,0xccb497,0xa28870][(j*3+k)%4])
    }
    b(x,1.279,3.367,1.478,.103,.042,0x605041)
   }
  }
 }
 b(-1.331,2.431,3.499,2.106,.283,.048,0xddd3be)
 d.panel(-1.331,2.425,3.538,0,1.231,.174,'alameda-placa-64',g=>{
  g.font='bold 103px Georgia'
  g.textAlign='center'
  g.fillStyle='#383533'
  g.fillText('CAR. 64 N° 98 90',512,102,976)
 })
 // Cornisa y luminarias del alero. El pórtico sobresale hacia la calle.
 b(-2.504,3.022,3.672,4.625,.576,1.039,muro)
 for(const y of [3.358,3.464])b(-2.504,y,3.726,4.659,.083,1.094,marco)
 for(const x of [-4.093,-2.634,-1.133]){
  d.tronco(x,2.726,3.737,.102,.102,.043,luz)
  if(d.detalle)d.tronco(x,2.755,3.737,.136,.136,.032,gris)
 }
 // La curva deja un vano real en el frente. La bóveda interior
 // repite el arco a menor escala sobre el cristal de la puerta.
 const paso=1.137
 function arco(z,r,h,f,w,y){
  d.superficie(paso,y,z,'Arco de Alameda Campestre',T=>{
   const s=new T.Shape()
   s.moveTo(-w/2,0)
   s.lineTo(-r,0)
   s.quadraticCurveTo(0,h*2,r,0)
   s.lineTo(w/2,0)
   s.lineTo(w/2,h+.334)
   s.lineTo(-w/2,h+.334)
   s.closePath()
   const geometria=new T.ExtrudeGeometry(s,{depth:f,curveSegments:d.detalle?28:12,bevelEnabled:false})
   geometria.translate(0,0,-f/2)
   return {geometria}
  })
 }
 arco(4.004,.947,.643,.811,2.956,2.741)
 arco(3.424,.973,.598,.275,2.554,2.383)
 for(const s of lado){
  b(paso+1.153*s,1.234,3.723,.329,3.054,.617,muro)
  b(paso+1.153*s,2.729,3.804,.393,.082,.699,0xd9cebd)
  b(paso+s*.983,1.269,3.243,.057,2.381,.109,marco)
  b(paso+s*.852,1.256,3.248,.219,2.269,.067,cristales[1])
 }
 b(paso,.065,2.179,2.122,.219,4.628,0xc0ad90)
 b(paso,.149,4.418,2.083,.086,.192,arena)
 b(paso,1.496,.319,1.951,2.675,.135,sombra)
 d.ventanaArco(paso,1.281,.402,1.514,2.233,.073,0x192326)
 b(paso,2.49,3.218,1.991,.096,.114,marco)
 d.tronco(paso,2.844,3.101,.086,.063,.167,luz)
 for(const [x,a] of [[2.311,-PI/2],[-.192,PI/2]]){
  const {b,vidrio}=cara(d,x,1.819,a)
  vidrio(0,1.466,.023,2.644,1.717,4,marco)
  b(0,.464,.051,2.772,.509,.13,hueso)
 }
 if(d.detalle){
  for(const t of lado){
   b(paso+t*.725,1.264,3.269,.044,2.316,.059,marco)
   b(paso+t*.119,1.165,3.227,.033,.611,.046,acero)
  }
  for(let j=0;j<2;j++)b(paso,3.619-.21*j,4.416,2.932,.021,.016,0xb2ab9f)
  for(const t of lado)for(let j=0;j<41;j++){
   const u=(j-20)*.203
   d.viga(u-.592,3.528,t*4.127,u*.802-.592,3.721,t*3.293,.065,j%3?0xb65137:0xbe603b)
  }
 }
 // Reja lateral y jardines de la foto. El carril de las casas pasa a la derecha.
 b(2.958,.338,3.883,1.013,.62,.137,marco)
 b(2.958,1.535,3.883,1.013,.087,.137,marco)
 d.perfiles(2.952,1.042,3.887,.938,.901,.064,5,false,marco)
 d.adoquin(paso,7.383,2.233,5.745,empedrado)
 seto(d,-2.301,5.616,4.242)
 seto(d,-2.272,6.833,4.209)
 seto(d,2.878,5.121,.876)
 d.esfera(-2.282,1.209,5.079,.298,.969,.334,verde)
 d.esfera(2.913,.865,4.968,.482,.692,.481,0x305330)
 if(d.detalle)for(let i=0;i<16;i++){
  const x=-2.034+i*.109,z=7.079+.103*sin(i*3.42)
  d.esfera(x,.549+.118*cos(i*4.67),z,.123,.104,.109,i%3?0xbf4783:0xe273ac)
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
  alcance:'Planta del proyecto y vista desde los juegos. Frente y huecos estimados',...vista(santillana,7.8,2.2,8.27,-9.3,.012,17,6.68),
  ocultar:[[-2834.9,-1789.3],[-2828.7,-1801.2]],dibujar:pabellonesSantillana},
 {id:'buena-alameda-entrada',n:'Alameda Campestre · Pabellón de la carrera 64',dir:'Carrera 64 #98-90',
  fuente:'https://www.elheraldo.co/resizer/v2/JSVUXBQP2JCWJMVSECWOFBJK3Y.jpeg?auth=fa7a619bc5798f9168856333fba5f321e3c514c5fcc8883c1b00d0702807393d&height=675&quality=70&smart=true&width=1200',
  alcance:'Frente y arco según dos fotos · altura y fondo estimados',...vista(alameda,13.56,6.74,13.75,-.101,-.096,8.6,4.46),
  ocultar:[[-2559.6,-2114.5]],dibujar:pabellonAlameda}
]
