// Véase patiosNorte.md para plantas, fotografías y elementos estimados.
// Centro, orientación, ancho, fondo, pisos, identificador de la planta.
const torres=[
 [-2801.6,-1821.3,-1.963495,23.7,31,18,682947251],
 [-2762.7,-1805.5,-1.963495,23.7,31,18,682947250]
]
const calle107=[
 [-4075.7,-1402,-2.02485,11.1,18,3,703270353],
 [-4069.5,-1413.4,-2.03713,13.1,18.3,3,703270354],
 [-4059.1,-1433.6,-2.03713,5.8,17.1,3,703270355],
 [-4055.1,-1440.4,-2.06167,6.4,16.8,3,703270356],
 [-4048.4,-1455.9,-1.9635,7,15.8,3,703270357],
 [-4051.6,-1448.3,-1.98804,7.1,16.5,3,703270358],
 [-4045.9,-1462.1,-1.9635,5.3,16.3,3,703270359],
 [-4042.7,-1469,-1.98804,7.1,16.3,3,703270360],
 [-4083.6,-1384.2,-2.00031,16.7,17.6,3,751942765]
]
const blanco=0xf4f0e5,ocre=0xecc384,caoba=0x994f3d,crema=0xffe4b0,
 metal=0x39393a,azul=0x566876,humo=0x354351,barro=0xad5837,
 verde=0x4c6a31,madera=0x783f29,marfil=0xf5ebd3
const lados=[-1,1]
function situar(d,x,z,a){
 d.orientar(x,z,a)
 return (u,y,v,w,h,f,t=blanco)=>d.caja(u,y,v,w,h,f,0,t)
}

