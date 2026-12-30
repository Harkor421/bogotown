// Villa Santos · esquina de la carrera 47 y la calle 98 y dos filas que
// miran al interior detrás de Villa Carmen. Ver norte/villaPatio98.md.
// Plantas de © colaboradores de OpenStreetMap, ODbL. Sin rótulos.
const {PI,sin,cos,atan2}=Math
const crema=0xead6ab,arena=0xdbc3a3,cal=0xf3ecdd,piedra=0xb6afa3,
 teja=0xb57b59,metal=0x4b5353,reja=0x595b52,cielo=0x78939c,
 sombra=0x3c5961,techo=0xaaa499

// OSM, centro, giro, frente, fondo, altura y acabado provisional.
// El eje de la primera pareja es perpendicular. En cada fila el primer
// cuerpo sale a la 48 y los tres siguientes miran al espacio central.
const jardin=[752990373,-3390.8,-782.8,-.45,13.86,10.78,6.24,crema]
const costado=[751868641,-3386.8,-793.2,1.12,9.51,13.91,6.24,cal]
const oeste=[
 [751630065,-3403.7,-838.4,PI-.45,10.05,7.93,3.33,arena],
 [751630066,-3407.8,-832,PI/2-.45,4.75,7.24,6.24,cal],
 [751630067,-3411.1,-826.4,PI/2-.45,5.94,6.81,6.24,crema],
 [751630068,-3414.1,-820.7,PI/2-.45,5,7.85,3.33,piedra]
]
const este=[
 [751630072,-3384.2,-829.5,PI-.45,7.34,5.5,3.33,cal],
 [751630071,-3386.8,-823,-PI/2-.45,6.11,7.78,3.33,crema],
 [751630070,-3389.6,-816.2,-PI/2-.45,5.65,7.99,3.33,arena],
 [751630069,-3392.1,-811.3,-PI/2-.45,3.39,8.65,6.24,cal]
]
const punto=([,x,z,a],u,v)=>[x+cos(a)*u+sin(a)*v,z-sin(a)*u+cos(a)*v]

function pieza(d,t){
 const [id,x,z,a,w,l,h,tono]=t
 d.orientar(x,z,a)
 const F=l/2,W=w/2
 function b(u,y,v,m,o,n,c){
  d.caja(u,y,v,m,o,n,0,c)
 }
 function cuerpo(u,v,m,n,junta=0){
  b(u,(h-.971)/2,v,m,h+.649,n,tono)
  b(u,h-.11,v-junta*.026,m+.089,.103,n+.092-junta*.206,cal)
  b(u,h-.037,v,m-.032,.074,n-.032,techo)
 }
 if(id===751630071){
  // Escotadura de la L en el ángulo posterior hacia la 48.
  cuerpo(0,(F-.092)/2,w,F+.092)
  cuerpo((W-.905)/2,-(F+.092)/2,W+.905,F-.092,1)
 }else cuerpo(0,0,w,l)
 function ventana(u,y,v,m,alto=1.27,vidrio=cielo){
  const s=Math.sign(v)
  b(u,y,v+s*.018,m,alto,.066,metal)
  b(u,y,v+s*.061,m-.123,alto-.133,.048,vidrio)
  if(!d.detalle)return
  b(u,y-alto/2,v+s*.069,m+.138,.084,.175,cal)
  d.perfiles(u,y,v+s*.097,m-.087,alto-.065,.049,m>1.53?3:2,false,reja)
 }
 function entrada(u,m){
  b(u,1.156,F+.043,m+.204,2.528,.135,cal)
  b(u,1.129,F+.118,m,2.288,.088,sombra)
  b(u,2.457,F+.207,m+.416,.111,.505,tono)
  if(!d.detalle)return
  b(u,2.018,F+.171,m,.064,.058,metal)
  b(u+.266*m,1.183,F+.194,.045,.489,.049,cal)
  b(u,.101,F+.223,m+.243,.241,.483,piedra)
 }
 b(0,.282,F+.017,w-.065,.565,.057,piedra)
 if(t===jardin){
  // El fragmento visible desde el patio de Villa Carmen solo orienta
  // la franja clara y la ranura oscura a la izquierda de este frente.
  b(-5.336,2.735,F+.069,2.873,5.852,.211,0xecd39a)
  ventana(-5.309,4.793,F+.18,2.469,.643,0x39404b)
  b(-5.329,5.587,F+.211,2.863,.465,.163,0xf0ce88)
  entrada(-1.947,1.778)
  for(const u of [1.048,3.392,5.487])ventana(u,1.613,F,1.598,1.326,sombra)
  b(1.384,3.128,F+.179,10.622,.16,.519,cal)
  for(const u of [-2.081,1.296,4.713])ventana(u,4.554,F,2.497,1.389)
  for(const y of [1.569,4.61]){
   for(const u of [-4.6,0,4.6])ventana(u,y,-F,2.23)
   d.orientar(x,z,a+PI/2)
   for(const u of [-3.32,.102,3.38])ventana(u,y,W,1.9)
   d.orientar(x,z,a)
  }
  return
 }
 if(t===costado){
  entrada(2.711,1.262)
  b(-2.052,1.317,F+.061,4.293,2.646,.14,reja)
  b(-2.052,3.006,F+.127,4.593,.247,.402,arena)
  if(d.detalle)d.perfiles(-2.052,1.304,F+.155,4.205,2.551,.079,8,true,piedra)
  b(.623,3.069,F+.061,1.076,6.126,.176,arena)
  for(const u of [-3.063,-1.055,2.85])ventana(u,4.594,F,u>0?2.712:1.63,1.56,sombra)
  for(const y of [1.559,4.658])for(const u of [-2.797,.206,3.088])ventana(u,y,-F,1.716)
  return
 }
 const cara48=t===oeste[0]||t===este[0]
 const s=t===oeste[0]||este.includes(t)&&!cara48?-1:1
 if(cara48){
  entrada(s*W*.69,1.172)
  ventana(-s*W*.36,1.624,F,w*.448,1.319,sombra)
  b(-s*W*.36,2.503,F+.189,w*.496,.114,.509,cal)
  if(d.detalle)d.cuadricula(-s*W*.36,1.624,F+.141,w*.446,1.294,metal)
  // El paso entre las filas se conserva sin marquesinas ni rejas.
  d.orientar(x,z,a+s*PI/2)
  for(const u of [-.469*F,.491*F])ventana(u,1.693,W,F*.65,.994)
  return
 }
 entrada(s*.488*W,1.003)
 ventana(-s*.457*W,1.464,F,.757*W,1.244,sombra)
 if(h>4){
  b(0,3.021,F+.046,w,.122,.177,teja)
  if(w>5)for(const k of [-1,1])ventana(k*W*.451,4.629,F,W*.663)
  else ventana(0,4.624,F,w*.665)
 }
 if(id===751630071)ventana(1.057,1.459,-F,1.652)
 else ventana(.043,1.529,-F,w*.419,1.037)
}

