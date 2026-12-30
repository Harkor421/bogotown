// Carrera 48 en Villa Santos. Huella de © colaboradores de OpenStreetMap.
// El anuncio y la placa de C2 se contrastan en norte/villaGemelas48.md.
import {cota} from './terreno.js'

const {PI,sin,cos,atan2,hypot}=Math
const X=-3421.6,Z=-834.6,A=PI-atan2(7.1,14.7),C=cos(A),S=sin(A)
const lugar=(u,v)=>[X+C*u+S*v,Z-S*u+C*v]
const nivel=(u,v)=>cota(...lugar(u,v))-cota(X,Z)
const franja=(u,v,w,f)=>[...lugar(u-w/2,v-f/2),...lugar(u+w/2,v-f/2),...lugar(u+w/2,v+f/2),...lugar(u-w/2,v+f/2)]
const arena=0xcfb29c,cal=0xf6eee2,piedra=0xe8d5be,teja=0xc2643b,barro=0xb85843,
 hierro=0x292428,puerta=0x222833,cristal=0x68848d,guarda=0x865441,marmol=0xe7d7c4
const fuente='https://imnobi.com/propiedades/venta/casa/barranquilla/casa-4-habitaciones-villa-santos-barranquilla-52ad7569'

// Un hastial orientado a la calzada. Las dos aguas siguen perpendicularmente
// a la cumbrera de la cubierta principal.
function fronton(d,b,x,y,z,w,l,h){
 const [a,f]=lugar(x,z)
 d.orientar(a,f,A+PI/2)
 const t=y-nivel(x,z)
 d.tejado(-.202,t,0,l,h,w,arena,true)
 d.tejado(0,t+.19,0,l+.286,h+.114,w+.267,teja,true)
 d.tejado(-.174,t+.072,0,l,h+.118,w+.124,piedra,true)
 d.orientar(X,Z,A)
 for(const s of [-1,1]){
  d.viga(x+s*w*.51,y+.071,z+l*.5+.23,x,y+h+.083,z+l*.5+.23,.074,cal)
 }
 b(x,y-.057,z+l*.5+.187,.99*w,.145,.121,piedra)
}

// El montante semicircular de la puerta tiene arranques rectos.
function montante(d,x,y,z,an,alto,f,tono){
 d.superficie(x,y,z,'Montante curvo de la 48',T=>{
  const arco=new T.Shape(),r=an/2
  arco.moveTo(-r,0)
  arco.lineTo(r,0)
  arco.absarc(0,alto-r,r,0,PI,false)
  arco.closePath()
  return {geometria:new T.ExtrudeGeometry(arco,{depth:f,curveSegments:12,bevelEnabled:false})}
 },tono)
}

function porche(d,b,a,casa2){
 const x=a+6.678
 // El hueco de C2 queda abierto por dentro hasta el techo. El dintel
 // exterior queda por delante de la puerta y de su montante semicircular.
 for(const s of [-1,1]){
  const p=x+s*1.277
  b(p,1.647,10.448,.263,3.802,.303,arena)
  b(p,.092,10.448,.379,.592,.411,piedra)
  b(p,3.344,10.448,.432,.175,.454,cal)
  b(p,3.526,10.448,.54,.188,.538,piedra)
  if(d.detalle)b(p,.444,10.448,.384,.104,.422,cal)
 }
 d.dintel(x,3.929,10.455,2.713,1.162,.339,0,arena)
 d.dintel(x,3.881,10.671,2.481,1.163,.083,0,cal)
 b(x,4.499,9.382,2.801,.194,2.512,piedra)
 fronton(d,b,x,4.552,9.538,2.923,2.609,.599)
 b(x+1.336,2.043,9.3,.224,4.874,2.303,arena)
 b(x,1.161,8.43,1.922,2.723,.126,cal)
 for(const s of [-1,1])b(x+s*.898,1.182,8.477,.153,2.522,.115,cal)
 b(x,1.123,8.498,1.618,2.46,.096,puerta)
 b(x+.546,1.126,8.561,.43,2.304,.046,cristal)
 montante(d,x,2.304,8.298,1.914,1.575,.196,cal)
 montante(d,x,2.429,8.472,1.691,1.334,.064,puerta)
 montante(d,x,2.484,8.538,1.521,1.189,.022,cristal)
 b(x,-.416,9.625,2.746,.679,2.367,barro)
 b(x,-.513,10.987,2.12,.531,.358,barro)
 if(d.detalle){
  d.adoquin(x,9.604,2.733,2.403,0xb96247,-.065,true)
  d.adoquin(x,10.989,2.112,.357,0xb96247,-.238,true)
  b(x-.242,1.411,8.558,.899,1.549,.051,0x302e37)
  b(x-.242,.268,8.558,.895,.489,.051,0x302e37)
  b(x-.25,1.486,8.593,.034,.034,.026,0xc59c64)
  for(const y of [1.182,1.31,1.44])b(x+.242,y,8.588,.064,.078,.069,0xc99d61)
  b(x+.242,.992,8.62,.036,.322,.061,0xc99d61)
  b(x+.546,1.098,8.597,.442,.041,.046,puerta)
  d.tronco(x,4.383,9.462,.097,.097,.055,cal)
  if(casa2)d.panel(a+5.018,1.418,11.373,0,.346,.849,'villa-48-placa-c2',g=>{
   // La celda de 1024 por 128 se proyecta sobre una placa vertical.
   g.scale(1024/52,1)
   g.fillStyle='#262529'
   g.font='bold 22px sans-serif'
   g.textAlign='center'
   g.textBaseline='middle'
   for(const [j,t] of ['9','8','5','9','C2'].entries())g.fillText(t,26,17+23.5*j)
  })
 }
}

