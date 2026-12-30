// Andrea y las casas de teja de la 59B. Contornos © colaboradores de
// OpenStreetMap (ODbL). Ver norte/rioAndrea.md para el alcance de cada vista.
const {cos,sin,atan2}=Math
const cal=0xf3f1e6,marfil=0xece4d0,blanco=0xe8e9e5,gris=0xb7b8b3,
 ceniza=0x858381,pizarra=0x55555b,hierro=0x2b2c2e,metal=0x565756,
 vidrio=0x344450,tinta=0x222d34,humo=0x51666c,arcilla=0x9c503e,
 cuero=0x89624c,madera=0x604636,ocre=0xe4bd72,arena=0xcab591,
 musgo=0x627639,verde=0x47713f,teja=0x9b483e
const lados=[-1,1]
const conjunto=[-2282.7,-1974.8,2.771]
// Los ejes de las tres casas de la 59B apuntan hacia esa vía.
// La cuarta abre hacia la calle 96.
const placa156=[-2281.5,-1941.7,-.32],placa164=[-2296.4,-1945.3,-.312],
 placa180=[-2305.1,-1947.1,-.31],calle96=[-2294.6,-1957.1,-1.883]
const punto=([x,z,a],u,v)=>[x+cos(a)*u+sin(a)*v,z-sin(a)*u+cos(a)*v]

function taller(d,o){
 d.orientar(...o)
 const c=(x,y,z,w,h,l,t,r=0)=>d.caja(x,y,z,w,h,l,r,t)
 function vano(x,y,z,w,h,fondo,marco=hierro,n=3,s=1){
  c(x,y,z,w,h,.099,marco)
  d.cristalClaro(x,y,z+s*.066,w-.106,h-.101,.046,fondo)
  if(!d.detalle)return
  d.perfiles(x,y,z+s*.098,w-.058,h-.044,.033,n,false,marco)
  c(x,y+h*.291,z+s*.098,w-.053,.049,.039,marco)
  c(x,y-h*.5,z+s*.032,w+.123,.073,.23,cal)
 }
 function costado(x,y,z,w,h,s,tono){
  c(x,y,z,.108,h,w,metal)
  c(x+s*.065,y,z,.045,h-.127,w-.111,tono)
  if(!d.detalle)return
  c(x+s*.093,y,z,.036,h-.083,.041,gris)
  c(x+s*.032,y-h*.5,z,.196,.09,w+.123,cal)
 }
 function macizo(x,z,w,y,t){
  c(x,y-.533,z,w,1.121,.889,t)
  c(x,y+.037,z,w+.094,.088,.947,cal)
  c(x,y+.091,z,w-.11,.055,.789,cuero)
  let n=Math.floor(w/.508)
  for(let j=0;j<n;j++){
   const u=x+w*((j+.5)/n-.5)
   d.esfera(u,y+.349,z,.716,.527+.091*cos(u),.688,j%3?verde:musgo)
   if(d.detalle)d.mata(u,y+.136,z+.173,.671+.122*sin(j),u*2.41,0x7a9147)
  }
 }
 function acceso(x,z,w,y,t){
  c(x,y-.578,z,w,1.309,.216,t)
  c(x,y+.072,z,w+.037,.087,.248,marfil)
  for(const s of lados)c(x+s*w*.5,y+.481,z,.197,2.371,.28,t)
  for(const a of [.152,1.264])c(x,y+a,z,w,.061,.081,hierro)
  if(d.detalle)d.perfiles(x,y+.701,z,w-.178,1.203,.032,22,false,hierro)
  else c(x,y+.7,z,.049,1.131,.064,hierro)
 }
 return {c,vano,costado,macizo,acceso}
}

