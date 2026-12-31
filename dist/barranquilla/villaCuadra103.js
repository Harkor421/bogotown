// Villa Santos · bifamiliares de la 102, casas de las calles 103 y 104.
// Contornos de © colaboradores de OpenStreetMap. Vínculos y límites de
// cada volumen en norte/villaCuadra103.md. Sin rótulos atribuidos.
import {cota} from './terreno.js'
const {sin,cos,hypot,atan2,PI}=Math
const P={
 379:[678022379,-3756.4,-1418.2,1.106368,9.36,
  [[-8.1781,7.5643],[8.19,7.641],[8.1333,-7.6537],[-8.19,-7.641]]],
 595:[751953595,-3882.9,-1444.7,1.085753,6,
  [[16.9341,7.4657],[16.9269,2.9479],[16.9041,-4.3876],[13.7277,-4.4091],[13.7492,-7.5855],[10.2608,-7.5556],[10.2297,-4.8263],[3.4298,-4.8597],[3.3772,-7.3188],[0.2892,-7.3869],[0.3,-4.7927],[-3.9057,-4.8369],[-3.8555,-6.672],[-7.167,-6.7353],[-7.1706,-4.8118],[-17.0118,-4.8248],[-16.9722,7.4755]]],
 596:[751953596,-3871.8,-1469.9,1.089112,6.24,
  [[2.7331,-4.7011],[2.7492,-3.8068],[-2.9327,-3.8832],[-2.9488,-4.7775],[-10.5965,-4.729],[-10.5562,-2.4933],[-10.5581,4.8422],[10.5542,4.864],[10.5158,-4.7073]]],
 597:[751953597,-3858.9,-1496.1,1.086547,6,
  [[16.9592,-6.2092],[8.818,-6.2204],[8.8687,-3.7612],[2.2038,-3.7581],[2.1532,-6.2172],[-7.7766,-6.1915],[-7.7586,-3.1502],[-11.6522,-3.2489],[-11.6236,-6.2017],[-14.7115,-6.2723],[-14.6982,-3.4545],[-16.9338,-3.4085],[-16.9127,6.2977],[16.9936,6.3147]]],
 892:[678023892,-3851.3,-1423.5,-2.031203,9.36,
  [[-7.4838,4.7162],[-3.4589,4.7293],[-3.4491,5.1542],[-1.046,5.2304],[-1.0426,6.3918],[0.3818,6.3964],[0.432,4.6972],[6.7374,4.807],[6.733,6.1487],[10.7579,6.1617],[10.6652,-6.629],[-10.6669,-6.6534],[-10.6652,6.629],[-7.4452,6.5947]]],
 890:[678023890,-3808.9,-1448.3,1.111687,9.36,
  [[-8.7571,8.0102],[8.8633,8.0007],[8.8468,-8.0545],[-8.818,-8.1347]]],
 891:[678023891,-3825.8,-1408.7,1.112507,6.24,
  [[-9.7812,5.9403],[9.8516,5.9561],[9.8255,-5.8507],[-9.8074,-5.8664]]],
 893:[678023893,-3835.8,-1438.8,-2.030233,6.24,
  [[8.3913,-6.7176],[-8.4687,-6.7439],[-8.4356,6.628],[8.4244,6.6543]]],
 894:[678023894,-3826.5,-1459.3,-2.029179,6.24,
  [[5.0968,-8.202],[-5.189,-8.2562],[-5.0968,8.202],[5.0993,8.3004]]],
 895:[678023895,-3821.9,-1471.5,-2.029189,6,
  [[6.2566,-7.6593],[-6.2652,-7.7251],[-6.2112,7.5254],[6.3106,7.5912]]],
 995:[751956995,-3839,-1415,-0.457275,6.24,
  [[6.0868,-4.2957],[6.0487,-7.791],[3.7231,-7.779],[3.7439,-5.5825],[1.2447,-5.5609],[1.2532,-5.0725],[-2.7219,-5.0423],[-2.7361,-5.5402],[-5.2281,-5.5333],[-5.2642,-7.7356],[-6.8814,-7.7267],[-6.9402,8.3188],[6.9687,8.2733],[7.0483,-4.2963]]],
 997:[751956997,-3815.7,-1486,2.682174,9.36,
  [[-7.1713,-6.828],[-7.2016,0.3273],[-2.5502,0.2575],[-2.5777,6.7421],[7.2166,6.6941],[7.229,-6.8119]]]
}
const operacion='https://imperobras.blogspot.com/2010/04/?m=0'
const escritura='https://www.scribd.com/document/773069329/Certificado-de-Tradicion-y-Libertad-040-384637'
const cal=0xf4f1e9,arena=0xe3d4bd,hueso=0xeae6d9,perla=0xdcded9,hierro=0x414b4f,
 gris=0xbdbab1,vidrio=0x5c8085,humo=0x446469,roble=0x865939,teja=0xae5a3f,arcilla=0xb66b4b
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
 const h=q[0]===678022379?6.392:q[4]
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

