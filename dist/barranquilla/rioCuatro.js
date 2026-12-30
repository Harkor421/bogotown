// Tres plantas de cuatro pisos y un ala baja. Contraste de las cubiertas y los linderos
// con dos vistas desde Duville en norte/rioCuatro.md.
// Contornos © colaboradores de OpenStreetMap, ODbL.
const {sin,cos,atan2}=Math
const marfil=0xefe9dc,metal=0x423f39,humo=0x4b5459,piedra=0xc6b9a5,
 arena=0xdacbb5,cal=0xe3dfd8,ocre=0xb88b62
// X, Z, ángulo, eje de llegada, andén, semiancho, frente, tono de muro, altura.
const lotes=[
 [-1311.7,-1195,1.178097,-1.015,11.192,7.464,4.009,arena,12.48],
 [-1628.3,-1237.8,-.392699,-.576,17.054,8.323,7.516,cal,12.48],
 [-1593.2,-1423.2,-.527689,1.251,13.217,6.816,7.096,ocre,12.48],
 [-1578.3,-1421.7,-.478602,1.066,19.406,4.745,14.812,marfil,6.48]
]
const punto=([x,z,A],u,v)=>[x+u*cos(A)+v*sin(A),z-u*sin(A)+v*cos(A)]
function pintar(d,i){
 const [x,z,A,g,,a,f,color,alto]=lotes[i]
 d.orientar(x,z,A)
 const b=(u,y,v,w,h,t,c)=>d.caja(u,y,v,w,h,t,0,c)
 function tramo(l,r,t,o){
  const u=(l+r)/2,v=(t+o)/2,w=r-l,L=o-t
  b(u,alto/2-.639,v,w,alto+.684,L,color)
  b(u,alto-.191,v,w,.212,L,marfil)
  b(u,alto-.0425,v,w-.022,.085,L-.027,i===1?0xb6b1aa:0xd1c4af)
  if(d.detalle&&w>5)
   for(let j=1;j<w/3;j++)b(l+j*2.94,alto+.006,v,.026,.014,L-.181,0x999183)
 }
 function ventana(u,y,v,w,h,k=3,c=humo){
  b(u,y,v+.042,w,h,.096,metal)
  b(u,y,v+.094,w-.115,h-.125,.045,c)
  if(!d.detalle)return
  const lado=sin(u+y*2.7)
  if(lado<.633)b(u+w*.27*(lado>0?1:-1),y,v+.137,w*.33,h-.192,.028,0xc5bcb0)
  d.cristalClaro(u,y,v+.172,w-.126,h-.108,.037,0x707b7f)
  d.perfiles(u,y,v+.199,w-.086,h-.076,.046,k,false,metal)
  b(u,y-h/2,v+.133,w+.105,.069,.342,piedra)
 }
 function costado(u,v,w,s=1){
  for(let j=0;j<(i===3?2:4);j++){
   const y=1.781+3.12*j
   b(u+.031*s,y,v,.08,1.434,w,metal)
   b(u+.087*s,y,v,.039,1.311,w-.132,i===2?0x483d34:humo)
   if(!d.detalle)continue
   b(u+.12*s,y,v,.039,1.32,.064,metal)
   b(u+.123*s,y-.751,v,.254,.066,w+.121,piedra)
  }
 }
 function acceso(){
  b(g,.915,f+.062,1.789,3.008,.149,metal)
  b(g,.936,f+.131,1.539,2.816,.092,i===1?humo:0x724934)
  b(g,2.735,f+.458,2.604,.175,1.226,i?marfil:piedra)
  if(!d.detalle)return
  b(g+.511,1.243,f+.241,.052,.91,.074,marfil)
  b(g,2.149,f+.195,1.462,.265,.039,humo)
  if(i===1)d.cristalClaro(g,1.273,f+.194,1.407,1.797,.029,0x577079)
 }
 function cochera(u,w){
  b(u,.987,f+.068,w,2.932,.161,metal)
  if(!d.detalle)return
  b(u,1.098,f+.153,w-.257,2.553,.042,i===1?0x777879:0x795946)
  d.perfiles(u,1.094,f+.197,w-.141,2.412,.044,8,true,metal)
  b(u,1.103,f+.229,.069,2.437,.081,metal)
 }
 function jardin(u,v,w){
  b(u,.267,v,w,1.049,.791,piedra)
  for(let j=0;j<3;j++){
   const p=u+w*(j-1)*.295
   d.esfera(p,.811,v,w*.207,.334,.468,j?0x607b4c:0x475934)
   if(d.detalle)d.mata(p,.797,v+.18,1.012,i*4+j,0x6c8543)
  }
 }
 if(i===0){
  // El fondo comparte 9,28 m de lindero con la 592. No abrir huecos allí.
  tramo(-a,a,-3.976,f)
  acceso()
  cochera(-4.624,4.293)
  ventana(3.951,1.54,f,5.46,1.533,5)
  for(let j=1;j<=3;j++){
   const y=1.523+j*3.12
   for(const u of [-5.682,-3.267,2.161,5.254])
    ventana(u,y,f,u<0?1.747:2.467,1.683,2)
   ventana(g,y-.216,f,1.151,2.095,2,0x67767c)
   b(.011,y-1.121,f+.065,14.79,.155,.305,piedra)
  }
  costado(-a,.711,2.675,-1)
  costado(a,-1.608,1.494)
  jardin(4.07,5.316,4.528)
 }else if(i===1){
  // El escalón hacia el fondo no se extiende a los edificios 032 y 033.
  tramo(-8.368,8.211,-.16,f)
  tramo(-6.764,8.211,-5.136,-.16)
  tramo(3.067,8.211,-7.587,-5.136)
  acceso()
  cochera(-5.179,5.255)
  cochera(3.01,3.192)
  ventana(6.527,1.612,f,2.031,1.411,2)
  for(let j=1;j<4;j++){
   const y=1.564+3.12*j
   b(-.068,y,f+.05,15.953,1.815,.126,0x867f74)
   for(const u of [-6.403,-3.308,-.229,2.87,5.969])
    ventana(u,y,f+.075,2.883,1.596,3,j===2?0x525f66:0x465057)
   b(-.042,y+.995,f+.192,16.199,.189,.471,marfil)
  }
  for(const v of [-4.638,.404,4.663])costado(8.211,v,2.537)
  costado(-8.368,4.218,2.753,-1)
  jardin(6.496,8.668,2.275)
 }else if(i===2){
  tramo(-a,a,-7.174,f)
  acceso()
  cochera(-3.498,4.962)
  ventana(4.715,1.78,f,2.893,1.453,2)
  // El lateral hacia los números menores es el expuesto a Duville.
  for(const [v,w] of [[-4.626,1.302],[-1.641,2.509],[2.699,1.438],[5.09,1.372]])
   costado(a,v,w)
  costado(-a,3.618,2.667,-1)
  for(let j=1;j<=3;j++){
   const y=1.656+j*3.12
   ventana(-4.091,y,f,3.854,1.691,3,0x514136)
   ventana(.045,y,f,2.471,1.445,2,0x58473c)
   ventana(4.268,y,f,3.183,1.691,3,0x59493c)
   b(.034,y-1.019,f+.051,13.448,.116,.271,0xcaa280)
  }
  b(a+.068,11.947,-.053,.252,.254,14.205,0x6a5441)
  b(.04,11.947,f+.068,13.617,.254,.252,0x6a5441)
  jardin(4.849,8.413,3.138)
 }else{
  // La 478 sube hacia la calzada. Sobresale casi un metro hacia la 718.
  tramo(-4.288,5.19,-1.527,f)
  tramo(-4.153,1.042,-14.774,-1.527)
  tramo(-5.126,-4.288,3.297,9.288)
  b(1.066,1.573,f+.059,1.53,2.792,.177,metal)
  b(1.066,1.631,f+.136,1.329,2.513,.134,0x7f5b44)
  b(1.519,1.626,f+.223,.059,.535,.078,piedra)
  b(.986,3.095,f+.366,2.456,.167,1.337,piedra)
  b(-1.969,1.654,f+.068,4.03,2.749,.156,metal)
  b(-1.969,1.63,f+.173,3.876,2.604,.11,0x846b5d)
  if(d.detalle)d.perfiles(-1.969,1.727,f+.231,3.747,2.326,.048,8,true,metal)
  ventana(3.472,1.938,f,2.399,1.282,2)
  ventana(-1.99,4.693,f,3.788,1.496,3)
  ventana(2.572,4.693,f,3.642,1.496,3)
  b(.395,3.481,f+.046,9.281,.164,.308,piedra)
  for(const v of [1.067,5.138,10.606])costado(5.19,v,1.939)
  for(const v of [-4.937,-11.772])costado(1.042,v,2.487)
  jardin(3.713,15.86,2.371)
 }
 d.orientar()
}
function toma(i,vista,nombre,u,v,y,tu,tv,ty,campo=57){
 const o=lotes[i],[x,z]=punto(o,u,v),[X,Z]=punto(o,tu,tv)
 return {vista,nombre,origen:o.slice(0,2),ojo:[x,y,z],rumbo:atan2(X-x,z-Z),
  inclinacion:atan2(y-ty,Math.hypot(x-X,z-Z)),campo}
}
function destino(i,id,n,dir,fuente,alcance,otra){
 const lot=lotes[i],[X,Z,A,g,v,a,f,,alto]=lot,[x,z]=punto(lot,g,v)
 return {id:'riomar-'+id,n,dir:dir+' · Riomar',x,z,a:-A,radio:142,
  elevacion:-.102,alturaJuego:alto,pisosJuego:i===3?0:4,ocultar:[[X,Z]],
  perspectivas:[
   toma(i,'planta','Planta y retiro',0,v,i===3?36.6:31.46,0,.55,alto-.96,63),
   otra
  ],
  edificio:{x:X,z:Z,h:alto,ancho:a*2,nombre:n,encuadre:.523},
  fuente,alcance:alcance+' Acceso y distribución de ventanas estimados.',
  dibujar(d){pintar(d,i)}}
}
const pano=t=>'https://urbatichomes.com/wp-content/uploads/2022/02/Duville-T'+t+'-Pano1-A.jpg'
export const rioCuatro=[
 destino(0,'ala-84','Ala de cuatro pisos junto a Turín','Calle 84 entre las carreras 59 y 59B',
  pano(1),'Coincidencia parcial de la cubierta con la vista desde Duville. Frente sin verificar.',
  toma(0,'union','Encuentro con el bloque gris',-11.811,-.081,26.318,-3.051,-3.302,12.431,65)),
 destino(1,'escalones-58','Edificio con dos retranqueos de fondo','Carrera 58 entre calles 85 y 86',
  'https://www.openstreetmap.org/way/675205031',
  'El fondo tiene dos quiebres. Sin imagen propia confirmada. Número y materiales pendientes.',
  toma(1,'fondo','Escalones junto al lindero',.012,-6.573,28.316,-.081,-2.227,12.48,65)),
 destino(2,'ocre-59b','Costado ocre de la 59B','Carrera 59B entre las calles 85 y 86',
  pano(3),'Franja superior ocre y huecos oscuros en una vista lejana. Planta baja y frente pendientes.',
  toma(2,'costado','Desde los tejados bajos',22.124,10.919,14.562,6.804,.45,10.446,53)),
 destino(3,'ala-clara-59b','Casa del ala estrecha','Carrera 59B cerca del #85-100',
  pano(3),'Franja de cubierta clara frente al costado ocre. Dos niveles provisionales. Sin foto del acceso.',
  toma(3,'fondo','Ala posterior y saliente',4.883,-9.374,19.007,-.314,-5.873,6.443,68))
]
