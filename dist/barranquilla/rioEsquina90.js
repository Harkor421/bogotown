// Calle 90 y carrera 53. Dos frentes comerciales independientes en una sola
// planta de mapa, con Barú al lado. Ver las correspondencias en rioEsquina90.md.
const {atan2,PI,sin,cos}=Math
const cal=0xf5f4ed,perla=0xe3e2d9,grafito=0x333a3f,hierro=0x262e2f,
 roble=0xa86646,caoba=0x78503b,ladrillo=0xceae8b,marfil=0xe8dfc6,
 local=[-2151.3,-1221,-2.215],baru=[-2123.6,-1214,.9878]

function eje(d){
 return (a=0,x=0,z=0)=>{
  const m=cos(a),s=sin(a)
  function b(u,y,v,w,h,f,t){
   d.caja(x+u*m+v*s,y,z-u*s+v*m,w,h,f,a,t)
  }
  function cristal(u,y,v,w,h,t){
   d.cristalClaro(x+u*m+v*s,y,z-u*s+v*m,w,h,.018,t,a)
  }
  function ventana(u,y,v,w,h,t,n=2){
   b(u,y,v,w+.128,h+.129,.142,perla)
   b(u,y,v+.075,w,h,.061,t)
   if(!d.detalle)return
   for(let i=1;i<n;i++)b(u+w*(i/n-.5),y,v+.113,.046,h,.054,grafito)
   cristal(u,y,v+.152,w,h,0x95acb3)
   b(u,y-h*.5-.052,v+.082,w+.266,.087,.247,cal)
  }
  return {b,cristal,ventana}
 }
}

// La toma de calle permite contar los paños y el color de los avisos.
// El dibujo de la mampostería y las manchas de color no transcriben marcas.
function hiladas(g){
 g.fillStyle='#d9c9ad';g.fillRect(0,0,1024,128)
 const color=['#bfa989','#c9b291','#d4bd9f','#ceb798','#d4bea0']
 for(let j=0;j<10;j++){
  const v=j===9,w=v?11:31
  for(let i=-1;i<1024/w;i++){
   g.fillStyle=color[(i+8+j*11+Math.floor(sin(2.01*i+j)*4))%5]
   g.fillRect(i*w+(j%2?w*.5:0),j*11,w-1.2,v?28:9.7)
  }
 }
}
function letrero(g){
 g.textAlign='center';g.textBaseline='middle'
 g.shadowColor='rgba(39,35,31,.45)';g.shadowOffsetY=5;g.shadowOffsetX=4;g.shadowBlur=3
 g.fillStyle='#232b35';g.font='italic bold 107px Georgia, serif'
 g.fillText('Pilar Cubillos',516,60,967)
}
function subtitulo(g){
 g.fillStyle='#212630';g.font='bold 107px Georgia, serif'
 g.textAlign='center';g.textBaseline='middle';g.fillText('Art Gallery',510,65,986)
}

