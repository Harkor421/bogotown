// Carrera 57 a la altura de la calle 85. Huellas de OpenStreetMap, ODbL.
// La ficha rioPatios57.md separa lo visible en el dron de lo inferido.
const {cos,sin,atan2,PI}=Math
const blanco=0xeceae5,cal=0xdad8d2,gris=0x959692,metal=0x454847,
  arena=0xd4bc98,bronce=0x69594c,hoja=0x567b38,sombra=0x283434
const casa=(x,z,a)=>({x,z,a,p:(u,v)=>[x+u*cos(a)+v*sin(a),z-u*sin(a)+v*cos(a)]})
const esquina=casa(-1664.6,-1157.9,-.528),chaflan=casa(-1648.2,-1173.3,1.043),
  jardin=casa(-1754.3,-1210.7,-.649)
function taller(d,b){
 d.orientar(b.x,b.z,b.a)
 const c=(x,y,z,w,h,l,t,a=0)=>d.caja(x,y,z,w,h,l,a,t)
 function vano(x,y,z,w,a=0,alto=false){
  d.planta('riomar-patios-57-'+(alto?'doble':'bajo'),x,y,z,a,w,e=>{
   const h=alto?2.23:1.51
   e(0,0,0,1.02,h+.129,.132,0x695a50)
   e(0,.006,.082,.964,h-.032,.063,0x344345)
   e(0,-h*.5-.056,.054,1.055,.096,.239,cal)
   if(!d.detalle)return
   const n=alto?4:3
   for(let i=0;i<n;i++){
    const u=(i+.5)/n-.5
    e(u,.003,.117,.932/n,h-.099,.02,i===0?0x6b7979:i===1?0x4d5d62:0x51666b)
    if(i)e(i/n-.5,0,.125,.015,h,.048,metal)
   }
   for(const s of [-1,1])e(0,s*(h-.054)*.5,.12,.998,.032,.061,gris)
  })
 }
 // Un único módulo para los paños idénticos de cubierta.
 function paneles(x,z,n,m){
  for(let i=0;i<n;i++)for(let j=0;j<m;j++)
   d.planta('riomar-placa-solar',x+(i-(n-1)*.5)*1.124,6.043,z+(j-(m-1)*.5)*1.877,0,1,e=>{
    e(0,0,0,1.099,.116,1.854,0xb8bbb7)
    e(0,.064,0,1.067,.031,1.818,0x283241)
    if(!d.detalle)return
    for(let k=-2;k<=2;k++)e(k*.178,.084,0,.009,.013,1.788,0x536579)
    for(let k=-4;k<=4;k++)e(0,.082,k*.182,1.04,.011,.012,0x6f8293)
    for(let s of [-1,1])e(s*.382,-.129,0,.057,.157,1.732,metal)
   })
 }
 function cubierta(x,z,w,l){
  c(x,5.767,z,w,.141,l,b===esquina?0x636362:0xdfddd8)
  for(const s of [-1,1]){
   c(x,6.006,z+s*(l/2-.067),w,.468,.141,cal)
   c(x,6.207,z+s*(l/2-.067),w+.073,.065,.202,blanco)
   c(x+s*(w/2-.068),6.011,z,.139,.453,l-.197,cal)
   c(x+s*(w/2-.068),6.204,z,.192,.069,l-.207,blanco)
  }
 }
 function equipo(x,z){
  c(x,5.931,z,1.734,.224,1.321,gris)
  c(x,6.121,z,1.503,.181,1.071,cal)
  if(d.detalle)for(let i=0;i<12;i++)c(x-.619+i*.109,6.213,z,.079,.011,.911,0x696b67)
 }
 function matera(x,z,w,h,y=0){
  c(x,y+h*.5-.231,z,w,h+.462,1.043,cal)
  c(x,y+h,z,w+.056,.086,1.12,blanco)
  c(x,y+h+.052,z,w-.219,.032,.866,0x785c3d)
  const n=Math.ceil(w/.495)
  for(let i=0;i<n;i++){
   const u=x+w*((i+.5)/n-.5)
   if(d.detalle)d.mata(u,y+h+.057,z+.142*sin(i*5),.574+.133*(i%4),i*2.031,i%2?0x7e9738:hoja)
   else if(i%2===0)d.esfera(u,y+h+.306,z,.623,.396,.468,hoja)
  }
 }
 function rasilla(x,z,w,l,y,t=arena){
  c(x,y-.487,z,w,.912,l,0x9c876d)
  d.adoquin(x,z,w,l,t,y)
 }
 function reja(x,z,w,y,h,t){
  c(x,y-.37,z,w,.725,.23,t)
  for(let s of [-1,1])c(x+s*(w/2-.042),y+.5*h,z,.086,h,.096,t)
  for(let u of [.081,h-.289,h-.041])c(x,y+u,z,w,.063,.089,t)
  if(!d.detalle)return
  const n=Math.max(1,Math.round(w/3.063))
  for(let j=0;j<n;j++)d.perfiles(x+w*((j+.5)/n-.5),y+h/2,z,w/n-.047,h-.083,.044,22,false,t)
 }
 function verde(...arboles){
  d.orientar()
  for(const [x,z,h,palma] of arboles)d.arbol(...b.p(x,z),h,palma?'palma':'copa')
 }
 return {c,vano,paneles,cubierta,equipo,matera,rasilla,reja,verde}
}

