// Villa de los Santos · calle 110. Lateral visto desde La Ría.
// © colaboradores de OpenStreetMap, planta 707107801. Ver villaSantos110.md.
const A=-2.011,C=[-4254.9,-1487.1]
const {PI,sin,cos,atan2}=Math
const punto=(u,v)=>[C[0]+u*cos(A)+v*sin(A),C[1]-u*sin(A)+v*cos(A)]
const losa=3.12,alto=7*losa
const cal=0xf3f4ee,marfil=0xe8ebe5,gris=0xb3bcb7,plata=0xd1d8d4,
 sombra=0x334a50,agua=0x769397,claro=0x9badac

function torre(d){
 const b=(x,y,z,w,h,f,c=cal)=>d.caja(x,y,z,w,h,f,0,c)
 function vano(x,y,z,w,h,c){
  b(x,y,z,w+.163,h+.163,.112,marfil)
  b(x,y,z+.069,w,h,.095,c)
  if(!d.detalle)return
  d.cristalClaro(x,y,z+.143,w-.046,h-.058,.064,0x83a5a4)
  b(x,y-h*.5-.071,z+.123,w+.228,.098,.219,plata)
  if(w>1.57)b(x,y,z+.182,.053,h,.067,plata)
  if(w>2.21)b(x,y+.188,z+.179,w,.047,.077,plata)
 }

 // El lado largo aparece a la izquierda del paño trasero. El acceso por
 // la 110 está en la cara opuesta al punto desde el que se tomaron las fotos.
 d.orientar(...C,A+PI/2)
 b(0,-.216,.004,19.722,1.436,10.451,gris)
 b(0,1.463,.004,19.531,3.294,10.285,0xd7dbd5)
 b(.011,12.418,-.123,19.546,18.845,10.032)
 b(-7.352,12.438,4.997,4.638,18.734,.383,marfil)
 b(5.715,12.432,5.069,2.552,18.721,.414,marfil)
 for(const x of [-8.928,-4.898,4.318,7.009])b(x,12.406,5.043,.208,18.688,.563)
 for(let j=1;j<=6;j++){
  const y=j*losa+1.588
  vano(-6.805,y,5.206,1.137,1.676,j===4?agua:sombra)
  vano(5.801,y,5.296,1.147,1.687,j===3?agua:sombra)
  if(j===6){
   vano(-3.091,y+.072,4.931,1.376,1.578,sombra)
   vano(2.109,y+.061,4.933,1.619,1.644,sombra)
  }else{
   vano(-.942,y+.059,4.921,3.151,1.39,j===1||j===5?claro:agua)
   if(d.detalle)b(-.941,y-.837,5.078,3.53,.089,.348,marfil)
  }
 }
 b(.011,3.048,.008,19.802,.217,10.622)
 for(const x of [-5.866,.005,5.865]){
  b(x,1.562,5.156,4.608,1.887,.076,0x647773)
  d.perfiles(x,1.562,5.252,4.587,1.85,.115,8,true,marfil)
 }

 // La parte alta del testero tiene un escalón de cubierta y un casetón.
 d.orientar(...C,A+PI)
 for(let j=1;j<=6;j++){
  const y=j*losa+1.6
  vano(-3.573,y,9.781,1.203,1.806,j%3?sombra:agua)
  vano(1.294,y,9.783,2.178,1.482,j%2?claro:agua)
 }
 b(-.987,12.47,9.845,.231,18.72,.223)
 b(.034,alto-.091,.045,10.627,.182,19.941)
 b(0,alto+.071,0,10.353,.124,19.599,gris)
 for(const s of [-1,1]){
  b(0,alto+.303,s*9.81,10.588,.627,.176)
  b(s*5.191,alto+.301,0,.188,.618,19.515)
 }
 b(.413,alto+.961,4.346,7.053,1.682,5.702,marfil)
 b(.407,alto+1.852,4.346,7.316,.176,5.941)
 b(-.496,alto+1.544,-3.284,3.696,3.052,4.174)
 b(-.503,alto+3.102,-3.282,3.967,.132,4.499,marfil)

 // Alzados ocultos. Se evita atribuir un nombre al acceso en la calle.
 d.orientar(...C,A-PI/2)
 for(let j=1;j<=6;j++)for(const x of [-6.312,-.946,5.921])
  vano(x,j*losa+1.559,5.149,1.647,1.671,0x789196)
 d.orientar(...C,A)
 for(let j=1;j<=6;j++){
  vano(-2.136,j*losa+1.586,9.806,2.562,1.525,j===4?claro:agua)
  vano(2.647,j*losa+1.577,9.809,2.069,1.672,j===5?agua:sombra)
 }
 vano(-2.155,1.466,9.831,3.812,2.494,sombra)
 b(2.029,1.413,9.812,3.633,2.569,.128,0x5f7478)
 d.perfiles(2.03,1.419,9.928,3.597,2.55,.128,8,true,plata)
 b(-2.109,2.877,10.257,5.082,.205,1.354)
 d.orientar()
}

const [x,z]=punto(31.88,8.22),[u,v]=punto(5.439,1.089)
export const villaSantos110=[{
 id:'villa-santos-110',n:'Villa de los Santos · costado',dir:'Calle 110 #49E-28',
 fuente:'https://cdn2.infocasas.com.uy/repo/img/673e77a1c90f2_infocdn__eis11fliv3sdegtfrzbyyhdqre4kmyzbimkiwdzujpg.jpg',
 alcance:'Silueta y lateral desde La Ría · asignación probable, altura y frente de calle estimados',
 x,z,a:atan2(u-x,z-v),elevacion:-.314,radio:136,
 ocultar:[C],alturaJuego:25.008,pisosJuego:7,
 edificio:{x:C[0],z:C[1],h:25.008,ancho:19.941,encuadre:.52,nombre:'Villa de los Santos'},
 dibujar:torre
}]
