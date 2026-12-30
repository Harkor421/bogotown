// Sunset 100, esquina de la calle 100 con la carrera 48.
// Las dos torres ocupan una misma plataforma. +Z mira a la calle 100,
// +X a la carrera 48. Ver norte/villa48Norte.md para fotos y planta.
import {cota} from './terreno.js'

const {cos,sin,atan2,PI}=Math
const X=-3619.9,Z=-1016.9,A=-2.02489,C=cos(A),S=sin(A)
const punto=(x,z)=>[X+C*x+S*z,Z-S*x+C*z]
const blanco=0xf5f6f5,hueso=0xe3e6e1,sal=0xc9d0cf,gris=0x999e9f,
 grafito=0x36383f,pizarra=0x242c32,aluminio=0xb8c0bf,acero=0x818989,
 cristal=0x568b8d,vidrio=0x497279,verde=0x478c8e,tinta=0x364e56
const terraza=5.19,azotea=39.3

// Dos alas con un vacío central en los costados. Los testeros dan
// a la calle 100 y las fachadas más abiertas miran hacia la 48.
function torre(d,c,u,v,escala){
 function b(x,y,z,w,h,f,t){
  c(u+z,y,v-x*escala,w*escala,h,f,t,PI/2)
 }
 for(let i=0;i<11;i++)d.planta('sunset-'+i%3,u,terraza+i*3.05,v,PI/2,escala,b=>{
  const y=0
  for(const s of [-1,1]){
   // Las esquinas conservan el retorno de la baranda turquesa.
   for(const r of [-1,1]){
    const iz=r*s<0
    const tono=i%3===1?cristal:vidrio
    b(r*1.501,y+1.326,s*10.153,2.747,2.504,.097,i%3?tinta:vidrio)
    b(r*1.498,y+.107,s*11.001,2.974,.273,1.902,blanco)
    b(r*1.507,y+.723,s*11.914,2.738,.922,.075,verde)
    b(r*2.937,y+1.509,s*11.023,.262,3.048,1.81,blanco)
    b(r*4.578,y+1.508,s*10.998,3.078,3.045,1.808,blanco)
    b(r*4.543,y+1.579,s*11.94,2.719,2.286,.09,tono)
    b(r*8.549,y+1.428,s*10.17,4.555,2.492,.134,tono)
    b(r*9.381,y+.138,s*10.946,4.613,.328,1.832,blanco)
    b(r*10.157,y+.784,s*11.819,2.879,.945,.083,verde)
    b(r*11.612,y+.784,s*10.686,.084,.947,2.281,verde)
    b(r*11.475,y+1.48,s*6.966,.134,1.504,1.074,tono)
    b(r*11.103,y+1.472,s*1.948,.631,1.784,.147,hueso)
    if(!d.detalle)continue
    b(r*1.502,y+1.234,s*11.967,2.809,.057,.055,aluminio)
    b(r*4.643,y+1.592,s*12.016,.047,2.263,.049,sal)
    b(r*4.517,y+.937,s*12.009,2.73,.045,.051,aluminio)
    b(r*10.131,y+1.259,s*11.878,2.933,.052,.067,aluminio)
    b(r*11.638,y+1.262,s*10.656,.067,.051,2.371,aluminio)
    b(r*9.397,y+1.476,s*10.272,.057,2.499,.062,aluminio)
    if(iz)for(const h of [.523,.843,1.171])b(r*7.905,y+h,s*11.768,1.535,.043,.047,acero)
    else b(r*7.907,y+.749,s*11.784,1.554,.964,.064,verde)
    b(r*11.558,y+1.486,s*6.958,.052,1.518,.046,sal)
    b(r*11.573,y+.815,s*6.964,.066,.053,1.113,sal)
   }
   b(0,y+1.519,s*11.085,.253,3.032,1.721,blanco)
  }
 })
 b(.054,21.869,0,6.594,33.63,4.942,gris)
 for(const s of [-1,1]){
  b(0,22.166,s*6.036,22.837,34.268,8.152,blanco)
  for(let i=9;i<11;i++)b(0,terraza+i*3.05+.223,s*11.421,23.491,.457,1.281,blanco)
  // Ventanas de las escaleras que se ven en el retranqueo lateral.
  for(let i=0;i<11;i++){
   const y=terraza+i*3.05
   b(s*3.411,y+1.571,0,.211,1.049,2.641,tinta)
   b(s*5.098,y+.047,0,3.542,.182,3.986,hueso)
   b(s*6.889,y+.537,.045,.157,1.116,4.032,sal)
   if(d.detalle)b(s*6.991,y+1.104,.053,.067,.067,4.017,acero)
  }
  // En el testero menos expuesto hay huecos de balcón, en el opuesto
  // una línea estrecha de ventanas. La distribución se infiere en el revés.
  if(u)for(let i=0;i<11;i++){
   const y=terraza+i*3.05
   b(s*11.498,y+1.386,-s*5.344,.127,2.367,2.648,tinta)
   b(s*11.543,y+.626,-s*5.318,.125,.962,2.755,verde)
   if(d.detalle)b(s*11.634,y+1.146,-s*5.331,.059,.057,2.758,aluminio)
  }
  if(!u)for(let i=0;i<11;i++){
   const y=terraza+i*3.05
   b(s*11.482,y+1.521,-s*6.866,.143,1.487,1.041,vidrio)
   if(d.detalle)b(s*11.569,y+1.473,-s*6.865,.062,1.51,.048,sal)
  }
  b(0,38.864,s*6.532,23.371,.38,10.649,blanco)
  b(0,39.147,s*10.039,16.155,.296,2.894,blanco)
  for(const r of [-1,1]){
   b(r*9.61,39.134,s*11.853,4.423,.226,.249,blanco)
   for(let j=0;j<6;j++)b(r*9.669,39.128,s*(3.243+1.657*j),4.637,.242,.337,blanco)
   b(r*11.946,39.116,s*7.257,.189,.226,9.471,hueso)
  }
 }
 b(0,39.51,0,5.157,1.684,5.009,blanco)
 b(0,40.472,0,5.509,.246,5.289,hueso)
}

