// Riomar. Las fotografías, las huellas y los límites de lo observado
// están en source/barranquilla/norte/rioNegocios.md.
const {sin,cos}=Math
const acero=0x777775,claro=0xf2ecdd,piedra=0xc9b092,sombra=0x384148,metal=0x2c3134,
      hierro=0x646261,vidrio=0x587081,reflejo=0x7c959e,humo=0x485e6c

function piezas(d){
 const c=(x,y,z,w,h,f,t,a=0)=>d.caja(x,y,z,w,h,f,a,t)
 function ventana(x,y,z,w,h,n,t=vidrio,m=metal){
  c(x,y,z,w,h,.089,t)
  if(!d.detalle)return
  for(let s=0;s<=n;s++)c(x+w*(s/n-.5),y,z+.059,.034,h,.062,m)
  for(let s of [-1,1])c(x,y+s*h/2,z+.067,w+.054,.056,.082,m)
 }
 function antepecho(x,y,z,w,n){
  c(x,y+.502,z,w,.978,.063,reflejo)
  c(x,y+1.007,z,w+.05,.047,.086,acero)
  if(!d.detalle)return
  for(let j=0;j<=n;j++)c(x+w*(j/n-.5),y+.51,z+.013,.035,1.03,.071,acero)
 }
 function seto(x,y,z,w,t=0x5e7b3f){
  if(!d.detalle){c(x,y+.155,z,w,.34,.452,t);return}
  const n=Math.ceil(w*3.72)
  for(let j=0;j<n;j++){
   const u=x+w*((j+.5)/n-.5),v=z+.084*sin(11*j)
   d.esfera(u,y+.14+.037*cos(j*3.61),v,.241,.198,.268,j%3?t:0x799345)
   if(j%4===2)d.esfera(u+.041,y+.279,v+.103,.089,.074,.106,0xb96c64)
  }
 }
 function escalera(x,y,z,w,n,h,f,t){
  for(let k=0;k<n;k++){
   const a=y-k*h,b=z+k*f
   c(x,a-.48,b,w,.928,f+.014,t)
   if(d.detalle)c(x,a-.014,b+.021,w+.035,.038,f+.035,claro)
  }
 }
 return {c,ventana,antepecho,seto,escalera}
}

