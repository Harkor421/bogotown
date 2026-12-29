// Casa Riomar 58. Planta © colaboradores de OpenStreetMap, ODbL.
// Fotos de referencia y partes sin documentar en source/barranquilla/norte/rioPlacas.md.
const X=-1646.7,Z=-1196.3,A=2.636,H=6.68
const {cos,sin,atan2,PI}=Math
const cal=0xf1efe7,blanco=0xfcfaf1,gris=0xcacbc3,marfil=0xe6ddcb,
 perfil=0x282927,acero=0x99948a,madera=0xb27d51,roble=0xcc9566,
 oliva=0x738645,cristal=0x689195
const y0=.411,y1=3.523
function punto(x,z){return [X+x*cos(A)+z*sin(A),Z-x*sin(A)+z*cos(A)]}

function matera(d,b,x,y,z,h,t){
 b(x,y+.324*h,z,.443*h,.648*h,.443*h,0x514e45)
 b(x,y+.647*h,z,.496*h,.068*h,.496*h,0x696051)
 b(x,y+.688*h,z,.424*h,.034*h,.424*h,0x6c5042)
 for(let i=0;i<9;i++){
  const a=2.4*i,r=(.161+.114*(i%2))*h
  const u=x+cos(a)*r,v=z+sin(a)*r,k=y+h*(1.26+.31*sin(i*5.3))
  d.viga(x,y+.697*h,z,u,k,v,.038*h,t)
  d.esfera(u,k,v,.078*h,.197*h,.062*h,i%2?t:oliva)
 }
}

// Entrada retranqueada con paños esmerilados y tirador de bronce.
function acceso(d,b){
 const x=-1.916,z=6.351
 b(-1.659,1.785,6.185,4.866,2.987,.318,cal)
 b(-4.034,1.81,7.21,.144,3.001,2.219,madera)
 b(x,1.443,z,2.429,2.598,.107,perfil)
 for(const s of [-1,1]){
  b(x+s*.911,1.443,z+.068,.467,2.456,.044,0xb6c6bd)
  b(x+s*.67,1.441,z+.097,.049,2.546,.044,perfil)
 }
 b(x,1.413,z+.071,1.262,2.488,.086,0x322e29)

 if(d.detalle){
  for(let i=0;i<12;i++)b(x,.272+i*.198,z+.118,1.242,.009,.012,0x423b37)
  for(let i=0;i<21;i++)b(-3.932,1.802,6.402+i*.094,.123,3.074,.062,i%3?madera:roble)
  for(const y of [.866,1.821])b(x+.396,y,z+.201,.028,.049,.142,0xa38258)
  b(x+.396,1.341,z+.268,.037,1.156,.047,0xb69867)
  d.tronco(x,3.167,7.384,.099,.098,.041,0xffe8b3)
  b(-.373,1.606,6.371,.073,.144,.068,perfil)
  b(.209,1.581,6.368,.101,.088,.048,0x68655d)
 }
 b(-1.627,-.145,7.451,5.068,.617,2.366,0xd9d6cf)
 b(-1.627,.176,7.463,5.143,.047,2.383,0xe5e2da)
 b(x,.214,6.86,1.245,.025,.654,0x585146)
 b(x,.231,6.852,1.143,.015,.531,0x968e7d)
 for(let j=0;j<3;j++)b(x,.103-j*.085,8.797+j*.306,1.847,.162,.325,0xd4cebe)
 for(let j=0;j<4;j++)b(-3.521+j*.109,.619,7.437,.1,.053,1.537,roble)
 for(const v of [6.793,8.085]){
  b(-3.358,.248,v,.443,.045,.046,perfil)
  for(const s of [-1,1])b(-3.358+s*.194,.423,v,.048,.403,.045,perfil)
 }
 matera(d,b,.174,.2,7.249,.818,oliva)
 // La placa de calle sirve de referencia en el recorrido. Se conserva
 // libre el vano fotografiado de la puerta.
 b(-3.857,.786,8.288,.375,2.253,.193,cal)
 d.panel(-3.857,1.618,8.397,0,.361,.119,'rio58-placa',g=>{
  g.font='bold 112px system-ui'
  g.fillStyle='#332c21'
  g.textAlign='center'
  g.fillText('85-25',512,104,931)
 })
 // Dos plazas descubiertas según la ficha. El césped queda a la
 // izquierda de las bandas de rodamiento.
 d.adoquin(3.163,13.628,4.992,10.387,0xb9b4a9)
 for(let j=0;j<14;j++)d.adoquin(-1.914,9.998+j*.633,1.572,.503,0xccc5b3)
}