function comercios(d){
 d.orientar(...local)
 const lado=eje(d),{b,cristal}=lado()
 // Los cuerpos son contiguos. Se reserva una crujía para el frente de la
 // galería y otra hacia la 90, bajo el voladizo y la terraza.
 b(-1.077,3.28,-6.71,13.102,8.95,7.653,cal)
 b(-1.071,1.165,-10.828,13.036,4.592,.636,cal)
 b(5.718,3.022,-6.659,.501,8.434,7.55,perla)
 b(0,3.348,4.146,15.272,9.088,8.05,ladrillo)
 b(-.944,3.344,-1.398,13.389,9.072,3.055,perla)
 b(6.748,3.188,-1.406,1.96,8.657,3.071,cal)
 b(0,-.237,10.116,15.276,2.102,3.911,perla)
 b(0,3.89,9.733,15.276,.311,3.29,perla)
 b(0,7.11,9.733,15.276,.303,3.29,0x485b56)
 b(-7.49,3.81,9.628,.281,7.045,3.035,perla)
 // Banda de ladrillo, cuatro vitrinas en planta baja y dos tiendas arriba.
 b(0,4.218,11.208,15.382,.876,.237,ladrillo)
 b(0,7.95,11.154,15.371,2.02,.287,ladrillo)
 b(-7.454,8.248,4.167,.251,1.344,13.866,ladrillo)
 b(7.415,8.177,-1.276,.249,1.123,2.931,perla)
 b(-.974,7.938,-2.79,13.422,2.014,.231,cal)
 d.cieloRaso(0,3.742,10.763,15.161,.064,1.165,0xddd9c9)
 for(const x of [-7.477,-3.778,0,3.778,7.477]){
  b(x,2.27,10.212,.326,2.964,.423,cal)
  b(x,2.303,8.41,.306,3.047,.51,0x686053)
 }
 const paños=[0x254744,0x36554c,0x6f837e,0x72664c]
 for(let j=0;j<4;j++){
  const x=(j-1.5)*3.764
  b(x,2.321,8.242,3.574,2.814,.133,paños[j])
  b(x,1.194,9.013,3.021,.842,.711,0x5e6e60)
  for(const s of [-1,1])b(x+1.708*s,2.259,10.317,.055,2.909,.103,hierro)
  cristal(x,2.311,10.34,3.421,2.797,0x488675)
  if(!d.detalle)continue
  for(const s of [-1,1]){
   b(x+.598*s,2.285,10.339,.023,2.811,.034,0x668e81)
   b(x+.598*s,1.937,10.426,.037,.539,.059,perla)
   b(x+1.137*s,3.71,10.824,.169,.031,.169,0xfff5cf)
  }
  for(let k=0;k<3;k++)b(x-1.11+k*.941,1.766+.369*k,8.644,.756,.209,.475,
   [0xcdaa6d,0x5f8e7a,0xb9c9bb][(k+j)%3])
 }
 for(let j=0;j<10;j++){
  const x=-6.805+j*1.514
  b(x,5.793,10.561,1.513,2.47,.122,[0x2f5351,0x426167,0x2c4852][j%3])
  b(x-.75,5.777,11.059,.041,2.401,.105,0x518777)
  cristal(x,5.786,11.087,1.496,2.362,j<5?0x437e7a:0x508576)
  if([5,6,8].includes(j)){
   b(x,5.794,11.014,1.483,2.361,.023,0xe5ccd2)
   if(d.detalle)for(let k=0;k<3;k++)b(x,5.821-k*.146,11.034,1.147-.162*k,.066,.01,0xc6989e)
  }
 }
 b(-.19,5.768,11.06,.144,2.413,.137,grafito)
 b(7.477,5.739,11.052,.247,2.355,.207,cal)
 b(7.539,5.763,10.045,.208,2.31,2.06,0x41645f)
 b(7.436,2.282,9.205,.086,2.93,1.98,0x41544d)
 costadoTienda(d)
 // Las dos placas altas y las tres pequeñas se dejan sin texto ilegible.
 d.esfera(-3.58,7.865,11.34,1.095,.596,.136,0xf2eee4)
 b(-3.58,7.79,11.498,1.631,.071,.036,0x95795a)
 d.esfera(4.143,7.997,11.352,.315,.308,.089,0xda8c91)
 b(4.143,7.694,11.36,1.435,.134,.081,0x9b7069)
 b(-5.411,4.191,11.371,.809,.226,.158,caoba)
 b(-1.079,4.234,11.367,1.484,.314,.147,0x20508e)
 b(.184,4.234,11.366,.945,.293,.136,0xe1ae39)
 b(5.327,4.183,11.341,.78,.24,.123,grafito)
 for(let i=0;i<2;i++)d.panel((i-.5)*7.681,4.218,11.332,0,7.681,.872,'90-53-banda',hiladas)
 d.panel(0,7.95,11.304,0,15.362,2.018,'90-53-banda',hiladas)
 const {b:cost,ventana}=lado(PI/2)
 cost(-8.934,4.222,7.514,4.685,.86,.246,ladrillo)
 cost(-5.61,7.946,7.514,11.335,2.014,.25,ladrillo)
 for(const v of [1.652,4.93,8.545]){
  for(let j=0;j<2;j++)ventana(-v,2.351+3.405*j,7.604,2.329,1.993,0x456363,3)
 }
 // La rampa se apoya en el terreno. Los coches son referencias de escala.
 d.adoquin(.064,16.042,15.218,8.849,0x686e68)
 b(0,.488,11.56,15.202,.699,1.995,0xd2cfbd)
 b(-6.39,.696,11.434,.678,1.364,.622,0x777667)
 for(const i of [-1,0,1])d.mata(-6.372+.148*i,1.34,11.42,.97+.14*i,1.274*i,0x567d38)
 d.estacionado(-1.791,15.818,.024,0xbcbec2)
 d.estacionado(1.25,15.822,PI-.018,0xefede5)
 d.estacionado(4.208,15.787,-.039,0x343f45,null,true)
 terraza(d,lado)
 galeria(d,lado)
 d.orientar()
}