// Las dos plantas tienen el mismo eje. Los balcones se abren hacia las
// carreras 56 y 57. A la calle 99 dan las dos alas ciegas del testero.
function torre(d,[x,z,a,w,f,n]){
 const b=situar(d,x,z,a)
 const paso=3.1,h=n*paso,r=f*.5-.27
 // Planta de cuatro apartamentos con dos entrantes laterales.
 for(const [base,tope,color] of [[-2,12.4,caoba],[12.4,h,ocre]]){
  const y=(tope+base)*.5,t=tope-base
  b(0,y,0,17.35,t,15.74,color)
  for(const k of lados){
   b(0,y,k*9.408,17.21,t,4.325,color)
   b(k*9.217,y,0,2.82,t,13.95,color)
   for(const j of lados){
    b(k*10.067,y,j*9.238,2.943,t,4.767,color)
    b(k*5.231,y,j*13.181,6.743,t,4.098,color)
   }
  }
 }
 // En la foto desde la 57, las alas de los últimos pisos son marfil.
 // Se mantiene el cuerpo continuo de ocre para la silueta a distancia.
 const remate=h-paso*3
 for(const k of lados)for(const j of lados){
  b(k*5.231,remate+4.65,j*13.181,6.781,9.293,4.163,0xeee9db)
  b(k*10.067,remate+4.65,j*9.238,2.99,9.293,4.814,0xeee9db)
 }
 // Cornisas escalonadas en los cambios de material y bajo los áticos.
 for(const y of [12.4,remate,h]){
  const t=y===h?.34:.23
  b(0,y,0,23.64,t,23.63,marfil)
  for(const k of lados)for(const j of lados){
   b(k*5.244,y,j*13.14,7.058,t,4.52,marfil)
   if(d.detalle){
    b(k*5.244,y-.165,j*13.14,6.961,.059,4.431,0x8a7865)
    b(k*5.244,y-.233,j*13.14,7.006,.076,4.49,blanco)
    b(k*10.071,y-.208,j*9.197,3.179,.061,4.943,0xb1a496)
   }
  }
 }
 for(const k of lados){
  b(k*10.637,h*.5,0,.06,h,12.88,0x91715e)
  b(k*10.682,h*.5,0,.147,h,.242,marfil)
  // Fuste central retranqueado entre las dos alas.
  b(0,h*.5,k*7.881,3.22,h,.12,0xad8b64)
  for(const j of lados){
   b(k*11.575,h*.5,j*11.365,.215,h,.446,crema)
   b(k*8.61,h*.5,j*14.989,.123,h,.393,0xf4d498)
  }
 }
 // Repetir ventanas solo en las caras que tienen huecos en la planta.
 for(let i=0;i<n;i++){
  const y=i*paso,ph=i>=n-3
  for(const k of lados){
   const cristal=(i+2*k)%4?azul:humo
   b(k*10.713,y+1.426,0,.126,2.407,11.54,cristal)
   b(k*11.483,y+.073,0,1.871,.225,13.48,marfil)
   b(k*12.366,y+.988,0,.112,.096,13.421,blanco)
   if(!d.detalle)b(k*12.357,y+.507,0,.083,.852,13.38,0xb4ac9e)
   else{
    // Las barandas son abiertas. Cuatro secciones por nivel y dos puertas
    // correderas con un parteluz entre los apartamentos.
    b(k*12.357,y+.219,0,.071,.059,13.33,blanco)
    for(let j=-2;j<2;j++){
     const z=(j+.5)*3.314
     d.verja(k*12.366,y+.589,z,3.214,.761,.031,Math.PI*.5,0xf5f0e7)
     b(k*10.813,y+1.314,z,.088,2.201,.068,0xddd9ca)
    }
    for(const j of [-2,-1,0,1,2])b(k*12.414,y+.561,j*3.309,.072,.959,.077,blanco)
    b(k*11.538,y+1.456,0,1.822,2.803,.151,i<4?caoba:ph?marfil:0xc49668)
    if(i===3){
     for(const j of [-1.5,-.5,.5,1.5]){
      d.dintel(k*12.241,y+2.766,j*3.258,3.264,.644,.278,Math.PI*.5,caoba)
      d.dintel(k*12.389,y+2.774,j*3.258,3.278,.473,.074,marfil)
     }
    }
   }
   for(const j of lados){
    const v=j*9.181
    b(k*11.54,y+1.65,v,.156,1.492,2.925,cristal)
    b(k*8.647,y+1.617,j*13.318,.136,1.408,1.787,cristal)
    b(k*10.026,y+1.611,j*11.636,2.194,1.451,.141,cristal)
    if(i<4||ph)b(k*12.243,y+1.55,j*6.47,.331,3.072,.302,i<4?caoba:marfil)
    if(!d.detalle)continue
    b(k*11.612,y+.877,v,.178,.113,3.128,marfil)
    b(k*8.725,y+.889,j*13.318,.204,.112,2.014,marfil)
    b(k*10.037,y+.853,j*11.702,2.365,.098,.146,marfil)
    if(i<6||ph){
     b(k*11.641,y+1.645,v,.086,1.451,.081,marfil)
     b(k*10.017,y+1.616,j*11.721,.073,1.453,.054,marfil)
     b(k*12.319,y+1.555,j*3.2,.136,3.087,.125,i<4?caoba:marfil)
    }
    if(i===3)d.dintel(k*11.636,y+2.389,v,3.02,.381,.105,Math.PI*.5,marfil)
    if(i<4||ph)b(k*5.236,y+.041,j*(r+.026),6.732,.053,.103,i<4?0x803d30:0xd5ad77)
   }
  }
 }
 // Cubierta aterrazada con núcleo de ascensores por encima del alero.
 b(0,h+.182,0,17.518,.361,22.263,marfil)
 b(0,h+1.286,0,8.03,2.027,7.746,ocre)
 b(0,h+2.441,0,8.677,.318,8.476,marfil)
 for(const k of lados){
  b(k*11.816,h+.035,0,2.613,.392,14.36,marfil)
  b(k*11.667,h-.338,0,2.057,.346,13.877,0x9d8163)
 }
}

