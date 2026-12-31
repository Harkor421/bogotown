// Carrera 64 entre 91 y 94. +Z local apunta a la calle, +X a Trivento.
// Atribuciones y límites de las dos vistas en norte/rioBerlin.md.
const {atan2,sin,cos}=Math
const berlin=[-1982.7,-1870.1,-.675],central=[-1963.1,-1859,-.74],patio=[-1953.7,-1840.6,-.861]
const sombra=0x3d4244,vidrio=0x4b5a61,gris=0x848787,metal=0xbfc5c4,
 cal=0xf3f0e5,ocre=0xb3a28b,rosa=0xce8d82,beige=0xd9ccb0,verde=0x4c6c41
const s3='https://s3-us-west-2.amazonaws.com/pictures.domus.la/inmobiliaria_234/7653_'
const foto=s3+'4_1780601606.jpg',fotoPatio=s3+'14_1780601610.jpg'
const punto=([x,z,a],u,v)=>[x+u*cos(a)+v*sin(a),z-u*sin(a)+v*cos(a)]
function taller(d,p){
 d.orientar(...p)
 const b=(x,y,z,w,h,f,c,a=0)=>d.caja(x,y,z,w,h,f,a,c)
 function vano(x,y,z,w,h,n=2,c=vidrio){
  b(x,y,z,w,h,.096,c)
  if(!d.detalle)return
  for(let j=0;j<=n;j++)b(x+w*(j/n-.5),y,z+.074,.037,h,.057,metal)
  for(const k of [-1,1])b(x,y+k*h/2,z+.079,w+.088,.053,.059,metal)
 }
 function seto(x,y,z,w){
  b(x,y-.518,z,w+.296,.762,.784,ocre)
  const n=Math.ceil(w*(d.detalle?2.51:.953))
  for(let j=0;j<n;j++)d.esfera(x+w*((j+.5)/n-.5),y+.062*cos(j*17),z,.679*w/n,.303,.341,j%3?verde:0x778e43)
 }
 return {b,vano,seto}
}

function dibujaBerlin(d){
 const {b,vano,seto}=taller(d,berlin)
 const humo=0x514847,calcita=0xe6b7a0
 b(0,5.551,0,16.796,13.858,22.632,0xbfa68e)
 b(0,12.471,.023,16.961,.183,22.76,humo)
 // En el ángulo de la piscina se distinguen los paños verticales rosados,
 // los huecos profundos y una medianera color arena. La base queda entre árboles.
 for(const [x,w,t] of [[-7.826,1.031,calcita],[-4.149,1.697,rosa],[4.986,2.268,rosa],[7.559,1.394,calcita]]){
  b(x,6.12,11.437,w,12.881,.368,t)
 }
 for(const z of [5.411,-6.864])b(8.443,6.17,z,.263,12.657,1.799,rosa)
 for(let j=0;j<4;j++){
  const y=.56+3.12*j
  for(const x of [-6.26,-2.398,.127,2.762]){
   if(!j&&Math.abs(x)<3)continue
   vano(x,y+1.524,11.373,x<0?1.179:1.038,1.783,2,sombra)
   b(x,y+.563,11.451,1.45,.127,.237,ocre)
  }
  for(const z of [9.056,6.234,1.924,-1.39,-4.406,-9.299]){
   b(8.465,y+1.386,z,.133,1.607,1.321,vidrio)
   if(d.detalle)b(8.556,y+1.376,z,.061,1.591,.056,gris)
  }
  for(const z of [7.892,2.468,-2.82,-8.221])b(-8.429,y+1.444,z,.132,1.266,1.745,vidrio)
  for(const x of [-5.827,-2.24,2.241,5.826])b(x,y+1.452,-11.39,1.737,1.482,.124,sombra)
 }
 // Cubierta y acceso estimados. Sin número o nombre pintado que la vista no permite leer.
 b(-1.917,13.033,-4.317,5.327,1.129,4.721,ocre)
 b(4.42,12.667,-.11,2.712,.254,21.664,cal)
 b(.104,1.863,11.579,6.942,2.792,.636,humo)
 vano(.057,1.915,11.971,3.214,2.353,4,sombra)
 b(.13,3.265,12.46,7.711,.259,2.534,cal)
 for(const x of [-3.297,3.442])b(x,1.787,13.12,.318,2.872,.387,calcita)
 b(.108,.298,12.971,6.656,.874,3.271,beige)
 d.adoquin(.087,18.243,3.721,8.734,0xc9b093)
 seto(-5.963,1.129,16.154,4.285)
 seto(6.309,1.144,16.152,3.715)
 for(const x of [-7.072,5.58])d.arbol(x,18.907,x<0?6.633:8.019,x<0?'arbol':'palma')
 d.orientar()
}