function cuerpo(d,b){
 // El borde de la calle baja respecto al patio. La planta de arriba
 // tiene un recorte lateral donde se abre el balcón de la alcoba.
 b(-1.421,-.038,.319,5.371,.802,11.995,cal)
 b(-1.402,.386,.282,5.334,.049,11.959,marfil)
 b(2.404,1.451,5.176,3.396,3.587,6.219,cal)
 b(-4.048,1.759,.229,.143,3.002,12.071,cal)
 // Puerta corredera de la sala al fondo. Dos de los tres paños
 // se dejan abiertos para que se vea la sala amueblada.
 for(const x of [-3.728,.985])b(x,1.813,-5.627,.674,2.931,.187,cal)
 for(const x of [-3.382,-2.058,-.726,.628])b(x,1.757,-5.727,.058,2.679,.104,perfil)
 for(const y of [.445,3.074])b(-1.378,y,-5.721,4.076,.054,.122,perfil)
 b(-2.713,1.753,-5.729,1.273,2.572,.052,cristal)
 b(-1.388,3.167,-5.648,4.127,.126,.211,cal)
 // Paño lateral de la sala y ventanas altas al patio de la piscina.
 b(1.258,.92,-1.811,.13,1.432,7.838,cal)
 b(1.267,2.798,-1.812,.154,.927,7.865,cal)
 for(const [z,l] of [[-5.091,1.234],[-.225,4.827]])b(1.269,1.923,z,.147,1.232,l,cal)
 b(1.273,1.991,-3.562,.178,.856,2.01,perfil)
 b(1.372,1.99,-3.564,.034,.726,1.879,0x45676d)
 b(1.41,1.995,-3.565,.047,.738,.051,perfil)
 b(-1.386,3.263,1.221,5.461,.176,14.217,cal)
 b(2.732,3.28,5.211,2.827,.198,6.239,blanco)
 b(-1.398,4.987,1.219,5.42,3.268,14.142,cal)
 b(2.712,4.995,5.193,2.863,3.276,6.254,cal)
 b(-1.386,H,1.226,5.595,.146,14.325,blanco)
 b(2.751,H,5.187,2.876,.142,6.392,blanco)
 // Los vanos negros del alzado del patio sirven de referencia de
 // material para los paños no visibles en la foto de la entrada.
 for(const s of [-1,1]){
  const z=s<0?-5.879:8.311
  const xs=s<0?[-2.791,-.315]:[-2.647,-.243,2.449]
  for(const x of xs){
   b(x,5.094,z,2.088,1.374,.149,perfil)
   b(x,5.094,z+s*.068,1.975,1.277,.085,0xacc0b8)
   b(x,5.094,z+s*.135,.053,1.292,.045,perfil)
   b(x,4.389,z+s*.131,2.145,.073,.21,blanco)
  }
 }
 b(-1.427,6.469,-6.247,5.557,.168,1.006,blanco)
 b(-1.427,6.571,-6.716,5.599,.163,.078,gris)
 b(2.398,1.781,8.294,2.659,1.842,.116,perfil)
 for(let j=0;j<3;j++)b(1.546+.851*j,1.785,8.383,.81,1.721,.05,0xb1b6aa)
 for(let j=0;j<3;j++){
  b(-4.131,4.988,-2.863+j*4.247,.102,1.348,1.897,perfil)
  b(-4.197,4.989,-2.866+j*4.247,.042,1.231,1.791,cristal)
 }
}