function macetas(d,c,x,y,z){
 // En la foto de la casa se ven baldosas en damero, zócalo oscuro,
 // repisa de hierro y macetas claras sobre patas delgadas.
 c(x,y,z,3.421,.173,2.452,0xb19983)
 c(x,y+.685,z-1.121,3.398,1.241,.198,ocre)
 c(x,y+.677,z+.992,3.399,1.234,.217,ocre)
 c(x-1.596,y+.685,z,.222,1.238,2.158,ocre)
 c(x,y+.174,z-1.013,3.097,.161,.037,madera)
 c(x-1.472,y+.174,z,.036,.161,2.102,madera)
 if(d.detalle)for(let j=0;j<5;j++)for(let k=0;k<7;k++){
  const u=x-1.297+.451*k,v=z-.827+.377*j
  c(u,y+.102,v,.445,.032,.371,(j+k)%2?0xb09b82:0xbda588)
  if(j%2===0&&k%2===1)c(u,y+.124,v,.107,.021,.107,marfil,.785)
 }
 for(let j=0;j<3;j++){
  const u=x-1.151+j*.944,v=z-.476
  d.esfera(u,y+.892,v,.422,.293,.421,marfil)
  d.esfera(u,y+.975,v,.414,.085,.41,cuero)
  if(!d.detalle){c(u,y+.457,v,.039,.718,.039,metal);continue}
  for(const s of lados){
   for(let k=0;k<4;k++){
    const a=k*.966,b=a+.966
    d.viga(u+s*(.234-.105*cos(a)),y+.799+.105*sin(a),v,
     u+s*(.234-.105*cos(b)),y+.799+.105*sin(b),v,.016,metal)
   }
   d.viga(u+s*.13,y+.806,v-.124,u+s*.13,y+.806,v+.124,.019,metal)
  }
  for(const s of lados)for(const t of lados)
   d.viga(u+s*.186,y+.121,v+t*.18,u+s*.131,y+.818,v+t*.127,.016,metal)
  d.mata(u,y+.967,v,.413+.143*cos(j),j*2.68,verde)
  if(j===0)d.mata(u-.077,y+.126,v+.917,.733,.311,verde)
 }
}

