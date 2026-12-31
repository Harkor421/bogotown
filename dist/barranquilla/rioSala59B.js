// Volumen de la 59B y sala de muestra. Ver la asociación de los anuncios
// y la fotografía que limita el interior en norte/rioSala59B.md.
import {destinoPlanta} from './plantasNorte.js'
import {paneles} from './villaCubiertas48.js'
const {sin,cos,atan2,PI}=Math
const X=-2183.8,Z=-1899.2,A=atan2(-10,21),C=cos(A),S=sin(A),Y=.437
const p=[[2.1,13.8],[12.1,-7.1],[-2,-13.8],[-12,7.2]]
const planta={x:X,z:Z,p,h:6.24,filas:2,corte:2,frentePropio:2,t:0xe7e2d7,ancho:15.57}
const exterior=destinoPlanta(planta,'riomar-jardin-59b','Casa del jardín lateral · probable',
 'Carrera 59B · referencia 94-50 · Altos de Riomar','https://finanzal.com/detalle/inmuebles/8289',
 'Sala blanca junto a un jardín en la galería de una vivienda anunciada en la 59B. Asociación probable. Orientación de la sala, paneles, altura y frente estimados.',
 [-2193.082,-1880.186],[-2188.851,-1888.7],[-2190.7,32.105,-1885.3])
// El eje +Z sigue exactamente el lado 2 de la planta. La sala se sitúa
// detrás del tramo central de vidrio para abrir la visual hacia la franja libre.
const U=X-2+C*.153+S*2.72,V=Z-13.8-S*.153+C*2.72,L=Math.hypot(10,21)
function toma(vista,nombre,x,y,z,a,inclinacion,campo,encuadre,alabeo=0){
 return {vista,nombre,origen:[U,V],ojo:[U+C*x+S*z,Y+y,V-S*x+C*z],
  rumbo:a-A,inclinacion,campo,encuadre,alabeo}
}
exterior.pisosJuego=0
exterior.perspectivas.push(
 toma('sala','Sala y jardín',6.17424,1.35245,5.75098,-.64903,.103863,360/PI*Math.atan(296.5/764.851),500/764.851,.01268),
 toma('jardin','Hacia la sala',-1.118,1.329,4.354,1.14,.143,76,.934))
