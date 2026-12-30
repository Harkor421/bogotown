// Dos frentes de Riomar, a escala de su propia planta. Fotos, alcances
// y referencias del inventario en source/barranquilla/norte/rioMilan.md.
// Contornos © colaboradores de OpenStreetMap, ODbL.
const {atan2,cos,sin,PI}=Math
const milan=[-2017.5,-1233.7,.959],ochava=[-2073.6,-1167.1,.932]
const losa=0xddd7c8,blanco=0xf0ede1,sombra=0x737271,metal=0x47474a,
 negro=0x232629,vidrio=0x34414a,humo=0x485860,noche=0x222c35,
 ceniza=0x94908c,arena=0xd9bc91,crema=0xe7d4ab,hueso=0xddd9cf,
 gris=0x9e9da3,aluminio=0xbcbcb5,yerba=0x63833c,musgo=0x54723d
const lado=[-1,1]
const punto=([x,z,a],u,v)=>[x+u*cos(a)+v*sin(a),z-u*sin(a)+v*cos(a)]

function taller(d,o){
 d.orientar(...o)
 const c=(x,y,z,w,h,f,t,a=0)=>d.caja(x,y,z,w,h,f,a,t)
 function ventana(x,y,z,w,h,t,n=3,s=1,borde=metal){
  c(x,y,z,w,h,.098,borde)
  d.cristalClaro(x,y,z+.059*s,w-.139,h-.136,.042,t)
  if(!d.detalle)return
  d.perfiles(x,y,z+.101*s,w-.112,h-.112,.039,n,false,borde)
  c(x,y+h*.298,z+.105*s,w-.121,.038,.046,borde)
  c(x,y-h*.5,z+.057*s,w+.098,.071,.241,losa)
 }
 function costado(x,y,z,w,h,s){
  c(x,y,z,.066,h,w,metal)
  d.cristalClaro(x+.053*s,y,z,.033,h-.094,w-.093,humo)
  if(d.detalle){
   c(x+.082*s,y,z,.031,h-.063,.043,aluminio)
   c(x+.053*s,y-h*.5,z,.179,.084,w+.097,losa)
  }
 }
 return {c,ventana,costado}
}

