// Carrera 64C frente a Villa Tívoli. Las dos huellas OSM son mucho menores
// que los cuerpos de las fotos. Se conservan como accesos probables y las
// ampliaciones llevan colisiones independientes. Ver norte/rioTivoli64C.md.
// Plantas de © colaboradores de OpenStreetMap (ODbL).
const {sin,cos,atan2}=Math
const A=2.771,C=cos(A),S=sin(A)
const hilera=[-2144.5,-2090.5],coral=[-2175.4,-2102]
const blanco=0xf0ede0,marfil=0xf1dfb7,crema=0xe4ce9d,mostaza=0xd2b47d,
 salmon=0xd87962,siena=0xbd5b47,teja=0xa5483c,gris=0x938f87,
 cal=0xe4dfcf,aluminio=0xbdc2bd,carbon=0x373539,tinta=0x202329,
 vidrio=0x354954,humo=0x435758,lamina=0x55545b,oliva=0x617736
const punto=([X,Z],u,v)=>[X+u*C+v*S,Z-u*S+v*C]

function taller(d,o){
 d.orientar(...o,A)
 const c=(u,y,v,w,h,f,t)=>d.caja(u,y,v,w,h,f,0,t)
 function hoja(u,y,v,w,h,t=vidrio,marco=tinta){
  c(u,y,v,w,h,.124,marco)
  c(u,y,v+.078,w-.117,h-.113,.05,t)
  if(!d.detalle)return
  d.perfiles(u,y,v+.106,w-.068,h-.062,.038,w>1.89?3:2,false,marco)
  c(u,y-h*.5,v+.036,w+.108,.05,.235,cal)
  c(u,y+h*.347,v+.115,w-.118,.046,.017,0x819493)
 }
 function reja(u,v,w,t,b,jardin){
  c(u,-.205,v,w,1.194,.195,b)
  c(u,.394,v,w+.013,.076,.225,cal)
  c(u,1.79,v,w,.076,.105,t)
  c(u,.521,v,w,.053,.084,t)
  const n=Math.ceil(w/2.5)
  for(let j=0;j<=n;j++)c(u-w/2+j*w/n,1.12,v,.087,1.431,.104,t)
  if(d.detalle){
   for(let j=0;j<n;j++)
    d.perfiles(u-w/2+(j+.5)*w/n,1.154,v,w/n-.075,1.29,.026,22,false,t)
   if(jardin)for(let j=0;j<Math.floor(w/.68);j++){
    const x=u-w/2+.358+j*.68
    d.esfera(x,.54+sin(j*7)*.11,v-.551,.47,.465,.414,j%2?oliva:0x668344)
    d.mata(x,.296,v-.282,.76+.074*sin(j),j*4.16,0x7b994b)
   }
  }
 }
 function lateral(u,v,l,pisos){
  for(let k=0;k<pisos;k++)for(let j=0;j<4;j++){
   const s=Math.sign(u),y=1.93+3.039*k,z=v+l*(j-1.5)/4
   c(u,y,z,.143,1.144,1.27,carbon)
   c(u+.082*s,y,z,.051,1.058,1.149,k%2?humo:vidrio)
   if(d.detalle){
    c(u+.056*s,y-.595,z,.201,.064,1.35,cal)
    c(u+.118*s,y,z,.031,1.049,.047,carbon)
   }
  }
 }
 function arbol(u,v,h){
  d.orientar()
  d.arbol(...punto(o,u,v),h,0)
  d.orientar(...o,A)
 }
 return {c,hoja,reja,lateral,arbol}
}

