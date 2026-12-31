// Lado de la 98A, curva de la 49C y ambos costados de la 98.
// Los alzados son interpretativos. La sala del 37 sí tiene fotografía.
// Fuente de los contornos y tabla de placas en norte/villaVuelta98.md.
import {destinoPlanta} from './plantasNorte.js'
import {cota} from './terreno.js'
const {sin,cos,atan2,hypot,PI}=Math
const cal=0xf4f0e7,piedra=0xc9bfaf,acero=0x414644,marfil=0xe1d9cb,gris=0x87918b
const sala37='https://colombia.slideprop.com/ver_foto.php?id_anuncio=2975297'
const cowork='https://pluria.co/es/sala-de-reuniones/colombia/barranquilla/2239--casa-mussa'
// Últimos tres dígitos de la huella, identificador, título, vía, plantas
// registradas (0 si faltan), altura y color. Siguen el origen de la huella,
// el lado de calle, el punto de visita, el polígono local y las medianeras.
const edificios=[

 [27,'anexo','Cuerpo bajo tras la curva','Interior · carrera 49C con calle 98',0,3.33,0xe2dbca,
  -3335.98,-975.55,0,[-3342.778,-984.416],[[0.68,-3.85],[-3.92,-0.45],[-0.72,3.85],[3.98,0.45]],[2]],
 [28,'curva-oeste','Curva de la 49C · extremo occidental','Carrera 49C con calle 98',2,6.24,0xeddcc1,
  -3330.25,-969.73,2,[-3321.77,-951.82],[[-0.05,-6.47],[-6.25,-1.97],[0.05,6.53],[6.25,1.93]],[0]],
 [29,'curva-doble','Primer frente de medianera','Carrera 49C con calle 98',2,6.24,0xdedbcc,
  -3322.7,-975.08,3,[-3312.94,-956.1],[[0.2,-4.72],[0.1,-4.82],[-5.9,-0.42],[-0.2,7.18],[5.8,2.78]],[0,4]],
 [30,'curva-retiro','Segundo frente de medianera','Carrera 49C con calle 98',2,6.24,0xdfb59d,
  -3316.87,-979.37,3,[-3302.43,-961.94],[[-1.13,-1.63],[-2.13,-2.93],[-5.63,-0.43],[-0.03,7.07],[6.77,2.07],[2.17,-4.13]],[1,2]],
 [31,'curva-patio','Casa con retranqueo trasero','Carrera 49C con calle 98',2,6.24,0xe5dfd3,
  -3309.58,-985.02,3,[-3295.19,-968.17],[[-1.42,-1.58],[-2.42,-2.78],[-5.42,-0.48],[0.68,6.92],[6.78,2.02],[1.78,-4.08]]],
 [32,'curva-este','Casa al final de la curva','Carrera 49C con calle 98',2,6.24,0xd1c3af,
  -3303.1,-990.35,1,[-3287.6,-974.81],[[-5.7,-0.75],[0.3,5.65],[5.7,0.75],[-0.3,-5.65]]],
 [33,'locales','Locales de la 98','Calle 98 · cerca del 49C-37',2,6.24,0xeae2d8,
  -3297.5,-1007.33,1,[-3270.87,-993.67],[[-8.5,5.13],[0.6,9.83],[8.5,-5.07],[-0.6,-9.87]]],
 [34,'98a-49d','Casa hacia el retorno de la 49D','Calle 98A · cerca del 49D-26',2,6.24,0xeadccc,
  -3319.8,-1019.7,1,[-3337.54,-1028.86],[[9.8,-2.4],[-3.6,-9.3],[-9.8,2.4],[3.6,9.3]]],
 [35,'98a-ala','Casa con ala posterior','Calle 98A · cerca del 49D-44',0,6,0xd3c6b5,
  -3311.54,-1037.85,3,[-3327.3,-1048.65],[[12.74,1.65],[1.94,-3.95],[3.44,-6.85],[-7.26,-12.45],[-12.26,-2.95],[-1.16,2.85],[-3.86,8.15],[6.44,13.55]]],
 [36,'98-50','Cuerpo estrecho sobre la calle 98','Calle 98 · cerca del 49C-133',2,6.24,0xe0ddd7,
  -3246.05,-1093.35,0,[-3223.48,-1086.5],[[0.45,4.85],[4.05,-2.65],[-0.45,-4.85],[-4.05,2.65]]],
 [37,'98a-entrante','Casa de patio abierto','Calle 98A · cerca del 49D-64',1,3.12,0xecdccb,
  -3303.2,-1054.08,6,[-3317.13,-1068.3],[[-4.9,7.68],[-3.7,5.18],[4.6,9.18],[9.9,-1.72],[8.1,-2.62],[10.1,-6.62],[-1.3,-12.12],[-4.7,-5.02],[0.8,-2.42],[-1.8,2.88],[-7.3,0.18],[-9.8,5.38]]],
 [38,'98-medianera','Casa al lado de los locales','Calle 98 · cerca del 49C-57',0,6,0xd8ccbf,
  -3289.95,-1022.75,0,[-3262.96,-1009.15],[[3.95,7.65],[8.55,-1.65],[-3.95,-7.65],[-8.55,1.65]]],
 [39,'98-saliente','Casa con retiro corto','Calle 98 · entre 49C-67 y 49C-73',0,6,0xe8dcca,
  -3279.15,-1032.4,0,[-3256.81,-1021.18],[[3.85,8.7],[9.25,-2.4],[-3.85,-8.7],[-9.25,2.4]]],
 [40,'98-77','Casa del retiro largo','Calle 98 · cerca del 49C-77',0,6,0xdbc5b1,
  -3276.05,-1047.28,0,[-3250.14,-1034.26],[[5.65,9.48],[10.95,-1.42],[-5.65,-9.42],[-10.95,1.38]]],
 [41,'mussa','Casa Mussa · ubicación probable','Calle 98 #49C-91',1,3.12,0xe8e4dc,
  -3272.13,-1062.11,7,[-3242.51,-1049.2],[[16.23,-3.59],[0.13,-11.39],[-4.57,-1.89],[-2.97,-1.19],[-4.27,1.41],[-5.77,0.61],[-7.47,4.11],[8.73,11.91]]],
 [42,'98-115','Frente con dos quiebres al fondo','Calle 98 · entre 49C-115 y 49C-119',0,6,0xded6c5,
  -3263.13,-1082.75,9,[-3232.35,-1069.11],[[15.63,-3.85],[0.33,-11.25],[-3.27,-3.85],[-0.27,-2.45],[-1.37,-0.25],[-4.37,-1.65],[-6.27,2.35],[-3.67,3.55],[-4.67,5.65],[7.93,11.75]]],
 [43,'98a-49e','Patio hacia la carrera 49E','Calle 98A · cerca del 49D-84',1,3.12,0xd7c2ac,
  -3289.71,-1072.34,5,[-3307.5,-1086.99],[[6.21,4.44],[7.51,5.04],[9.81,0.24],[8.51,-0.36],[10.21,-3.96],[-5.29,-11.46],[-7.79,-6.36],[-2.99,-3.96],[-5.99,2.14],[-10.69,-0.16],[-12.49,3.44],[3.01,10.94]]],
 [44,'98a-doble','Casa de dos alas bajas','Calle 98A · cerca del 49D-104',1,3.12,0xe9dcc9,
  -3284.43,-1093.65,7,[-3302.04,-1097.68],[[13.83,-3.15],[4.23,-8.15],[3.03,-5.85],[-1.37,-8.15],[-3.27,-4.55],[1.03,-2.25],[-0.67,1.05],[-5.47,-1.45],[-8.47,4.25],[-3.67,6.75],[-4.47,8.25],[5.23,13.25]]],
 [77,'98-opuesta','Bloque del costado oriental','Calle 98 entre carreras 49D y 50',0,6,0xe2d4c8,
  -3212.43,-1059.4,3,[-3232.17,-1069.47],[[-11.67,0.6],[6.33,9.8],[11.73,-0.6],[-6.37,-9.8]]],
 [78,'50-117','Casa frente al desnivel','Carrera 50 · cerca del 96A-117',2,6.24,0xcbb29a,
  -3205.5,-1078.95,1,[-3197.4,-1095.07],[[2.1,7.95],[7.7,-3.05],[-2.1,-7.95],[-7.7,3.05]]]
]

