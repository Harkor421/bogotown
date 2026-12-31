// Villa Santos, la curva de la carrera 48 y sus dos aceras en la 98.
// Contornos de © colaboradores de OpenStreetMap (ODbL).
// El paño blanco a la izquierda de Elixir está documentado en norte/villaCurva48.md.
import {cota} from './terreno.js'
const {sin,cos,atan2,PI}=Math
const cal=0xeeeae4,hueso=0xe5ddcd,arena=0xd3bfa5,crema=0xe6d2b9,gris=0xb3aba0,
 carpinteria=0x4e4640,vidrio=0x50646d,claro=0x6a8288,madera=0x856147
// Últimas cifras de OSM 751642…, centro, giro, altura, tono, rectángulos por ala.
const piezas=[
 [940,-3271.4,-884.9,-.45953,6,hueso,[[-8.69,8.515,-6.55,6.522]]],
 [944,-3292.5,-873.8,-.460935,6,arena,[[-5.573,5.607,.106,9.094],[-5.573,3.825,-9.118,.106]]],
 [931,-3298.7,-834.3,2.679329,6,cal,[[-5.857,3.837,-2.788,10.84],[-5.857,5.753,-9.586,-2.788],[-5.857,1.298,-10.862,-9.586]]],
 [938,-3322.8,-838.4,-2.030913,6.24,crema,[[-5.541,5.455,2.533,6.655],[-5.541,.693,-6.71,2.533]]],
 [930,-3321.4,-828.7,-2.029877,3.33,hueso,[[-3.546,3.536,-6.447,6.569]]],
 [939,-3312.6,-849.8,-2.029702,6,cal,[[-7.386,-2.31,-11.808,10.592],[-2.31,2.011,-11.808,11.836],[2.011,7.398,-7.578,11.836]]],
 [945,-3307.7,-879.6,-2.031184,6,hueso,[[-9.083,.151,-8.424,8.452],[.151,8.821,-8.424,2.705]]],
 [946,-3296,-896.2,-2.026427,6,crema,[[-7.367,3.445,-5.643,5.681],[3.445,5.306,-5.643,-3.243],[5.306,7.293,-5.643,-3.757]]],
 [941,-3286.5,-891.3,-2.035206,3.12,arena,[[-6.808,6.727,-4.485,4.53]]],
 [942,-3287.6,-911.5,-2.029475,6,cal,[[-6.586,6.587,-8.174,8.175]]],
 [943,-3276.1,-905.2,-2.035033,3.33,crema,[[-7.366,7.431,-3.764,3.758]]],
 [920,-3344.5,-883.9,1.110326,6,hueso,[[-11.169,11.259,-5.468,5.417]]]
]
const mundo=([,x,z,a],u,v)=>[x+cos(a)*u+sin(a)*v,z-sin(a)*u+cos(a)*v]
const elixir=[947,-3257.6,-867,-.463648]
const enElixir=(u,v)=>mundo(elixir,u,v)
const blanco=0xf1f0eb,marfil=0xe4ded4,oro=0xa78b68,oscuro=0x342e32
// Marco común con villaOccidente. La extensión se acerca a la placa del
// 96A-84 sin ocupar la franja abierta al lado izquierdo del cuerpo blanco.
function frente(d){
 d.orientar(...elixir.slice(1))
 const b=(u,y,v,w,h,f,c)=>d.caja(u,y,v,w,h,f,0,c)
 b(-16.875,1.929,-.532,10.562,7.978,5.964,blanco)
 b(-18.601,1.937,3.387,7.108,7.996,1.878,blanco)
 b(-13.318,1.668,3.147,3.452,7.448,1.414,marfil)
 b(-13.308,1.362,3.869,3.416,1.425,.067,oscuro)
 b(-13.298,1.331,3.922,3.184,1.253,.062,0x504449)
 b(-13.287,1.318,3.984,.063,1.238,.071,marfil)
 // Vano corrido rehundido bajo la cinta blanca. Borde ocre sobre el pretil.
 b(-13.285,4.233,3.875,3.364,1.562,.091,oscuro)
 b(-13.257,4.232,3.941,3.206,1.488,.059,0x463e3d)
 b(-13.282,3.048,4.085,3.51,1.45,.49,blanco)
 b(-13.284,5.515,4.073,3.557,1.09,.501,blanco)
 b(-13.215,4.323,4.008,.061,1.356,.076,carpinteria)
 b(-11.627,3.542,4.032,.218,4.851,.545,blanco)
 b(-16.856,5.978,.476,10.699,.123,7.783,marfil)
 b(-16.856,6.095,4.36,10.724,.111,.116,oro)
 b(-16.849,6.111,.383,10.633,.163,7.86,blanco)
 b(-16.834,6.204,4.346,10.651,.047,.091,oro)
 b(-12.72,-.283,4.008,2.58,1.708,.39,blanco)
 if(d.detalle){
  // El aviso en la ventana no se transcribe.
  b(-13.309,4.307,4.052,.947,.785,.021,0xf5e6cf)
  b(-13.309,4.544,4.067,.919,.153,.022,0x948847)
  for(const u of [-14.413,-12.272])b(u,4.323,4.012,.043,1.391,.078,carpinteria)
  b(-13.287,3.802,4.332,3.53,.071,.13,marfil)
  b(-13.289,4.958,4.302,3.548,.073,.159,marfil)
  for(const u of [-13.716,-12.984,-12.241])d.mata(u,.608,4.243,.644,u*3,0x556a39)
  b(-20.807,.107,4.363,2.046,2.775,.113,carpinteria)
  b(-20.807,.1,4.423,1.92,2.644,.074,madera)
 }
}
function levantar(d,p){
 const [id,x,z,a,h,c,alas]=p
 let ang=a
 function orientar(lado=0){ang=a+lado*PI/2;d.orientar(x,z,ang)}
 const y0=cota(x,z)
 const suelo=(u,v)=>cota(x+cos(ang)*u+sin(ang)*v,z-sin(ang)*u+cos(ang)*v)-y0
 const b=(u,y,v,w,m,k,t)=>d.caja(u,y,v,w,m,k,0,t)
 orientar()
 for(const [l,r,g,f] of alas){
  const u=(l+r)/2,v=(g+f)/2,w=r-l,k=f-g
  const y=Math.min(-1.5,suelo(l,g)-.21,suelo(l,f)-.21,suelo(r,g)-.21,suelo(r,f)-.21)
  b(u,(h+y-.169)/2,v,w,h-y-.169,k,c)
  b(u,h-.121,v,w,.096,k,gris)
  b(u,h-.0365,v,w-.036,.073,k-.035,0xc6bfb2)
 }
 function ventana(u,y,v,w,m=1.213){
  b(u,y,v+.019,w,m,.07,carpinteria)
  b(u,y,v+.069,w-.091,m-.079,.046,w<1.731?vidrio:claro)
  d.perfiles(u,y,v+.113,w-.046,m-.037,.055,w<2.44?3:5,false,marfil)
  if(d.detalle)b(u,y-.5*m-.037,v+.115,w+.128,.08,.253,gris)
 }
 function fila(v,w,centros,superior=true){
  for(const u of centros){
   ventana(u,suelo(u,v)+1.469,v,w)
   if(superior)ventana(u,h-1.438,v,w+.171,1.385)
  }
 }
 function entrada(u,v,w){
  const y=suelo(u,v+.269)
  b(u,y+1.159,v+.039,w+.158,2.382,.143,gris)
  b(u,y+1.121,v+.13,w,2.234,.061,madera)
  b(u,y+2.383,v+.154,w+.402,.115,.39,cal)
  b(u,y-.052,v+.19,w+.235,.214,.473,gris)
  if(d.detalle){
   b(u,y+1.989,v+.196,w-.084,.341,.078,carpinteria)
   b(u+w*.326,y+1.085,v+.23,.045,.385,.077,cal)
  }
 }
 const [l,r,g,f]=alas[0]
 if(id===940){
  fila(f,1.736,[-6.217,-3.157])
  orientar(-1)
  fila(-l,2.024,[-3.736,.179,3.948])
  frente(d)
 }else if(id===944){
  // La placa cae en el testero derecho, junto al giro hacia la 48.
  fila(f,1.836,[-3.454,-.02,3.541])
  orientar(1)
  entrada(-6.76,r,1.385)
  ventana(-6.693,4.646,r,1.864)
  fila(r,2.254,[-2.488])
  fila(3.825,2.072,[2.037,6.364])
 }else if(id===931){
  entrada(-2.679,f,1.588)
  ventana(-2.743,4.433,f,2.209)
  fila(f,2.512,[1.487])
  orientar(-1)
  fila(-l,2.06,[-7.912,-3.666,.272,4.51,8.488])
  orientar(1)
  fila(r,2.286,[-8.155,-3.644,.868])
 }else if(id===938){
  entrada(1.701,f,1.364)
  ventana(2.731,4.728,f,2.726)
  fila(f,2.11,[-3.835,-.673])
  b(-.063,3.089,f+.087,10.802,.121,.231,cal)
  orientar(-1)
  fila(-l,1.731,[-3.692,1.202,4.868])
 }else if(id===930){
  entrada(1.998,f,1.346)
  ventana(-1.304,1.298,f,1.972)
  orientar(1)
  fila(r,1.312,[-4.132,.167,4.526],false)
 }else if(id===939){
  fila(f,2.491,[-4.992])
  entrada(-.21,11.836,1.641)
  ventana(.049,4.475,11.836,2.541)
  fila(11.836,2.827,[4.523])
  orientar(-1)
  fila(-l,2.037,[-8.309,-4.031,.476,4.854,8.201])
  orientar(1)
  fila(7.398,2.16,[-9.06,-4.353,1.645,5.263])
 }else if(id===945){
  fila(f,1.998,[-6.5,-2.323])
  entrada(2.054,2.705,1.402)
  ventana(2.115,4.515,2.705,2.187)
  fila(2.705,2.361,[6.422])
  orientar(1)
  fila(8.821,1.719,[-.673,1.954,4.327])
 }else if(id===946){
  entrada(.691,f,1.375)
  ventana(.631,4.563,f,2.698)
  fila(f,1.897,[-5.986,-3.014])
  orientar(-1)
  fila(-l,1.573,[-3.503,.103,3.767])
 }else if(id===942){
  entrada(-1.521,f,1.488)
  ventana(-2.223,4.517,f,2.386)
  fila(f,2.194,[-4.897,2.092,4.877])
  orientar(-1)
  fila(-l,1.877,[-5.604,-1.908,1.643,5.748])
  orientar(1)
  fila(r,1.635,[-4.647,.293,4.918])
 }else if(id===943||id===941){
  // Boceles sobre el costado del patio. No se abren accesos en las medianeras.
  orientar(-1)
  ventana(-.313,1.512,-l,2.027,1.007)
  orientar(1)
  entrada(-.129,r,1.341)
  for(const u of [-2.504,2.457])ventana(u,1.694,r,1.144,.982)
 }else{
  entrada(6.799,f,1.652)
  ventana(7.284,4.49,f,2.94)
  fila(f,2.321,[-8.948,-4.847,-.831,3.023])
  b(-2.511,3.208,f+.091,16.783,.191,.272,cal)
  orientar(1)
  fila(r,1.945,[-2.519,2.213])
  orientar(-1)
  fila(-l,1.611,[-2.371,1.721])
 }
}

