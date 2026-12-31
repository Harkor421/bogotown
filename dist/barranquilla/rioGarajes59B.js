// Casa con dos garajes, carrera 59B. Encuadre según la foto de Inurbanas
// 20529 en Slideprop. La atribución a esta planta es probable, sin placa
// visible. Referencias y límites de la identificación en rioGarajes59B.md.
const {sin,cos,hypot,atan2}=Math
const X=-1915.4,Z=-1667.1,A=-.913
const punto=(x,z)=>[X+cos(A)*x+sin(A)*z,Z-sin(A)*x+cos(A)*z]
const marfil=0xf2ebdd,pared=0xeee9df,ocre=0xcabcab,crema=0xe3dfd2,
 luz=0xf7f4ef,gris=0x625c59,grafito=0x4d4540,oscuro=0x322822,
 acero=0x928d85,cristal=0x656c6a,miel=0xb5a898

function porton(d,c,x,w){
 c(x,1.712,6.876,w+.054,2.31,.135,gris)
 c(x,1.695,6.941,w,2.231,.059,crema)
 for(let j=0;j<4;j++){
  const y=.861+.557*j
  c(x,y+.249,6.977,w,.021,.019,ocre)
  if(!d.detalle)continue
  for(let k=0;k<4;k++){
   const u=x+w*((k+.5)/4-.5)
   c(u,y,6.983,w*.219,.421,.041,0xd1c6b8)
   c(u,y,7.006,w*.211,.393,.018,luz)
   c(u,y,7.017,w*.194,.344,.018,crema)
   c(u,y-.028,7.029,w*.169,.267,.021,0xe9e1d6)
  }
 }
}
function fachada(d,c){
 // La caja de atrás sigue la altura de dos niveles del mapa. El ala
 // del garaje se corta antes del final para la terraza de la condensadora.
 c(-.038,2.854,-.811,13.022,6.772,13.689,pared)
 c(-3.158,1.195,6.401,6.747,3.258,.948,gris)
 c(2.206,1.247,6.059,4.23,3.331,.376,grafito)
 c(5.304,1.264,6.747,2.341,3.382,1.771,0xd3cdbd)
 porton(d,c,-4.976,2.703)
 porton(d,c,-1.631,2.648)
 c(-6.444,1.691,6.936,.233,2.31,.235,gris)
 c(-3.286,1.677,6.954,.544,2.305,.223,gris)
 c(-.042,1.681,6.916,.468,2.293,.211,gris)
 c(1.76,1.53,6.224,3.204,2.582,.088,0x574e48)
 c(1.942,1.579,6.287,1.198,2.023,.086,0x372e28)
 c(1.942,1.614,6.343,1.089,1.961,.052,0x594638)
 c(2.76,1.886,6.303,.445,1.384,.093,cristal)
 if(d.detalle){
  c(1.527,1.603,6.396,.039,.574,.043,miel)
  c(1.226,1.732,6.31,.068,.146,.036,crema)
  for(let j=0;j<6;j++)c(2.763,1.295+j*.242,6.364,.426,.024,.045,oscuro)
 }
 d.cieloRaso(-1.662,2.824,6.981,9.584,.169,1.525,0xeee0cd)
 c(-1.568,2.945,6.921,9.902,.12,1.648,marfil)
 c(-5.136,3.565,7.644,2.962,1.377,.206,marfil)
 c(-5.141,3.572,7.768,2.953,.014,.044,0xd5c8b9)
 c(-5.121,4.282,7.654,2.975,.089,.243,crema)
 c(-5.157,3.579,6.037,2.772,1.311,.196,crema)
 c(-.215,4.531,6.797,6.891,3.409,1.687,0xdacdb4)
 c(-3.562,5.108,6.957,.189,2.819,1.456,marfil)
 c(-1.676,6.385,7.106,3.974,.31,1.163,marfil)
 c(-3.571,6.461,5.179,.169,.454,2.776,pared)
 c(-.045,6.273,-.819,13.048,.084,13.753,0xd5cbb9)
 // Ventana tejida con tres paños oscuros.
 c(-.814,4.781,7.66,1.906,1.399,.073,oscuro)
 for(let j=0;j<3;j++){
  const x=-1.431+.621*j
  c(x,4.787,7.703,.567,1.308,.038,0x918678)
  if(!d.detalle)continue
  d.cristalClaro(x,4.791,7.73,.548,1.262,.013,cristal)
  for(let k=0;k<9;k++)c(x,4.22+.141*k,7.763,.553,.027,.035,0x503f32)
  for(let k=0;k<4;k++)c(x-.194+.131*k,4.775,7.782,.018,1.257,.033,oscuro)
 }
 // Las tres aletas descienden sobre la entrada y se repliegan hacia ella.
 c(3.876,4.487,6.726,1.824,3.276,1.514,oscuro)
 c(3.79,4.414,7.534,1.664,3.45,.067,0x32292b)
 c(5.554,4.494,6.676,1.792,3.128,1.578,gris)
 c(5.462,5.712,6.839,1.945,.818,1.918,marfil)
 c(5.469,4.429,7.457,1.638,1.521,.123,0x584536)
 c(5.441,3.428,7.714,1.949,.786,.727,gris)
 c(5.447,3.828,7.76,2.012,.091,.838,0x706960)
 for(let j=0;j<4;j++){
  const u=3.058+.526*j
  c(u,4.521,7.532,.167,3.341,.517,marfil)
  const n=d.detalle?12:4
  for(let k=0;k<n;k++)c(u,2.887-.676*(k+.5)/n,7.538-.716*(k+.5)/n,
   .166,.68/n+.017,.547+.563/n,crema)
 }
 // Nicho con equipo exterior, apoyos y línea de antena.
 c(-4.113,5.114,6.084,1.022,.917,.215,ocre)
 c(-4.256,4.763,6.259,.892,.698,.368,crema)
 c(-5.964,4.685,6.975,.048,1.912,.048,gris)
 if(d.detalle){
  for(let j=0;j<10;j++)c(4.73+.149*j,4.554,7.523,.039,1.376,.041,oscuro)
  for(const h of [4.21,4.92])c(5.456,h,7.536,1.578,.028,.019,oscuro)
  c(-4.252,4.766,6.441,.685,.555,.035,0xada798)
  for(let j=0;j<8;j++)c(-4.251,4.54+j*.063,6.473,.681,.022,.045,crema)
  d.viga(-5.964,5.541,6.975,-3.677,6.338,7.047,.011,gris)
  d.viga(-6.595,5.742,6.975,-5.964,5.541,6.975,.011,gris)
 }
 // Retornos y patio sin imagen. Las aberturas no se atribuyen a habitaciones.
 for(const y of [1.805,4.724]){
  for(const x of [-5.083,-1.477,2.013,5.163]){
   c(x,y,-7.688,1.472,1.324,.134,ocre)
   c(x,y,-7.768,1.366,1.208,.05,cristal)
   if(d.detalle)c(x,y,-7.81,.051,1.229,.036,oscuro)
  }
  for(const s of [-1,1])for(const v of [-4.585,-.369,3.386]){
   c(s*6.507-.037,y,v,.123,1.306,1.734,ocre)
   c(s*6.584-.037,y,v,.052,1.201,1.634,cristal)
   if(d.detalle)c(s*6.62-.037,y,v,.047,1.21,.049,grafito)
  }
 }
}

