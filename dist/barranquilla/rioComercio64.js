// Carrera 64 al norte de Body & Soul. Eje +z hacia el parque.
// © colaboradores de OpenStreetMap, ODbL. Comparación de las fotografías
// con las plantas en source/barranquilla/norte/rioComercio64.md.
const {atan2,sin,cos,PI}=Math
const casa=[-1533.8,-1450.9,2.592],bloque=[-1596,-1480.8,2.474]
const ladrillo=0xa3543e,gres=0xa73e28,teja=0x914a35,hueso=0xe9dfce,
 nieve=0xf0efea,pizarra=0x444744,cristal=0x4d6976,sombra=0x263b48,
 madera=0x4c2e23,tronco=0x654637,verde=0x356334,hoja=0x65853d
function punto([X,Z,A],x,z){return [X+x*cos(A)+z*sin(A),Z-x*sin(A)+z*cos(A)]}
function planta(d,o){
 d.orientar(...o)
 return (x,y,z,w,h,l,c)=>d.caja(x,y,z,w,h,l,0,c)
}
function arbol(d,o,x,z,h,tipo='arbol'){
 d.orientar()
 d.arbol(...punto(o,x,z),h,tipo)
 d.orientar(...o)
}
function vano(d,b,x,y,z,w,h,t,c=nieve,n=2){
 b(x,y,z,w,h,.098,c)
 b(x,y,z+.065,w-.12,h-.114,.059,t)
 d.perfiles(x,y,z+.112,w-.074,h-.055,.038,n,false,c)
 if(d.detalle)b(x,y-h*.5,z+.017,w+.123,.064,.222,c)
}

// El ramaje se apoya en dos pies, con un hueco para el paso de la cochera.
function trinitaria(d,b){
 const ramas=0x234d2c,flores=[0xc33d7d,0xe95398,0xa12866,0xf079b2]
 for(const s of [-1,1]){
  const u=4.002+s*2.722
  b(u,.951,11.234,.101,3.093,.107,madera)
  d.viga(u,-.547,11.368,u-.375*s,1.516,11.093,.109,tronco)
  d.viga(u-.375*s,1.516,11.093,u-1.413*s,2.282,11.445,.077,tronco)
  d.esfera(u,.356,11.869,.57,.953,.497,verde)
  d.esfera(u,1.784,11.558,.416,.816,.392,ramas)
 }
 for(const z of [8.674,11.306])b(3.995,2.264,z,5.653,.124,.144,madera)
 if(d.detalle)for(let i=0;i<11;i++)b(1.345+i*.526,2.368,9,.079,.108,5.513,madera)
 for(let i=0;i<9;i++){
  const x=.964+i*.763,z=11.503+.189*sin(4.1*i),y=2.403+.178*cos(3.401*i)
  d.esfera(x,y,z-.897,.937,.563,1.651,i%3?ramas:verde)
  d.esfera(x,y-.08,z+.432,.774,.455,.569,i%2?verde:ramas)
  if(!d.detalle){
   d.esfera(x+.264,y-.087,z+.862,.214,.169,.182,flores[i%4])
   continue
  }
  for(let k=0;k<6;k++){
   const u=x+.47*sin(i+2.31*k),h=y+.376*cos(i*.812+4.877*k),v=z+.813+.116*sin(i*2.522+k)
   d.esfera(u,h,v,.289,.224,.267,k%3?verde:hoja)
   if((i+k)%4===0)continue
   for(let j=0;j<3;j++){
    d.esfera(u+.129*sin(j*2.641+k),h-.112*j,v+.23+.051*cos(k+j),.105,.094,.106,flores[(i+2*k+j)%4])
   }
  }
 }
}

