// Carrera 59 #90-47. La toma exterior y las cuatro vistas del dormitorio
// permiten reconstruir dos espacios. Su posición relativa es aproximada.
const {cos,sin,atan2,hypot,PI}=Math
const X=-1985.2,Z=-1568.5,A=2.46
const punto=(u,v)=>[X+u*cos(A)+v*sin(A),Z-u*sin(A)+v*cos(A)]
const fondo=0xb7aaa2,muro=0xe2d8ce,alero=0xd6c2b9,claro=0xe8e6e1,
 gris=0x8f8782,blanco=0xf3f1eb,verde=0x799066,hierro=0x262b2b,oscuro=0x181c1f,
 vinotinto=0x82474c,madera=0x64423c,roca=0xa99780

// Dos fajas curvas de antepecho y dintel. Cada pieza es tangente a la curva
// y se solapa unos centímetros con la contigua por el lado interior.
function arco(d,c,x0,x1,v,s,y,h,f,t){
 const n=d.detalle?12:5,z=x=>v-s*(x-2.9)**2
 for(let j=0;j<n;j++){
  const a=x0+(x1-x0)*j/n,b=x0+(x1-x0)*(j+1)/n,l=z(b)-z(a)
  c((a+b)*.5,y,(z(a)+z(b))*.5,hypot(b-a,l)+.033,h,f,t,atan2(-l,b-a))
 }
}

function portada(d,c){
 // El volumen macizo del fondo llega a la altura de la planta del mapa.
 c(-.028,2.716,-2.548,15.117,7.048,11.474,fondo)
 c(-3.701,2.649,5.215,7.772,6.91,4.554,gris)
 c(5.818,2.615,5.227,3.419,6.837,4.504,muro)
 c(3.619,1.22,5.305,1.101,4.04,4.466,muro)
 c(1.641,1.245,5.303,3.128,3.993,4.558,muro)
 c(-.017,6.149,-.436,15.116,.265,15.619,0xc4b6a9)
 c(-.03,3.199,5.602,15.099,.172,4.994,claro)
 c(-1.126,6.347,7.369,8.721,.256,.217,fondo)
 c(-3.763,4.659,7.467,3.547,3.263,.273,0x9f8f83)
 for(const y of [3.664,4.746,5.828])c(-3.773,y,7.613,3.522,.017,.028,gris)
 // La piedra corre por detrás del vuelo del segundo piso.
 c(-.712,3.211,7.642,2.602,6.251,.336,roca)
 if(d.detalle){
  const tonos=[0xad987d,0xc0ac93,0xcfbba0,0x897767,0xb4a08a]
  for(let j=0;j<53;j++){
   let u=-2.009,k=0
   while(u<.572){
    const w=Math.min(.584-u,.334+.48*(.5+.5*sin(79*j+137*k)))
    if(w>.018)c(u+w*.5,.229+.115*j,7.815,w-.01,.104,.031+.029*(1+cos(41*k+j)),tonos[(j*3+k*7)%5])
    u+=w;k++
   }
  }
 }
 // Garaje retranqueado, puerta peatonal y acceso al costado izquierdo.
 c(5.836,1.203,7.513,3.338,2.146,.189,0x583738)
 c(5.819,1.173,7.61,3.314,2.006,.037,vinotinto)
 c(1.882,1.181,7.609,1.037,2.06,.125,madera)
 c(1.711,1.218,7.691,.448,1.936,.049,0x303237)
 c(-3.956,1.443,7.571,3.76,2.731,.143,0x514e49)
 c(-3.837,1.343,7.655,3.413,2.554,.074,0x424846)
 if(d.detalle){
  for(let j=1;j<8;j++)c(4.165+j*.414,1.171,7.631,.014,1.998,.014,0x693132)
  c(1.97,1.145,7.739,.042,.454,.047,0xbdb6a3)
  for(let j=0;j<5;j++)c(-5.492+.835*j,1.349,7.691,.058,2.587,.039,gris)
  for(let j=0;j<3;j++)c(-3.823,.61+j*.716,7.718,3.328,.033,.038,gris)
 }
 c(.856,1.311,7.684,.297,2.815,.227,muro)
 c(3.848,1.371,7.723,.232,2.694,.455,muro)
 c(7.411,1.338,7.726,.209,2.78,.449,muro)
 d.cieloRaso(3.481,2.784,8.122,8.031,.185,1.947,0xddddcf)
 // Ventana corrida, con la mitad baja al interior del antepecho.
 c(1.734,3.446,7.97,2.972,.322,.143,claro)
 d.cristalClaro(1.74,4.738,7.99,2.915,2.369,.037,0x849f93)
 d.cristalClaro(1.732,4.695,8.018,2.788,.771,.01,0x87ac91)
 for(const u of [.344,1.587,3.102])c(u,4.703,8.001,.051,2.4,.141,claro)
 for(let j=0;j<5;j++)c(1.722,3.562+j*.575,7.993,2.849,.051,.11,claro)
 c(1.74,5.942,7.774,3.047,.461,.689,claro)
 c(.377,4.408,7.984,.424,2.378,.49,claro)
 c(3.095,4.52,7.942,.347,2.514,.542,claro)
 c(5.238,4.519,7.595,4.585,2.899,.653,claro)
 c(3.98,5.932,7.522,7.103,.387,1.124,claro)
 c(1.759,5.493,7.983,2.829,.661,.286,claro)
 arco(d,c,.492,7.524,8.235,.027,5.59,.926,.307,claro)
 arco(d,c,2.931,7.532,8.226,.027,4.572,1.104,.302,claro)
 arco(d,c,-.515,7.538,9.041,.028,3.392,1.23,.272,alero)
 c(-.408,3.423,8.23,.219,1.176,1.19,alero)
 c(7.429,3.411,7.925,.189,1.188,1.11,alero)
 if(d.detalle){
  arco(d,c,2.98,7.534,8.382,.027,5.119,.021,.029,0xaca7a4)
  arco(d,c,2.98,7.534,8.381,.027,4.266,.019,.029,0xbcb7b3)
  arco(d,c,-.504,7.531,9.194,.028,3.997,.042,.042,0xd4c1b6)
 }
 // Alzado posterior y costados sin foto. Vanos discretos de dos alturas.
 for(const y of [1.587,4.712]){
  for(const u of [-6.101,-2.531,1.971,5.184]){
   c(u,y,-8.315,1.921,1.277,.102,claro)
   c(u,y,-8.39,1.828,1.182,.069,0x596569)
   if(d.detalle)c(u,y,-8.441,.049,1.208,.041,gris)
  }
  for(const u of [-7.591,7.542])for(const v of [-5.452,-1.613,3.783]){
   c(u,y,v,.093,1.238,1.764,claro)
   c(u+Math.sign(u)*.062,y,v,.062,1.137,1.648,0x485659)
  }
 }
}