const retiro=x=>13.385-.0625*x
// Baldosa roja hasta el borde oblicuo de la reja. La altura local de
// la placa deja libre el suelo junto al garaje en ambos extremos.
function baldosa(T){
 const g=new T.BufferGeometry(),iz=-9.552,de=6.557,f=6.326
 g.setAttribute('position',new T.Float32BufferAttribute([iz,0,f,de,0,f,de,0,retiro(de),iz,0,retiro(iz)],3))
 const uv=[]
 for(const [x,z] of [[iz,f],[de,f],[de,retiro(de)],[iz,retiro(iz)]])uv.push((x-iz)/2.642,(z-f)/2.651)
 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex([0,3,1,1,3,2]);g.computeVertexNormals()
 const n=256,b=new Uint8Array(n*n*4)
 for(let i=0;i<n*n;i++){
  const u=i%n,v=i/n|0
  const c=5*cos(u*.033+v*.112)+8*sin((u>>6)*27+(v>>6)*5)+4*cos(i*921.8)
  b.set((u%64)<2||(v%64)<2?[207,164,135,255]:[176+c,81+c,52+c,255],4*i)
 }
 const map=new T.DataTexture(b,n,n)
 map.magFilter=T.LinearFilter;map.minFilter=T.LinearMipmapLinearFilter
 map.wrapS=T.RepeatWrapping;map.wrapT=T.RepeatWrapping
 map.generateMipmaps=true;map.anisotropy=4;map.colorSpace=T.SRGBColorSpace;map.needsUpdate=true
 return {geometria:g,map}
}

