// Carrera 56 al norte de la 87. Las tres plantas son independientes.
// La comparación desde el balcón y los límites se detallan en rioArcos56.md.
const {atan2,PI,sin,cos}=Math
const cal=0xf5f4ed,perla=0xe3e2d9,grafito=0x333a3f,hierro=0x262e2f,
 madera=0x59362a,baldosa=0xb45135,revoque=0xeeeade,
 casa=[-1986.7,-1284.4,-.656],contigua=[-1994.6,-1293.1,-.612],
 opuesta=[-2005.5,-1261.5,2.536]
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

// El arco de medio punto tiene bastidor de madera y tres o cinco luces.
// Las piezas de la clave siguen el contorno para conservar la curva de cerca.
function hueco(d,x,y,z,w,h,marco,cristal,n){
 const {b,cristal:vidrio}=eje(d)()
 const r=w*.5,k=y+h-r
 if(!d.detalle){d.ventanaArco(x,y+h*.5,z+.042,w,h,.1,marco);return}
 b(x,(k+y)*.5,z+.038,w,k-y,.076,cristal)
 const f=(u)=>Math.sqrt(Math.max(0,r*r-u*u))
 for(let i=0;i<14;i++){
  const u=(i-6.5)*w/14,t=f(u)
  b(x+u,k+t*.5,z+.038,w/14+.004,t,.076,cristal)
  const a=i*PI/14,c=(i+1)*PI/14
  d.viga(x+r*cos(a),k+r*sin(a),z+.124,x+r*cos(c),k+r*sin(c),z+.124,.054,marco)
 }
 for(let i=0;i<=n;i++){
  const u=(i/n-.5)*w,t=k-y+f(u)
  b(x+u,y+t*.5,z+.115,i===0||i===n?.09:.051,t,.073,marco)
 }
 for(const v of [y,k])b(x,v,z+.112,w+.06,.068,.072,marco)
 vidrio(x,(y+k)*.5,z+.086,w-.065,k-y,0x7c9293)
}

function cierre(d,x,z,w,y,h,c,lanza=false){
 const {b}=eje(d)(),n=Math.ceil(w/(d.detalle?.145:.38))
 for(const k of [y+.117,y+h-.136])b(x,k,z,w,.05,.057,c)
 for(let i=0;i<=n;i++){
  const u=x+(i/n-.5)*w,t=i%(d.detalle?11:4)?.028:.058
  b(u,y+h*.5,z,t,h,t,c)
  if(lanza&&d.detalle)d.tronco(u,y+h+.021,z,.036,.011,.112,c)
 }
}

function tapia(d,x,z,w,c){
 const {b}=eje(d)()
 b(x,.278,z,w,.595,.247,c)
 b(x,.575,z,w+.014,.067,.295,cal)
}

function patio(d){
 const {b}=eje(d)()
 b(-.185,.014,-13.72,6.907,.274,4.484,0xd8c9b0)
 d.adoquin(-.185,-13.72,6.902,4.461,0xddcdb1,.16,true)
 b(-.21,1.091,-15.813,7.101,2.774,.147,cal)
 for(const x of [-3.635,3.241])b(x,1.102,-13.514,.146,2.747,4.52,cal)
 for(const x of [-2.181,-.29,1.677]){
  b(x,1.286,-11.545,1.814,2.29,.129,0x546565)
  d.cristalClaro(x,1.286,-11.628,1.812,2.27,.02,0x82a8aa,PI)
  if(d.detalle){
   d.verja(x,1.286,-11.681,1.8,2.277,.026,0,cal)
   d.perfiles(x,1.298,-11.69,1.83,2.21,.025,8,true,cal)
  }
 }
 for(let i=0;i<9;i++){
  const x=-3.071+i*.731,h=.682+.427*cos(5*i)
  d.tronco(x,.345,-15.1,.283,.238,.46,0xc57b53)
  d.mata(x,.47,-15.12,h+.52,i*.525,i%2?0x619643:0x647e39)
  if(d.detalle&&i%3===1)d.racimo(x,.72+h*.63,-15.114,.345,.72*i,0xc04a48)
 }
 d.arbol(-1.787,-15.05,5.321,'palma')
 if(d.detalle){
  for(const z of [-15.61,-12.244]){
   b(3.09,1.874,z,.251,.065,.081,hierro)
   d.tronco(3.031,1.731,z,.075,.07,.175,0xbdb7a6)
   d.tronco(3.031,1.852,z,.106,.017,.101,hierro)
  }
  for(let j=0;j<14;j++){
   const h=.246+j*.146
   d.mata(2.921-.16*sin(4*j),h,-13+.181*cos(j),.621,.651*j,0x789b33)
  }
 }
}

