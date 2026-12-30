// Carrera 49D de Villa Santos. Las cubiertas y la casa de referencia
// tienen alcances distintos. Fotos y comprobaciones en norte/villaPatios49D.md.
// Plantas de OpenStreetMap, © colaboradores de OpenStreetMap.
const {cos,sin,atan2,PI}=Math
const tejas=[-3989.1,-1232.2,-.4418],canal=[-3963.9,-1220.6,-.4418]
const acceso=[-3921.4,-1207.3,-.4834-PI/2]
const blanco=0xf7f5ee,cal=0xebe9e1,arena=0xe2d8bd,vidrio=0x57727a,gris=0x928d85,
 metal=0xb9bdb9,sombra=0x353b40,madera=0x995c37,aceroOscuro=0x3d3934,barro=0xc66b49,verde=0x4a683d
const foto='https://cdn2.infocasas.com.uy/repo/img/69cbd11281ee8_infocdn__2dd80556-ddb0-4c7d-aa9d-76ab73c17e24.jpeg'
const anuncio='https://imnobi.com/propiedades/venta/casa/barranquilla/casa-4-habitaciones-villa-santos-barranquilla-e56d8e4d'

function casa(d,base){
 d.orientar(...base)
 const b=(x,y,z,w,h,f,c)=>d.caja(x,y,z,w,h,f,0,c)
 function ventana(x,y,z,w,h,s=1,color=vidrio){
  b(x,y,z,w+.159,h+.153,.092,blanco)
  d.cristalClaro(x,y,z+s*.073,w,h,.071,color)
  b(x,y-.5*h-.09,z+s*.071,w+.222,.095,.211,metal)
  if(!d.detalle)return
  b(x,y,z+s*.125,.054,h,.043,blanco)
  b(x,y+.171*h,z+s*.126,w,.052,.044,blanco)
  if(w>2)for(const k of [-1,1])b(x+w*.25*k,y,z+s*.124,.048,h,.046,blanco)
 }
 function maceta(x,y,z,h){
  d.tronco(x,y+.18*h,z,.216*h,.149*h,.369*h,0x714837)
  for(let i=0;i<4;i++)d.mata(x,y+.341*h,z,h*(i%2 ? .81 : .61),i*1.57,i%2?verde:0x709055)
 }
 return {b,ventana,maceta}
}

// Hileras de teja y dos cuerpos bajo la cumbrera. El paño hacia
// la carrera queda oculto por los árboles en la toma de La Ría.
function tejados(d){
 const {b,ventana,maceta}=casa(d,tejas)
 b(0,2.562,0,8.758,7.097,25.82,arena)
 b(0,3.35,0,8.89,.201,26.07,blanco)
 b(0,6.129,0,8.875,.184,26.083,cal)
 d.tejado(0,6.192,-7.493,9.145,1.371,11.482,0xb85941)
 d.tejado(0,6.163,3.806,9.084,1.503,11.251,barro)
 d.tejado(0,6.129,11.237,9.047,.586,3.896,0xb95b40)
 for(const z of [-1.769,9.414])b(0,6.241,z,9.118,.239,.164,0xb59c87)
 for(const s of [-1,1]){
  ventana(s*2.112,4.816,-12.947,2.617,1.412,-1)
  ventana(s*2.278,4.8,12.947,1.738,1.171,1,s>0?vidrio:sombra)
  ventana(s*2.158,1.93,12.947,2.497,1.502)
  b(s*4.418,3.154,9.415,.102,6.228,.11,gris)
  for(let j=0;j<4;j++){
   const v=(j-1.5)*6.128
   b(s*4.39,4.874,v,.137,1.244,1.903,j===2?0x70838b:vidrio)
   if(j!==1)b(s*4.393,1.858,v,.137,1.239,1.903,sombra)
   if(!d.detalle)continue
   b(s*4.481,4.847,v,.06,1.324,.078,blanco)
   b(s*4.443,4.171,v,.191,.125,2.09,cal)
   if(j!==1)d.verja(s*4.486,1.856,v,1.898,1.255,.061,PI/2,metal)
  }
 }
 b(0,3.166,-13.376,8.928,.213,1.26,cal)
 b(-2.512,1.619,-12.982,1.784,2.588,.162,0x644937)
 b(1.33,1.6,-12.981,4.983,2.551,.169,sombra)
 d.verja(1.33,1.638,-13.125,4.824,2.476,.083,0,metal)
 for(const s of [-1,1]){
  b(1.33+s*2.51,1.312,-13.162,.263,3.44,.467,cal)
  b(1.33,1.636+s*1.111,-13.125,4.844,.096,.096,metal)
 }
 if(d.detalle){
  for(let j=0;j<9;j++)b(-2.506,.636+j*.246,-13.096,1.658,.21,.071,0x89553f)
  b(-1.884,1.645,-13.161,.058,.502,.069,metal)
  b(-3.855,.022,-13.548,.721,.751,.647,arena)
  maceta(-3.832,.393,-13.566,1.152)
  d.adoquin(1.329,-14.26,4.911,2.575,0xc8bba7)
 }
 d.orientar()
}