// Plano del garaje con una caída de 73 cm y juntas de dilatación.
function rampa(T){
 const g=new T.PlaneGeometry(4.33,6.291).rotateX(-PI/2)
 const p=g.attributes.position
 for(let j=0;j<p.count;j++)p.setY(j,-.116*p.getZ(j)+.013*p.getX(j))
 g.computeVertexNormals()
 const n=192,b=new Uint8Array(n*n*4)
 for(let i=0;i<n*n;i++){
  const a=i%n,j=i/n|0,v=a<2||j<2?168:203+8*sin(i*3.229)*cos(a*.81+j)
  b.set([v+2,v+5,v,255],4*i)
 }
 const map=new T.DataTexture(b,n,n)
 map.wrapS=map.wrapT=T.RepeatWrapping
 map.repeat.set(4,6)
 map.magFilter=T.LinearFilter;map.minFilter=T.LinearMipmapLinearFilter
 map.generateMipmaps=true;map.anisotropy=4;map.colorSpace=T.SRGBColorSpace;map.needsUpdate=true
 return {geometria:g,map}
}
function antejardin(d,c){
 d.superficie(5.248,-.158,10.703,'Casa de la 59 · rampa',rampa)
 for(let j=0;j<10;j++){
  const h=.09-j*.073
  c(5.247,.5*(h-.763),7.888+.625*j,4.307,h+.763,.626,0xb4b4ab)
 }
 c(.23,-.675,10.512,5.943,.653,5.914,roca)
 for(let j=0;j<7;j++){
  const h=.241-.121*j,v=8.119+j*.834
  c(.565,.5*(h-.953),v,2.536,h+.953,.855,muro)
  c(.573,h-.035,v+.284,2.562,.073,.303,claro)
 }
 c(-4.346,-.645,10.496,5.879,.628,6.352,0x9d9b91)
 // Tres bancales a la derecha de las gradas y un murete bajo las palmas.
 for(const [x,v,w,l,h] of [[2.496,8.691,1.489,1.711,.661],[2.349,10.45,1.232,1.776,.388],
  [2.25,12.029,1.048,1.432,.033],[-2.097,10.353,2.775,4.994,.171],[-4.953,13.253,5.532,.718,-.091]]){
  c(x,(h-1)*.5,v,w,h+1,l,alero)
  c(x,h-.026,v,w+.036,.061,l+.031,muro)
  c(x,h+.014,v,w-.132,.037,l-.131,0x4f4838)
  const n=Math.ceil(w/.56),m=Math.ceil(l/.63)
  for(let j=0;j<n;j++)for(let k=0;k<m;k++){
   const a=x-w*.5+w*(j+.5)/n,b=v-l*.5+l*(k+.5)/m
   if(w>2&&l>4&&b<11.757)continue
   d.esfera(a,h+.153,b,.361,.241+.042*cos(j+3*k),.371,k%2?0x536738:0x496336)
   if(d.detalle)d.mata(a,h+.193,b,.349+.111*sin(8*j+k),j*1.27+k,verde)
  }
 }
 // La hoja corredera es más ancha que el garaje. La peatonal lleva rombos.
 for(const [x0,x1,n] of [[-7.674,-.711,36],[-.711,1.76,13],[1.76,2.045,2],[2.045,7.531,32]]){
  const u=(x0+x1)*.5,w=x1-x0,base=-.611+.0138*u
  for(const h of [.066,.331,2.11,2.193]){
   c(u,h+base,13.846,w+.022,.029,.051,hierro)
  }
  c(x0,base+1.141,13.858,.074,2.337,.098,oscuro)
  for(let j=0;j<n;j++){
   const x=x0+(j+.5)*w/n
   c(x,base+1.221,13.849,.019,2.333,.023,hierro)
   if(d.detalle)d.tronco(x,base+2.437,13.847,.034,.008,.119,hierro)
  }
 }
 c(7.533,.627,13.849,.091,2.324,.105,hierro)
 c(1.934,-.451,13.896,.389,.491,.466,gris)
 c(1.979,-.177,13.872,.462,.067,.524,0x595754)
 if(d.detalle){
  for(let j=0;j<3;j++)for(const h of [-.168,1.208]){
   const x=-.272+j*.786
   for(const s of [-1,1]){
    d.viga(x,h-.261,13.901,x+.303*s,h,13.901,.018,hierro)
    d.viga(x+.303*s,h,13.901,x,h+.258,13.901,.018,hierro)
   }
  }
  c(-.531,.367,13.929,.116,.164,.043,gris)
  c(-.551,.393,13.969,.186,.034,.034,hierro)
  for(const x of [2.423,6.977])d.tronco(x,-.496,13.84,.082,.077,.086,oscuro)
 }
 d.arbol(-1.671,9.274,6.847,'palma')
 d.orientar()
 d.arbol(...punto(-.548,14.151),5.079,'palma')
 d.arbol(...punto(-5.754,11.933),5.551,'palma')
 d.orientar(X,Z,A)
}

