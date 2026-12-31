// Fuentes y alcance de las plantas en villaPasos.md.
// Las cámaras de patio se colocan dentro de la separación entre casas.
import {casa as levantar,marfil,nieve,alum,acero} from './villaCasas49C.js'
import {cota} from './terreno.js'
import {alero,vano} from './villaPatios50.js'
import {doble} from './villaCurva99.js'
const {cos,sin,atan2}=Math
const arena=0xc2b192,gris=0x6d716a,sombra=0x3e4c51
function casa(q,id,n,dir,fuente,nota,calle,arriba,l,s,arte,vistas){
 const i=q.frentePropio,[x,z]=q.p[i],[m,v]=q.p[(i+1)%q.p.length],a=atan2(z-v,m-x)
 function altura(u,w){return cota(q.x+x+cos(a)*u+sin(a)*w,q.z+z-sin(a)*u+cos(a)*w)-cota(q.x,q.z)}
 q.portada=true
 const detalle=k=>arte(k,q,l,s,altura)
 if(id==='47-entre-patios'){
  calle[0]-=4.541*cos(a)
  calle[1]+=4.541*sin(a)
 }
 const t=levantar(q,id,n,dir,fuente,nota+' Alzado estimado sin foto de esta pieza.',calle,arriba,l,s,detalle,vistas)
 let r=s>0?.185:.815
 if(arte===doble)r=.5+s*.074
 if(arte===alero||arte===zaguan)r=s>0?.225:.775
 if(arte===patio)r=id==='47-entre-patios'?.192:.392
 r*=q.ancho
 t.a=atan2(q.x+x+r*cos(a)-t.x,t.z-q.z-z+r*sin(a))
 return t
}
function corto(k,q,l,s,h){
 const {d,caja:b,u,v}=k,w=q.ancho,y=h(w/2,.1),r=w*(s>0?.185:.815)
 const ventana=w*(s>0?.634:.366),ancho=.527*w
 b(w/2,y-.418,.033,w,1.167,.111,arena)
 b(r,y+1.211,.049,1.311,2.453,.156,marfil)
 b(r,y+1.184,.137,1.167,2.316,.109,gris)
 b(r,y+.119,.479,1.513,.179,.912,marfil)
 b(r,y+1.27,.234,.052,.412,.071,acero)
 vano(k,ventana,y+1.349,ancho,1.651,0x506c71)
 b(w/2,q.h-.281,.566,w+.236,.182,1.277,marfil)
 b(w/2,q.h-.201,1.184,w+.26,.251,.148,arena)
 for(const a of [-1,1])b(ventana+a*(ancho*.5+.239),1.37,.159,.164,3.58,.384,marfil)
 if(!d.detalle)return
 for(let j=0;j<11;j++)b(r,y+.235+.179*j,.198,1.087,.114,.041,0x96958b)
 for(let i=0;i<9;i++)b(ventana+ancho*(i/8-.5),y+1.358,.223,.03,1.651,.041,marfil)
 for(let i=0;i<3;i++)b(ventana,y+.692+i*.67,.228,ancho,.045,.041,marfil)
 d.adoquin(u+r,v+l*.5,1.788,l,0xbdada2)
 b(ventana,h(ventana,1.153)+.069,1.153,ancho+.242,.352,.834,0xcac4ad)
 for(let i=0;i<4;i++){
  const x=ventana+ancho*(i/4-.39)
  d.mata(x+u,h(x,1.148)+.23,v+1.148,.577+.094*i,.879*i,i%2?0x62853a:0x447e2b)
 }
}
function rincon(k,q,l,s,h){
 corto(k,q,l,s,h)
 const {caja:b,d}=k,w=q.ancho,f=w<6.4?3.12:6.301
 b(w+.483,q.h-.282,-f/2,.992,.17,f+.149,marfil)
 b(w+.949,q.h-.213,-f/2,.147,.173,f+.162,arena)
 for(let j=0;j<(f<4?1:2);j++){
  const z=-1.569-j*3.109,y=1.524+h(w,z)
  b(w+.038,y,z,.119,1.695,2.123,marfil)
  b(w+.113,y,z,.081,1.527,1.971,sombra)
  b(w+.174,y-.836,z,.337,.111,2.244,marfil)
  b(w+.183,y,z,.061,1.557,.044,acero)
  if(d.detalle)for(let i=0;i<6;i++)b(w+.181,y+.176+i*.099,z,.053,.032,1.992,arena)
 }
}
function portal(k,q,l,s,h){
 const {d,u,v,caja:b}=k,w=q.ancho,x=s>0?.185*w:.815*w,y=h(x,.2)
 const r=w*(s>0?.64:.36),a=.568*w
 b(w/2,.048,.035,w,1.243,.173,0xc7bdad)
 b(x,y+1.165,.081,1.394,2.466,.243,gris)
 d.caja(x+u,y+1.133,v+.233,1.285,2.343,.096,0,0x895941,'chapa')
 b(x+s*.477,y+1.156,.305,.045,.674,.048,acero)
 b(x,y-.204,.547,1.726,.603,1.136,marfil)
 b(r,y+1.316,.073,a+.29,2.621,.196,arena)
 b(r,y+1.296,.193,a,2.456,.144,sombra)
 for(let j=0;j<5;j++)b(r+a*(j/4-.5),y+1.338,.306,.105,2.453,.099,alum)
 for(const H of [.173,2.114])b(r,y+H,.314,a,.092,.106,alum)
 const fondo=Math.min(l*.704,3.049)
 b(w/2,q.h-.325,fondo*.501,w+.244,.163,fondo+.157,marfil)
 b(w/2,q.h-.248,fondo,w+.358,.225,.198,gris)
 for(const c of [.194,w-.194]){
  const z=h(c,fondo)
  b(c,(q.h+z-.672)/2,fondo,.157,q.h-z-.024,.162,gris)
  b(c,z+.21,fondo,.308,.626,.315,arena)
 }
 if(d.detalle){
  for(let i=0;i<8;i++)b(r,y+2.133+i*.053,.345,a-.065,.032,.05,0xa48966)
  for(let i=0;i<3;i++)d.adoquin(u+w*(i+.5)/3,v+l*.5,w/3-.036,l,0xb5aa9b)
  for(let i=0;i<5;i++)b(w/2,q.h-.411,.214+i*(fondo-.31)/4,w,.065,.072,0x9d8b72)
 }
}
function galeria(k,q,l,s,h){
 const {d,u,v,caja:b,cristal}=k,w=q.ancho,r=w*.627,an=w*.557,x=w*.185,y=h(x,.25)
 b(x,y+1.172,.116,1.742,2.478,.278,0xb2a58e)
 d.caja(u+x,y+1.193,v+.279,1.473,2.304,.136,0,0x784937,'chapa')
 b(x+.529,y+1.292,.39,.055,.733,.093,acero)
 b(x,y+.018,.543,1.95,.297,1.143,marfil)
 b(x,y-.124,1.167,2.113,.271,.43,arena)
 b(r,y+1.149,.122,an+.173,2.482,.312,0xd1c5b5)
 b(r,y+1.197,.277,an,2.272,.159,0x615e57)
 if(d.detalle)for(let j=0;j<18;j++)b(r,y+.134+.121*j,.392,an,.082,.074,0x92816b)
 b(w/2,3.067,.385,w+.184,.219,.946,marfil)
 b(w/2,q.h-.086,.331,w+.212,.217,.79,nieve)
 vano(k,x,4.606,w*.216,1.999)
 vano(k,r,4.484,an-.195,2.334)
 b(r,3.209,.722,an+.496,.176,1.484,marfil)
 for(let i=0;i<4;i++){
  b(r+an*(i/3-.5),3.779,1.414,.046,1.007,.054,gris)
  if(i!==3)cristal(r+an*((i+.5)/3-.5),3.774,1.416,an/3-.06,.83,.037,0x889f9f)
 }
 for(const H of [3.351,4.257])b(r,H,1.427,an+.111,.069,.064,acero)
 for(const z of [-1,1])b(r+z*an/2,4.267,.79,.052,.062,1.328,acero)
 for(let i=0;i<6;i++)b(x+(i-2.5)*.238,4.638,.481,.104,2.696,.937,0xb98568)
 for(const t of [.149,x+1.011,w-.131])b(t,h(t,l)+.778,l,.177,2.023,.202,marfil)
 for(let j=0;j<4;j++)b(r,h(r,l)+.29+j*.401,l,an+.391,.051,.086,gris)
 if(d.detalle){
  for(let j=0;j<32;j++)b(r+(an+.391)*(j/31-.5),h(r,l)+.798,l,.029,1.661,.043,gris)
  d.mata(u+x-.99,h(x,l-.49),v+l-.49,1.613,.522,0x507639)
  d.adoquin(u+x,v+l/2,1.994,l,0xb89078)
  for(const e of [-1,1])d.adoquin(u+r+e*.883,v+l/2,.684,l,0xa19383)
 }
}
function zaguan(k,q,l,s,h){
 alero(k,q,l,s,h)
 const {d,caja:b,u,v}=k,w=q.ancho,c=s>0?w*.225:w*.775
 const f=l*.628,m=q.h-.39
 for(const dx of [-1,1]){
  const a=c+dx*1.044
  b(a,m,f/2,.103,.139,f+.24,gris)
  for(const z of [f*.49,f]){
   const y=h(a,z)
   b(a,(m+y-.464)/2,z,.102,m-y+.413,.113,gris)
   b(a,y+.117,z,.216,.468,.237,0xc3b29b)
  }
 }
 for(let i=0;i<=17;i++)b(c,m+.125,.148+(f-.051)*i/17,2.342,.153,.164,0xaa7b5a)
 if(d.detalle)for(let j=0;j<9;j++){
  const x=c+1.995*s,z=3.581+j*.649
  d.mata(u+x,h(x,z),v+z,.682+.114*(j%3),j,j%2?0x41702d:0x51792f)
 }
}
function patio(k,q,l,s,h){
 const {d,caja:b,u,v}=k,w=q.ancho,n=Math.ceil(w/4.2)
 for(let j=0;j<n;j++){
  const x=w*(j+.5)/n,y=h(x,.3)+1.793
  vano(k,x,y,w/n-.854,.938,0x627c7f)
  if(q.filas===2)vano(k,x,4.69,w/n-1.267,1.308)
  if(d.detalle)for(let i=0;i<8;i++)b(x+(w/n-.929)*(i/7-.5),y,.213,.025,.923,.052,gris)
 }
 b(w/2,q.h-.205,.535,w+.19,.163,1.234,marfil)
 b(w/2,q.h-.127,1.135,w+.141,.197,.092,0x978d82)
 b(.169,q.h*.464,.328,.091,q.h+.415,.103,gris)
 if(d.detalle){
  for(let i=0;i<n;i++){
   const x=w*(i+.5)/n
   b(x,h(x,.459)-.049,.459,w/n-.12,.413,.542,arena)
   for(let j=0;j<4;j++)d.mata(u+x+w/n*(j/4-.361),h(x,.459)+.131,v+.459,.519+j*.074,j,0x4e7333)
  }
  for(let i=0;i<4;i++)b(.169,.484+i*.781,.327,.126,.055,.121,marfil)
 }
}

