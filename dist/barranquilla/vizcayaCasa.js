// La SAE ubica la vivienda en Vizcaya sin plano que identifique la parcela.
// Se usa la misma planta de muestra que el patio en conjuntos99.
const {sin,cos,PI}=Math
const piso=.573
const yeso=0xefe7da,marfil=0xfff4df,haya=0xd4af84,acero=0xbec0bd,oscuro=0x373839
export function fotosCasa14(p){
 const [x,z,a,w,f]=p
 function foto(vista,nombre,u,h,t,rumbo,inclinacion,focal){
  const v=t-f*.5
  return {vista,nombre,origen:[x,z],ojo:[x+u*cos(a)+v*sin(a),piso+h,z-u*sin(a)+v*cos(a)],
   rumbo:rumbo-a,inclinacion,campo:360/PI*Math.atan(288/focal),encuadre:384/focal}
 }
 return [
  foto('cocina','Arco de la cocina hacia la galería',-1.48136,1.66496,3.49761,-.67938,.22641,658.97258),
  foto('sala','Columna entre los dos niveles de la sala',5.28249,1.81985,6.46014,-.7867,.20654,531.48785),
  foto('labores','Lavadero junto a la ventana alta',-4.31143,1.34545,1.61516,-.76405,.29884,567.8028)
 ]
}