// Un solo nivel según pisos_bajos. Se conserva el pequeño quiebre del
// costado oeste. La cubierta tiene paños de diferente tono junto a la calle.
function paños(d){
 const {b,ventana,maceta}=casa(d,canal)
 b(.521,1.212,.02,12.183,4.363,25.334,cal)
 b(-6.096,1.209,-9.47,1.162,4.362,6.479,cal)
 b(.521,3.431,.031,12.499,.213,25.553,blanco)
 b(-6.095,3.44,-9.46,1.186,.222,6.61,blanco)
 d.tejado(-.046,3.512,-9.438,13.34,1.364,6.885,0x978875)
 d.tejado(.516,3.537,-2.94,12.571,1.141,6.785,0x797572)
 d.tejado(.508,3.531,6.529,12.454,1.017,12.401,0xa39e96)
 // Se distinguen una sección teja y una franja oscura a su lado.
 for(const [x,w,t] of [[-3.524,4.128,0xad503b],[.417,3.582,0x4d5053]]){
  d.planta('patio49d-'+t,x,3.601,.387,0,1,c=>{
   const n=d.detalle?22:8
   for(let i=0;i<n;i++){
    const alto=.105+(i+.5)*1.125/n
    c(0,(alto-.11)*.5,-(i+.5)*3.33/n,w,alto+.11,3.346/n,t)
   }
  })
 }
 for(const s of [-1,1]){
  ventana(.518+s*3.826,1.795,12.722,2.903,1.459)
  for(const z of [-2.287,3.514,8.773]){
   const x=.521+s*6.13
   b(x,2.251,z,.087,.924,2.106,vidrio)
   if(d.detalle){
    d.verja(x+s*.077,2.251,z,2.111,.941,.063,PI/2,metal)
    b(x+s*.014,1.732,z,.193,.092,2.235,blanco)
   }
  }
 }
 b(-3.845,1.594,-12.716,4.351,2.49,.112,sombra)
 d.perfiles(-3.845,1.597,-12.813,4.254,2.342,.072,8,true,metal)
 b(.063,1.652,-12.719,1.431,2.546,.144,0x7e5540)
 ventana(3.92,1.934,-12.702,3.291,1.303,-1)
 b(2.081,3.016,-13.172,8.334,.227,1.268,blanco)
 b(3.858,.205,-13.205,4.363,.72,.801,0xb6a887)
 for(let i=0;i<6;i++)d.mata(2.081+i*.704,.568,-13.184,.851,.26+i*2.003,i%2?verde:0x6a832f)
 if(d.detalle){
  d.verja(3.92,1.935,-12.861,3.293,1.316,.064,0,blanco)
  d.adoquin(-3.845,-13.941,4.55,2.442,0xc9c1b4)
  b(-1.104,.144,-13.201,.666,.643,.656,arena)
  maceta(-1.104,.465,-13.197,.959)
 }
 d.orientar()
}

