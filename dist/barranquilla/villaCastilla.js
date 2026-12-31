// Borde de Castilla Vieja. Documentación y límites en norte/villaCastilla.md.
// Patio desde la 50 y Baskonia. Paño de la 51 desde los juegos del parque.
// Siguen sin confirmarse los frentes de la 98B y el acceso al recinto.
import {vistaCalle98} from './villaCincuenta.js'
import {cota} from './terreno.js'
const {cos,sin,atan2,hypot}=Math
const X=-3248,Z=-1163.7,A=-.465,C=cos(A),S=sin(A)
const punto=(u,v)=>[X+C*u+S*v,Z-S*u+C*v]
const cal=0xf1eee6,piedra=0xdfd9cb,sombra=0xada99e,humo=0x55595b,
 gris=0x818784,marco=0xc3c4bd,techo=0xadafa9
const vidrios=[0x516672,0x778484,0x65777a,0x455960,0x869497]

// Lados ortogonales en el plano de la manzana. Se dejan unos 20 cm
// para los salientes dentro de cada contorno. +v apunta a la carrera 50.
const bloques=[
 // 751607584
 [[-3283,-1163.3],[
  [-20.54,5.5],[-30.89,5.5],[-30.89,11.89],[-33.04,11.89],[-33.04,9.98],
  [-36.14,9.98],[-36.14,11.89],[-41.58,11.89],[-41.58,21.51],
  [-29.5,21.51],[-29.5,26.54],[-20.54,26.54]
 ]],
 // 751607591
 [[-3270.2,-1186.4],[
  [-24.53,-20.43],[-24.53,-18.79],[-27.56,-18.79],[-27.56,-14.74],
  [-40.17,-14.74],[-40.17,-5.75],[-29.56,-5.75],[-29.56,-.08],
  [-22.58,-.08],[-22.58,-1.1],[-19.77,-1.1],[-19.77,-20.43]
 ]]
]

// Las franjas de cubierta y los muros se obtienen del mismo contorno.
// Se respetan también los entrantes pequeños que dan al patio entre las L.
// Dos alzados distintos que dan al mismo patio. Coordenada v decreciente
// de izquierda a derecha según la foto tomada al otro lado de la calle 98.
function galerias98(d,b,dy,corto){
 const u=corto?-20.54:-19.77,v=corto?15.99:-10.73
 const claro=0xf6f4ee,granate=0x955957,aluminio=0xc4c4bf
 const base=corto?'98b-galeria-':'98b-pares-'
 for(let j=0;j<4;j++){
  const tipo=Math.min(j,2)
  d.planta(base+tipo,u,dy+j*3.12,0,Math.PI/2,1,t=>{
   const cr=vidrios[[2,3,0][tipo]]
   function vano(z,w,h,y,c,n){
    t(-z,y,.066,w+.143,h+.163,.134,aluminio)
    t(-z,y,.151,w,h,.071,c)
    if(!d.detalle)return
    t(-z,y-h*.5-.081,.138,w+.235,.1,.317,claro)
    for(let i=1;i<n;i++)t(-z+w*(i/n-.5),y,.205,.054,h,.054,claro)
   }
   function rojo(z){
    vano(z,1.661,2.166,1.659,0x594648,1)
    t(-z,.644,.248,1.779,.982,.216,granate)
    t(-z,1.157,.248,1.843,.061,.286,claro)
    if(d.detalle&&j>0){
     for(let i=0;i<7;i++)t(-z-.774+i*.258,1.942,.223,.057,1.559,.069,granate)
     for(let i=0;i<4;i++)t(-z,1.281+i*.406,.227,1.736,.057,.067,granate)
    }
   }
   if(corto){
    rojo(22.579)
    if(j>=2)rojo(11.104)
    vano(25.715,1.315,1.752,1.691,cr,2)
    if(j>=2)vano(6.843,1.451,1.746,1.693,cr,2)
    for(const z of [15.346,18.966])vano(z,3.549,1.62,1.671,j===1?0x233741:cr,j===1?1:3)
    t(-17.119,.661,.176,7.756,1.055,.379,claro)
    t(-17.065,2.853,.223,7.621,.194,.519,claro)
    if(d.detalle)for(const z of [13.104,17.16,21.05])t(-z,1.726,.237,.305,2.968,.594,claro)
   }else{
    rojo(-16.982)
    vano(-2.344,1.512,1.833,1.437,cr,2)
    vano(-5.241,1.58,1.385,1.723,cr,2)
    for(const z of [-9.128,-13.141])vano(z,j===1?2.421:2.784,.913,1.841,j===1?0x26313b:cr,2)
    if(d.detalle)t(17.977,1.554,.139,.189,3.118,.264,claro)
   }
  })
 }
 // Dos casetones y un segundo escalón con antepecho en el testero alto.
 const x=u-4.385
 b(x,13.674,v,5.827,2.333,5.42,claro)
 b(x,14.883,v,5.97,.18,5.579,marco)
 b(x-.951,13.184,v+3.69,3.72,1.233,2.018,0xe0e2de)
 b(x-.817,15.374,v-.184,3.122,.962,2.454,claro)
 if(d.detalle){
  for(let k=0;k<4;k++)b(x+2.934,13.97+k*.119,v,.051,.043,1.465,gris)
  b(x+2.961,13.181,v+1.94,.08,1.193,.894,marco)
 }
}

