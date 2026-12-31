// Villa Santos · esquinas de la 105 y remate de la carrera 50.
// Huellas de © colaboradores de OpenStreetMap. La foto de la 50 permite
// revisar los niveles. Resto de alzados estimados, ver villaEsquinas105.md.
import {cota} from './terreno.js'
const {sin,cos,hypot,atan2,PI}=Math
const P={
 647:[1244655647,-4226.2,-1552.7,2.74307,7.34,
  [[4.1231,-6.1847],[-4.1231,-6.1847],[-4.1231,6.1847],[4.1231,6.1847]]],
 348:[703270348,-3959.4,-1427.4,2.717919,6.24,
  [[8.9603,-4.6992],[-8.9908,-4.6115],[-9.0926,4.6491],[8.8996,4.6526]]],
 349:[703270349,-3965,-1413.2,1.169865,6.24,
  [[-4.1703,8.6104],[4.2991,8.6045],[4.3544,-8.6884],[-4.246,-8.7356]]],
 350:[703270350,-3967.6,-1404.7,1.13366,6.24,
  [[-3.0481,-6.523],[-3.0354,6.4959],[3.0481,6.523],[3.0354,-6.4959]]],
 911:[706644911,-4029.7,-1433.8,1.163827,3.33,
  [[3.8696,4.4301],[3.838,-4.4855],[-3.9092,-4.522],[-3.8776,4.3937]]],
 912:[706644912,-4023,-1452.8,1.172221,6.24,
  [[3.7986,9.7934],[3.817,-9.7453],[-3.7598,-9.7012],[-3.7248,9.7065]]],
 761:[751942761,-3984.3,-1378.1,1.134859,6.24,
  [[-8.5253,-7.1708],[-8.5169,7.0563],[8.483,7.0801],[8.3841,-7.1047]]],
 762:[751942762,-3989.4,-1360.8,1.135976,6.24,
  [[-5.848,-6.6559],[-5.8298,6.6771],[5.7573,6.698],[5.7391,-6.635]]],
 763:[751942763,-3998.7,-1345.9,-0.435952,6.24,
  [[10.0714,7.8846],[10.1485,-7.8165],[-10.2105,-7.7095],[-10.2391,7.8588]]],
 945:[751951945,-3942.2,-1457.3,1.128171,3.12,
  [[-4.8409,4.7292],[4.8671,4.6649],[4.8409,-4.7292],[-4.8196,-4.7981]]],
 638:[1244655638,-4035.5,-1422.7,1.163827,3.12,
  [[3.8696,4.4301],[3.838,-4.4855],[-3.9092,-4.522],[-3.8776,4.3937]]]
}
const cal=0xf4f1e9,arena=0xe3d4bd,hueso=0xeae6d9,perla=0xdcded9,hierro=0x414b4f,
 gris=0xbdbab1,vidrio=0x5c8085,humo=0x446469,roble=0x865939,teja=0xb9684d
const mundo=([,x,z,a],s,t)=>[x+cos(a)*s+sin(a)*t,z-sin(a)*s+cos(a)*t]

function volumen(d,id,q,h,c){
 d.superficie(0,-1.12,0,id+' · planta',T=>{
  const p=new T.Shape()
  for(const [j,[u,v]] of q[5].entries())p[j?'lineTo':'moveTo'](u,-v)
  p.closePath()
  const geometria=new T.ExtrudeGeometry(p,{depth:h+1.12,bevelEnabled:false})
  geometria.rotateX(-PI/2)
  return {geometria}
 },c)
}

