import {penthouse} from './villaTerrazaSunset.js'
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

// El piso que mira a los dos patios interrumpe el molde opaco para
// dejar la corredera abierta y una sala con salida al balcón.
function sala49C(d,b,u,v,k){
 const y=terraza+8*3.05
 const cristal=(x,h,z,w,l,t)=>d.cristalClaro(u+z,y+h,v-x*k,w*k,l,.036,t,PI/2)
 const aluminioClaro=0xc7cece,rodapie=0xbbb8ac
 const c=(x,h,z,w,l,f,t)=>b(x,y+h,z,w,l,f,t)
 // El cuerpo común vuelve por debajo de la losa, sobre el cielo raso,
 // a la derecha del salón y detrás de la puerta azul.
 b(0,(5.032+y)*.5,-6.036,22.837,y-5.032,8.152,blanco)
 b(0,(y+3.05+39.3)*.5,-6.036,22.837,39.3-y-3.05,8.152,blanco)
 c(4.198,1.525,-6.036,14.443,3.05,8.152,blanco)
 c(-7.216,1.525,-2.926,8.403,3.05,1.932,hueso)
 c(-7.35,.058,-7.922,8.431,.129,8.104,hueso)
 c(-7.35,2.982,-7.922,8.431,.151,8.104,blanco)
 c(-7.325,.149,-7.913,8.418,.055,8.083,0xdad6cb)
 c(-11.405,1.519,-7.87,.238,3.046,8.027,blanco)
 c(-7.811,1.526,-11.039,.343,3.048,1.846,blanco)
 c(-3.634,1.518,-11.043,1.171,3.044,1.864,blanco)
 // El antepecho y el dintel de la ventana no se prolongan por el vano.
 c(-9.609,.291,-11.829,3.523,.248,.206,hueso)
 c(-9.609,2.807,-11.829,3.523,.238,.206,hueso)
 for(let j=0;j<5;j++)c(-11.255+j*.828,1.551,-11.814,.058,2.37,.081,aluminio)
 c(-9.602,1.238,-11.804,3.373,.091,.088,aluminio)
 cristal(-9.606,1.546,-11.813,3.247,2.33,0xb9dce5)
 // Baranda continua y puertas correderas de dos hojas.
 c(-5.923,.322,-11.879,3.424,.298,.183,hueso)
 c(-5.927,1.275,-11.889,3.467,.064,.097,aluminio)
 c(-5.907,.844,-11.872,.049,.878,.061,aluminio)
 cristal(-5.92,.846,-11.894,3.421,.824,0x67a0a2)
 c(-5.903,2.848,-10.131,3.582,.178,.237,hueso)
 for(const h of [.188,2.747])c(-5.923,h,-10.082,3.417,.057,.102,aluminio)
 for(const j of [0,1])for(const s of [-1,1])c(-5.105+s*.818,1.46,-10.075-.072*j,.06,2.547,.057,aluminio)
 cristal(-5.101,1.457,-10.072,1.572,2.518,0x78afae)
 if(!d.detalle)return
 // La galería tiene porcelanato claro. El paño principal da a −X
 // en el sistema de la torre. El tabique perpendicular no tiene vano.
 d.superficie(u-7.861,y+.181,v+7.17*k,'Piso de galería',T=>({
  geometria:new T.PlaneGeometry(7.801,8.064*k).rotateX(-PI/2),
  vanosEsquina:[[7.801,8.064*k],[.782,.234,3.878,2.526],[0,0,0,0]]
 }))
 // En la pared lateral se ve la toma junto al zócalo.
 c(-4.211,.592,-10.719,.039,.112,.147,sal)
 for(const r of [-1,1])c(-4.237,.592,-10.719+.029*r,.022,.048,.016,acero)
 for(const x of [-7.524,-4.372])c(x,2.775,-10.018,.096,.095,.153,grafito)
 c(-5.898,1.179,-9.999,.042,.266,.056,acero)
 c(-11.272,.241,-7.914,.044,.134,7.945,rodapie)
 c(-3.053,.241,-6.993,.069,.13,5.975,rodapie)
 c(-7.162,.239,-3.913,8.21,.137,.054,rodapie)
 c(-7.294,2.797,-9.615,8.18,.234,.293,blanco)
 // Puerta azul, banquito y equipo mural de la galería.
 c(-3.103,1.341,-5.126,.19,2.347,1.074,0x486578)
 for(let j=0;j<16;j++)c(-3.206,.331+j*.137,-5.127,.027,.018,.972,0x385869)
 c(-3.217,1.285,-5.54,.073,.046,.091,aluminioClaro)
 c(-3.632,.535,-5.965,.365,.077,.355,0x232c34)
 for(const s of [-1,1])for(const t of [-1,1])c(-3.632+s*.142,.353,-5.965+t*.141,.041,.36,.043,0x242b31)
 c(-11.154,2.421,-8.462,.308,.343,1.034,hueso)
 c(-11.004,2.327,-8.462,.052,.064,.923,acero)
}

