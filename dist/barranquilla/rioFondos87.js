// Interiores de manzana. Se respeta el perímetro de cada pieza. Los
// vanos son hipótesis de modelado, sin atribución de foto ni de portería.
const {PI,cos,sin,hypot,atan2}=Math
const hueso=0xefe9dc,blanco=0xf6f3ed,marfil=0xe8e2d4,cemento=0xb8afa2,
 gris=0x6a6f6e,bronce=0x5d5144,vidrio=0x597076,hondo=0x3c5053,
 adobe=0xb66b4d,madera=0x8b6144,ocre=0xcc8a56,piedra=0xc2ae92,teja=0xae6449
// x, z, giro, ancho y fondo en los ejes propios, altura y pisos.
const formas=[
 [-1913.3,-1206.8,-.612,22.976,9.93,6,0,696671579],
 [-1950.2,-1394.5,-.791,14.52,10.02,6,0,674745618],
 [-1973.4,-1413.5,-.712,6.12,15.39,3.33,0,674745620],
 [-1897.9,-1487,-.605,9.88,5.112,3.33,0,675181310],
 [-1921.6,-1496.9,-.607,8.242,18.494,6,0,675181313],
 [-1901,-1499.8,-.533,16.099,9.799,6,0,675181314],
 [-1918.6,-1352.2,-.679,3.546,6.424,3.12,1,295304]
]
function dibujar(d,i){
 const [X,Z,A,W,F,H]=formas[i],p=W*.5,q=F*.5
 const b=(x,y,z,w,h,f,c,m)=>d.caja(x,y,z,w,h,f,0,c,m)
 d.orientar(X,Z,A)
 function frente(x,y,z,w,h,s=1,color=hueso){
  b(x,y,z+s*.048,w,h,.117,gris)
  b(x,y,z+s*.127,w-.15,h-.102,.067,vidrio)
  b(x,y-h*.5-.04,z+s*.151,w+.134,.108,.308,color)
  if(!d.detalle)return
  b(x,y+h*.5+.036,z+s*.122,w+.19,.073,.251,color)
  b(x,y+h*.217,z+s*.173,w-.105,.059,.052,color)
  d.perfiles(x,y,z+s*.164,w-.059,h,.044,w>2.28?5:3,false,color)
 }
 function flanco(x,y,z,w,h,s=1,c=blanco){
  b(x+s*.044,y,z,.123,h,w,bronce)
  b(x+s*.106,y,z,.064,h-.097,w-.122,vidrio)
  b(x+s*.101,y-h*.5-.032,z,.26,.082,w+.081,c)
  if(d.detalle){
   for(let j=-1;j<=1;j++)b(x+s*.15,y,z+j*.315*w,.052,h,.062,c)
   b(x+s*.15,y+h*.251,z,.069,.052,w-.119,c)
  }
 }
 function zocalo(c,a,techo=0){
  const h=H-techo,limite=h-.19
  b(0,(limite-1.203)*.5,0,W,limite+1.203,F,c)
  b(0,-.191,0,W+.064,1.15,F+.064,a,'lavado')
  b(0,h-.141,0,W+.148,.145,F+.148,hueso)
  if(techo){
   b(0,h-.049,0,W+.198,.099,F+.198,marfil)
   d.tejado(0,h,0,W+.222,techo,F+.222,teja)
  }else{
   b(0,H-.052,0,W-.106,.104,F-.103,cemento)
   for(const s of [-1,1]){
    b(0,H-.041,s*(q-.023),W+.114,.081,.183,hueso)
    b(s*(p-.034),H-.039,0,.203,.078,F-.242,hueso)
   }
   if(d.detalle)for(let j=1;j<F/1.47;j++)b(0,H-.005,-q+j*1.47,W-.337,.017,.022,0x99978f)
  }
 }
 function hoja(x,z,w,c){
  b(x,1.263,z+.067,w,2.823,.175,bronce)
  b(x,1.228,z+.179,w-.172,2.649,.079,c)
  if(d.detalle){
   b(x+w*.278,1.198,z+.228,.048,.552,.096,piedra)
   for(let j=-2;j<=2;j++)b(x+j*w*.167,1.174,z+.217,.017,2.442,.013,bronce)
  }
 }
 function jardineras(x,z,w){
  b(x,.024,z,w,1.168,.684,adobe,'lajas')
  b(x,.579,z,w+.061,.091,.739,marfil)
  b(x,.631,z,w-.153,.046,.563,0x645541)
  for(let j=0;j<6;j++)d.mata(x+(j-2.5)*w*.151,.641,z,.61+.236*(j%2),j*.97,0x68804a)
 }
 if(i===0){
  // La 580 comparte todo el testero izquierdo. El paso hacia la 578 mide 1,3 m.
  zocalo(0xe8decd,piedra)
  b(0,2.996,q+.141,23.082,.182,.348,blanco)
  b(0,5.742,q+.086,23.133,.139,.24,adobe)
  b(-.09,2.827,q+.188,3.62,5.947,.426,0xb88066,'lajas')
  hoja(-.099,q+.398,2.083,madera)
  b(-.099,2.833,q+.543,4.292,.147,1.114,blanco)
  frente(-.099,4.537,q+.408,2.525,1.393)
  for(const s of [-1,1]){
   for(const u of [3.789,7.011,10.069]){
    for(const h of [1.642,4.449])frente(s*u,h,q,2.499,1.532)
    b(s*(u-1.447),2.893,q+.211,.141,5.71,.475,blanco)
   }
   jardineras(s*5.373,q+.434,5.7)
   for(let j=0;j<3;j++){
    frente(s*(1.908+3.792*j),4.339,-q,2.722,1.292,-1)
    b(s*(1.908+3.792*j),2.078,-q-.06,2.519,.646,.146,hondo)
    d.perfiles(s*(1.908+3.792*j),2.081,-q-.151,2.469,.623,.091,8,true,marfil)
   }
  }
  for(const z of [-2.231,1.987])flanco(p,4.668,z,2.094,.822)
 }else if(i===1){
  zocalo(0xede7de,0xc4bcb2,.752)
  hoja(-4.837,q,1.56,0x695344)
  frente(-4.871,3.902,q,2.731,1.365)
  b(-.159,2.799,q+.304,13.848,.213,.919,hueso)
  for(const x of [-2.322,1.581,5.375]){
   frente(x,3.881,q,2.866,1.473)
   b(x,1.422,q+.083,2.967,2.386,.216,hondo)
   d.perfiles(x,1.398,q+.211,2.908,2.309,.078,5,false,marfil)
   b(x,.593,q+.281,3.028,.512,.338,adobe,'lajas')
   if(d.detalle)b(x,1.026,q+.307,3.176,.108,.221,blanco)
  }
  for(const s of [-1,1]){
   for(const v of [-2.478,2.451])for(const y of [1.433,3.899])flanco(s*p,y,v,2.688,1.202,s)
   for(const u of [1.743,5.218])frente(s*u,4.058,-q,2.644,.901,-1)
  }
 }else if(i===2){
  zocalo(0xe2d7c1,0xbbada3)
  hoja(-.872,q,2.716,gris)
  frente(1.641,1.811,q,1.387,1.081)
  b(-.365,2.824,q+.263,5.144,.106,.625,marfil)
  for(let j=-2;j<=2;j++){
   const z=j*2.929
   b(p+.058,1.966,z,.136,1.092,2.256,gris)
   if(d.detalle)for(let k=0;k<6;k++)b(p+.147,1.502+k*.184,z,.129,.094,2.167,marfil)
   b(-p-.043,2.281,z,.129,.666,2.101,hondo)
   b(-p-.114,1.876,z,.25,.122,2.303,marfil)
  }
  b(0,2.167,-q-.024,4.036,.618,.174,gris)
  d.perfiles(0,2.142,-q-.154,3.935,.509,.14,22,false,marfil)
 }else if(i===3){
  // Testero del fondo a unos 30 cm de Pentium. Se deja sin aberturas.
  zocalo(0xd5caba,cemento)
  b(-1.525,1.217,q+.043,5.247,2.625,.135,gris)
  for(let j=-1;j<=1;j++){
   const x=-1.525+j*1.726
   b(x,1.162,q+.127,1.662,2.544,.061,0x9a9e94)
   b(x,2.129,q+.178,1.528,.323,.064,hondo)
   d.perfiles(x,2.136,q+.216,1.508,.302,.047,5,false,cemento)
  }
  hoja(2.912,q,1.245,bronce)
  b(-.01,2.786,q+.29,9.595,.138,.705,hueso)
  flanco(p,1.944,0,3.169,1.113)
  if(d.detalle)for(let k=-7;k<=7;k++)b(k*.656,H-.006,0,.038,.032,4.875,gris)
 }else if(i===4){
  zocalo(0xd6c8b6,0xaca294)
  for(const y of [1.603,4.414])for(const v of [-6.57,-2.386,6.3])flanco(p,y,v,2.975,1.532,1,marfil)
  b(p+.167,2.797,1.936,.423,5.743,3.174,adobe,'lajas')
  b(p+.403,1.211,1.927,.118,2.813,1.412,bronce)
  b(p+.414,4.299,1.923,.123,1.936,1.25,hondo)
  if(d.detalle)for(let j=-1;j<=1;j++)b(p+.501,4.304,1.923+j*.339,.109,1.971,.087,ocre)
  b(p+.603,2.869,1.948,1.371,.139,4.221,hueso)
  for(const x of [-2.21,2.21]){
   frente(x,4.352,q,2.247,1.226)
   frente(x,1.671,q,2.187,1.467)
   frente(x,4.612,-q,1.849,.782,-1)
  }
  for(const v of [-6.469,-2.932,.563,4.149])flanco(-p,4.525,v,2.303,1.003,-1)
 }else if(i===5){
  zocalo(0xede4d9,0xbfad9e)
  hoja(-1.467,q,1.387,0x755639)
  b(-2.739,2.98,q+.37,10.585,.178,.893,marfil)
  for(const v of [-6.317,-3.474,.578,3.447,6.29]){
   frente(v,4.357,q,2.303,1.725)
   if(v!==.578)frente(v,1.582,q,2.132,1.343)
   b(v,5.312,q+.306,2.51,.087,.713,0xc88d68)
   b(v,4.291,-q-.084,2.233,.926,.196,gris)
   d.perfiles(v,4.301,-q-.197,2.205,.869,.084,8,true,hueso)
  }
  jardineras(-4.969,q+.529,5.113)
  for(const s of [-1,1])for(const v of [-2.461,2.258]){
   flanco(p*s,1.616,v,2.15,1.305,s)
   flanco(p*s,4.271,v,2.378,1.466,s)
  }
 }else{
  zocalo(0xe0d7c9,piedra,.386)
  hoja(.007,q,1.364,0x626861)
  b(.012,2.118,-q-.021,2.177,.578,.172,hondo)
  d.perfiles(.012,2.111,-q-.148,2.162,.543,.104,8,true,blanco)
  for(const v of [-1.607,1.472]){
   flanco(-p,1.849,v,1.658,.987,-1)
   b(p+.052,2.216,v,.151,.699,1.764,gris)
   if(d.detalle)for(let j=-1;j<=1;j++)b(p+.126,2.217+j*.195,v,.143,.096,1.753,marfil)
  }
 }
 d.orientar()
}
function pieza(i,id,n,dir,base,mira,vuelo,observacion){
 const [x,z,A,ancho,fondo,h,p,origen]=formas[i]
 const pos=(u,v)=>[x+cos(A)*u+sin(A)*v,z-sin(A)*u+cos(A)*v]
 const [a,b]=pos(...base),[c,e]=pos(...mira),[u,v]=pos(vuelo[0],vuelo[2])
 const alcance=observacion+' La huella es independiente. Fachadas, cubierta y acceso pendientes de contraste fotográfico.'
 const fuente=i===6?'https://miciudad.barranquilla.gov.co/server/rest/services/catastro/datosabiertos/MapServer/305':'https://www.openstreetmap.org/way/'+origen
 return {id:'riomar-'+id,n,dir:dir+' · Riomar',x:a,z:b,a:atan2(c-a,b-e),elevacion:h>5?-.126:-.039,radio:128,
  edificio:{x,z,ancho:i===4?fondo:ancho,h,encuadre:.54,nombre:n},alturaJuego:h,pisosJuego:p,
  ocultar:[[x,z]],fuente,alcance,dibujar(d){dibujar(d,i)},
  perspectivas:[{vista:'planta',nombre:'Ubicación en la manzana',origen:[x,z],ojo:[u,vuelo[1],v],
   rumbo:atan2(x-u,v-z),inclinacion:atan2(vuelo[1]-h+.25,hypot(x-u,v-z)),campo:57}]}
}
export const rioFondos87=[
 pieza(0,'nexo-87','Bloque entre dos patios','Entre las calles 86 y 87',
  [-4.785,16.712],[.12,5.042],[-9.473,28.354,16.681],'Unión ciega por el oeste y paso estrecho al otro lado.'),
 pieza(1,'patio-618','Bloque al fondo de la 58','Entre las carreras 57 y 58',
  [3.194,12.522],[.476,5.019],[-8.712,21.736,-11.273],'Frente de 14,8 metros. Sin placa propia.'),
 pieza(2,'patio-620','Pieza larga al fondo de la 58','Entre las carreras 57 y 58',
  [1.491,14.182],[-.76,7.694],[-6.37,18.398,9.951],'Rectángulo detrás del 86-125. No se ha verificado el uso.'),
 pieza(3,'tras-pentium','Anexo en el lindero de Pentium','Entre las carreras 58 y 59',
  [1.646,10.59],[-.608,2.549],[-7.371,16.671,12.027],'Cuerpo bajo casi tangente al edificio. No consta que pertenezca a su predio.'),
 pieza(4,'costado-313','Bloque transversal de los patios','Entre las carreras 58 y 59',
  [14.123,-2.614],[4.19,1.911],[14.271,22.462,9.377],'Lado largo de 18,7 metros hacia el vacío central.'),
 pieza(5,'fondo-153','Fondo junto al 86-153','Entre las carreras 58 y 59',
  [-4.349,15.707],[-1.468,4.871],[-8.177,29.433,18.231],'Alineación con el frente próximo a la placa 86-153 sin confirmar lote común.'),
 pieza(6,'estrecho-57','Anexo estrecho de la 57','Entre las carreras 57 y 58',
  [-2.961,8.043],[0,3.219],[-1.976,13.421,8.779],'Una planta según el complemento de Catastro.')
]