function antejardin(d,b){
 // El ancho de la placa de acceso sigue el entrante derecho de la planta.
 d.adoquin(4.338,14.716,5.458,18.355,gres)
 d.adoquin(-2.877,20.297,9.062,1.936,gres)
 d.adoquin(-.872,17.246,1.677,4.458,gres)
 d.adoquin(-4.845,12.112,3.648,2.961,gres,-.188)
 for(let j=0;j<3;j++)d.adoquin(-.882,13.134+j*.791,2.287,2.431-j*.393,gres,-.105-j*.197)
 d.estacionado(5.164,8.457,-.019,0xae2037)
 // Árbol bifurcado y helechos alrededor del pie a la izquierda del umbral.
 const x=-4.153,z=14.762
 d.tronco(x,.419,z,.429,.328,2.397,tronco)
 for(const s of [-1,1]){
  d.viga(x,1.127,z,x+s*.926,3.744,z+.589*s,.242,tronco)
  d.viga(x+s*.926,3.744,z+.589*s,x+s*1.784,4.256,z-.447,.138,tronco)
  d.esfera(x+s*1.195,4.862,z+.389*s,2.299,1.538,2.577,0x315833)
  if(d.detalle)for(let i=0;i<6;i++){
   const a=i*PI/3
   d.esfera(x+s*1.203+cos(a)*1.643,4.681+.583*sin(a+s),z+sin(a)*1.745,1.26,1.115,1.368,i%3?verde:0x456933)
  }
 }
 d.esfera(x,-.192,z,1.552,.704,1.328,verde)
 if(d.detalle)for(let i=0;i<18;i++){
  const a=i*PI/9,u=x+cos(a)*1.144,v=z+sin(a)*1.044
  d.esfera(u,.051+.114*sin(i*4),v,.374,.484,.332,i%2?hoja:0x59833e)
  d.viga(u,.294,v,u+cos(a)*.482,-.348,v+sin(a)*.575,.117,hoja)
 }
 for(let k=0;k<10;k++)d.esfera(7.593,-.239-.05*k,9.126+k*1.274,.419,.687,.872,k%3?verde:0x466b32)
 arbol(d,casa,-6.457,21.998,7.682,'palma')
 trinitaria(d,b)
}

function patio(d,b){
 // Patio posterior. Los ladrillos irregulares dejan ver las juntas claras.
 const base=.832
 b(-.153,.657,-13.091,12.988,.301,4.974,0xe2c4aa)
 d.adoquin(3.677,-18.294,5.321,5.519,gres,1.025)
 d.adoquin(-4.362,-17.733,4.418,4.333,gres,.959)
 if(d.detalle){
  for(let i=0;i<32;i++)for(let j=0;j<11;j++){
   const u=-6.336+i*.4,v=-10.969-j*.426,k=sin(i*1.45+j*.78)
   d.caja(u,base-.016,v,.358+.02*k,.058,.367,k*.171,(j+i)%3?gres:0x893e2a)
  }
  for(let j=0;j<6;j++)d.adoquin(-.266+.376*cos(j*.785),-15.987-j*.738,.502,.543,teja)
  for(const x of [-5.334,-2.374,2.447,5.214]){
   b(x,1.853,-10.885,1.686,2.336,.101,madera)
   b(x,1.97,-10.957,1.489,1.842,.062,cristal)
   for(let j=0;j<6;j++)b(x,1.091+j*.33,-11.014,1.511,.036,.038,pizarra)
  }
 }
 b(.014,2.879,-11.357,13.147,.162,1.463,hueso)
 d.tejado(0,2.946,-11.391,13.283,.417,1.603,teja)
 d.viga(-1.897,.833,-14.281,-.702,2.926,-14.576,.223,tronco)
 d.viga(-.702,2.926,-14.576,-1.264,4.273,-15.048,.165,tronco)
 d.esfera(-1.266,4.823,-14.961,2.87,1.876,2.763,verde)
 d.esfera(.242,4.456,-14.653,2.195,1.334,2.219,0x496e3a)
 d.tronco(4.153,2.042,-17.774,.048,.04,2.236,pizarra)
 d.tronco(4.153,3.373,-17.774,1.456,.158,.641,0x81b6c1)
 d.tronco(4.153,1.761,-17.774,.828,.821,.119,madera)
 for(let i=0;i<3;i++)arbol(d,casa,2.471+1.589*i,-21.214,6.441+.631*i,'palma')
}

