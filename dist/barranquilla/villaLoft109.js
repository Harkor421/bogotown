// Hospedaje de la carrera 50, Villa Santos. La asignación a 1244655646 es probable.
// La placa completa solo consta en los anuncios. Ver norte/villaLoft109.md.
// Planta de © colaboradores de OpenStreetMap, ODbL.
const x=-4233.5,z=-1555.7,a=2.713644
const {cos,sin,PI}=Math
const cal=0xf4f1e7,est=0xe9e7dc,claro=0xfffbef,marco=0xd8d9d2,
 piedra=0xdacbb1,madera=0x42281d,tablero=0x5b3423,wengue=0x30231e,
 metal=0xa8acaa,negro=0x282729,luz=0xffeeca,hojas=0x436230

function huecos(d,b){
 // Acera hacia +Z. Los dos huecos conservan el arco rebajado.
 const f=(u,y,w,h,t=cal)=>b(u,y,4.155,w,h,.16,t)
 f(-2.431,1.569,.752,2.801)
 f(.412,1.569,.836,2.801)
 f(2.591,1.569,.452,2.801)
 f(-1.03,.475,2.059,.554)
 f(-1.03,2.755,2.067,.439)
 d.dintel(-1.03,2.394,4.155,2.073,.292,.162,0,cal)
 d.ventanaArco(-1.03,1.603,4.108,2.071,1.711,.062,0x577e77)
 b(-1.032,1.518,4.158,1.959,1.376,.05,0x80bcb4)
 for(const u of [-2.027,-1.047,-.037])b(u,1.524,4.214,.063,1.505,.062,marco)
 for(const h of [.802,1.172,1.538,1.895,2.233])b(-1.028,h,4.226,2.045,.046,.043,claro)
 b(-1.03,.759,4.214,2.119,.062,.343,est)
 f(1.599,2.871,1.553,.215)
 d.dintel(1.599,2.647,4.152,1.546,.246,.171,0,cal)
 d.ventanaArco(1.599,1.465,4.119,1.54,2.516,.066,wengue)
 b(1.595,2.441,4.123,1.529,.206,.092,wengue)
 b(1.797,1.362,4.162,1.054,2.287,.084,tablero)
 b(1.057,1.354,4.154,.277,2.12,.061,0x738783)
 b(1.057,1.373,4.191,.291,.072,.048,madera)
 if(!d.detalle)return
 for(const u of [-2.041,-.017])b(u,1.53,4.081,.067,1.484,.081,marco)
 b(-1.03,1.53,4.067,1.966,1.448,.041,0xbed6cc)
 b(1.598,2.737,4.044,1.653,.46,.093,est)
 b(1.797,1.355,4.071,1.055,2.268,.05,madera)
 for(const h of [.667,1.129,1.589,2.045])b(1.796,h,4.209,1.022,.013,.018,wengue)
 b(1.056,1.357,4.073,.248,2.022,.021,0xdfeeea)
 b(1.056,1.371,4.053,.285,.061,.03,madera)
 for(const v of [4.019,4.229]){
  b(1.351,1.273,v,.054,.218,.052,metal)
  b(1.413,1.334,v,.156,.045,.074,metal)
 }
 // Solo los tres dígitos visibles, escalonados entre ventana y puerta.
 d.planta('loft-109-placa',.281,2.363,4.26,0,1,c=>{
  for(const [i,l] of [['010','110','010','010','111'],['111','101','101','101','111'],['111','101','111','001','111']].entries())
   for(let j=0;j<5;j++)for(let k=0;k<3;k++)if(l[j][k]==='1')c(i*.089+k*.019,-i*.081-j*.025,0,.0187,.0247,.011,0x817462)
  c(.295,-.264,0,.052,.016,.012,0x817462)
 })
}