// Piezas claras de distinto tono alrededor del vano, según la foto
// de la Lonja. Una sola superficie con el hueco retirado del dibujo.
function piedra(T){
 const g=new T.BufferGeometry(),pos=[],uv=[],ix=[]
 const paño=(l,b,r,t)=>{
  const k=pos.length/3
  for(const [x,y] of [[l,b],[r,b],[r,t],[l,t]]){
   pos.push(x,y,7.649)
   uv.push(x/1.943,y/1.679)
  }
  ix.push(k,k+1,k+2,k,k+2,k+3)
 }
 paño(-3.501,3.019,2.971,4.066)
 paño(-3.501,5.503,2.971,6.155)
 paño(-3.501,4.066,-1.761,5.503)
 paño(.132,4.066,2.971,5.503)
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 g.setIndex(ix)
 g.computeVertexNormals()
 const n=256,b=new Uint8Array(n*n*4)
 for(let j=0;j<n;j++)for(let i=0;i<n;i++){
  const x=(i+32*(j>>5))%256,y=j%32
  const veta=4*cos(.067*x+.11*j)+2*sin(.124*x-.24*j)
  const bloque=8*cos((j>>5)*2.315+(x>>6)*1.85)
  const c=bloque+veta+7*sin(2.127*i+9.372*j)+(y===0||x%64===0?-23:y===31?8:0)
  b.set([218+c,204+c,179+c,255],4*(j*n+i))
 }
 const map=new T.DataTexture(b,n,n)
 map.magFilter=T.LinearFilter;map.minFilter=T.LinearMipmapLinearFilter
 map.wrapS=map.wrapT=T.RepeatWrapping
 map.generateMipmaps=true;map.anisotropy=4;map.colorSpace=T.SRGBColorSpace;map.needsUpdate=true
 return {geometria:g,map}
}

// Paño ciego al pie de la cerca, alcorque y arbolito de tronco dividido
// en la acera. El ancho disponible decrece al girar la carrera hacia la 90.
function andén(d,c){
 const a=atan2(.0625,1)
 for(const [x,l] of [[7.844,2.877],[10.781,2.956]]){
  c(x,.551,retiro(x),l,.671,.183,pared,a)
  c(x,.897,retiro(x),l+.024,.062,.243,crema,a)
 }
 d.adoquin(-.193,14.774,5.286,2.287,0xccc5b2)
 d.adoquin(4.465,14.403,4.009,1.973,0xc9c2b1)
 d.adoquin(9.162,13.526,5.307,1.031,0xc17b65)
 const u=10.349,v=13.407
 c(u,.392,v,.912,.058,.747,0x745846)
 d.tronco(u,1.012,v,.078,.052,1.266,0x735340)
 for(const [j,x,h,z] of [[0,-.604,2.506,.18],[1,.112,2.713,-.147],[2,.595,2.242,-.024]]){
  d.viga(u,.899,v,u+x,h,v+z,.047,0x795942)
  d.esfera(u+x,h,v+z,.761,.622,.613,j===0?0x456129:0x688444)
  if(d.detalle)for(let k=0;k<6;k++){
   const b=k*2.393+j
   d.esfera(u+x+.516*cos(b),h+.266*sin(5*b),v+z+.353*sin(b),.437,.426,.328,k%2?0x4a682c:0x76924f)
  }
 }
 d.arbol(7.575,7.643,5.719,'palma')
}
function patio(d,c){
 d.superficie(0,.586,0,'Casa de los garajes · baldosas del patio',baldosa)
 for(let j=0;j<28;j++){
  const u=-9.262+j*.575
  c(u,.256,(6.31+retiro(u))*.5,.576,.622,retiro(u)-6.309,0xaa543e)
 }
 c(9.394,.178,8.898,5.753,.51,7.121,0x8d9949)
 c(6.587,.453,9.868,.109,.302,6.139,0xe0c8b1)
 if(d.detalle)d.estacionado(3.137,9.948,-3.016,0xf6f6f3,.591,true,.982)
 // Portones de barrotes blancos. La hoja del acceso lleva dos ranuras
 // en el cabezal, como se ve a la derecha en la fotografía de Inurbanas.
 const a=atan2(.0625,1)
 for(const [i,j] of [[-9.559,-6.766],[-6.766,-3.244],[-3.244,.316],[.316,1.497],[1.497,6.393],[6.393,9.295],[9.295,12.296]]){
  const u=(i+j)*.5,w=hypot(j-i,retiro(j)-retiro(i)),v=retiro(u)
  for(const y of [.707,2.433,2.562,2.69])c(u,y,v,w,.092,.083,crema,a)
  const n=Math.ceil(w/(d.detalle?.146:.259))
  for(let k=0;k<n;k++){
   const x=i+(k+.5)*(j-i)/n
   c(x,1.564,retiro(x),d.detalle?.033:.044,1.724,.053,pared,a)
  }
  c(i,1.604,retiro(i),.112,2.391,.153,luz,a)
  if(d.detalle){
   for(const y of [.844,2.311])c(i,y,retiro(i)+.071,.198,.119,.038,acero,a)
  }
 }
 c(12.305,1.517,retiro(12.305),.152,2.491,.152,luz)
 c(12.295,.676,8.975,.166,.531,7.291,pared)
 for(let i=0;i<33;i++)c(12.287,1.364,5.489+i*.22,.052,1.121,.052,luz)
 c(12.29,1.934,8.997,.086,.071,7.194,crema)
 for(let i=0;i<19;i++){
  const x=6.931+.263*i
  d.esfera(x,.599,11.975,.274,.265+.065*cos(i),.311,i%2?0x687534:0x74813d)
 }
 d.arbol(9.522,9.677,6.803,'arbol')
 if(d.detalle){
  d.viga(9.475,2.532,9.657,8.152,4.576,9.663,.104,0x786144)
  d.viga(9.559,3.106,9.677,10.819,5.302,9.061,.093,0x745938)
  for(let i=0;i<7;i++)d.mata(7.389+.542*i,.472,11.47,.467+.076*cos(2*i),2.11*i,0x697937)
 }
}