function casaFlores(d){
 const b=planta(d,casa)
 b(-.018,.954,-2.623,13.365,3.673,16.317,hueso)
 b(-1.744,.981,7.956,10.063,3.704,5.419,ladrillo)
 b(-.061,2.781,-2.555,13.388,.224,16.428,0xc9bcab)
 d.tejado(-.02,2.861,-2.571,13.637,.722,16.769,teja)
 b(-1.722,2.759,8.058,10.107,.227,5.458,hueso)
 // Paño de la izquierda bajo tejas oscuras, con una corredera y una hoja estrecha.
 vano(d,b,-5.194,1.069,10.703,2.447,2.545,0x718087,nieve,2)
 vano(d,b,-3.262,1.079,10.704,.826,2.541,0x586971,nieve,2)
 d.tejado(-4.736,2.536,11.124,4.021,.477,1.676,0x6a4936)
 if(d.detalle){
  d.perfiles(-5.191,1.073,10.781,2.301,2.39,.036,22,false,0xb7bab3)
  b(-6.515,1.158,11.017,.118,2.762,.145,nieve)
 }
 // Pórtico sobre el camino y franja de bloques de vidrio.
 b(-.841,1.076,10.717,2.878,2.59,.094,0x352c26)
 vano(d,b,-.743,1.046,10.804,1.49,2.374,madera,0x795139,3)
 for(const s of [-1,1]){
  b(-.88+s*1.575,1.177,11.377,.547,2.991,1.446,ladrillo)
  b(-.812+s*.957,1.078,10.841,.235,2.383,.099,0x668187)
  if(d.detalle)b(-.728+s*.126,1.011,10.932,.032,.561,.066,0xd5bf90)
 }
 b(-.884,2.489,11.683,3.892,.351,2.268,hueso)
 b(-.842,2.929,12.503,3.423,.611,.217,0x82918e)
 if(d.detalle){
  for(let i=-8;i<=8;i++)b(-.841+.196*i,2.922,12.617,.017,.603,.026,0xafa794)
  for(let i=-1;i<=1;i++)b(-.841,2.912+.193*i,12.617,3.35,.017,.028,0xafa794)
  b(.743,1.361,12.118,.364,.142,.059,0x372f26)
 }
 vano(d,b,2.087,1.074,10.708,1.831,2.258,0x455867)
 vano(d,b,5.035,1.038,5.573,2.327,2.578,sombra,nieve,3)
 b(3.549,1.083,5.611,.311,2.854,.318,ladrillo)
 for(const x of [3.215,6.646])b(x,1.061,8.219,.191,2.971,.201,ladrillo)
 antejardin(d,b)
 patio(d,b)
 d.orientar()
}