function costadoTienda(d){
 d.cristalClaro(7.672,5.76,10.081,2.052,2.335,.015,0x80a09e,PI/2)
 d.cristalClaro(7.568,2.283,9.205,1.989,2.927,.015,0x59817b,PI/2)
 for(const z of [8.367,9.893])d.caja(7.633,2.283,z,.059,2.923,.061,0,perla)
}

function terraza(d,lado){
 const {b}=lado()
 const piso=7.967
 b(.023,piso-.071,4.159,14.995,.133,13.793,0xc59e73)
 // Lamas desiguales vistas de dentro y desde la calle.
 for(const [a,x,z,w] of [[0,0,11.002,15.144],[PI/2,7.432,4.047,13.79],[-PI/2,-7.432,4.047,13.79]]){
  const {b:tramo}=lado(a,x,z),n=Math.round(w/(d.detalle?.173:.341))
  tramo(0,9.07,0,w,.083,.135,hierro)
  tramo(0,9.843,0,w,.063,.127,hierro)
  for(let j=0;j<n;j++){
   const h=.88+.237*sin(j*.713)+.133*sin(j*.275)
   tramo(w*((j+.5)/n-.5),9.21+h*.5,.031,d.detalle?.081:.139,1.165+h,.103,
    [0x855d4c,0x775244,0x936952,0x734d3a][j%4])
  }
 }
 for(const x of [-4.853,4.812])for(const z of [.553,4.172]){
  b(x,piso+1.251,z,.119,2.6,.117,hierro)
 }
 for(const z of [.533,4.174])b(0,piso+2.506,z,9.918,.195,.208,caoba)
 const n=d.detalle?42:12
 for(let i=0;i<n;i++)b(9.858*(i/(n-1)-.5),piso+2.636,2.353,d.detalle?.116:.32,.103,4.131,roble)
 b(-2.792,piso+1.173,-1.167,5.914,2.464,2.95,0xc59a82)
 b(-2.792,piso+2.46,-1.162,6.112,.181,3.013,caoba)
 b(-3.35,piso+.816,.45,2.814,.563,.33,0xedd2c6)
 b(-3.35,piso+.407,1.143,3.07,.873,.964,0xe3ccb2)
 b(-3.35,piso+.871,1.153,3.128,.103,1.077,cal)
 for(let i=0;i<6;i++){
  const x=-5.47+2.126*i,z=i%2?7.432:7.132
  b(x,piso+.223,z,.897,.342,2.024,caoba)
  b(x,piso+.435,z,.891,.146,2.036,0xf48132)
  b(x,piso+.534,z+.727,.763,.131,.394,0xfa9b51)
 }
 for(const x of [-5.712,-2.431,1.611,5.311]){
  b(x,piso+.232,10.308,2.591,.552,.625,0xa4866d)
  for(let i=-1;i<=1;i++)d.mata(x+.804*i,piso+.44,10.258,1.435+.185*i,.775*i,0x537431)
 }
 if(d.detalle){
  for(let j=0;j<40;j++)b(.029,piso-.002,-2.56+j*.344,14.969,.016,.017,0x987653)
  for(let j=0;j<12;j++)b(-5.788+j*.53,piso+1.323,.364,.029,1.997,.03,0xbd8564)
 }
}

