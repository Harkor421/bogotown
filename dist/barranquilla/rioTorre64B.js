// Torre blanca entre el edificio de la placa 94-160 y el patio de la 64B.
// Contorno © colaboradores de OpenStreetMap (ODbL). Ver norte/rioTorre64B.md.
const {sin,cos,atan2}=Math
const X=-2146.5,Z=-2053.5,A=-.39,C=cos(A),S=sin(A)
const punto=(u,v)=>[X+C*u+S*v,Z-S*u+C*v]
const cal=0xf2f1ec,blanco=0xe8edea,perla=0xd6e0dd,yeso=0xc2cece,
 aluminio=0x8e9da1,carbon=0x282e35,humo=0x41444d,vidrio=0x22424d,
 celeste=0x628b95,verde=0x5a8885,turquesa=0x8eb4aa,agua=0xbad1c8
const lados=[-1,1],h=31.2,paso=3.12

function torre(d){
 d.orientar(X,Z,A)
 const c=(x,y,z,w,h,l,t)=>d.caja(x,y,z,w,h,l,0,t)
 function hoja(x,y,z,w,l,s,t,partes=2){
  c(x,y,z,w,l,.134,carbon)
  d.cristalClaro(x,y,z+s*.078,w-.114,l-.128,.053,t)
  if(!d.detalle)return
  d.perfiles(x,y,z+s*.113,w-.106,l-.046,.039,partes,false,aluminio)
  c(x,y-l*.5,z+s*.045,w+.119,.083,.226,blanco)
 }
 function paño(s,x,y,z,w,l,t){
  c(x,y,z,.094,l,w,aluminio)
  d.cristalClaro(x+s*.062,y,z,.063,l-.118,w-.079,t)
  if(d.detalle)c(x+s*.041,y-l*.5,z,.148,.069,w+.077,cal)
 }
 function baranda(u,y,z,w,f,s){
  c(u,y,z,w,.18,f,blanco)
  c(u,y+.556,z+s*(f*.5-.084),w-.102,.929,.061,turquesa)
  c(u,y+1.037,z+s*(f*.5-.084),w-.07,.059,.086,agua)
  for(const k of lados)c(u+k*(w*.5-.056),y+.553,z,.064,.918,f-.16,verde)
  if(!d.detalle)return
  d.perfiles(u,y+.57,z+s*(f*.5-.035),w-.099,.982,.039,5,false,0xc6d4d2)
  c(u,y-.127,z,w-.083,.104,f-.129,yeso)
 }
 // Dos alas de ventanas. El testero a la 64C queda abierto en los
 // dos pisos altos y los une una vidriera con un montante central.
 c(0,h*.5-.74,.28,10.654,h+1.48,17.906,blanco)
 c(2.254,h*.5-.75,-9.245,6.178,h+1.5,1.209,blanco)
 c(-5.113,h*.5-.75,-9.224,.393,h+1.5,1.183,cal)
 c(3.636,h*.5-.711,9.466,3.394,h+1.422,.653,blanco)
 c(-4.914,h*.5-.711,9.468,.783,h+1.422,.665,cal)
 c(-5.353,h*.5,.467,.145,h,2.224,perla)
 c(5.363,h*.5,1.492,.179,h,1.252,perla)
 for(let j=0;j<10;j++){
  const y=.37+paso*j
  // Foto desde el jardín de Altos del Parque. Ventanas estrechas,
  // paño claro y una franja vertical de vidrio junto al remate.
  paño(-1,-5.441,y+1.577,.469,1.987,2.983,celeste)
  for(const v of (j===9?[-1.708]:[-1.708,-3.367]))paño(-1,-5.336,y+1.711,v,.674,1.421,j%3?vidrio:humo)
  paño(-1,-5.336,y+1.636,4.627,1.387,1.953,j%3?agua:turquesa)
  if(d.detalle)for(const t of [.743,1.311,1.876,2.443])c(-5.563,y+t,.466,.066,.061,2.003,yeso)
  if(j===9)paño(-1,-5.335,y+1.772,-3.507,1.139,.423,humo)
  for(const [v,w] of [[-7.403,2.504],[-3.925,1.411],[4.61,1.229],[7.369,1.204]]){
   paño(1,5.349,y+1.571,v,w,1.647,j%2?celeste:verde)
   if(d.detalle&&w>2)c(5.416,y+1.527,v,.069,.076,w,cal)
  }
  hoja(2.811,y+1.604,-9.868,1.935,1.856,-1,j>7?vidrio:celeste)
  if(j<8){
   hoja(-2.866,y+1.546,-8.721,3.923,2.289,-1,j%3?celeste:verde,3)
   baranda(-2.839,y+.088,-9.454,4.099,1.542,-1)
  }
  if(!j)continue
  hoja(3.584,y+1.718,9.835,1.986,1.755,1,j%2?celeste:vidrio)
  hoja(-1.347,y+1.433,9.236,5.793,2.437,1,j%3?verde:vidrio,5)
  baranda(-1.324,y+.1,9.946,6.407,1.661,1)
 }
 hoja(-2.894,h-3.028,-8.735,4.053,5.684,-1,vidrio,3)
 c(-2.894,h-2.556,-8.884,4.088,.119,.13,blanco)
 c(-2.894,h-4.116,-8.897,.103,2.986,.127,blanco)
 baranda(-.197,h-5.854,-9.867,9.931,2.096,-1)
 c(.304,h-.144,-9.338,10.091,.289,1.252,cal)
 // Azotea gris, terraza de cristal y caja con abertura horizontal.
 c(0,h+.069,-.033,10.866,.169,19.712,cal)
 c(-.016,h+.194,-.056,10.637,.086,19.439,humo)
 for(const s of lados){
  c(s*5.359,h+.317,-.036,.159,.492,19.695,cal)
  c(.003,h+.316,s*9.733-.031,10.589,.486,.161,blanco)
 }
 c(.193,h+.262,7.744,10.042,.074,3.465,0xb3b6b0)
 c(3.761,h+.824,5.606,3.026,1.129,.064,verde)
 c(5.243,h+.891,6.926,.068,1.201,2.675,turquesa)
 c(5.247,h+1.487,6.929,.088,.061,2.739,aluminio)
 c(3.776,h+1.385,5.612,3.037,.054,.076,agua)
 c(2.826,h+.412,-8.452,3.025,.383,1.089,carbon)
 c(2.832,h+.618,-8.452,3.099,.047,1.137,yeso)
 c(-.651,h+1.982,.993,4.958,3.63,5.083,blanco)
 c(-.671,h+3.891,.976,5.117,.214,5.247,cal)
 c(-.653,h+2.105,-1.578,4.073,.893,.097,0x54696c)
 if(d.detalle)d.perfiles(-.653,h+2.122,-1.646,4.002,.841,.059,8,true,aluminio)
 c(-3.181,h+2.152,.927,.174,1.018,1.766,carbon)
 c(-3.591,h+1.562,.916,1.099,.139,2.207,cal)
 c(-.498,h+4.231,1.482,2.364,.483,2.837,yeso)
 for(const s of lados)d.viga(s*.841,h+4.427,1.506,s*.841,h+5.47+s*.245,1.506,.028,aluminio)
 // Planta baja y jardines hacia la 64B estimados.
 hoja(-1.282,2.108,9.259,5.956,2.696,1,vidrio,5)
 c(-1.301,3.651,10.495,6.546,.278,2.69,cal)
 c(-1.24,.027,12.387,5.157,1.758,6.246,yeso)
 for(const s of lados){
  c(-1.299+s*3.018,1.846,11.364,.284,3.469,.361,perla)
  c(s*4.632,.317,13.42,1.953,1.461,3.856,blanco)
  c(s*4.632,1.057,13.42,1.798,.083,3.72,0x677543)
  if(d.detalle)for(let j=0;j<6;j++)d.mata(s*4.616,1.099,11.991+.544*j,.794+.144*sin(j),j*2.76,0x567144)
 }
 d.orientar()
}