const rojo=0xc76c51,ocre=0xb85f48,azul=0x41679b
function costado(d,b){
 // Dos paños de ladrillo con un corte vertical y vanos de distinto tamaño.
 // Se ven sobre el techo de las casas bajas en las tomas de MIC.
 for(const [z,l,x,t] of [[-10.886,12.448,-7.287,ocre],[-3.677,2.016,-6.531,hueso],
  [1.542,8.431,-7.363,rojo],[6.815,2.123,-6.656,ocre],[11.829,7.935,-7.179,rojo]]){
  b(x+.592,7.015,z,1.184,15.876,l,t)
  b(x+.542,15.021,z,1.314,.158,l+.025,t)
 }
 const lateral=(x,y,z,w,h,t)=>{
  b(x,y,z,.104,h,w,pizarra)
  const s=x<0?-1:1
  b(x+s*.065,y,z,.061,h-.116,w-.111,t)
  if(!d.detalle)return
  b(x+s*.115,y,z,.037,h-.082,.043,0x9a9890)
  b(x+s*.057,y-h/2,z,.231,.078,w+.088,0xd8b9a3)
 }
 for(let i=0;i<5;i++){
  const y=1.246+2.908*i
  lateral(-7.382,y,3.16,1.129,1.297,i%3?cristal:sombra)
  lateral(-7.383,y+.344,1.59,.481,.602,sombra)
  lateral(-7.388,y,-.613,1.231,1.238,i===4?0x735447:cristal)
  lateral(-6.681,y,6.654,.925,1.254,sombra)
  lateral(-7.313,y,-8.528,1.036,1.323,cristal)
  lateral(-7.311,y+.242,-10.782,.529,.678,sombra)
  if(d.detalle)lateral(7.016,y,-5.068,1.663,1.442,cristal)
 }
}
function torreParque(d){
 const b=planta(d,bloque)
 b(.291,7.022,-.728,13.383,15.883,32.789,ocre)
 b(.312,14.914,-.706,13.451,.193,32.968,0xd2c4af)
 b(.272,15.927,-11.315,5.787,2.061,4.97,azul)
 b(1.523,16.069,9.686,5.406,2.318,4.996,azul)
 for(const [u,v,w,y] of [[.272,-11.315,5.787,16.991],[1.523,9.686,5.406,17.228]]){
  b(u,y,v,w+.138,.151,5.121,0x526e90)
  if(d.detalle)d.perfiles(u,15.967,v+2.523,2.926,.841,.051,8,true,0x2f4766)
 }
 costado(d,b)
 // No se conoce el reparto del testero. Se conserva el fondo del mapa
 // sin extrapolar el nombre de las empresas registradas en la cuadra.
 for(const s of [-1,1]){
  b(s*5.522,7.003,16.227,3.511,15.746,1.811,s<0?rojo:ocre)
  b(s*5.522,14.926,16.229,3.599,.186,1.934,rojo)
  for(let j=1;j<5;j++){
   const y=1.246+2.908*j
   vano(d,b,s*5.556,y,17.166,1.707,1.494,j%3?cristal:sombra,pizarra)
   vano(d,b,s*1.932,y-.217,15.739,2.982,2.178,(j+s)%3?0x4b6770:sombra,hueso,3)
   b(s*1.878,y-1.342,16.359,3.803,.178,1.618,0xdbc9b7)
   b(s*1.886,y-.993,17.063,3.759,.561,.162,rojo)
   b(s*1.889,y-.383,17.081,3.761,.066,.082,pizarra)
   d.perfiles(s*1.886,y-.548,17.084,3.733,.316,.048,5,false,pizarra)
  }
 }
 b(0,14.843,16.395,7.702,.243,1.613,hueso)
 b(0,2.329,16.536,7.917,.245,2.061,hueso)
 vano(d,b,.033,.714,15.731,3.448,2.628,sombra,pizarra,3)
 for(const s of [-1,1]){
  vano(d,b,2.604*s,.845,15.741,1.516,2.351,cristal,pizarra)
  b(5.505*s,.651,17.173,2.916,2.633,.096,0x494443)
  d.perfiles(5.505*s,.639,17.241,2.833,2.519,.057,8,true,0x958f84)
  d.adoquin(5.511*s,23.111,3.588,12.211,0x9b9185)
 }
 d.adoquin(0,22.604,3.346,13.935,0xba9b83)
 for(const x of [-3.571,3.574]){
  b(x,.667,17.249,.265,3.218,.268,ladrillo)
  d.esfera(x,-.241,19.094,.688,.779,1.572,verde)
 }
 d.orientar()
}

function destino(o,u,v,U,V,h,ancho,pisos){
 const [x,z]=punto(o,u,v),[a,b]=punto(o,U,V),[X,Z]=o
 return {x,z,a:atan2(a-x,z-b),radio:137,ocultar:[[X,Z]],pisosJuego:pisos,alturaJuego:h,
  edificio:{x:X,z:Z,h,ancho,encuadre:.532}}
}
const fotos='https://micinmobiliaria.com/casa-venta-riomar-barranquilla/5047462'
export const rioComercio64=[
 {id:'riomar-trinitaria-64',n:'Casa de la trinitaria',dir:'Carrera 64 junto al 85-67 · Riomar',
  ...destino(casa,1.289,24.949,.557,10.59,3.583,13.516,1),elevacion:-.087,
  fuente:fotos,dibujar:casaFlores,
  alcance:'Frente, jardín y patio según galería de MIC · placa 85-85 probable, cubierta y dimensiones estimadas'},
 {id:'riomar-ladrillo-64',n:'Edificio de ladrillo frente al parque',dir:'Carrera 64 a la altura del 85-151 · Riomar',
  ...destino(bloque,-13.194,30.742,-3.312,15.362,17.304,15.041,5),elevacion:-.312,
  fuente:fotos,dibujar:torreParque,
  alcance:'Cinco plantas del mapa · costado y cubierta según dos vistas lejanas, fachada principal y nombre pendientes'}
]
for(const q of rioComercio64)q.edificio.nombre=q.n