function casaDeArcos(d){
 d.orientar(...casa)
 const lado=eje(d),{b}=lado()
 // La planta de mapa recoge solo parte del cuerpo alto. El garaje
 // prolonga el lado izquierdo y el patio ocupa el extremo opuesto.
 b(-.206,2.979,-4.792,6.878,6.762,13.404,cal)
 b(-1.79,2.967,3.162,3.71,6.736,2.507,cal)
 b(-.197,6.351,-4.756,7.106,.202,13.648,perla)
 b(-1.794,6.345,3.282,3.84,.207,2.644,perla)
 b(-5.113,1.468,-1.027,2.918,3.566,11.038,0xe5e1d6)
 b(-5.123,3.245,-1.035,3.03,.151,11.184,perla)
 b(-5.122,1.701,4.527,2.658,2.683,.109,0x22252c)
 if(d.detalle)for(let i=0;i<18;i++)b(-6.348+.144*i,1.687,4.599,.021,2.589,.051,grafito)
 hueco(d,-1.677,.891,4.421,1.852,1.986,madera,0x515d60,5)
 hueco(d,-1.743,4.153,4.421,1.656,1.674,madera,0x444d54,5)
 hueco(d,.723,3.526,1.915,.993,2.159,madera,0x282729,3)
 hueco(d,2.273,3.572,1.915,1.665,2.131,madera,0x394046,4)
 hueco(d,.771,.412,1.914,1.119,2.342,madera,0x452f26,3)
 hueco(d,2.334,.799,1.914,1.417,1.998,madera,0x454743,4)
 b(1.736,.286,3.394,3.381,.223,3.062,0xd7b6a2)
 d.adoquin(1.724,3.393,3.284,2.9,baldosa,.401,true)
 b(1.723,3.342,3.362,3.569,.244,2.878,perla)
 d.cieloRaso(1.724,3.215,3.373,3.544,.027,2.848,0xf0ebdf)
 b(1.741,3.475,3.351,3.461,.058,2.795,cal)
 b(3.226,3.228,4.403,.271,5.941,.291,revoque)
 b(1.686,6.172,3.484,3.848,.208,3.271,cal)
 // El hastial se abre hacia la carrera. La cumbrera va de frente a fondo.
 d.orientar(casa[0],casa[1],casa[2]+PI/2)
 d.tejado(-3.459,6.261,1.694,3.422,.711,3.905,0xaa6548,true)
 d.orientar(...casa)
 for(const s of [-1,1]){
  d.viga(1.695,6.964,5.164,1.695+1.969*s,6.246,5.164,.092,cal)
  d.viga(1.695,6.866,5.163,1.695+1.701*s,6.246,5.163,.096,perla)
 }
 if(d.detalle)for(let i=0;i<16;i++){
  const h=.661-Math.abs(i-7.5)*.081
  b(1.691+.218*(i-7.5),6.279+h*.5,5.185,.221,h,.064,cal)
 }
 b(1.57,4.424,4.622,3.151,.11,.128,madera)
 b(1.57,3.591,4.622,3.151,.105,.122,madera)
 b(3.24,4.423,3.278,.128,.109,2.693,madera)
 for(let i=0;i<14;i++){
  const x=.132+i*.221
  if(d.detalle)d.balaustre(x,3.607,4.623,.108,.787,madera)
  else if(i%2)b(x,3.995,4.623,.102,.811,.1,madera)
  if(i<12&&d.detalle)d.balaustre(3.24,3.501,2.119+i*.201,.106,.891,madera)
 }
 if(d.detalle){
  d.tronco(1.431,5.944,3.351,.016,.016,.258,madera)
  d.esfera(1.431,5.757,3.351,.088,.154,.088,0xffd597)
  d.tronco(2.916,3.685,4.106,.263,.236,.392,0xddcdbc)
  d.mata(2.914,3.875,4.105,.535,-.31,0x54743e)
 }
 // Medianera y fondo a menor resolución.
 const fondo=lado(PI,0,-11.497)
 for(const x of [-1.65,1.91])fondo.ventana(x,4.823,.02,1.815,1.331,0x647677,3)
 const oeste=lado(-PI/2,-3.641,0)
 for(const z of [-7.995,-2.829])oeste.ventana(z,4.794,.011,1.532,1.171,0x657577)
 patio(d)
 // Sardinel y loseta roja. El andén sigue la pendiente con adoquines.
 b(-1.604,.099,7.918,9.857,.414,6.804,0x658440)
 for(const [x,w] of [[-5.093,2.962],[1.791,1.584]]){
  b(x,.131,7.923,w,.376,6.789,baldosa)
 }
 d.adoquin(-5.082,7.985,2.921,6.691,baldosa,.324,true)
 d.adoquin(1.788,8.072,1.575,6.457,baldosa,.329,true)
 d.adoquin(-1.548,11.959,10.041,1.116,baldosa,null,true)
 for(const [x,w] of [[-5.087,2.953],[1.792,1.571]])d.adoquin(x,13.186,w,1.319,baldosa,null,true)
 for(const x of [-3.544,.934,2.64])b(x,.352,7.983,.141,.123,6.596,cal)
 if(d.detalle)for(let i=0;i<3;i++)b(-1.3,.276+i*.062,5.072+i*.702,4.476,.127,.105,cal)
 for(const [x,w] of [[-1.307,4.519],[3.086,.821]]){
  tapia(d,x,11.32,w,cal)
  cierre(d,x,11.32,w,.592,1.809,hierro,true)
 }
 cierre(d,-5.084,11.317,2.965,.374,2.009,hierro,true)
 cierre(d,1.791,11.325,1.493,.367,1.905,hierro)
 for(const x of [.961,2.63]){
  d.tronco(x,1.55,11.331,.125,.125,2.382,cal)
  for(const y of [.383,.529,2.482,2.644])d.tronco(x,y,11.33,.172,.172,.116,cal)
  d.esfera(x,2.871,11.325,.134,.152,.134,cal)
 }
 b(1.794,2.415,11.31,1.711,.06,.088,hierro)
 if(d.detalle)for(let i=0;i<5;i++){
  const x=1.179+.31*i
  for(let j=0;j<8;j++)d.viga(x+.102*cos(j*PI/4),2.304+.088*sin(j*PI/4),11.332,x+.102*cos((j+1)*PI/4),2.304+.088*sin((j+1)*PI/4),11.332,.011,hierro)
 }
 // Palmas sobre el cuerpo de dos alturas. La copa que enmarca el balcón
 // se desplaza hacia la derecha para dejar libre la vista de la puerta.
 for(const x of [-2.887,-.842])d.arbol(x,5.671,x< -2?6.711:6.064,'palma')
 for(let i=0;i<8;i++)d.mata(-3.153+.509*i,.344,5.917+.32*cos(i),.743+.356*sin(i),.593*i,0x618037)
 d.arbol(3.228,12.183,6.595,'mango')
 d.orientar()
}