// La casa del ojo de buey se ve de costado en la portada de Casa Grande.
// El ala hacia la calle 85 se retranquea. El patio y la piscina van al oeste
// del volumen, dentro del intervalo hasta la casa vecina.
function patio(d){
 const {c,vano,cubierta,equipo,matera,rasilla,reja,verde}=taller(d,esquina)
 c(.016,2.328,-1.248,16.47,6.706,18.127,cal)
 c(-2.965,1.159,8.974,10.487,3.632,2.289,blanco)
 c(-3.986,4.381,8.898,8.503,2.901,2.196,blanco)
 c(6.667,3.968,9.013,3.082,3.664,2.526,blanco)
 c(1.213,3.031,9.158,14.111,.326,2.593,blanco)
 c(3.331,5.445,9.194,3.728,.641,2.337,cal)
 c(3.422,4.369,8.452,3.647,1.766,1.373,0xb3afa6)
 vano(3.417,4.299,9.152,2.963)
 vano(6.674,4.231,10.282,2.223)
 // Aro blanco biselado, junta oscura y orla metálica del óculo.
 for(let j=0;j<18;j++){
  const a=j*PI/9,b=(j+1)*PI/9
  d.viga(-3.246+.544*cos(a),4.494+.544*sin(a),10.045,
         -3.246+.544*cos(b),4.494+.544*sin(b),10.045,.061,cal)
 }
 d.esfera(-3.246,4.494,10.043,.496,.496,.051,metal)
 d.esfera(-3.246,4.494,10.093,.423,.423,.027,sombra)
 c(-2.993,3.093,10.146,10.759,.259,.675,cal)
 c(-3.144,3.219,10.158,10.716,.079,.727,blanco)
 c(-3.023,2.837,10.188,10.689,.253,.328,0x837360)
 c(-3.016,1.533,10.146,10.353,2.387,.056,0xcdb897)
 if(d.detalle)for(let i=0;i<16;i++)c(-7.869+i*.649,1.517,10.185,.041,2.271,.056,0xdfcda9)
 vano(4.469,1.65,7.836,3.402,0,true)
 c(7.953,1.057,9.122,.502,3.682,2.187,blanco)
 c(2.551,1.357,9.089,.281,3.071,2.173,blanco)
 d.cieloRaso(4.992,2.791,9.087,5.174,.104,2.497,cal)
 for(let z of [-8.107,-4.625,-.877,3.044,6.294]){
  vano(8.254,4.375,z,2.227,PI/2)
  if(z!==3.044)vano(8.254,1.647,z,2.392,PI/2)
 }
 c(8.285,1.541,3.044,.239,2.567,2.132,bronce)
 for(let i=0;i<10;i++)c(8.421,.491+i*.221,3.036,.051,.194,1.983,0x845b40)
 c(8.479,1.495,2.377,.041,1.113,.041,cal)
 c(9.144,2.938,2.998,2.005,.239,4.07,blanco)
 d.cieloRaso(9.151,2.767,3.006,1.813,.103,3.925,0xbda882)
 for(const x of [-5.091,-.889,3.253,6.34])vano(x,4.326,-10.329,2.123,PI)
 for(const z of [-6.321,-1.791,3.05,6.702]){
  vano(-8.244,1.606,z,2.421,-PI/2,true)
  if(z<4)vano(-8.244,4.296,z,1.802,-PI/2)
 }
 cubierta(0,-.066,16.574,20.763)
 c(-3.229,5.919,9.464,9.944,.135,1.594,0x616161)
 // Las juntas de las láminas de la azotea y las cajas de máquinas se ven
 // también en la foto cenital, antes del cierre de los pisos de la torre.
 if(d.detalle)for(let i=0;i<18;i++)
  c(.016,5.846,-9.607+i*1.087,16.128,.014,.038,i%3?0x878481:0x8a8986)
 c(-6.967,5.968,-1.842,2.127,.259,8.693,0xbab7aa)
 c(-5.941,6.053,-1.859,.147,.179,8.809,metal)
 for(let i=0;i<3;i++)equipo(-6.923,-3.689+i*1.293)
 equipo(-2.431,1.887)
 equipo(4.734,-7.124)
 for(let z of [-4.902,3.749])c(1.482,5.906,z,12.253,.142,.202,0x494742)
 c(-2.486,5.939,-.354,.214,.211,8.316,0x3f3f3f)
 c(-5.429,5.935,6.757,.817,.218,.913,0xd8d5ce)
 c(-5.423,6.059,6.761,.587,.069,.629,0x585853)
 // Acceso en piedra junto a la torre. Se evita invadir las escaleras
 // de Casa Grande y el jardín queda por delante de la ventana circular.
 rasilla(-1.903,14.252,19.914,8.141,.514)
 rasilla(-10.037,.318,3.632,19.925,.42)
 rasilla(11.145,2.961,5.821,2.219,.391)
 rasilla(11.939,-6.677,7.267,6.974,.273)
 matera(4.991,13.111,5.037,.469,.512)
 matera(11.178,7.617,5.008,.381,.337)
 reja(-8.653,18.258,6.237,.542,2.256,0xc7c8c1)
 reja(1.631,18.252,13.798,.92,1.894,cal)
 c(1.629,.363,18.263,13.853,1.097,.31,blanco)
 rasilla(-8.667,18.862,6.187,1.294,.513)
 for(const x of [-11.978,-5.399,8.651]){
  c(x,1.312,18.271,.378,3.197,.447,blanco)
  c(x,2.958,18.261,.462,.167,.546,cal)
 }
 // La lámina de agua es visible en casagrande-g1. Su largo es aproximado.
 rasilla(-7.901,-14.378,8.475,7.611,.335,0xc8ac84)
 c(-7.752,.473,-18.196,8.864,1.018,.204,cal)
 c(-12.057,.656,-5.591,.219,1.567,25.151,cal)
 c(-11.013,.419,-4.029,1.681,.737,6.399,cal)
 c(-10.967,.814,-4.028,1.453,.053,6.125,0x5a4130)
 if(d.detalle)for(let i=0;i<12;i++)d.mata(-10.886+.329*sin(i*2),.841,-6.915+i*.503,.761+.239*sin(i*3.713),i*.739,hoja)
 c(-6.738,.327,-14.296,5.061,.099,6.016,0x2aa7bb)
 for(const s of [-1,1]){
  c(-6.73+2.67*s,.376,-14.296,.309,.081,6.496,arena)
  c(-6.73,.379,-14.295+3.183*s,5.309,.084,.33,arena)
 }
 if(d.detalle){
  for(let i=0;i<6;i++)for(let j=0;j<20;j++){
   const t=i*2.441+j*1.272,x=-8.791+i*.813+.105*sin(t),z=-17.096+j*.292+.092*cos(t)
   c(x,.383,z,.354+.219*sin(t),.015,.054,sin(t*7)>.43?0x67c9ce:0x39b9c9,.215*sin(t))
  }
  for(const s of [-1,1])c(-6.737+2.414*s,.381,-14.276,.154,.015,5.951,0x2a8f9c)
 }
 verde([1.536,12.476,6.412,true],[-10.333,-13.106,7.788,true],[13.346,-2.136,4.354])
}

