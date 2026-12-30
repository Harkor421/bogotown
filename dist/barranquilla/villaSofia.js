// Villa Santos. Las dos parcelas comparten una medianera, no una portería.
// En norte/villaSofia.md se explican la posición del acceso en la 98C,
// el conflicto de direcciones y el alcance distinto de las dos fotografías.
import {cota} from './terreno.js'
const {cos,sin,atan2}=Math
const claro=0xefece2,cal=0xf8f6ef,gris=0xbcbdb6,hoja=0x5a733e,
 zocalo=0xccc8b9,grafito=0x373533,teja=0xc77353,sombra=0x8f9186
const aguas=[0x81a7a6,0x517a77,0x74939a,0x669b94,0x647f74]
export const ejeSofia=[-3380.084,-1049.829,-2.075]
const S=ejeSofia
function alMapa([x,z,a],u,v){return [x+cos(a)*u+sin(a)*v,z-sin(a)*u+cos(a)*v]}
function vista(o,u,v,m,n,elevacion){
 const [x,z]=alMapa(o,u,v),[a,b]=alMapa(o,m,n)
 return {x,z,a:atan2(a-x,z-b),elevacion,radio:108}
}
function utiles(d,o){
 d.orientar(...o)
 const b=(u,y,v,w,h,f,c,a=0)=>d.caja(u,y,v,w,h,f,a,c)
 const nivel=(u,v)=>cota(...alMapa(o,u,v))-cota(o[0],o[1])
 return {b,nivel}
}

// Dos plantas y alternancia de salientes, huecos pequeños y paños en sombra.
// La secuencia fuera de la foto es una prolongación, no una división predial.
function hilera(d){
 const {b,nivel}=utiles(d,S)
 function vidrio(x,y,z,w,h,n,i){
  b(x,y,z,w+.19,h+.19,.17,gris)
  b(x,y,z+.071,w,h,.108,aguas[i%5])
  b(x,y-h/2-.042,z+.066,w+.24,.119,.251,cal)
  if(!d.detalle)return
  for(const s of [-1,1]){
   b(x+s*w/2,y,z+.133,.077,h+.119,.061,cal)
   b(x,y+s*h/2,z+.136,w+.11,.067,.067,cal)
  }
  for(let j=1;j<n;j++)b(x+w*(j/n-.5),y,z+.139,.04,h,.043,cal)
  d.perfiles(x,y,z+.138,w-.056,h-.143,.043,3,true,cal)
 }
 const w=5.07
 for(let j=0;j<8;j++){
  const m=(j-3.5)*w,y=nivel(m,0)+.27,s=-1,x=m+s*.972,p=m-s*1.562
  b(m,y+2.094,-6.283,w,7.365,9.543,claro)
  b(m,y-.348,-6.27,w,1.176,9.584,zocalo)
  b(m,y+5.857,-6.271,w,.207,9.667,gris)
  b(m,y+5.929,-1.455,w,.453,.219,cal)
  b(x,y+1.477,-1.172,2.946,3.056,.693,claro)
  b(x,y+4.395,-.87,3.034,2.959,1.35,cal)
  b(x,y+2.968,-.857,3.103,.241,1.426,claro)
  b(x,y+2.859,-.887,2.973,.043,1.369,gris)
  vidrio(x,y+4.418,-.188,2.013,1.27,5,j)
  vidrio(x,y+1.566,-.822,2.093,1.473,4,j+3)
  if(j===3){
   for(const e of [-1,1]){
    b(p+e*.532,y+4.541,-1.472,.383,.411,.125,gris)
    b(p+e*.532,y+4.523,-1.398,.295,.304,.051,grafito)
   }
  }else vidrio(p,y+4.353,-1.492,1.412,1.226,3,j+1)
  b(p,y+1.181,-1.453,1.139,2.377,.173,0x51473e)
  b(p,y+1.168,-1.327,.924,2.291,.091,j%3?0x5a4438:0x6c8888)
  b(p,y+.013,-.861,1.48,.237,1.286,0xc69978)
  b(p,y-.116,-.213,1.675,.251,.369,teja)
  b(p,y+2.745,-1.117,1.947,.226,.871,cal)
  b(x,y+4.281,-11.077,1.965,1.149,.08,aguas[(j+4)%5])
  b(x,y+1.549,-11.077,1.925,1.353,.08,aguas[j%5])
  if(d.detalle){
   b(p,y+1.82,-1.27,.813,.744,.05,aguas[(j+1)%5])
   b(p+s*.312,y+1.131,-1.223,.045,.262,.064,gris)
   b(p-s*.74,y+2.133,-1.278,.154,.271,.213,grafito)
   b(p-s*.74,y+2.121,-1.259,.149,.167,.225,0xf3e2b5)
   b(p,y-.386,1.29,1.134,.266,2.716,0xc98c72)
  }
  // Hastial corto en el voladizo blanco de cada hueco principal.
  const n=d.detalle?12:4
  for(let i=0;i<n;i++){
   const h=.396*(n-i)/n
   b(x,y+5.842+h/2,-.873,3.024*(i+1)/n,h,1.321+.002*(n-i),cal)
  }
  for(const e of [-1,1]){
   d.viga(x+e*1.516,y+5.839,-.156,x,y+6.241,-.156,.09,cal)
   d.viga(x+e*1.543,y+5.91,-.167,x,y+6.318,-.167,.046,gris)
  }
 }
 // Retorno del extremo y pabellón de dos pisos. El pabellón queda
 // detrás de la curva y no tiene una fotografía frontal propia.
 b(21.276,2.872,-9.04,2.001,7.55,4.137,claro)
 b(21.276,6.699,-9.04,2.022,.129,4.222,gris)
 const y=nivel(-30.14,-9)
 b(-30.141,y+2.539,-9.129,13.206,7.24,10.196,claro)
 b(-30.141,y+6.18,-9.129,13.261,.145,10.291,gris)
 for(let j=0;j<2;j++){
  for(let i=0;i<4;i++){
   const u=-30.141+(i-1.5)*3.24
   vidrio(u,y+1.753+j*3,-4.015,1.815,1.212,3,i+j)
   b(u,y+1.753+j*3,-14.26,1.864,1.265,.109,aguas[(i+j)%5])
  }
  for(let i=0;i<3;i++){
   const v=-9.129+(i-1)*3.3
   b(-36.756,y+1.851+j*3,v,.096,1.327,1.837,aguas[(i+j)%5])
   b(-20.318,y+2.17+j*3,-8.659+i*2.785,.12,1.248,1.376,aguas[j+i])
  }
 }
}

