import {cota} from './terreno.js'
// Calle 106. Plantas de © colaboradores de OpenStreetMap. El eje U va
// hacia 49E. La referencia visual y sus límites están en villaHastiales106.md.
const {PI,sin,cos,atan2}=Math
const A=1.133-PI,casa=[-4010.1,-1373.2],local=[-4014.1,-1366]
const cal=0xf4eee6,blanco=0xf4f4f1,marfil=0xe5ddd1,terracota=0xc17351,
 barro=0xa05539,miel=0xb57c5a,aluminio=0xc1c4c1,carbon=0x323338,
 sombra=0x283436,turquesa=0x84b8ac,humo=0x4a6465,teja=0xb66043
const fuente='https://evendo.com/locations/colombia/barranquilla/villa-santos/restaurant/amalgam-burgers'

function piezas(d,o){
 d.orientar(...o,A)
 const b=(u,y,v,w,h,f,t=cal)=>d.caja(u,y,v,w,h,f,0,t)
 function vano(u,y,v,w,h,n,t=humo){
  b(u,y,v,w+.148,h+.17,.103,blanco)
  b(u,y,v+.059,w,h,.103,t)
  if(!d.detalle)return
  d.cristalClaro(u,y,v+.124,w,h,.049,turquesa)
  for(let j=1;j<n;j++)b(u+w*(j/n-.5),y,v+.167,.057,h,.066,aluminio)
  b(u,y-h*.5-.057,v+.087,w+.163,.094,.205,cal)
 }
 function arco(u,y,v,w,h,t,n){
  d.ventanaArco(u,y,v,w+.204,h+.197,.121,marfil)
  d.ventanaArco(u,y,v+.083,w,h,.098,t)
  if(!d.detalle)return
  b(u,y-h*.519,v+.119,w+.21,.083,.157,aluminio)
  b(u,y+h*.214,v+.154,w,.053,.044,aluminio)
  for(let j=1;j<n;j++){
   const t=j/n-.5,m=h*(1-.30*t*t)
   b(u+t*w,y-(h-m)*.5,v+.163,.038,m,.051,aluminio)
  }
 }
 function piso(u,v,w,f){
  b(u,-.526,v,w,.654,f,0xb97560)
  if(!d.detalle)return
  for(let j=1,n=Math.ceil(f/.727);j<n;j++)
   b(u,-.193,v+f*(j/n-.5),w-.035,.023,.034,0xe0b19b)
  for(let j=1,n=Math.ceil(w/1.145);j<n;j++)
   b(u+w*(j/n-.5),-.194,v,.042,.026,f-.043,0x975b48)
 }
 return {b,vano,arco,piso}
}


// Proyección desde la cámara de la foto. En la imagen se alcanzan a
// distinguir dos carros de espaldas, dos copas y el poste junto a la reja.
const sitio=(u,v)=>[casa[0]+u*cos(A)+v*sin(A),casa[1]-u*sin(A)+v*cos(A)]
const autos=[[-2.917,8.739,-.018,0xdbddde,1],[2.223,9.316,.012,0xb41f2c,.915]]
const zonaCarro=([x,z,a,,s])=>{
 const p=[]
 for(const [u,v] of [[-.858,-1.945],[.858,-1.945],[.858,1.945],[-.858,1.945]])
  p.push(...sitio(x+s*(u*cos(a)+v*sin(a)),z+s*(v*cos(a)-u*sin(a))))
 return p
}
function acera(d,b){
 const cable=0x302f2c
 // Las ruedas descansan sobre la misma losa del antejardín. Se prolonga
 // la baldosa antes del andén y se deja libre el paso junto a los escalones.
 b(-.228,-.464,10.857,9.645,.538,.528,0xb97560)
 for(const [x,z,a,tono,s] of autos)d.estacionado(x,z,a,tono,-.181,true,s)
 if(d.detalle){
  for(let j=0;j<16;j++)b(-4.834+j*.602,-.188,10.906,.025,.017,.397,0xbb937a)
  b(4.163,-.174,10.885,.418,.021,.284,aluminio)
  for(let i=0;i<6;i++)b(4.016+.059*i,-.158,10.885,.024,.017,.226,carbon)
  // No se reproduce ningún número de placa en la vivienda o los vehículos.
  b(-3.385,2.878,6.834,.291,.183,.362,carbon)
  d.esfera(-3.391,2.714,6.937,.113,.172,.113,0xffdfaf)
  for(let j=0;j<6;j++)b(-3.387,2.288-j*.201,6.421,2.031,.022,.032,0x556367)
 }
 const apoyo=-9.847,zp=x=>10.783-(x-apoyo)*.03189
 const terreno=u=>cota(...sitio(u,zp(u)))-cota(...casa)
 const postes=[-23.883,apoyo,15.16]
 for(const x of postes){
  const z=zp(x),base=terreno(x)
  d.tronco(x,base+4.106,z,.136,.099,8.632,0x928e82)
  if(!d.detalle)continue
  b(x,base+7.933,z,.159,.154,1.271,0x76726d)
  for(const h of [5.839,6.174,6.71,7.997])b(x,base+h,z,.283,.09,.251,0x59564f)
  for(const t of [-1,1])d.tronco(x,base+8.109,z+t*.537,.052,.052,.181,marfil)
  if(x===apoyo){
   b(x,base+3.802,z+.152,.209,.445,.136,0x9d998b)
   b(x,base+1.757,z+.126,.173,.076,.035,carbon)
   d.viga(x+.209,base+4.082,z+.047,x+.143,base+6.182,z+.02,.024,cable)
   for(let j=0;j<10;j++){
    const a=j*PI/5,f=a+PI/5
    d.viga(x+.233+.162*cos(a),base+6.123+.162*sin(a),z+.177,
           x+.233+.162*cos(f),base+6.123+.162*sin(f),z+.177,.023,cable)
   }
  }
 }
 if(d.detalle){
  for(const [u,h] of [[5.851,.076],[6.193,-.051],[6.682,.062],[8.187,-.537],[8.187,.537]]){
   for(let i=0;i<2;i++){
    const a=postes[i],t=postes[i+1],y=terreno(a)+u,Y=terreno(t)+u
    const punto=k=>[a+(t-a)*k,y+(Y-y)*k-4*(t-a)*.024*k*(1-k),zp(a+(t-a)*k)+h]
    for(let j=0;j<7;j++)d.viga(...punto(j/7),...punto((j+1)/7),u>7?.014:.026,cable)
   }
  }
  d.viga(apoyo,terreno(apoyo)+5.895,zp(apoyo),-4.269,5.65,6.443,.021,cable)
  d.viga(15.16,terreno(15.16)+6.19,zp(15.16),8.606,5.712,8.586,.019,cable)
 }
 // Las raíces siguen el terreno, no la cota fija de la casa.
 d.orientar()
 d.arbol(...sitio(-12.994,10.249),7.562)
 d.arbol(...sitio(11.627,9.536),7.158)
 d.orientar(...casa,A)
}