// Carrera 59 con calle 84. Dos pisos de vestíbulo seguidos por
// catorce plantas de vivienda con bandas continuas sobre la carrera.
function angolo(d){
 const a=2.657875
 d.orientar(-1300.1,-1137.5,a)
 const {c,ventana,antepecho,seto,escalera}=piezas(d)
 const crema=0xdac7a0,ocre=0xc3ab80,aluminio=0x999d98,perfil=0xbfc2bc
 c(0,24.48,-1.227,22.706,51.84,19.617,crema)
 c(0,3.372,9.828,22.863,8.781,2.608,crema)
 // El vestíbulo tiene tres paños altos y la placa a la izquierda.
 for(const x of [-6.794,0,6.794]){
  const w=x?4.944:5.722
  ventana(x,5.982,11.186,w,2.556,4,x?vidrio:reflejo,aluminio)
  if(x<0)continue
  ventana(x,2.229,11.186,w,2.948,4,x?vidrio:humo,aluminio)
  c(x,3.255,11.256,w,.065,.047,perfil)
  if(!x){
   c(0,1.833,11.261,w,.331,.067,0x9ba9a8)
   for(const s of [-1,1])c(s*.121,1.859,11.353,.034,.741,.053,aluminio)
  }
 }
 c(-6.746,2.627,11.151,4.595,.846,.038,crema)
 d.panel(-6.746,2.637,11.194,0,3.387,.584,'langolo-59',g=>{
  g.textAlign='center'
  g.font='bold 81px Arial'
  g.fillStyle='#bcbeb9';g.fillText('L’ANGOLO 59',516,84,983)
  g.fillStyle='#343636';g.fillText('L’ANGOLO 59',510,78,983)
  g.font='31px Arial';g.fillText('Cra. 59 N° 82-63',655,119,657)
 })
 c(0,.137,11.542,6.441,1.199,1.142,piedra)
 escalera(0,.734,12.24,6.335,8,.185,.359,piedra)
 for(const s of [-1,1]){
  for(let j=0;j<8;j++)c(s*3.294,.413-j*.185,12.24+j*.359,.262,1.08,.374,piedra)
  d.viga(s*3.294,1.028,12.071,s*3.294,-.433,14.953,.081,acero)
  c(s*7.377,-.289,12.709,7.76,.689,1.963,ocre)
  c(s*7.377,.079,12.709,7.852,.077,2.031,piedra)
  seto(s*7.367,.146,12.536,7.451)
  c(s*7.376,-.426,14.107,7.738,.318,.792,0x719247)
 }
 d.adoquin(0,16.881,6.758,3.48,piedra)
 // El borde de cada losa corre por todo el frente. Las tres barandas
 // quedan separadas por los dos machones con ventanas estrechas.
 for(let k=0;k<14;k++){
  const y=7.84+3.04*k
  c(0,y-.071,.001,24.047,.212,22.697,claro)
  c(0,y+.367,11.413,24.13,.971,.312,crema)
  for(const [x,w] of [[-8.523,6.86],[-.325,5.737],[8.298,7.272]]){
   ventana(x,y+1.496,8.65,w*.878,2.654,4,k%3?vidrio:humo,perfil)
   antepecho(x,y+.852,11.215,w,4)
  }
  for(const x of [-4.145,3.606]){
   c(x,y+1.423,9.746,1.931,2.928,2.371,ocre)
   ventana(x+.374,y+1.708,10.986,.765,1.69,1,reflejo,perfil)
   if(d.detalle){
    c(x+.374,y+2.159,11.061,.8,.071,.153,claro)
    for(let j=0;j<7;j++)c(x-.402,y+.997+.24*j,10.972,.814,.056,.095,0xaf9f80)
   }
  }
  for(const s of [-1,1]){
   c(s*11.861,y+.085,-.133,.283,.385,22.571,crema)
   for(const z of [-7.034,-1.341,4.186]){
    c(s*11.398,y+1.452,z,.111,1.887,3.273,k%2?humo:vidrio)
    if(d.detalle)c(s*11.469,y+1.452,z,.104,1.918,.054,aluminio)
   }
   c(s*11.85,y+1.036,9.903,.064,1.348,2.537,reflejo)
   c(s*6.005,y+1.519,-11.094,4.39,1.615,.138,humo)
  }
 }
 c(0,50.286,0,24.021,.229,22.807,crema)
 for(const s of [-1,1]){
  c(0,50.786,s*11.391,23.987,.774,.096,perfil)
  c(s*11.945,50.786,0,.094,.774,22.803,perfil)
 }
 c(2.278,51.285,-2.293,6.828,1.781,6.974,ocre)
 d.orientar()
 d.arbol(-1300.1+cos(a)*10.782+sin(a)*16.681,-1137.5-sin(a)*10.782+cos(a)*16.681,8.521,'palma')
}