// Ala 751607591 hacia la carrera 51. Dos huecos estrechos superpuestos
// aparecen entre ramas. La continuidad arriba y abajo es estimada.
function costado51(d,dy){
 for(let j=0;j<4;j++){
  const visto=j===1||j===2
  d.planta('98b-hacia-51-'+j,0,dy+3.12*j,-14.74,Math.PI,1,b=>{
   b(33.865,1.551,.013,12.592,3.098,.036,0xf4f3ef)
   for(const [x,w,h,y] of [[31.078,.928,1.372,1.108],[37.82,1.535,1.395,1.674]]){
    const angosto=x<33
    const vidrio=visto&&angosto?(j===1?0x4b484b:0x775e61):vidrios[j]
    b(x,y,.045,w+.193,h+.202,.048,0xd4d5ce)
    b(x,y,.081,w,h,.036,vidrio)
    b(x,y+h/2+.076,.144,w+.192,.104,.227,cal)
    b(x,y-h/2-.064,.139,w+.258,.097,.21,cal)
    if(!d.detalle)continue
    for(const k of [-1,1])b(x+k*(w/2+.031),y,.132,.068,h+.061,.158,0xedece7)
    b(x,y+.348,.113,w,.042,.044,marco)
    if(angosto){
     b(x,y+.542,.111,w,.303,.022,0x645a58)
     b(x,y+.366,.135,w,.043,.051,humo)
    }else b(x,y,.113,.039,h,.045,marco)
   }
  })
 }
}