function complejo(d){
 const {c,ventana,costado}=taller(d,milan)
 // Bloque claro, dos miradores asimétricos y huecos de ventilación.
 c(-10.364,5.978,-.548,18.382,13.004,13.392,hueso)
 c(-10.361,12.523,-.547,18.513,.181,13.557,blanco)
 c(-10.354,12.621,-.536,17.935,.108,13.052,ceniza)
 for(const s of lado){
  const x=-10.364+s*4.468,u=x+s*2.093
  c(x,6.118,6.398,8.461,12.858,.661,blanco)
  c(x,12.647,6.402,8.556,.212,.843,losa)
  c(x,12.798,5.429,8.372,.258,1.015,hueso)
  c(u,6.451,6.703,3.796,12.502,.41,hueso)
  c(x-s*1.597,7.752,6.942,3.759,9.521,.915,gris)
  for(const k of lado)c(x-s*1.597+1.767*k,7.823,7.385,.319,9.866,.271,blanco)
  c(x-s*1.597,12.682,7.069,3.986,.373,.964,blanco)
  c(x,12.939,-1.179,3.51,.674,4.325,hueso)
  c(x,13.337,-1.174,3.726,.146,4.583,losa)
  for(let j=0;j<4;j++){
   const y=1.852+3.067*j
   ventana(x-s*1.568,y,j===0?6.738:7.414,2.421,1.512,j===3?humo:vidrio,3,1,aluminio)
   ventana(x+s*.981,y,6.914,1.163,1.613,j===1?vidrio:noche,2,1,aluminio)
   c(x+s*3.294,y+.506,6.938,.868,.357,.113,noche)
   if(d.detalle){
    c(x+s*3.294,y+.32,7.006,.927,.047,.125,losa)
    d.perfiles(x+s*3.294,y+.508,7.007,.841,.347,.035,3,false,metal)
    c(x-s*1.589,y+.831,j===0?6.839:7.461,3.149,.101,.175,hueso)
    c(x+s*.982,y-.992,7.012,1.445,.099,.2,losa)
   }
   for(const k of lado)ventana(x+k*1.798,y,-7.248,1.816,1.441,humo,3,-1)
  }
  c(u,12.773,6.657,3.628,.11,.136,metal)
  c(u,13.263,6.657,3.628,.066,.098,metal)
  for(const k of lado)c(u+1.761*k,13.009,6.649,.071,.534,.081,metal)
  if(d.detalle)d.perfiles(u,13.009,6.659,3.487,.519,.037,22,false,aluminio)
 }
 // Bloque derecho. Pórtico de concreto y una banda oscura sobre la cuarta planta.
 c(10.456,6.031,-.637,18.166,13.281,13.166,arena)
 c(10.452,12.667,-.636,18.325,.16,13.293,losa)
 c(10.451,12.807,-.657,17.855,.187,13.01,sombra)
 c(10.471,13.351,5.914,18.152,1.492,.561,noche)
 c(10.453,14.165,6.226,18.471,.429,1.95,ceniza)
 c(10.45,12.576,6.582,18.451,.517,1.276,gris)
 for(const s of lado){
  const x=10.457+4.271*s,b=10.457+8.211*s
  c(b,6.712,6.524,1.865,14.648,1.467,ceniza)
  c(b,7.357,5.791,1.323,13.353,1.102,sombra)
  c(x,5.883,6.231,6.475,12.891,.694,crema)
  c(x-s*2.801,6.132,6.746,.376,12.484,1.11,crema)
  c(x+s*2.912,6.209,6.597,.31,12.328,.979,arena)
  c(x,13.224,6.437,.189,1.613,.352,sombra)
  c(x,13.644,-2.112,4.725,1.568,4.236,ceniza)
  c(x,14.46,-2.111,4.948,.169,4.402,gris)
  for(let j=0;j<4;j++){
   const y=1.845+3.103*j
   ventana(x-s*.382,y,6.593,3.892,1.556,j===0?noche:j===1?vidrio:humo,5)
   c(x, y-.896,6.824,5.698,.219,.565,losa)
   c(x, y+1.091,6.902,5.853,.164,.807,arena)
   c(b,y+.304,7.268,.973,.427,.104,noche)
   if(d.detalle){
    d.perfiles(b,y+.301,7.341,.834,.421,.032,3,false,metal)
    c(b,y+.064,7.319,1.113,.058,.177,sombra)
    c(x,y-.778,6.971,5.618,.046,.212,blanco)
   }
   for(const k of lado)ventana(x+k*2.031,y,-7.244,2.021,1.358,humo,3,-1)
  }
 }
 c(10.444,6.026,6.428,2.113,12.61,1.067,sombra)
 c(10.442,6.21,6.993,1.097,12.256,.067,metal)
 for(const s of lado)c(10.446+s*.883,6.067,7.097,.293,12.467,.394,gris)
 for(let j=0;j<4;j++){
  const y=1.867+3.084*j
  c(10.444,y,7.072,1.573,2.322,.166,ceniza)
  for(const s of lado)for(const z of [-4.815,-.537,3.398])
   costado(s>0?19.551:-19.566,y,z,z<0?1.438:1.027,1.284,s)
 }
 // Galería de acceso entre ambos volúmenes y frente de la segunda planta.
 c(.096,5.927,-1.344,2.513,12.157,8.582,sombra)
 for(let j=0;j<4;j++){
  const y=.406+3.021*j
  c(.097,y,4.672,2.513,.227,3.747,losa)
  ventana(.09,y+1.315,2.989,1.563,2.412,vidrio,2)
  if(!j)continue
  for(const a of [.226,.578,1.087])c(.094,y+a,6.231,2.424,.076,.087,aluminio)
  if(d.detalle)d.perfiles(.098,y+.611,6.236,2.397,.886,.043,5,false,aluminio)
 }
 c(.092,12.471,4.387,2.615,.253,3.681,losa)
 c(.083,7.776,6.158,.112,9.483,.132,losa)
 if(d.detalle){
  // Reja romboidal del interior fotografiado, a escala de un vano.
  for(let j=0;j<5;j++)for(const s of lado){
   const u=5.503+j*.596
   for(let k=0;k<2;k++){
    const y=4.228+.704*k
    d.viga(u,y,6.752,u+s*.292,y+.352,6.752,.014,metal)
    d.viga(u+s*.292,y+.352,6.752,u,y+.704,6.752,.014,metal)
   }
  }
 }
 jardin(d,c)
 d.orientar()
}