// E57. Los bloques de color arena giran sobre el dintel y en los
// costados de los balcones. El jardín bajo la terraza queda abierto.
function e57(d){
 const a=2.492593
 d.orientar(-1737.9,-1131.2,a)
 const {c,ventana,antepecho,seto,escalera}=piezas(d)
 const miel=0xd4ba8e,marfil=0xe3d4be,teca=0x875035,caliza=0xc0a277,pasto=0x688737
 // Las tres plantas bajas de vivienda muestran bloques individuales.
 function celosia(x,y,z,w,p){
  c(x,y+1.36,z,w,2.72,.34,caliza)
  if(!d.detalle)return
  const n=Math.round(w/.338),l=w/n
  for(let i=0;i<17;i++){
   if(p>2){
    c(x,y+.08+i*.16,z+.237,w+.096,.081,.172,i%2?miel:marfil)
   }else for(let j=0;j<n;j++){
    const u=x+(j+.5)*l-w*.5,t=(i+j)%2
    c(u,y+.081+i*.16,z+.211,l*.983,.128,.169,t?miel:marfil,t?.294:-.294)
   }
  }
 }
 c(.131,15.05,-1.228,13.703,32.3,22.858,miel)
 c(.124,2.111,11.28,13.781,5.358,2.309,sombra)
 for(let k=0;k<8;k++){
  const y=4.003+k*3.007
  c(.094,y-.076,11.235,14.074,.245,4.883,marfil)
  c(.116,y-.069,-1.612,14.018,.194,22.92,marfil)
  for(const [x,w] of [[-5.97,1.947],[-.461,5.42],[4.687,1.479]]){
   ventana(x,y+1.409,10.267,w*.924,2.487,3,k%2?vidrio:reflejo,metal)
   antepecho(x,y+.066,13.498,w,Math.ceil(w/1.337))
  }
  for(const [x,w] of [[-4.105,1.851],[3.094,1.686],[6.218,1.512]]){
   c(x,y+1.366,11.593,w-.063,2.754,2.833,miel)
   celosia(x,y+.059,13.161,w,k)
  }
  for(const s of [-1,1]){
   for(const z of [-8.711,-2.568,4.019]){
    c(.131+s*6.856,y+1.35,z,.153,1.891,3.97,humo)
    if(d.detalle)c(.129+s*6.962,y+1.35,z,.104,1.969,.041,metal)
   }
   c(.131+s*6.935,y+1.409,11.893,.102,2.486,1.643,caliza)
   c(.131+s*6.969,y+.51,10.845,.062,.972,1.414,reflejo)
   c(s*3.433,y+1.434,-12.714,4.887,1.926,.143,vidrio)
  }
 }
 c(.047,27.976,11.122,14.128,.267,4.764,marfil)
 ventana(.078,29.482,10.26,11.171,2.443,7,humo)
 antepecho(.064,28.15,13.251,13.853,10)
 c(.107,31.054,-1.246,14.032,.292,23.097,marfil)
 // Terraza a la altura del vestíbulo y espejo de agua en L.
 c(.012,.099,17.322,14.192,2.298,10.417,hierro)
 c(.026,1.27,17.238,14.213,.142,10.684,marfil)
 c(-3.919,1.359,16.214,5.908,.061,7.145,pasto)
 c(-2.897,1.368,20.292,8.218,.078,.861,0x416668)
 c(.728,1.382,16.207,.889,.062,7.361,0x39565c)
 seto(-3.528,1.407,19.421,6.64)
 for(const z of [20.814,19.815])c(-2.931,1.412,z,8.145,.182,.124,claro)
 c(-4.721,1.733,21.061,4.318,.739,.468,0x959e5b)
 c(-2.013,-.081,23.257,4.046,.731,.862,marfil)
 seto(-2.011,.329,23.251,3.875,0x7c8645)
 for(let j=0;j<23;j++)c(-6.885+.202*j,1.969,21.278,.046,1.372,.055,metal)
 c(-4.672,2.669,21.272,4.56,.065,.098,teca)
 // Caja de portería, dintel, mampara en listones y celosía vertical.
 c(3.972,2.874,16.718,5.731,3.091,8.178,marfil)
 c(2.359,4.506,17.246,8.818,.355,9.636,marfil)
 ventana(1.855,2.902,20.873,6.345,2.952,5,humo,teca)
 if(d.detalle)for(let k=0;k<38;k++)c(1.366,1.456+.076*k,21.018,5.307,.039,.141,teca)
 c(4.636,2.849,21.042,1.118,3.072,.191,metal)
 c(5.97,2.866,21.012,1.968,3.212,.274,caliza)
 if(d.detalle)for(let j=0;j<27;j++)for(let k=0;k<7;k++){
  const u=(j+k)%2
  c(5.104+k*.288,1.328+j*.12,21.238,.27,.102,.161,u?miel:marfil,u?.31:-.31)
 }
 for(let k=0;k<5;k++)c(-1.019+k*1.105,4.289,21.658,.115,.026,.119,0xffeaba)
 c(3.661,1.25,22.612,6.552,.197,.696,claro)
 escalera(2.179,1.272,23.107,3.268,10,.184,.39,piedra)
 for(let k=0;k<10;k++)c(5.228,.488-.157*k,23.116+.397*k,2.842,1.496,.406,pasto)
 c(-3.335,.208,22.588,7.406,2.067,.195,metal)
 if(d.detalle)for(let k=0;k<21;k++)c(-3.43,-.365+.075*k,22.708,7.178,.037,.111,hierro)
 d.adoquin(2.128,27.756,4.325,2.972,piedra)
 d.adoquin(-3.468,25.65,6.219,6.051,piedra)
 d.orientar()
 for(const [x,z,h] of [[-4.129,27.365,9.124],[4.91,27.518,10.213]]){
  d.arbol(-1737.9+cos(a)*x+sin(a)*z,-1131.2-sin(a)*x+cos(a)*z,h)
 }
}