// Cada uno de los cuatro faldones oscuros es un tramo visual. La foto
// no permite contar viviendas ni distinguir las divisiones de la parte de atrás.
const tramos=[-14.48,-6.67,6.67,14.48]
function casas(d){
 const {c,hoja,reja,lateral,arbol}=taller(d,hilera)
 for(const [i,u] of tramos.entries()){
  const w=7.644,t=[marfil,crema,marfil,crema][i],s=i%2?-1:1
  c(u,2.851,-4.818,w,6.982,13.557,t)
  c(u,2.479,-16.432,w,7.727,9.719,t)
  c(u,.015,2.89,w-.064,.614,1.985,0xc7b5a0)
  c(u,3.143,2.112,w+.034,.162,.423,mostaza)
  c(u,4.702,2.168,w-.053,2.893,.435,t)
  c(u,6.184,2.202,w+.071,.198,.609,cal)
  c(u+s*2.011,1.499,2.038,1.191,2.32,.199,carbon)
  hoja(u-s*1.04,1.935,2.009,2.974,1.281,humo)
  hoja(u-s*1.318,4.73,2.408,2.353,1.22,i===2?vidrio:tinta)
  hoja(u+s*1.959,4.73,2.407,1.741,1.22,i===3?vidrio:humo)
  const toldo=i===0?carbon:i===1?teja:i===2?0xd57c68:cal
  d.cieloRaso(u+s*1.971,2.813,2.788,2.531,.131,1.689,toldo)
  c(u+s*1.971,2.631,3.599,2.531,.357,.084,toldo)
  if(i===1||i===2){
   c(u+s*1.98,5.571,2.693,2.375,.14,.681,toldo)
   c(u+s*1.98,5.44,3.015,2.375,.157,.096,toldo)
  }
  // El plano oscuro y los paños de reparación claros se ven desde las dos canchas.
  d.tejado(u,6.336,-9.389,7.705,.584,23.771,lamina,true)
  c(u-w*.5,6.609,-9.387,.118,.617,23.708,cal)
  c(u+w*.5,6.609,-9.387,.117,.604,23.682,cal)
  c(u,6.338,-21.267,w,.257,.261,cal)
  c(u-.91*s,6.578,-1.459,.99,.112,1.181,cal)
  if(i===0||i===3)c(u+2.548*s,6.539,.048,1.023,.139,1.98,0xd9d5c8)
  if(i===2)c(u,6.548,-2.614,w-.107,.127,.432,0xcac8bd)
  if(i===1)c(u-1.668,6.829,-4.741,1.73,.45,1.391,teja)
  for(let k=0;k<2;k++){
   c(u,2.552+3.004*k,-21.323,4.773,1.188,.146,humo)
   if(d.detalle)c(u,2.558+3.004*k,-21.418,.114,1.21,.073,cal)
  }
  if(!d.detalle)continue
  for(let j=0;j<25;j++){
   const x=u-w/2+.153+j*.303
   d.viga(x,6.388,2.468,x,6.966,-9.389,.036,j%5?0x65636a:carbon)
   d.viga(x,6.966,-9.389,x,6.388,-21.22,.036,j%5?0x666369:carbon)
  }
  for(let j=0;j<7;j++)c(u+s*2.011,.572+j*.287,2.147,1.012,.024,.017,0x625b52)
  c(u+s*1.671,1.528,2.204,.054,.326,.041,aluminio)
  d.perfiles(u-s*1.04,1.927,2.157,2.85,1.234,.032,22,false,carbon)
  c(u+s*3.396,3.159,2.419,.079,6.188,.099,cal)
  if(i%2===0){
   c(u+s*.239,3.817,2.662,1.067,.633,.502,blanco)
   d.viga(u+s*.239,3.817,2.909,u+s*.239,3.817,2.988,.207,gris)
   d.viga(u+s*.239,3.817,2.979,u+s*.239,3.817,3.021,.172,carbon)
  }
 }
 lateral(-18.302,-10.292,21.441,2)
 lateral(18.302,-10.292,21.441,2)
 // Franja entre los pares. La caseta cabe en la huella 674274814.
 c(.022,1.179,.41,4.639,3.676,3.772,crema)
 d.cieloRaso(.022,3.092,.382,4.806,.171,3.95,cal)
 hoja(-.63,1.822,2.298,2.358,1.105,vidrio,cal)
 c(1.38,1.424,2.32,1.013,2.34,.196,carbon)
 c(1.38,1.72,2.435,.827,1.421,.043,vidrio)
 c(0,-.329,4.578,5.425,.853,4.473,gris)
 for(let k=0;k<4;k++)c(0,-.423+k*.106,7.714-k*.309,4.364,.37,.342,cal)
 for(const s of [-1,1]){
  const u=s*10.371
  reja(u,6.472,16.304,s<0?blanco:cal,crema,true)
  c(u,.111,6.472,16.329,.451,.238,0xb49878)
  c(s*18.53,.353,4.278,.196,2.342,4.531,marfil)
  c(s*2.195,.585,6.472,.381,2.645,.347,mostaza)
  c(s*2.195,1.964,6.472,.452,.117,.395,cal)
  reja(s*1.014,6.455,1.966,carbon,gris,false)
 }
 arbol(12.479,4.763,5.897)
 arbol(-9.249,4.667,4.15)
 d.orientar()
}

