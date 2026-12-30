// Solo nivel de planta. La huella, las fuentes y los alzados pendientes
// se documentan por separado en norte/rioGeraldine.md.
const {cos,sin,atan2,PI}=Math
const cal=0xf0eee4,perla=0xd8d1bf,grafito=0x414b4b,
 arena=0xd4ba9b,barro=0xb98261,marfil=0xe6d7bd,pardo=0x895c43,
 vidrio=0x536d74,sombra=0x435458
const noventa=[-2045.7,-1373.6,-2.205],
 uno=[-2115.6,-1458.3,2.504],dos=[-2070.6,-1418.4,2.456]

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

// Los rectángulos contiguos siguen el contorno del mapa. Las tres
// plantas tienen vanos distintos y se conservan sus retranqueos.
function planta(d,h,rects){
 const {b}=eje(d)()
 for(const [i,j,k,l,c] of rects){
  const x=(i+j)/2,z=(k+l)/2,w=j-i,f=l-k,remate=h+.001*(i-10)
  b(x,(h-1.33)/2,z,w,h+1.33,f,c)
  b(x,remate+.033,z,w+.237,.137,f+.228,perla)
  b(x,remate+.116,z,w-.138,.034,f-.145,0xa8a08f)
 }
}

function balcon(d,x,y,z,w,c,barrotes){
 const {b,ventana}=eje(d)()
 b(x,y+.134,z+.417,w,.201,1.069,c)
 ventana(x,y+1.309,z+.032,w-.668,2.067,sombra,4)
 b(x,y+1.147,z+.896,w-.114,.078,.091,grafito)
 for(const s of [-1,1]){
  const u=x+s*(w*.5-.106)
  b(u,y+.656,z+.487,.137,.914,.887,c)
  b(u,y+1.152,z+.468,.127,.064,.918,grafito)
 }
 if(barrotes){
  b(x,y+.368,z+.881,w-.13,.292,.143,c)
  if(d.detalle){
   const n=Math.ceil(w/.157)
   for(let i=0;i<n;i++)b(x+(i/(n-1)-.5)*(w-.284),y+.817,z+.881,.029,.642,.028,grafito)
  }
 }else{
  b(x,y+.583,z+.863,w-.113,.746,.162,cal)
  if(d.detalle)b(x,y+.582,z+.954,w-.619,.378,.062,c)
 }
}

function puerta(d,x,z,w,c){
 const {b,ventana}=eje(d)()
 ventana(x,1.255,z+.046,w,2.439,0x324446,4)
 b(x,2.692,z+.928,w+.904,.242,2.201,c)
 d.cieloRaso(x,2.566,z+.977,w+.785,.053,1.976,0xcaba96)
 for(const s of [-1,1]){
  b(x+s*(w*.5+.217),.966,z+1.745,.232,3.252,.282,c)
  if(d.detalle)b(x+s*.098,1.027,z+.254,.037,.551,.071,cal)
 }
}

function vereda(d,x,z,w,l,c){
 const {b}=eje(d)()
 d.adoquin(x,z,w,l,c)
 for(const s of [-1,1]){
  const u=x+s*(w/2+.542)
  b(u,-.477,z,.824,1.313,l-.198,0x9e8c72)
  const n=Math.ceil(l/.759)
  for(let i=0;i<n;i++)d.mata(u,.163,z+(i/n-.5)*l+.358,.575+.182*sin(i*1.229),s+i*.851,i%2?0x557839:0x456839)
 }
}