function bloque(d,[centro,p]){
 d.orientar(X,Z,A)
 const corto=p===bloques[0][1]
 const dy=cota(...centro)-cota(X,Z),paso=3.12,H=4*paso
 const b=(x,y,z,w,h,l,c,a=0)=>d.caja(x,y+dy,z,w,h,l,a,c)
 const niveles=[...new Set(p.map(q=>q[1]))].sort((a,b)=>a-b)
 for(let i=1;i<niveles.length;i++){
  const v=niveles[i-1],f=niveles[i]-v,z=v+f/2
  const cortes=[]
  for(const [k,[u,t]] of p.entries()){
   const e=p[(k+1)%p.length][1]
   if((t>z)!==(e>z))cortes.push(u)
  }
  cortes.sort((a,b)=>a-b)
  for(let j=0;j<cortes.length;j+=2){
   const w=cortes[j+1]-cortes[j],x=cortes[j]+w/2
   if(corto&&v<11.89&&cortes[j+1]===p[0][0]){
    // Sobre el jardín se abre un tramo del primer nivel. El borde de
    // la losa sigue el contorno de la planta de arriba.
    const retiro=4.37
    b(x-retiro*.5,H/2-.5,z,w-retiro,H+1,f,cal)
    b(x+(w-retiro)*.5,H/2+1.418,z,retiro,H-2.836,f,cal)
   }else b(x,H/2-.5,z,w,H+1,f,corto?cal:piedra)
   b(x,H+.035,z,w,.07,f,gris)
  }
 }
 for(const [k,[x,z]] of p.entries()){
  const [u,v]=p[(k+1)%p.length],l=hypot(u-x,v-z)
  const c=(u-x)/l,s=(z-v)/l,a=atan2(s,c)
  const cara=(t,y,r,w,h,f,color)=>b(x+c*t+s*r,y,z-s*t+c*r,w,h,f,color,a)
  if(corto&&(k===0||k===11)){
   const limite=k===0?4.37:6.39
   cara((l+(k?-limite:limite))*.5,-.227,.026,l-limite,1.376,.061,sombra)
  }else cara(l/2,-.227,.026,l+.034,1.376,.061,sombra)
  cara(l/2,H+.135,.012,l+.045,.403,.141,cal)
  cara(l/2,H+.35,.018,l+.083,.061,.193,marco)
  if(!corto&&k===3){costado51(d,dy);continue}
  if(k===11)continue
  const n=Math.floor(l/2.65)
  if(!n)continue
  const ancho=l/n,w=Math.min(ancho*.546,2.129)
  // Acabado provisional. Sin numeración, portones ni balcones inventados.
  for(let j=0;j<4;j++){
   const y=j*paso+1.674
   for(let i=0;i<n;i++){
    const m=ancho*(i+.5),vidrio=vidrios[(k+i*3+j*2)%vidrios.length]
    if(corto&&k===0&&!j&&m<5)continue
    cara(m,y,.024,w+.186,1.584,.073,cal)
    cara(m,y,.077,w,1.395,.043,vidrio)
    if(!d.detalle)continue
    cara(m,y-.754,.081,w+.276,.104,.17,marco)
    cara(m,y+.716,.073,w+.158,.066,.128,humo)
    cara(m,y,.113,.042,1.392,.037,marco)
    cara(m,y+.311,.115,w,.04,.037,marco)
   }
  }
 }
 galerias98(d,b,dy,corto)
 if(corto)costado(d,b)
 d.orientar()
}

// Un paño blanco sobre el jardín. La ventana enrejada y el bajo libre
// se ven detrás de las palmas. La asignación al ala corta es aproximada.
function costado(d,b){
 b(-20.877,.882,5.859,.394,3.734,.426,cal)
 b(-22.982,2.844,8.687,4.814,.275,6.352,cal)
 b(-24.881,1.148,8.69,.205,3.395,6.38,0xcec9bd)
 b(-24.746,1.396,8.751,.063,2.58,3.096,0x677676)
 b(-20.557,7.603,8.682,.066,9.193,6.36,cal)
 b(-20.511,4.674,10.944,.119,1.632,1.163,0x697179)
 b(-20.511,4.652,7.674,.127,1.754,2.085,0x61676d)
 if(!d.detalle)return
 for(const v of [6.648,8.699,10.383,11.501])b(-20.416,4.697,v,.085,1.817,.061,gris)
 for(const v of [7.281,8.07])b(-20.436,4.647,v,.07,1.751,.072,humo)
 b(-20.461,3.769,7.674,.283,.081,2.194,marco)
 for(let i=0;i<5;i++)b(-20.383,3.927+.161*i,7.67,.051,.042,2.128,0x313438)
 b(-20.521,3.81,15.986,.057,.232,1.033,0x52504e)
 b(-20.512,4.241,21.759,.058,.214,.826,0x585953)
 for(const v of [7.328,8.772,10.221])b(-24.693,1.372,v,.058,2.531,.062,gris)
}