// Soho 84. El mirador tiene un chaflán vidriado. La franja de
// lamas vertical en el extremo derecho sube junto a los ventanales.
function soho(d){
 const a=-2.05913
 d.orientar(-1381.5,-1048.2,a)
 const {c,ventana,antepecho,seto,escalera}=piezas(d)
 const blanco=0xf1f1ea,grafito=0x292935,plata=0xb8c0c1,petroleo=0x334c5d,gris=0x878988
 c(.021,15.024,-1.116,10.467,32.352,22.774,blanco)
 c(4.235,15.673,11.143,1.545,30.894,1.864,sombra)
 c(5.141,15.532,11.236,.214,31.032,2.085,blanco)
 c(2.864,17.651,11.081,1.182,27.086,2.447,blanco)
 c(-4.819,17.627,11.072,.686,27.062,2.836,blanco)
 for(let k=0;k<9;k++){
  const y=4.254+k*2.98
  c(0,y-.101,10.963,10.528,.254,3.103,blanco)
  ventana(-2.491,y+1.27,10.304,3.831,2.378,3,humo,plata)
  c(-2.503,y+.238,12.478,3.957,.571,.267,blanco)
  antepecho(-2.498,y+.517,12.462,3.835,3)
  // Tres caras de vidrio unen el balcón izquierdo al machón blanco.
  c(.746,y+1.423,11.068,2.556,2.877,2.414,blanco)
  ventana(.509,y+1.579,12.353,2.126,2.057,1,k%3?petroleo:vidrio,plata)
  c(1.914,y+1.573,12.259,.748,2.061,.084,petroleo,.313)
  c(1.917,y+.239,12.242,.774,.568,.301,blanco,.313)
  for(const y1 of [y+.589,y+1.608,y+2.587]){
   c(.521,y1,12.419,2.163,.052,.062,plata)
   c(1.927,y1,12.328,.764,.055,.055,plata,.313)
  }
  c(2.125,y+1.579,12.278,.043,2.072,.088,plata)
  const n=d.detalle?19:6
  for(let j=0;j<n;j++)c(4.235,y+(j+.5)*2.98/n,12.185,1.578,1.497/n,.173,gris)
  for(const s of [-1,1]){
   for(const z of [-9.723,-3.038,3.545,8.16]){
    c(.021+s*5.246,y+1.489,z,.105,1.551,2.626,k%2?vidrio:humo)
    if(d.detalle)c(.021+s*5.302,y+1.489,z,.086,1.576,.033,plata)
   }
   c(s*2.304,y+1.522,-12.539,2.885,1.586,.123,petroleo)
  }
 }
 c(.02,31.102,-.084,10.607,.195,25.243,blanco)
 c(2.512,31.891,-5.836,4.196,1.383,6.11,blanco)
 // Marquesina negra, descansillo, placa sobre el murete y palmas.
 c(.353,3.957,12.758,10.191,.522,5.394,grafito)
 c(.355,3.688,12.734,10.034,.044,5.242,blanco)
 c(.145,.142,12.047,7.907,1.788,3.62,blanco)
 ventana(.472,2.28,10.363,5.736,2.468,4,petroleo,metal)
 for(const x of [-3.257,3.294])c(x,1.574,13.302,.673,4.487,1.413,blanco)
 c(5.243,.354,14.227,.178,2.902,8.093,blanco)
 c(-4.215,.173,15.579,3.946,1.962,.273,blanco)
 c(-4.166,1.633,15.519,3.864,.952,.095,petroleo)
 d.panel(-4.273,.557,15.744,0,2.125,.419,'soho-calle-84',g=>{
  g.fillStyle='#454649';g.textAlign='left'
  g.font='italic 94px Arial';g.fillText('S O H O',28,99,768)
  g.font='italic 52px Arial';g.fillText('84',775,101,214)
 })
 escalera(1.58,1.018,14.029,2.603,8,.179,.378,piedra)
 for(const x of [.206,2.954]){
  d.viga(x,1.895,13.84,x,.496,16.79,.054,metal)
  for(const j of [0,4,7])c(x,1.381-.18*j,14.07+j*.38,.058,.912,.051,metal)
 }
 c(-1.041,.221,14.844,2.436,1.874,2.113,blanco)
 seto(-1.029,1.187,15.405,2.131)
 d.adoquin(1.621,18.306,3.522,3.354,piedra)
 d.orientar()
 for(const [x,z,h] of [[-1.353,16.598,4.641],[4.044,16.346,4.89]]){
  d.arbol(-1381.5+cos(a)*x+sin(a)*z,-1048.2-sin(a)*x+cos(a)*z,h,'palma')
 }
}