function frente(d,b,a,casa2){
 const x=a+2.612
 b(x,1.042,9.361,5.217,3.38,3.57,arena)
 b(x,2.642,10.673,5.481,.223,1.443,cal)
 b(x,2.767,10.676,5.589,.117,1.523,piedra)
 d.tejado(x,2.804,10.014,6.094,.797,3.603,teja)
 b(x,1.054,11.148,4.401,2.734,.102,0x846451)
 b(x,1.04,11.217,4.257,2.667,.074,casa2?0xe3ceb9:0xece0d0)
 for(const s of [-1,1]){
  b(x+s*2.401,1.1,11.217,.372,2.967,.295,arena)
  b(x+s*2.401,.042,11.247,.426,.801,.299,piedra)
  b(x+s*2.401,2.447,11.251,.461,.167,.299,cal)
 }
 b(x,4.234,8.882,5.231,2.835,2.28,arena)
 b(x,3.765,10.063,3.041,.289,.907,arena)
 b(x,5.764,9.468,5.469,.221,1.341,piedra)
 d.tejado(x,5.843,8.77,5.965,.72,3.327,teja)
 b(x,4.767,9.935,2.734,2.679,.806,arena)
 fronton(d,b,x,6.041,9.216,2.983,2.542,.798)
 d.ventanaArco(x,4.706,10.325,2.016,1.611,.158,cal)
 d.ventanaArco(x,4.68,10.399,1.857,1.424,.14,hierro)
 d.ventanaArco(x,4.66,10.493,1.704,1.234,.059,0x96a8ae)
 b(x,3.95,10.499,2.612,.107,.349,piedra)
 b(x,4.628,10.541,.051,1.291,.059,hierro)
 for(const s of [-1,1]){
  const u=x+s*1.874
  b(u,4.628,10.036,.678,1.526,.125,cal)
  b(u,4.628,10.103,.548,1.372,.056,hierro)
  b(u,4.628,10.139,.427,1.265,.032,0x97a8ae)
  b(u,4.675,10.161,.457,.044,.03,hierro)
  if(d.detalle)for(let i=0;i<4;i++)b(x+s*2.387,3.811+i*.531,10.106,.259,.263,.217,piedra)
 }
 if(d.detalle){
  b(x,5.616,10.412,.204,.314,.151,piedra)
  for(let j=0;j<15;j++)b(x,-.176+.17*j,11.261,4.291,.013,.014,0xc9b199)
  const u=x-2.393
  b(u,1.842,11.4,.117,.458,.172,hierro)
  b(u,1.854,11.455,.169,.237,.119,cal)
 }
 porche(d,b,a,casa2)
}