// La única imagen atribuida al 37 mira del comedor hacia una sala.
// Se conserva la medida de la cubierta. La planta exacta, el sentido de
// la toma y la posición del salón dentro de la casa son provisionales.
function salon37(d,b){
 const madera=0x764327,caoba=0x582b20,cuero=0xb98354,aqua=0xc5d9df
 b(0,1.123,-5.146,16.85,4.354,10.292,0xe7ddd2)
 b(-4.624,4.677,-5.146,7.602,2.768,10.292,0xeae2d8)
 b(6.063,4.678,-5.146,4.721,2.764,10.292,0xeae2d8)
 b(1.435,4.678,-10.019,4.567,2.763,.532,cal)
 b(.315,4.68,-.094,2.279,2.806,.191,marfil)
 b(3.486,4.68,-.094,.448,2.806,.191,marfil)
 b(2.358,3.653,-.094,1.818,.711,.191,marfil)
 b(2.358,5.892,-.094,1.818,.361,.191,marfil)
 d.cristalClaro(2.358,4.865,-.105,1.823,1.746,.035,0x84a9b3)
 b(2.357,4.863,-.02,.076,1.746,.061,acero)
 b(0,6.145,-5.145,16.85,.191,10.292,cal)
 b(3.672,4.672,-4.933,.083,2.754,9.667,aqua)
 b(1.386,3.306,-4.93,4.494,.026,9.617,0xe6e1d5)
 b(-.115,4.674,-5.146,1.433,2.768,.149,aqua)
 b(3.308,4.676,-5.146,.676,2.766,.152,aqua)
 b(1.783,5.769,-5.146,2.395,.573,.152,aqua)
 if(!d.detalle)return
 // Estor de lamas, jamba y puerta al otro lado del vano.
 b(-.081,5.053,-5.061,1.181,1.728,.061,0xbdb6a2)
 d.planta('v98-persiana',-.081,5.051,-5.026,0,1,p=>{
  for(let j=0;j<38;j++)p(0,(j-18.5)*.044,0,1.177,.028,.024,0xe5e1d3)
 })
 for(const x of [.606,2.963])b(x,4.396,-5.055,.043,2.126,.079,cal)
 b(1.782,5.453,-5.055,2.408,.056,.079,cal)
 b(.841,4.354,-5.507,.693,2.063,.077,0xb3aba1,.123)
 for(const x of [.664,1.018])for(let i=0;i<3;i++)b(x,3.694+i*.646,-5.443-.123*(x-.841),.268,.548,.029,0xc4bdb0,.123)
 function mesa(x,z,w,l,h,tono){
  b(x,3.29+h,z,w,.067,l,tono)
  for(const s of [-1,1])for(const t of [-1,1])b(x+s*(w*.5-.048),3.29+h*.5,z+t*(l*.5-.054),.046,h,.046,tono)
 }
 function silla(x,z,a,mecedora=false){
  const pieza=(u,y,v,w,h,f,c)=>b(x+cos(a)*u+sin(a)*v,3.317+y,z-sin(a)*u+cos(a)*v,w,h,f,c,a)
  pieza(0,.446,0,.511,.068,.542,mecedora?0xc59356:cuero)
  pieza(0,.749,-.227,.424,.532,.061,cuero)
  for(const s of [-1,1]){
   pieza(.232*s,.545,-.23,.049,1.034,.049,madera)
   pieza(.222*s,.214,.23,.041,.417,.041,madera)
   if(mecedora){
    pieza(.22*s,.068,0,.066,.058,.811,madera)
    pieza(.228*s,.65,0,.057,.054,.572,madera)
   }
  }
  pieza(0,1.038,-.225,.488,.055,.054,madera)
 }
 mesa(-.107,-2.946,.887,2.064,.764,madera)
 for(let i=0;i<3;i++)silla(.648,-2.254-i*.704,-PI/2)
 silla(-.156,-4.293,0)
 mesa(3.097,-4.257,.721,1.316,.713,caoba)
 silla(3.136,-3.27,-PI/2)
 silla(1.39,-5.702,.374,true)
 silla(2.972,-6.934,-.943,true)
 silla(2.986,-8.119,-1.04)
 mesa(1.887,-9.353,1.859,.619,.66,caoba)
 // Mesita del fondo, marcos de repisa y remates de la consola.
 mesa(1.791,-7.875,.848,.546,.526,madera)
 d.tronco(1.624,3.974,-7.863,.097,.066,.241,0x8f7761)
 d.mata(1.624,4.081,-7.863,.311,.273,0x627b52)
 for(const x of [1.552,1.893,2.175]){
  b(x,4.163,-9.226,.211,.294,.034,0xaa8761)
  b(x,4.163,-9.198,.17,.26,.023,0xd1cfbe)
 }
 b(1.781,4.925,-9.676,1.106,.694,.085,0x211c1e)
 b(1.781,4.925,-9.626,1.017,.607,.019,0x3c4248)
 for(const [u,v] of [[3.158,-4.436],[2.994,-4.128],[1.314,-9.334],[2.339,-9.331]]){
  const y=v<-5?4.061:4.117
  d.tronco(u,y,v,.076,.088,.203,0x6e5242)
  d.mata(u,y+.076,v,.349,0,0x497342)
  d.racimo(u,y+.312,v,.153,0,0x992f6a)
 }
 // Marcos de las dos paredes y pieza circular sobre la consola.
 for(const x of [.929,2.788]){
  b(x,5.286,-9.697,.555,.74,.051,madera)
  b(x,5.286,-9.658,.47,.635,.028,x<1?0x725340:0xa19568)
 }
 for(const z of [-4.068,-3.621,-3.172]){
  b(3.577,5.043,z,.084,.476,.352,caoba)
  b(3.526,5.043,z,.036,.407,.283,0xb99768)
 }
 d.esfera(3.533,4.836,-4.36,.084,.414,.414,0xab8353)
 for(const y of [4.724,5.341]){
  b(3.578,y,-4.856,.084,.436,.251,caoba)
  b(3.521,y,-4.856,.036,.357,.204,0xb99768)
 }
 b(3.556,5.464,-4.068,.068,.249,1.114,0x3a4d44)
 for(let i=0;i<5;i++)b(3.51,5.465,-4.489+i*.209,.035,.169,.156,0x4c675a)
 d.planta('v98-juntas',1.429,3.321,-4.94,0,1,p=>{
  for(let j=-3;j<=3;j++)p(j*.57,0,0,.004,.002,9.499,0xcac9be)
  for(let j=-8;j<=8;j++)p(0,0,j*.57,4.327,.002,.004,0xcac9be)
 })
 for(const z of [-3.57,-7.061])d.tronco(1.74,6.017,z,.126,.134,.06,0xfff0db)
}