function sala(d,b){
 if(!d.detalle)return
 // Abertura al patio. Mueble bajo y sillón del lado del ventanal.
 b(-3.884,1.791,-2.685,.138,1.18,2.048,perfil)
 b(-3.805,1.793,-2.685,.037,1.118,1.985,0x242523)
 b(-3.603,.717,-2.709,.69,.419,2.866,madera)
 b(-3.598,.963,-2.703,.721,.072,2.944,roble)
 for(let j=0;j<3;j++)b(-3.249,.711,-3.563+j*.868,.033,.347,.816,0x918678)
 b(.462,.729,-2.633,1.056,.531,3.37,0xcaaf89)
 b(.912,1.019,-2.64,.222,.772,3.39,0xd6bd97)
 for(let j=0;j<3;j++)b(.352,.962,-3.705+j*1.067,.867,.211,1.038,0xdbcaad)
 b(-1.343,.426,-2.644,2.478,.024,3.565,0xcac2b1)
 b(-2.165,.748,-.71,.951,.524,.816,0xaaa494)
 b(-2.158,.984,-.36,.932,.776,.133,0x8c8d83)
 b(-3.946,1.518,-.641,.079,2.223,1.131,roble)
 // Comedor y cocina abiertos, al otro lado de la sala.
 b(-1.881,1.194,1.996,1.36,.059,2.337,0x526468)
 for(const s of [-1,1])for(const t of [-1,1])b(-1.88+s*.56,.796,2.021+t*.994,.05,.841,.05,acero)
 for(const s of [-1,1])for(let j=0;j<3;j++){
  const x=-1.88+s*.953,z=1.217+j*.773
  b(x,.697,z,.417,.578,.501,0x857e6c)
  b(x+.201*s,1.09,z,.077,.775,.526,0x998d7b)
 }
 for(let j=0;j<2;j++)for(let i=0;i<18;i++){
  const p=i*PI/9,q=p+PI/9,u=.43-j*.087,v=2.577-j*.134
  d.viga(-1.884+u*cos(p),v,1.981+u*sin(p),-1.884+u*cos(q),v,1.981+u*sin(q),.018,0xffe5b5)
 }
 for(const s of [-1,1])b(-1.882+s*.386,2.869,1.984,.012,.811,.013,acero)
 b(-1.788,.848,5.439,4.307,.926,.788,madera)
 b(-1.795,1.335,5.425,4.371,.078,.889,perfil)
 for(let j=0;j<7;j++)b(-3.629+j*.616,2.42,5.597,.608,.987,.516,roble)
}

function piscina(d,b){
 const x=3.36,z=-7.19,w=2.57,l=5.5
 // La junta gris de borde separa el agua de la terraza blanca.
 b(x,y0-.091,z,w,.129,l,0x2995a9)
 for(const s of [-1,1]){
  b(x+s*(w/2+.133),y0-.081,z,.267,.167,l,blanco)
  b(x,y0-.082,z+s*(l/2+.123),w+.534,.165,.249,blanco)
 }
 if(!d.detalle)return
 // Los cuatro peldaños someros quedan al extremo de las asoleadoras.
 d.losa(x,y0-.017,z,w,l,(g,W,L)=>{
  const grad=g.createLinearGradient(0,0,0,L)
  grad.addColorStop(0,'#14758b')
  grad.addColorStop(.63,'#30afbc')
  grad.addColorStop(1,'#80cfcc')
  g.fillStyle=grad
  g.fillRect(0,0,W,L)
  for(let j=1;j<=4;j++){
   g.fillStyle='rgba(209,242,221,.42)'
   g.fillRect(0,L-L*j*.059,W,.034*L)
   g.fillStyle='#458faa'
   g.fillRect(0,L-L*j*.059,W,.006*L)
  }
  g.fillStyle='rgba(248,248,219,.48)'
  for(let j=0;j<96;j++)g.fillRect((j*733)%W,(j*217)%L,42+32*cos(j*.693),1.333)
 },true)
}