function acera(d,b){
 const v=17.818
 for(const a of [-8.16,0]){
  d.adoquin(a+3.986,14.491,7.912,6.597,barro,undefined,true)
  d.adoquin(a+3.956,19.129,7.912,2.617,0xc06749,undefined,true)
  const piezas=a?[[2.482,4.838,true],[5.799,1.56,false],[7.374,1.432,false]]:
   [[2.566,5.049,true],[6.018,1.689,false],[7.827,1.729,false]]
  for(const [u,w,garage] of piezas){
   const x=a+u,y=nivel(x,v)+.062
   for(const s of [-1,1])b(x+s*(w*.5-.029),y+1.1,v,.064,2.2,.075,cal)
   for(const h of [.067,2.08,2.166])b(x,y+h,v,w,.061,.073,cal)
   if(garage){
    b(x,y+1.833,v,w,.046,.073,cal)
    if(d.detalle)for(const s of [-1,1])d.verja(x+s*w*.249,y+1.083,v,w*.463,2.134,.04,0,cal)
    else for(let i=0;i<13;i++)b(x+w*((i+.5)/13-.5),y+1.09,v,.056,2.149,.06,cal)
   }else{
    if(d.detalle)for(const h of [.534,1.571])d.perfiles(x,y+h,v,w,.972,.035,8,true,cal)
    else for(let i=0;i<6;i++)b(x,y+.369+i*.302,v,w,.046,.059,cal)
   }
  }
 }
 for(const s of [-1,1]){
  b(s<0?-8.107:8.642,.501,14.464,.118,2.233,6.758,cal)
  b(s<0?-8.107:8.642,1.659,14.496,.153,.109,6.783,piedra)
 }
 b(7.767,-.369,14.016,1.641,.411,5.624,cal)
 b(7.783,-.158,14.016,1.476,.056,5.552,0x544e31)
 for(let i=0;i<8;i++)d.mata(7.414,-.102,11.645+.68*i,1.377+.351*cos(i),2*i,i%2?0x48733a:0x608542)
 const y=nivel(7.172,19.448)
 b(7.172,y+.049,19.448,2.107,.154,2.544,piedra)
 b(7.172,y+.146,19.448,1.977,.047,2.415,0x6a813a)
 const [x,z]=lugar(7.172,19.448)
 d.orientar(x,z,A)
 d.arbol(0,0,5.626,'palma')
 d.orientar(X,Z,A)
 const h=nivel(-.698,14.764)
 d.tronco(-.698,h+1.064,14.764,.123,.067,2.259,0x665038)
 b(-.698,h+.088,14.764,1.013,.322,1.152,cal)
 for(let i=0;i<7;i++){
  const r=.528-i*.047
  d.esfera(-.698+.05*sin(4*i),h+.967+i*.637,14.764,r,.869,r,i%2?0x364e30:0x2d492c)
 }
}

function patio(d,b){
 // La corredera queda a la izquierda al mirar desde la sala (foto 9).
 // Mirando desde el patio, el saliente tapa la parte superior del mesón.
 b(2.324,.125,-8.922,4.574,.582,4.158,barro)
 d.adoquin(2.324,-8.922,4.562,4.157,0xb86246,.424,true)
 b(2.324,1.863,-10.932,4.574,3.437,.202,cal)
 b(.126,1.764,-9.033,.2,3.495,3.979,cal)
 b(2.274,1.612,-6.929,3.978,2.812,.177,cal)
 b(2.274,1.638,-7.034,3.551,2.353,.096,cristal)
 b(2.274,2.974,-7.166,4.618,.191,.792,piedra)
 d.tejado(2.274,3.066,-6.907,4.838,.337,1.474,teja)
 d.ventanaArco(2.225,4.431,-6.911,1.57,1.556,.167,cal,PI)
 d.ventanaArco(2.225,4.419,-7.042,1.459,1.419,.131,0x899da4,PI)
 d.tronco(4.315,4.371,-7.913,1.177,1.177,2.969,cal)
 d.tronco(4.315,2.975,-7.913,1.201,1.201,.11,piedra)
 b(4.326,4.346,-7.39,2.131,2.984,1.161,cal)
 b(4.451,1.564,-9.723,.167,2.294,1.501,cal)
 b(4.359,1.518,-9.723,.087,2.181,1.373,cristal)
 b(4.285,1.504,-9.43,.057,2.166,.047,cal)
 b(4.45,2.425,-8.052,.131,.326,.711,cal)
 b(4.392,2.425,-8.052,.095,.271,.633,cristal)
 b(4.094,.861,-7.873,.802,.935,1.321,0xb09d8b)
 b(4.073,1.352,-7.934,.882,.115,1.521,0x514539)
 if(!d.detalle)return
 b(3.666,.923,-8.184,.083,.568,.566,hierro)
 b(3.591,1.137,-8.184,.058,.051,.503,piedra)
 b(3.619,1.121,-7.55,.033,.041,.488,0x574635)
 b(3.542,.584,-10.646,1.585,.322,.381,barro)
 for(let i=0;i<6;i++)b(4.289,.697+.36*i,-9.236,.044,.029,.387,cal)
 b(4.325,2.429,-8.052,.049,.295,.03,cal)
 for(const u of [.574,1.31,1.994,2.989,3.977])b(u,1.652,-7.12,.053,2.392,.054,cal)
 for(let i=0;i<14;i++)b(2.274,.536+i*.166,-7.118,3.476,.02,.041,cal)
 for(let i=0;i<5;i++)b(2.225,3.911+i*.216,-7.16,1.526,.018,.038,cal)
 b(2.183,.439,-9.097,.197,.026,.197,0x4d4841)
 // Rosetón de baldosas y toma del desagüe.
 b(2.285,.438,-7.727,.945,.024,.925,piedra)
 const rueda=(x,z,r,y,c)=>d.tronco(x,y,z,r,r,.009,c)
 rueda(2.285,-7.727,.454,.457,0x875f44)
 rueda(2.285,-7.727,.418,.466,arena)
 for(let j=0;j<8;j++)rueda(2.285+cos(j*PI/4)*.274,-7.727+sin(j*PI/4)*.274,.081,.476,j%2?0x995640:0x776543)
 rueda(2.285,-7.727,.124,.481,piedra)
}