// El chaflán de la huella enlaza las dos alineaciones de la calle.
// La azotea blanca y las dos bandas oscuras aparecen detrás del patio.
function ochava(d){
 const {c,vano,paneles,cubierta,equipo,matera,rasilla,verde}=taller(d,chaflan)
 const ma=0x645747,teja=0xa79a87,p=.522
 c(-4.598,2.407,1.807,9.283,6.573,15.329,blanco)
 c(4.601,2.422,-1.881,9.214,6.567,15.467,cal)
 c(1.451,2.344,7.641,2.913,6.563,3.782,blanco)
 for(let j=0;j<12;j++){
  const h=(12-j)*.311,x=3.102+j*.528
  c(x,2.41,5.482+h/2,.538,6.522,h,teja)
  c(x,5.732,5.493+h/2,.536,.134,h,blanco)
 }
 c(5.893,2.458,7.642,7.525,6.472,.478,blanco,p)
 c(5.944,5.932,7.828,7.573,.581,.241,cal,p)
 c(5.956,6.213,7.861,7.737,.052,.306,blanco,p)
 for(const y of [1.568,4.301]){
  vano(5.997,y,7.882,4.636,p)
  vano(-6.911,y,9.506,2.992)
  vano(-3.281,y,9.513,2.461)
  for(const z of [-3.059,1.48,6.49])vano(-9.259,y,z,2.927,-PI/2)
  for(const z of [-6.557,-2.241,2.068])vano(9.235,y,z,2.548,PI/2)
  vano(4.346,y,-9.637,3.173,PI)
  vano(-4.412,y,-5.866,2.947,PI)
 }
 vano(.671,4.301,9.569,3.121)
 c(6.116,2.844,8.011,7.526,.261,.568,cal,p)
 c(-3.212,2.848,9.647,12.216,.357,.539,blanco)
 // Entrada separada del plano de la ventana por una visera baja.
 c(.584,1.327,9.638,2.414,2.438,.182,ma)
 c(.562,1.368,9.739,2.238,2.312,.117,0x75533d)
 for(let i=0;i<16;i++)c(-.473+i*.139,1.367,9.815,.034,2.203,.072,ma)
 c(.931,1.346,9.893,.046,1.24,.076,cal)
 c(.603,2.777,10.735,3.938,.268,2.813,cal)
 d.cieloRaso(.586,2.615,10.691,3.879,.078,2.714,0xe1d7c1)
 for(const x of [-1.087,2.187])c(x,1.166,11.672,.241,2.839,.289,blanco)
 for(let j=0;j<3;j++)c(.502,-.117-.093*j,10.132+j*.416,2.986,.651,.57,0xb2a58f)
 rasilla(.443,13.415,2.991,4.353,-.028)
 rasilla(-6.618,12.019,5.529,5.108,.144,0xa7a39d)
 matera(-2.827,10.155,1.958,.376,.211)
 matera(5.419,11.123,4.637,.482,.123)
 cubierta(-3.163,1.872,12.288,15.47)
 c(4.613,5.759,-1.874,9.267,.139,15.542,0xdfddd8)
 c(9.196,6.002,-1.874,.152,.464,15.542,cal)
 c(.051,6.002,-7.771,.152,.464,3.748,cal)
 c(4.613,6.002,-9.581,9.267,.464,.152,cal)
 paneles(-3.005,6.204,9,3)
 paneles(-3.003,-2.481,9,3)
 equipo(-6.54,1.783)
 equipo(1.197,-7.634)
 verde([7.586,13.629,5.331,true],[-2.218,14.997,4.22])
}