// Sufijo OSM 751607xxx, centro, ancho y fondo visibles de cada cubierta.
// Los tramos no equivalen a plazas. El lote conserva la colisión de planta.
const piezas=[
 [569,-3272.6,-1152.5,4.06,3.36],
 [567,-3267.8,-1150.2,4.92,3.08],
 [570,-3263.2,-1147.8,4.04,3.28],
 [571,-3258.5,-1145.6,4.19,3.6],
 [572,-3254.1,-1143.4,3.46,3.43],
 [573,-3247.6,-1140.5,8.53,3.37],
 [574,-3241.1,-1137.6,3.64,3.05],
 [575,-3236.9,-1135.5,4.19,3.32],
 [576,-3230.3,-1132.3,9.19,3.56]
]
// Desde el patio junto a la carrera 50 se ven los apoyos claros y la cubierta rojiza.
// El dibujo de los calados y el ritmo de las cerchas se aproximan.
const nieve=0xf5f5ef,rojo=0xad4e43,acero=0xb2b7b9
function cubiertas(d){
 for(const [id,x,z,w,f] of piezas){
  d.orientar(x,z,A)
  const b=(u,y,v,l,h,r,c)=>d.caja(u,y,v,l,h,r,0,c)
  const n=w>7?2:1
  if(id===567||id===571)d.arbol(0,3.954,id===567?6.736:5.41,'almendro')
  d.tejado(0,2.487,0,w,.63,f,rojo,true)
  b(0,2.445,0,w-.043,.093,f-.029,0xe8e9e7)
  b(0,-.257,0,w-.11,.778,f-.11,0x9c9992)
  const v=f/2-.174
  for(const s of [-1,1]){
   b(0,2.221,s*v,w-.058,.083,.069,nieve)
   b(0,2.438,s*(f/2-.053),w-.035,.118,.064,rojo)
   for(let j=0;j<=n;j++){
    const u=(j/n-.5)*(w-.379)
    b(u,1.174,s*v,.127,2.634,.127,nieve)
    if(!d.detalle)continue
    b(u,.238,s*v,.192,.312,.197,marco)
    b(u,2.391,s*v,.22,.195,.151,acero)
    if(s===1)b(u,2.227,0,.089,.103,f-.31,nieve)
   }
  }
  // Paños calados visibles a través de los soportes.
  const r=f/2-.266,l=Math.min(w-.62,2.476)
  b(0,.572,r,l,1.193,.14,nieve)
  b(0,1.684,r,l,.188,.141,nieve)
  if(d.detalle){
   const c=Math.floor(l/.194)
   for(let j=0;j<=c;j++)b(l*(j/c-.5),1.389,r,.073,.481,.136,nieve)
   b(0,1.392,r,l,.054,.141,nieve)
   const m=Math.ceil(w/.408)
   for(let j=0;j<m;j++){
    const u=w*(j/m-.5)
    d.viga(u,2.221,-v,u+w*.5/m,2.431,-v,.031,nieve)
    d.viga(u+w*.5/m,2.431,-v,u+w/m,2.221,-v,.031,nieve)
   }
   if(id===567||id===569)d.estacionado(0,-.103,Math.PI*.5,
    id===569?0xc4c7c7:0x383e46,.137,true,id===569?.841:.928)
  }else b(0,1.391,r,l,.463,.072,marco)
 }
 // La planta 751607553 entre las L no se identifica con el
 // acceso. Se conserva como cuerpo bajo independiente sin rotular.
 d.orientar(-3279.8,-1180.2,A)
 d.caja(0,1.059,0,3.939,3.66,7.919,0,piedra)
 d.caja(0,2.918,0,4.271,.132,8.152,0,cal)
 d.caja(0,3.008,0,4.202,.078,8.108,0,techo)
 d.caja(0,.127,0,4.034,.549,7.99,0,sombra)
 for(const k of [-1,1])d.caja(2.038*k,3.054,0,.119,.126,8.107,0,cal)
 d.orientar()
}