// Un solo paño de forja. La baranda asciende con los peldaños,
// rodea el hueco y regresa por la galería del piso alto.
const borde=t=>6.456+.362*sin(PI*t)
function forja(T,detalle){
 const xyz=[],rgb=[],indices=[]
 function tubo(puntos,radio,c,n=5){
  const color=new T.Color(c)
  let eje
  const p=puntos.map(q=>new T.Vector3(...q))
  for(let i=0;i<p.length;i++){
   const dir=p[Math.min(i+1,p.length-1)].clone().sub(p[Math.max(i-1,0)]).normalize()
   eje??=new T.Vector3(0,Math.abs(dir.y)<.92?1:0,Math.abs(dir.y)<.92?0:1)
   eje.addScaledVector(dir,-eje.dot(dir)).normalize()
   const normal=new T.Vector3().crossVectors(dir,eje)
   const base=xyz.length/3
   for(let j=0;j<n;j++){
    const a=j*2*PI/n
    const v=p[i].clone().addScaledVector(eje,radio*cos(a)).addScaledVector(normal,radio*sin(a))
    xyz.push(v.x,v.y,v.z)
    rgb.push(color.r,color.g,color.b)
    if(i){
     const m=base+j,k=base+(j+1)%n
     indices.push(m-n,k-n,m,k-n,k,m)
    }
   }
  }
 }
 function tramo(p,n){
  const perfil=(y,r,c,k)=>tubo(Array.from({length:n*3+1},(_,i)=>p(i/(n*3),y)),r,c,k)
  perfil(.966,.038,0x643628,8)
  perfil(.903,.018,hierro)
  perfil(.097,.015,hierro)
  for(let j=0;j<=n;j++){
   const t=(s,y)=>p((j+s)/n,y)
   if(j<n||n===2)tubo([t(0,-.155),t(0,.94)],j%3?.014:.024,hierro)
   if(j===n||!detalle)continue
   // El dibujo de cada paño repite una ese y dos volutas enfrentadas.
   tubo([t(.217,.097),t(.217,.902)],.012,hierro)
   tubo([t(.217,.314),t(.087,.434),t(.217,.558),t(.357,.434),t(.217,.314)],.012,hierro)
   for(const signo of [-1,1]){
    const trazo=[]
    for(let i=0;i<=13;i++){
     const k=i/13,r=.357-.268*k,a=2.44+k*PI*1.802
     const u=.609+r*sin(a),v=.702+.552*r*cos(a)
     trazo.push(t(signo>0?u:1.208-u,signo>0?v:.998-v))
    }
    tubo(trazo,.012,hierro,4)
   }
   tubo([t(1,.778),t(.924,.681),t(.838,.552),t(.708,.517),t(.493,.474),t(.366,.446),t(.217,.314)],.013,hierro)
  }
 }
 tramo((t,y)=>[borde(t),.061+3.034*t+y,4.626-5.083*t],10)
 tramo((t,y)=>[5.768+.688*cos(PI*t),3.095+y,-.457-.688*sin(PI*t)],4)
 tramo((t,y)=>[5.08,3.095+y,-.457+4.213*t],8)
 tramo((t,y)=>[5.08-1.47*t,3.095+y,3.756],2)
 const geometria=new T.BufferGeometry()
 geometria.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
 geometria.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
 geometria.setIndex(indices)
 geometria.computeVertexNormals()
 return {geometria,coloresPropios:true}
}

