// Dos siluetas superpuestas en las vistas de las canchas del parque.
// La obra de la derecha se representa en la etapa de la foto, no terminada.
// Véanse las correspondencias, fechas y límites en rioFrenteBosques.md.
const {sin,cos,atan2,PI}=Math
const cal=0xeeeae0,piedra=0xd0cabe,gris=0x938b80,borde=0xc3bdaf,
      sombra=0x343637,antracita=0x454948,metal=0xabaeaa,hormigon=0xada69b
const frente=[-2409,-1508.7,-2.519],obra=[-2422.8,-1494.7,-2.455]
const alto=40.46,forjado=27.64
function pietra(d){
 d.orientar(...frente)
 const c=(x,y,z,w,h,f,t,a=0)=>d.caja(x,y,z,w,h,f,a,t)
 const vidrios=[0x3b5056,0x536469,0x45565d,0x535957,0x334447,0x5c6666]
 function vano(x,y,z,w,h,i,partes=2,a=0){
  const p=(u,j,v,l,m,s,t)=>c(x+cos(a)*u+sin(a)*v,y+j,z-sin(a)*u+cos(a)*v,l,m,s,t,a)
  p(0,0,.031,w+.125,h+.129,.095,antracita)
  p(0,0,.094,w,h,.047,vidrios[i%6])
  if(d.detalle){
   for(let k=1;k<partes;k++)p(w*(k/partes-.5),0,.135,.046,h,.039,metal)
   p(0,-h*.5-.056,.109,w+.215,.078,.251,piedra)
   if(w>2.61)p(0,h*.5-.334,.121,w,.044,.045,metal)
   else if(i%4===1)p(-w*.28,0,.118,w*.393,h-.022,.012,0x8e8e83)
  }
 }
 // El cuerpo se retira de la huella por el balcón y la esquina del estar.
 c(0,(alto+3.44)*.5,-.938,14.62,alto-3.44,15.378,cal)
 c(-6.886,(alto+3.44)*.5,6.41,.852,alto-3.44,5.29,cal)
 c(2.119,(alto+3.44)*.5,7.751,3.15,alto-3.44,2.11,cal)
 c(6.319,(alto+3.44)*.5,7.563,1.982,alto-3.44,1.83,cal)
 c(.206,(alto+3.44)*.5,7.552,.719,alto-3.44,3.024,piedra)
 c(.049,24.216,9.197,.482,41.642,.388,cal)
 c(.045,43.648,7.001,.459,1.024,4.604,cal)
 c(-7.319,21.922,-1.236,.274,37.144,4.892,piedra)
 // Zócalo opaco detrás de los vanos de estacionamiento.
 c(0,1.172,-.242,15.947,4.39,17.427,piedra)
 c(0,3.286,0,16.463,.308,18.24,cal)
 c(0,.146,.39,16.658,1.843,18.363,gris)
 for(const x of [-6.434,5.637]){
  const w=x<0?2.334:3.946
  c(x,1.824,8.491,w,2.591,.14,sombra)
  if(d.detalle)for(let i=0;i<12;i++)c(x,.661+i*.211,8.597,w,.034,.086,metal)
 }
 c(-1.594,1.611,8.613,5.9,2.91,.508,0x797568)
 vano(-1.63,1.827,8.89,4.863,2.404,4,4)
 c(-1.616,3.161,10.984,6.649,.289,4.868,cal)
 d.cieloRaso(-1.62,3.005,11.194,6.513,.065,4.404,0xd9c9a9)
 for(const x of [-4.431,1.199])c(x,1.303,12.977,.255,3.408,.288,antracita)
 c(-1.601,-.258,11.575,5.237,1.574,5.788,borde)
 for(let k=0;k<4;k++)c(-1.601,-.484-k*.079,14.613+k*.359,5.29,1.51-k*.138,.364,piedra)
 // Dos bandas ajardinadas a los lados de la plataforma, sin portería común.
 for(const x of [-5.896,2.833]){
  c(x,-.281,12.317,2.247,1.758,5.082,gris)
  c(x,.608,12.317,2.362,.185,5.184,cal)
  c(x,.711,12.317,2.066,.046,4.933,0x534235)
  for(let i=0;i<6;i++)d.mata(x+.341*sin(i*7),.713,10.382+i*.746,.82+.44*cos(x+i*2),i*3.822,[0x5f8641,0x7f983e,0x426b40][i%3])
 }
 for(let i=0;i<12;i++){
  const y=3.44+i*3.085
  // El extremo derecho es una pareja de ventanas cuadradas a distinta profundidad.
  vano(5.51,y+1.538,8.5,1.585,1.389,i+2)
  c(4.473,y+1.501,7.534,1.582,3.084,1.58,cal)
  c(3.693,y+1.48,8.524,.269,3.08,.728,cal)
  c(5.047,y+1.55,8.389,2.02,3.084,.298,cal)
  vano(2.392,y+1.615,8.808,1.306,1.509,i+3,1)
  c(2.227,y+2.49,9.075,2.759,.135,.604,piedra)
  // Logia profunda. El vidrio queda detrás del canto del forjado.
  vano(-3.389,y+1.403,6.749,5.672,2.49,i,4)
  c(-3.32,y+.038,8.018,6.273,.199,2.598,cal)
  c(-3.32,y+.218,9.282,6.292,.255,.181,piedra)
  d.cristalClaro(-3.3,y+.648,9.312,6.056,.795,.104,0x6c949f)
  c(-3.301,y+1.064,9.315,6.14,.055,.081,metal)
  if(d.detalle){
   for(const x of [-6.24,-4.771,-3.304,-1.835,-.366])c(x,y+.677,9.368,.039,.791,.044,antracita)
   for(const x of [-4.728,-1.859])d.cieloRaso(x,y+2.969,8.04,2.846,.056,2.337,0xd6d5cc)
   if(i%4===0){
    c(-5.574,y+.348,8.482,.97,.461,.638,0x956f55)
    d.mata(-5.551,y+.566,8.452,.976,i*1.75,0x4e6b43)
   }
  }
  // El paño junto a la torre en construcción se ve casi ciego desde las canchas.
  vano(-7.325,y+1.56,5.849,1.97,1.895,i+1,2,-PI*.5)
  vano(-7.325,y+1.484,-5.653,2.421,1.509,i+5,2,-PI*.5)
  vano(7.323,y+1.564,-7.145,1.284,1.356,i+3,2,PI*.5)
  for(const x of [-5.413,-1.542,3.519])vano(x,y+1.603,-8.626,x<0?2.527:3.957,1.447,i+Math.round(x)+8,x<0?2:3,PI)
 }
 // Se toman las superficies de los cuartos superiores del acta. Encaje estimado.
 c(0,alto-.119,0,14.936,.244,18.49,cal)
 c(0,alto+.056,-.313,14.61,.118,17.723,borde)
 for(const s of [-1,1]){
  c(s*7.312,alto+.377,-.31,.195,.652,17.92,cal)
  c(0,alto+.388,s*8.873-.309,14.74,.672,.179,cal)
 }
 c(.597,alto+1.406,.464,6.985,2.781,6.136,piedra)
 c(.917,alto+3.664,.894,6.077,1.877,5.446,0xd3cbb8)
 c(.911,alto+4.648,.882,6.298,.144,5.624,cal)
 for(const x of [-5.042,-.177])c(x,alto+1.382,5.58,.224,2.591,.216,cal)
 c(-2.663,alto+2.751,3.701,5.097,.216,4.175,cal)
 vano(4.099,alto+1.416,.87,1.684,.872,1,3,PI*.5)
 d.orientar()
}