// Frente de Villa Sofía en el límite recto de la parcela. La reja conserva
// la rasante por paños. La puerta peatonal conserva el límite privado del conjunto.
const linea=x=>9.314-.0387*x
function cierre(){
 const franja=(x,X,a,b)=>[[x,a],[x,b],[X,b],[X,a]].flatMap(([u,v])=>alMapa(S,u,linea(u)+v))
 return [franja(-17.67,25.31,-.107,.107),franja(-5.19,-1.617,-2.39,.11)]
}
function garita(d){
 const {b,nivel}=utiles(d,S)
 for(const [a,m] of [[-17.67,-5.117],[.12,25.31]]){
  const n=Math.ceil((m-a)/3.041),w=(m-a)/n
  for(let j=0;j<n;j++){
   const x=a+(j+.5)*w,z=linea(x),y=nivel(x,z)
   const pieza=(h,borde,alto,f,c)=>b(x,y+h,z,w+borde,alto,f,c,.03868)
   pieza(.022,.02,.769,.194,zocalo)
   pieza(.405,.02,.096,.244,cal)
   pieza(1.599,.016,.063,.087,cal)
   pieza(.737,.017,.055,.063,cal)
   b(x-w/2,y+.963,linea(x-w/2),.115,1.47,.115,cal)
   if(d.detalle){
    d.orientar(S[0],S[1],S[2]+.03868)
    const sn=sin(.03868),cs=cos(.03868)
    d.perfiles(x*cs-z*sn,y+1.045,x*sn+z*cs,w-.09,1.198,.033,22,false,cal)
    d.orientar(...S)
   }
   else for(let k=1;k<7;k++)b(x+w*(k/7-.5),y+1.028,linea(x+w*(k/7-.5)),.048,1.201,.041,cal)
  }
 }
 const x=-3.4,z=linea(x),y=nivel(x,z)
 const c=(u,t,v,w,h,f,color)=>b(x+u,y+t,z+v,w,h,f,color)
 c(0,.33,-1.132,3.568,1.633,2.448,claro)
 c(-1.09,1.665,-1.132,1.39,1.171,2.447,claro)
 c(.693,1.639,-.056,2.171,1.134,.153,0x405451)
 c(.713,1.663,-1.109,2.108,1.143,1.889,0x2c3a38)
 c(1.726,1.662,-1.211,.092,1.087,2.139,0x58796e)
 c(.7,1.144,.05,2.204,.115,.249,gris)
 c(-1.066,1.717,.123,1.164,.245,.065,gris)
 c(0,2.283,-1.124,3.87,.197,2.825,cal)
 d.tejado(x,y+2.366,z-1.124,3.901,.368,2.791,teja)
 for(const i of [-.384,.317,1.061,1.735])c(i,1.665,.037,.066,1.114,.083,gris)
 b(-.716,y-.072,z-2.087,1.68,.345,5.13,teja)
 b(.095,y+1.041,linea(.095),.123,1.935,.134,cal)
 b(-.747,y+2.015,z-.118,1.845,.151,.182,cal)
 for(let k=0;k<9;k++)b(-1.528+k*.181,y+1.082,z-.104,.052,1.762,.047,cal)
 for(const h of [.243,.683,1.961])b(-.707,y+h,z-.103,1.734,.074,.073,cal)
 if(d.detalle){
  for(let j=0;j<28;j++){
   const t=3.833*(j/27-.5)
   d.viga(x+t,y+2.396,z+.264,x+t*.34,y+2.719,z-1.124,.042,j%3?0xd98a6a:0xbb674e)
  }
  // Nombre de orientación. Las letras de la placa no se leen en la foto.
  d.panel(x-1.057,y+1.499,z+.121,0,1.162,.145,'villa-sofia-porteria',g=>{
   g.fillStyle='#6c6d67'
   g.textAlign='center'
   g.textBaseline='middle'
   g.font='550 103px system-ui'
   g.fillText('VILLA SOFÍA',512,65,1006)
  })
 }
 // Sendero rojizo detrás de la cerca, setos cónicos y dos árboles del borde.
 for(let j=0;j<22;j++){
  const u=(j-10.5)*1.884
  b(u,nivel(u,4.166)-.072,4.166,1.885,.236,1.225,0xc38368)
 }
 for(const u of [-18.1,-12.22,-7.21,-1.361,2.691,7.61,13.21,18.87]){
  const t=nivel(u,3.058)
  d.tronco(u,t+.518,3.058,.112,.084,1.243,0x72583c)
  d.esfera(u,t+1.916,3.058,.573,1.432,.597,0x48652e)
  d.esfera(u,t+2.889,3.058,.47,1.044,.494,hoja)
 }
 for(const u of [-11.91,7.97]){
  const v=linea(u)-1.336
  d.orientar(...alMapa(S,u,v),S[2]);d.arbol(0,0,u<0?8.1:7.596,'arbol')
 }
 d.orientar()
}

export const villaSofia={
 id:'villa-sofia-98b',n:'Villa Sofía',dir:'Calle 98B #49D-18 · 98C en el mapa',residenciaPropia:814815365,
 fuente:'https://evendo.com/locations/colombia/barranquilla/villa-santos/landmark/villa-sofia',
 alcance:'Foto de la hilera y la caseta · extremos estimados, pabellón de la curva pendiente',
 ...vista(S,.105,20.667,-3.002,.26,-.078),alturaJuego:6.37,pisosJuego:2,alto:2.84,
 ocultar:[[-3375.6,-1046.2],[-3357.5,-1071.8]],solidos:cierre(),dibujar(d){hilera(d);garita(d)}
}