function galeria(d,lado){
 // La puerta de madera, los paños opalinos y la jardinera se ven de frente
 // en la foto 2. La foto 1 sitúa la verja delante y el muro alto detrás.
 const [x,z,a]=local
 d.orientar(x-.97*cos(a),z+.97*sin(a),a)
 const {b,cristal}=lado(PI/2)
 b(6.643,3.74,6.921,7.699,8.029,.154,cal)
 b(1.429,3.341,8.721,2.227,7.151,.166,cal)
 b(7.038,-.253,8.043,8.327,1.116,2.337,perla)
 b(8.121,-.386,9.339,3.081,1.014,.293,perla)
 b(8.121,-.423,9.611,3.081,.801,.243,perla)
 for(const [x,y,w,h] of [[5.16,2.041,3.513,2.928],[5.16,5.114,3.513,2.741],[9.41,1.954,2.671,2.635]]){
  b(x,y,7.098,w+.181,h+.175,.194,0xadb4b5)
  b(x,y,7.216,w+.081,h+.071,.132,0x32393e)
  b(x,y,7.293,w,h,.043,0xd4dcd8)
  cristal(x,y,7.334,w,h,0x9bb4be)
 }
 b(5.216,3.579,7.393,3.764,.191,.322,cal)
 b(7.534,1.833,7.079,1.003,2.769,.172,0x624834)
 b(7.206,1.79,7.208,.067,.726,.063,perla)
 if(d.detalle)for(let i=0;i<7;i++)b(7.119+.132*i,1.838,7.189,.079,2.673,.06,0x785338)
 b(9.05,3.32,7.89,4.27,.353,1.805,cal)
 b(9.258,3.604,7.88,3.322,.27,.636,perla)
 for(let i=0;i<14;i++){
  const x=7.73+.232*i
  d.mata(7.883,3.693,-x,.347+.088*sin(i),.76*i,0x6b8042)
  if(i%2)d.esfera(8.054,3.926,-x,.1,.064,.107,0xf5ecdc)
 }
 b(3.199,4.467,7.296,.859,6.688,.658,roble)
 b(7.121,7.26,7.301,7.88,1.017,.623,roble)
 const paleta=[0xaa6a48,0xbc7b55,0xb36d51,0xb77955]
 if(d.detalle){
  for(let i=0;i<37;i++)b(3.193,1.206+i*.18,7.64,.847,.158,.071,paleta[i%4])
  for(let i=0;i<6;i++)b(7.355,6.796+i*.177,7.638,7.467,.156,.066,paleta[(i+2)%4])
 }
 // Rótulos tipográficos generados en el juego, sin copiar el logotipo.
 d.panel(7.044,5.104,-9.04,PI/2,3.817,.953,'galeria-pc',letrero)
 d.panel(7.045,4.514,-10.135,PI/2,1.512,.326,'galeria-arte',subtitulo)
 for(const i of [6.79,10.982]){
  d.tronco(8.548,.733,-i,.25,.179,.663,0x8e8979)
  d.tronco(8.548,1.421,-i,.032,.032,1.385,caoba)
  for(let j=0;j<2;j++)d.esfera(8.548,1.394+j*.635,-i,.34,.241,.356,j?0x578042:0x416d26)
 }
 b(4.789,.134,9.163,3.872,.59,.583,perla)
 for(let i=0;i<9;i++)d.mata(9.236,.416,-3.219-i*.378,.357+.092*sin(i),.357*i,0x718239)
 // Celosía a la izquierda. Se conserva libre el eje de llegada.
 b(3.638,.209,9.425,5.035,.65,.158,0x444540)
 for(const y of [.74,2.717,2.937])b(3.638,y,9.425,5.035,.076,.096,grafito)
 for(let j=0;j<23;j++){
  const v=-1.213-.22*j
  b(-v,1.79,9.425,.057,2.633,.058,grafito)
  if(d.detalle)d.esfera(9.43,3.138,v,.052,.085,.053,0x55504a)
 }
 d.viga(9.249,-.629,-.214,9.262,4.857,-.124,.146,caoba)
 for(let i=0;i<6;i++){
  const z=-.197+1.96*sin(1.16*i),x=9.074+.28*cos(1.01*i),y=6.52+.841*sin(i*3.62)
  d.viga(9.262,4.536,-.124,x,y,z,.053,caoba)
  d.esfera(x,y,z,.681,1.032,1.047,i%2?0x3a5f35:0x547345)
  if(d.detalle)for(let j=0;j<4;j++)d.mata(x,y-.792,z-.855+.503*j,1.627,.873*j,0x3f6438)
 }
}

