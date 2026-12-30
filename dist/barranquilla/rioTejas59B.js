// Carrera 59B entre las calles 85 y 86. La panorámica de Duville
// muestra la franja de cubiertas. Puertas y ventanas interpretadas.
// Plantas © colaboradores de OpenStreetMap, ODbL. Ver rioTejas59B.md.
const {sin,cos,atan2,PI,abs,min}=Math
const cal=0xf1ede2,gris=0xb3aba1,hierro=0x413f39,madera=0x8e5431
const fuente='https://urbatichomes.com/wp-content/uploads/2022/02/Duville-T3-Pano1-A.jpg'

// Cada cuerpo usa las cotas de sus cuatro bordes en el marco del lote.
// En el primero y el tercero queda un ala detrás de la habitación.
// El segundo conserva el retiro estrecho del costado derecho.
const casas=[
 {x:-1533.3,z:-1396.9,a:-.405,placa:48,n:'Casa de la cubierta en L',
  pared:0xe9d8bd,teja:0xcb7350,clara:0xe19063,lateral:1,piso:.619,
  piezas:[[-6.21,6.09,-6.28,10.94,3.94,1.41],[-6.2,.31,-11.02,-6.28,3.76,.66]]},
 {x:-1545,z:-1402.4,a:-.454,placa:64,n:'Casa del patio lateral',
  pared:0xe4ddd1,teja:0xc26742,clara:0xd98058,lateral:-1,piso:.55,
  piezas:[[-4.704,3.506,-10.341,10.309,3.876,1.264],
   [3.506,4.715,5.07,10.302,3.847,.22],[3.506,4.724,-10.33,-2.838,3.636,.22]]},
 {x:-1557,z:-1405.8,a:-.442,placa:76,n:'Casa del alero largo',
  pared:0xeadfc9,teja:0xc86e4b,clara:0xe38a5b,lateral:1,piso:.454,
  piezas:[[-5.324,5.191,-6.674,8.012,3.791,1.474],[-.266,5.174,-7.981,-6.674,3.601,.18]]}
]