export function casa14(d,v,estuco){
 // Un solo molde para las piezas opacas del interior. El vidrio,
 // los acabados especiales y los objetos curvos se dibujan aparte.
 const piezas=[]
 const b=(x,y,z,w,h,f,c,acabado)=>{
  if(acabado)d.caja(x,y+piso,z-v,w,h,f,0,c,acabado)
  else piezas.push([x,y,z,w,h,f,c])
 }
 const juntar=()=>d.planta('vizcaya-tres-ambientes',0,piso,-v,0,1,emitir=>{
  for(const args of piezas)emitir(...args)
 })
 const t=(x,y,z,r,R,h,c)=>d.tronco(x,y+piso,z-v,r,R,h,c)
 const l=(x,y,z,X,Y,Z,r,c)=>d.viga(x,y+piso,z-v,X,Y+piso,Z-v,r,c)
 // La losa sigue la cota del patio. Cierres de la franja de fondo.
 b(0,-.692,3.24,13.44,1.384,6.48,0xd6bea1)
 b(0,2.835,3.24,13.44,.09,6.48,marfil)
 b(0,1.39,6.526,13.44,2.81,.096,estuco)
 for(const k of [-1,1])b(k*6.612,1.36,3.24,.21,2.89,6.48,estuco)
 // Tres lienzos y dos vanos distintos. La cocina comparte su carpintería
 // con el patio, con arco independiente del mirador del salón.
 for(const [a,c] of [[-6.7,-3.516],[-2.077,.262],[2.326,6.7]])b((a+c)/2,1.36,.05,c-a,2.88,.1,estuco)
 b(-2.796,.493,.05,1.44,.987,.1,estuco)
 b(-2.796,2.438,.05,1.44,.733,.1,estuco)
 b(1.294,2.46,.05,2.068,.7,.1,estuco)
 b(-4.023,1.39,1.29,.188,2.78,2.58,yeso)
 b(-.72,1.39,3.24,.148,2.78,6.48,yeso)
 // División con la zona de ropas. Acceso al fondo de la mesada.
 b(-4.023,1.39,4.944,.188,2.78,3.054,yeso)
 b(-4.023,2.50,3,.188,.59,.85,yeso)
 const m=-2.796
 d.cristalClaro(m,piso+1.455,-v+.032,1.444,.906,.022,0xabcfd4)
 for(let i=0;i<4;i++)b(m+(i-1.5)*.477,1.452,.082,.036,.858,.065,marfil)
 for(const y of [1.032,1.454,1.871])b(m,y,.082,1.471,.037,.059,marfil)
 b(m,1.016,.061,1.59,.061,.327,marfil)
 // Tímpano del arco rebajado, tres radios y junta de yeso.
 for(let i=-6;i<=6;i++){
  const x=.111*i,y=2.069-.197*(x/.719)**2
  b(m+x,(y+2.09)/2,.046,.112,2.09-y,.1,estuco)
  b(m+x,(y+1.873)/2,.024,.111,y-1.873,.019,0xc4d9da)
  if(i<6)l(m+x,y,.093,m+x+.111,2.069-.197*((x+.111)/.719)**2,.093,.017,marfil)
 }
 for(let i=-1;i<=1;i++)l(m,1.859,.091,m+.346*i,2.062-.045*i*i,.091,.014,marfil)
 for(const i of [-1,1])b(m+i*.731,1.455,.013,.05,.918,.154,marfil)
 // Baldosas, corredera y velo de la sala.
 b(1.29,1.085,.024,2.06,2.154,.05,0xeed7af)
 b(1.17,2.197,.172,2.048,.042,.055,oscuro)
 b(-6.495,1.848,.64,.03,.877,.863,0xbad5d4)
 for(let i=0;i<2;i++)b(-6.462,1.545,.39+i*.426,.02,.174,.375,i?0x97ab58:0xa9b269)
 for(let i=0;i<=2;i++)b(-6.446,1.85,.213+i*.427,.06,.891,.031,marfil)
 for(const y of [1.434,2.272])b(-6.442,y,.638,.066,.038,.92,marfil)
 // Doble mesón en L y lavaplatos. Los dos huecos se forman con tiras
 // de granito. El agua y las esquinas de acero quedan bajo el canto.
 const piedra=0x827764
 b(-2.377,.488,.388,2.84,.767,.523,haya)
 b(-3.615,.491,1.489,.538,.771,1.674,0xc9a170)
 b(-3.617,.889,1.21,.636,.055,2.226,piedra,'lavado')
 b(-2.108,.889,.153,2.386,.055,.114,piedra,'lavado')
 b(-2.108,.889,.628,2.386,.055,.124,piedra,'lavado')
 for(const [x,w] of [[-3.239,.126],[-2.685,.053],[-1.532,1.23]])b(x,.889,.388,w,.055,.36,piedra,'lavado')
 for(const x of [-2.929,-2.431]){
  b(x,.848,.39,.467,.045,.352,0x54544d)
  for(const s of [-1,1]){
   b(x+s*.234,.916,.392,.02,.013,.376,acero)
   b(x,.918,.392+s*.179,.484,.015,.022,acero)
  }
 }
 b(-2.753,.976,.136,1.612,.118,.071,piedra)
 l(-2.679,.927,.169,-2.679,1.231,.169,.012,acero)
 for(let j=0;j<10;j++){
  const u=j*PI/10,U=u+PI/10
  l(-2.679,1.231+.112*sin(u),.281-.112*cos(u),-2.679,1.231+.112*sin(U),.281-.112*cos(U),.012,acero)
 }
 for(let i=0;i<5;i++){
  const x=-3.076+i*.469
  b(x,.417,.652,.459,.564,.025,haya,'chapa')
  b(x+.187,.507,.687,.014,.17,.019,acero)
  b(x,.784,.651,.459,.135,.03,0xc99e6c)
  t(x,.056,.594,.014,.014,.119,acero)
 }
 b(-3.337,.291,1.398,.026,.377,.913,0x302823)
 b(-3.337,.698,1.398,.026,.412,.914,haya,'chapa')
 for(const y of [.383,.8])b(-3.311,y,1.399,.032,.014,.43,acero)
 for(let i=0;i<5;i++){
  const y=.183+i*.15
  b(-3.331,y,2.089,.039,.139,.443,haya,'chapa')
  b(-3.297,y+.029,2.089,.037,.014,.278,acero)
 }
 b(-3.338,.497,.799,.025,.776,.276,haya,'chapa')
 b(-3.308,.691,.76,.025,.155,.018,acero)
 b(-3.64,.932,1.399,.474,.029,.897,acero)
 for(const u of [-1,1])for(const w of [-1,1]){
  const x=-3.645+u*.102,z=1.405+w*.239
  t(x,.961,z,.076,.076,.028,oscuro)
  t(x,.977,z,.052,.052,.009,0x171918)
  for(let i=0;i<2;i++)b(x,.991,z,i?.184:.017,.018,i?.015:.192,0x24221d)
 }
 for(let i=-2;i<=2;i++)t(-3.438,.959,1.397+i*.097,.028,.027,.033,oscuro)
 b(-3.617,1.653,1.397,.539,.021,.898,0x687170)
 b(-3.646,1.704,1.407,.49,.08,.583,acero)
 b(-3.751,1.978,1.399,.308,.489,.312,0xa5a9a4)
 b(-3.746,2.259,1.273,.418,.053,2.334,haya,'chapa')
 b(-3.75,1.879,.524,.324,.716,.813,0xb68e68)
 for(const z of [.376,.725]){
  b(-3.569,1.88,z,.029,.706,.343,haya,'chapa')
  b(-3.534,1.877,z<.5?z+.131:z-.131,.021,.183,.016,acero)
 }
 for(let j=0;j<7;j++){
  const z=.207+j*.317
  l(-3.902,1.306,z,-3.902,1.464,z+.158,.005,0xc5ac91)
  l(-3.902,1.306,z+.316,-3.902,1.464,z+.158,.005,0xc5ac91)
  l(-3.902,1.622,z,-3.902,1.464,z+.158,.005,0xc5ac91)
  l(-3.902,1.622,z+.316,-3.902,1.464,z+.158,.005,0xc5ac91)
 }
 b(-3.615,1.16,2.434,.635,2.321,.166,0xdac7aa)
 b(-3.58,1.955,2.331,.042,.227,.022,acero)
 // La columna arranca en la sala, al borde del escalón de mármol.
 const x=2.339,z=4.256
 b(4.548,.077,2.178,4.338,.154,4.156,0xd0b799)
 b(4.548,.156,2.178,4.379,.031,4.177,0xf1ddbc)
 b(4.542,.174,2.018,3.908,.008,3.729,0xe8ceb0)
 b(4.601,.181,1.946,2.594,.009,2.779,0xffefcc)
 t(x,1.369,z,.165,.165,2.735,yeso)
 for(const [r,y,h,c] of [[.188,.049,.094,0xc8af92],[.192,.111,.044,marfil],[.179,.168,.061,yeso],[.176,2.625,.048,marfil],[.199,2.674,.044,yeso],[.224,2.729,.061,marfil],[.245,2.776,.034,yeso]])t(x,y,z,r,r,h,c)
 for(const u of [.943,4.665]){
  b(-.592,1.39,u,.152,2.782,.33,yeso)
  b(-.579,.048,u,.198,.096,.374,0xb0987e)
 }
 b(-.638,.057,3.214,.058,.105,6.366,0xc4a785)
 b(5.604,1.39,4.63,2.106,2.79,.273,yeso)
 b(5.119,.767,4.783,.861,.686,.036,0xa79985)
 b(4.677,1.788,4.781,.082,.13,.036,0x877e71)
 b(4.677,1.788,4.805,.051,.084,.024,oscuro)
 for(const u of [2.708,5.617]){
  b(-.552,.366,u,.037,.077,.121,0x896d52)
  for(const o of [-.028,.028])b(-.531,.366,u+o,.01,.041,.027,oscuro)
 }
 for(const u of [-.47,2.314,5.22])b(u,2.676,3.25,.36,.232,6.412,yeso)
 for(const u of [.294,4.299,6.217])b(2.655,2.676,u,6.48,.225,.34,yeso)
 if(d.detalle){
  for(let i=0;i<22;i++){
   const a=i*PI/11
   t(x+.16*cos(a),1.402,z+.16*sin(a),.015,.016,2.418,0xfaf3e4)
  }
  for(let i=0;i<23;i++){
   const u=.269+i*.082
   b(u,1.09,.147+.013*cos(i*PI),.083,2.167,.038,[0xc7a787,0xae9070,0xbc9d7a,0xe1c9ab][i%4])
   b(u,1.986,.187,.081,.358,.021,0x93704c)
   b(u,.099,.187,.081,.192,.024,0x8e7353)
  }
  for(const u of [-.276,2.117,2.51,5.024]){
   b(u,2.68,2.294,.041,.124,3.678,0xbfae96)
   b(u,2.618,2.294,.081,.052,3.757,marfil)
  }
  for(const u of [.484,4.11]){
   b(2.371,2.69,u,5.317,.126,.044,0xb7a087)
   b(2.371,2.61,u,5.355,.068,.052,marfil)
  }
  for(const u of [1.1,3.55])t(u,2.551,4.276,.067,.067,.031,0x968975)
  for(let j=0;j<18;j++)b(5.119,.481+j*.033,4.805,.796,.016,.025,0x746b60)
  for(let i=1;i<=8;i++)b(.89,.002,.742*i,3.054,.007,.006,0xc5aa85)
  for(let i=0;i<3;i++)b(.193+i*.739,.003,3.253,.006,.006,6.312,0xc3aa82)
 }
 // Lavadero de obra con la abertura retranqueada y la cenefa común.
 b(-6.113,.383,.375,.78,.765,.538,0xbc9d80)
 b(-6.113,.747,.38,.785,.047,.541,0x82725e)
 for(const s of [-1,1]){
  b(-6.113+s*.355,.779,.377,.076,.081,.558,marfil)
  b(-6.113,.779,.377+s*.237,.78,.081,.084,marfil)
 }
 b(-6.197,.346,.657,.423,.592,.025,0xdbbe98)
 t(-6.195,.468,.678,.018,.02,.046,oscuro)
 l(-6.386,1.048,.128,-6.386,1.048,.26,.017,acero)
 l(-6.386,1.048,.26,-6.386,.995,.26,.017,acero)
 t(-6.363,.225,.868,.164,.164,.448,0xbb872b)
 t(-6.363,.452,.868,.166,.166,.022,oscuro)
 b(-4.926,.728,.131,.386,.234,.041,marfil)
 b(-4.926,.728,.152,.331,.194,.032,0xb29170)
 for(const x of [-4.99,-4.88])l(x,.714,.151,x,.715,.21,.021,marfil)
 b(-3.918,1.087,1.281,.016,.357,2.338,0xe4cdb1)
 b(-6.503,.582,1.474,.019,1.164,2.777,0xd4b99c)
 b(-5.316,.574,.108,2.37,1.148,.012,0xd4b99c)
 for(const [a,h,c] of [[0,.102,0x826550],[.066,.023,marfil],[-.068,.024,marfil]]){
  b(-5.308,1.104+a,.123,2.386,h,.026,c)
  b(-6.486,1.104+a,1.477,.022,h,2.781,c)
  b(-3.902,1.212+a,1.267,.017,h,2.326,c)
 }
 t(-6.103,.834,.342,.107,.107,.156,0x25635c)
 t(-6.103,.907,.342,.115,.115,.019,oscuro)
 for(let j=-3;j<=3;j++)b(-6.108,.951,.351+j*.026,.298,.077,.026,j%2?0x2a281f:0x39322d)
 l(-5.66,1.194,.15,-5.561,1.203,.419,.009,oscuro)
 l(-5.559,1.2,.421,-5.37,1.057,.293,.009,oscuro)
 l(-5.369,1.057,.292,-5.22,1.178,.146,.009,oscuro)
 for(const x of [-5.606,-5.382,-5.151])l(x,1.198,.123,x,1.198,.218,.029,acero)
 if(!d.detalle)return juntar()
 for(let j=1;j<7;j++){
  b(-5.314,j*.151,.116,2.382,.006,.009,0xe3cfba)
  b(-6.49,j*.151,1.36,.012,.006,2.6,0xe3cfba)
  b(-5.718,j*.148,.379,.012,.006,.538,0xdac6ab)
 }
 for(let j=0;j<15;j++){
  b(-6.39+j*.152,.556,.116,.005,.964,.008,0xe5d1bb)
  b(-6.491,.563,.13+j*.152,.012,.96,.005,0xefdcc4)
 }
 for(let j=1;j<7;j++)b(-5.303,.002,.407*j,2.496,.009,.009,0xbdac94)

 for(let i=0;i<22;i++){
  const x=-6.436+i*.106,z=.123+i*.106,a=i%2?.038:-.038
  l(x,1.104+a,.142,x+.106,1.104-a,.142,.008,0xdec497)
  l(-6.47,1.104+a,z,-6.47,1.104-a,z+.106,.008,0xdec497)
  l(-3.891,1.212+a,z,-3.891,1.212-a,z+.106,.008,0xdec497)
 }
 juntar()
}