// Todos los antepechos y escalones se colocan en el eje de su propio
// frente. El borde inferior del portal depende de la cota, no del centro
// de la manzana. Así se conserva el cambio de nivel de una acera a la otra.
function frente(taller,q){
 const {num,x,z,h,filas,frentePropio:i,p,t}=q,[m,n]=p[i],[r,s]=p[(i+1)%p.length]
 const w=hypot(r-m,s-n),a=atan2(n-s,r-m),X=x+(m+r)/2,Z=z+(n+s)/2
 const C=cos(a),S=sin(a),altura=cota(x,z)
 const nivel=(u,v)=>cota(X+C*u+S*v,Z-S*u+C*v)-altura
 const delta=altura-cota(X,Z)
 taller.orientar(X,Z,a)
 const aCota=f=>(u,y,v,...args)=>f(u,y+delta,v,...args)
 const d={detalle:taller.detalle,adoquin:taller.adoquin,
  cristalClaro:aCota(taller.cristalClaro),perfiles:aCota(taller.perfiles),
  tronco:aCota(taller.tronco),mata:aCota(taller.mata),racimo:aCota(taller.racimo),
  verja:aCota(taller.verja),esfera:aCota(taller.esfera),
  planta:(clave,u,y,v,...args)=>taller.planta(clave,u,y+delta,v,...args)}
 const b=(u,y,v,l,H,f,color,giro=0)=>taller.caja(u,y+delta,v,l,H,f,giro,color)
 // La huella de la sala se vacía en lugar de extruir un sólido detrás.
 if(num===33)salon37(d,b)
 else b(0,h*.5,.001,w-.071,h-.071,.026,t)
 function vano(u,y,L,H,tono,conReja=false,v=0){
  b(u,y,v+.049,L+.159,H+.141,.121,acero)
  b(u,y,v+.125,L,H,.052,tono)
  b(u,y-H/2-.074,v+.137,L+.246,.094,.313,cal)
  if(!d.detalle)return
  b(u,y,v+.154,.04,H,.053,marfil)
  d.cristalClaro(u,y,v+.183,L-.048,H-.049,.018,0x7d9b9d)
  if(conReja){
   d.perfiles(u,y,v+.229,L,H,.081,5,false,cal)
   for(const k of [-1,1])b(u,y+k*H*.231,v+.223,L,.029,.046,cal)
  }
 }
 const hilera=num>=28&&num<=32,local=[33,41,44].includes(num)
 const anchoEntrada=w<6?1.103:local?1.929:1.238
 const lado=[28,31,35,39,42,77].includes(num)?-1:1
 const puerta=lado*w*(w<6?.187:hilera?.272:.121)
 const piso=Math.max(nivel(puerta,.282)+.066,.074)
 const bajo=filas>1?h*.5:h
 const alto=Math.max(1.791,Math.min(2.32,bajo-piso-.221))
 const dintel=piso+alto
 b(puerta,piso+alto/2,.062,anchoEntrada+.171,alto+.092,.151,piedra)
 b(puerta,piso+alto/2,.167,anchoEntrada,alto,.088,local?0x465e61:0x69432e)
 if(d.detalle){
  if(local){
   d.cristalClaro(puerta,piso+alto*.5,.22,anchoEntrada-.093,alto-.11,.019,0x87a3a5)
   b(puerta,piso+alto*.5,.249,.049,alto,.062,acero)
  }else for(let j=0;j<5;j++)b(puerta,piso+alto*(.104+j*.195),.223,anchoEntrada-.124,alto*.163,.033,0x7d543c)
  b(puerta+(local?.087:anchoEntrada*.348),piso+1.026,.255,.037,.399,.044,gris)
 }
 const libre=hilera?.917+.066*(num%4):local?1.423:.846
 b(puerta,dintel+.103,libre/2,anchoEntrada+.877,.129,libre,cal)
 if(d.detalle){
  b(puerta,dintel+.103,libre,anchoEntrada+.892,.071,.068,local?acero:piedra)
  d.tronco(puerta,dintel+.011,libre*.647,.063,.065,.059,0xf6ddb8)
 }
 const peldaños=Math.max(1,Math.ceil((piso-nivel(puerta,1.323))/.17))
 for(let j=0;j<peldaños;j++){
  const V=.373+j*.322,y=piso-.153*j,r=nivel(puerta,V)-.626
  b(puerta,(y+r)/2,V,anchoEntrada+.515,y-r,.328,piedra)
  if(d.detalle)b(puerta,y-.016,V+.104,anchoEntrada+.542,.043,.122,cal)
 }
 // Ventana de las casas bajas. En las de una sola planta se limita la
 // altura al espacio entre el nivel del andén y el dintel.
 const lateral=-lado*w*(hilera?.146:.204),vH=local?alto-.237:Math.min(1.37,alto-.428)
 const L=w<6?1.41:hilera?2.677+(num%4)*.166:local?Math.min(4.12,w*.279):Math.min(2.948,w*.294)
 vano(lateral,dintel-.124-vH*.5,L,vH,local?0x507276:0x596f75,!local)
 if(w>=9.4){
  const px=lado*w*.354,an=Math.min(3.296,w*.212)
  if(local||[77,34,39].includes(num)){
   const H=Math.min(1.449,alto-.367)
   vano(px,dintel-.175-H*.5,an,H,0x647575,true)
  }else{
   b(px,(dintel+piso)*.5,.058,an,alto,.154,gris)
   d.perfiles(px,(dintel+piso)*.5,.142,an-.098,alto,.093,8,true,marfil)
  }
 }
 if(filas>1){
  b(0,bajo-.056,.078,w-.045,.146,.214,num===30?0xab795b:cal)
  if(num===33){
   for(const [u,L] of [[-5.664,2.361],[-2.13,1.662],[6.211,2.07]])vano(u,4.793,L,1.453,0x69898c)
   b(2.354,4.008,.08,2.014,.118,.328,piedra)
   b(2.354,3.456,.58,3.265,.167,1.144,cal)
   d.verja(2.354,3.936,1.084,3.211,.902,.163,0,acero)
   b(2.354,4.387,1.084,3.252,.051,.082,acero)
  }else if(hilera){
   const x=-lado*1.258,conBalcon=num!==29&&num!==32
   const H=conBalcon?2.204:1.365
   vano(x,bajo+(conBalcon?1.342:1.634),2.462,H,0x536f6c,false)
   vano(-x*1.544,bajo+1.664,1.498,1.309,0x70838a,num===30)
   if(conBalcon){
    b(x,bajo+.084,.542,3.161,.188,1.146,cal)
    b(x,bajo+1.153,1.05,3.126,.071,.072,acero)
    for(const s of [-1,1])b(x+s*1.527,bajo+.627,.57,.085,1.042,1.057,cal)
    if(d.detalle)d.verja(x,bajo+.64,1.053,3.069,.993,.166,0,acero)
    else b(x,bajo+.64,1.053,3.069,.933,.065,marfil)
   }else b(x,bajo+2.526,.316,2.847,.121,.676,marfil)
  }else{
   const k=w>12?4:w>7?3:2
   for(let j=0;j<k;j++){
    const u=w*((j+.5)/k-.5),L=Math.min(w/k*.611,2.355)
    vano(u,bajo+1.512,L,1.464,j%2?0x5b6d76:0x647674,num===77)
    if(num===39||num===78)b(u,bajo+2.486,.282,L+.324,.124,.566,marfil)
   }
  }
 }
 b(0,h-.063,.141,w-.019,.126,.337,cal)
 if(num===27){taller.orientar();return}
 const retiro=hilera?3.812:num===35?1.78:local?4.617:3.61
 const distancia=Math.max(.2,retiro-.322*peldaños)
 d.adoquin(puerta,retiro+.211-distancia*.5,anchoEntrada+.42,distancia,0xc6aea0,undefined,local)
 // Los patios ocupan solo parte del espacio libre hacia la calle.
 const B=hilera?1.97:w<6?1.185:2.51
 const jardin=hilera?-lado*1.585:lateral
 const V=retiro-.378,Y=nivel(jardin,V)+.256
 b(jardin,Y-.327,V,B,.661,.629,marfil)
 b(jardin,Y+.023,V,B-.143,.082,.498,0x695440)
 for(let j=0;j<4;j++){
  const x=jardin+B*(j-1.53)*.214
  d.mata(x,Y+.071,V,.528+.113*cos(num+j),j*.913,j%2?0x4b7538:0x617938)
 }
 if(local||num===34||num===77){
  const z=local?3.757:3.128,l=local?Math.min(w*.388,5.96):3.194
  const x=lateral,y=nivel(x,z)+1.087
  for(const s of [-1,1])b(x+s*(l/2-.08),y,z,.144,3.28,.166,piedra)
  b(x,y+.964,z,l,.079,.143,acero)
  b(x,y-.652,z,l,.647,.154,t)
  d.verja(x,y+.298,z,l,1.32,.217,0,acero)
 }
 taller.orientar()
}