const [x,z]=punto(4.434,23.421),[r,s]=punto(0,8.443)
function vista(vista,nombre,u,v,y,i,j,inclinacion,campo){
 const [a,b]=punto(u,v),[m,l]=punto(i,j)
 return {vista,nombre,origen:[X,Z],ojo:[a,y,b],rumbo:atan2(m-a,b-l),inclinacion,campo}
}
const n='Torre blanca de la 64B'
export const rioTorre64B=[{
 id:'riomar-torre-64b',n,dir:'Carrera 64B entre calles 94 y 96 · Altos de Riomar',
 x,z,a:atan2(r-x,z-s),radio:157,elevacion:-.384,dibujar:torre,
 ocultar:[[X,Z]],edificio:{x:X,z:Z,nombre:n,h,ancho:10.8,encuadre:.473},
 alturaJuego:h,pisosJuego:10,alto:h+4.47,
 fuente:'https://blog.coninsa.co/sites/default/files/inline-images/CRH_Mapa%2520Sky96__Mesa%2520de%2520trabajo%25201-1.jpg',
 alcance:'Testero de vidrio, terraza y remate en la vista aérea. Lado blanco tras el jardín de Altos del Parque. Diez plantas estimadas. Frente de calle, primeros pisos, nombre y placa sin confirmar.',
 perspectivas:[
  vista('terraza','Hacia la terraza',12.955,-30.376,39.438,0,-3.651,.398,42),
  vista('ventanal','Ventanal superior',-4.613,-24.421,26.64,-1.11,-9.711,-.084,39),
  vista('lateral','Desde la 64B',-24.381,14.7,17.757,-3.455,1.145,-.204,53)
 ]
}]