function casaDoble(d){
 const {b,vano,arco,piso}=piezas(d,casa)
 b(-.024,2.436,-1.098,8.019,7.131,13.301)
 b(-.116,5.991,-3.477,8.202,.22,8.318,marfil)
 d.tejado(.876,5.998,2.604,7.499,1.084,6.828,teja)
 // Cuerpo blanco de la izquierda. Encima de la puerta hay un arco ancho.
 b(-3.344,2.413,5.673,3.402,7.221,1.129,blanco)
 b(-3.332,6.06,5.062,3.527,.225,2.644,marfil)
 b(-3.329,3.073,6.337,3.579,.412,.854,blanco)
 arco(-3.357,4.533,6.255,1.727,1.499,0x99a59c,3)
 vano(-3.406,1.562,6.267,2.076,2.441,2,sombra)
 for(const k of [-1,1])b(-3.407+k*.141,1.477,6.466,.044,.47,.067,aluminio)
 // Dos hastiales de distinto ancho con pórticos de ladrillo aparente.
 function hastial(u,w,v,y,h){
  b(u,(y-1.007)*.5,v-.84,w,y+1.007,1.681,terracota)
  d.orientar(...casa,A+PI/2)
  d.tejado(-v+1.267,y-.021,u,2.793,h,w+.095,terracota,true)
  d.tejado(-v+1.317,y+.062,u,2.824,h+.048,w+.336,teja,true)
  d.orientar(...casa,A)
  for(const k of [-1,1]){
   d.viga(u,y+h+.064,v+.191,u+k*(w*.5+.132),y-.015,v+.191,.104,cal)
   if(d.detalle){
    d.viga(u,y+h+.14,v+.141,u+k*(w*.5+.16),y+.066,v+.141,.063,barro)
    for(let j=0;j<22;j++)b(u+k*(w*.5-.103),.536+.243*j,v+.013,.173,.022,.021,miel)
   }
  }
 }
 hastial(-.72,1.736,6.492,5.747,.793)
 hastial(2.595,2.464,6.504,5.311,.731)
 arco(-.709,4.748,6.529,.937,1.229,sombra,2)
 arco(-.706,1.656,6.526,1.133,2.418,0x684d38,4)
 arco(2.594,4.257,6.526,1.727,1.377,sombra,6)
 vano(2.616,1.649,6.539,1.78,1.781,4,humo)
 b(2.611,1.773,6.724,1.804,.051,.063,aluminio)
 b(-.722,.24,6.836,1.859,.441,.724,barro)
 for(let i=0;i<3;i++)b(-.72,.051-.164*i,7.324+.264*i,1.854,.45,.288,i%2?miel:barro)
 b(2.334,.028,7.018,3.878,.612,.672,marfil)
 for(let j=0;j<9;j++){
  const u=.648+j*.424
  d.esfera(u,.491,7.122,.287,.284+.049*cos(j),.281,j%3?0x43602c:0x617337)
  d.mata(u,.326,7.159,.543+.075*sin(j),j*1.53,0x73884c)
 }
 piso(-.217,8.611,9.655,3.98)
 // Rampa de estacionamiento vista de frente. Las dos líneas claras
 // enmarcan el tramo central y terminan delante del primer escalón.
 for(const u of [-1.831,1.261])b(u,-.166,9.23,.082,.066,2.6,cal)
 b(-.207,-.188,10.648,9.663,.086,.126,aluminio)
 b(-5.016,.394,8.359,.237,2.174,4.27,blanco)
 acera(d,b)
 if(d.detalle){
  d.orientar(...casa,A+PI)
  for(const u of [-1.971,2.021])for(const h of [1.947,4.654])vano(u,h,7.767,1.611,1.276,2)
  d.orientar(...casa,A-PI/2)
  for(const h of [1.874,4.721])vano(-2.33,h,4.041,1.372,1.261,2)
 }
 d.orientar()
}