function blanca(d){
 d.orientar(...contigua)
 const lado=eje(d),{b,ventana}=lado()
 // El borde junto al garaje es el único que se ve en la foto frontal.
 b(-.04,2.991,-.018,8.528,6.612,12.629,0xebe8dc)
 b(-.049,6.319,.017,8.717,.176,12.813,cal)
 b(.254,5.873,6.435,.297,1.527,.572,perla)
 b(2.212,6.133,6.442,4.197,.786,.249,cal)
 b(-2.081,5.958,6.403,4.094,.584,.223,cal)
 b(2.228,3.32,6.56,4.264,.22,.614,cal)
 for(const x of [1.468,3.462]){
  d.ventanaArco(x,4.698,6.41,1.503,1.782,.119,0xd0b8a5)
  d.ventanaArco(x,4.684,6.493,1.221,1.593,.108,0x374148)
  if(d.detalle){
   d.perfiles(x,4.605,6.573,1.148,1.341,.029,5,false,hierro)
   b(x,4.741,6.567,1.191,.045,.061,hierro)
   b(x,3.885,6.566,1.318,.077,.243,perla)
  }
 }
 hueco(d,1.63,.864,6.334,1.558,1.839,madera,0x444748,4)
 b(3.527,1.567,6.349,1.248,2.576,.131,0x664433)
 ventana(-2.028,4.656,6.337,2.311,1.434,0x586872,3)
 b(-2.016,1.542,6.348,3.333,2.585,.112,0x67716a)
 if(d.detalle)d.perfiles(-2.024,1.577,6.434,3.23,2.471,.041,8,true,perla)
 const f=lado(PI,0,-6.359)
 for(const x of [-2.28,1.67])for(const y of [1.664,4.79])f.ventana(x,y,.016,1.59,1.44,0x616f70)
 b(-.124,.051,10.123,8.571,.537,7.392,0x748248)
 d.adoquin(-2.037,10.171,3.407,7.371,0xc5b8a2,.346)
 d.adoquin(3.361,10.221,1.172,7.391,0xdbcdbb,.359)
 for(const [x,w] of [[1.133,3.31],[4.051,.264]]){
  tapia(d,x,13.837,w,perla)
  cierre(d,x,13.826,w,.571,1.664,0xe7e2d3)
 }
 cierre(d,-2.387,13.794,3.708,.339,1.843,perla)
 cierre(d,3.375,13.829,1.095,.317,1.855,perla)
 for(const x of [-4.323,-.423,2.757,4.063])b(x,1.132,13.847,.194,2.257,.291,cal)
 for(let i=0;i<5;i++)d.mata(.093+i*.575,.315,7.199,.885+.27*sin(i),i*1.184,0x657843)
 d.orientar()
}