function toma(t,vista,nombre,u,v,y,a,b,altura,campo){
 const [x,z]=punto(t,u,v),[X,Z]=punto(t,a,b)
 return {vista,nombre,origen:t.slice(1,3),ojo:[x,y,z],rumbo:atan2(X-x,z-Z),
  inclinacion:atan2(y-altura,Math.hypot(x-X,z-Z)),campo}
}
function visita(id,n,dir,plantas,u,v,alcance,perspectivas,fuente){
 const t=plantas[0],[x,z]=punto(t,u,v)
 const central=plantas.length===1
 return {id:'villa-'+id,n,dir,x,z,a:atan2(-u,v-t[5]*.5)-t[3],radio:138,
  elevacion:central?-.102:-.033,alcance,perspectivas,fuente:fuente||'https://www.openstreetmap.org/way/'+t[0],
  ocultar:plantas.map(p=>p[0]===751630071?punto(p,.53,.43):p.slice(1,3)),
  dibujar(d){for(const p of plantas)pieza(d,p);d.orientar()}
 }
}
const filas='Contornos y separación del patio. Uso, reparto de vanos y sentido de las entradas sin confirmar.'
export const villaPatio98=[
 visita('jardin-47-98','Casa junto a Villa Carmen','Carrera 47 #98-10',[jardin],-2.707,14.671,
  'Dirección de un jardín infantil en dos directorios. Nombre actual y fachada por verificar.',[
   toma(jardin,'esquina','Esquina de la 98',13.129,12.671,4.119,.703,2.113,3.23,52),
   toma(jardin,'planta','Desde la carrera 47',1.288,19.328,21.479,0,-5.503,1.711,59)
  ],'https://www.colegioscolombianos.com/jardin-infantil-happy-kids-atlantico-barranquilla'),
 visita('costado-98-47','Casa sobre la calle 98','Calle 98 junto a la carrera 47',[costado],-.57,12.7,
  'Dos pisos según la cartografía. Fachada estimada, sin atribuir a la casa contigua.',[
   toma(costado,'costado','Vista desde la 98',-5.494,15.542,6.567,0,4.84,2.711,61)
  ]),
 visita('fila-48-oeste','Fila de cuatro cuerpos al oeste','Carrera 48 entre calles 98 y 99',oeste,-2.27,8.86,filas,[
  toma(oeste[0],'patio','Paños hacia el patio',-11.339,-8.585,2.751,.34,-7.55,2.401,73),
  toma(oeste[0],'planta','Cubiertas y retranqueos',-10.4,8.57,22.867,0,-10.551,.65,62)
 ]),
 visita('fila-48-este','Fila de cuatro cuerpos al este','Carrera 48 entre calles 98 y 99',este,2.161,8.116,filas,[
  toma(este[0],'patio','Lado de la 98',11.577,-9.223,2.652,-.148,-8.117,2.229,68),
  toma(este[0],'planta','Quiebre de la cubierta',7.121,8.467,24.599,-.273,-8.643,.272,57)
 ])
]