function residencia(d){
 d.orientar(...baru)
 const lado=eje(d),{b,ventana}=lado()
 const tono=0xeadfbf
 b(-.062,6.636,-.011,35.394,15.698,23.43,tono)
 // Esquina clara en la toma de la galería. Paño ciego con juntas, ranura
 // de ventanas arriba, lamas horizontales y enrejado en el hueco inferior.
 const oeste=lado(-PI/2),fondo=lado(PI)
 for(const [frente,v,u] of [[oeste,17.791,-11.691],[fondo,11.71,17.785]]){
  for(const y of [3.948,7.36,10.821]){
   frente.b(u-Math.sign(u)*2.12,y,v,4.314,.035,.051,0xc1b390)
   frente.b(u-Math.sign(u)*2.12,y+.033,v,4.314,.024,.032,cal)
  }
 }
 fondo.b(13.496,7.249,11.782,.164,14.527,.167,perla)
 fondo.b(12.525,7.455,11.783,1.816,13.92,.156,marfil)
 fondo.b(11.501,7.217,11.81,.357,14.585,.247,cal)
 for(let j=0;j<4;j++){
  const y=1.695+j*3.436
  fondo.b(12.516,y,11.876,1.718,2.511,.039,0x56575b)
  fondo.b(12.507,y-.805,11.933,1.699,.907,.14,perla)
  if(j>1)for(let i=0;i<5;i++)fondo.b(12.507,y-.496+.236*i,11.92,1.673,.102,.117,cal)
  if(d.detalle&&j===1)for(const s of [-1,1])for(let l=-5;l<=5;l++){
   const c=l*.292,x0=Math.max(-.841,-.841-c),x1=Math.min(.841,.841-c)
   d.viga(-12.506+x0,y+.315+(x0+c)*s,-11.967,-12.506+x1,y+.315+(x1+c)*s,-11.967,.018,cal)
  }
  fondo.ventana(8.173,y+1.716,11.761,3.162,.821,0x525760,4)
 }
 // El resto se aproxima dentro del contorno sin abrir sobre la medianera.
 for(let j=0;j<4;j++){
  const y=j*3.436+2.185
  for(const x of [-8.716,-3.817,1.533,6.89])oeste.ventana(x+2.174,y,17.794,2.674,1.373,0x525856,3)
  for(const x of [-14.623,-10.465,-6.011,-1.286,3.114])fondo.ventana(x,y,11.747,2.687,1.481,0x5f645d,3)
  for(const x of [-15.38,-5.191,6.284,15.386])ventana(x,y,11.765,2.496,1.437,0x49615d,3)
  for(const x of [-10.051,10.747]){
   ventana(x,y,11.756,4.034,1.999,0x545b58,4)
   b(x,y+.947,12.199,4.641,.208,1.106,perla)
   b(x,y-1.183,12.342,4.58,.889,1.197,marfil)
   b(x,y-.516,12.871,4.433,.093,.085,hierro)
   for(let i=0;i<7;i++)b(x+.724*(i-3),y-.608,12.872,.051,.265,.051,hierro)
  }
  if(j>0)ventana(.625,y+.312,11.714,3.819,1.224,0x454c4e,4)
  b(-.031,j*3.436+3.964,11.749,35.393,.172,.237,cal)
  oeste.b(.014,j*3.436+3.966,17.809,23.496,.162,.212,cal)
 }
 b(-2.321,7.24,11.756,.392,14.521,.414,0xcbbb9b)
 b(3.605,7.24,11.756,.392,14.521,.414,0xcbbb9b)
 b(.634,1.484,11.793,4.474,2.984,.207,perla)
 b(.634,1.394,11.934,4.105,2.794,.139,0x465554)
 b(.634,1.305,12.021,1.591,2.62,.154,caoba)
 for(const s of [-1,1])b(.634+.139*s,1.463,12.129,.046,.901,.084,0xb0a285)
 b(.627,2.851,12.59,5.642,.234,2.096,cal)
 d.cieloRaso(.627,2.709,12.59,5.571,.071,2.053,0xece4d4)
 b(.628,-.45,12.813,5.593,1.193,2.303,perla)
 b(.628,-.607,14.094,5.601,1.207,.356,perla)
 d.adoquin(.627,15.137,5.51,2.077,0xb8a88f)
 for(const x of [-6.882,8.081]){
  b(x,-.38,14.134,8.439,1.113,.275,marfil)
  for(let j=0;j<12;j++)d.mata(x-.006+.661*(j-5.5),.059,13.644,1.076+.176*sin(j),.45*j,0x58783b)
 }
 for(const x of [-17.602,17.51])b(x,14.678,0,.19,.411,23.469,perla)
 for(const v of [-11.61,11.61])b(-.086,14.678,v,35.39,.411,.182,perla)
 d.orientar()
}