function jardin(d,c){
 c(.011,-.35,9.004,39.233,1.37,4.004,yerba)
 c(.068,.362,9.204,2.341,.11,5.463,losa)
 for(const s of lado){
  const x=s*10.397
  c(x,-.222,11.037,18.142,1.78,.277,arena)
  c(x,.714,11.036,18.276,.104,.343,crema)
  for(const y of [.788,2.274])c(x,y,11.035,18.188,.077,.104,negro)
  for(let j=0;j<=5;j++)c(s*(1.302+j*3.648),1.275,11.037,.143,2.027,.194,metal)
  for(let j=0;j<5;j++){
   const u=s*(3.118+j*3.648)
   if(d.detalle)d.perfiles(u,1.54,11.037,3.518,1.509,.052,22,false,negro)
   else for(let k=-2;k<=2;k++)c(u+.61*k,1.542,11.034,.063,1.509,.067,metal)
  }
  c(s*.635,.455,11.053,1.259,.341,.106,metal)
  c(s*.635,2.291,11.044,1.267,.091,.104,negro)
  c(s*.026,1.363,11.042,.048,1.861,.107,metal)
  if(d.detalle)d.perfiles(s*.635,1.397,11.036,1.212,1.797,.044,5,false,metal)
  else c(s*.647,1.413,11.039,.073,1.789,.058,metal)
  for(let j=0;j<5;j++){
   const u=s*(2.88+j*3.392)
   d.esfera(u,.472,9.957,2.965,.739,.994,j%2?musgo:yerba)
   if(d.detalle)d.mata(u+.734,.414,10.243,.905,u,0x779850)
  }
 }
 for(let j=0;j<4;j++)c(.062,.349-.119*j,12.024+j*.226,2.347,.121,.252,losa)
 for(const [x,v,h] of [[-15.681,9.248,8.523],[-11.055,9.219,7.463],[-5.747,9.168,8.042],[3.457,9.65,6.005],[4.274,9.287,6.642],[11.413,9.253,12.117],[17.216,9.328,10.713]])
  d.arbol(x,v,h,'palma')
 // Señal de prohibido parquear en el costado claro.
 d.tronco(-8.373,1.203,11.728,.052,.052,2.75,aluminio)
 if(!d.detalle)return
 const x=-8.373,y=2.648,v=11.728,rojo=0x9e3c36
 d.esfera(x,y,v,.653,.653,.073,blanco)
 for(let j=0;j<20;j++){
  const a=j*PI/10,b=(j+1)*PI/10
  d.viga(x+.302*cos(a),y+.302*sin(a),v+.026,x+.302*cos(b),y+.302*sin(b),v+.026,.033,rojo)
 }
 c(x-.071,y,v+.054,.051,.31,.02,negro)
 for(const h of [.117,-.021])c(x+.008,y+h,v+.055,.158,.041,.022,negro)
 c(x+.085,y+.049,v+.055,.046,.166,.02,negro)
 d.viga(x-.224,y+.224,v+.079,x+.224,y-.224,v+.079,.031,rojo)
}