// A la derecha de la hilera aparece un volumen salmón, con coronación
// escalonada y depósito a la vista. Se desconoce cómo se reparte por dentro.
function volumen(d){
 const {c,hoja,reja,lateral,arbol}=taller(d,coral)
 c(0,4.213,-8.121,18.862,10.354,15.198,salmon)
 c(0,3.935,-18.255,18.862,10.765,5.181,siena)
 for(const s of [-1,1]){
  c(s*5.619,4.385,.891,7.63,9.986,2.862,salmon)
  c(s*5.618,2.872,2.401,7.654,.248,.374,siena)
  c(s*5.618,9.435,2.348,7.77,.129,.317,cal)
  c(s*8.766,4.36,2.381,.274,10.038,.211,siena)
  for(let k=0;k<3;k++){
   const y=1.878+k*3.084
   hoja(s*4.406,y,2.324,1.828,1.219,k===0?vidrio:humo)
   hoja(s*7.241,y+.124,2.321,1.113,.979,k===1?vidrio:tinta)
   if(!d.detalle)continue
   if(k===0)d.perfiles(s*4.406,y,2.484,1.813,1.229,.044,22,false,siena)
   c(s*4.406,y+.765,2.457,2.004,.115,.363,siena)
   c(s*2.223,y+.138,2.404,.503,.404,.228,siena)
   for(let j=0;j<4;j++)c(s*2.223,y-.016+j*.1,2.527,.414,.062,.046,carbon)
  }
  c(s*6.129,1.375,-20.902,4.177,1.09,.163,humo)
  for(const y of [4.831,7.833]){
   c(s*5.824,y,-20.908,4.624,1.227,.159,vidrio)
   c(s*5.824,y,-21.012,.181,1.241,.08,salmon)
  }
  lateral(s*9.441,-9.869,20.147,3)
 }
 // Posible caseta de planta pequeña en el eje de 674274815.
 c(0,1.122,.008,3.05,3.584,4.091,siena)
 d.cieloRaso(0,2.963,.123,3.233,.172,4.236,cal)
 hoja(-.497,1.728,2.118,1.235,1.065,vidrio,cal)
 c(.857,1.372,2.163,.899,2.176,.158,tinta)
 c(.857,1.567,2.257,.724,1.527,.051,humo)
 c(0,-.365,4.176,3.743,1.025,4.678,0xb9a997)
 for(let k=0;k<3;k++)c(0,-.291+k*.118,7.098-k*.287,3.148,.435,.314,cal)
 for(let i=0;i<3;i++)c(0,.227+i*.059,2.927-i*.241,3.569,.188,.37,cal)
 c(0,6.765,.633,3.182,7.565,3.029,salmon)
 c(0,10.628,.647,3.381,.174,3.154,cal)
 for(const y of [4.233,7.289])hoja(0,y,2.155,1.479,1.044,tinta,siena)
 c(0,9.119,2.197,1.755,.63,.186,siena)
 if(d.detalle)d.perfiles(0,9.117,2.301,1.689,.582,.061,8,true,carbon)
 c(0,9.464,-9.801,18.968,.157,22.316,0xc3bbb0)
 c(0,9.701,-20.91,19.04,.413,.187,salmon)
 for(const s of [-1,1])c(s*9.403,9.689,-9.736,.151,.388,22.294,salmon)
 c(-.734,9.852,-2.284,2.915,.649,2.577,siena)
 d.tronco(-.739,10.682,-2.311,.765,.765,1.105,0xbba896)
 d.tronco(-.739,11.239,-2.311,.789,.784,.129,cal)
 if(d.detalle){
  for(let j=0;j<3;j++)d.tronco(-.74,10.431+j*.267,-2.311,.789,.785,.046,gris)
  d.viga(.146,9.649,-1.838,.146,10.964,-1.838,.069,aluminio)
  d.viga(.146,10.961,-1.838,-.221,10.961,-1.838,.07,aluminio)
  for(let k=0;k<3;k++){
   c(4.779,9.658,-8.711+2.224*k,1.02,.217,1.741,gris)
   c(4.778,9.779,-8.714+2.224*k,.801,.088,1.49,cal)
  }
 }
 for(const s of [-1,1]){
  reja(s*5.803,6.289,7.953,cal,salmon,true)
  c(s*9.785,.351,4.202,.192,2.318,4.315,siena)
  c(s*1.727,.387,6.289,.365,2.969,.349,salmon)
  c(s*1.727,1.903,6.289,.41,.092,.416,cal)
  reja(s*.78,6.283,1.481,carbon,siena,false)
 }
 arbol(5.897,4.724,5.704)
 d.orientar()
}