// Luz de dos apliques de doble haz. Se calcula una vez para el muro
// de cabecera, sin añadir fuentes de luz a la escena general.
function apliques(T){
 const n=256,d=new Uint8Array(n*n*4)
 for(let j=0;j<n;j++)for(let i=0;i<n;i++){
  const v=3.218+4.256*(i+.5)/n,y=2.689*(j+.5)/n
  const dy=Math.abs(y-1.624)
  let a=0
  for(const z of [4.612,6.773]){
   const r=Math.abs(v-z),b=Math.max(0,Math.min(1,1.5-2.6*r/(.114+dy)))
   a+=b*b/(.715+dy*1.25)+.58*Math.exp(-4.2*(r+dy))
  }
  const g=143+5*y+1.567*cos(i*142+j*11)
  d.set([Math.min(255,g+136*a),Math.min(254,g+118*a),Math.min(243,g+4+83*a),255],4*(j*n+i))
 }
 const map=new T.DataTexture(d,n,n)
 map.magFilter=T.LinearFilter;map.minFilter=T.LinearMipmapLinearFilter
 map.generateMipmaps=true;map.colorSpace=T.SRGBColorSpace;map.needsUpdate=true
 return {geometria:new T.PlaneGeometry(4.256,2.689).rotateY(-PI/2),map}
}
function alcoba(d,c){
 const base=3.322
 const b=(x,y,z,w,h,f,t,a=0)=>c(x,base+y,z,w,h,f,t,a)
 const tapiz=0x3d373a,lino=0xf2ebdc,tejido=0x39202e,ceniza=0xa19f9d,roble=0xa69276
 b(2.107,-.05,5.561,3.937,.099,4.812,0xd8cdc0)
 b(2.146,2.732,5.291,4.018,.112,4.336,0xe8e4de)
 b(2.097,1.323,3.239,3.904,2.666,.113,ceniza)
 b(4.08,1.336,5.475,.09,2.671,4.597,ceniza)
 b(.244,1.341,5.544,.119,2.69,4.673,ceniza)
 b(.457,1.344,7.55,.314,2.691,.855,ceniza)
 b(3.498,1.339,7.568,1.111,2.67,.425,ceniza)
 b(.565,2.495,5.284,.614,.339,4.211,0xe8e3de)
 b(2.192,2.481,7.713,3.339,.269,.498,0xe0dfd8)
 b(2.908,.185,5.704,1.956,.353,1.521,tapiz)
 b(3.865,.567,5.712,.225,1.116,1.62,tapiz)
 b(2.899,.439,5.702,1.957,.216,1.531,lino)
 b(2.393,.531,5.714,1.083,.086,1.591,tejido)
 b(2.396,.379,6.493,1.102,.349,.062,tejido)
 b(2.388,.359,4.943,1.101,.394,.072,tejido)
 b(1.909,.409,5.716,.137,.292,1.545,tejido)
 b(.517,.262,5.397,.414,.526,1.127,roble)
 b(.343,1.916,6.786,.161,.941,1.212,ceniza)
 b(.469,1.794,6.765,.094,.423,.711,oscuro,-.197)
 b(.319,1.043,3.977,.043,2.079,.944,0xb1c5c5)
 if(!d.detalle)return
 d.superficie(4.028,base+1.346,5.346,'Casa de la 59 · cabecera',apliques)
 for(const z of [4.612,6.773]){
  b(3.978,1.623,z,.093,.058,.131,oscuro)
  for(const a of [-1,1])b(3.965,1.629+.033*a,z,.071,.012,.121,0xffefbd)
 }
 b(3.938,2.303,6.874,.219,.335,.791,blanco)
 b(3.824,2.223,6.866,.046,.082,.687,0x777572)
 for(let j=0;j<6;j++)b(3.793,2.214,6.545+.121*j,.031,.069,.01,blanco)
 for(const x of [.938,3.435])for(const z of [4.274,6.642]){
  d.tronco(x,base+2.667,z,.074,.071,.025,0xbfbab1)
  d.tronco(x,base+2.65,z,.065,.062,.018,0xffefd1)
 }
 for(const h of [.644,.929])for(let j=0;j<4;j++){
  b(3.728,h,5.106+.404*j,.097,.279,.393,j%2?0x383236:tapiz)
 }
 for(const z of [5.337,6.082])d.esfera(3.426,base+.572,z,.293,.103,.359,lino)
 for(let j=0;j<18;j++)b(2.412,.574+.007*sin(j),5.054+.079*j,1.027,.012,.023,0x402332)
 for(const z of [3.401,4.203,5.005,5.807,6.609,7.411])b(2.124,.001,z,3.745,.003,.003,0xb5a393)
 for(let j=0;j<5;j++)b(.527+.792*j,.001,5.528,.004,.003,4.524,0xb5a393)
 for(const x of [.31,4.015])b(x,.061,5.455,.036,.122,4.403,0xd0c1b3)
 b(2.133,.062,3.302,3.701,.127,.034,0xc8baa8)
 b(.423,2.117,4.31,.113,.105,1.774,blanco)
 b(.415,1.204,3.586,.048,.256,.038,0x66625c)
 b(.335,1.065,4.414,.042,2.054,.049,0x849697)
 for(const h of [.152,.386])for(const z of [5.136,5.693]){
  b(.734,h,z,.038,.221,.537,0xb5a184)
  b(.772,h,z,.032,.019,.127,0xc9bca7)
 }
 d.tronco(.541,base+.622,5.121,.067,.048,.193,0x485747)
 d.tronco(.541,base+.729,5.121,.032,.029,.084,0x6e7865)
 d.esfera(.51,base+.622,5.327,.091,.092,.093,0x6c8253)
 b(.515,1.795,6.772,.019,.381,.677,0x263244,-.197)
 b(.403,1.091,6.181,.048,1.117,.063,0x969390)
 // Ventilador de pie junto al mueble, con aro, buje y protector radial.
 const x=.764,z=6.711,h=base+.898
 d.tronco(x,base+.033,z,.203,.184,.048,claro)
 d.tronco(x,h-.414,z,.024,.023,.846,0xc3bda6)
 d.viga(x-.181,h,z,x+.084,h,z,.052,claro)
 for(let j=0;j<24;j++){
  const a=j*PI/12,r=.231,b=a+PI/12
  d.viga(x,h+r*cos(a),z+r*sin(a),x,h+r*cos(b),z+r*sin(b),.011,blanco)
  d.viga(x+.074,h,z,x,h+r*cos(a),z+r*sin(a),.004,claro)
  if(j%8===0)d.viga(x-.035,h,z,x-.035,h+r*.76*cos(a),z+r*.76*sin(a),.041,0xb3af9f)
 }
}