// La planta del conjunto es única. Las seis casas y el paso interior se
// representan sobre el mismo zócalo sin abrir una vía de paso al tráfico.
function andrea(d){
 const {c,vano,costado,macizo,acceso}=taller(d,conjunto)
 c(-.06,-.307,-.567,19.414,1.603,25.154,gris)
 for(const s of lados){
  for(let j=0;j<3;j++){
   const retiro=s>0?(j===2?.894:.228):.067
   const x=6.411*(j-1)-.046,v=s*(7.121-retiro),b=j===1?.487:0,
    l=11.74-b-retiro*2,h=6.612+(j===1?.129:0),z=v+s*l*.5,
    t=j===1?0xe3e2dd:blanco
   c(x,h*.5-.266,v,6.398,h+.532,l,t)
   c(x,h+.081,v,6.467,.163,l+.154,cal)
   c(x,h+.193,v,6.174,.066,l-.092,(j+s)%2?ceniza:0x797778)
   for(const k of lados){
    c(x+k*3.133,h+.392,v,.145,.519,l-.055,blanco)
    c(x+k*2.853,h+.404,v+s*(l*.5-1.483),.471,.524,2.938,t)
   }
   c(x,h+.367,z,6.296,.462,.168,cal)
   c(x,h+.391,v-s*l*.5,6.408,.471,.144,t)
   c(x+.212,h+.494,v-s*1.318,2.542,.582,1.941,gris)
   c(x+.212,h+.827,v-s*1.318,2.637,.099,2.012,marfil)
   if(d.detalle){
    for(let f=0;f<3;f++)c(x-1.533+f*.267,h+.268,v+s*1.013,.066,.062,6.248,gris)
    c(x+.774,h+.919,v-s*1.324,.915,.131,1.205,pizarra)
   }
   const u=x+s*(j===1?-.536:.489)
   vano(u,4.93,z+s*.023,3.162,1.537,j===1?vidrio:tinta,cal,3,s)
   vano(x-(u>x?2.366:-2.366),4.926,z+s*.019,.88,1.528,humo,cal,2,s)
   c(x,3.534,z+s*.268,6.397,.255,.83,blanco)
   c(u,4.038,z+s*.367,3.426,.417,.156,cal)
   c(x-s*1.996,1.741,z+s*.067,1.364,2.416,.14,madera)
   c(x-s*1.806,1.931,z+s*.143,.589,1.507,.057,vidrio)
   vano(x+s*.962,1.863,z+s*.017,3.452,1.709,humo,metal,3,s)
   c(x+s*2.894,1.831,z+s*.14,.319,3.255,.526,blanco)
   c(x,2.045,v-s*l*.5,4.627,2.112,.121,vidrio)
   c(x,4.878,v-s*l*.5,4.767,1.311,.112,humo)
   if(d.detalle){
    d.perfiles(x+s*.962,1.846,z+s*.139,3.351,1.642,.037,22,false,metal)
    c(x-s*1.491,1.779,z+s*.158,.049,.435,.052,gris)
    c(x,3.383,z+s*.47,6.253,.093,.295,gris)
   }
  }
  for(const t of lados)for(let j=0;j<2;j++){
   const y=1.972+3.038*j
   for(const u of [3.462,6.055,9.672])
    costado(-.046+s*9.614,y,t*u,u===9.672?1.717:1.102,1.453,s,j?vidrio:humo)
   const recorte=s>0&&t>0?.691:0
   c(-.046+s*9.687,y-1.214,t*(7.083-recorte),.262,.139,11.389-2*recorte,cal)
  }
 }
 macetas(d,c,6.287,6.856,10.127)
 // Jardín y caseta. Se mantiene una sola entrada por la 64.
 c(-.054,.293,.06,19.368,.484,2.426,arena)
 c(-1.078,-.161,14.902,17.61,.462,4.381,gris)
 c(-1.079,.136,14.843,17.589,.148,4.15,arena)
 for(const s of lados){
  c(s*1.794,.891,16.486,.334,3.043,.411,cal)
  c(s*.822,.555,16.439,1.612,.895,.131,metal)
  for(const a of [1.112,2.024])c(s*.84,a,16.46,1.656,.063,.077,hierro)
  if(d.detalle)d.perfiles(s*.844,1.564,16.448,1.588,1.085,.036,22,false,hierro)
 }
 c(-3.155,1.181,15.209,2.529,3.159,2.651,marfil)
 c(-3.156,2.879,15.223,2.902,.237,3.058,cal)
 vano(-3.16,1.815,16.551,1.827,1.078,vidrio,metal)
 for(const [u,v] of [[-9.941,-4.451],[1.949,7.577]]){
  const m=(u+v)*.5
  macizo(m,15.149,v-u-.061,.475,blanco)
  for(let j=0;j<2;j++)acceso(u+(j+.5)*(v-u)/2,16.491,(v-u)*.5,.648,cal)
 }
 for(const [x,v,l,r] of [[-10.175,4.529,23.937,0],[9.727,1.799,18.694,0],[8.652,13.818,5.769,-.383]]){
  c(x,.219,v,.195,2.071,l,marfil,r)
  c(x,1.283,v,.263,.091,l+.042,cal,r)
 }
 d.orientar()
}