function bifamiliar(d,q){
 // Teja californiana sobre machimbre documentada en los dos bloques.
 // Los hastiales y garajes toman el bloque vecino como referencia.
 const {ventana,puerta,b,jardin}=lado(d,q,0)
 b(0,6.362,.134,16.488,.247,.619,roble)
 d.tejado(0,6.48,.028,16.51,2.516,15.426,teja,true)
 for(const k of [-1,1]){
  const x=k*4.33
  b(1.153*k,3.467,.064,2.266,5.699,.154,arcilla)
  ventana(1.166*k,4.65,1.556,1.507,0x598783,.137)
  puerta(k*1.63,1.142,roble)
  puerta(k*5.259,4.667,perla,true)
  b(5.243*k,2.983,.075,4.808,.267,.167,arcilla)
  b(x,4.806,.286,2.978,2.933,.664,cal)
  ventana(x,4.706,1.702,1.802,vidrio,.622)
  ventana(6.91*k,4.896,1.273,1.423,humo)
  b(x,3.566,.774,1.968,.159,.453,arena)
  for(let i=0;i<4;i++)b(x,3.698+i*.209,.971,1.934,.042,.055,gris)
  for(const s of [-1,0,1])b(x+.913*s,3.984,.971,.037,.828,.061,gris)
  jardin(k*.414,.679,1.347)
  d.caja(x,7.301,4.892,3.504,1.501,2.73,0,hueso)
  d.caja(x,7.495,6.297,1.851,1.169,.119,0,cal)
  d.caja(x,7.495,6.37,1.706,1.04,.068,0,humo)
  d.caja(x,7.49,6.419,.043,1.05,.037,0,cal)
  d.orientar(q[1],q[2],q[3]+PI/2)
  d.tejado(-4.397,8.046,x,4.551,1.253,3.891,teja,true)
  d.orientar(q[1],q[2],q[3])
  for(const s of [-1,1])d.viga(x,9.274,6.654,x+1.947*s,8.047,6.654,.086,teja)
  if(d.detalle){
   for(let j=0;j<42;j++)
    b(1.153*k,.687+j*.132,.147,2.266,.01,.015,0xd99a77)
   for(let j=0;j<21;j++){
    const t=(.19+j*.391)*k
    d.viga(t,6.46,7.786,t,6.625,7.31,.055,j%2?teja:0xc16542)
    d.caja(t,6.313,7.891,.075,.123,.514,0,roble)
   }
  }
 }
}

function quintas(d,q,i,n){
 const {w,b,ventana,puerta,jardin,balcon}=lado(d,q,i)
 const l=w/n
 for(let j=0;j<n;j++){
  const x=w*((j+.5)/n-.5),s=j%2?-1:1
  const a=x+s*l*.19,m=x-s*l*.256
  b(x,3.086,.162,l-.167,.207,.447,cal)
  b(x,q[4]-.102,.099,l-.12,.202,.35,cal)
  b(m,4.561,.192,l*.348,2.709,.458,arena)
  ventana(m,4.635,l*.235,1.31,vidrio,.418)
  ventana(a,4.526,l*.316,1.963,humo)
  balcon(a,3.314,l*.39)
  puerta(a,Math.min(4.12,l*.401),perla,true)
  puerta(x-s*l*.147,1.124,roble)
  ventana(x-s*l*.347,1.811,l*.121,1.406)
  jardin(x-s*l*.347,l*.219)
  b(x-s*l*.463,2.905,.083,.267,5.912,.225,cal)
 }
}