// 675027246. Galerías cortas en los dos salientes y acceso retranqueado.
function frente90(d){
 d.orientar(...noventa)
 const lado=eje(d),{b,ventana}=lado()
 planta(d,12.48,[[-14.304,-7.902,-6.699,6.542,marfil],[-7.902,1.244,-6.699,2.85,arena],
  [1.244,9.692,-6.699,6.594,marfil],[9.692,14.285,-6.699,.961,arena]])
 for(const x of [-13.952,-8.203,1.55,9.376])b(x,6.003,6.546,.344,12.994,.251,cal)
 for(let j=0;j<4;j++){
  const y=j*3.12
  if(j){
   balcon(d,-11.079,y,6.545,4.671,barro,true)
   balcon(d,4.335,y,6.602,4.376,barro,true)
   ventana(-5.912,y+1.528,2.875,2.419,1.592,vidrio,3)
   ventana(-.612,y+1.614,2.875,1.51,1.426,vidrio)
  }else{
   ventana(-11.091,1.465,6.547,3.567,1.807,vidrio,4)
   ventana(4.327,1.727,6.611,3.189,1.529,vidrio,3)
  }
  ventana(7.879,y+1.732,6.611,1.249,1.351,vidrio)
  ventana(11.853,y+1.679,.976,2.168,1.425,sombra,3)
  const f=lado(PI,0,-6.705)
  for(const x of [-12.114,-7.929,-3.916,1.854,5.829,9.757,12.233])f.ventana(x,y+1.792,.031,1.621,1.202,vidrio)
  const izq=lado(-PI/2,-14.326,0),der=lado(PI/2,14.309,0)
  for(const v of [-4.041,.514,4.154])izq.ventana(v,y+1.742,.021,1.827,1.299,sombra)
  for(const v of [-4.345,-.95])der.ventana(-v,y+1.763,.023,1.486,1.29,sombra)
 }
 // La pantalla deja abiertas las dos franjas de la parte central.
 for(let i=0;i<6;i++)b(-4.102+i*.358,7.474,2.996,.106,9.972,.382,pardo)
 puerta(d,-3.281,2.902,3.882,cal)
 vereda(d,-3.281,9.507,4.392,12.941,0xb9b2a4)
 d.adoquin(10.586,11.787,6.745,8.33,0xc2bdaa)
 d.arbol(-9.933,11.827,6.106,'palma')
 d.arbol(6.267,11.451,5.347,'palma')
 d.orientar()
}

function alameda(d,x,z,w,y,h,c){
 const {b}=eje(d)()
 b(x,y-.547,z,w,1.097,.214,c)
 b(x,y+h,z,w,.092,.079,c)
 const n=Math.ceil(w/(d.detalle ? .159 : .421))
 for(let i=0;i<=n;i++)b(x+(i/n-.5)*w,y+h*.5,z,.037,h,.061,c)
}

// El primer patio abre al fondo de los dos cuerpos de la carrera.
// La piscina que menciona el aviso no tiene ubicación comprobada.
function primero(d){
 d.orientar(...uno)
 const lado=eje(d),{b,ventana}=lado()
 planta(d,12.48,[[-17.834,-9.268,-13.51,13.562,barro],
  [-9.268,5.818,-13.51,6.018,arena],[5.818,8.715,-13.51,13.167,barro],
  [8.715,17.828,-8.395,13.167,barro]])
 for(let j=0;j<4;j++){
  const y=j*3.12
  b(-13.539,y+2.905,13.593,8.649,.166,.276,cal)
  b(11.814,y+2.905,13.203,12.068,.168,.275,cal)
  if(j){
   balcon(d,-13.619,y,13.562,5.412,pardo,false)
   balcon(d,9.661,y,13.167,4.997,pardo,false)
   ventana(-6.693,y+1.546,6.061,2.343,1.695,sombra,3)
   ventana(3.046,y+1.555,6.061,2.338,1.617,vidrio,3)
  }else{
   ventana(-13.478,1.596,13.58,4.732,1.724,vidrio,5)
   ventana(9.669,1.527,13.185,3.816,1.583,vidrio,4)
  }
  ventana(15.085,y+1.547,13.202,2.936,1.654,sombra,3)
  const g=lado(PI/2,17.846,0),f=lado(-PI/2,-17.841,0)
  for(const v of [-5.687,.197,5.361,10.55])g.ventana(-v,y+1.656,.012,2.529,1.568,vidrio,3)
  for(const v of [-10.512,-4.241,1.124,6.217,11.09])f.ventana(v,y+1.694,.015,2.566,1.52,vidrio,3)
  const sur=lado(PI,0,-13.518),fondo=lado(PI,0,-8.417)
  for(const x of [-15.581,-10.925,-5.247,.735,6.147])sur.ventana(-x,y+1.878,.016,2.417,1.104,vidrio,3)
  for(const x of [11.628,15.664])fondo.ventana(-x,y+1.864,.017,2.12,1.138,vidrio)
 }
 b(-1.63,7.72,6.101,5.425,9.192,.266,0x796451)
 if(d.detalle)for(let i=0;i<21;i++)b(-4.144+i*.249,7.711,6.37,.088,9.188,.317,perla)
 puerta(d,-1.701,6.106,4.889,marfil)
 vereda(d,-1.67,12.173,5.732,11.964,0xb9997e)
 d.adoquin(11.959,16.76,11.661,5.038,0xb8b5aa)
 b(-1.704,-.358,7.082,5.447,.774,1.988,perla)
 for(let i=0;i<4;i++)b(-1.704,-.402-.048*i,8.235+.337*i,5.441,.661-.096*i,.363,perla)
 alameda(d,-11.076,18.277,13.456,-.489,.991,grafito)
 alameda(d,3.748,18.291,4.251,-.387,1.028,grafito)
 d.arbol(-6.927,11.749,6.746,'palma')
 d.arbol(3.618,11.387,6.144,'palma')
 d.orientar()
}