function terraza(d,b){
 // Baranda oscura, piso de lamas y pérgola corta sobre la corredera.
 b(2.687,3.369,-.249,2.841,.288,4.684,blanco)
 b(4.631,3.386,1.677,1.121,.281,.843,cal)
 b(2.693,y1,-.254,2.84,.065,4.635,0xc39165)
 if(d.detalle)for(let i=0;i<18;i++)b(1.391+i*.156,y1+.037,-.26,.008,.012,4.606,0x8c684d)
 b(1.353,4.695,-.173,.115,2.328,2.788,perfil)
 for(let j=0;j<3;j++)b(1.414,4.693,-1.054+j*.889,.057,2.172,.84,j===0?0x687d75:0x729a96)
 for(const y of [3.647,4.554]){
  b(2.718,y,-2.537,2.864,.063,.059,perfil)
  b(4.067,y,-.669,.064,.062,3.747,perfil)
 }
 d.perfiles(2.708,4.106,-2.538,2.731,.971,.054,22,false,perfil)
 if(d.detalle)for(let j=0;j<21;j++)b(4.064,4.102,-2.508+j*.186,.046,.945,.052,perfil)
 b(1.859,5.975,-.184,1.193,.086,3.783,cal)
 for(const z of [-1.966,-.202,1.582]){
  b(1.875,5.914,z,1.203,.075,.079,perfil)
  d.viga(1.338,5.51,z,2.082,5.905,z,.029,perfil)
 }
 if(d.detalle){
  for(let j=0;j<23;j++)b(1.886,5.934,-1.934+.153*j,1.15,.016,.027,gris)
  for(const [x,z] of [[1.795,-1.856],[1.808,1.519]])matera(d,b,x,y1+.049,z,.726,oliva)
  b(3.468,3.807,-.581,.761,.479,1.912,0x847869)
  b(3.782,4.034,-.568,.137,.726,1.913,0x6f685e)
  for(let j=0;j<2;j++)b(3.397,3.989,-1.011+j*.869,.602,.173,.84,0xdfdad0)
  b(2.584,3.823,-.553,.657,.455,1.174,0x554941)
  b(2.57,3.825,.716,.725,.439,.652,0xccc1aa)
  b(2.575,4.104,.994,.754,.743,.103,0xe5dac7)
 }
 // Tramo de peldaños abiertos e ingreso lateral al balcón.
 const dz=.255,dy=(y1-y0)/16
 for(let j=0;j<16;j++)b(4.634,y0+dy*(j+1)-.057,-2.704+j*dz,1.011,.119,.277,madera)
 for(const s of [-1,1]){
  const x=4.635+s*.449
  d.viga(x,.459,-2.882,x,3.421,1.196,.057,perfil)
  d.viga(x,1.452,-2.813,x,4.464,1.159,.036,acero)
  for(let i=0;i<4;i++)b(x,1.013+i*dy*5,-2.705+i*dz*5,.04,.997,.042,acero)
 }
}

