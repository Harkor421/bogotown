import {santillanaPatio} from './santillanaPatio.js'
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
 // Vista desde los juegos, abril de 2026. Conservar las molduras y
 // suavizar el contraste entre el cuerpo y los cuatro niveles de arcos.
 const zocalo=0xc8c0ae,cuerpo=0xd4cdc0,ala=0xeee7db,moldura=0xf4f1e9
 const b=situar(d,x,z,a)
 const paso=3.1,h=n*paso,r=f*.5-.27
 // Planta de cuatro apartamentos con dos entrantes laterales.
 for(const [base,tope,color] of [[-2,12.4,zocalo],[12.4,h,cuerpo]]){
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
 // En la foto desde la 57, las alas de los últimos pisos son claras.
 // Se mantiene el volumen continuo para la silueta a distancia.
 const remate=h-paso*3
 for(const k of lados)for(const j of lados){
  b(k*5.231,remate+4.65,j*13.181,6.781,9.293,4.163,0xeee9db)
  b(k*10.067,remate+4.65,j*9.238,2.99,9.293,4.814,0xeee9db)
 }
 // Cornisas escalonadas en los cambios de material y bajo los áticos.
 for(const y of [12.4,remate,h]){
  const t=y===h?.34:.23
  b(0,y,0,23.64,t,23.63,moldura)
  for(const k of lados)for(const j of lados){
   b(k*5.244,y,j*13.14,7.058,t,4.52,moldura)
   if(d.detalle){
    b(k*5.244,y-.165,j*13.14,6.961,.059,4.431,0x8a7865)
    b(k*5.244,y-.233,j*13.14,7.006,.076,4.49,blanco)
    b(k*10.071,y-.208,j*9.197,3.179,.061,4.943,0xb1a496)
   }
  }
 }
 for(const k of lados){
  b(k*10.637,h*.5,0,.06,h,12.88,0x9f998f)
  b(k*10.682,h*.5,0,.147,h,.242,moldura)
  // Fuste central retranqueado entre las dos alas.
  b(0,h*.5,k*7.881,3.22,h,.12,0xbdb5a9)
  for(const j of lados){
   b(k*11.575,h*.5,j*11.365,.215,h,.446,ala)
   b(k*8.61,h*.5,j*14.989,.123,h,.393,0xece6db)
  }
 }
 // Repetir ventanas solo en las caras que tienen huecos en la planta.
 for(let i=0;i<n;i++){
  const y=i*paso,ph=i>=n-3
  for(const k of lados){
   const cristal=(i+2*k)%4?azul:humo
   b(k*10.713,y+1.426,0,.126,2.407,11.54,cristal)
   b(k*11.483,y+.073,0,1.871,.225,13.48,moldura)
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
    b(k*11.538,y+1.456,0,1.822,2.803,.151,i<4?zocalo:ph?moldura:0xd4cdc0)
    if(i===3){
     for(const j of [-1.5,-.5,.5,1.5]){
      d.dintel(k*12.241,y+2.766,j*3.258,3.264,.644,.278,Math.PI*.5,zocalo)
      d.dintel(k*12.389,y+2.774,j*3.258,3.278,.473,.074,moldura)
     }
    }
   }
   for(const j of lados){
    const v=j*9.181
    b(k*11.54,y+1.65,v,.156,1.492,2.925,cristal)
    b(k*8.647,y+1.617,j*13.318,.136,1.408,1.787,cristal)
    b(k*10.026,y+1.611,j*11.636,2.194,1.451,.141,cristal)
    if(i<4||ph)b(k*12.243,y+1.55,j*6.47,.331,3.072,.302,i<4?zocalo:moldura)
    if(!d.detalle)continue
    b(k*11.612,y+.877,v,.178,.113,3.128,moldura)
    b(k*8.725,y+.889,j*13.318,.204,.112,2.014,moldura)
    b(k*10.037,y+.853,j*11.702,2.365,.098,.146,moldura)
    if(i<6||ph){
     b(k*11.641,y+1.645,v,.086,1.451,.081,moldura)
     b(k*10.017,y+1.616,j*11.721,.073,1.453,.054,moldura)
     b(k*12.319,y+1.555,j*3.2,.136,3.087,.125,i<4?zocalo:moldura)
    }
    if(i===3)d.dintel(k*11.636,y+2.389,v,3.02,.381,.105,Math.PI*.5,moldura)
    if(i<4||ph)b(k*5.236,y+.041,j*(r+.026),6.732,.053,.103,i<4?0xaea497:0xc8c2b7)
   }
  }
 }
 // Cubierta aterrazada con núcleo de ascensores por encima del alero.
 b(0,h+.182,0,17.518,.361,22.263,moldura)
 b(0,h+1.286,0,8.03,2.027,7.746,cuerpo)
 b(0,h+2.441,0,8.677,.318,8.476,moldura)
 for(const k of lados){
  b(k*11.816,h+.035,0,2.613,.392,14.36,moldura)
  b(k*11.667,h-.338,0,2.057,.346,13.877,0xb6afa1)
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

// Calle 107. En las panorámicas desde La Ría se distingue la larga
// pendiente hacia Alpha y, sobre la 107, varios salientes de teja.
// La galería de Elisa permite limitar la altura de las dos primeras.
function tejados107(d,b,w,f,h,m,id){
 const v=f/2,centro=-1.438,fondo=f-2.138
 const teja=id%2?0xb56043:0xb96348,canto=0x814331
 // Los extremos se cierran con dos aguas. La cara de hastial queda
 // entre los dos faldones. Las crujías dan al lado positivo de v.
 b(0,h-.028,centro,w+.257,.19,fondo+.014,canto)
 d.tejado(0,h+.034,centro,w+.294,1.04,fondo,teja,true)
 d.viga(-w*.5-.143,h+1.074,centro,w*.5+.143,h+1.074,centro,.107,0x9a4e35)
 for(let i=0;i<m;i++){
  const ancho=w/m,x=(i-(m-1)*.5)*ancho
  b(x,h-.21,v-1.243,ancho-.265,.198,5.123,canto)
  d.tejado(x,h-.124,v-1.243,ancho-.23,.923,5.159,i?teja:0xc56c4a)
  if(!d.detalle)continue
  b(x,h-.336,v+1.272,ancho-.316,.114,.129,0x713c2b)
  for(const k of [-1,1])b(x+k*ancho*.342,h-.447,v+1.071,.118,.189,.454,canto)
 }
}
function apartamentos(d,[x,z,a,w,f,n,id]){
 const b=situar(d,x,z,a),v=f/2,paso=2.59,h=n*paso,m=w>10?2:1,an=w/m
 const pared=id%3===1?0xe5bc86:id%3===2?0xe7c392:0xe7c08c
 const borde=0xf4dbb5,pardo=0x583e32
 b(0,h*.5-.86,0,w-.124,h+1.72,f-.387,pared)
 b(0,.014,0,w-.027,.912,f-.263,0xb38e69)
 tejados107(d,b,w,f,h,m,id)
 // No hay fotografía del acceso a cada apartamento. Se mantiene
 // la distribución de doce vanos por nivel y se estiman los bajos.
 for(let j=0;j<m;j++){
  const u=(j-(m-1)*.5)*an,signo=m===2?(j?-1:1):id%2?1:-1
  const vano=u+signo*.197*an,puerta=u-signo*.218*an
  b(vano,h*.5-.098,v-.102,an*.51,h-.234,.823,pared)
  b(puerta,1.117,v-.182,an*.252,2.243,.214,pardo)
  b(puerta,.076,v+.239,an*.419,.183,1.087,marfil)
  for(let i=0;i<n;i++){
   const y=i*paso,cristal=(i+j+id)%3?0x495352:0x373d41
   b(vano,y+1.411,v+.315,an*.33,1.248,.12,cristal)
   b(u,y+1.423,-v+.184,an*.445,1.219,.163,cristal)
   b(vano,y+.777,v+.37,an*.37,.086,.198,borde)
   if(i){
    b(puerta,y+1.076,v-.159,an*.288,2.153,.157,cristal)
    b(puerta,y-.038,v+.433,an*.422,.189,1.288,borde)
    b(puerta,y+.29,v+.977,an*.397,.543,.154,pared)
    b(puerta,y+.983,v+.974,an*.399,.052,.067,pardo)
    for(const k of lados){
     b(puerta+k*an*.19,y+.296,v+.404,.134,.58,1.118,pared)
     b(puerta+k*an*.19,y+.768,v+.975,.046,.461,.057,pardo)
    }
   }
   if(!d.detalle)continue
   b(vano,y+1.405,v+.392,.059,1.238,.06,borde)
   b(vano,y+1.746,v+.389,an*.33,.048,.05,borde)
   b(puerta,y+1.143,v-.063,.066,2.121,.086,borde)
   b(u,y+1.406,-v+.089,.075,1.22,.066,marfil)
   if(i){
    for(let k=-3;k<=3;k++)b(puerta+k*an*.047,y+.768,v+.972,.026,.431,.04,pardo)
    if((id+i+j)%3===1){
     d.tronco(puerta,y+.377,v+.486,.205,.16,.602,barro)
     d.esfera(puerta,y+.848,v+.484,.403,.316,.331,verde)
    }
   }else{
    b(puerta+an*.088,1.062,v-.033,.045,.382,.063,0xd3b774)
    b(vano,-.118,v+.679,an*.389,.858,.893,barro)
    for(let k=-2;k<=2;k++)
     d.esfera(vano+k*.072*an,.427,v+.687,.355,.218+.087*Math.cos(id+k),.399,k%2?verde:0x688738)
   }
  }
 }
 // En el testero junto a la 49E asoman huecos en sombra y pilastras
 // claras bajo el alero. Las demás caras de los testeros se estiman.
 for(const k of lados)for(let j=0;j<n;j++){
  const y=1.421+j*paso
  for(const l of lados){
   const z=l*f*.212
   b(k*(w*.5-.049),y,z,.12,1.298,2.14,0x4b433d)
   b(k*(w*.5+.037),y-.632,z,.213,.096,2.314,borde)
   if(d.detalle)b(k*(w*.5+.019),y,z,.057,1.284,.071,pardo)
  }
 }
 if(id===751942765)for(const t of [-.452,-.095,.095,.452])
  b(w*.5-.018,h*.5,t*f,.196,h-.054,.48,borde)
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
 residenciaPropia:1244655637,pisosJuego:3,alturaJuego:8.844,
 alcance:'Tejas y testero vistos desde La Ría y Elisa · acceso y fachadas estimados',
 perspectivas:[{vista:'cubiertas',nombre:'Tejados de Palmera Real',origen:[-4083.6,-1384.2],
  ojo:[-4128,27,-1348],rumbo:.718,inclinacion:.279,campo:39,encuadre:.41}],
 fuente:'https://www.fincaraiz.com.co/apartamento-en-venta-en-villa-santos-barranquilla/191707653',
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
  d.orientar()
 }
},{
 id:'buena-santillana-57',n:'Santillana · Esquina de la 57',dir:'Carrera 57 con calle 99',
 x:-2829.8,z:-1862.9,a:Math.atan2(30.45,-39.87),elevacion:-.438,
 edificio:{x:-2801.6,z:-1821.3,h:55.8,ancho:32.44,encuadre:.54,nombre:'Santillana'},
 alcance:'Esquina y costado de ambas torres según una fotografía exterior. Posición aproximada del observador',
 fuente:'https://cl.theinformationspot.com/c/barranquilla/edificio-de-apartamentos/edificio-santillana'
},santillanaPatio]