// Dos fotos en el jardín de la dirección de la 50. Se conserva un
// pasillo entre la zona de juego y la hilera de cubiertas.
function patio(d){
 const [x,z]=punto(-15.48,10.41)
 d.orientar(x,z,A)
 const b=(u,y,v,l,h,r,c)=>d.caja(u,y,v,l,h,r,0,c)
 b(.172,-.222,2.19,9.485,.821,4.501,0xc5bbaa)
 b(.172,.177,2.19,9.293,.073,4.347,0x688441)
 // Paso de baldosa roja en primer plano, con un dibujo en el borde.
 b(.395,-.152,-1.919,4.249,.637,3.891,0xb96851)
 if(d.detalle){
  d.adoquin(.395,-1.919,4.218,3.869,0xb6624b,.173,true)
  for(const k of [-1,1]){
   b(.395+k*1.814,.173,-1.919,.063,.013,3.394,0x3b3946)
   b(.395,.173,-1.919+k*1.661,3.624,.014,.067,0x3b3946)
  }
  for(let i=-5;i<=5;i++)for(let j=-4;j<=4;j++)
   d.caja(.395+i*.302,.174,-1.919+(j+.5)*.302,.092,.014,.092,.785,0x933d29)
 }
 // Un columpio de una plaza, pintado de rojo, y dos bancas enfrentadas.
 const tubo=0x943a32
 for(const k of [-1,1]){
  const u=k*1.356
  for(const j of [-1,1])d.viga(u,.177,3.286+j*.847,u,2.541,3.286,.061,tubo)
  if(d.detalle){
   d.viga(u,1.092,2.786,u,1.092,3.786,.037,tubo)
   d.viga(k*.446,2.499,3.286,k*.416,.677,3.217,.013,0x544d49)
   b(k*.408,.776,3.217,.051,.203,.376,tubo)
  }
 }
 d.viga(-1.451,2.518,3.286,1.451,2.518,3.286,.076,tubo)
 if(d.detalle){
  b(0,.642,3.202,.887,.076,.336,0x914835)
  b(0,.848,3.367,.869,.118,.07,tubo)
  for(let i=1;i<5;i++)b((i-2.5)*.155,.745,3.367,.039,.121,.049,tubo)
  for(const k of [-1,1]){
   // Los bancos se apoyan directamente sobre el césped.
   const u=k>0?.951:-2.953,v=k>0?1.231:2.677
   for(const j of [-1,1]){
    const s=v+j*.815
    for(const m of [-1,1])d.tronco(u+m*.215,.409,s,.024,.036,.437,0x393632)
    b(u,.653,s,.632,.064,.058,0x393632)
    d.viga(u+.157*k,.562,s,u+.314*k,1.198,s,.03,0x393632)
    d.viga(u-.198*k,.661,s,u-.244*k,.868,s,.021,0x393632)
    d.viga(u-.244*k,.868,s,u+.231*k,.868,s,.024,0x393632)
   }
   for(let j=0;j<4;j++){
    b(u+(j-1.5)*.131,.697,v,.111,.046,1.835,0xa7674c)
    b(u+(.216+j*.032)*k,.793+.123*j,v,.05,.102,1.831,0x935138)
   }
  }
 }
 b(.17,.191,-.029,9.541,.281,.166,nieve)
 b(.17,.172,4.419,9.577,.167,.176,nieve)
 b(4.845,.173,2.192,.141,.212,4.418,nieve)
 d.orientar()
}

function jardinera(d){
 const [x,z]=punto(-18.826,7.993)
 d.orientar(x,z,A)
 const b=(u,y,v,l,h,r,c)=>d.caja(u,y,v,l,h,r,0,c)
 b(0,.074,0,2.806,.957,4.509,0xb7a894)
 b(0,.552,0,2.769,.069,4.468,0x6a813d)
 b(1.536,.217,-1.718,.489,.688,.702,0xb9b09d)
 b(1.522,.596,-1.723,.523,.056,.714,0x347a9e)
 b(1.118,-.157,-2.998,2.208,.534,1.473,0xc3b7a8)
 // Macizo junto al extremo del bloque sobre pilares.
 for(const [x,z,h] of [[-.335,-.965,3.343],[.249,-.334,3.605],[.389,.822,3.305],[-.387,1.113,3.015]]){
  if(!d.detalle)d.arbol(x,z,h,'palma')
  else{
   const t=.346+h*.797,r=x*.427,s=z*.33
   d.viga(x-r,.58,z-s,x,t-.056,z,.056,0x746d4d)
   for(let i=0;i<7;i++){
    const a=i*.898+x,u=cos(a),v=sin(a)
    d.viga(x,t-.346,z,x+.627*u,t+.064,z+.627*v,.018,0x6d813d)
    d.mata(x+.633*u,t-.142,z+.633*v,.949+.208*cos(a),a,0x44652e)
   }
   d.esfera(x,.863,z,.666,.411,.642,0x3b662a)
  }
 }
 if(d.detalle){
  for(let i=0;i<19;i++){
   const a=i*Math.PI*2/19
   d.esfera(1.122*cos(a),.602,1.735*sin(a),.211,.092,.208,i%2?0xccc3b2:0xf9f5ee)
  }
  b(6.598,.253,1.057,1.486,.849,1.291,0xb2a392)
  b(6.598,.688,1.057,1.397,.077,1.214,0x65843e)
  for(let j=0;j<3;j++)for(let i=0;i<6;i++){
   const k=i+j*4
   d.esfera(7.313+j*.019,.104+j*.216,0.516+i*.217,.102,.108+.03*cos(k),.106,
    [0xd6d0c8,0xb6afa7,0x858179][k%3])
  }
  d.mata(6.653,.74,1.037,.824,.853,0x416c3d)
 }
 d.orientar()
}