function entrada(d){
 const b=situar(d,-2838.711,-1814.281,-2.111214)
 // La reja no obstruye la vista hacia las torres.
 for(const k of lados){
  b(3.577*k,.406,-.07,.511,3.924,.776,caoba)
  b(3.577*k,2.392,-.07,.679,.151,.853,marfil)
 }
 for(const v of [.184,1.03,2.054])b(0,v,.043,6.733,.083,.115,metal)
 for(const u of [-3.312,0,3.312])b(u,1.11,.043,.091,1.944,.167,metal)
 b(-6.654,.366,.031,5.785,3.815,.852,ocre)
 b(-6.654,1.243,.466,5.641,1.826,.124,caoba)
 b(-6.654,2.31,.052,6.133,.204,1.029,marfil)
 b(-6.654,-.17,.978,5.912,1.082,1.035,marfil)
 if(d.detalle){
  for(let j=-17;j<=17;j++)if(j)b(j*.179,1.099,.044,.038,1.889,.043,metal)
  d.panel(-6.648,1.625,.546,0,5.198,.781,'99-santillana',g=>{
   g.fillStyle='#fff5d7'
   g.save();g.translate(512,0);g.scale(1.62,1);g.translate(-512,0)
   g.font='italic 600 121px Georgia,serif'
   g.textAlign='center'
   g.textBaseline='middle'
   g.fillText('Santillana',512,61,604);g.restore()
  })
  d.panel(-6.648,.97,.545,0,2.563,.313,'99-santillana-dir',g=>{
   g.fillStyle='#ffe7ad'
   g.font='bold 99px system-ui'
   g.textAlign='center'
   g.textBaseline='middle'
   g.fillText('Calle 99 • 56-48',512,67,985)
  })
  for(let j=0;j<13;j++){
   const u=-9.22+j*.427
   d.esfera(u,.476,.956,.334,.224+.057*Math.cos(6*j),.423,j%3?verde:0x778d42)
   if(j%3===2)d.esfera(u,.677,.984,.148,.143,.162,0xe7794c)
  }
 }
 for(const [u,v,h] of [[-10.03,-2.2,8.71],[-19.3,-3.63,9.72],[-28.1,-4.53,8.52],[5.16,-2.61,7.42],[15.32,-4.2,8.28],[26,-3.52,7.85]])
  d.arbol(u,v,h,'palma')
}

function piscina(d){
 // Eje de las torres. Al fondo queda libre la planta catastral 32378.
 const b=situar(d,-2838.711,-1814.281,-1.963495)
 const u=22.2,v=-34.1
 b(u,-.475,v,17.837,1.318,24.59,0xdcbaa0)
 b(u+.73,.18,v,8.543,.184,16.029,marfil)
 b(u+.73,.239,v-.41,7.846,.121,11.844,0x30adcc)
 b(u+.73,.236,v+6.39,7.846,.118,1.931,0x51bed6)
 b(u+.73,.302,v+5.433,7.918,.113,.237,marfil)
 d.tronco(17.458,.202,-30.69,1.736,1.736,.193,marfil)
 d.tronco(17.458,.295,-30.69,1.43,1.43,.087,0x4cb5ce)
 // Cubierta junto al vaso mayor, inspirada en las fotos de la Torre 2.
 for(const i of [-1,0,1])for(const k of lados)
  b(15.63+k*1.515,1.523,-37.836+i*3.814,.155,2.833,.162,madera)
 d.tejado(15.63,2.917,-37.836,4.188,1.141,9.834,barro)
 for(const k of lados)b(15.63+k*1.528,2.847,-37.836,.206,.233,9.349,madera)
 for(const z of [-25.86,-33.81,-42.76])d.arbol(30.124,z,6.24,'palma')
 if(!d.detalle)return
 for(let j=-3;j<=3;j++){
  const z=-37.836+j*1.385
  for(const k of lados)d.viga(15.63,3.995,z,15.63+k*2.062,2.924,z,.045,madera)
 }
 for(let j=-4;j<=4;j++)b(22.933,.301,v+j*1.189,7.781,.018,.033,0x72c4d8)
 for(const k of lados){
  b(u+k*8.842,.727,v,.062,.078,24.303,blanco)
  b(u+k*8.842,1.211,v,.062,.078,24.303,blanco)
  for(let j=0;j<=16;j++)b(u+k*8.842,.691,v+(j-8)*1.512,.059,1.053,.059,blanco)
 }
 for(let j=0;j<4;j++){
  const z=-38.326+j*2.917
  b(28.633,.386,z,1.976,.182,.771,marfil)
  b(29.337,.561,z,.379,.417,.766,marfil)
  b(28.439,.048,z,1.892,.599,.604,madera)
 }
}