// Geraldine II conserva los 8 m de la distribución hasta verificar pisos.
function segundo(d){
 d.orientar(...dos)
 const lado=eje(d),{b,ventana}=lado()
 planta(d,8,[[-17.816,-8.16,-6.454,14.408,marfil],
  [-8.16,-7.746,-14.345,14.408,marfil],[-7.746,6.571,-14.345,6.923,0xd9c9b0],
  [6.571,7.786,-14.345,14.31,marfil],[7.786,17.897,-4.813,14.31,marfil]])
 for(const x of [-17.585,-7.981,6.844,17.654])b(x,3.557,14.401,.283,8.948,.284,barro)
 for(const j of [0,1]){
  const y=.151+3.281*j
  for(const [x,z] of [[-12.638,14.429],[12.23,14.33]]){
   ventana(x-1.973,y+1.598,z,3.181,1.821,vidrio,3)
   ventana(x+1.974,y+1.598,z,3.136,1.821,sombra,3)
   b(x,y+.608,z+.134,7.805,.137,.43,cal)
   b(x,y+2.719,z+.141,7.816,.162,.566,cal)
   if(d.detalle)for(const i of [-1,0,1])b(x+.195*i,y+1.632,z+.152,.069,1.941,.273,pardo)
  }
  const lateral=lado(-PI/2,-17.837,0),g=lado(PI/2,17.931,0)
  for(const v of [-3.659,1.289,6.282,11.512])lateral.ventana(v,y+1.555,.025,2.833,1.83,sombra,3)
  for(const v of [-1.768,3.747,8.016,12.323])g.ventana(-v,y+1.72,.012,2.351,1.499,vidrio,3)
  const oeste=lado(PI,0,-14.363),izq=lado(PI,0,-6.488),der=lado(PI,0,-4.846)
  for(const x of [-5.981,-2.124,1.575,5.613])oeste.ventana(-x,y+1.884,.023,1.733,1.149,sombra)
  for(const x of [-15.527,-10.769])izq.ventana(-x,y+1.783,.021,2.173,1.375,vidrio)
  for(const x of [10.393,15.022])der.ventana(-x,y+1.766,.022,2.091,1.386,vidrio)
 }
 for(const [x,z,w] of [[-12.789,14.462,9.994],[12.246,14.371,11.265],[-.6,6.96,14.37]]){
  b(x,7.376,z,w,.571,.195,barro)
  if(d.detalle)for(let i=0;i<4;i++)b(x,7.193+.122*i,z+.109,w-.243,.037,.105,arena)
 }
 ventana(-.587,4.872,6.958,5.809,2.628,vidrio,7)
 for(const x of [-5.452,4.21]){
  b(x,3.491,7.053,2.621,6.784,.227,pardo)
  if(d.detalle)for(let j=0;j<7;j++)b(x+(j-3)*.397,3.435,7.219,.073,6.344,.177,marfil)
 }
 puerta(d,-.533,6.97,4.579,barro)
 vereda(d,-.548,12.921,4.461,11.79,0xb7ac92)
 b(-.533,-.354,7.89,5.093,.772,1.902,cal)
 for(let j=0;j<5;j++)b(-.523,-.425-.053*j,9.005+.357*j,5.063,.706-.106*j,.369,cal)
 alameda(d,-10.375,15.932,14.618,-.547,.907,grafito)
 alameda(d,10.021,16.359,15.768,-.271,1.015,grafito)
 d.arbol(-5.742,12.125,5.517,'palma')
 d.arbol(4.193,12.516,4.893,'palma')
 d.orientar()
}