function enfrente(d){
 d.orientar(...opuesta)
 const lado=eje(d),{b,ventana}=lado()
 // La hilera ocupa la sección de la planta comprendida entre las dos
 // placas impares. No se interpreta como una portería compartida.
 const crema=0xe6d6b3
 b(-.04,2.835,.014,18.101,6.192,5.667,0xe9e5dc)
 b(-4.67,3.01,2.846,8.822,5.794,.119,crema)
 b(4.407,2.971,2.849,9.187,5.863,.135,cal)
 b(4.432,5.924,.037,9.594,.189,6.14,cal)
 d.tejado(4.441,6.005,.066,9.684,1.424,6.248,0x805446,true)
 b(-4.658,5.947,.027,8.911,.181,5.864,perla)
 for(const j of [-1,1])b(-4.645,6.184,j*2.867,8.893,.436,.129,crema)
 for(const y of [1.364,4.36]){
  ventana(5.254,y,2.93,2.394,1.835,0x4e5f64,4)
  ventana(8.204,y+.323,2.922,.882,1.26,0x273239)
  ventana(-4.74,y+.092,2.918,2.552,1.558,0x788883,4)
 }
 b(-1.71,3.191,2.966,1.282,4.79,.121,cal)
 b(-1.71,3.191,3.065,1.151,4.611,.095,0x596561)
 if(d.detalle)d.perfiles(-1.72,3.212,3.131,1.141,4.491,.083,8,true,perla)
 b(1.124,1.306,2.982,1.271,2.448,.154,0x5d5850)
 b(-8.061,1.243,2.95,1.327,2.334,.127,0x6c5442)
 for(const x of [.03,2.293,8.861])b(x,2.957,3.011,.183,5.816,.215,cal)
 b(5.663,2.971,3.261,6.776,.206,.943,cal)
 b(5.65,3.949,3.668,6.746,.097,.093,cal)
 for(const i of [-1,0,1])b(5.638,3.504+i*.214,3.668,6.723,.042,.051,0xdedfd7)
 for(let i=0;i<=5;i++)b(2.354+1.314*i,3.489,3.668,.074,.921,.073,cal)
 const f=lado(PI,0,-2.881)
 for(const x of [-6.651,-2.906,2.332,6.803])for(const y of [1.496,4.365])f.ventana(x,y,.011,2.11,1.311,0x6d787a,3)
 b(-.027,-.141,4.649,18.494,.267,3.301,0x869458)
 b(6.137,-.037,4.587,6.132,.098,3.379,0xb6c7d0)
 d.adoquin(6.122,7.968,6.161,3.224,0xb0c1ca)
 d.adoquin(-7.672,4.638,2.908,3.248,0xcac0ad,.02)
 for(const [x,w,c] of [[-3.186,11.908,0xb89878],[6.104,6.172,perla]]){
  if(x<0)tapia(d,x,6.283,w,c)
  cierre(d,x,6.287,w,x<0?.483:.043,x<0?1.32:1.835,cal)
 }
 for(const x of [-9.112,-6.025,-3.564,-.024,2.907,6.036,9.233])b(x,.861,6.264,.162,2.241,.222,perla)
 d.tronco(1.146,.868,5.127,.077,.062,1.781,madera)
 for(const i of [0,1,2])d.esfera(1.146,1.164+.607*i,5.128,.446-i*.096,.869-i*.061,.479-i*.094,0x476238)
 for(let i=0;i<7;i++)d.mata(-5.366+.742*i,.05,5.372,.682+.223*sin(i),.764*i,0x587040)
 d.orientar()
}