// Dos alas con un vacío central en los costados. Los testeros dan
// a la calle 100 y las fachadas más abiertas miran hacia la 48.
function torre(d,c,u,v,escala){
 function b(x,y,z,w,h,f,t){
  c(u+z,y,v-x*escala,w*escala,h,f,t,PI/2)
 }
 for(let i=0;i<11;i++)d.planta(u&&i===8?'sunset-corrediza':'sunset-'+i%3,u,terraza+i*3.05,v,PI/2,escala,b=>{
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
    if(u&&i===8&&s<0&&r<0){
     if(d.detalle)b(-1.502,y+1.234,-11.967,2.809,.057,.055,aluminio)
     continue
    }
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
  if(u&&s<0)sala49C(d,b,u,v,escala)
  else b(0,22.166,s*6.036,22.837,34.268,8.152,blanco)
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
 if(d.detalle)d.cristalClaro(14.667,2.262,12.157,6.613,3.142,.047,0x7b9aa5)
 else b(14.667,2.144,12.157,6.613,3.762,.187,tinta)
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
  if(d.detalle&&x===7.467)d.cristalClaro(x,2.478,12.118,w,2.671,.048,0xaccad0)
  else b(x,2.478,12.118,w,2.671,.194,cristal)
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

// Desde la zona de las escaleras se ven la columna, los dos ventanales
// y la casa del lado opuesto de la calle. Solo se abre la sala documentada.
function vestibulo(d,b){
 const muro=0xeee9df,madera=0x665954,piedra=0x9d9183,topo=0x9a847c
 // Subdividir el zócalo sin alterar su perímetro de colisión.
 b(-3.562,1.422,-.392,16.051,7.023,24.858,grafito)
 b(29.435,1.422,-.392,23.562,7.023,24.858,grafito)
 b(11.061,1.422,-5.864,13.264,7.023,13.914,grafito)
 b(11.061,-.718,6.565,13.264,2.78,10.942,piedra)
 b(11.052,4.083,6.562,13.254,.217,10.945,muro)
 b(11.017,2.327,1.251,13.313,3.345,.334,muro)
 b(17.602,2.327,6.581,.211,3.345,10.828,muro)
 b(4.515,2.327,8.494,.212,3.345,7.041,muro)
 b(4.515,2.327,1.881,.212,3.345,1.172,muro)
 b(4.502,3.532,3.785,.237,.94,2.647,muro)
 b(4.489,1.919,3.783,.177,2.364,2.604,0x393735)
 for(const [u,z,w,f] of [[4.649,8.474,.049,7.043],[11.041,1.442,13.139,.057],[17.479,6.566,.053,10.643]])
  b(u,.738,z,w,.129,f,madera)
 b(11.051,.883,12.02,13.473,.443,.242,grafito)
 b(11.053,3.931,12.009,13.463,.223,.246,grafito)
 b(10.954,2.417,12.017,1.167,2.876,.239,muro)
 b(11.651,2.333,7.061,.562,3.346,.614,muro)
 b(11.652,.738,7.06,.596,.131,.648,madera)
 for(let j=0;j<9;j++)b(4.99+1.493*j,.673,6.435,.006,.003,10.013,acero)
 for(let j=0;j<8;j++)b(11.057,.673,1.783+1.414*j,12.932,.004,.007,acero)
 for(const x of [5.901,9.68,13.458])for(const z of [6.811,10.417]){
  b(x,3.973,z,1.998,.027,1.873,aluminio)
  b(x,3.952,z,1.955,.023,1.835,0xfffcf1)
 }
 function planta(x,z,s){
  b(x,.982,z,.388,.596,.388,0x302f2a)
  b(x,1.266,z,.437,.107,.444,0x393633)
  for(let i=0;i<5;i++){
   const a=i*2.4,h=1.417+.204*(1+sin(3.067*i+s))
   d.viga(x,1.285,z,x+.187*cos(a),h,z+.178*sin(a),.014,0x605038)
   d.mata(x+.186*cos(a),h,z+.176*sin(a),.569,a,i%2?0x658046:0x465d32)
  }
 }
 planta(5.441,10.694,3)
 planta(7.509,5.332,1)
 b(11.598,.934,11.654,.264,.521,.264,acero)
 b(11.598,1.207,11.654,.261,.035,.263,pizarra)
 // Respaldo largo junto al muro y asiento de retorno hacia la ventana.
 b(5.624,.865,8.824,1.029,.296,2.919,madera)
 b(5.212,1.267,8.821,.239,.796,2.898,topo)
 for(let j=0;j<3;j++){
  const z=7.911+j*.914
  b(5.715,1.039,z,.858,.201,.899,topo)
  b(5.365,1.421,z,.162,.546,.893,0xb09a90)
 }
 b(6.696,.909,9.72,1.411,.336,.869,0x948989)
 b(6.727,1.044,9.72,1.371,.145,.879,0xb4a4a0)
 b(5.616,1.213,7.424,.968,.397,.166,topo)
 for(let i=0;i<2;i++)d.caja(5.63,1.359,8.913+.451*i,.261,.466,.46,PI/7,i?0xa45348:0xbc7360)
 b(7.753,.886,7.231,1.19,.377,1.009,madera)
 b(7.768,1.091,7.243,1.184,.154,.839,topo)
 b(7.751,1.307,6.788,1.192,.649,.184,0x796762)
 for(const x of [7.224,8.271])b(x,1.139,7.237,.165,.421,.988,topo)
 b(6.947,.771,8.547,1.117,.182,.767,madera)
 b(6.947,.914,8.547,1.578,.114,1.073,muro)
 b(6.821,1.157,8.553,.186,.366,.186,0x993038)
 d.viga(6.821,1.24,8.556,6.718,1.605,8.581,.019,0x475329)
 d.esfera(6.714,1.601,8.584,.101,.059,.108,0xc03937)
 // El tramo visible se pierde por la derecha de la fotografía.
 for(let j=0;j<15;j++)b(9.82-j*.293,.761+.081*j,2.966,.298,.168+.162*j,1.76,pizarra)
 b(5.048,2.993,2.964,.925,.219,1.761,pizarra)
 for(const j of [0,4,9,14])b(9.792-j*.293,1.348+.162*j,3.835,.062,1.044,.062,acero)
 for(const h of [1.084,1.417,1.87])d.viga(9.859,h,3.837,5.596,h+2.304,3.837,h>1.8 ? .041 : .023,aluminio)
 d.panel(4.638,2.189,5.467,PI/2,.57,.174,'sunset-100-torre-1',g=>{
  g.fillStyle='#454641';g.fillRect(0,0,1024,128)
  g.fillStyle='#efefe7';g.font='bold 91px Arial';g.textAlign='center'
  g.fillText('TORRE 1',512,99)
 })
}

function sunset100(d){
 d.orientar(X,Z,A)
 const base=cota(X,Z),suelo=(u,v)=>cota(...punto(u,v))-base
 const b=(x,y,z,w,h,f,c,a=0)=>d.caja(x,y,z,w,h,f,a,c)
 // Basamento común. La plataforma y la segunda torre comparten nivel
 // aunque el suelo sube unos tres metros hasta el fondo del conjunto.
 if(d.detalle)vestibulo(d,b)
 else b(14.814,1.422,-.392,52.803,7.023,24.858,grafito)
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
 // El origen de la terraza se desplaza hasta el antepecho exterior.
 const [tx,tz]=punto(0,13.984)
 d.orientar(tx,tz,A+PI/2)
 penthouse(d,cota(X,Z)-cota(tx,tz))
 d.orientar(X,Z,A)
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
// En el vidrio del pórtico se distingue un alero de la acera de enfrente. U se mide hacia
// la carrera 48 en el marco de Sunset y el tejadillo se alinea a la 100.
// La atribución es probable y se limita a la franja central, sin identificación comercial.
const casaU=6.9,casaV=45.37
const [xc,zc]=punto(casaU,casaV),[xm,zm]=punto(7.143,27.53)
function tejadillo(d){
 d.orientar(xc,zc,A)
 const b=(u,y,v,w,h,f,c)=>d.caja(u-casaU,y,v-casaV,w,h,f,0,c)
 const yeso=0xf2efe6,cal=0xf9f6ed,tierra=0xb06c4a,zocalo=0xcfc6b8
 // Volumen posterior y retornos laterales estimados.
 b(6.892,2.415,46.153,13.454,6.935,9.944,yeso)
 b(6.887,5.938,46.154,13.546,.124,10.006,zocalo)
 b(6.895,1.062,40.193,13.451,3.929,2.015,yeso)
 b(6.892,3.098,40.141,13.519,.253,2.243,cal)
 b(6.896,.386,39.083,13.584,.495,.163,zocalo)
 for(const x of [1.283,12.524]){
  b(x,4.569,40.224,2.211,2.704,2.037,yeso)
  b(x,4.629,39.139,1.091,1.172,.092,cristal)
  b(x,4.623,39.078,.059,1.225,.046,aluminio)
 }
 // El paño de debajo del alero queda en sombra. El resto de las
 // aberturas del piso bajo se completa sin asignar número de puerta.
 for(const [x,w] of [[2.68,3.734],[7.186,1.384],[10.938,2.412]]){
  b(x,1.78,39.129,w+.267,2.372,.159,zocalo)
  b(x,1.762,39.031,w,2.216,.066,x<4?acero:vidrio)
  if(d.detalle&&x<4)for(let j=0;j<13;j++)b(x,.776+j*.157,38.986,w,.027,.052,sal)
  else if(d.detalle)for(const u of [-1,0,1])b(x+u*w*.326,1.771,38.976,.058,2.225,.048,aluminio)
 }
 for(const [x,w] of [[4.537,2.113],[8.929,2.264]]){
  b(x,4.342,41.093,w+.144,2.265,.117,aluminio)
  b(x,4.382,41.015,w,2.052,.082,tinta)
  b(x,4.391,40.953,.069,2.084,.063,hueso)
  b(x,5.22,40.952,w,.062,.068,hueso)
 }
 for(const x of [2.587,7.544,11.259])b(x,4.389,39.242,.258,2.734,.296,cal)
 b(6.917,3.51,39.221,8.758,.608,.201,yeso)
 for(const h of [3.957,4.192])b(6.905,h,39.158,8.793,.051,.048,grafito)
 if(d.detalle)for(let j=0;j<11;j++)b(2.576+.861*j,3.977,39.153,.044,.437,.054,grafito)
 // Dos tramos con distinta terminación. Solo el de tono arcilla lleva
 // estrías de teja. El retorno de la derecha es corto y oscuro.
 b(4.934,5.692,40.018,5.452,.23,2.632,cal)
 b(9.52,5.891,40.101,3.773,.208,2.466,yeso)
 b(9.514,5.975,38.891,3.813,.067,.245,pizarra)
 const n=d.detalle?15:5
 for(let j=0;j<n;j++){
  const t=(j+.5)/n
  b(4.873,5.828+.621*t,38.535+t*2.946,5.591,.164,2.965/n,tierra)
 }
 if(d.detalle){
  for(let i=0;i<29;i++){
   const x=2.119+.196*i
   d.viga(x-casaU,5.938,38.541-casaV,x-casaU,6.544,41.461-casaV,.051,i%3?0xc17a53:0xd18a62)
  }
  b(6.883,.399,38.334,12.963,.736,1.284,0xd7cabc)
  for(let i=0;i<2;i++)b(4.992,.305-.081*i,37.529-.308*i,8.656,.613-.161*i,.325,0xcbc1b6)
  for(const x of [2.114,11.794]){
   b(x,.952,38.014,1.507,.429,.637,0xe0dac8)
   for(let j=-1;j<=1;j++)d.esfera(x-casaU+j*.392,1.233,38.018-casaV,.355,.315,.306,0x637749)
  }
 }
 d.orientar()
}

// Cámaras sobre la misma losa del piso modelado, en el segundo bloque.
const [tx,tz]=punto(-1.15981,13.984-.33142)
const [bx,bz]=punto(18.764,-18.377),[sx,sz]=punto(23.296,-15.465)
const [ix,iz]=punto(13.27,3.07),[wx,wz]=punto(8.23,10.541)
export const villa48Norte=[{
 vistasPorHuella:{751540778:'villa-sunset-48'},
 id:'villa-sunset-100',n:'Sunset 100',dir:'Calle 100 #48-34',
 fuente:'https://www.360agenciainmobiliaria.com/propiedad/venta-apartamento-sunset-100-barranquilla--313',
 alcance:'Dos torres, vestíbulo, sala con balcón y piscinas · cotas y distribución estimadas',
 perspectivas:[{vista:'terraza-101',nombre:'Terraza hacia el parque',origen:[X,Z],ojo:[tx,34.41966,tz],
  rumbo:.348884-A-PI/2,inclinacion:.027594,campo:82.932,encuadre:1.178},
  {vista:'salon',nombre:'Sala de espera de la torre 1',origen:[X,Z],ojo:[ix,2.042,iz],
  rumbo:-2.345-A,inclinacion:.026,campo:49,encuadre:.791},
  {vista:'ventanal',nombre:'Vista de la calle 100 desde la sala',origen:[X,Z],ojo:[wx,2.238,wz],
  rumbo:-3.118-A,inclinacion:.041,campo:30,encuadre:.432},
  {vista:'balcon-49c',nombre:'Mykonos y Skorpio desde el balcón',origen:[X,Z],ojo:[bx,31.48,bz],
   rumbo:.8216,inclinacion:-.0638,campo:62.574,encuadre:.657},
  {vista:'sala-49c',nombre:'Sala con vista a las dos torres',origen:[X,Z],ojo:[sx,31.237,sz],
   rumbo:1.064,inclinacion:.074,campo:68,encuadre:.79}],
 ocultar:[[X,Z],[-3610.8,-978.8]],x,z,a:atan2(u-x,z-v),radio:132,elevacion:-.335,
 alto:5.21,solidos:[
  planta(14.814,-.392,52.803,24.858),planta(14.62,12.913,7.26,1.88),
  planta(30.221,-24.755,21.513,23.864),planta(48.49,-11.426,.183,49.84)
 ],
 desnivel:[0,3.16],alturaJuego:azotea,pisosJuego:16,dibujar:sunset100
}]

// La vivienda no forma parte de las torres ni lleva un rótulo comercial.
export const frenteSunset=[{
 id:'villa-100-tejadillo',n:'Casa del tejadillo',dir:'Calle 100 #48-43',
 fuente:'https://mail.ukucela.com/edificio-sunset-100-2927',
 alcance:'Detalle probable en el reflejo de Sunset 100. Extremos, planta baja y altura estimados.',
 ocultar:[[xc,zc]],x:xm,z:zm,a:atan2(xc-xm,zm-zc),elevacion:-.086,radio:74,dibujar:tejadillo
}]

// El portón de la 100 no permite apreciar la torre del fondo.
// La segunda vista se coloca al otro lado de la 48 frente a esa torre.
const [xr,zr]=punto(57.238,-12.91),[ur,vr]=punto(30.25,-24.89)
export const vistasSunset=[{
 id:'villa-sunset-48',n:'Sunset 100 · Torre de la 48',dir:'Carrera 48 con calle 100',
 x:xr,z:zr,a:atan2(ur-xr,zr-vr),elevacion:-.49,
 fuente:villa48Norte[0].fuente,alcance:'Costado de la segunda torre, visto desde la carrera 48 · altura y ventanas estimadas'
}]