// Coordenadas de alzado. El ancho útil y el encuentro con el suelo
// se calculan para cada tramo por separado, incluidos los entrantes.
function lado(d,q,i){
 const p=q[5],[u,v]=p[i],[m,n]=p[(i+1)%p.length]
 const a=atan2(v-n,m-u),C=cos(a),S=sin(a),w=hypot(m-u,n-v)
 const donde=(x,z)=>[(u+m)*.5+x*C+z*S,(v+n)*.5-x*S+z*C]
 const suelo=(x,z)=>cota(...mundo(q,...donde(x,z)))-cota(q[1],q[2])
 function b(x,y,z,l,h,f,c,t){
  const [r,s]=donde(x,z)
  d.caja(r,y,s,l,h,f,a,c,t)
 }
 function ventana(x,y,l,h,c=vidrio,z=0){
  b(x,y,z+.036,l+.134,h+.158,.115,cal)
  b(x,y,z+.115,l,h,.055,c)
  if(!d.detalle)return
  b(x,y,z+.16,.053,h,.049,perla)
  b(x,y+h*.27,z+.162,l,.047,.052,perla)
  b(x,y-h*.5-.071,z+.107,l+.218,.086,.278,gris)
 }
 function puerta(x,l,c,garaje=false){
  const r=suelo(x,.826)+.091,h=garaje?2.205:2.167
  b(x,r+h*.5,.042,l+.123,h+.163,.125,hierro)
  b(x,r+h*.5,.125,l,h,.072,c)
  const t=r+h+.147
  b(x,t,.413,l+.277,.148,.909,cal)
  b(x,r-.19,.336,l+.122,.388,.787,gris)
  if(d.detalle){
   if(garaje){
    for(let j=1;j<6;j++)b(x,r+h*j/6,.169,l,.023,.022,gris)
   }else{
    for(const s of [-.36,.36])b(x+l*s,r+h*.5,.177,.035,h-.064,.041,roble)
    b(x+.29*l,r+1.137,.22,.029,.47,.06,perla)
   }
  }
 }
 function jardin(x,l,z=.81){
  const y=suelo(x,z)
  b(x,y-.023,z,l,.613,.83,gris)
  b(x,y+.29,z,l+.074,.058,.88,cal)
  b(x,y+.321,z,l-.095,.044,.679,0x7c593e)
  const m=Math.max(2,Math.round(l/.596))
  for(let j=0;j<m;j++){
   const u=x+l*((j+.5)/m-.5),[r,s]=donde(u,z)
   d.mata(r,y+.314,s,.528+.126*Math.abs(sin(j*3.61)),a+j*.73,j%2?0x657d3c:0x477644)
  }
 }
 function balcon(x,y,l,f=.671){
  b(x,y,.45*f,l,.159,f*1.115,cal)
  b(x,y+1.053,f,l,.057,.065,hierro)
  b(x,y+.167,f,l,.056,.066,hierro)
  for(const s of [-1,1]){
   b(x+s*(l*.5-.043),y+.576,f,.067,1.047,.079,hierro)
   b(x+s*(l*.5-.043),y+1.054,f*.5,.061,.049,f,hierro)
  }
  if(d.detalle){
   const [r,t]=donde(x,f)
   d.verja(r,y+.598,t,l-.076,.894,.041,a,hierro)
  }
 }
 return {w,b,ventana,puerta,jardin,balcon}
}

function fondo(d,q,frentes,medianeras=[]){
 const h=q[0]===1244655647?6.14:q[4]
 for(let j=0;j<q[5].length;j++){
  if(medianeras.includes(j)||frentes.includes(j))continue
  const {w,b,ventana}=lado(d,q,j)
  if(w<.37)continue
  b(0,h-.138,.005,w-.106,.165,.145,cal)
  if(w<2.91)continue
  b(0,-.221,.012,w-.112,1.174,.075,gris)
  const n=Math.max(1,Math.round(w/4.39))
  for(let i=0;i<n;i++)for(let f=0;f<Math.round(h/3.12);f++){
   const x=w*((i+.5)/n-.5)
   ventana(x,1.869+f*3,Math.min(1.835,.36*w/n),1.205,(i+f+j)%3?vidrio:humo)
  }
 }
}

