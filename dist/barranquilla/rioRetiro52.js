// Plantas de © colaboradores de OpenStreetMap. Ver rioRetiro52.md.
import {destinoPlanta} from './plantasNorte.js'
import {cota} from './terreno.js'

// Huella, ficha, centro, pisos registrados (0 si faltan), tono, lado visible,
// contorno, medianeras, vista desde la calle, objetivo y vista de la cubierta.
const retiros=[
 [674225248,'52b-92-22','Casa en L junto a la 92','Carrera 52B · cerca del 92-22',
  'Planta en L con un solo nivel.',
  -2516.8,-1249.9,1,0xe4cfb2,0,[[-8,9.4],[6,10.7],[8,-9.4],[0.8,-10.1],[-0.1,-0.8],[-6.9,-1.5]],[],
  [-2518.642,-1230.424],[-2517.8,-1239.85],[-2512.782,20,-1237.475]],
 [683749144,'52-92-74-fondo','Fondo bajo del 92-74','Interior entre las carreras 52 y 52B',
  'Al fondo del 92-74. Un nivel y muro contiguo al cuerpo de la carrera 52.',
  -2603,-1181.9,1,0xd9d3ca,1,[[6.3,7.6],[6.4,-7.5],[-6.2,-7.6],[-6.3,7.5]],[3],
  [-2606.696,-1242.447],[-2608.1,-1189.491],[-2608.055,20,-1193.94]],
 [683749145,'52-92-74','Casa del retiro corto','Carrera 52 · cerca del 92-74',
  'El volumen avanza hasta el retiro corto sobre la 52. Altura sin confirmar.',
  -2603.3,-1166.8,0,0xe3cfb5,0,[[-7,6.3],[6.7,6.6],[6.9,-6.2],[-6.7,-6.5]],[2],
  [-2611.36,-1153.464],[-2605.88,-1160.403],[-2598.414,23,-1154.69]],
 [683749146,'52-92-92','Casa del frente oblicuo','Carrera 52 · cerca del 92-92',
  'Un piso. El paño izquierdo se adelanta respecto al tramo diagonal.',
  -2618.8,-1167.2,1,0xdfd5c9,1,[[-6.7,-5.9],[-6.7,5.9],[0.9,5.9],[1,2.1],[6.6,0.4],[6.6,-5.9]],[4,5],
  [-2615.888,-1153.72],[-2621.7,-1161.3],[-2613.65,20,-1155.2]],
 [683749147,'52-92-92-fondo','Fondo tras el frente oblicuo','Interior de la carrera 52 junto al 92-92',
  'Cuerpo de un nivel detrás de la planta quebrada. Sin acceso visible en el mapa.',
  -2617.8,-1183.7,1,0xd6c7b3,0,[[-5.6,-9.8],[-5.4,9.8],[5.5,9.7],[5.3,-9.9]],[1],
  [-2644.611,-1153.498],[-2623.264,-1180.2],[-2629.747,20,-1178.428]],
 [683751266,'52b-92-61','Casa sobre el retiro de la 52B','Carrera 52B · cerca del 92-61',
  'Dos niveles en una planta ligeramente irregular.',
  -2566.9,-1208.7,2,0xeddac3,2,[[-8.5,7.7],[5.3,10.2],[8.6,-7.6],[-5.1,-10.1]],[],
  [-2561.682,-1236.301],[-2565.15,-1217.55],[-2569.812,23,-1221.43]],
 [683751267,'52b-92-73','Casa profunda de la 52B','Carrera 52B · cerca del 92-73',
  'El cuerpo se prolonga 27 m hacia el centro de manzana. Altura sin confirmar.',
  -2583.6,-1207.5,0,0xe1d9c8,2,[[-10.1,11.8],[5.1,14.6],[10.1,-11.9],[-5.1,-14.7]],[],
  [-2577.823,-1238.505],[-2581.1,-1220.8],[-2586.491,23,-1220.234]],
 [683751268,'52-92-24','Casa junto al 92-34','Carrera 52 · cerca del 92-24',
  'Comparte medianera con la casa más alta. Altura sin confirmar.',
  -2552.9,-1175.7,0,0xdfc9b4,3,[[5.3,8.7],[5.3,-8.7],[-5.3,-8.7],[-5.3,8.7]],[2],
  [-2552.955,-1158.01],[-2552.9,-1167],[-2547.75,23,-1163.7]],
 [683751270,'52-92-46','Casa estrecha de la 52','Carrera 52 · cerca del 92-46',
  'Dos niveles. Frente de 9,7 m entre dos plantas de distinta altura.',
  -2574.2,-1176.6,2,0xeddacb,3,[[4.8,9.7],[4.8,-9.8],[-4.9,-9.8],[-4.9,9.7]],[0,1],
  [-2574.288,-1156.96],[-2574.25,-1166.9],[-2569.05,23,-1164.6]],
 [683751271,'52-92-60','Casa baja del retiro amplio','Carrera 52 · cerca del 92-60',
  'Un nivel en una planta muy retirada de la calle.',
  -2588,-1182.1,1,0xe6d3b6,2,[[6.9,-8.1],[-6.9,-8.1],[-6.9,8.1],[6.9,8.1]],[],
  [-2588.027,-1156.284],[-2588,-1174],[-2582.85,20,-1170.1]],
 [712390333,'52-92-126','Casa girada de la 52','Carrera 52 #92-126',
  'Dos niveles sobre la curva. El frente se orienta al tramo oblicuo de la carrera.',
  -2651.9,-1172.1,2,0xe1d2bf,0,[[-8.7,1.7],[1.2,8.7],[8.7,-1.7],[-1.2,-8.7]],[],
  [-2661.758,-1158.113],[-2655.65,-1166.9],[-2654.623,23,-1159.329]],
 [712390334,'94-52-14','Casa de la esquina de la 94','Calle 94 #52-14',
  'El anuncio identifica dos pisos y cerramiento de concreto. Altura y trazado del muro estimados.',
  -2664.3,-1178.9,2,0xe6dfd4,3,[[-8.7,1.8],[1.2,8.8],[8.7,-1.7],[-1.1,-8.7]],[],
  [-2679.975,-1190.091],[-2669.2,-1182.35],[-2677.04,23,-1181.764]]
]