function porche(d,b){
 b(.004,.049,5.331,5.679,.318,2.223,piedra)
 b(1.581,.231,4.589,1.489,.053,.591,0x60554c)
 b(-2.731,1.559,5.162,.201,2.806,1.907,cal)
 b(2.694,1.549,5.217,.212,2.799,2.117,cal)
 b(.483,2.882,5.27,.294,.061,.273,luz)
 b(.436,.511,6.114,.639,.606,.623,0xc87652)
 for(const u of [-1.537,-.587]){
  const tono=u< -1?0xcf7141:0xe1af32
  d.esfera(u,.664,4.863,.322,.092,.287,tono)
  if(!d.detalle)continue
  for(const t of [-1,1])for(const v of [-1,1])
   d.viga(u+t*.272,.216,4.876+v*.239,u+t*.058,.654,4.883-v*.115,.016,negro)
  const radio=k=>[u+.321*cos(k),.868+.302*sin(k),4.799-.086*sin(k)]
  for(let j=0;j<16;j++){
   const p=j*PI/8,r=radio(p)
   d.viga(...r,...radio(p+PI/8),.017,tono)
   d.viga(u,.666,4.879,...r,.012,j<4?0x40ab7a:j<9?0x4d757e:tono)
  }
 }
 d.mata(.424,.739,6.124,.777,1.19,hojas)
 if(!d.detalle)return
 for(const t of [-1,1])for(const v of [-1,1])b(.431+t*.259,.228,6.106+v*.243,.061,.076,.061,negro)
 for(let i=0;i<7;i++)b(.436,.307+i*.078,6.114,.657,.023,.64,0xb8694b)
 d.viga(.401,.723,6.064,-.101,3.043,6.044,.027,0x63523b)
 for(let j=0;j<5;j++){
  const u=.403-j*.094,v=6.076-j*.018
  d.mata(u,.789+j*.43,v,.534,1.344*j,j%2?hojas:0x577837)
 }
 d.adoquin(1.662,7.192,1.694,1.557,0xbeb9a4)
 for(let i=0;i<6;i++)b(1.579,.261,4.361+i*.09,1.399,.012,.017,0x807266)
 for(let j=0;j<8;j++)b(-2.41+j*.695,.211,5.343,.011,.006,2.155,0xafa389)
 for(let j=0;j<3;j++)b(.008,.211,4.799+j*.697,5.598,.006,.011,0xafa389)
}

function recibidor(d,b){
 // La cámara interior mira hacia la puerta desde el lado del televisor.
 for(const u of [.515,1.834])b(u,2.878,1.729,.213,.057,.206,luz)
 b(2.45,.769,2.179,.519,.806,1.819,wengue)
 b(2.45,1.183,2.179,.535,.038,1.86,0xddd0b8)
 for(const t of [-1,1])for(const s of [-1,1])b(2.438+t*.181,.313,2.193+s*.78,.049,.194,.056,metal)
 for(let i=0;i<3;i++)for(let j=0;j<3;j++){
  const y=.497+i*.263,v=1.584+j*.593
  b(2.19,y,v,.047,.252,.584,0x503930)
  b(2.154,y+.048,v,.051,.028,.114,metal)
 }
 b(2.696,1.811,2.108,.041,.741,.621,madera)
 b(2.671,1.811,2.108,.023,.634,.52,0xd4b671)
 b(2.651,1.807,2.108,.034,.532,.427,0x708366)
 d.esfera(2.421,1.368,2.034,.079,.184,.08,0xd4cbb8)
 for(const v of [-1,1])d.viga(2.418,1.498,2.034,2.389,1.793,2.035+v*.11,.006,0x84644e)
 d.tronco(.556,.368,3.858,.152,.149,.313,0xa33b2a)
 d.mata(.542,.498,3.835,.862,.72,hojas)
 b(-.048,1.572,.372,.131,2.743,2.999,est)
 b(.036,1.759,.87,.063,.78,1.372,negro)
 // Canastos de fibra a ambos lados del paso.
 for(const [x,z,h]of [[2.142,.77,.389],[.321,.294,.301],[.342,-.242,.359]]){
  d.esfera(x,.217+h*.5,z,.177,h*.56,.177,0xa67345)
  for(let k=0;k<4;k++)d.tronco(x,.261+k*h*.226,z,.179,.174,.016,0x9a6234)
 }
 // Sofá turquesa y cojín amarillo de la sala junto a la cocina.
 b(-1.372,.48,1.557,1.974,.502,.855,0x22657b)
 b(-1.372,.914,1.866,1.971,.551,.275,0x1fa1af)
 b(-1.372,.722,1.461,1.994,.211,.686,0x2898ab)
 d.esfera(-1.674,.944,1.586,.29,.273,.139,0xd3971d)
}
function cocina(d,b){
 const granito=0xaa9f92
 b(1.066,.629,-5.79,3.302,.806,.644,wengue)
 b(2.364,.629,-4.293,.602,.804,3.19,wengue)
 b(1.041,1.075,-5.789,3.341,.099,.704,granito)
 b(2.373,1.075,-4.238,.744,.099,3.166,granito)
 b(2.673,1.529,-4.194,.045,.85,3.241,granito)
 b(1.103,1.621,-6.083,3.052,1.065,.035,granito)
 b(.291,1.968,-6.039,1.739,1.229,.067,0x75685a)
 for(let j=0;j<3;j++){
  b(.28,1.379+j*.36,-5.941,1.694,.027,.19,0xbfd1cd)
  for(let i=0;i<4;i++)d.esfera(-.317+i*.374,1.49+j*.36,-5.952,.126,.11,.113,[0xc4bc56,0x83984c,0x37768e,0xca6442][(i+2*j)%4])
 }
 for(let i=0;i<5;i++)b(2.029,.89,-3.068-i*.562,.044,.034,.231,metal)
 b(2.408,1.141,-3.966,.495,.029,.883,negro)
 b(2.358,2.093,-3.941,.641,.114,1.04,metal)
 b(2.514,2.521,-3.956,.284,.733,.389,metal)
 b(2.017,.643,-3.94,.041,.602,.752,negro)
 b(1.48,1.136,-5.736,.77,.046,.429,metal)
 d.viga(1.53,1.11,-5.967,1.53,1.536,-5.967,.025,metal)
 d.viga(1.53,1.515,-5.967,1.53,1.514,-5.687,.024,metal)
 for(const z of [-3.203,-4.087,-4.967])b(1.362,2.874,z,.19,.076,.19,luz)
 b(.219,1.203,-4.819,1.43,.099,.582,piedra)
 for(const u of [-.124,.543]){
  d.viga(u,2.947,-4.811,u,2.191,-4.811,.014,negro)
  d.esfera(u,2.14,-4.815,.124,.118,.123,luz)
 }
 b(.375,.909,-4.221,.412,.08,.423,madera)
 for(const i of [-1,1])for(const j of [-1,1])b(.375+i*.159,.544,-4.221+j*.16,.044,.655,.044,madera)
}

