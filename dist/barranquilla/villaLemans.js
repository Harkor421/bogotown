// Esquina de la carrera 49E y la calle 108. Planta 707107790,
// © colaboradores de OpenStreetMap. Contraste en norte/villaLemans.md.
const centro=[-4175.6,-1428.4],A=-.4305
const {sin,cos,atan2,PI}=Math
const blanco=0xecece6,cal=0xf7f7f1,gris=0xbfc7c4,plata=0xd7dedc,
 sombra=0x3d5154,humo=0x28434b,verde=0x749da1,pizarra=0x576162
const losa=3.12,alto=7*losa
const punto=(u,v)=>[centro[0]+u*cos(A)+v*sin(A),centro[1]-u*sin(A)+v*cos(A)]

function lemans(d){
 const b=(x,y,z,w,h,f,c=blanco)=>d.caja(x,y,z,w,h,f,0,c)
 function ventana(x,y,z,w,h,hojas,tono=humo){
  b(x,y,z,w+.166,h+.171,.101,plata)
  b(x,y,z+.058,w,h,.09,tono)
  if(!d.detalle)return
  d.cristalClaro(x,y,z+.112,w-.069,h-.048,.045,verde)
  for(let i=1;i<hojas;i++)b(x+w*(i/hojas-.5),y,z+.146,.048,h,.072,cal)
  b(x,y-h*.5-.064,z+.056,w+.234,.088,.249,gris)
 }
 d.orientar(...centro,A)
 // El hueco del balcón está dentro del perímetro. Las puertas de vidrio
 // quedan detrás de la losa para dar profundidad al frente de la 49E.
 b(0,-.239,-.021,22.312,1.425,14.79,gris)
 b(0,1.564,-.011,22.213,3.128,14.61,0xcecfca)
 b(0,12.469,-1.159,22.779,18.741,13.242)
 b(6.073,12.457,6.415,10.667,18.742,2.322)
 b(-10.163,12.457,6.414,2.461,18.742,2.315)
 b(-2.971,12.459,6.536,.397,18.719,2.56,cal)
 for(let i=1;i<=6;i++){
  const y=i*losa
  for(const u of [-8.753,2.284])b(u,y+1.473,7.069,1.326,3.041,1.481,cal)
  b(-3.124,y-.087,6.659,12.039,.208,2.537,cal)
  for(const u of [-5.979,.002]){
   ventana(u,y+1.387,5.482,5.484,2.662,3,i===5?0x54696c:0x162d32)
   // El antepecho bajo y la transparencia son estimaciones a escala de calle.
   const m=u<0?-5.629:-.572,w=u<0?4.946:4.422
   b(m,y+.164,7.689,w,.323,.204,cal)
   d.cristalClaro(m,y+.675,7.722,w,.768,.066,i===5?0xb6c6c0:0x476567)
   b(m,y+1.098,7.714,w,.068,.108,plata)
   if(d.detalle)for(let j=-2;j<=2;j++)
    b(m+j*w*.246,y+.683,7.744,.049,.831,.084,plata)
  }
  ventana(4.456,y+1.581,7.593,1.167,2.082,1,i===2?0x87a4a2:sombra)
  ventana(9.607,y+1.597,7.59,1.451,1.69,2,i===4?humo:0x667c7d)
  if(d.detalle){
   b(-3.184,y-.148,7.907,12.139,.065,.121,gris)
   b(-10.329,y+1.369,7.584,.969,1.624,.045,gris)
   d.perfiles(-10.329,y+1.369,7.641,.941,1.55,.117,8,true,cal)
  }
 }
 // Los árboles tapan los bajos. Esta franja de ventilación y el
 // acceso por la 108 se representan sin nombre ni número de puerta.
 for(let i=0;i<4;i++){
  const x=i*5.405-8.108
  b(x,1.795,7.339,4.636,1.825,.103,pizarra)
  if(d.detalle)d.perfiles(x,1.795,7.466,4.635,1.792,.129,8,true,cal)
 }
 b(0,3.008,-.027,22.923,.213,15.733,cal)
 // El follaje de primer plano no permite determinar los linderos del jardín.
 for(const x of [-6.492,4.358]){
  b(x,.125,8.296,8.839,.876,1.005,gris)
  b(x,.57,8.298,8.676,.08,.871,0x4b372b)
  for(let j=-4;j<=4;j++){
   const h=.761+.204*Math.cos(j*4.11+x)
   d.mata(x+j*.941,.562,8.285,h,j*.82,j%2?0x556b3e:0x67864b)
  }
 }
 // A la derecha del paño principal se distingue el costado de la 108.
 d.orientar(...centro,A+PI/2)
 b(-2.67,12.421,11.453,.504,18.697,.225,plata)
 if(d.detalle)b(-2.318,12.42,11.527,.123,18.641,.13,gris)
 for(let i=1;i<=6;i++){
  const y=i*losa
  if(i===6){
   for(let j=0;j<5;j++)ventana(-6.129+2.978*j,y+1.894,11.407,1.275,1.322,1,sombra)
  }else{
   ventana(-4.777,y+1.578,11.408,1.484,1.758,1,i===5?0x93a4a2:humo)
   ventana(-1.418,y+1.671,11.41,.98,1.371,1,0x93a3a6)
   ventana(3.776,y+1.593,11.41,1.643,1.601,2,i===5?sombra:0x8c9a9b)
  }
 }
 b(-2.944,1.395,11.133,5.552,2.79,.127,gris)
 ventana(-2.944,1.464,11.231,4.974,2.53,4)
 b(-2.991,2.879,11.709,6.985,.193,1.627,cal)
 b(3.358,1.318,11.136,4.738,2.515,.149,sombra)
 if(d.detalle)d.perfiles(3.358,1.318,11.241,4.675,2.49,.108,8,true,blanco)
 // El reverso no aparece en las fotos y recibe vanos sencillos.
 d.orientar(...centro,A+PI)
 for(let i=1;i<=6;i++)for(const x of [-8.085,-2.6,2.631,8.125])
  ventana(x,i*losa+1.576,7.802,2.107,1.588,2,0x586c71)
 d.orientar(...centro,A)
 b(0,alto-.086,-.016,23.026,.172,15.857,cal)
 b(0,alto+.048,-.017,22.678,.093,15.467,0xbcc2bf)
 for(const s of [-1,1]){
  b(0,alto+.257,s*7.761,22.831,.527,.176)
  b(s*11.397,alto+.253,0,.188,.517,15.489)
 }
 // Casetón claro sobre franja oscura, según la silueta desde La Ría.
 b(-.358,alto+.537,-1.401,11.727,.929,7.108,pizarra)
 b(-.355,alto+1.122,-1.402,11.934,.247,7.353,cal)
 b(-1.213,alto+1.79,-1.909,6.461,1.184,5.048)
 b(-1.214,alto+2.431,-1.91,6.759,.133,5.207,cal)
 d.orientar()
}

const [x,z]=punto(16.838,26.146),[u,v]=punto(.472,4.98)
export const villaLemans=[{
 id:'villa-lemans',n:'Edificio Lemans',dir:'Calle 108 #49E-11',
 fuente:'https://cdn2.infocasas.com.uy/repo/img/673e77a1c90f2_infocdn__eis11fliv3sdegtfrzbyyhdqre4kmyzbimkiwdzujpg.jpg',
 alcance:'Esquina y vanos superiores desde La Ría · identificación probable, altura y bajos estimados',
 x,z,a:atan2(u-x,z-v),elevacion:-.355,radio:139,
 ocultar:[centro],alturaJuego:24.3375,pisosJuego:7,
 edificio:{x:centro[0],z:centro[1],h:24.3375,ancho:23.026,encuadre:.51,nombre:'Edificio Lemans'},
 dibujar:lemans
}]