function vista(u,v,x,z,elevacion){
 const [m,n]=punto(u,v),[a,b]=punto(x,z)
 return {x:m,z:n,a:atan2(a-m,n-b),elevacion,radio:112}
}

export const villaCastilla=[
 {id:'villa-98b-bloques',n:'Bloques de la calle 98B',dir:'Calle 98B #50-48 · ubicación probable',
  fuente:'https://valortotal.com.co/edificio/barranquilla/calle-98b-50-48',
  alcance:'Patio desde Baskonia y huecos del costado de la 51 desde el parque. Frente de la 98B pendiente.',
  perspectivas:[{vista:'jardinera',nombre:'Palmas y pilares',origen:[-3262.285,-1161.894],
   ojo:[-3262.285,1.812,-1161.894],rumbo:-1.0675,inclinacion:0.0843,campo:52,encuadre:0.426},
   vistaCalle98('desde-baskonia','Galerías y calados',-3274.38,-1158.49,10.592,.277),
   vistaCalle98('ala-norte','Ventanales hacia el patio',-3261.268,-1181.675,10.743,.274),
   {vista:'hacia-51',nombre:'Ventanas desde el parque',origen:[-3275.27143,-1227.52561],
    ojo:[-3274.39162,4.11303,-1245.27851],rumbo:3.0461,inclinacion:-.0349,campo:31,encuadre:.306}],
  ...vista(-45.55,-26.3,-36,-1.8,-.227),radio:164,alturaJuego:12.86,pisosJuego:4,
  ocultar:bloques.map(([centro])=>centro),
  dibujar(d){
   for(const p of bloques)bloque(d,p)
   jardinera(d)
  }},
 {id:'villa-castilla-cubiertas',n:'Cubiertas de la carrera 50',dir:'Manzana de Castilla Vieja · Villa Santos',
  fuente:'https://www.lodging-world.com/co/hotels/habitacion-en-el-norte-cerca-al-malecon-in-barranquilla-913496971',
  alcance:'Cubiertas y jardín desde el patio · posición de las bancas aproximada',
  perspectivas:[{vista:'patio',nombre:'Columpio y bancas',origen:[-3264.444,-1164.61],
   ojo:[-3264.444,1.563,-1164.61],rumbo:-2.5048,inclinacion:0.3057,campo:56,encuadre:0.451},
   {vista:'cubiertas',nombre:'La hilera de cubiertas',origen:[-3260.721,-1166.273],
   ojo:[-3260.721,10.436,-1166.273],rumbo:2.8418,inclinacion:0.3883,campo:44,encuadre:0.65},
   {vista:'alas',nombre:'Entre las dos alas',origen:[-3297.374,-1185.707],
   ojo:[-3297.374,13.85,-1185.707],rumbo:1.8785,inclinacion:0.5207,campo:51,encuadre:0.56}],
  ...vista(38.11,28.62,22.57,21.73,-.014),alturaJuego:3.117,pisosJuego:1,
  ocultar:[...piezas.map(([,x,z])=>[x,z]),[-3279.8,-1180.2]],
  dibujar(d){cubiertas(d);patio(d)}}
]