export const villaPasos=[
 casa({x:-3581.7,z:-1123.7,h:3.33,filas:1,pisos:0,t:0xecd9be,ancho:7.08,frentePropio:3,medianeras:[0],
  p:[[-4.4,1.9],[1.6,4.5],[4.4,-2],[-1.6,-4.6]]},
  '100-esquina-49d','Frente bajo en la esquina de la 100','Calle 100 con carrera 49D',
  'https://www.openstreetmap.org/way/751585165',
  'Contorno de cuatro lados con dos caras hacia la vía. Uso por identificar.',
  [-3590.336,-1127.478],[-3590.646,20.069,-1135.233],3.85,-1,rincon,[
   ["giro","El paso a la 49D",12.81,2.17,6.19,5.948,-1.81,0.023,57]
  ]),
 casa({x:-3575,z:-1142,h:3.33,filas:1,pisos:0,t:0xe2ddcd,ancho:12.21,frentePropio:2,medianeras:[1],
  p:[[-0.3,6.6],[5.3,-4.2],[0.4,-6.7],[-5.3,4.1]]},
  '100-49d-12','Planta alargada junto a la 49D','Calle 100 cerca del #49D-12',
  'https://www.openstreetmap.org/way/752848125',
  'La placa cae junto a una esquina. División interior por confirmar.',
  [-3583.987,-1146.75],[-3589.11,20.069,-1141.539],3.49,1,portal,[
   ["fila","El borde hacia la calle 100",16.1,3.42,9.47,4,-1,0.073,67]
  ]),
 casa({x:-3566.4,z:-1151.4,h:3.33,filas:1,pisos:0,t:0xe3d5c0,ancho:5.55,frentePropio:2,medianeras:[3],
  p:[[1.3,3.7],[3.7,-1.3],[-1.3,-3.7],[-3.7,1.3]]},
  '100-corta','Cuerpo junto al costado del parque','Calle 100 entre carreras 49D y 50',
  'https://www.openstreetmap.org/way/751585166',
  'La estación de taxis aparece cerca en el directorio. Falta verificar si ocupa esta planta.',
  [-3577.564,-1156.759],[-3574.426,20.069,-1163.017],4.751,1,corto,[
   ["sendero","El paso al costado del parque",-5.84,2.2,7.26,2.06,-1,0.033,56]
  ]),
 casa({x:-3882.5,z:-1275.4,h:3.12,filas:1,pisos:1,t:0xded1bd,ancho:6.13,frentePropio:1,medianeras:[2],
  p:[[-2.1,-2.8],[-3.5,0.2],[2,2.9],[3.4,0]]},
  '49e-esquina-103','Pieza baja en la esquina de la 103','Carrera 49E con calle 103',
  'https://miciudad.barranquilla.gov.co/server/rest/services/catastro/datosabiertos/MapServer/310',
  'Un piso en Catastro. Posible vinculación con el edificio vecino sin confirmar.',
  [-3886.229,-1267.781],[-3881.148,19.859,-1262.246],3.105,-1,rincon,[
   ["doblez","Junto a la 103",10.833,2.313,5.051,4.41,-0.8,0.057,54]
  ]),
 casa({x:-3932.5,z:-1411.8,h:6.24,filas:2,pisos:2,t:0xeee2cd,ancho:7.65,frentePropio:2,medianeras:[1],
  p:[[2.3,5.3],[5.2,-1.8],[-2.2,-5.3],[-5.5,1.6]]},
  '105-cerca-50','Dos plantas en la esquina de la 105','Calle 105 junto a la carrera 50',
  'https://miciudad.barranquilla.gov.co/server/rest/services/catastro/datosabiertos/MapServer/310',
  'Dos niveles según Catastro. La placa del 49E-90 queda más allá de la esquina.',
  [-3942.405,-1416.546],[-3941.891,22.979,-1424.059],3.21,1,galeria,[
   ["esquina","Desde la carrera 50",-7.51,2.505,8.853,2.71,-1.44,-0.061,57]
  ]),
 casa({x:-3197.9,z:-1218.6,h:3.33,filas:1,pisos:0,t:0xe0dace,ancho:7.16,frentePropio:3,medianeras:[0],
  p:[[-0.3,-7.6],[-6.1,4.7],[0.4,7.7],[6.2,-4.6]]},
  '51b-contigua','Frente contiguo a Home Designers','Carrera 51B entre las placas 98-27 y 98-41',
  'https://www.openstreetmap.org/way/683450965',
  'El frente está dos metros más atrás que el de la esquina y conserva el paso al costado.',
  [-3189.36,-1236.812],[-3197.329,20.069,-1236.25],6.737,-1,portal,[
   ["local","La acera de la 51B",-6.972,2.391,10.35,4.02,-1,0.076,61]
  ]),
 casa({x:-3418.9,z:-922.8,h:6,filas:2,pisos:0,t:0xe2d8c7,ancho:9.3,frentePropio:1,medianeras:[0,2],
  p:[[0.3,10.1],[8.1,-6],[-0.3,-10],[-8.1,6]]},
  '49c-velero','El Velero · ubicación probable','Carrera 49C #98-93 · por confirmar',
  'https://www.openstreetmap.org/way/751630091',
  'El marcador de El Velero se proyecta sobre este frente. La placa y el conteo de pisos siguen pendientes.',
  [-3410.234,-940.809],[-3404.6,22.739,-936.359],6.14,1,galeria,[
   ["entrada","Desde la acera de la 49C",-3.924,2.197,10.46,4.95,-0.584,-0.093,54]
  ]),
 casa({x:-3432.8,z:-925.6,h:3.12,filas:1,pisos:1,t:0xe3d5bd,ancho:6.98,frentePropio:7,medianeras:[4,6,8,10,12,14],
  p:[[0.8,14],[4,7.4],[-0.4,5.3],[4,-3.7],[4.6,-3.4],[6.4,-7],[5.8,-7.3],[7.2,-10.2],[0.9,-13.2],[-1.2,-8.9],[-2.9,-9.7],[-4.6,-6],[-3,-5.2],[-5.3,-0.4],[-6.9,-1.2],[-8.4,1.9],[-6.8,2.6],[-9.9,8.9]]},
  '49c-quiebres','Casa de los laterales escalonados','Carrera 49C antes del #98-127',
  'https://www.openstreetmap.org/way/751630090',
  'Una planta con dieciocho vértices. Se distinguen el cuerpo del fondo y los salientes laterales por su contorno.',
  [-3424.136,-946.989],[-3430.99,19.859,-948.878],6.984,-1,alero,[
   ["quiebres","Los dos salientes",-12.07,17.72,-7.53,3.2,-11.214,0.803,71]
  ]),
 casa({x:-3376.7,z:-898.8,h:3.12,filas:1,pisos:1,t:0xd7cfbe,ancho:8.01,frentePropio:1,medianeras:[0,2],
  p:[[1.4,6],[5.7,-2.7],[-1.5,-6.2],[-5.8,2.6]]},
  '49c-98-honda','Casa al lado del frente crema','Carrera 49C entre el #98-43 y el #98-53',
  'https://www.openstreetmap.org/way/751630078',
  'El acceso se retira respecto de las dos piezas vecinas. Hay discrepancias entre las placas y el directorio comercial.',
  [-3367.011,-918.861],[-3364.155,19.859,-908.725],12.301,1,zaguan,[
   ["retiro","Los distintos retiros",6.152,2.074,16.8,3.295,-1,0.031,44]
  ]),
 casa({x:-3369.6,z:-895.6,h:3.12,filas:1,pisos:1,t:0xe9d5bd,ancho:6.44,frentePropio:1,medianeras:[0,2],
  p:[[-0.2,7.7],[6,-5],[0.2,-7.8],[-6,5]]},
  '49c-98-43','Casa de la acera impar','Carrera 49C cerca del #98-43',
  'https://www.openstreetmap.org/way/751630077',
  'El punto de la placa cae en la línea divisoria de las dos casas bajas.',
  [-3359.983,-915.5],[-3368.678,19.859,-913.589],9.826,-1,alero,[
   ["casas","Hacia la calle 99",-0.179,2.215,12.63,4.49,0.061,0.085,51]
  ]),
 casa({x:-3360.1,z:-887.4,h:6,filas:2,pisos:0,t:0xe1dbce,ancho:12.52,frentePropio:5,medianeras:[2,3,4],
  p:[[1.1,9.9],[3.6,4.8],[5.2,5.5],[10.1,-4.5],[-2.8,-10.7],[-10.2,4.5]]},
  '49c-posterior','Cuerpo posterior de la 49C','Patio detrás del #98-27 de la carrera 49C',
  'https://www.openstreetmap.org/way/751630087',
  'La pared larga limita con La Marsellesa. Se desconoce si comparten predio.',
  [-3366.396,-876.546],[-3375.058,22.739,-874.656],1.9,1,patio,[
   ["cubierta","Detrás de La Marsellesa",15.62,19.09,-20.892,6.61,-10.89,0.788,61]
  ]),
 casa({x:-3451.2,z:-814.6,h:6,filas:2,pisos:0,t:0xe9d5c3,ancho:14.98,frentePropio:3,medianeras:[1],
  p:[[3.5,10],[10,-3.5],[-3.5,-10],[-10,3.5]]},
  '47-98-84','Frente entre el pasaje y la casa baja','Carrera 47 cerca del #98-84 y el #98-78',
  'https://www.openstreetmap.org/way/751630053',
  'Los dos números se proyectan sobre el mismo frente de quince metros. Reparto de entradas estimado.',
  [-3459.414,-797.541],[-3452.26,22.739,-796.263],5.96,1,doble,[
   ["anden","Sobre la carrera 47",2.262,2.122,12.714,7.211,-0.69,-0.084,59]
  ]),
 casa({x:-3442,z:-826,h:3.33,filas:1,pisos:0,t:0xddd1b8,ancho:8.23,frentePropio:0,medianeras:[1,2],
  p:[[-5.2,1.2],[2.2,4.8],[5.2,-1.2],[-2.3,-4.8]]},
  '47-fondo-84','Cubierta trasera próxima al #98-84','Interior de la manzana entre carreras 47 y 48',
  'https://www.openstreetmap.org/way/751630050',
  'Planta independiente de 8,2 por 6,7 metros. La separación entre los aleros atraviesa el patio.',
  [-3444.561,-820.819],[-3453.946,20.069,-817.529],1.78,-1,patio,[
   ["azotea","El patio del fondo",12.35,12.42,2.054,4.14,-3.604,0.774,57]
  ]),
 casa({x:-3431.5,z:-809.5,h:3.33,filas:1,pisos:0,t:0xf3e4cb,ancho:11.63,frentePropio:3,medianeras:[0],
  p:[[2.8,7.5],[7.6,-2.5],[-2.8,-7.5],[-7.7,2.5]]},
  '47-98-60','Casa de un piso del 98-60','Carrera 47 en la línea del #98-60',
  'https://www.openstreetmap.org/way/751630052',
  'La placa queda frente al eje central y a doce metros del muro. Se respeta el retiro respecto de la casa vecina.',
  [-3441.444,-788.763],[-3431.71,20.069,-792.922],11.863,-1,zaguan,[
   ["franja","El retiro frente a la casa baja",1.621,2.246,15.4,5.31,1.1,0.052,53]
  ]),
 casa({x:-3476.1,z:-840.3,h:3.33,filas:1,pisos:0,t:0xe3dccd,ancho:15.74,frentePropio:0,medianeras:[2,3],
  p:[[-8.7,-0.2],[5.5,6.6],[8.6,0.2],[-5.5,-6.6]]},
  '47-entre-patios','Entre los patios de la 47 y la 48','Interior de la cuadra junto al #98-110',
  'https://www.openstreetmap.org/way/751630056',
  'Pieza baja y alargada. Se conserva el patio de la casa de la 47 sin abrir una vía.',
  [-3478.388,-835.663],[-3488.112,20.069,-831.564],1.757,1,patio,[
   ["patios","El claro entre las dos cubiertas",18.811,12.09,5.982,8.468,-2.073,0.638,60]
  ]),
]