function dibujar(d,o){
 const {x,z,a,piezas,lateral:s,piso:y}=o
 d.orientar(x,z,a)
 const c=(u,h,v,w,b,l,t,r=0)=>d.caja(u,h,v,w,b,l,r,t)
 // El tejado del taller sitúa los dos extremos de la cumbrera al
 // 17 % del eje mayor. Los nervios siguen esos mismos planos.
 function faldones(u,h,v,w,b,l){
  d.tejado(u,h,v,w,b,l,o.teja)
  if(!d.detalle||b<.3)return
  const invertir=w>l,L=invertir?w:l,A=invertir?l:w
  function hilo(i,j,k,m,n,p,r,t){
   if(invertir)d.viga(u+j,h+k,v+i,u+n,h+p,v+m,r,t)
   else d.viga(u+i,h+k,v+j,u+m,h+p,v+n,r,t)
  }
  hilo(0,-.17*L,b,0,.17*L,b,.083,o.clara)
  for(const lado of [-1,1]){
   for(const t of [-1,1])hilo(lado*A/2,t*L/2,0,0,.17*t*L,b,.073,o.clara)
   const N=Math.ceil(L/.283)
   for(let k=1;k<N;k++){
    const j=L*(k/N-.5),r=min(1,(.5-abs(j/L))/.33)
    hilo(lado*A/2,j,.004,lado*A/2*(1-r),j,b*r+.004,.033,k%5?o.clara:0xd27d51)
   }
   const M=Math.ceil(A/.283)
   for(let k=1;k<M;k++){
    const i=A*(k/M-.5),r=1-abs(i)*2/A
    hilo(i,lado*L/2,.004,i,lado*L*(.5-.33*r),b*r+.004,.033,o.clara)
   }
  }
 }
 for(const [a,b,j,k,h,p] of piezas){
  const u=(a+b)/2,v=(j+k)/2,w=b-a,l=k-j
  c(u,h/2-.51,v,w,h+1.02,l,o.pared)
  c(u,y-.169,v,w+.036,.349,l+.041,gris)
  c(u,h-.094,v,w+.216,.185,l+.215,cal)
  c(u,h-.209,v,w+.128,.064,l+.139,0x9a684e)
  faldones(u,h-.006,v,w+.237,p,l+.238)
 }
 function ventana(u,v,w,r=0){
  d.planta('riomar-tejas-59b-ventana',u,y+1.586,v,r,w,b=>{
   b(0,0,0,1,1.48,.115,hierro)
   b(0,0,.06,.962,1.391,.077,0x536871)
   b(0,-.765,.018,1.042,.098,.293,cal)
   if(!d.detalle)return
   for(const lado of [-1,1]){
    b(lado*.238,0,.106,.456,1.324,.025,lado<0?0x445960:0x778788)
    b(0,lado*.667,.126,.98,.034,.035,gris)
   }
   b(0,.223,.135,.968,.031,.029,gris)
   for(let i=-5;i<=5;i++)b(i*.095,0,.159,.009,1.392,.024,hierro)
   for(const j of [-.47,.412])b(0,j,.165,.98,.025,.037,hierro)
  })
 }
 const [a1,b1,j,f]=piezas[0],u=s*2.596,t=-s*2.679
 ventana(t,f,o.placa===64?2.323:2.71)
 ventana(o.placa===48?3.17:-2.24,j,2.363,PI)
 ventana(s===1?a1:b1,1.177,2.056,-s*PI/2)
 // Las aberturas de la parte delantera adaptan el umbral a la pendiente
 // ascendente del antejardín. Los adoquines toman la cota de cada zona.
 c(u,y+1.199,f,3.446,2.413,.155,hierro)
 c(u,y+1.152,f+.098,3.258,2.299,.087,s===1?0x887362:0xb8b7ab)
 c(0,y+1.18,f,1.61,2.366,.148,0x503728)
 c(0,y+1.144,f+.089,1.422,2.29,.069,madera)
 c(-.44*s,y+1.19,f+.185,.047,.776,.065,cal)
 if(d.detalle){
  if(s===1)for(let i=0;i<18;i++)c(u,y+.069+i*.126,f+.16,3.242,.101,.052,i%3?0x978475:0xa4907f)
  else for(let i=0;i<22;i++)c(u+(i-10.5)*.146,y+1.152,f+.16,.12,2.24,.061,0xe8e6db)
  for(let i=0;i<8;i++)c((i-3.5)*.17,y+1.128,f+.139,.148,2.217,.044,i%3?0x955e3d:0xa57149)
 }
 const ancho=s===1?4.346:4.206
 c(-s*1.913,y+2.644,f+.79,ancho,.194,1.741,cal)
 c(-s*1.913,y+2.759,f+.8,ancho+.041,.054,1.752,0xbab5a9)
 for(const i of [-3.779,-.848]){
  c(i*s,y+1.273,f+1.401,.196,2.562,.196,cal)
  c(i*s,y+.294,f+1.401,.312,.626,.312,gris)
 }
 for(let i=0;i<4;i++){
  d.adoquin(u,f+1+2*i,3.304,2.02,0xbab4aa)
  d.adoquin(0,f+.921+1.853*i,1.34,1.756,0xd7cabe)
 }
 c(t,y+.221,f+2.323,3.1,.579,.925,0xcac1ae)
 c(t,y+.512,f+2.323,2.934,.052,.793,0x644835)
 for(let i=-2;i<=2;i++)d.mata(t+i*.579,y+.539,f+2.32,.736+.16*sin(3*i+f),i*1.62,i%2?0x69843d:0x496e41)
 d.orientar()
}

function visita(o){
 const {x,z,a,placa,n,piezas}=o
 const p=(i,j)=>[x+i*cos(a)+j*sin(a),z-i*sin(a)+j*cos(a)]
 const [lo,hi,,f,h,b]=piezas[0],[ox,oz]=p(.282,f+11.79)
 const [cx,cz]=p(9.8,21.8),[u,v]=p(0,1.48)
 return {id:'riomar-tejas-'+placa,n,dir:'Carrera 59B cerca de 85-'+placa+' · Riomar',
  x:ox,z:oz,a:atan2(x-ox,oz-z),radio:126,elevacion:-.033,
  edificio:{x,z,h:h+b,ancho:hi-lo,encuadre:.536,nombre:n},alturaJuego:h+b,pisosJuego:1,
  ocultar:[[x,z]],dibujar:d=>dibujar(d,o),fuente,
  alcance:'Cubierta terracota en vista del grupo desde Duville. Frente, alturas y acceso estimados.',
  perspectivas:[{vista:'cubierta',nombre:'Cubierta y antejardín',origen:[x,z],
   ojo:[cx,18.82,cz],rumbo:atan2(u-cx,cz-v),inclinacion:.578,campo:51},
   ...(placa===64?[{vista:'hilera',nombre:'Las tres cubiertas',origen:[x,z],
    ojo:[-1522,36,-1370],rumbo:atan2(x+1522,-1370-z),inclinacion:.674,campo:62}]:[])]}
}

export const rioTejas59B=casas.map(visita)