function dibujaCentral(d){
 const {b,vano,seto}=taller(d,central)
 // La cámara desde la piscina recorta el pórtico blanco en el borde derecho.
 // El edificio del fondo se mantiene con la cota provisional del mapa.
 b(.014,2.439,-.023,20.127,7.122,17.019,0xdcc8b7)
 b(0,6.041,-.017,20.308,.124,17.312,cal)
 for(const y of [1.889,4.527]){
  for(const x of [-8.478,-5.283,-1.766,1.722,5.24,8.45]){
   if(y<2&&Math.abs(x)<2)continue
   vano(x,y,8.546,1.622,1.282)
   b(x,y-.712,8.69,1.831,.113,.411,cal)
  }
  for(const z of [-6.673,-2.334,2.021,6.29]){
   for(const k of [-1,1])b(k*10.106,y,z,.134,1.317,1.543,vidrio)
  }
  for(const x of [-6.678,-2.217,2.217,6.678])b(x,y,-8.593,2.138,1.273,.155,gris)
 }
 vano(.011,1.63,8.637,2.879,2.479,3,sombra)
 b(.01,2.974,9.321,3.427,.181,1.762,cal)
 // Tres líneas independientes de hueco, hoja y pilastra. La longitud del patio
 // y el número de portones completos son hipótesis.
 const z=21.941
 b(.739,3.782,z-.231,10.187,.733,.827,cal)
 b(.739,4.174,z-.175,10.266,.113,.948,0xdbdcd5)
 for(const x of [-4.133,-.882,2.357,5.587]){
  b(x,2.247,z,.323,2.673,.474,cal)
  b(x,1.126,z,.41,.371,.481,gris)
 }
 for(const x of [-2.516,.736,3.966]){
  b(x,2.213,z-.185,3.013,2.409,.126,0x645f59)
  if(d.detalle)for(let i=0;i<11;i++)b(x+.264*(i-5),2.213,z-.088,.033,2.346,.066,sombra)
 }
 d.adoquin(.795,24.099,10.128,4.379,0xce9d89)
 d.adoquin(.796,15.157,9.894,12.476,0xcabbb1)
 seto(-7.294,1.647,20.688,4.359)
 d.arbol(-7.197,18.872,6.513,'palma')
 d.orientar()
}

