import {villaPatio85} from './villaPatio85.js'
// Carrera 49D de Villa Santos. Las cubiertas y el patio de las casas
// tienen alcances distintos. Fotos y comprobaciones en norte/villaPatios49D.md.
// Plantas de OpenStreetMap, © colaboradores de OpenStreetMap.
const {cos,sin,atan2,PI}=Math
const tejas=[-3989.1,-1232.2,-.4418],canal=[-3963.9,-1220.6,-.4418]
const blanco=0xf7f5ee,cal=0xebe9e1,arena=0xe2d8bd,vidrio=0x57727a,gris=0x928d85,
 metal=0xb9bdb9,sombra=0x353b40,barro=0xc66b49,verde=0x4a683d
const foto='https://cdn2.infocasas.com.uy/repo/img/69cbd11281ee8_infocdn__2dd80556-ddb0-4c7d-aa9d-76ab73c17e24.jpeg'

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
 ...villaPatio85
]