function salientes(d,q){
 for(const i of [12,2,4,8]){
  const {w,b,ventana,jardin}=lado(d,q,i)
  b(0,-.295,.024,w,.824,.074,gris)
  for(let k=0;k<3;k++){
   ventana(0,1.419+3.12*k,.637*w,1.521,k===2?humo:vidrio)
   b(0,2.686+3.12*k,.068,w,.178,.231,cal)
  }
  if(i!==2)jardin(0,w-.37)
 }
 for(const i of [0,6]){
  const {w,ventana,puerta,balcon}=lado(d,q,i)
  puerta(0,w*.74,i===6?perla:roble,i===6)
  for(const y of [4.34,7.46]){
   ventana(0,y,.63*w,2.096)
   balcon(0,y-1.189,w-.334,1.11)
  }
 }
}

function tres(d,q){
 const {b,ventana,puerta,balcon,jardin}=lado(d,q,0)
 b(-.424,4.701,.114,2.722,9.066,.304,arena,'lajas')
 for(const y of [4.548,7.537]){
  ventana(-.43,y,.934,1.908,humo,.273)
  ventana(-6.741,y,1.794,1.441)
  ventana(6.415,y,2.092,1.673)
  ventana(-3.728,y,2.149,2.062,humo)
  ventana(3.043,y,2.412,2.062,humo)
  balcon(-3.728,y-1.172,3.293,.782)
  balcon(3.043,y-1.172,3.622,.782)
 }
 puerta(-.455,1.484,roble)
 puerta(-5.47,4.582,perla,true)
 puerta(5.164,4.337,perla,true)
 for(const x of [-2.444,2.097])jardin(x,.966)
 b(.071,9.23,.143,17.46,.217,.437,cal)
}

// La posición de la primera puerta sigue la placa 50-15. El resto
// son alzados estimados para los distintos anchos de fachada.
const tramos={
 891:[[-7.35,3.15],[-2.849,4.31],[2.207,4.151],[6.927,3.787]],
 893:[[-5.32,4.706],[.385,4.394],[5.793,3.337]],
 894:[[-2.422,3.661],[1.978,4.744]],
 895:[[-4.071,2.978],[.076,3.929],[4.224,2.951]],
 995:[[-4.572,3.476],[-.422,3.595],[4.181,4.306]],
 997:[[-2.334,3.843],[2.041,4.626]]
}
function frente(d,q,i,k){
 const {w,b,ventana,puerta,jardin,balcon}=lado(d,q,i)
 const t=tramos[k]
 const entrada={891:0,893:1,894:0,895:2,995:1,997:0}[k]
 const garaje={891:2,893:0,894:1,895:1,995:2,997:1}[k]
 for(const [j,[x,l]] of t.entries()){
  const galeria=(j+k)%2===0
  if(j===entrada)puerta(x,1.351,roble)
  else if(j===garaje)puerta(x,l-.234,k===895?hueso:perla,true)
  else{
   ventana(x,1.603,.715*l,1.372)
   jardin(x,l-.187)
  }
  for(let m=1;m<(k===997?3:2);m++){
   const y=1.361+3.101*m
   if(galeria){
    ventana(x,y,l*.741,1.967,humo)
    balcon(x,y-1.205,l-.076)
   }else{
    b(x,y,.09,l,2.631,.267,k===895?perla:arena)
    ventana(x,y,.633*l,1.267,vidrio,.229)
   }
  }
 }
 b(0,q[4]-.119,.147,w-.133,.194,.456,cal)
 b(0,3.016,.082,w-.15,.173,.231,perla)
 if(k===997){
  const r=lado(d,q,1)
  r.ventana(0,1.8,2.896,1.416)
  r.ventana(0,4.681,2.41,1.443)
  r.ventana(0,7.63,2.41,1.443)
  r.jardin(.145,2.844)
 }
}