function dibujaPatio(d){
 const {b,vano,seto}=taller(d,patio)
 const perla=0xddd0b4,piel=0xb2a584
 // Dos alas con la embocadura de 4,75 m dibujada en planta. Se ve una
 // sucesión de bandas de vidrio y paños ciegos desde la terraza contigua.
 b(.041,5.584,-3.916,15.455,13.792,15.019,perla)
 b(-4.956,5.567,7.304,5.665,13.741,7.591,perla)
 b(5.186,5.557,7.529,4.888,13.731,7.889,perla)
 b(.052,12.509,-3.851,15.599,.18,15.259,piel)
 b(-4.936,12.51,7.381,5.753,.17,7.712,piel)
 b(5.212,12.517,7.548,5.027,.174,7.952,piel)
 for(let i=0;i<4;i++){
  const y=.518+i*3.09
  vano(-4.799,y+1.563,11.156,3.375,1.927,4)
  b(-4.762,y+.576,11.443,3.743,.468,.556,beige)
  vano(4.821,y+1.596,11.525,3.307,1.926,5)
  b(4.815,y+.581,11.828,3.63,.472,.644,beige)
  for(const x of [-1.637,1.921])vano(x,y+1.272,3.649,.77,1.165,1,sombra)
  for(const z of [9.729,6.407,-1.681,-4.775,-9.902]){
   b(-7.795,y+1.547,z,.126,1.326,1.606,vidrio)
   if(z<6)b(7.778,y+1.651,z,.127,1.452,1.665,vidrio)
  }
  b(7.752,y+1.553,7.554,.133,1.964,5.784,vidrio)
  b(7.791,y+.527,7.589,.197,.484,5.935,beige)
  if(d.detalle)for(let j=0;j<7;j++)b(7.858,y+1.569,4.694+j*.954,.088,1.934,.054,metal)
  for(const x of [-5.382,-1.336,1.499,5.386])b(x,y+1.431,-11.472,1.73,1.341,.154,sombra)
 }
 b(4.69,13.728,7.626,4.015,2.337,4.726,perla)
 b(4.681,14.924,7.619,4.171,.118,4.911,piel)
 b(-4.738,13.024,6.129,3.516,.939,4.234,beige)
 vano(.294,1.733,3.797,2.259,2.461,2)
 b(.294,3.248,5.078,3.062,.166,3.064,cal)
 d.adoquin(.257,12.245,2.511,15.792,0xb89986)
 for(const x of [-5.006,5.312])seto(x,1.362,14.897,4.11)
 d.arbol(-6.922,16.174,9.831,'arbol')
 d.orientar()
}

function sitio(id,n,dir,p,h,w,pisosJuego,dibujar,desde,visita,fuente,alcance,muro){
 const [X,Z,A]=p,[u,v,g,elevacion]=desde,[x,z]=punto(p,u,v)
 const [vista,nombre,i,y,j,m,b,inclinacion,campo]=visita,[cx,cz]=punto(p,i,j)
 const q={id:'riomar-'+id,n,dir:dir+' · Altos de Riomar',pisosJuego,
  x,z,a:g-A,elevacion,radio:128,ocultar:[[X,Z]],dibujar,fuente,alturaJuego:h,alcance,
  edificio:{x:X,z:Z,h,ancho:w,nombre:n,encuadre:.463},
  perspectivas:[{vista,nombre,origen:[X,Z],ojo:[cx,y,cz],rumbo:atan2(m-i,j-b)-A,inclinacion,campo}]}
 if(muro){
  const [a,b,c,e,h]=muro
  q.solidos=[[...punto(p,a,c),...punto(p,b,c),...punto(p,b,e),...punto(p,a,e)]]
  q.altosSolidos=[h]
 }
 return q
}

export const rioBerlin=[
 sitio('berlin-64','Edificio Berlín','Carrera 64 #91-154',berlin,12.48,17.11,4,dibujaBerlin,
  [-.612,22.934,.051,-.319],['esquina','Costado hacia la 91',17.28,9.491,21.115,2.228,9.517,.116,59],
  foto,'Cuatro plantas según la dirección. Paños rosados visibles a distancia. Puerta, laterales y cubierta estimados.'),
 sitio('cittanova','Posible Edificio Cittanova','Carrera 64, cerca del #91-134',central,6,20.33,0,dibujaCentral,
  [-6.768,26.666,.759,-.136],['portones','Portones desde el andén',-2.29,4.138,26.332,2.534,21.846,.215,59],
  fotoPatio,'Atribución probable. Solo la franja de portones se distingue en la foto. Se mantiene la altura provisional.',[-4.359,5.843,21.462,22.213,4.221]),
 sitio('patio-64','Edificio de las dos alas','Carrera 64 entre calles 91 y 94',patio,12.48,15.66,4,dibujaPatio,
  [1.32,20.245,-.098,-.327],['alas','Dos alas hacia Trivento',13.807,10.007,17.537,3.124,8.244,.116,62],
  foto,'Bandas de vidrio y paños claros, probables por perspectiva. Cuatro niveles estimados. Acceso y placa sin confirmar.')
]
