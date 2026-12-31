// Interior de referencia de 152 m². El anuncio no da número verificable.
// La geometría cabe en el lado izquierdo de un par de 10,20 × 6,50 m.
// Las fotos 8, 6 y 5 miran a la entrada, el balcón y la cocina.
const marfil=0xf8f4ed,yeso=0xeae6de,piedra=0xb6aea2,hueso=0xfffcfc,acero=0xa8a7a6,
 hierro=0x595858,cristal=0xcee1db,negro=0x161518,oscuro=0x4e372b,teja=0xad674e
function piso(d,b,x,y,z,w,f,ventana){
 if(d.detalle&&ventana){
  const [u,v,l,h,cols,filas,antepecho,paso]=ventana
  // Se mide el mismo hueco que usan la puerta del balcón y la ventana.
  b(x,y-.069,z,w,.128,f,0xe3dfd2)
  d.superficie(x,y,z,'Baldosa de Quintas',T=>({
   geometria:new T.PlaneGeometry(w,f).rotateX(-Math.PI/2),
   vanosEsquina:[[w,f],[cols,filas,antepecho,paso],[x-u-l/2,v-y-h/2,x-u+l/2,v-y+h/2],'reticula']
  }))
  return
 }
 b(x,y-.066,z,w,.132,f,0xe3dfd2)
 for(let i=.602;i<w;i+=.602)b(x+i-w/2,y+.001,z,.006,.003,f,0xbebbb4)
 for(let i=.602;i<f;i+=.602)b(x,y+.001,z+i-f/2,w,.003,.006,0xc9c4be)
}
function aspas(d,b,x,y,z,l,c){
 d.tronco(x,y-.104,z,.036,.036,.215,acero)
 d.tronco(x,y-.026,z,.124,.101,.052,hierro)
 d.tronco(x,y-.198,z,.093,.085,.118,c)
 d.redondo(x,y-.273,z,.157,.135,.157,hueso)
 for(let i=0;i<3;i++){
  const g=.48+i*2*Math.PI/3
  b(x+Math.cos(g)*l*.57,y-.189,z-Math.sin(g)*l*.57,l,.021,.109,c,g)
 }
}
function cuadro(d,b,x,y,z,w,h,cols,filas){
 d.cristalClaro(x,y,z,w,h,.026,cristal)
 for(let j=0;j<=filas;j++)b(x,y+h*(j/filas-.5),z,w,j===0||j===filas?.05:.024,.065,hueso)
 for(let i=0;i<=cols;i++)b(x+w*(i/cols-.5),y,z,i%3?.023:.047,h,.068,hueso)
}
const ventanaSala=[-3.814,1.837,1.438,1.394,6,3,0,0]
const ventanaAlcoba=[-1.254,7.179,1.82,1.911,6,4,.75,.203]
function abrirVentana(d,b,z,[x,y,w,h,columnas,filas]){
 cuadro(d,b,x,y,z,w,h,columnas,filas)
}
function salon(d,b){
 piso(d,b,-2.55,.17,.022,5.1,6.46,ventanaSala)
 b(-2.55,2.914,.009,5.1,.179,6.469)
 b(-5.055,1.532,-.039,.09,2.805,6.579)
 b(-.043,1.532,-.286,.086,2.805,5.99)
 b(-2.55,1.532,-3.221,5.1,2.805,.122)
 b(-2.571,1.506,2.914,.13,2.773,.645)
 b(-2.378,1.506,2.676,.386,2.76,.125)
 b(-1.107,1.506,2.676,.364,2.76,.125)
 b(-1.796,2.588,2.676,1.071,.498,.125)
 b(-1.784,1.254,2.639,1.002,2.168,.058)
 for(const x of [-2.282,-1.287])b(x,1.254,2.603,.043,2.196,.061,hueso)
 b(-1.784,2.343,2.603,1.042,.043,.061,hueso)
 // Moldura en relieve, círculo y cerradura de la foto 8.
 for(const s of [-1,1]){
  b(-1.784,1.254+s*.899,2.598,.782,.024,.026,hueso)
  for(const t of [-1,1]){
   b(-1.784+t*.39,1.254+s*.536,2.598,.024,.757,.026,hueso)
   b(-1.784+t*.308,1.254+s*.169,2.598,.189,.024,.026,hueso)
  }
  for(let i=0;i<12;i++){
   const a=(i-6)*.151,c=a+.151
   d.viga(-1.784+.267*Math.sin(a),1.254+s*.271*Math.cos(a),2.599,
    -1.784+.267*Math.sin(c),1.254+s*.271*Math.cos(c),2.599,.016,hueso)
  }
  d.redondo(-2.187,1.241+s*.069,2.563,.071,.071,.073,hierro)
 }
 // Antepuerta de ladrillo con aplique en rombo y ciprés de la foto 2.
 b(-.664,1.471,2.814,1.309,2.616,.067,0xb36f4e)
 b(-2.428,1.464,2.803,.277,2.603,.068,0xb36f4e)
 b(-1.787,2.574,2.814,1.017,.414,.066,0xb36f4e)
 b(-1.784,.134,2.986,1.069,.109,.714,teja)
 if(d.detalle){
  for(let j=0;j<22;j++)b(-.664,.24+.115*j,2.852,1.309,.006,.008,0x905339)
  for(const i of [-1,1])for(const k of [-1,1]){
   d.viga(-.647+.129*i,1.953,2.885,-.647,1.953+.129*k,2.885,.018,hueso)
  }
  b(-.647,1.953,2.859,.119,.119,.049,oscuro)
  d.redondo(-3.573,1.002,4.243,.528,1.677,.547,0x416428)
  d.redondo(-3.573,1.765,4.243,.384,1.107,.37,0x516934)
 }
 b(-3.829,.644,3.212,2.542,.999,.101)
 b(-3.829,2.708,3.212,2.542,.353,.101)
 for(const x of [-4.776,-2.853])b(x,1.836,3.212,.483,1.396,.101)
 abrirVentana(d,b,3.205,ventanaSala)
 b(-3.829,.236,3.14,2.443,.134,.048,piedra)
 b(-5.012,.233,.037,.035,.125,6.303,piedra)
 b(-.463,1.526,.864,.88,2.719,.119)
 b(-.497,2.532,1.925,.853,.61,.124)
 b(-.95,1.503,2.278,.094,2.669,.833)
 b(-.936,1.503,1.366,.123,2.669,1.109)
 b(-.502,1.545,2.686,.924,2.782,.163)
 b(-.693,1.186,1.976,.556,2.022,.045,yeso,.208)
 d.tronco(-.411,.527,2.348,.133,.087,.739,hueso)
 b(-.415,.947,2.376,.543,.149,.393,hueso)
 b(-.42,1.688,2.592,.425,.824,.041,cristal)
 d.tronco(-1.889,2.789,1.771,.188,.186,.058,hueso)
 d.redondo(-1.889,2.761,1.771,.279,.068,.279,hueso)
 aspas(d,b,-.918,2.814,.32,.616,0xd2c9a4)
}