function esquina(d){
 const {c,ventana,costado}=taller(d,ochava)
 const tierra=0xbf7655,rojo=0xb86d51,arcilla=0xd5875e,teja=0xc97552,
  cristal=0x337570,verde=0x285a55,agua=0x4c8d87,plomo=0x385252
 // Vidrio continuo alrededor de la esquina y acceso opaco en la calle.
 c(.069,1.113,.025,11.936,4.043,21.294,verde)
 c(.074,-.025,.013,12.955,.841,22.231,losa)
 for(const [x,w,t] of [[-4.103,4.231,cristal],[.157,3.987,noche],[3.849,2.951,verde]]){
  c(x,1.712,10.735,w,2.647,.121,plomo)
  d.cristalClaro(x,1.719,10.809,w-.071,2.571,.058,t)
  if(!d.detalle)continue
  d.perfiles(x,1.697,10.873,w-.062,2.548,.039,2,false,plomo)
  c(x,2.477,10.879,w-.059,.049,.047,metal)
  if(x<0){
   c(x,1.974,10.866,1.403,.898,.037,agua)
   c(x,1.726,10.902,1.186,.107,.023,plomo)
  }else if(x<1)c(x-.636,1.734,10.916,.063,.672,.111,aluminio)
 }
 for(const x of [-1.926,2.249,5.951])c(x,1.647,10.586,x>5?.928:.331,3.04,.743,tierra)
 for(const [z,w] of [[-9.352,2.975],[-5.978,3.268],[-2.841,2.867],[.448,3.293],[3.819,3.094],[6.761,2.636],[9.465,2.637]]){
  c(-6.014,1.747,z,.21,2.627,w,plomo)
  d.cristalClaro(-6.164,1.735,z,.139,2.521,w-.033,z===6.761?noche:z<0?agua:cristal)
  if(d.detalle){
   c(-6.254,2.511,z,.036,.043,w,plomo)
   c(-6.249,1.772,z-w*.491,.061,2.678,.079,metal)
   if(z<0)c(-6.259,1.935,z,.035,.773,1.463,cristal)
  }
 }
 for(const z of [-10.731,-4.341,2.143])c(-5.89,1.672,z,.838,3.071,.338,rojo)
 // Antepecho de ladrillo que dobla sobre las ventanas profundas.
 c(.057,3.536,-.037,12.735,1.337,21.968,arcilla)
 c(.05,5.173,-.421,12.717,2.057,21.126,tierra)
 c(.059,6.886,-.017,12.842,1.518,22.088,teja)
 c(.073,6.179,-.007,12.985,.118,22.155,sombra)
 c(.056,7.713,-.015,12.944,.145,22.188,arcilla)
 c(.068,7.773,-.009,12.324,.086,21.621,ceniza)
 for(const x of [-5.892,-3.627,-.128,3.098,5.879])
  c(x,5.122,10.503,Math.abs(x)<.4?1.838:.521,2.027,.827,arcilla)
 for(const [x,w] of [[-4.701,1.39],[-2.132,1.772],[1.914,1.85],[4.504,2.174]])
  ventana(x,5.073,10.184,w,1.876,x<0?humo:vidrio,2,1,plomo)
 for(const z of [-8.626,-5.373,.274,4.603,8.143])costado(-6.322,5.161,z,1.553,1.261,-1)
 c(-3.921,8.703,.164,3.753,2.586,12.633,rojo)
 c(.849,8.563,1.791,5.854,2.589,13.81,tierra)
 c(-3.924,10.032,.163,3.891,.128,12.753,teja)
 c(.85,9.901,1.793,5.955,.116,13.906,arcilla)
 ventana(.713,8.62,8.716,2.993,1.163,vidrio,3)
 for(const x of [-4.164,-1.079,2.428,4.829]){
  for(const y of [1.932,5.135])ventana(x,y,-10.984,1.488,1.348,humo,3,-1)
  if(x<2)ventana(x,8.629,x< -3?-6.174:-5.151,1.846,1.203,humo,2,-1)
 }
 if(d.detalle){
  // Hiladas finas sobre los paños largos, sin reproducir avisos ilegibles.
  for(const [y,h,v,x] of [[3.561,1.18,10.97,-6.334],[6.932,1.309,11.046,-6.391]]){
   for(const s of lado)d.perfiles(.052,y+s*h*.249,v,12.693,h*.475,.022,8,true,0xc27c58)
   for(let j=0;j<15;j++)c(x,y+h*(j/15-.463),.002,.026,.012,21.828,0xb56b4f)
  }
  c(-6.315,3.16,6.672,.189,.792,2.683,0x8b9285)
  c(-6.427,3.186,6.674,.044,.459,2.453,aluminio)
  for(const z of [2.934,3.42,3.921])c(-6.385,3.693,z,.119,.281,.358,metal)
  for(const x of [-4.431,1.313,4.765])c(x,7.487,11.055,.273,.381,.139,noche)
 }
 c(-8.128,.013,-.005,3.791,.567,22.428,0xbeb7a8)
 c(.022,.047,11.639,12.903,.521,1.486,0xbcb4a2)
 for(let j=0;j<4;j++){
  const z=-10.328+j*.997
  c(-7.753,.773,z,.61,.977,.921,aluminio)
  c(-8.067,.789,z,.032,.71,.741,sombra)
  if(d.detalle)for(let k=0;k<6;k++)c(-8.099,.514+.104*k,z,.039,.028,.742,aluminio)
 }
 c(-8.705,.269,12.28,5.488,.284,1.208,losa)
 for(let j=0;j<8;j++)d.esfera(-11.039+j*.666,.532,12.249,.994,.638,.927,j%3?musgo:yerba)
 for(const [x,z,h] of [[-9.739,6.167,8.734],[-8.627,.127,7.995]]){
  d.arbol(x,z,h,'copa')
  if(d.detalle)for(const k of lado){
   d.esfera(x+.716,h*.727,z+k*1.561,3.057,2.296,3.148,k<0?musgo:yerba)
   d.viga(x,h*.229,z,x+.56,h*.61,z+k*1.433,.127,0x72593d)
  }
 }
 // Poste frente al chaflán y cadena sobre la acera de la 87.
 d.tronco(-7.716,5.014,11.673,.146,.111,10.248,ceniza)
 for(let j=0;j<5;j++){
  const x=.438+j*1.334
  d.tronco(x,.398,12.395,.039,.039,.891,aluminio)
  if(j===4||!d.detalle)continue
  for(const s of lado)d.viga(x+.667,.498,12.395,x+.667+s*.667,.783,12.395,.012,metal)
 }
 d.tronco(-1.627,1.931,12.812,.043,.043,3.773,aluminio)
 for(const y of [3.068,3.744])d.esfera(-1.627,y,12.813,.666,.666,.074,0xc7c8bb)
 d.orientar()
}