// Sobre la franja inmediata al loft aparecen dos filas de sombra y
// teja en dos meses. El remate posterior y la distribución se estiman.
function tejado50(d,q){
 const {b,ventana,puerta,jardin}=lado(d,q,2)
 const sombra=0x314c52
 b(0,6.055,.125,8.051,.16,.361,cal)
 d.tejado(0,6.14,2.371,8.068,7.34-6.14,7.934,teja)
 b(0,3.131,.127,7.933,.242,.357,cal)
 b(0,3.267,.165,7.933,.032,.344,gris)
 ventana(-2.082,4.667,3.404,1.619,sombra)
 ventana(.764,4.667,1.426,1.619,humo)
 ventana(2.743,4.667,1.311,1.619,sombra)
 ventana(-2.079,1.629,3.356,1.451,sombra)
 puerta(.759,1.086,0x605548)
 ventana(2.746,1.642,1.292,1.468,humo)
 jardin(-2.04,3.396,1.042)
 if(d.detalle){
  for(const x of [-2.919,-1.225]){
   b(x,4.667,.166,.045,1.619,.055,gris)
   b(x,1.629,.166,.045,1.451,.055,gris)
  }
  b(-3.873,3.181,.188,.071,5.526,.078,perla)
 }
}

// Esquina de carrera 50. El lateral se abre hacia la 105.
function esquina50(d,q){
 const {b,ventana,balcon,puerta,jardin}=lado(d,q,2)
 b(-4.517,3.055,.028,8.413,6.004,.151,arena)
 puerta(-6.857,2.956,0x9c8976,true)
 puerta(-3.572,1.409,roble)
 ventana(-1.497,1.744,1.482,1.429)
 ventana(-5.688,4.591,4.805,1.691,humo,.049)
 ventana(-1.714,4.591,1.755,1.691,vidrio,.06)
 balcon(-4.42,3.106,8.245,.94)
 for(const x of [1.754,4.574,7.087]){
  ventana(x,1.613,1.975,1.417,humo)
  ventana(x,4.653,1.975,1.417)
 }
 jardin(4.264,7.826)
 b(0,6.101,.262,17.81,.186,.641,cal)
 const s=lado(d,q,1)
 for(const x of [-2.428,.241,2.837]){
  s.ventana(x,1.873,1.723,1.007)
  s.ventana(x,4.657,1.723,1.447)
 }
 s.b(0,6.101,.251,9.142,.186,.614,cal)
}

function esquina49E(d,q){
 const {b,ventana,puerta,balcon,jardin}=lado(d,q,3)
 b(3.968,3.223,.10,3.416,5.891,.261,arena)
 b(0,6.118,.259,20.15,.196,.658,cal)
 puerta(4.029,1.49,roble)
 puerta(-7.162,4.331,0x968675,true)
 ventana(3.998,4.565,1.782,1.752,humo,.254)
 for(const x of [-7.187,-2.948,.688,7.849]){
  ventana(x,4.673,2.521,1.712)
  if(x>-5)ventana(x,1.943,2.452,1.371,humo)
 }
 balcon(-2.638,3.126,8.717,.852)
 jardin(-1.383,6.173,1.417)
 jardin(7.656,3.541,1.127)
 const s=lado(d,q,0)
 for(const x of [-5.248,-1.891,1.619,5.113]){
  s.ventana(x,1.926,2.339,1.279,humo)
  s.ventana(x,4.713,2.339,1.512)
 }
 s.b(0,6.118,.26,15.61,.196,.657,cal)
 s.b(-2.013,3.109,.328,10.857,.199,.77,cal)
 s.jardin(-3.315,6.903)
}