function cocina(d,b){
 // El retorno de cristal separa la cocina de la escalera.
 b(-2.799,1.529,-1.946,.106,2.823,2.308)
 b(-2.155,2.59,-.196,.91,.513,.102)
 b(-.91,1.511,-.196,1.62,2.699,.102)
 cuadro(d,b,-1.016,1.244,-.13,1.035,2.042,2,1)
 for(let j=0;j<13;j++)b(-1.016,.307+.151*j,-.117,.979,.135,.017,0x9e7357)
 // Cocina en L. Intersección, encimera negra y cenefa.
 b(-.126,1.465,-1.915,.111,2.62,2.612)
 b(-1.343,1.443,-3.221,2.418,2.61,.059)
 b(-1.342,1.002,-2.929,2.353,.048,.547,negro)
 b(-.434,1.002,-1.739,.557,.048,1.873,negro)
 b(-1.339,1.079,-3.167,2.364,.117,.064,negro)
 b(-.209,1.079,-1.978,.067,.117,2.309,negro)
 b(-1.603,.592,-2.959,1.825,.797,.475,yeso)
 b(-.432,.591,-1.792,.491,.803,1.915,yeso)
 b(-1.61,.226,-2.834,1.815,.162,.099,piedra)
 b(-.536,.219,-1.813,.157,.149,1.95,piedra)
 for(let j=0;j<4;j++){
  const h=.372+j*.173
  b(-2.108,h,-2.699,.752,.162,.058)
  b(-2.108,h+.027,-2.643,.321,.011,.038,acero)
 }
 b(-1.369,.647,-2.686,.613,.662,.094,acero)
 b(-1.369,.586,-2.629,.429,.406,.033,negro)
 b(-1.369,.891,-2.63,.493,.099,.025,negro)
 b(-1.369,.814,-2.592,.477,.027,.061,acero)
 for(const u of [-1.555,-1.231])d.redondo(u,.887,-2.596,.045,.045,.047,piedra)
 for(const x of [-1.513,-1.225])for(const z of [-3.041,-2.813]){
  d.tronco(x,1.044,z,.083,.083,.043,hierro)
  b(x,1.072,z,.216,.017,.019,negro)
  b(x,1.072,z,.019,.017,.178,negro)
 }
 b(-1.376,2.103,-2.998,.25,.786,.284,acero)
 b(-1.376,1.757,-2.931,.695,.079,.447,acero)
 d.cristalClaro(-1.376,1.748,-2.845,.746,.033,.541,cristal)
 for(const [x,w] of [[-2.316,.424],[-1.891,.394],[-.822,.395]]){
  b(x,2.011,-3.039,w,.593,.326)
  b(x+.114,1.859,-2.87,.016,.168,.037,acero)
 }
 for(const z of [-2.344,-1.879,-1.47]){
  b(-.683,.635,z,.039,.671,.419)
  b(-.724,.919,z,.041,.015,.148,acero)
 }
 for(const z of [-2.208,-1.267]){
  for(const y of [1.863,2.159]){
   b(-.344,y,z,.347,.288,.93)
   b(-.526,y,z,.021,.203,.754,0xa3aeac)
   b(-.555,y-.125,z,.056,.011,.215,acero)
  }
 }
 b(-.687,.609,-1.131,.047,.709,.571,0xece3cc)
 b(-.721,.882,-1.128,.014,.116,.534)
 b(-.739,.904,-1.294,.018,.043,.104,acero)
 d.redondo(-.754,.883,-.973,.037,.05,.051,acero)
 b(-.437,1.028,-2.169,.386,.021,.611,acero)
 b(-.437,1.041,-2.169,.305,.011,.53,0x879593)
 d.tronco(-.226,1.148,-2.137,.019,.019,.235,acero)
 b(-.317,1.266,-2.137,.184,.034,.034,acero)
 b(-.389,1.234,-2.137,.03,.056,.03,acero)
 b(-.215,1.43,-1.726,.079,.168,.221,0xc7bf92)
 for(let i=0;i<2;i++){
  b(-2.162+i*1.215,1.473,-3.175,.109,.092,.044,hierro)
  b(-.184,1.437,-2.611+i*1.479,.021,.081,.089,piedra)
 }
 for(let k=0;k<7;k++){
  b(-2.491+k*.368,1.453,-3.185,.007,.61,.011,0xb8b0a7)
  b(-.188,1.45,-3.048+k*.354,.015,.607,.006,0xb8b0a7)
 }
 for(const h of [1.357,1.676]){
  b(-1.394,h,-3.185,2.36,.006,.013,0xb8b0a7)
  b(-.188,h,-1.992,.013,.006,2.233,0xb8b0a7)
 }
 d.tronco(-1.355,2.749,-2.07,.142,.137,.11,hueso)
 // Bajo la escalera se ven los dos módulos de madera de la foto 3.
 for(const [x,l] of [[-4.476,.938],[-3.622,.736]]){
  b(x,.644,-1.446,l,.811,.491,oscuro)
  b(x,1.074,-1.446,l+.012,.043,.501,negro)
  for(const s of [-1,1])b(x+s*.049,.811,-1.186,.017,.166,.033,acero)
 }
 for(let j=0;j<9;j++){
  const x=-3.263-j*.196,h=.243+j*.168
  b(x,.179+h*.5,-1.994,.215,h,.566,yeso)
  b(x,.189+h,-1.994,.217,.029,.595,piedra)
 }
 for(let i=0;i<4;i++)d.viga(-3.269,.673+i*.193,-1.716,-4.848,2.024+i*.193,-1.716,i===3?.024:.008,acero)
 for(const x of [-3.278,-4.856])d.tronco(x,x<-4?2.109:.793,-1.72,.025,.025,1.014,acero)
}