function umbria(d){
 const {c,vano,paneles,cubierta,equipo,matera,rasilla,reja,verde}=taller(d,jardin)
 const perla=0xcfcfca,plomo=0x8e8c87
 // Frente escalonado y remate curvo en el retorno del ala izquierda.
 c(0,2.382,3.692,16.941,6.666,11.582,perla)
 c(4.343,2.367,-5.133,8.337,6.681,6.137,blanco)
 c(5.412,2.377,-9.419,6.091,6.648,2.462,cal)
 c(-.39,2.417,10.066,5.737,6.644,1.203,blanco)
 c(-5.857,1.109,9.941,5.238,3.521,.835,cal)
 c(5.569,4.333,9.753,5.894,2.897,.98,cal)
 for(let i=0;i<9;i++){
  const x=-5.255+(i-4)*.535,l=1.973*Math.sqrt(1-((i-4)/4.57)**2)
  c(x,2.379,-2.04-l/2,.538,6.608,l,perla)
  c(x,5.744,-2.019-l/2,.541,.143,l,gris)
 }
 for(let i=0;i<12;i++){
  const a=(i+.5)*PI/12
  c(-5.242+2.441*cos(a),5.922,-2.041-1.934*sin(a),.696,.593,.117,blanco,PI/2-a)
 }
 // El porche queda bajo la línea de sombra del voladizo. Color de los
 // marcos, acceso y paneles se aproximan tras la vegetación del andén.
 vano(-5.767,1.61,10.355,3.967,0,true)
 vano(-5.798,4.317,9.509,4.326,0,true)
 vano(.039,4.325,10.684,3.834)
 vano(5.498,4.315,10.269,4.557)
 c(-.583,1.36,10.717,2.372,2.647,.117,bronce)
 c(-.876,1.389,10.804,1.407,2.566,.095,0x916d54)
 c(-.108,1.395,10.921,.063,1.289,.081,blanco)
 c(.287,1.388,10.807,.561,2.364,.109,0x3e4845)
 c(5.547,1.344,9.507,5.632,2.446,.106,metal)
 if(d.detalle)for(let k=0;k<18;k++)c(5.532,.286+k*.126,9.582,5.579,.105,.063,0x646761)
 for(let s of [-1,1]){
  const x=s===1?5.581:-5.847
  c(x,2.912,10.011,5.837,.376,1.374,plomo)
  c(x,3.049,10.117,5.903,.122,1.417,blanco)
  c(x,5.583,10.13,5.812,.338,1.522,perla)
  d.cieloRaso(x,2.677,10.084,5.733,.113,1.374,cal)
 }
 c(-5.817,3.407,10.522,5.219,.663,.324,blanco)
 for(const x of [-8.21,-3.479])c(x,4.44,10.087,.39,2.948,1.238,perla)
 for(const x of [-2.984,1.991])c(x,1.357,11.529,.32,3.227,.39,cal)
 c(-.433,2.973,11.203,5.846,.332,1.691,blanco)
 d.cieloRaso(-.419,2.766,11.203,5.69,.087,1.617,0x948471)
 for(const y of [1.754,4.357]){
  vano(-8.501,y,2.972,3.086,-PI/2)
  for(const z of [-7.981,-3.427,2.138,6.879])vano(8.539,y,z,2.27,PI/2)
  vano(5.49,y,-10.672,3.673,PI)
  vano(-1.473,y,-2.125,1.529,PI)
 }
 cubierta(-.016,4.142,17.076,12.388)
 cubierta(4.328,-5.031,8.467,6.045)
 cubierta(5.435,-9.41,6.114,2.621)
 paneles(-3.072,4.678,8,4)
 equipo(3.165,4.651)
 equipo(5.813,-3.595)
 rasilla(-.536,15.844,2.441,10.394,.597,0xb67657)
 rasilla(5.496,15.361,5.692,11.501,.536,0xb5af9e)
 c(-5.286,.249,15.653,6.789,.599,10.118,0x658344)
 c(1.59,.201,15.546,1.708,.722,10.184,hoja)
 matera(-5.704,11.284,4.827,.349,.433)
 matera(-5.119,19.489,6.539,.392,.459)
 for(let i=0;i<14;i++){
  const x=-8.089+i*.451,z=19.447+.141*sin(i*1.251)
  d.esfera(x,1.249,z,.544,.582+.108*sin(i),.447,i%2?0x426530:0x365633)
 }
 reja(-.547,20.954,2.161,.624,1.742,metal)
 reja(5.572,20.916,5.693,.547,1.467,metal)
 for(const x of [-8.671,-1.779,.714,2.597,8.499]){
  c(x,1.319,20.931,.287,2.178,.331,blanco)
  c(x,2.424,20.923,.356,.091,.389,cal)
 }
 verde([-6.536,15.796,7.082],[1.722,18.471,5.898,true],[-3.186,13.811,5.363,true])
}