// La posición de esta casa dentro del conjunto es orientativa. Fotos
// de la galería 193673570, vivienda de 145 m², no una identificación de unidad.
function vivienda(d){
 const {b,ventana,maceta}=casa(d,acceso)
 // Dos plantas y el retranqueo del lateral del acceso.
 b(-1.678,2.432,-.021,8.322,7.097,12.775,cal)
 b(4.061,2.414,-.622,3.224,7.07,11.529,cal)
 b(.011,2.437,-4.611,15.09,7.076,3.574,blanco)
 b(.021,2.968,-4.614,15.293,.152,3.769,cal)
 b(-6.661,2.411,-2.341,1.713,7.048,1.091,blanco)
 b(-1.678,6.04,-.021,8.45,.219,12.883,blanco)
 b(4.051,6.017,-.621,3.346,.22,11.642,blanco)
 b(.049,6.117,-4.61,15.24,.309,3.685,blanco)
 for(const x of [-5.675,-1.618,2.887,6.13])for(let j=0;j<2;j++)
  ventana(x,1.476+j*3.008,-6.428,2.277,1.315,-1)
 for(const s of [-1,1])for(let i=0;i<2;i++){
  const y=1.315+3.053*i
  for(const z of [-.156,3.311]){
   const x=s<0?-5.866:5.707
   b(x,y,z,.108,1.215,1.928,vidrio)
   if(d.detalle)b(x+s*.081,y,z,.078,1.213,.061,blanco)
  }
  if(s>0)ventana(4.074,y,5.208,1.875,1.281)
  ventana(s*6.631,y,s<0?-1.729:-2.759,1.193,1.428)
 }
 // Imagen 17. Porche con luz de techo, paño de ladrillo y puerta
 // de bandas blancas. Un muro bajo separa las losetas del jardín.
 d.bajoMarquesina(.228,1.27,6.447,4.454,3.012,.124,0xb6704e)
 b(.265,2.948,7.613,4.572,.318,2.821,blanco)
 d.cieloRaso(.265,2.782,7.631,4.452,.035,2.736,cal)
 d.tronco(-.483,2.739,7.562,.174,.16,.088,sombra)
 d.esfera(-.482,2.692,7.562,.145,.071,.145,0xf6dfb5)
 b(-1.147,1.118,6.536,1.141,2.336,.115,blanco)
 b(-1.147,1.116,6.614,.951,2.142,.051,sombra)
 for(const [x,y,w,h] of [[-.361,-.053,.067,1.732],[-.179,.044,.067,1.45],[.007,.004,.064,1.227],[.19,-.131,.064,1.482],
  [.371,.018,.063,1.737],[-.029,.843,.714,.071],[.057,.673,.573,.069],[.163,.511,.371,.069],
  [-.216,-.621,.496,.072],[-.126,-.777,.612,.074],[.023,-.938,.707,.068]])
  b(-1.147+x,1.116+y,6.651,w,h,.055,blanco)
 b(.281,-.286,7.842,4.451,.563,3.176,0xbd926d)
 if(d.detalle){
  d.planta('patio49d-juntas',.232,1.276,6.508,0,1,c=>{
   for(let j=0;j<24;j++){
    c(0,(j-12)*.126,0,4.419,.009,.012,0x96573d)
    for(let i=0;i<13;i++)c(-2.148+i*.343+(j%2)*.151,(j-11.5)*.126,0,.009,.122,.012,0x96573d)
   }
  })
  d.planta('patio49d-baldosas',.282,.005,7.838,0,1,c=>{
   for(let j=0;j<9;j++)for(let i=0;i<13;i++)
    c((i-6)*.336,0,(j-4)*.348,.324,.031,.337,(i+3*j)%5?0xdab185:0xd2a677)
  })
  b(-1.148,2.499,6.538,.348,.336,.066,0x5f3930)
  b(-1.148,2.499,6.579,.299,.289,.028,cal)
  b(-.817,1.126,6.724,.063,.188,.066,aceroOscuro)
 }
 ventana(-3.915,1.571,6.411,2.543,1.542,1,0x475d67)
 b(-3.938,-.222,7.979,3.751,.855,3.019,blanco)
 b(-3.951,.201,7.952,3.591,.072,2.858,0x658443)
 if(d.detalle){
  // Banca gris delante de la palma y macetas bajo la ventana.
  b(-3.633,.689,7.918,1.33,.099,.583,0x646967)
  b(-3.636,.938,7.67,1.344,.498,.092,0x666c6c)
  for(const s of [-1,1])for(const v of [7.698,8.102])b(-3.633+s*.531,.447,v,.1,.493,.09,0x464c4d)
  for(const u of [-4.82,-3.851,-3.123])maceta(u,.745,6.618,.406)
  for(const x of [-5.382,-2.417]){
   d.viga(x,2.643,6.704,x,2.251,6.704,.016,sombra)
   maceta(x,2.046,6.706,.553)
  }
 }
 d.arbol(-4.965,8.389,5.761,'palma')
 for(let j=0;j<6;j++)d.mata(-5.469+j*.582,.235,9.02,j%2 ? .61 : .893,j*1.713,j%2?0x527437:0xb2b735)

 // Imagen 16. Balcón con celosía, tapete verde y hojas corredizas.
 b(-3.842,3.034,7.017,3.838,.194,1.462,blanco)
 b(-3.824,3.135,7.074,3.736,.031,1.23,0x486337)
 b(-3.856,3.512,7.686,3.837,.778,.15,0xb87356)
 b(-3.854,3.953,7.683,3.924,.104,.198,cal)
 b(-3.826,5.684,7.052,3.944,.241,1.621,blanco)
 ventana(-3.865,4.288,6.418,2.771,2.19,1,0x4e5659)
 ventana(.16,4.344,6.417,2.716,1.491)
 if(d.detalle){
  for(let j=0;j<9;j++)b(-5.695,3.854+j*.184,7.04,.089,.093,1.157,cal)
  for(const [u,h] of [[-5.254,3.153],[-5.069,3.663],[-5.263,4.275]])maceta(u,h,7.168,.632)
  for(const u of [-4.858,-3.416])d.viga(u,5.463,6.541,u+.362,5.244,7.244,.039,madera)
  for(const s of [-1,1])d.viga(-3.865,5.567,6.567,-3.865+s*1.457,5.296,6.567,.046,blanco)
  for(let i=0;i<3;i++){
   const v=6.757+i*.345
   b(-4.113,5.547,v,2.568,.054,.058,madera)
   d.viga(-5.098+i*.424,5.532,v,-4.813+i*.392,5.313,v+.073,.023,verde)
  }
 }
 // Imágenes 11 y 12. El anuncio sitúa un nivel parcial y una terraza
 // sobre la segunda planta. La distribución exacta de la azotea es estimada.
 b(-1.655,7.381,-2.002,6.933,2.541,5.758,cal)
 b(-1.648,8.727,-2.008,7.093,.166,5.945,blanco)
 ventana(-2.951,7.5,.923,2.222,1.333)
 b(.086,7.331,.957,1.168,2.347,.12,vidrio)
 b(-1.687,6.425,4.166,6.779,.572,.139,cal)
 for(const x of [-5.012,1.624]){
  b(x,6.424,2.516,.151,.565,3.377,cal)
  for(const v of [1.042,4.182])b(x,7.422,v,.084,2.642,.097,sombra)
  for(let i=0;i<6;i++)b(x,6.798+i*.21,2.498,.052,.115,3.195,madera)
 }
 for(let i=0;i<6;i++)b(-1.638,6.797+i*.21,4.192,6.671,.116,.054,madera)
 b(-1.685,8.641,2.518,6.86,.113,3.513,0xbfc8c3)
 b(.002,8.546,2.522,3.408,.086,3.484,0xccad77)
 if(d.detalle){
  b(-4.405,6.627,1.428,.767,.608,.392,blanco)
  d.verja(-4.406,6.636,1.637,.724,.527,.054,0,metal)
  for(const x of [-4.468,-3.914,1.214])maceta(x,6.198,3.504,.814)
 }
 d.orientar()
}