function loft(d){
 d.orientar(x,z,a)
 const b=(u,h,v,w,k,l,c)=>d.caja(u,h,v,w,k,l,0,c)
 b(0,-.235,-1.008,5.683,.901,10.463,piedra)
 b(0,3.123,-.019,5.714,.416,12.449,claro)
 b(0,3.184,6.2,5.753,.32,.122,0xdce5e5)
 b(0,1.557,-6.16,5.691,2.841,.142,cal)
 for(const s of [-1,1])b(s*2.776,1.554,-.982,.144,2.814,10.475,est)
 huecos(d,b)
 porche(d,b)
 if(d.detalle){
  recibidor(d,b)
  cocina(d,b)
  // El fondo queda cerrado donde deja de verse desde la sala.
  b(-.604,1.552,-3.857,.145,2.773,4.484,cal)
  b(-1.689,1.552,-1.635,2.173,2.773,.119,cal)
  for(const u of [-2.652,2.652])b(u,2.858,-.972,.145,.12,10.161,claro)
  for(let j=0;j<8;j++)b(-2.424+j*.698,.218,-1.048,.008,.004,10.229,0xc0b69c)
  for(let j=0;j<14;j++)b(0,.218,3.991-j*.712,5.392,.004,.009,0xc0b69c)
 }
 d.orientar()
}

function foto(vista,nombre,u,v,h,rumbo,inclinacion,campo,encuadre){
 const X=x+u*cos(a)+v*sin(a),Z=z-u*sin(a)+v*cos(a)
 return {vista,nombre,origen:[x,z],ojo:[X,h,Z],rumbo:rumbo-a,inclinacion,campo,encuadre}
}
const portal=foto('portal','Ventana en arco y entrada',2.042,7.019,1.66,-.561,.028,83.42,.668)
export const villaLoft109=[{
 id:'villa-loft-109',n:'Loft de la carrera 50',dir:'Carrera 50 #109-47',
 fuente:'https://www.tiket.com/en-th/homes/colombia/apartment-loft-well-located-in-barranquilla-412001638946195003',
 alcance:'Porche y sala según el anuncio. Ubicación probable en el lindero de dos plantas. El reparto de los espacios es aproximado.',
 x:portal.ojo[0],z:portal.ojo[2],a:portal.rumbo,elevacion:portal.inclinacion,radio:81,
 perspectivas:[portal,foto('recibidor','Desde la sala',.425,-.669,1.176,2.862,.013,82.25,.672),
  foto('cocina','Hacia la cocina',.789,2.825,1.122,-.071,-.03,56,.519),
  foto('salon','Sofá de la sala',-.489,-1.265,1.175,-2.981,-.101,54,.613)],
 ocultar:[[x,z]],pisosJuego:1,alturaJuego:3.344,dibujar:loft
}]