function casa(d){
 d.orientar(X,Z,A)
 const c=(x,y,z,w,h,f,t,r=0)=>d.caja(x,y,z,w,h,f,r,t)
 portada(d,c)
 antejardin(d,c)
 alcoba(d,c)
}
function vista(vista,nombre,u,h,v,a,e,campo){
 const [x,z]=punto(u,v)
 return {vista,nombre,origen:[X,Z],ojo:[x,h,z],rumbo:a-A,inclinacion:e,campo}
}
const [x,z]=punto(4.586,19.514),[a,b]=punto(1.709,7.974)
export const rio59Patio=[{
 id:'riomar-casa-59-47',n:'Casa de la carrera 59',dir:'Carrera 59 #90-47 · Altos de Riomar',
 x,z,a:atan2(a-x,z-b),elevacion:-.203,radio:149,ocultar:[[X,Z]],dibujar:casa,
 alturaJuego:6.24,pisosJuego:2,alto:6.475,
 solidos:[[...punto(-7.67,13.711),...punto(7.557,13.711),...punto(7.557,13.974),...punto(-7.67,13.974)]],
 altosSolidos:[2.552],edificio:{x:X,z:Z,h:6.24,ancho:15.204,nombre:'Casa de la carrera 59',encuadre:.459},
 fuente:'https://es.planetofhotels.com/colombia/barranquilla/apartamento-2-habitaciones-zona-riomar-barranquilla',
 alcance:'Fachada ajustada a una foto exterior y dormitorio a cuatro vistas del alojamiento. La posición del dormitorio, el lateral izquierdo y la parte posterior son estimaciones.',
 perspectivas:[
  vista('frente','Fachada y antejardín',9.027,.698,19.926,-.66987,-.13876,44.86),
  vista('alcoba','Cabecera y ventana',.776,4.755,3.758,2.178,.178,61.4),
  vista('ventana','Vista desde la cabecera',3.641,4.55,4.703,-2.209,.029,62.3),
  vista('escalera','Escalera y piedra',1.917,1.242,13.261,-.279,.021,51)
 ]
}]