function casa(d,o){
 const {c,vano,costado,macizo,acceso}=taller(d,o)
 const grande=o===placa156,angosta=o===calle96,esquina=o===placa180
 const w=grande?13.625:angosta?5.538:esquina?8.827:7.026,
  v=grande?8.144:angosta?5.955:esquina?5.53:7.073,
  t=grande?0xefe4ce:angosta?0xdfcfb7:esquina?0xf0e3ce:0xeadbbf,
  color=grande?0x9e4935:angosta?0x884237:esquina?0x944332:0xa85240
 function ala(x1,x2,z1,z2,h,pendiente,tejas){
  const x=(x1+x2)/2,z=(z1+z2)/2,b=x2-x1,l=z2-z1,
    largo=Math.max(b,l)+.414,corto=Math.min(b,l)+.411
  c(x,h*.5-.569,z,b,h+1.138,l,t)
  c(x,h-.135,z,b+.391,.269,l+.398,cal)
  d.tejado(x,h,z,b+.416,pendiente,l+.414,tejas)
  if(!d.detalle)return
  const perfil=(u,y,r,U,Y,R,k,g)=>{
   if(b>=l)d.viga(x+u,h+y,z+r,x+U,h+Y,z+R,k,g)
   else d.viga(x+r,h+y,z+u,x+R,h+Y,z+U,k,g)
  }
  perfil(-.17*largo,pendiente,0,.17*largo,pendiente,0,.064,teja)
  for(const s of lados)for(const j of lados){
   perfil(s*largo*.5,.014,j*corto*.5,s*largo*.17,pendiente+.019,0,.063,arcilla)
   for(let k=1;k<=5;k++){
    const f=k/6
    perfil(s*largo*(.17+.33*f),pendiente*(1-f)+.013,j*corto*f*.5,
     0,pendiente*(1-f)+.013,j*corto*f*.5,.024,k%2?teja:arcilla)
   }
  }
 }
 if(grande){
  ala(-6.72,6.905,-.39,v,6.24,1.438,color)
  ala(-6.712,1.871,-8.041,-.39,6.152,1.229,teja)
 }else if(angosta)ala(-2.751,2.762,-5.963,v,6.24,1.12,color)
 else if(esquina){
  ala(-4.349,4.391,-.566,v,6.24,1.179,color)
  ala(-2.271,4.393,-5.486,-.566,6.179,.946,arcilla)
 }else{
  ala(-3.485,3.523,-3.333,v,6.24,1.299,color)
  ala(-1.888,3.504,-7.024,-3.333,6.146,.721,teja)
 }
 const a=grande?-2.31:esquina?1.243:angosta?-.816:.973,
  eje=grande?2.922:esquina?-1.72:angosta?1.486:-1.587,
  ancho=grande?4.561:esquina?3.396:angosta?2.633:3.027
 vano(a,4.583,v+.023,ancho,1.383,vidrio,cuero)
 vano(a,1.972,v+.016,ancho-.09,1.475,humo,madera)
 c(eje,1.744,v+.022,1.383,2.482,.183,madera)
 c(eje+.24,1.937,v+.127,.547,1.316,.041,vidrio)
 if(d.detalle){
  c(eje-.511,1.687,v+.155,.052,.419,.064,arena)
  for(const h of [1.017,2.63])c(eje,h,v+.135,1.247,.083,.062,cuero)
  d.perfiles(a,1.96,v+.148,ancho-.188,1.434,.037,22,false,hierro)
 }
 vano(eje,4.609,v+.033,grande?2.434:1.541,1.345,esquina?0x57777a:vidrio,cuero,2)
 if(grande){
  c(-2.313,3.259,v+.737,5.667,.243,1.772,cal)
  c(-2.306,3.584,v+1.515,5.525,.568,.181,t)
  c(-2.303,4.111,v+1.533,5.614,.077,.093,cuero)
  if(d.detalle)d.perfiles(-2.303,3.982,v+1.522,5.417,.34,.032,22,false,hierro)
  for(const s of lados)c(-2.311+s*2.689,1.824,v+1.451,.243,2.791,.256,marfil)
  vano(5.674,4.563,v+.023,1.076,1.061,humo,cuero,2)
 }else{
  c(eje,3.246,v+.583,2.271,.152,1.419,cal)
  d.tejado(eje,3.328,v+.578,2.385,.441,1.523,teja)
  c(a,3.538,v+.114,ancho+.174,.114,.367,marfil)
 }
 const fondo=grande?-8.044:esquina?-5.499:angosta?-5.968:-7.028
 for(const y of [1.829,4.629]){
  vano(grande?-2.342:esquina?1.006:angosta?.179:.734,y,fondo,2.176,1.258,humo,metal,3,-1)
  for(const s of lados){
   const b=grande?(s>0?6.912:-6.725):angosta?s*2.768:esquina?s*4.386:s*3.515
   costado(b,y,v-2.115,1.191,1.344,s,humo)
   if(angosta||grande&&s<0||esquina&&s>0||o===placa164&&s>0)
    costado(b,y,fondo+1.837,1.249,1.114,s,vidrio)
  }
 }
 const limite=angosta?10.263:grande?12.717:esquina?9.659:11.107
 c(eje,.11,(limite+v)/2,2.081,.893,limite-v,arena)
 for(let j=0;j<3;j++)c(eje,.568-.087*j,v+.664+j*.387,2.116,.108,.391,marfil)
 macizo(a,limite-.717,ancho+.407,angosta?.377:.689,t)
 const l=-w*.5,r=w*.5,m=eje-1.099,M=eje+1.099
 for(const [i,k] of [[l,m],[m,M],[M,r]]){
  if(k-i<.41)continue
  const n=Math.ceil((k-i)/3.369)
  for(let j=0;j<n;j++)acceso(i+(j+.5)*(k-i)/n,limite,(k-i)/n,angosta?.393:.661,t)
 }
 d.orientar()
}