const macizo=exterior.dibujar
const yeso=0xf1f0ed,caliza=0xdcd7c9,crudo=0xece4d6,algodon=0xf1e8d9,linaza=0xcdbaaa
const acero=0xa8a8a0,caoba=0x352525,nogal=0x472e21,cafe=0x382721
function salon(d){
 d.orientar(U,V,A)
 const b=(x,y,z,w,h,f,c,t)=>d.caja(x,Y+y,z,w,h,f,0,c,t)
 const r=(x,y,z,w,h,f,c,a=0)=>d.redondo(x,Y+y,z,w*.5,h*.5,f*.5,c,a)
 const v=(x,y,z,u,h,f,t,c)=>d.viga(x,Y+y,z,u,Y+h,f,t,c)
 const coj=(x,y,z,w,h,f,c,a=0)=>d.cojin(x,Y+y,z,w*.5,h*.5,f*.5,c,a)
 const limite=L-2.72
 // Cerrar la cara retirada del polígono menos el ventanal de una planta.
 b(-.077,-1.137,limite*.5-1.36,.153,2.237,L,caliza)
 b(-.077,4.218,limite*.5-1.36,.153,3.17,L,yeso)
 b(-.077,1.313,-.877,.153,2.692,3.686,yeso)
 b(-.077,1.313,(limite+4.701)*.5,.153,2.692,limite-4.701,yeso)
 for(let i=0;i<5;i++){
  const z=1.868+4.142*i
  for(let j=i?0:1;j<=1;j++){
   b(-.179,1.277+j*3.074,z,.075,1.512,1.77,0x536d7c)
   if(d.detalle){
    b(-.238,1.277+j*3.074,z,.051,1.512,.049,acero)
    b(-.202,.502+j*3.074,z,.249,.067,1.911,caliza)
   }
  }
 }
 for(let z of [.966,1.521,2.803,4.701])b(-.063,1.32,z,.121,2.64,.039,acero)
 for(let y of [.026,2.598])b(-.048,y,2.836,.126,.058,3.771,acero)
 if(d.detalle)d.cristalClaro(-.091,Y+1.312,2.829,.017,2.551,3.717,0xc4dcdf)
 b(-1.712,1.206,2.77,.135,4.353,6.914,yeso)
 b(-.931,-.172,2.779,1.59,.32,6.654,0xc8b7a2)
 for(const [i,z] of [1.258,1.589,2.303,2.835,3.438,3.927,4.388].entries()){
  const x=-1.281+.213*sin(4.5*i)
  d.mata(x,Y,z,.489+.069*i,1.34*i,i%2?0x496e22:0x678c38)
  if([1,3,6].includes(i)){
   v(x,-.11,z,x+.145,.628,z-.076,.043,0x83674d)
   d.racimo(x+.145,Y+.58,z-.076,.843+.131*i,i,0x74a137)
  }
  if(d.detalle)r(-.589+.108*sin(3*i),.056,z,.262,.121,.177,0xa99d8c,i)
 }
 b(3.785,-.091,3.727,7.589,.166,7.468,caliza)
 b(3.785,2.717,3.727,7.589,.154,7.468,yeso)
 b(2.441,1.32,-.084,4.882,2.64,.168,yeso)
 b(2.44,.046,.012,4.88,.092,.024,caliza)
 b(4.805,1.32,-.824,.165,2.64,1.66,yeso)
 b(6.227,1.29,-1.551,2.732,2.691,.164,yeso)
 b(6.126,-.078,-.804,2.755,.132,1.643,caliza)
 b(6.131,2.676,-.817,2.752,.173,1.677,yeso)
 b(5.652,.445,-1.376,1.115,.884,.452,0x99755c)
 b(5.653,.907,-1.372,1.166,.056,.53,caliza)
 b(7.456,1.317,3.027,.16,2.681,8.876,yeso)
 b(3.77,1.32,7.365,7.54,2.657,.154,yeso)
 for(const [x,z] of [[1.36,3.32],[1.32,1.32],[2.83,1.39],[4.533,4.171],[6.01,2.41]]){
  d.tronco(x,Y+2.63,z,.064,.064,.031,acero)
  d.tronco(x,Y+2.613,z,.056,.056,.016,0xfff8dc)
 }
 // Los dos sofás se reúnen alrededor de la mesa, sin atravesar la ventana.
 for(let i=0;i<2;i++){
  const x=1.154,z=1.286+.985*i
  b(x,.149,z,1.177,.294,1.001,crudo)
  coj(x+.092,.375,z,.985,.177,.987,crudo)
  coj(.688,.567,z,.239,.684,.976,algodon)
 }
 b(.986,.177,3.011,1.192,.354,.511,crudo)
 b(1.038,.418,3.112,1.145,.588,.271,crudo)
 for(let i=0;i<3;i++){
  const x=1.61+i*.913
  b(x,.154,.757,.937,.31,1.072,crudo)
  coj(x,.375,.885,.913,.181,.879,crudo)
  coj(x,.579,.344,.949,.665,.243,algodon)
 }
 b(4.076,.346,.715,.252,.692,1.121,crudo)
 for(const [x,z,a] of [[.953,2.601,1.42],[.948,2.174,1.7],[1.02,1.334,1.443],[2.101,.538,-.23],[3.435,.507,.33],[3.767,.513,-.25]]){
  coj(x,.672,z,.561,.478,.217,linaza,a)
 }
 // Vidrio, madera oscura y cara lateral clara de la mesa baja.
 b(2.679,.07,2.394,1.231,.138,1.459,0x352720)
 b(2.676,.248,2.392,1.344,.285,1.553,nogal)
 b(2.328,.257,3.177,.657,.281,.037,acero)
 b(2.679,.383,2.397,1.372,.05,1.601,0x695449)
 if(d.detalle)d.cristalClaro(2.676,Y+.421,2.398,1.407,.02,1.629,0xbfd4cc)
 for(const [i,z] of [3.151,1.97].entries()){
  const x=4.543+.014*i
  coj(x,.308,z,.762,.084,.852,cafe)
  coj(x,.42,z,.78,.199,.86,linaza)
  for(const a of [-1,1]){
   for(const k of [-1,1])v(x+(a<0?.416:.361)*a,.016,z+.405*k,x+.311*a,.353,z+.316*k,.024,cafe)
   v(x+.32,.365,z+.292*a,x+.36,.838,z+.291*a,.024,cafe)
  }
  for(let j=-3;j<=3;j++){
   const t=j*.217
   d.caja(x-.29+.701*cos(t),Y+.735,z+.701*sin(t),.048,.218,.159,-t,cafe)
  }
 }
 coj(2.922,.147,4.171,1.026,.122,.492,linaza)
 coj(2.922,.242,4.171,1.077,.347,.555,0xd4c7b8)
 for(const i of [-1,1])for(const j of [-1,1])b(2.922+.436*i,.054,4.171+.181*j,.103,.108,.105,acero)
 // Mesa auxiliar y hojas. El cuadro es una composición abstracta nueva.
 for(const i of [-1,1])for(const j of [-1,1])b(4.532+.257*i,.311,.527+.263*j,.036,.622,.033,acero)
 b(4.534,.614,.523,.622,.046,.631,acero)
 b(4.534,.044,.523,.622,.088,.631,acero)
 r(4.516,.847,.472,.302,.475,.302,caliza)
 r(4.532,1.451,.461,.414,.269,.327,0x4d533d)
 d.panel(2.476,Y+1.838,.041,0,2.651,1.082,'59b-sala-abstracta',g=>{
  g.fillStyle='#d5d1c6'
  g.fillRect(0,0,1024,128)
  const colores=['#9da8b5','#929599','#595964','#b99467','#58453d','#f5deae']
  for(let i=0;i<430;i++){
   const x=(i*147.331)%1024,y=64+18*sin(.013*x)+11*sin(i*2.11)
   g.globalAlpha=.18+.32*(1+cos(i*1.39))
   g.fillStyle=colores[i%6]
   g.fillRect(x,y-6,4+12*cos(.37*i),6+29*sin(3.8701*i))
  }
  g.globalAlpha=1
 },true)
 if(d.detalle){
  for(let i=0;i<4;i++)d.tronco(2.589,Y+.443+i*.012,2.844,.126+.032*i,.122+.032*i,.018,0xe9bf82)
  d.tronco(2.683,Y+.596,2.171,.099,.084,.361,0xad8167)
  for(let i=0;i<14;i++){
   const a=i*2.4,f=i/84
   v(2.683,.752,2.171,2.683+f*cos(a),1.193+.134*sin(i),2.171+f*sin(a),.009,0xad6b52)
   v(4.516,.977,.472,4.51+.201*cos(a),1.322,.456+.131*sin(a),.014,0x524535)
   d.mata(4.51+.201*cos(a),Y+1.239+.061*sin(i),.456+.131*sin(a),.327+.147*cos(i*3.67),a,i%3?0x525c44:0x864350)
  }
 }
 d.superficie(3.732,Y,3.708,'Piso de sala 59B',T=>({
  geometria:new T.PlaneGeometry(7.464,7.416).rotateX(-PI/2),
  vanosEsquina:[[7.464,7.416],[-2.742,.06,.993,2.587],[-10,0,-9,0],'sala59b']
 }))
}
exterior.dibujar=d=>{
 macizo(d)
 salon(d)
 // La ficha cita paneles solares. No se conoce el tamaño del campo.
 for(const u of [4.91,7.68,10.45])for(const v of [8.12,10.21]){
  d.caja(u,6.348+.059*(v-9.184),v,.123,.337+.118*(v-9.184),.127,0x595754)
 }
 paneles(d,7.68,6.753,9.184,6.11,3.342,.118,6,2)
 d.orientar()
}
export const rioSala59B=[exterior]