// Fotograma de la obra. El hueco de las plantas queda abierto de lado a lado.
function estructura(d){
 d.orientar(...obra)
 const c=(x,y,z,w,h,f,t)=>d.caja(x,y,z,w,h,f,0,t)
 // El núcleo de circulación es lo único que se sigue por encima del último forjado.
 c(-.176,(forjado-.393)*.5,3.149,3.608,forjado+.393,4.861,hormigon)
 c(.192,.024,0,7.186,1.526,18.671,gris)
 c(-.152,forjado+1.751,3.166,3.501,3.686,4.642,0x8d8374)
 c(.264,forjado+3.996,2.936,1.557,1.762,1.681,gris)
 for(let i=0;i<9;i++){
  const y=.748+2.988*i,t=i%3===1?0xb2a89d:hormigon
  c(-.024,y+2.864,.037,7.401,.248,19.817,t)
  for(const x of [-3.064,3.064]){
   c(x,y+2.697,.011,.321,.307,18.478,gris)
   for(const z of [-8.212,-4.052,.038,4.262,8.531]){
    c(x,y+1.361,z,.361,2.798,.537,t)
    if(d.detalle)c(x,y+2.562,z,.447,.315,.751,0x9e9789)
   }
  }
  for(const z of [-8.212,-4.052,.038,4.262,8.531])c(0,y+2.651,z,6.171,.316,.308,gris)
  if(d.detalle){
   for(const z of [-9.824,9.927])c(.033,y+2.783,z,7.115,.064,.074,gris)
   for(const s of [-1,1])c(3.685*s,y+2.799,.036,.056,.075,19.58,0x877e71)
   // Dos tramos de escalera alrededor del núcleo visto de canto.
   for(const s of [-1,1])for(let k=0;k<9;k++)
    c(s*2.051,y+.078+k*.166+(s===1?1.494:0),3.092+s*(k-4)*.275,.746,.184,.303,gris)
   c(0,y+1.406,4.542,4.635,.18,.785,gris)
  }
 }
 // El hormigón termina en el canto de la cubierta. Las varillas solo aparecen de cerca.
 if(d.detalle){
  for(const x of [-2.896,2.865])for(const z of [-8.194,-4.135,.022,4.177,8.47])
   for(const s of [-1,1])d.viga(x+s*.12,forjado-.17,z,x+s*.136,forjado+.547,z,.022,0x725445)
  for(const s of [-1,1])for(let j=0;j<8;j++)
   c(s*1.654-.11,forjado+2.685,1.006+j*.627,.078,2.643,.072,0x624a37)
 }
 d.orientar()
}