function sitio(clave,n,dir,p,h,alto,ancho,pisosJuego,desde,vistas,alcance,dibujar,adiciones){
 const [X,Z,A]=p
 const punto=(u,v)=>[X+u*cos(A)+v*sin(A),Z-u*sin(A)+v*cos(A)]
 const [i,j,k,l,elevacion]=desde,[x,z]=punto(i,j),[t,o]=punto(k,l)
 const perspectivas=vistas.map(([vista,nombre,u,Y,v,m,b,inclinacion,campo])=>{
  const [px,pz]=punto(u,v)
  return {vista,nombre,origen:[X,Z],ojo:[px,Y,pz],rumbo:atan2(m-u,v-b)-A,inclinacion,campo:Math.min(95,campo),encuadre:vista==='porton'?1.476:undefined}
 })
 const solidos=adiciones.map(([x,u,z,v])=>[...punto(x,z),...punto(u,z),...punto(u,v),...punto(x,v)])
 const altosSolidos=adiciones.map(rect=>rect[4])
 return {id:'riomar-'+clave,n,dir:dir+' · Riomar',x,z,a:atan2(t-x,z-o),elevacion,radio:117,
  ocultar:[[X,Z]],alturaJuego:h,pisosJuego,alto,edificio:{x:X,z:Z,h,ancho,nombre:n,encuadre:.47},
  solidos,altosSolidos,perspectivas,dibujar,fuente,alcance}
}


const fuente='https://inmocreativa.com/propiedades/casa-barrio-riomar-de-270-m2'
export const rioArcos56=[
 sitio('arcos-56','Casa de los arcos de la 56','Carrera 56 #87-16',casa,6.36,7.06,10.127,2,
  [1.176,17.187,-.19,4.428,-.101],[
   ['porton','Portón y balcón de madera',1.211,2.198,16.261,.123,6.318,.053,95.8],
   ['balcon','Acera opuesta desde el balcón',2.231,5.027,4.951,2.631,14.943,.633,89.72],
   ['galeria','Balaustres y copa del antejardín',1.127,4.984,2.381,3.269,11.927,.24,67.6],
   ['patio','Jardín posterior',-2.713,1.796,-13.962,1.781,-13.918,.148,69.1]
  ],'Dos pisos, arcos, garaje, portón y jardín en fotos de la casa. Extensión trasera y medidas aproximadas.',casaDeArcos,
  [[-3.649,3.236,-11.493,1.923,6.36],[-6.578,-3.645,-6.546,4.494,3.321],
   [-3.646,.065,1.91,4.418,6.34],[-6.588,3.47,11.217,11.425,2.584],
   [-3.707,3.303,-15.894,-15.741,2.472],[-3.71,-3.565,-15.764,-11.413,2.477],
   [3.164,3.319,-15.762,-11.413,2.477]]),
 sitio('lateral-56','Vivienda contigua a los arcos','Carrera 56 entre calles 87 y 89',contigua,6.297,6.637,8.659,2,
  [-2.425,18.747,1.06,6.409,-.109],[
   ['panos','Vanos junto al garaje',4.728,2.347,17.819,2.284,6.31,-.157,55]
  ],'Paños altos y arco de la derecha en el margen de la foto del 87-16. Asociación probable por vecindad. Resto del alzado estimado.',blanca,
  [[-4.364,4.176,13.724,13.951,2.234]]),
 sitio('tejas-56','Frente de teja y reja blanca','Carrera 56 frente al 87-16',opuesta,5.931,7.429,18.37,2,
  [1.785,12.67,2.647,2.063,-.175],[
   ['faldon','Alero, antepecho y reja',8.879,2.177,13.947,5.827,3.225,-.156,53]
  ],'Dos tomas desde la otra acera. Portón blanco, teja y ventanas. Distribución de las dos placas y zona oculta por el árbol por verificar.',enfrente,
  [[-9.179,9.275,6.157,6.391,1.99]])
]