function escalera(d,b){
 const piso=0xf2e7d9
 // Descansillo, armario de dos hojas y pasillo delante de la baranda.
 b(5.758,-.297,.726,4.442,.464,15.186,marmol)
 b(5.753,5.781,.743,4.465,.215,15.216,cal)
 b(4.25,3.001,1.265,1.764,.188,5.237,piso)
 b(5.709,2.975,-4.062,4.587,.241,5.564,piso)
 b(4.456,3.002,6.032,1.798,.184,4.538,piso)
 b(6.774,2.728,-6.623,2.346,6.148,.274,cal)
 b(4.478,2.704,-6.633,2.631,6.134,.291,piedra)
 b(4.991,4.084,-6.446,1.064,2.251,.085,guarda)
 b(3.459,2.739,.808,.235,5.995,15.034,cal)
 for(const [u,w] of [[4.121,1.323],[7.961,.162]])b(u,4.35,3.799,w,2.598,.124,cal)
 b(4.193,4.123,3.721,.876,2.187,.112,0x70503d)
 b(3.633,4.194,-1.631,.166,2.226,1.059,0x805944)
 b(4.423,1.376,6.32,1.75,3.2,4.182,arena)
 b(6.666,2.553,8.167,2.828,5.958,.245,cal)
 b(6.686,1.135,8.034,1.331,2.423,.07,puerta)
 b(6.603,1.107,7.984,.846,2.145,.069,0x2a292b)
 b(7.149,1.142,7.966,.077,.255,.092,0xbf9864)
 b(6.724,2.41,8.005,1.493,.147,.108,piedra)
 for(let j=0;j<18;j++){
  const y=-.065+3.16*(j+1)/18,v=4.784-5.371*(j+.5)/18
  const u=borde((j+.5)/18)-.081,w=7.97-u
  b(u+w/2,y-.319,v,w,.627,.3,marmol)
  if(d.detalle)b(u+w/2,y-.016,v+.021,w+.051,.032,.332,piso)
 }
 // El borde exterior del descanso sigue el giro de la forja.
 for(let i=0;i<16;i++){
  const x=5.01+(i+.5)*.093,dz=Math.sqrt(Math.max(0,.623**2-(x-5.768)**2))
  b(x,2.995,-.89-dz*.5,.094,.199,.867-dz,marmol)
 }
 b(7.178,2.98,-.933,1.577,.226,.764,piso)
 d.superficie(0,0,0,'Escalera curva · hierro y pasamanos',T=>forja(T,d.detalle))
 if(!d.detalle)return
 for(const v of [.217,1.223]){
  b(3.658,4.155,v,.161,2.164,.974,0xcac5b9)
  b(3.718,4.155,v,.127,2.113,.919,cal)
  for(let i=0;i<19;i++)b(3.801,4.309+.043*i,v,.033,.026,.757,0xdedbd1)
 }
 for(let i=0;i<11;i++){
  b(4.353,3.097,-2.896+i*.919,1.26,.005,.008,0xc0ae9d)
  b(6.61,-.062,-1.923+i*.916,2.624,.005,.008,0xbba892)
 }
 for(const x of [5.921,6.833])b(x,-.062,2.793,.008,.005,10.159,0xbba892)
 b(7.779,1.337,6.282,.123,1.563,2.295,piedra)
 b(7.705,1.337,6.282,.041,1.437,2.186,0x9fa8a2)
 b(7.892,.025,1.633,.071,.183,12.685,arena)
 b(5.33,.029,6.183,.051,.191,3.943,piedra)
 b(3.634,3.168,-.592,.071,.147,12.091,arena)
 d.tronco(7.422,.157,7.489,.219,.168,.396,piedra)
 d.mata(7.422,.375,7.489,.643,1,0x4a7136)
 for(let j=0;j<6;j++){
  d.tronco(4.305,5.669,-4.181+j*1.78,.087,.087,.018,0xfffce4)
  b(5.912,5.649,-2.226+.069*j,.454,.041,.046,0xd3d0c8)
 }
}