function piscinas(d,b){
 // Un solo plano de agua para ambos vasos. El murete y su bordillo
 // separan la piscina pequeña del rectángulo largo orientado a la 48.
 const x=36.49,z=1.636
 b(x,5.239,z,6.561,.158,17.781,0xbda985)
 b(x,5.325,z,6.264,.065,17.476,0x117d9e)
 d.losa(x,5.369,z,6.272,17.483,(g,w,h)=>{
  const f=g.createLinearGradient(0,0,w,h)
  f.addColorStop(0,'#127d9f');f.addColorStop(.56,'#1a8baa');f.addColorStop(1,'#137499')
  g.fillStyle=f;g.fillRect(0,0,w,h)
  g.strokeStyle='rgba(185,235,239,.27)';g.lineWidth=1.5
  for(let i=0;i<172;i++){
   const a=w*(.5+.483*sin(i*2.3921)),p=h*(.5+.49*cos(i*3.456))
   g.beginPath();g.moveTo(a,p);g.quadraticCurveTo(a+22,p+6,a+46,p-.61);g.stroke()
  }
 },true)
 for(const s of [-1,1]){
  b(x+s*3.246,5.367,z,.237,.164,17.863,blanco)
  b(x,5.367,z+s*8.851,6.694,.164,.237,blanco)
 }
 b(x,5.358,-3.35,6.631,.192,.499,blanco)
 for(const v of [-1.817,1.271,4.387,7.478]){
  b(30.138,5.47,v,2.156,.156,.783,0x9b8c76)
  b(29.127,5.762,v,.207,.674,.784,0xb7a98a)
  for(const s of [-1,1])b(30.138+s*.893,5.34,v,.127,.274,.754,acero)
 }
 b(35.99,6.625,-10.752,8.809,2.973,2.692,hueso)
 b(36.021,8.221,-10.321,9.332,.241,4.107,blanco)
 b(36.288,6.404,-9.366,3.493,2.393,.098,tinta)
 if(d.detalle)for(let i=0;i<10;i++){
  const a=i*PI/5,c=a+PI/5
  d.viga(32.718+.287*cos(a),6.762+.287*sin(a),-9.303,32.718+.287*cos(c),6.762+.287*sin(c),-9.303,.056,i%5?0xe17543:blanco)
 }
 b(25.671,5.688,.243,.078,1.094,23.719,0x77a7a2)
 if(d.detalle)for(let i=0;i<14;i++)b(25.644,5.75,-11.023+1.743*i,.059,1.191,.055,acero)
}