function sitio(clave,n,dir,p,h,ancho,pisosJuego,desde,vistas,fuente,alcance,dibujar,adiciones){
 const [X,Z,A]=p
 const punto=(u,v)=>[X+u*cos(A)+v*sin(A),Z-u*sin(A)+v*cos(A)]
 const [i,j,k,l,elevacion]=desde,[x,z]=punto(i,j),[t,o]=punto(k,l)
 const perspectivas=vistas.map(([vista,nombre,u,Y,v,m,b,inclinacion,campo])=>{
  const [px,pz]=punto(u,v)
  return {vista,nombre,origen:[X,Z],ojo:[px,Y,pz],rumbo:atan2(m-u,v-b)-A,inclinacion,campo}
 })
 const solidos=adiciones.map(([x,u,z,v])=>[...punto(x,z),...punto(u,z),...punto(u,v),...punto(x,v)])
 const altosSolidos=adiciones.map(rect=>rect[4])
 return {id:'riomar-'+clave,n,dir:dir+(p===noventa?' · Riomar':' · Altos de Riomar'),x,z,a:atan2(t-x,z-o),elevacion,radio:117,
  ocultar:[[X,Z]],alturaJuego:h,pisosJuego,alto:h+.134,edificio:{x:X,z:Z,h,ancho,nombre:n,encuadre:.47},
  solidos,altosSolidos,perspectivas,dibujar,fuente,alcance}
}


export const rioGeraldine=[
 sitio('patio-90','Edificio de la 90 entre la 56 y la 57','Calle 90 entre carreras 56 y 57',noventa,12.48,28.666,4,
  [-4.32,19.944,-3.252,4.278,-.231],[
   ['esquina','Desde la esquina de la 57',-28.629,20.711,-3.643,-1.067,2.613,.437,49],
   ['acceso','Acceso entre los dos salientes',1.036,2.198,16.244,-3.28,3.317,-.147,61]
  ],'https://www.openstreetmap.org/way/675027246',
  'Cuatro niveles y dos salientes en el mapa. Placa y relación con la cuadra por comprobar. Acceso, materiales y fachadas aproximados.',frente90,[]),
 sitio('geraldine-1','Edificio Geraldine I','Carrera 57 #90-93',uno,12.48,35.707,4,
  [-2.23,24.066,-1.738,6.464,-.205],[
   ['alas','Abertura entre las dos alas',-6.257,4.976,22.948,-1.64,7.401,-.114,57],
   ['planta','Escalonamiento de la planta',6.419,36.147,24.286,.01,.133,.856,54]
  ],'https://www.fincaraiz.com.co/apartamento-en-venta-en-altos-de-riomar-barranquilla/194167061',
  'Nombre y dirección en dos directorios. Cuatro pisos según el anuncio. Asociación a la planta por posición. Alzados, cerramiento y acceso sin foto.',primero,
  [[-17.798,-4.34,18.168,18.382,1.56],[1.625,5.876,18.18,18.401,1.584]]),
 sitio('geraldine-2','Edificio Geraldine II','Carrera 57 #90-13',dos,8,35.78,0,
  [-.821,23.084,-.587,7.141,-.141],[
   ['calle','Costado de la calle 90',-25.78,3.314,4.985,-17.802,3.105,-.131,61],
   ['patio','Dos alas y cuerpo posterior',-2.827,29.262,21.552,-.163,.718,.864,61]
  ],'https://www.google.com/maps/search/?api=1&query=Geraldine%202%20Barranquilla&query_place_id=ChIJY1DOGQAt9I4Rrf57mfmgVBA',
  'Nombre del marcador de esquina y dirección en registro empresarial. Se mantienen los 8 m provisionales. Sin recuento de pisos ni foto de los alzados.',segundo,
  [[-17.688,-3.061,15.814,16.045,1.428],[2.133,17.906,16.234,16.482,1.619]])
]