export const rioNegocios=[
 {id:'riomar-langolo',pisosJuego:16,n:'L’Angolo 59',dir:'Carrera 59 #82-63 · Riomar',
  x:-1284.447,z:-1156.545,a:-2.574,elevacion:-.185,radio:149,
  ocultar:[[-1300.1,-1137.5]],dibujar:angolo,alcance:'Escalera y doble altura del acceso, placa y balcones de la carrera 59',
  edificio:{x:-1300.1,z:-1137.5,h:50.4,ancho:24.51,encuadre:.48,nombre:'L’Angolo 59'},
  fuente:'https://cl.theinformationspot.com/c/barranquilla/edificio-de-apartamentos/edificio-langolo-59'},
 {id:'riomar-e57',pisosJuego:10,n:'Edificio E57',dir:'Carrera 57 #85-65 · Riomar',
  x:-1717.197,z:-1158.49,a:-2.493,elevacion:-.154,radio:139,
  ocultar:[[-1737.9,-1131.2]],dibujar:e57,alcance:'Balcón de acceso, jardín, canales de agua y celosías de hormigón',
  edificio:{x:-1737.9,z:-1131.2,h:31.2,ancho:14.56,encuadre:.49,nombre:'Edificio E57'},
  fuente:'https://www.oaustudio.com/work-1/edificio-e57'},
 {id:'riomar-soho-84',pisosJuego:10,n:'Soho 84',dir:'Calle 84 #57-40 · Riomar',
  x:-1404.658,z:-1063.9,a:2.164,elevacion:-.16,radio:138,
  ocultar:[[-1381.5,-1048.2]],dibujar:soho,alcance:'Acceso, marquesina, mirador de vidrio y persianas del frente',
  edificio:{x:-1381.5,z:-1048.2,h:31.2,ancho:10.69,encuadre:.49,nombre:'Soho 84'},
  fuente:'https://www.habitatpci.com/inmueble/soho-84/'}
]