function balcon(d,b){
 piso(d,b,-1.591,6.224,-.261,3.175,5.346,ventanaAlcoba)
 piso(d,b,-4.097,6.224,-.752,1.844,4.328)
 b(-1.59,8.588,-.222,3.183,.113,5.463)
 b(-4.091,8.588,-.737,1.856,.113,4.348)
 b(-2.944,8.655,2.019,.706,.137,1.243)
 b(-2.559,7.338,-2.801,4.94,2.389,.167)
 b(-.051,7.338,-.21,.098,2.389,5.314)
 b(-4.986,7.338,-.733,.098,2.389,4.237)
 // Puerta lateral, con el vano abierto y repisa en voladizo.
 b(-3.113,7.339,1.598,.124,2.401,1.716)
 b(-3.113,7.339,-1.411,.124,2.401,2.749)
 b(-3.113,8.408,.353,.124,.332,.777)
 b(-3.486,7.235,-.061,.728,2.018,.05)
 b(-3.486,7.941,-.032,.583,.438,.009,hueso)
 b(-3.486,6.982,-.032,.583,.736,.009,hueso)
 d.redondo(-3.755,7.167,-.017,.049,.054,.049,acero)
 for(const h of [7.073,7.296])b(-2.904,h,1.837,.302,.033,.699,oscuro)
 for(const z of [1.541,2.117])d.tronco(-2.794,7.184,z,.012,.012,.218,acero)
 b(-2.637,7.361,2.462,.951,2.389,.109)
 b(-.172,7.361,2.462,.344,2.389,.109)
 b(-1.254,8.497,2.462,1.823,.088,.108)
 d.dintel(-1.254,8.291,2.462,1.82,.352,.108,0,marfil)
 b(-1.254,8.171,2.459,1.817,.057,.089,oscuro)
 abrirVentana(d,b,2.409,ventanaAlcoba)
 b(-1.254,6.19,2.901,2.501,.113,.887,teja)
 b(-2.822,6.277,2.381,.423,.105,.051,piedra)
 b(-3.039,6.277,1.585,.028,.105,1.655,piedra)
 b(-4.062,7.362,1.341,1.848,2.412,.122)
 b(-4.049,7.518,1.257,.887,.698,.059,cristal)
 aspas(d,b,-1.688,8.541,.803,.705,oscuro)
}

export function casaDeMuestra(d){
 const b=(x,y,z,w,h,f,c=marfil,a=0)=>{
  if(d.detalle||w*h*f>.032)d.bajoMarquesina(x,y,z,w,h,f,c,a)
 }
 salon(d,b)
 cocina(d,b)
 balcon(d,b)
}

export function vistasMuestra([x,z,w,f,a]){
 const c=Math.cos(a),s=Math.sin(a)
 return [
  ['sala-quintas','Sala y acceso · casa de ejemplo',-3.42897,1.13568,-0.46779,2.38372,-0.01543,88.29193],
  ['balcon-quintas','Alcoba y balcón · casa de ejemplo',-0.67606,7.46046,-1.03106,3.71812,0.04407,89.37144],
  ['cocina-quintas','Cocina · casa de ejemplo',-2.39838,1.531,-0.50515,0.7527,0.04928,83.96268]
 ].map(([vista,nombre,u,h,v,r,inclinacion,campo])=>({
  vista,nombre,origen:[x,z],ojo:[x+c*u+s*v,h,z-s*u+c*v],rumbo:r-a,inclinacion,campo
 }))
}