function sitio(o,id,n,dir,h,pisosJuego,alto,ancho,cam,tomas,dibujar,fuente,alcance){
 const [X,Z,A]=o,g=(u,v)=>[X+u*cos(A)+v*sin(A),Z-u*sin(A)+v*cos(A)]
 const [u,v,i,j,elevacion]=cam,[x,z]=g(u,v),[p,r]=g(i,j)
 const perspectivas=tomas.map(([vista,nombre,m,Y,l,s,t,inclinacion,campo])=>{
  const [a,b]=g(m,l)
  return {vista,nombre,origen:[X,Z],ojo:[a,Y,b],rumbo:atan2(s-m,l-t)-A,inclinacion,campo}
 })
 return {id,n,dir:dir+' · Altos de Riomar',x,z,a:atan2(p-x,z-r),elevacion,radio:148,
  ocultar:[[X,Z]],alturaJuego:h,pisosJuego,alto,
  edificio:{x:X,z:Z,h,ancho,nombre:n,encuadre:.437},perspectivas,dibujar,fuente,alcance}
}

export const rioFrenteBosques=[
 sitio(frente,'riomar-pietra-bianca','Pietra Bianca','Calle 94 con carrera 55',
  alto,13,alto+4.72,14.936,[-4.311,26.934,-.89,8.786,-.35],[
   ['juegos','Silueta desde el parque',13.68,10.77,78.87,0,5.75,-.167,39],
   ['logias','Logias y paño de ventanas',-12.87,26.76,24.71,-.498,8.366,.056,47],
   ['tapas','Remate sobre la medianera',21.68,48.552,15.912,-.674,1.628,.262,48]
  ],pietra,'https://visit.barranquilla.gov.co/planes/parque-bosques-del-norte',
  'Alzado blanco, balcón rehundido, huecos y coronación vistos desde el parque. El expediente acredita doce viviendas y estacionamiento. Se estiman los trece niveles, la entrada y las caras ocultas.'),
 sitio(obra,'riomar-obra-bosques','Estructura frente al parque','Calle 94 entre las carreras 54 y 55',
  forjado,9,forjado+4.877,7.401,[.18,27.22,-.162,3.128,-.397],[
   ['doble','Superposición desde las canchas',99.88,14.642,26.346,0,2.888,-.087,31],
   ['losa','Placas vistas y núcleo de la obra',13.922,19.821,20.712,.473,3.114,.113,52]
  ],estructura,'https://www.elheraldo.co/barranquilla/2018/06/27/piden-cubierta-para-poder-entrenar-en-el-dia-511864/',
  'Hipótesis de nueve losas y núcleo superior según dos fotos, una de 2018. El punto de Viverdi 94 está cerca. Falta confirmar el nombre y el estado actual de esta estructura.')
]