// Frente levantado unos cincuenta centímetros hacia la calle 105.
// Los umbrales de las puertas toman la rasante del peldaño de acceso.
function frente105(d,q,i,k){
 const {w,b,ventana,puerta,balcon,jardin}=lado(d,q,i)
 b(0,6.072,.203,w-.106,.225,.524,cal)
 if(k===349){
  puerta(2.138,2.989,0x99877a,true)
  puerta(-.524,1.185,roble)
  ventana(-2.686,1.955,1.959,1.174)
  ventana(-2.083,4.697,2.84,1.617)
  ventana(1.999,4.66,2.889,1.737,humo)
  balcon(1.996,3.287,3.756,.794)
  jardin(-2.725,2.255)
 }else if(k===350){
  puerta(1.798,1.12,roble)
  ventana(-.962,1.986,2.697,1.29,humo)
  ventana(-.869,4.62,3.209,1.824,humo)
  ventana(1.784,4.62,1.337,1.824)
  b(1.766,3.222,.321,2.035,.181,.704,arena)
  jardin(-.948,3.018)
 }else if(k===761){
  puerta(-6.129,3.473,0x988879,true)
  puerta(-2.527,1.342,roble)
  ventana(-5.593,4.681,3.857,1.608,humo)
  ventana(-2.151,4.681,1.801,1.608)
  balcon(-3.965,3.224,7.903,.716)
  for(const x of [1.391,4.072,6.749]){
   ventana(x,1.892,2.045,1.349)
   ventana(x,4.623,2.045,1.71,humo)
  }
  jardin(4.07,7.246)
 }else{
  // Empresas de la 49E-29. Sin rótulo ni vitrina no documentados.
  b(-.384,3.226,.024,2.414,5.789,.147,arena)
  puerta(-.376,1.642,0x486265)
  puerta(3.632,3.064,0x8d8173,true)
  ventana(-3.662,1.887,3.217,1.267,humo)
  ventana(-3.647,4.708,3.237,1.578)
  ventana(-.363,4.693,1.821,1.574,humo,.11)
  ventana(3.331,4.708,3.649,1.578)
  b(-.366,3.207,.467,2.606,.219,1.02,cal)
  b(-3.656,3.207,.248,3.851,.219,.62,cal)
  jardin(-3.696,3.347,1.199)
 }
}

function calle106(d,q,k){
 const {w,b,ventana,puerta,jardin,balcon}=lado(d,q,3)
 b(0,q[4]-.135,.227,w-.088,.178,.579,cal)
 if(k===912){
  puerta(-1.712,2.933,0x8a7d6e,true)
  puerta(.803,1.103,roble)
  ventana(2.491,1.583,1.488,1.466)
  ventana(-1.525,4.627,3.47,1.717)
  ventana(2.038,4.711,2.16,1.507,humo)
  balcon(-1.494,3.208,3.989,.799)
  jardin(2.528,1.883)
 }else{
  const s=k===911?1:-1
  puerta(2.302*s,1.227,roble)
  ventana(-.306*s,1.56,2.31,1.338,k===911?humo:vidrio)
  ventana(-2.596*s,1.56,1.514,1.338)
  jardin(-1.34*s,4.212)
  b(2.314*s,2.666,.456,2.312,.128,1.047,cal)
  b(3.379*s,1.331,.817,.139,2.689,.158,arena)
 }
}

function baja(d,q){
 const {b,puerta,ventana,jardin}=lado(d,q,0)
 puerta(-2.856,2.939,0x917764,true)
 puerta(-.314,1.155,roble)
 ventana(2.361,1.787,3.171,1.268,humo)
 b(0,2.995,.242,9.49,.179,.615,cal)
 jardin(2.406,3.419)
}