function patio(d,b){
 // Pasillo lateral, solárium y patio posterior en tres bandas.
 b(-1.155,.15,-8.052,5.925,.521,4.741,cal)
 b(1.533,.14,-4.977,.552,.539,1.572,cal)
 b(3.308,.156,-1.046,3.978,.507,6.293,cal)
 b(5.06,.154,-7.184,.311,.515,5.991,cal)
 b(3.529,.167,-10.276,3.554,.486,.176,cal)
 b(-4.071,1.654,-8.01,.161,3.451,4.776,cal)
 b(5.278,1.763,-4.101,.154,3.546,12.575,cal)
 b(.602,1.773,-10.346,9.452,3.503,.148,cal)
 b(4.609,2.993,2.132,1.218,.354,.148,cal)
 for(const z of [-9.168,-6.131,-3.428,-.508]){
  b(5.166,2.408,z,.073,.228,.17,perfil)
  b(5.163,2.299,z,.079,.057,.177,0xffdb99)
 }
 b(-3.024,1.725,-9.521,2.116,3.011,1.55,gris)
 b(-3.017,3.208,-9.497,2.327,.167,1.764,blanco)
 b(-2.2,1.681,-8.735,.097,2.339,.097,perfil)
 b(-3.015,1.678,-8.71,1.351,2.197,.101,perfil)
 b(-3.01,1.681,-8.64,1.247,2.078,.042,0xa9c0b9)
 // Asientos junto a la palmera y la hamaca de cuerda.
 for(const x of [-1.298,-.423]){
  b(x,.673,-8.479,.823,.498,.724,0x49463e)
  b(x,.987,-8.781,.846,.729,.142,0x47443d)
  b(x,.878,-8.441,.752,.189,.567,0x8f917a)
 }
 b(-.749,.654,-7.455,1.574,.481,.668,0x453e34)
 b(-.775,.921,-7.443,1.614,.078,.695,0x56544c)
 b(-3.57,.739,-7.367,.669,.629,1.28,perfil)
 b(-3.578,1.185,-7.421,.727,.298,1.243,acero)
 d.arbol(.773,-9.749,5.284,'palma')
 if(!d.detalle)return
 d.viga(-1.841,1.835,-9.495,-2.022,2.062,-9.488,.019,marfil)
 d.viga(.367,1.822,-9.495,.775,2.286,-9.731,.019,marfil)
 for(let i=0;i<14;i++){
  const x=-1.833+i*.169,t=(i-6.5)/7
  const y=1.237+.679*t*t,h=1-t*t
  b(x,y,-9.494,.171,.036,.618*h,0xe2d8bb)
  b(x,y-.074,-9.499+.305*h,.018,.133,.016,marfil)
 }
 for(const x of [1.849,3.326]){
  b(x,.734,-3.015,.709,.096,1.452,0xc0b6a5)
  b(x,.802,-3.198,.691,.071,1.014,marfil)
  d.viga(x,.718,-3.691,x,.459,-3.674,.061,acero)
  d.viga(x,.719,-2.341,x,.457,-2.346,.061,acero)
  for(let j=0;j<7;j++)b(x,.846+j*.074,-2.785+j*.074,.71,.075,.083,marfil)
 }
 matera(d,b,1.373,y0,-9.654,.929,0x69964c)
}
const [x,z]=punto(-.526,23.043),[u,v]=punto(-1.225,7.166)
export const rioPlacas=[{
 id:'riomar-casa-85-25',n:'Casa Riomar 58',dir:'Carrera 58 #85-25 · Riomar',
 fuente:'https://www.vrbo.com/es-es/p11100421?containsVideo=false',
 alcance:'Puerta, sala, escalera, balcón y piscina según fotos · alzado superior de calle y posición del patio estimados',
 x,z,a:atan2(u-x,z-v),elevacion:-.074,radio:114,
 ocultar:[[X,Z]],alturaJuego:H,pisosJuego:2,
 edificio:{x:X,z:Z,h:H,ancho:8.24,encuadre:.52,nombre:'Casa Riomar 58'},
 dibujar(d){
  d.orientar(X,Z,A)
  const b=(x,y,z,w,h,f,c)=>d.caja(x,y,z,w,h,f,0,c)
  cuerpo(d,b)
  acceso(d,b)
  sala(d,b)
  piscina(d,b)
  terraza(d,b)
  patio(d,b)
  d.orientar()
 }
}]