function sitio(clave,n,dir,p,h,alto,ancho,pisosJuego,desde,vistas,fuente,alcance,dibujar){
 const [X,Z,A]=p
 const punto=(u,v)=>[X+u*cos(A)+v*sin(A),Z-u*sin(A)+v*cos(A)]
 const [i,j,k,l,elevacion]=desde,[x,z]=punto(i,j),[t,o]=punto(k,l)
 const perspectivas=vistas.map(([vista,nombre,u,Y,v,m,b,inclinacion,campo])=>{
  const [px,pz]=punto(u,v)
  return {vista,nombre,origen:[X,Z],ojo:[px,Y,pz],rumbo:atan2(m-u,v-b)-A,inclinacion,campo}
 })
 return {id:'riomar-'+clave,n,dir:dir+' · Riomar',x,z,a:atan2(t-x,z-o),elevacion,radio:117,
  ocultar:[[X,Z]],alturaJuego:h,pisosJuego,alto,edificio:{x:X,z:Z,h,ancho,nombre:n,encuadre:.47},
  perspectivas,dibujar,fuente,alcance}
}

export const rioEsquina90=[
 sitio('terraza-90','Terraza y galería de la 53','Calle 90 #53-12 con carrera 53',local,7.892,11.034,15.34,2,
  [-3.999,24.274,.28,11.116,-.186],[
   ['locales','Vidrieras de la calle 90',-7.286,2.41,23.851,-3.434,14.623,-.145,58.7],
   ['terraza','Terraza de Natural Bronze',-4.935,9.448,4.918,.91,10.132,.118,56],
   ['galeria','Galería Pilar Cubillos',15.631,1.915,-6.62,6.117,-7.15,-.195,52],
   ['con-baru','Galería y lateral de Barú',15.884,3.877,-.331,7.652,-6.009,-.09,40.7]
  ],'https://cl.theinformationspot.com/c/barranquilla/spa/natural-bronze-spa',
  'Fotos de la planta comercial y la terraza de la 90. Tres vistas de la galería sobre la 53. Ambos puntos coinciden en la misma huella. División, fechas y fondo por confirmar.',comercios),
 sitio('baru','Edificio Barú','Calle 89 #53-21',baru,14.485,14.884,35.58,4,
  [3.616,20.247,.639,11.911,-.394],[
   ['lateral','Costado hacia la carrera 53',-25.106,2.423,-9.986,-17.763,-8.614,-.373,65],
   ['fondo','Lamas y ventanas altas desde la 53',-24.818,2.838,-20.521,-13.621,-11.681,-.379,56],
   ['calle','Calle 89 desde la esquina',-19.346,8.761,18.991,-3.128,11.782,.105,57]
  ],'https://www.aptologia.com/edificio/barranquilla/castello',
  'Dirección contrastada. El costado alto detrás de la galería se atribuye a Barú. Cuatro niveles estimados a partir de numeración. Calle 89, portería y balcones pendientes de foto propia.',residencia)
]
