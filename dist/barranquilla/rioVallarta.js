// Carrera 64. Cuatro niveles en Puerto Vallarta y sala de la foto de
// Coninsa. La planta del mapa es mayor que el frente del predio, ver ficha.
const {sin,cos,PI,SQRT2}=Math
const puerto=[-2041.6,-1853.4,-.659]
const fuente='https://d2xt7650da4t25.cloudfront.net/styles/imagenesdetalle/s3/nuwwe/f83ca1a6ceb0b86c84db3ddac68a9133.jpeg?VersionId=M3OMGlwGNbijMF4dLa2B_KfSGfEIIiEx&itok=kud973PZ'
const cal=0xe9e6dc,arena=0xe2d4bf,metal=0x3a3837,sombra=0x464e50,
 piedra=0xcebfac,marfil=0xf4efe3,vidrio=0xb9c8cb
const punto=([x,z,a],u,v)=>[x+u*cos(a)+v*sin(a),z-u*sin(a)+v*cos(a)]
// Origen en el ángulo del primer paño, a la altura de la tarima.
// X al este en la fachada, Z desde la calle hacia dentro.
const X=-5.18,Z=-7.38,Y=9.54
function dibujar(d){
 d.orientar(...puerto)
 const b=(x,y,z,w,h,l,c,a=0)=>d.caja(x,y,z,w,h,l,a,c)
 const r=(x,y,z,w,h,l,c,a=0)=>b(X+x,Y+y,Z+z,w,h,l,c,a)
 // La franja más oriental de la huella queda a altura de mapa.
 b(10.28,2.392,.436,8.365,7.216,13.948,0xd5ccbc)
 b(10.29,5.913,.441,8.483,.187,14.089,0xafa293)
 b(10.308,2.267,-6.583,2.025,5.021,.223,0xc6b49b)
 for(let i=0;i<2;i++)for(const x of [7.899,12.742]){
  b(x,1.648+i*2.84,-6.571,1.837,1.459,.122,sombra)
  b(x,.892+i*2.84,-6.616,2.041,.125,.216,cal)
  if(d.detalle)b(x,1.648+i*2.84,-6.647,.057,1.506,.062,metal)
 }
 b(10.24,1.232,-6.734,1.537,2.49,.115,0x785d4a)
 // Cuerpos exteriores, patio lateral junto a la sala y acceso.
 b(-5.304,5.65,4.642,17.947,13.66,5.47,0xd9c5a8)
 b(-11.886,4.026,-2.613,4.809,10.577,9.123,arena)
 b(-13.686,10.718,-2.613,1.248,2.94,9.123,arena)
 b(-10.797,10.719,-6.94,4.754,2.937,.411,arena)
 b(-6.526,4.124,-1.437,5.965,10.386,6.842,cal)
 b(-7.325,6.155,-6.105,4.35,6.383,2.527,arena)
 b(-7.303,6.12,-7.153,4.384,6.394,.267,arena)
 b(-4.327,6.113,-6.545,2.377,6.39,.125,arena,-PI/4)
 b(-4.994,6.114,-6.246,1.34,6.395,.832,arena)
 b(-6.403,1.278,-6.266,5.725,.266,2.324,0xbca88e)
 for(const x of [-8.964,-5.179]){
  b(x,1.212,-6.952,.315,3.74,.341,piedra)
 }
 b(-6.4,2.899,-6.103,6.072,.209,2.356,cal)
 b(-6.256,1.413,-4.891,4.578,2.442,.122,sombra)
 for(const x of [-7.85,-6.31,-4.74])b(x,1.422,-4.967,.063,2.479,.133,metal)
 for(let j=0;j<4;j++){
  const y=3.12*j
  for(const s of [-13.513,-11.73,-10.31]){
   b(s,y+1.602,-7.197,.967,1.409,.135,sombra)
   b(s,y+.855,-7.256,1.206,.121,.222,cal)
   if(d.detalle){
    b(s,y+1.573,-7.274,.059,1.431,.054,metal)
    b(s,y+2.332,-7.233,1.211,.093,.182,marfil)
   }
  }
  b(-11.872,y+2.841,-7.175,4.842,.194,.265,cal)
  b(-14.332,y+1.74,-4.711,.114,1.277,2.209,sombra)
  b(-14.327,y+1.74,-.421,.128,1.291,1.467,sombra)
  for(const x of [-11.736,-7.649,-4.827,.936])b(x,y+1.645,7.402,1.621,1.631,.104,sombra)
  if(j)b(1.496,y+1.554,1.872,2.754,1.549,.111,sombra)
  if(!j||j===3)continue
  b(-6.841,y+1.526,-7.365,.115,2.268,.148,metal)
  b(-5.966,y+1.54,-7.414,1.62,2.208,.093,sombra)
  b(-4.292,y+1.543,-6.598,2.416,2.221,.121,sombra,-PI/4)
  b(-3.448,y+1.545,-5.327,.184,2.213,.714,sombra)
  b(-4.344,y+2.867,-6.596,2.488,.26,.266,cal,-PI/4)
  b(-6.012,y+2.867,-7.42,1.984,.26,.209,cal)
  b(-3.466,y+1.558,-3.38,.193,1.345,1.227,sombra)
  b(-4.29,y+1.151,-6.658,2.469,.066,.154,metal,-PI/4)
  b(-5.959,y+1.15,-7.45,1.773,.077,.121,metal)
  if(d.detalle)for(const k of [0,.15,.5,.85,1])b(-5.123+1.689*k,y+1.548,-7.484+1.689*k,.071,2.32,.098,metal)
 }
 // Sala del cuarto nivel. Los paños oblicuos dejan ver el otro andén.
 r(-.284,-.11,3.314,4.034,.218,2.962,marfil)
 r(-1.22,-.108,1.073,2.269,.215,2.185,marfil)
 r(-.934,-.092,.844,2.143,.183,1.716,marfil)
 r(.001,-.114,1.691,2.407,.221,2.407,marfil,-PI/4)
 r(-2.681,-.11,1.931,.78,.206,3.841,marfil)
 r(-2.286,-.11,3.982,1.238,.212,1.238,marfil,-PI/4)
 r(-.241,-.106,4.386,3.92,.221,.939,marfil)
 r(-2.724,-.107,4.429,1.294,.208,.116,arena,-PI/4)
 r(-3.049,-.107,3.565,.084,.211,.896,arena)
 r(-.233,-.112,4.861,4.108,.215,.069,arena)
 r(-4.627,-.277,5.33,6.863,.237,8.52,piedra)
 r(-.201,-.291,6.754,4.972,.248,5.895,piedra)
 r(-.983,2.555,5.673,5.819,.419,7.981,marfil)
 r(-1.547,2.561,.849,3.058,.422,1.763,marfil)
 r(-4.936,1.039,3.365,.763,2.675,.192,cal)
 r(-3.829,1.024,3.287,1.421,2.54,.136,0xa29b8f)
 r(-3.926,2.232,3.371,1.734,.257,.184,marfil)
 r(-3.12,1.05,3.403,.111,2.697,.191,cal)
 r(-4.618,1.039,3.367,.127,2.674,.115,marfil)
 r(-.002,2.558,1.695,2.411,.421,2.407,marfil,-PI/4)
 r(-5.359,2.556,4.639,5.119,.419,9.241,cal)
 r(-3.769,1.09,1.423,1.564,2.537,2.884,marfil)
 r(-5.736,1.073,2.763,3.486,2.616,.169,cal)
 r(-3.991,1.067,3.166,1.905,2.561,.121,marfil)
 r(-2.319,1.131,-.017,1.348,2.453,.147,cal)
 r(1.764,1.106,2.925,.134,2.486,1.384,cal)
 r(1.76,1.071,6.401,.142,2.56,3.509,cal)
 r(1.75,.34,4.147,.134,1.04,1.156,cal)
 r(1.759,2.266,4.147,.146,.177,1.156,cal)
 r(1.757,1.496,4.144,.055,1.371,1.167,metal)
 r(1.752,1.497,4.149,.098,1.296,1.065,0xc6c4b4)
 r(1.746,1.488,4.16,.117,1.392,.041,metal)

 const T=2.402/SQRT2
 for(const [x,z,W,a]of [[-.816,0,1.632,0],[T/2,T/2,2.402,-PI/4],[T,T+.283,.566,-PI/2]]){
  const banda=(y,h,w,f,c,des=0)=>r(x+des*cos(a),y,z-des*sin(a),w,h,f,c,a)
  if(d.detalle)d.cristalClaro(X+x,Y+1.208,Z+z,W,2.257,.017,vidrio,a)
  banda(0,.151,W+.044,.174,cal)
  banda(.085,.039,W+.024,.094,metal)
  banda(2.328,.049,W+.031,.077,metal)
  banda(.65,.035,W+.046,.065,metal)
  for(const j of [-1,1])banda(1.172,2.347,.036,.048,metal,j*W/2)
  if(W>2){
   for(const j of [-1,1])banda(1.172,2.347,.063,.073,metal,j*.842)
   banda(1.631,1.406,.047,.066,metal)
   banda(.921,.061,1.723,.065,metal)
   banda(2.169,.362,2.394,.112,0xb7b4ac)
   if(d.detalle)banda(1.985,.031,2.394,.132,0xdad7d1)
  }
 }
 // Sofá de tres plazas, tablero bajo y nicho de la pantalla.
 r(-2.293,.182,1.8,1.065,.302,1.957,0xd4cdbe)
 r(-.638,.112,1.727,.568,.183,.491,piedra)
 r(-.638,.261,1.727,.827,.112,.681,0xf9f6ee)
 for(const z of [.828,2.745])d.cojin(X-2.296,Y+.424,Z+z,.568,.27,.11,cal)
 for(let i=0;i<3;i++){
  d.cojin(X-2.265,Y+.37,Z+1.143+.64*i,.553,.124,.331,cal)
  d.cojin(X-2.731,Y+.618,Z+1.143+.64*i,.164,.334,.341,0xede9e0)
 }
 if(d.detalle){
  r(-1.242,2.342,3.785,.443,.044,.382,0xcac9c2)
  r(-1.249,2.313,3.783,.327,.034,.262,marfil)
  r(-2.946,2.292,1.594,.11,.095,3.116,cal)
  r(-4.059,2.281,3.434,2.377,.105,.029,marfil)
  for(const y of [.49,1.491]){
   r(-3.891,y-.47,3.368,1.013,.04,.037,marfil)
   r(-3.891,y+.47,3.368,1.013,.04,.037,marfil)
   for(const x of [-4.398,-3.385])r(x,y,3.366,.038,.978,.039,marfil)
  }
  for(const j of [1,2,3]){
   r(-.315,.011,4.841-j*.967,3.961,.005,.009,0xd6cebe)
   r(-2.284+j*.97,.01,3.29,.009,.004,3.053,0xd6cebe)
  }
  r(1.658,.072,3.502,.073,.126,2.633,piedra)
  r(1.669,2.286,4.714,.085,.09,5.126,marfil)
  r(1.685,1.224,3.101,.063,.081,.149,0x85796e)
  for(const z of [2.486,3.332])r(1.683,1.538,z,.056,.051,.054,0x9f978b)
  for(const y of [.039,1.179,2.224])r(-2.921,y,1.639,.043,.042,3.042,cal)
  for(let j=0;j<=3;j++)r(-2.919,1.127,.183+.976*j,.042,2.192,.038,cal)
 }
 // Fondo y cornisa del cuarto nivel.
 b(-4.912,12.503,4.586,18.797,.153,5.686,piedra)
 b(-11.871,12.191,-2.689,4.929,.596,9.151,cal)
 b(-7.3,12.212,-6.483,4.153,.544,1.882,arena)
 b(-6.381,12.212,-2.07,6.115,.543,7.079,arena)
 b(-4.345,12.212,-6.535,2.465,.539,.126,arena,-PI/4)
 b(-4.572,12.212,-5.958,1.446,.541,.957,arena)
 b(-7.345,12.592,1.27,5.025,.269,3.08,piedra)
 // Acceso y jardín aproximados sobre el retranqueo de la calle.
 b(1.47,1.176,1.845,2.052,2.425,.089,sombra)
 b(1.48,2.535,.778,3.993,.182,2.478,cal)
 b(.016,1.123,-.341,.162,2.681,.153,piedra)
 b(2.927,1.123,-.341,.162,2.681,.153,piedra)
 b(1.515,-.082,-2.988,3.983,.29,9.711,piedra)
 b(-10.21,.211,-8.747,7.285,.466,.994,arena)
 b(-10.21,.482,-8.751,7.074,.114,.876,0x77644c)
 if(d.detalle){
  for(let j=0;j<18;j++){
   const x=-13.547+j*.394
   d.esfera(x,.693+.055*cos(3*j),-8.717,.325,.201,.405,j%2?0x61743e:0x869950)
   d.mata(x,.725,-8.664,.234+.091*cos(j),j*.436,0x738949)
  }
  for(const x of [.48,1.477,2.471])b(x,1.219,1.769,.065,2.417,.084,metal)
 }
}
function comparativa(vista,nombre,x,y,z,a,inclinacion,f){
 const [u,v]=punto(puerto,X+x,Z+z)
 return {vista,nombre,origen:puerto.slice(0,2),ojo:[u,Y+y,v],rumbo:a-puerto[2],inclinacion,campo:360/PI*Math.atan(240/f)}
}
const [px,pz]=punto(puerto,-5.364,-20.38)
export const rioVallarta=[{
 id:'riomar-puerto-vallarta',n:'Puerto Vallarta',dir:'Carrera 64 #91-215 · Altos de Riomar',
 x:px,z:pz,a:-PI-puerto[2],elevacion:-.302,radio:114,alturaJuego:12.48,pisosJuego:4,
 fuente,alcance:'Ventanal y sala del cuarto nivel por fotos de Coninsa. Acceso, resto de la fachada, altura y división lateral aproximados.',
 dibujar,ocultar:[puerto.slice(0,2)],edificio:{x:puerto[0],z:puerto[1],nombre:'Puerto Vallarta',h:12.48,ancho:29.2,encuadre:.49},
 solidos:[[[-13.85,-9.244],[-6.567,-9.244],[-6.567,-8.25],[-13.85,-8.25]].flatMap(([x,z])=>punto(puerto,x,z))],altosSolidos:[.545],
 perspectivas:[
  comparativa('sala','Mirador a la 64',-2.10146,1.64482,3.66148,0.57683,0.17413,271.41721),
  comparativa('tarima','Sala y comedor',-5.17236,1.90986,5.72482,1.32323,0.16476,298.89793),
  comparativa('sofa','Entrada a la sala',-1.17326,1.23834,7.51952,-0.14576,0.12438,291.11755)
 ]
}]