function porteria(d,b,suelo){
 const negro=0x202733
 // Pórtico retranqueado entre dos machones negros. El letrero queda
 // debajo de la baranda de la terraza, encima de la escalera frontal.
 b(14.667,2.144,12.157,6.613,3.762,.187,tinta)
 for(const x of [11.091,18.121])b(x,1.166,12.93,.983,6.106,1.968,negro)
 for(let j=0;j<5;j++)b(11.936+1.376*j,2.212,12.298,.062,3.557,.084,aluminio)
 b(14.561,3.405,12.293,6.321,.073,.096,aluminio)
 b(14.606,4.525,13.647,7.965,1.367,2.137,grafito)
 d.panel(13.62,4.535,14.74,0,4.109,.571,'sunset-100-letras',g=>{
  g.fillStyle='#f2f1ea';g.font='500 95px Arial';g.textAlign='center'
  g.fillText('S U N S E T  1 0 0',512,95,998)
 })
 for(let i=0;i<4;i++)b(16.064+i*.503,4.53,14.765,.402,.413,.076,[0xf0ece5,0x8b949b,0xac6068,0xa23947][i])
 if(d.detalle)d.panel(23.173,2.88,12.387,0,2.362,.246,'sunset100-placa',g=>{
  g.fillStyle='#dddccf';g.textAlign='center';g.font='500 92px Arial'
  g.fillText('CALLE 100  Nº 48-34',512,95,1001)
 })
 const piso=.673,m=.297,n=10,x=13.916
 b(14.981,-.413,13.161,7.076,2.174,2.11,pizarra)
 const h=(piso-suelo(x,17.182))/n
 for(let j=0;j<n;j++){
  const y=piso-(j+1)*h,z=14.376+j*m
  b(x,y-.469,z,4.367,.933,.307,grafito)
  if(d.detalle)b(x,y-.018,z+.127,4.359,.045,.064,aluminio)
 }
 for(const s of [-1,1]){
  const a=x+s*2.141
  d.viga(a,piso+1.034,14.174,a,piso+1.036-n*h,17.104,.043,aluminio)
  for(const j of [0,4,9])b(a,piso+.524-h*(j+.61),14.32+j*m,.067,1.004,.062,acero)
 }
 // Pendiente del acceso peatonal de la derecha. Las piezas inferiores
 // se ajustan a la rasante para que no invadan el carril de la 100.
 const u=16.123,l=12.419,yfinal=suelo(u+l,14.385)+.053,fin=piso-yfinal
 for(let i=0;i<24;i++){
  const y=piso-(i+.5)*fin/24
  b(u+(i+.5)*l/24,y-.569,14.191,l/24+.008,1.134,2.105,pizarra)
 }
 for(const y of [.298,.668,1.057])d.viga(u,piso+y,15.312,u+l,yfinal+y,15.312,.032,aluminio)
 for(let i=0;i<=8;i++)b(u+i*l/8,piso+.538-fin*i/8,15.314,.054,1.053,.059,aluminio)
 for(const [x,w] of [[-7.794,6.826],[.038,6.871],[7.467,5.776],[19.933,2.302],[33.123,8.484]]){
  b(x,2.478,12.118,w,2.671,.194,cristal)
  b(x,1.082,12.213,w+.146,.136,.251,sal)
  if(!d.detalle)continue
  const n=Math.ceil(w/1.531)
  for(let i=0;i<=n;i++)b(x+w*(i/n-.5),2.48,12.237,.049,2.762,.054,aluminio)
  b(x,3.376,12.237,w,.043,.049,sal)
  if(x<11)d.perfiles(x,.021,12.197,w,1.607,.134,8,true,gris)
 }
 d.adoquin(14.37,17.601,8.617,2.467,0x737777)
 if(!d.detalle)return
 for(const x of [13.189,14.744]){
  const raya=(u,v)=>d.viga(x,suelo(x,17.528)+.089,17.528,x+u,suelo(x+u,v)+.089,v,.067,0xe6c45c)
  raya(0,18.565)
  for(const s of [-1,1])raya(s*.296,17.947)
 }
 // La reja del costado sigue la pendiente, con franja verde hacia la 48.
 for(let i=0;i<13;i++){
  const z=11.572-i*3.833,x=48.49
  d.adoquin(45.025,z,6.941,3.841,0x6c8e48)
  const y=suelo(x,z)
  b(x,y-.036,z,.183,.612,3.844,hueso)
  for(const h of [.276,1.67])
   d.viga(x,suelo(x,z-1.92)+h,z-1.92,x,suelo(x,z+1.92)+h,z+1.92,.039,acero)
  d.orientar(...punto(x,z),A+PI/2)
  d.perfiles(0,.889,0,3.825,1.816,.044,22,false,acero)
  d.orientar(X,Z,A)
 }
}