function casa(k,id,n,dir,c,i,x0,z0,fuente,alcance){
 const q=P[k],[osm,X,Z,A,h]=q
 const [x,z]=mundo(q,x0,z0)
 const [r,l]=mundo(q,x0*.4-2.09,z0-1.04)
 const [a,b]=mundo(q,-1,.682)
 const ojos=h+14.61
 const vistas=[{vista:'planta',nombre:'Cubierta y retiros',origen:[X,Z],ojo:[r,ojos,l],
  rumbo:atan2(a-r,l-b),inclinacion:atan2(ojos-h*.72,hypot(a-r,l-b)),campo:58}]
 if(k===647){
  const [ox,oz]=mundo(q,6.284,17.86),[fx,fz]=mundo(q,0,4.396)
  vistas.push({vista:'teja',nombre:'Alero de la 50',origen:[X,Z],ojo:[ox,10.391,oz],
   rumbo:atan2(fx-ox,oz-fz),inclinacion:atan2(10.391-5.972,hypot(ox-fx,oz-fz)),campo:42})
 }
 return {id,n,dir,fuente:fuente||'https://www.openstreetmap.org/way/'+osm,
  alcance:alcance||'Planta y retiros cartográficos. Vanos, tonos, acceso y cubierta a confirmar con fotografías.',
  x,z,a:atan2(X-x,z-Z),elevacion:-atan2(h*.418-1.56,hypot(x-X,z-Z)),radio:132,
  ocultar:[[X,Z]],alturaJuego:h,pisosJuego:Math.round(h/3.12),perspectivas:vistas,
  dibujar(d){
   d.orientar(X,Z,A)
   volumen(d,id,q,k===647?6.14:h,c)
   fondo(d,q,k===348?[2,1]:k===763?[3,0]:[i],
    k===647?[1,3]:k===349?[1]:k===350?[2]:k===912?[0]:k===945?[1]:[])
   if(k===647)tejado50(d,q)
   else if(k===348)esquina50(d,q)
   else if(k===763)esquina49E(d,q)
   else if(k===945)baja(d,q)
   else if(i===3)calle106(d,q,k)
   else frente105(d,q,i,k)
   d.orientar()
  }}
}

const c105='Calle 105 entre carreras 49E y 50'
const c106='Calle 106 entre carreras 49E y 50'
export const villaEsquinas105=[
 casa(647,'villa-alero-50','Teja junto al loft','Carrera 50 entre calles 109 y 110',0xf2f4ee,2,-2.339,11.938,
  'https://www.constructorabolivar.com/avance-de-obra/barranquilla/castellana-51',
  'Dos tomas aéreas. Teja parcial, paño blanco y dos bandas de vanos probables. Medianera, acceso y dimensiones estimadas.'),
 casa(348,'villa-esquina-50-105','Esquina de la 50 y la 105','Carrera 50 cerca del 105-23',hueso,2,-7.538,10.18,
  'https://directorio-empresas.einforma.co/informacion-empresa/fundacion-gustavo-piedrahita-taticos-friends',
  'Planta de esquina y placa dentro del contorno. Distribución de vanos y acceso estimada, sin atribuir un uso comercial.'),
 casa(349,'villa-larga-105','Casa profunda de la 105',c105,cal,0,1.735,13.007),
 casa(350,'villa-angosta-105','Frente angosto de la 105',c105,arena,1,-1.821,11.786),
 casa(911,'villa-baja-106','Casa baja de la 106',c106,perla,3,-1.856,8.792),
 casa(912,'villa-fondo-106','Dos plantas junto a la esquina',c106,hueso,3,-1.431,22.577),
 casa(761,'villa-ancha-105','Frente ancho de la 105',c105,perla,1,2.691,14.432),
 casa(762,'villa-ingenieria-105','Casa de la 49E-29','Calle 105 #49E-29',cal,1,-.914,12.763,
  'https://tecnicreto.co/',
  'Tres empresas registran la misma dirección. Tecnicreto cae en esta huella y CIC en la esquina. Acceso y huecos estimados.'),
 casa(763,'villa-esquina-49e-105','Esquina de la 49E y la 105','Carrera 49E junto a la calle 105',hueso,3,11.538,17.547),
 casa(945,'villa-retiro-105','Casa baja junto a la carrera 50','Calle 105 entre carreras 50 y 51B',arena,0,-1.106,10.792),
 casa(638,'villa-retiro-106','Frente próximo al 49E-75',c106,hueso,3,1.836,9.973,
  'https://www.tripadvisor.co/Hotel_Review-g297473-d17626861-Reviews-Karen_s_Place-Barranquilla_Atlantico_Department.html',
  'El alojamiento de la placa está desplazado del contorno. Identidad por comprobar. Solo planta y altura documentadas.')
]