const dron='https://blog.coninsa.co/sites/default/files/inline-images/CRH_Mapa%2520Sky96__Mesa%2520de%2520trabajo%25201-1.jpg'
function visita(id,n,dir,o,w,calle,eje,perspectivas){
 const [X,Z]=o,[x,z]=punto(o,...calle),[r,s]=punto(o,...eje)
 const h=o===conjunto?6.741:6.24
 const q={id:'riomar-'+id,n,dir:dir+' · Altos de Riomar',
  x,z,a:atan2(r-x,z-s),elevacion:o===conjunto?-.186:-.13,radio:155,
  ocultar:[[X,Z]],edificio:{x:X,z:Z,h,ancho:w,nombre:n,encuadre:.491},
  alturaJuego:h,pisosJuego:2,alto:h+(o===conjunto?1.61:1.54),
  fuente:o===conjunto?'https://www.ciencuadras.com/inmueble/casa-en-arriendo-en-altos-de-riomar-barranquilla-3162453':dron,
  alcance:o===conjunto?
   'Seis casas de dos pisos según el anuncio. Cubierta clara vista desde el parque y detalle de patio ocre. Distribución, portería y puertas aproximadas.':
   'Cubierta en el grupo de casas de teja visto desde Villa Tívoli. Identificación probable por la planta. Los vanos, el jardín y la entrada son aproximaciones.',
  dibujar:o===conjunto?andrea:d=>casa(d,o),
  perspectivas:perspectivas.map(([vista,nombre,u,v,h,i,j,inclinacion,campo])=>{
   const [a,b]=punto(o,u,v),[m,l]=punto(o,i,j)
   return {vista,nombre,origen:[X,Z],ojo:[a,h,b],rumbo:atan2(m-a,b-l),inclinacion,campo}
  })}
 if(o===conjunto){
  const muro=(u,v,x,z,w)=>{
   const m=w*.5/Math.hypot(z-v,x-u),a=(z-v)*m,b=(u-x)*m
   return [...punto(o,u-a,v-b),...punto(o,x-a,z-b),...punto(o,x+a,z+b),...punto(o,u+a,v+b)]
  }
  q.solidos=[muro(-10.175,16.49,7.577,16.49,.289),muro(-10.175,-7.44,-10.175,16.49,.212),
   muro(9.727,-7.55,9.727,11.146,.208),muro(9.727,11.146,7.577,16.49,.208),muro(-3.155,13.884,-3.155,16.55,2.529)]
  q.altosSolidos=[2.341,1.337,1.337,1.337,2.992]
 }
 return q
}

export const rioAndrea=[
 visita('andrea','Conjunto Andrea','Carrera 64 #94-189',conjunto,19.43,[-3.77,23.586],[-.2,12.607],[
  ['esquina','Desde la calle 96',16.318,6.517,6.636,6.861,3.667,.332,53],
  ['terraza','Terraza ocre',10.168,14.389,10.914,6.227,10.141,.571,38],
  ['cubiertas','Las seis casas',22.971,22.817,27.656,-.866,2.17,.653,51]
 ]),
 visita('tejas-156','Casa de dos alas','Carrera 59B #94-156',placa156,13.625,[-3.192,18.58],[-.683,8.217],[
  ['tejado','Cubierta en L',9.577,14.577,19.397,0,1.146,.656,49]
 ]),
 visita('tejas-164','Casa de alero rojo','Carrera 59B #94-164',placa164,7.026,[-1.521,16.765],[.079,7.014],[
  ['tejado','Fila de la 59B',-5.829,14.169,17.284,.105,.321,.607,48]
 ]),
 visita('tejas-180','Casa del extremo','Carrera 59B #94-180',placa180,8.827,[-3.56,15.335],[.115,5.603],[
  ['tejado','Lindero de la calle 96',-10.234,8.324,12.741,-1.191,.125,.499,46]
 ]),
 visita('tejas-26','Casa de la calle 96','Calle 96 #59B-26',calle96,5.538,[-4.741,18.533],[.076,5.918],[
  ['tejado','Tejados hacia la 59B',4.423,14.756,19.411,.065,.434,.736,47]
 ])
]