function sunset100(d){
 d.orientar(X,Z,A)
 const base=cota(X,Z),suelo=(u,v)=>cota(...punto(u,v))-base
 const b=(x,y,z,w,h,f,c,a=0)=>d.caja(x,y,z,w,h,f,a,c)
 // Basamento común. La plataforma y la segunda torre comparten nivel
 // aunque el suelo sube unos tres metros hasta el fondo del conjunto.
 b(14.814,1.422,-.392,52.803,7.023,24.858,grafito)
 b(30.221,2.174,-24.755,21.513,5.901,23.864,gris)
 b(14.833,4.693,-.327,53.212,1.012,25.411,blanco)
 b(14.997,5.153,-.416,52.731,.113,24.781,0xd4c7ad)
 b(30.226,5.067,-24.873,21.915,.226,23.991,hueso)
 for(let i=0;i<7;i++){
  b(41.297,2.741,-10.387+i*3.173,.157,2.706,2.979,vidrio)
  b(41.431,2.719,-11.933+i*3.173,.062,2.749,.062,acero)
 }
 for(let i=0;i<6;i++)b(-11.667,2.075,-10.527+i*3.804,.157,3.145,3.619,vidrio)
 // La baranda continúa desde la pérgola hasta el muro de las duchas.
 b(25.821,5.748,12.328,30.912,1.076,.097,0x6f9fa2)
 b(41.265,5.742,1.265,.092,1.103,22.187,0x709796)
 b(25.833,6.311,12.353,30.987,.056,.074,aluminio)
 b(41.282,6.306,1.255,.057,.055,22.194,aluminio)
 if(d.detalle)for(let j=0;j<=18;j++)b(10.432+j*1.702,5.732,12.383,.052,1.142,.047,acero)
 for(const u of [12.381,19.888])for(const v of [6.451,10.276])b(u,6.567,v,.162,2.86,.154,0x8b684d)
 for(let i=0;i<12;i++)b(12.252+i*.722,8.057,8.353,.392,.175,4.79,0xc9ac83)
 b(16.295,7.888,10.433,8.387,.159,.187,0x9e7952)
 b(16.295,7.888,6.221,8.387,.159,.181,0x9e7952)
 // El cuarto blanco cubre parcialmente los juegos al fondo.
 b(15.584,6.497,-4.438,6.713,2.601,5.009,hueso)
 b(15.618,7.856,-4.478,6.954,.194,5.215,blanco)
 b(17.684,6.247,-1.891,1.546,2.142,.134,tinta)
 b(18.933,5.247,-9.827,12.772,.116,5.631,0x537041)
 for(const u of [17.29,18.977])for(const v of [-10.22,-8.523])b(u,6.432,v,.084,2.352,.081,acero)
 b(18.135,7.661,-9.369,2.017,.143,2.046,0x5788bf)
 b(18.128,6.426,-9.361,1.843,.124,1.851,0xb69965)
 for(let i=-2;i<=2;i++)d.viga(18.938,6.427,-9.39+.168*i,21.053,5.413,-9.39+.168*i,.102,0x477cc3)
 piscinas(d,b)
 porteria(d,b,suelo)
 torre(d,b,0,0,1)
 torre(d,b,30.25,-24.89,.965)
 for(const [u,v,h] of [[-4.391,15.793,3.924],[6.211,16.059,3.838],[26.891,16.196,4.623],[35.842,16.219,4.511],[46.467,-5.102,4.156],[46.493,-19.088,3.845]]){
  d.orientar(...punto(u,v),A)
  d.arbol(0,0,h,'palma')
 }
 d.orientar()
}

function planta(u,v,w,l){
 return [u-w*.5,v-l*.5,u+w*.5,v-l*.5,u+w*.5,v+l*.5,u-w*.5,v+l*.5]
  .flatMap((t,i,p)=>i%2?[]:punto(t,p[i+1]))
}
const [x,z]=punto(9.517,28.214),[u,v]=punto(14.604,12.834)
export const villa48Norte=[{
 vistasPorHuella:{751540778:'villa-sunset-48'},
 id:'villa-sunset-100',n:'Sunset 100',dir:'Calle 100 #48-34',
 fuente:'https://www.360agenciainmobiliaria.com/propiedad/venta-apartamento-sunset-100-barranquilla--313',
 alcance:'Dos torres, vestíbulo y terraza con piscinas · alturas visibles y caras traseras estimadas',
 ocultar:[[X,Z],[-3610.8,-978.8]],x,z,a:atan2(u-x,z-v),radio:132,elevacion:-.335,
 alto:5.21,solidos:[
  planta(14.814,-.392,52.803,24.858),planta(14.62,12.913,7.26,1.88),
  planta(30.221,-24.755,21.513,23.864),planta(48.49,-11.426,.183,49.84)
 ],
 desnivel:[0,3.16],alturaJuego:azotea,pisosJuego:16,dibujar:sunset100
}]

// El portón de la 100 no permite apreciar la torre del fondo.
// La segunda vista se coloca al otro lado de la 48 frente a esa torre.
const [xr,zr]=punto(57.238,-12.91),[ur,vr]=punto(30.25,-24.89)
export const vistasSunset=[{
 id:'villa-sunset-48',n:'Sunset 100 · Torre de la 48',dir:'Carrera 48 con calle 100',
 x:xr,z:zr,a:atan2(ur-xr,zr-vr),elevacion:-.49,
 fuente:villa48Norte[0].fuente,alcance:'Costado de la segunda torre, visto desde la carrera 48 · altura y ventanas estimadas'
}]