function destino(o,id,n,dir,calle,eje,elevacion,vistas,fuente,alcance){
 const [X,Z]=o,[x,z]=punto(o,...calle),[a,b]=punto(o,...eje),doble=o===milan
 const h=doble?12.672:9.996
 const q={id:'riomar-'+id,n,dir:'Calle 87 #'+dir+' · Riomar',
  x,z,a:atan2(a-x,z-b),elevacion,radio:156,ocultar:[doble?punto(o,1.25,0):[X,Z]],fuente,alcance,
  edificio:{x:X,z:Z,h,ancho:doble?39.211:12.748,nombre:n,encuadre:.462},
  alturaJuego:h,pisosJuego:doble?4:3,alto:doble?14.563:10.151,
  dibujar:doble?complejo:esquina,
  perspectivas:vistas.map(([vista,nombre,u,v,h,i,j,inclinacion,campo])=>{
   const [X1,Z1]=punto(o,u,v),[X2,Z2]=punto(o,i,j)
   return {vista,nombre,origen:[X,Z],ojo:[X1,h,Z1],rumbo:atan2(X2-X1,Z1-Z2),inclinacion,campo}
  })}
 if(doble){
  q.solidos=[[...punto(o,-19.611,10.918),...punto(o,19.572,10.918),
   ...punto(o,19.572,11.163),...punto(o,-19.611,11.163)]]
  q.altosSolidos=[2.318]
 }
 return q
}

export const rioMilan=[
 destino(milan,'milan-87','Complejo Milán','53-93 y 53-111',[1.476,18.124],[.017,6.67],-.349,[
  ['ambos','Los dos bloques',3.296,22.349,1.831,.041,6.786,-.237,74],
  ['claro','Miradores y rejas',-12.244,18.445,6.021,-9.327,6.612,-.082,56],
  ['portico','Pórtico gris',6.747,18.713,5.362,10.685,6.94,-.12,54],
  ['entrada','Acceso entre palmas',-1.948,14.023,2.413,.018,6.723,-.191,56]
 ],'https://www.ciencuadras.com/inmueble/apartamento-en-arriendo-en-riomar-barranquilla-3558541',
 'Dos bloques de cuatro pisos, reja compartida, palmas y galería central en la foto frontal. Fondo, azoteas y alturas en metros aproximados.'),
 destino(ochava,'esquina-87','Esquina de ladrillo','53-15',[-20.411,17.542],[-3.146,5.991],-.157,[
  ['conjunto','Desde la 53',-25.504,18.736,1.828,-.375,1.224,-.111,40],
  ['vidrio','Vitrinas y antepechos',-.86,19.937,4.964,.702,10.635,.068,56],
  ['costado','Costado de la 53',-15.314,-3.634,3.092,-6.04,-2.846,-.086,55]
 ],'https://www.ciencuadras.com/inmueble/apartamento-en-arriendo-en-riomar-barranquilla-2868017',
 'Foto de esquina. Vidrio verde en planta baja, vanos profundos y remate de ladrillo. Tercer piso según la oferta. Testeros interiores y medidas aproximados.')
]