function casa(d){
 d.orientar(X,Z,A)
 const c=(x,y,z,w,h,f,t,a=0)=>d.caja(x,y,z,w,h,f,a,t)
 fachada(d,c)
 if(d.detalle)d.superficie(0,0,0,'Piedra de la casa de los garajes',piedra)
 patio(d,c)
 andén(d,c)
 d.orientar()
}
function vista(vista,nombre,u,h,v,a,e,campo){
 const [x,z]=punto(u,v)
 return {vista,nombre,origen:[X,Z],ojo:[x,h,z],rumbo:a-A,inclinacion:e,campo}
}
const [x,z]=punto(-.822,20.281),[a,b]=punto(-.431,7.427)
const limite=(x,r)=>punto(x,retiro(x)+r)
export const rioGarajes59B=[{
 id:'riomar-garajes-59b',n:'Casa de los dos garajes',dir:'Carrera 59B cerca del #90-40 · Altos de Riomar',
 x,z,a:atan2(a-x,z-b),elevacion:-.154,radio:149,ocultar:[[X,Z]],dibujar:casa,
 alturaJuego:6.24,pisosJuego:2,alto:6.688,
 solidos:[[...limite(-9.604,-.144),...limite(12.35,-.144),...limite(12.35,.141),...limite(-9.604,.141)],
  [...punto(12.192,5.308),...punto(12.408,5.308),...punto(12.408,12.659),...punto(12.192,12.659)]],
 altosSolidos:[2.393,1.759],edificio:{x:X,z:Z,h:6.24,ancho:13.12,nombre:'Casa de los dos garajes',encuadre:.459},
 fuente:'https://colombia.slideprop.com/venta/casa/atlantico/barranquilla/id-4195993.php',
 alcance:'Dos garajes, aletas verticales, ventana y patio según el aviso 20529 y la foto de la Lonja de 2019. Ubicación probable por la dirección del distrito y las dos plantas del mapa. Laterales y fondo estimados.',
 perspectivas:[
  vista('patio','Patio de baldosa roja',-6.936,2.135,13.181,.91252,-.06817,68.18),
  vista('garajes','Dos puertas',-1.559,2.112,12.945,-.227,-.148,54.2),
  vista('aletas','Ventana y aletas',4.53,3.685,12.519,-.462,-.105,57),
  vista('reja','Frente de la carrera 59B',6.81,3.141,20.096,-.416,-.059,53),
  {...vista('acera','Desde la otra acera en 2019',11.814,1.922,24.896,-.441893,-.082917,34.582),encuadre:.41129}
 ]
}]