function casa(k,id,n,dir,c,i,x0,z0,s,t,fuente,alcance){
 const q=P[k],[osm,X,Z,A,h]=q
 const [x,z]=mundo(q,x0,z0),[u,v]=mundo(q,s,t)
 const [r,l]=mundo(q,x0*.32-2.51,z0-1.53)
 const [a,b]=mundo(q,-2,.81)
 const ojos=h+12.422
 return {id,n,dir,fuente:fuente||'https://www.openstreetmap.org/way/'+osm,
  alcance:alcance||'Planta y retiros cartográficos. Vanos, tonos, acceso y cubierta a confirmar con fotografías.',
  x,z,a:atan2(u-x,z-v)+(k===892?-.16:k===894?.26:0),elevacion:-atan2(h*.399-1.54,hypot(x-u,z-v)),radio:132,
  ocultar:[[X,Z]],alturaJuego:h,pisosJuego:Math.round(h/3.12),
  perspectivas:[{vista:'planta',nombre:'Cubierta y retiros',origen:[X,Z],ojo:[r,ojos,l],
   rumbo:atan2(a-r,l-b),inclinacion:atan2(ojos-h*.78,hypot(a-r,l-b)),campo:58}],
  dibujar(d){
   d.orientar(X,Z,A)
   volumen(d,id,q,k===379?6.42:h,c)
   fondo(d,q,k===892?[12,0,2,4,6,8]:k===997?[1,3]:[i],k===595?[0,1]:k===596?[5]:[])
   if(k===379)bifamiliar(d,q)
   else if(k>=595&&k<=597)quintas(d,q,i,k===596?2:4)
   else if(k===892)salientes(d,q)
   else if(k===890)tres(d,q)
   else frente(d,q,i,k)
   d.orientar()
  }}
}
const nota='Posición probable del conjunto por los linderos de la escritura. Retiros según planta. División de viviendas, altura, acceso y frente estimados.'
const calle='Calle 104 entre las carreras 50 y 51B'
export const villaCuadra103=[
 casa(379,'villa-102-par','Bifamiliares de la 102 · segundo bloque','Calle 102 junto al #50-39',
  0xf1ece4,0,2.121,16.951,1.562,7.65,operacion,
  'Cubierta de teja según el contratista de las cuatro casas. Vínculo probable. Alzado extrapolado del primer bloque, sin foto directa.'),
 casa(595,'villa-quintas-sur','Quintas del Sol · sector sur probable',calle,hueso,16,-3.081,16.71,-1.03,7.48,escritura,nota),
 casa(596,'villa-quintas-centro','Quintas del Sol · tramo central probable',calle,hueso,6,1.785,16.71,.2,4.85,escritura,nota),
 casa(597,'villa-quintas-norte','Quintas del Sol · sector norte probable',calle,hueso,12,4.922,14.811,3.41,6.31,escritura,nota),
 casa(892,'villa-104-entrantes','Tres salientes de la 104',calle,0xe3ddd4,0,-2.41,9.72,-1.55,6.39),
 casa(890,'villa-103-peniel','Tres niveles junto a Peniel','Calle 103 entre las carreras 50 y 51B',0xedebe4,0,1.842,11.43,-.234,8.15),
 casa(891,'villa-103-50-15','Casa junto a la 50','Calle 103 cerca del #50-15',perla,0,-6.228,10.402,-6.133,5.97),
 casa(893,'villa-104-entre','Casa con retiro amplio',calle,0xe9e8df,2,-2.144,16.834,.392,6.68),
 casa(894,'villa-104-fondo','Casa estrecha de la 104',calle,0xefe9df,2,1.582,17.752,-1.3,8.23),
 casa(895,'villa-104-51b','Casa hacia la 51B',calle,0xe3ddce,2,2.147,17.143,1.08,7.62),
 casa(995,'villa-50-patio-103','Casa con entrantes al fondo','Carrera 50 entre calles 103 y 104',0xe9e4df,11,3.856,17.34,.62,8.34),
 casa(997,'villa-51b-retiro','Esquina de la 51B en L','Carrera 51B junto a la calle 104',0xe6e3d8,3,-1.227,11.127,.34,6.76)
]