function gemelas(d){
 const b=(x,y,z,w,h,l,c,a=0)=>d.caja(x,y,z,w,h,l,a,c)
 d.orientar(X,Z,A)
 // La izquierda sólo deja ver la mitad derecha de su frente en la toma.
 b(-4.013,2.397,-1.299,8.034,6.602,19.484,0xdbc3ab)
 b(1.747,2.406,.819,3.462,6.588,15.246,0xadabb0)
 b(6.282,2.407,-8.746,3.554,6.59,4.593,arena)
 b(7.956,2.506,.667,.208,6.514,15.577,cal)
 b(6.681,2.724,8.355,2.801,5.892,.115,arena)
 b(6.691,4.992,8.263,2.776,1.459,.289,arena)
 b(6.72,2.364,-6.682,2.595,6.827,.448,0x9b9da4)
 b(-4.047,5.685,-1.267,8.378,.153,19.672,cal)
 b(1.779,5.697,.682,3.564,.161,15.587,cal)
 b(5.923,5.69,.689,4.781,.158,15.708,cal)
 d.tejado(-.01,5.787,-.85,16.755,1.22,12.336,teja)
 d.tejado(-.01,5.771,5.541,16.851,1.49,6.621,teja)
 d.tejado(-4.047,5.787,-8.076,8.388,.807,6.259,teja)
 d.tejado(6.228,5.787,-8.076,4.104,.707,6.257,teja)
 for(const y of [1.796,4.411]){
  b(6.161,y,-11.09,1.696,1.452,.143,cal)
  b(6.161,y,-11.204,1.522,1.318,.098,cristal)
 }
 for(const x of [-6.884,-4.127,-1.647])for(const y of [1.865,4.405]){
  b(x,y,-11.074,1.694,1.533,.141,piedra)
  b(x,y,-11.165,1.516,1.319,.075,cristal)
  if(d.detalle)b(x,y,-11.223,.054,1.359,.041,cal)
 }
 frente(d,b,-8.16,false)
 frente(d,b,0,true)
 acera(d,b)
 escalera(d,b)
 patio(d,b)
 d.orientar()
}
function vista(vista,nombre,u,y,v,t,k,inclinacion,campo,encuadre){
 const [x,z]=lugar(u,v),[m,n]=lugar(t,k)
 return {vista,nombre,origen:[X,Z],ojo:[x,y,z],rumbo:atan2(m-x,z-n),inclinacion,campo,encuadre}
}

const [x,z]=lugar(-.253,25.276),[m,n]=lugar(1.497,10.453)
export const villaGemelas48=[{
 id:'villa-48-gemelas',n:'Las dos casas de la 48',dir:'Carrera 48 #98-59 · C2',
 fuente,alcance:'Fachada, portón y escalera de la casa 2. Casa contigua parcialmente visible, posición y patio estimados.',
 x,z,a:atan2(m-x,z-n),elevacion:-.118,radio:135,ocultar:[[X,Z]],alturaJuego:7.261,pisosJuego:2,
 edificio:{x:X,z:Z,h:7.261,ancho:16.319,encuadre:.611,nombre:'Las dos casas de la 48'},
 solidos:[franja(.259,17.818,16.789,.161),franja(8.642,14.467,.185,6.714),franja(-8.107,14.467,.185,6.714)],
 altosSolidos:[2.247,2.233,2.233],alto:2.247,
 perspectivas:[
  vista('porton','Casa 2 desde la 48',1.212,1.641,26.412,6.319,11.014,.08,54.884,.672),
  vista('placa','Placa y arco de la entrada',5.038,1.337,14.136,6.244,9.873,-.114,63,.746),
  vista('zaguan','Puerta y montante',6.361,1.144,11.416,6.669,8.386,-.143,77,.427),
  vista('entrada','Desde el recibidor',5.789,1.553,2.005,7.014,8.031,.036,67,.487),
  vista('peldanos','El primer tramo desde el zaguán',6.327,1.485,7.216,6.388,2.681,-.195,68,.635),
  vista('escalera','Desde el descanso alto',6.782,4.472,-2.843,6.433,1.814,.261,64,.576),
  vista('galeria','El pasamanos de la galería',4.413,4.516,3.542,5.526,-.563,.218,63,.628),
  vista('patio','El patio y la corredera',2.782,1.953,-10.588,2.309,-7.045,-.109,79,.592),
  vista('cocina','Del patio hacia la cocina',.719,1.803,-7.378,3.501,-9.575,.112,64,.847)
 ],dibujar:gemelas
}]