function destino([num,clave,n,dir,pisos,h,t,x,z,i,calle,p,medianeras=[]]){
 const [m,k]=p[i],[r,s]=p[(i+1)%p.length]
 const X=x+(m+r)/2,Z=z+(k+s)/2,a=atan2(k-s,r-m)
 const w=hypot(r-m,k-s),ancho=num===43||num===44?18:w
 const posicion=(u,v)=>[X+u*cos(a)+v*sin(a),Z-u*sin(a)+v*cos(a)]
 const q={x,z,p,h,t,ancho,num,filas:pisos||Math.round(h/3.12),frentePropio:i,medianeras}
 const [u,v]=posicion(w*.546,Math.max(9,ancho*.98))
 const capa=num===33?sala37:num===41?cowork:
  'https://www.openstreetmap.org/way/'+((num>=77?751617000:751615000)+num)
 const alcance=num===33?'Sala y comedor de la foto. Ubicación interior, frente y accesos estimados.':
  num===41?'Dirección del espacio de trabajo. Uso actual, ventanas y acceso por contrastar.':
  (pisos?'Planta y niveles del mapa. ':'Planta cartográfica. Altura provisional. ')+
  'Vanos, acceso y acabado estimados, sin foto propia.'
 // En las aceras donde la diferencia de cota supera un metro se
 // conserva una vista desde la vía y se acerca la visita a la entrada.
 const visita=num===41?posicion(5.679,2.894):calle
 const punto=num===35?-.121*w:num===37?.121*w:num===39?-w*.21:num===41?1.979:0
 const meta=posicion(punto,.095)
 const base=destinoPlanta(q,'villa-v98-'+clave,n,dir,capa,alcance,visita,meta,
  [u,h+Math.max(8,ancho*.991),v])
 if(num===41){
  const [x,z]=calle
  base.elevacion=.17
  base.perspectivas.push({vista:'desde-la-98',nombre:'Frente y retiro hacia la 98',origen:calle,
   ojo:[x,1.65,z],rumbo:atan2(X-x,z-Z),inclinacion:.115,campo:47.32,encuadre:.57})
 }
 if(num===33){
  const [aX,aZ]=posicion(1.804,-1.534)
  base.perspectivas.push({vista:'sala-37',nombre:'Del comedor a la sala · ubicación estimada',
   origen:[x,z],ojo:[aX,4.714,aZ],rumbo:-a,inclinacion:.114,campo:56.24,encuadre:.709})
 }
 if(num===30){
  const [aX,aZ]=posicion(3.438,17.42)
  base.perspectivas.push({vista:'curva-49c',nombre:'Los cinco frentes de la curva',
   origen:[x,z],ojo:[aX,4.844,aZ],rumbo:-a-.115,inclinacion:.095,campo:70.21,encuadre:1.313})
 }
 return {...base,pisosJuego:pisos,dibujar(d){
  if(num!==33)base.dibujar(d)
  frente(d,q)
 }}
}
export const villaVuelta98=edificios.map(destino)