function vista(id,n,dir,base,u,v,pisosJuego,alturaJuego,dibujar,alcance,fuente=foto){
 const [X,Z,A]=base,x=X+u*cos(A)+v*sin(A),z=Z-u*sin(A)+v*cos(A)
 return {id,n,dir,x,z,a:atan2(X-x,z-Z),elevacion:-.228,radio:108,
  ocultar:[[X,Z]],fuente,alcance,pisosJuego,alturaJuego,dibujar}
}
export const villaPatios49D=[
 vista('villa-49d-tejas','Cubiertas de teja en la 49D','Carrera 49D · entre las calles 102 y 106',
  tejas,-3.819,-21.442,2,7.666,tejados,'Tejas según panorámica · frente, puertas y alturas estimados'),
 vista('villa-49d-vertientes','Casa de cubiertas escalonadas','Carrera 49D · entre las calles 102 y 106',
  canal,4.081,-19.82,1,4.876,paños,'Cubierta parcial por posición · contorno, tonos y distribución aproximados'),
 vista('villa-49d-85','Vivienda de referencia del conjunto de la 49D','Carrera 49D #102-85',
  acceso,-.991,15.985,3,8.81,vivienda,'Porche, balcón y terraza del aviso · posición de la casa y tercer nivel aproximados',anuncio)
]