const {atan2,hypot,cos,sin,round}=Math
const cal=0xf0ede1,cemento=0xb7afa3,madera=0x95684a,bronce=0x59514a

function borde(d,q,j){
 const [x,z]=q.p[j],[u,v]=q.p[(j+1)%q.p.length],a=atan2(z-v,u-x)
 const w=hypot(z-v,u-x),c=cos(a),s=sin(a)
 const X=(t,b)=>(x+u)*.5+t*c+b*s,Z=(t,b)=>(z+v)*.5-t*s+b*c
 const nivel=(t,b)=>cota(q.x+X(t,b),q.z+Z(t,b))-cota(q.x,q.z)
 const caja=(t,y,b,l,h,f,k)=>d.caja(X(t,b),y,Z(t,b),l,h,f,a,k)
 return {w,caja,nivel,X,Z}
}

function sombra(d,q,j,tipo){
 const {w,caja}=borde(d,q,j)
 const n=Math.max(1,round(w/4.33)),paso=w/n
 const ancho=Math.min(paso-.31,3.023)
 for(let i=0;i<n;i++)for(let piso=0;piso<q.filas;piso++){
  const x=paso*(i+.5)-w*.5,y=(piso+.894)*q.h/q.filas
  const f=[.322,.568,.401,.713][tipo]
  caja(x,y,f*.5,ancho,.133,f,cal)
  if(tipo===1||tipo===2){
   const e=ancho*.5-.094
   for(const signo of [-1,1])caja(x+e*signo,y-.95,.159,.13,1.94,.377,tipo===1?cal:cemento)
  }
  if(!d.detalle||tipo===0)continue
  if(tipo===2){
   for(let k=0;k<4;k++)caja(x,y-.126-k*.072,.233,ancho-.271,.037,.185,madera)
  }else if(tipo===3){
   for(const signo of [-1,1]){
    caja(x+.383*ancho*signo,y-.184,.197,.118,.31,.463,cemento)
    caja(x+.383*ancho*signo,y-.145,.467,.118,.166,.354,bronce)
   }
  }else{
   caja(x,y-2.006,.154,ancho,.116,.396,cal)
  }
 }
}

function parterre(d,q,j,signo){
 const {w,nivel,caja,X,Z}=borde(d,q,j)
 const largo=Math.min(w*.352,5.1),t=signo*w*.236,b=1.574
 const y=nivel(t,b)
 caja(t,y+.082,b,largo,.437,.979,cemento)
 caja(t,y+.257,b,largo+.082,.104,1.065,cal)
 caja(t,y+.322,b,largo-.133,.055,.889,0x503f32)
 for(let k=0;k<7;k++){
  const u=t+largo*(k-3)/7
  d.mata(X(u,b),y+.338,Z(u,b),.647+.126*cos(k*2.62),k*.727,k%3?0x517736:0x69954b)
 }
}