function visita(id,n,dir,indices,inicio,tomas,alcance,fuente){
 const grupo=indices.map(i=>piezas[i]),p=grupo[0]
 const [u,v,s,t,elevacion]=inicio,[x,z]=mundo(p,u,v),[X,Z]=mundo(p,s,t)
 return {
  id:'villa-'+id,n,dir:dir+' · Villa Santos',x,z,a:atan2(X-x,z-Z),elevacion,radio:118,
  ocultar:grupo.map(q=>q.slice(1,3)),alcance,
  fuente:fuente||'https://www.openstreetmap.org/way/751642'+p[0],
  perspectivas:tomas.map(([vista,nombre,u,v,h,s,t,y,campo])=>{
   const [a,b]=mundo(p,u,v),[x,z]=mundo(p,s,t)
   return {vista,nombre,origen:p.slice(1,3),ojo:[a,h,b],rumbo:atan2(x-a,b-z),
    inclinacion:atan2(h-y,Math.hypot(x-a,z-b)),campo}
  }),
  dibujar(d){for(const p of grupo)levantar(d,p);d.orientar()}
 }
}
const blanca=visita('blanca-96a-84','Casa blanca junto a Elixir','Carrera 48 cerca del #96A-84',[0],
 [4.296,16.161,5.824,14.142,-.47],[
  ['ventana','El marco blanco y la ventana',.355,16.655,3.407,6.781,14.158,5.984,58],
  ['ala','Frente avanzado y cuerpo posterior',-4.875,16.178,18.972,.92,5.41,3.862,60]
 ],'Detalle visible desde el retorno de la 48. Asociación y extensión hacia la calle probables. Lado oculto y altura estimados.',
 'https://ak-d.tripcdn.com/images/0222u12000rd21rd8FB86_R_960_660_R5_D.jpg')