// Calle 107. Los tres volúmenes anchos se dividen en dos crujías y los
// demás en una, para distinguir doce frentes por cada una de las plantas.
function balcon(d,b,u,y,v,w){
 b(u,y+.035,v+.473,w,.175,1.224,marfil)
 b(u,y+.323,v+1.019,w-.343,.623,.162)
 b(u,y+1.094,v+1.019,w-.341,.052,.055,metal)
 for(const k of lados){
  b(u+k*(w*.5-.071),y+.315,v+.411,.14,.608,.903,blanco)
  d.caja(u+k*(w*.5-.126),y+.326,v+.935,.248,.63,.147,k*.786,blanco)
  if(!d.detalle)continue
  b(u+k*(w*.5-.071),y+1.089,v+.424,.058,.053,1.111,metal)
  b(u+k*(w*.5-.091),y+.846,v+.986,.056,.528,.057,metal)
 }
 if(!d.detalle)return
 for(let j=-2;j<=2;j++)b(u+j*(w-.31)*.156,y+.836,v+1.021,.031,.48,.031,metal)
 for(const k of lados)d.viga(u,y+.618,v+1.04,u+k*.223,y+.866,v+1.04,.014,metal)
}

function apartamentos(d,[x,z,a,w,f,n,id]){
 const b=situar(d,x,z,a)
 const v=f*.5,h=3.12*n,m=w>10?2:1,an=w/m
 const tono=id%3===1?0xb86149:id%3===2?0xc77658:0xba5840
 b(0,h*.5-1,0,w-.064,h+2,f-.422,blanco)
 b(0,h+.106,0,w+.053,.256,f+.195,marfil)
 b(0,h+.468,0,w-.192,.514,f-.065,blanco)
 for(let j=0;j<m;j++){
  const u=(j-(m-1)*.5)*an,signo=m===2?(j?-1:1):id%2?1:-1
  const vano=u+signo*.197*an,puerta=u-signo*.218*an
  b(vano,(h+2.65)*.5,v-.097,an*.53,h-2.65,.968,tono)
  b(vano,1.219,v-.076,an*.42,3.273,.391,0xd7c5ac)
  b(puerta,1.128,v-.149,an*.252,2.316,.226,humo)
  b(puerta,.099,v+.262,an*.419,.216,1.114,marfil)
  b(puerta,2.678,v+.457,an*.523,.203,1.485,blanco)
  for(let i=0;i<n;i++){
   const y=i*3.12,cristal=(i+j+id)%3?azul:humo
   const ventana=i?v+.385:v+.131
   b(vano,y+1.607,ventana,an*.344,1.362,.138,cristal)
   b(u,y+1.578,-v+.184,an*.466,1.278,.163,cristal)
   if(i){
    b(puerta,y+1.256,v-.157,an*.287,2.347,.169,cristal)
    balcon(d,b,puerta,y,v-.164,an*.444)
   }
   if(!d.detalle)continue
   b(vano,y+.91,ventana+.106,an*.369,.083,.218,marfil)
   b(vano,y+1.603,ventana+.083,.063,1.358,.062,metal)
   b(vano,y+1.954,ventana+.092,an*.345,.053,.051,metal)
   b(puerta,y+1.218,v-.031,.069,2.296,.086,blanco)
   if(i){
    b(vano,y+.249,v+.391,an*.527,.041,.052,0x863f31)
    if((id+i+j)%3===1){
     const t=puerta+an*.116
     d.tronco(t,y+.461,v+.397,.214,.167,.626,barro)
     d.esfera(t,y+.93,v+.394,.417,.331,.341,verde)
    }
   }else{
    b(puerta+an*.088,1.141,v+.004,.044,.441,.076,0xd3b774)
    b(vano,-.118,v+.679,an*.389,.858,.893,tono)
    for(let k=-2;k<=2;k++)
     d.esfera(vano+k*.072*an,.427,v+.687,.355,.218+.087*Math.cos(id+k),.399,k%2?verde:0x688738)
   }
  }
 }
 for(const k of lados)for(let j=0;j<n;j++){
  b(k*w*.5,1.613+j*3.12,-f*.191,.126,1.203,1.598,azul)
  b(k*w*.5,1.549+j*3.12,f*.267,.118,1.294,1.985,humo)
 }
 if(id===703270354||id===703270358||id===751942765)
  d.arbol(-w*.4,v+1.72,5.643,'palma')
}
function reja107(d){
 const b=situar(d,-4056.692,-1470.276,-2.010038)
 // El punto de acceso de la cartografía es estimado.
 for(const k of lados){
  b(k*3.608,.474,-.181,.327,3.247,.411,barro)
  b(k*3.608,2.139,-.181,.424,.108,.51,marfil)
 }
 b(2.016,.461,-.198,2.871,3.228,.393,0xc46b53)
 b(2.016,2.119,-.198,2.979,.108,.495,blanco)
 b(2.016,1.315,.016,2.483,.647,.073,metal)
 for(const h of [.18,1.007,1.917])b(-1.457,h,-.079,4.117,.07,.113,metal)
 if(!d.detalle)return
 for(let j=-11;j<=11;j++)b(-1.457+j*.174,1.017,-.081,.037,1.789,.057,metal)
 d.panel(2.016,1.31,.067,0,2.381,.391,'villa-107-numero',g=>{
  g.fillStyle='#fcf4d9'
  g.font='600 106px system-ui'
  g.textBaseline='middle'
  g.textAlign='center'
  g.fillText('107 • 49E-60',512,66,998)
 })
}
export const patiosNorte=[{
 id:'villa-107-49e',n:'Conjunto Residencial Palmera Real',dir:'Calle 107 #49E-60',
 x:-4060.15,z:-1471.9,a:2.707,elevacion:-.209,radio:144,
 residenciaPropia:1244655637,alcance:'Referencia del sector',
 fuente:'https://portalhistorico.ramajudicial.gov.co/documents/39413595/70924130/08001310300320080004601.pdf/8e927cea-0010-4b39-be24-5462d279af89#page=4',
 ocultar:calle107.map(([x,z])=>[x,z]),
 dibujar(d){
  for(const p of calle107)apartamentos(d,p)
  reja107(d)
  d.orientar()
 }
},{
 id:'buena-santillana',n:'Santillana',dir:'Calle 99 #56-48',
 x:-2845.845,z:-1825.325,a:1.958,elevacion:-.244,radio:144,
 residenciaPropia:677562762,alcance:'Balcones, cornisas y rejas según vista desde la esquina. Acceso y caras ocultas aproximados',
 fuente:'https://img1.wsimg.com/blobby/go/17ebe00b-f11c-48cd-b816-fd57c33b7a36/APTO%20SANTILLANA%201505%20T2%20FICHA%2028072020.pdf',
 ocultar:torres.map(([x,z])=>[x,z]),
 dibujar(d){
  for(const p of torres)torre(d,p)
  entrada(d)
  piscina(d)
  d.orientar()
 }
},{
 id:'buena-santillana-57',n:'Santillana · Esquina de la 57',dir:'Carrera 57 con calle 99',
 x:-2829.8,z:-1862.9,a:Math.atan2(30.45,-39.87),elevacion:-.438,
 edificio:{x:-2801.6,z:-1821.3,h:55.8,ancho:32.44,encuadre:.54,nombre:'Santillana'},
 alcance:'Esquina y costado de ambas torres según una fotografía exterior. Posición aproximada del observador',
 fuente:'https://cl.theinformationspot.com/c/barranquilla/edificio-de-apartamentos/edificio-santillana'
}]