// El anuncio menciona cerramiento de concreto y dos plazas de aparcamiento.
// Se dejan pasos libres. Ni el replanteo del lindero ni las puertas son seguros.
function esquina(d,q){
 const {caja,nivel}=borde(d,q,3)
 function tramo(a,b,lateral=false){
  const n=Math.ceil((b-a)/3.15),paso=(b-a)/n
  for(let i=0;i<=n;i++){
   const t=a+i*paso,x=lateral?11.87:t,z=lateral?t:4.763
   const y=nivel(x,z)
   caja(x,y+.62,z,.301,1.873,.301,cemento)
   caja(x,y+1.57,z,.349,.091,.349,cal)
   if(!i)continue
   const u=lateral?x:x-paso*.5,v=lateral?z-paso*.5:z,h=nivel(u,v)
   caja(u,h+.398,v,lateral?.184:paso-.182,1.386,lateral?paso-.182:.184,0xd5cbbd)
   caja(u,h+1.113,v,lateral?.243:paso-.177,.091,lateral?paso-.177:.243,cal)
  }
 }
 tramo(-6.27,-4.71)
 tramo(-1.09,4.29)
 tramo(6.346,11.87)
 tramo(-10.81,-6.89,true)
 tramo(-3.23,4.42,true)
}

function modelo([osm,clave,n,dir,nota,x,z,pisos,t,j,p,medianeras,calle,mira,arriba]){
 const angular=osm===712390334
 const fuente=angular?'https://www.metrocuadrado.com/inmueble/arriendo-casa-barranquilla-altos-de-riomar-4-habitaciones-4-banos-2-garajes/9851-M5466016':
  'https://www.openstreetmap.org/way/'+osm
 const [u,v]=p[j],[r,b]=p[(j+1)%p.length]
 const q={x,z,p,medianeras,t,h:pisos?3.12*pisos:6,filas:pisos||2,ancho:hypot(u-r,v-b)}
 const f=destinoPlanta(q,'riomar-'+clave,n,dir+' · Altos de Riomar',fuente,
  nota+' Alzado provisional sin foto confirmada.',calle,mira,arriba)
 f.pisosJuego=pisos
 f.radio=96
 const base=f.dibujar
 f.dibujar=d=>{
  base(d)
  d.orientar(x,z,0)
  switch(osm){
   case 674225248: sombra(d,q,j,1); sombra(d,q,5,0); parterre(d,q,j,-1); break
   case 683749144: sombra(d,q,j,0); break
   case 683749147: sombra(d,q,j,1); break
   case 683749145: sombra(d,q,j,2); break
   case 683749146: sombra(d,q,j,1); sombra(d,q,3,3); break
   case 683751266: sombra(d,q,j,1); parterre(d,q,j,1); break
   case 683751267: sombra(d,q,j,3); parterre(d,q,j,-1); break
   case 683751268: sombra(d,q,j,3); break
   case 683751270: sombra(d,q,j,2); parterre(d,q,j,1); break
   case 683751271: sombra(d,q,j,3); parterre(d,q,j,-1); break
   case 712390333: sombra(d,q,j,1); parterre(d,q,j,-1); break
   case 712390334: sombra(d,q,j,3); sombra(d,q,0,1); esquina(d,q); break
  }
  d.orientar()
 }
 const vista=(nombre,ojo,rumbo,inclinacion)=>f.perspectivas.push({
  vista:'cuadra',nombre,origen:[x,z],ojo,rumbo,inclinacion,campo:62})
 if(angular)vista('Calle 94 y carrera 52',[-2688.68,3.044,-1171.44],1.289,.017)
 const correccion={683749147:-.0189,683749145:.0126,683751267:-.0221,683751268:.0599,683751270:.1008}
 if(correccion[osm])f.a+=correccion[osm]
 if(osm===683749145)f.elevacion=-.159
 if(osm===683749145)vista('Los cuatro cuerpos junto al 92-74',[-2604.18,33.46,-1143.61],-.079,.801)
 if(osm===683751266)vista('Los retiros de la 52B',[-2551.69,2.46,-1234.76],-2.494,-.046)
 return f
}
export const rioRetiro52=retiros.map(modelo)