const [cx,cz]=enElixir(5.291,20.483)
blanca.perspectivas.push({vista:'junto-a-elixir',nombre:'La casa a la izquierda de Elixir',origen:elixir.slice(1,3),
 ojo:[cx,2.2262,cz],rumbo:-.040615,inclinacion:-.118008,campo:49.099})
blanca.solidos=[[[-22.155,-3.515],[-11.518,-3.515],[-11.518,4.339],[-22.155,4.339]].flatMap(([u,v])=>enElixir(u,v))]
blanca.alto=8.112
blanca.altosSolidos=[8.112]
export const villaCurva48=[
 blanca,
 visita('curva-96a-96','El quiebre hacia el retorno','Carrera 48 cerca del #96A-96',[1],
  [7.698,5.572,5.577,6.703,-.237],[
   ['giro','Testero y ala retranqueada',7.832,-3.43,7.747,3.256,2.346,2.898,63]
  ],'Acceso probable por el costado de la placa. Vanos y altura provisionales.'),
 visita('curva-48-fondo','Casa con dos entrantes','Carrera 48 hacia la 96A',[2],
  [-3.381,15.482,-2.626,10.843,-.169],[
   ['fondo','Doble quiebre posterior',5.985,13.318,22.672,.172,-3.558,1.982,58]
  ],'Contorno escalonado. Puerta, paños y altura estimados.'),
 visita('curva-98-46','Dos plantas frente a la 98','Calle 98 cerca del #47-46',[3,4],
  [1.864,16.416,1.657,6.648,-.114],[
   ['escalon','Ala posterior y cuerpo bajo',13.138,11.697,14.155,4.238,-.247,3.205,56]
  ],'Dos pisos en la casa en L. Frente de empresas según directorios. Actividad actual y vanos por comprobar.',
  'https://www.informacion-empresas.co/Empresa_COMPRADIRECTO-CO-SAS.html'),
 visita('curva-98-patio','Frente escalonado de la 98','Calle 98 entre la 47 y la 49C',[5],
  [-1.336,20.127,-.19,11.834,-.124],[
   ['recorte','El recorte junto al paso',-10.094,14.955,11.684,-4.981,.592,2.172,59]
  ],'Edificio próximo al #47-66. Identidad, pisos y alzado por confirmar.'),
 visita('curva-98-90','Entrante junto al sendero','Calle 98 cerca del #47-90',[6],
  [.893,12.438,2.093,2.707,-.149],[
   ['esquina','El frente y la medianera',9.948,10.743,6.966,1.68,2.615,2.414,67]
  ],'Placa próxima a la esquina. Altura y alzado estimados. Actividad actual por verificar.'),
 visita('curva-98-chaflan','Quiebre oblicuo y cuerpo trasero','Calle 98 hacia la 49C',[7,8],
  [-.404,16.146,.715,5.681,-.131],[
   ['recodo','Recodo de la planta y cuerpo bajo',10.378,5.181,13.084,.175,-4.123,1.909,64]
  ],'Un piso en la pieza trasera. Edificio y altura del frente sin confirmar.'),
 visita('curva-98-par','Dos cuerpos alineados','Calle 98 hacia el #47-150',[9,10],
  [-1.416,16.688,-1.608,8.173,-.121],[
   ['dos','Separación de los dos cuerpos',-10.258,11.723,16.775,-.739,-5.14,2.417,63]
  ],'Dos cuerpos con ejes casi coincidentes. Alturas, identidad y vanos estimados.'),
 visita('curva-98-49c','Casa frente a la calle 98','Calle 98 junto a la carrera 49C',[11],
  [6.71,13.494,6.89,5.42,-.117],[
   ['testero','El testero hacia la 49C',14.405,11.119,6.842,8.613,1.364,2.341,58]
  ],'La placa 98-9 orienta el extremo de la casa. Acceso y relación con La Marsellesa pendientes de foto.')
]