const obras='https://ddes.co/proyecto-'
function ficha(b,id,n,dir,dibujar,ancho,camara,aerea,alcance){
 const [u,v,m,l]=camara,[x,z]=b.p(u,v),[f,g]=b.p(m,l)
 const [i,j,h,t,k,ang]=aerea,[a,r]=b.p(i,j),[e,s]=b.p(t,k)
 const perspectivas=[{vista:'cubierta',nombre:'Patio y cubierta',origen:[b.x,b.z],
  ojo:[a,h,r],rumbo:atan2(e-a,r-s),inclinacion:ang,campo:52}]
 if(b===esquina){
  const [ox,oz]=b.p(-11.848,-6.873),[px,pz]=b.p(-6.565,-14.078)
  perspectivas.push({vista:'piscina',nombre:'Patio junto a Casa Grande',origen:[b.x,b.z],
   ojo:[ox,13.244,oz],rumbo:atan2(px-ox,oz-pz),inclinacion:.989,campo:51})
 }
 return {id,n,dir:dir+' · Riomar',dibujar,alcance,
  x,z,a:atan2(f-x,z-g),elevacion:-.091,radio:126,
  pisosJuego:2,alturaJuego:6.24,ocultar:[[b.x,b.z]],
  edificio:{x:b.x,z:b.z,h:6.24,ancho,encuadre:.542,nombre:n},
  perspectivas,
  fuente:obras+(b===jardin?'arte57/':'casagrande/')}
}

export const rioPatios57=[
 ficha(esquina,'riomar-oculo-57','Casa del ojo de buey','Calle 85 #57-15',patio,16.78,
  [-3.142,24.955,-1.215,10.231],[-4.186,32.027,16.997,-.358,3.591,.421],
  'Ventana circular, cochera, palma y patio con piscina junto a Casa Grande. Frente de la 85 y lindero trasero aproximados.'),
 ficha(chaflan,'riomar-chaflan-85','Casa del chaflán','Calle 85 #57-35',ochava,18.7,
  [7.485,22.444,1.077,9.388],[-28.181,17.866,16.037,0,.98,.379],
  'Dos plantas por cartografía. Azotea y franjas oscuras tras la casa de esquina. Acceso, fachada y tipo de panel pendientes de comprobar.'),
 ficha(jardin,'riomar-jardin-57','Casa del jardín de la 57','Carrera 57 #85-112',umbria,17.01,
  [6.674,27.871,.414,10.787],[12.501,28.381,14.951,0,5.116,.411],
  'Volumen blanco y gris con cubierta plana y árboles junto a la casa del arco. Puertas, ventanas y acabado de los paneles estimados.')
]