function edificio(d){
 const {b,vano,piso}=piezas(d,local)
 b(-.127,.793,-.159,5.133,3.832,14.064,marfil)
 b(-.091,5.672,-.277,5.002,5.853,13.787,blanco)
 b(-2.971,5.672,2.439,.874,5.853,8.322,marfil)
 b(-.137,8.648,-1.624,5.258,.316,11.516)
 b(-.372,8.637,5.763,5.723,.354,4.573,blanco)
 // Recuadro vertical a la izquierda de las dos balconadas.
 for(const y of [2.227,4.488,6.744]){
  b(-2.948,y,6.654,.754,2.119,.116,humo)
  b(-2.948,y-1.062,6.67,.788,.085,.136,aluminio)
 }
 for(const y of [2.917,5.656]){
  b(-.333,y,7.186,4.012,.235,1.572,blanco)
  b(-.329,y+.379,7.908,4.011,.661,.165,blanco)
  b(1.734,y+1.49,7.363,.336,2.867,1.242,blanco)
  vano(-1.119,y+1.531,6.642,1.951,2.369,2,0x4c7262)
  vano(.831,y+1.469,6.641,1.274,2.397,2,sombra)
  d.cristalClaro(-.373,y+1.081,7.952,3.838,.822,.066,turquesa)
  b(-.365,y+1.508,7.945,3.922,.059,.087,aluminio)
  if(d.detalle){
   for(const k of [-1,0,1])b(-.376+k*1.906,y+1.064,7.976,.064,.84,.068,aluminio)
   b(1.226,y+.281,7.374,.489,.497,.446,0x656e63)
   d.mata(1.214,y+.55,7.392,.914,1.637,0x43673a)
  }
 }
 vano(-.701,1.233,6.889,3.164,2.411,3,sombra)
 b(1.767,1.194,6.917,1.132,2.597,.157,0x604836)
 for(let j=0;j<4;j++)b(1.77,.188+.635*j,7.018,1.163,.061,.052,aluminio)
 piso(-.267,8.44,5.924,3.12)
 // El borde de la reja se detiene antes de la puerta lateral.
 const u=-1.126
 for(const y of [-.039,2.063])b(u,y,9.656,4.066,.094,.143,aluminio)
 d.verja(u,1.017,9.668,4.033,2.178,.096,0,aluminio)
 for(const x of [-3.185,-1.128,.889])b(x,.991,9.661,.121,2.288,.153,aluminio)
 b(-3.193,.794,8.298,.135,2.942,3.044,blanco)
 if(d.detalle){
  d.orientar(...local,A+PI/2)
  for(const v of [-3.588,2.794])for(const h of [4.385,7.444])vano(v,h,2.424,1.638,1.297,2)
  d.orientar(...local,A+PI)
  for(const h of [4.397,7.454])vano(.116,h,7.182,2.687,1.458,3)
 }
 d.orientar()
}

function vista(id,n,o,u,v,h,pisosJuego,alturaJuego,dibujar){
 const x=o[0]+u*cos(A)+v*sin(A),z=o[1]-u*sin(A)+v*cos(A)
 return {id,n,dir:'Calle 106 entre carreras 49E y 50',x,z,a:atan2(o[0]-x,z-o[1]),elevacion:h,radio:113,
  fuente,ocultar:[o],pisosJuego,alturaJuego,dibujar,
  alcance:'Plantas y alzado sobre la 106 según foto e informe · acceso y fondo estimados'}
}
export const villaHastiales106=[
 {...vista('villa-106-hastiales','Casa de doble hastial',casa,-.12,19.984,-.197,2,7.082,casaDoble),
  solidos:autos.map(zonaCarro),alto:1.37,
  perspectivas:[{vista:'fachada',nombre:'Los tres frentes de la 106',origen:casa,
   ojo:[-4027.954,2.278,-1381.833],rumbo:-A,inclinacion:.001,campo:67.06,encuadre:.548}]},
 vista('villa-106-local','Dos apartamentos sobre el local',local,-1.014,19.582,-.257,3,8.814,edificio)
]