const fuente='https://www.elheraldo.co/barranquilla/2019/11/09/parque-villa-tivoli-abre-sus-puertas-para-residentes-en-riomar-679173/'
function destino(id,n,o,h,ancho,calle,fin,dibujar,alcance,rectangulos){
 const pos=(u,v)=>punto(o,u,v)
 const [X,Z]=o,[x,z]=pos(...calle),[r,s]=pos(...fin)
 function vista(vista,nombre,u,v,y,m,l,inclinacion,campo){
  const [a,b]=pos(u,v),[j,k]=pos(m,l)
  return {vista,nombre,origen:[X,Z],ojo:[a,y,b],rumbo:atan2(j-a,b-k),inclinacion,campo}
 }
 const solidos=rectangulos.map(([i,j,k,l])=>[...pos(i,k),...pos(j,k),...pos(j,l),...pos(i,l)])
 return {id:'riomar-tivoli-'+id,n,dir:'Carrera 64C entre calles 94 y 96 · Altos de Riomar',
  x,z,a:atan2(r-x,z-s),elevacion:o===hilera?-.129:-.283,radio:136,
  ocultar:[[X,Z]],edificio:{x:X,z:Z,nombre:n,h,ancho,encuadre:.465},
  pisosJuego:o===hilera?2:3,alturaJuego:h,alto:h+.322,solidos,dibujar,alcance,fuente,
  altosSolidos:o===hilera?[6.66,6.66,3.22,1.99,1.54,1.54]:[9.68,1.99,1.54,1.54],
  perspectivas:[
   vista('costado','Desde el parque',-23.34,30.345,10.611,0,2,.21,47),
   vista('cubierta','Vista de las cubiertas',o===hilera?-33:-20,29.647,34.394,0,-6.774,o===hilera?.574:.635,48)
  ]}
}
export const rioTivoli64C=[
 destino('hilera','Casas frente a Villa Tívoli',hilera,6.342,36.663,[-3.43,13.164],[.12,2.298],casas,
  'Cuatro cubiertas y frente crema en dos tomas aéreas de 2019. Huella de acceso probable. Fondo, caseta, distribución y aberturas estimados.',
  [[-18.382,-2.809,-21.394,2.512],[2.809,18.382,-21.394,2.512],[-2.345,2.345,-1.59,2.377],
   [-18.647,18.647,6.323,6.63],[-18.647,-18.41,2.074,6.531],[18.41,18.647,2.074,6.531]]),
 destino('salmon','Frente salmón de la 64C',coral,9.39,18.87,[-2.296,13.616],[-.071,2.219],volumen,
  'Paño salmón, cubierta y depósito detrás de la hilera en las dos fotos. Ubicación probable. Altura, acceso y zonas ocultas estimados.',
  [[-9.524,9.524,-21.022,2.508],[-9.897,9.897,6.155,6.425],
   [-9.897,-9.638,2.033,6.325],[9.638,9.897,2.033,6.325]])
]
