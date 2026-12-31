import {borde56,costado56} from './rioReja56.js'
import {canchaEncanto,vistasEncanto} from './rioEncantoPatio.js'
// Intervenciones por predio de Riomar y Altos de Riomar. Las referencias
// visuales y los alcances de cada fachada se listan en riomarFotos.md.
const {atan2,cos,sin,PI,tan,hypot}=Math
const marfil=0xf8f3e6,hueso=0xe8deca,gris=0x9a9c9a,grafito=0x242b30,
  nogal=0x86513d,laton=0xd9b470,arena=0xcbad90,niebla=0xc1cbcc,luz=0xffe7ae,
  cielo=0x709ead,sombra=0x2b4354,turquesa=0x73acb2,cal=0xfffefa
const lados=[-1,1]

// +Z mira a la calle. Cota fija de la fachada para que las molduras de la
// puerta permanezcan enrasadas aun cuando el edificio pasa entre celdas.
function predio(d,x,z,a){
  d.orientar(x,z,a)
  const c=(u,y,v,w,h,f,color,r=0)=>d.caja(u,y,v,w,h,f,r,color)
  const cuerpo=(u,v,w,h,f,color)=>c(u,h/2-.7,v,w,h+1.4,f,color)
  function paño(u,y,v,w,h,div,color,marco=grafito,filas=1){
    c(u,y,v,w,h,.13,color)
    if(!d.detalle)return
    for(let i=0;i<=div;i++)c(u+(i/div-.5)*w,y,v+.088,.06,h+.05,.072,marco)
    for(let j=0;j<=filas;j++)c(u,y+(j/filas-.5)*h,v+.083,w,.061,.078,marco)
    for(let i=0;i<div;i++){
      const xx=u+w*(i/div-.5)+.11
      c(xx,y,v+.069,.109,h-.09,.014,0xabc5c6)
    }
  }
  function placa(u,y,v,w,h,t,color='#20222a',fuente='600 98px sans-serif',a=0){
    d.panel(u,y,v,a,w,h,'rio-'+t,(g)=>{
      g.fillStyle=color;g.textAlign='center';g.textBaseline='middle';g.font=fuente
      const ancho=g.measureText?.(t)?.width||980
      const escala=Math.min(6,958/ancho)
      g.scale(escala,1)
      g.fillText(t,512/escala,67,980/escala)
    })
  }
  function jardin(u,v,w,color,alto=.64){
    c(u,alto*.5-.28,v,w,alto+.56,.82,color)
    c(u,alto+.012,v,w+.047,.084,.88,hueso)
    c(u,alto+.09,v,w-.076,.121,.719,0x43312c)
    if(!d.detalle){c(u,alto+.35,v,w,.57,.61,0x557e46);return}
    const n=Math.ceil(w/.451)
    for(let i=0;i<n;i++){
      const xx=u+w*((i+.5)/n-.5)
      d.esfera(xx,alto+.223,v,.366,.303+.074*sin(i*7),.339,i%3?0x477538:0x789240)
      if(i%4===2)d.esfera(xx+.077,alto+.415,v+.173,.13,.14,.13,0xe25b46)
    }
  }
  function escalera(u,v,w,pasos,altura,fondo,color){
    for(let i=0;i<pasos;i++){
      const h=altura*(pasos-i)/pasos,Z=v+fondo*(i+.5)
      c(u,h*.5-.26,Z,w,h+.52,fondo+.03,color)
      if(d.detalle)c(u,h-.015,Z,w+.03,.053,fondo+.087,hueso)
    }
  }
  function planta(u,v,h){
    d.tronco(u,.3,v,.321,.29,.67,0x7f5a45)
    d.tronco(u,.606,v,.355,.35,.09,arena)
    if(d.detalle)for(let i=0;i<10;i++){
      const b=i*2.4,r=.49+.06*sin(i)
      d.viga(u,.49,v,u+sin(b)*r,h+.22*cos(i*3),v+cos(b)*r,.067,i%3?0x456839:0x75903d)
    }
  }
  return {c,cuerpo,paño,placa,jardin,escalera,planta}
}

// Planta con nave diagonal. Los tangentes del frente forman la rotonda,
// el alero y los cuatro peldaños concéntricos sobre el atrio.
function espiritu(d){
  borde56(d)
  const {c,cuerpo,paño,jardin}=predio(d,-2547.25,-1633.14,-2.85)
  const caliza=0xf0e9d8,hierro=0x323435
  cuerpo(0,-12.48,14.48,8.26,21.15,caliza)
  cuerpo(1.51,-23.13,24.53,8.07,22.46,caliza)
  c(3.53,2.93,-27.79,30.94,9.26,22.31,caliza,.634)
  c(3.53,7.607,-27.79,31.39,.22,22.86,hueso,.634)
  c(12.11,2.86,-19.05,10.54,8.69,13.2,caliza,.09)
  c(-18.61,2.32,-16.32,23.81,7.21,10.08,hueso,.39)
  c(-26.44,1.77,-9.96,8.44,6.26,14.26,caliza,-.296)
  c(-26.44,5.17,-9.96,8.79,.62,14.31,arena,-.296)
  for(const s of lados){
    c(s*10.54,3.28,-8.51,12.09,9.26,.72,caliza,s*.794)
    c(s*5.38,3.25,1.26,5.02,9.19,.64,caliza,-s*.759)
    cuerpo(s*6.96,-.47,.63,7.81,7.69,caliza)
    if(d.detalle)for(let i=0;i<12;i++){
      c(s*(3.976+.279*i),7.79+.031*i,1.09+.26*i,.48,.11+.061*i,.66,caliza,-s*.754)
    }
  }
  const n=d.detalle?25:13
  function arco(r,centro,y,altura,prof,angulo,color,piezas=n){
    for(let i=0;i<piezas;i++){
      const a=((i+.5)/piezas-.5)*angulo,w=2*(r+prof/2)*tan(angulo*.5/piezas)+.014
      c(sin(a)*r,y,centro+cos(a)*r,w,altura,prof,color,a)
    }
  }
  arco(3.92,-1.01,4.58,11.51,.46,PI,marfil)
  d.tronco(0,10.33,-1.01,4.067,4.067,.187,hueso)
  for(const s of lados){
    cuerpo(s*1.17,2.53,2.17,12.11,1.86,marfil)
    for(let i=0;i<9;i++)c(s*(.207+i*.237),12.07+i*.018,2.53,.251,.164+.036*i,1.86,marfil)
    c(s*.119,14.01,3.553,.049,3.81,.075,hierro)
    c(s*1.978,2.13,3.88,.581,4.59,1.21,caliza)
    c(s*1.556,2.022,2.994,.73,3.39,1.13,hueso)
    jardin(3.33*s,2.49,2.27,caliza,.972)
    // Ventanas estrechas sobre el arco de la nave.
    const a=s*.85
    for(let i=0;i<6;i++){
      c(3.24*s,1.54+i*.907,1.833,1.46,.909,.171,[0x295f86,0x307858,0x365891,0x833d3a,0x224b68,0x608364][i],a)
      if(d.detalle)c(3.31*s,1.98+i*.907,1.885,1.48,.053,.06,hierro,a)
    }
    for(const k of lados)d.viga(s*3.28+k*.492,6.53,1.89-s*k*.548,s*3.28,7.286,1.89,.088,hierro)
  }
  c(0,11.287,3.56,.218,2.82,.226,hierro)
  c(0,15.037,3.56,1.712,.231,.123,hierro)
  c(0,13.54,3.56,.058,3.37,.059,hierro)
  paño(0,1.958,3.544,2.84,2.87,2,sombra,hierro)
  c(0,3.408,3.611,3.07,.18,.16,gris)
  for(const s of lados)d.viga(s*.127,1.19,3.73,s*.127,2.13,3.73,.023,niebla)
  // Paños emplomados con remate en punta. El color pertenece a la malla,
  // no se toma la textura de la foto de referencia.
  const tonos=[0x284e6d,0x365d81,0xa25a4a,0x6d7d87,0x647454,0x28385d]
  for(let i=-5;i<=5;i++){
    const superior=8.44-Math.abs(i)*.211
    c(i*.261,(superior+4.38)/2,3.534,.261,superior-4.38,.132,tonos[(i+6)%6])
    if(d.detalle)for(let j=0;j<6;j++){
      const y=4.79+j*.58
      if(y+.278>superior)break
      c(i*.261,y,3.618,.249,.559,.043,tonos[(i*3+j+21)%6])
    }
  }
  for(let i=-2;i<=2;i++)c(i*.551,6.114,3.669,.039,3.111,.036,hierro)
  for(let i=0;i<3;i++)c(0,5.04+i*.987,3.66,2.68,.05,.063,hierro)
  for(const s of lados)d.viga(s*1.43,7.236,3.67,0,8.529,3.67,.091,hierro)
  if(d.detalle){
    d.esfera(-.05,7.379,3.687,.208,.254,.046,0xd7a680)
    d.viga(-.18,5.566,3.69,.008,6.96,3.69,.384,0xbdd5db)
    for(const s of lados)d.viga(.01,6.73,3.689,.766*s,7.19,3.689,.118,0xbdd5db)
  }
  arco(5.27,-1.061,4.49,.71,2.71,2.074,marfil)
  arco(6.626,-1.061,4.853,.078,.119,2.074,hueso)
  for(let k=0;k<4;k++){
    const y=.567-k*.16
    arco(7.21+.377*k,-2.938,y-.561,1.11,2.49,1.798,k%2?arena:0xc4b198)
    if(d.detalle)arco(8.449+.377*k,-2.938,y,.046,.14,1.798,hueso)
  }
  c(0,-.071,3.346,12.26,1.192,1.97,arena)
  for(const s of lados){
    c(s*7.421,.311,3.042,.198,1.211,3.86,hueso)
    d.viga(s*7.419,1.463,1.36,s*7.419,.882,5.69,.046,niebla)
    d.arbol(17*s,-3,7.66,'copa')
    d.arbol(20*s,-2.81,9.34,'palma')
  }
  d.orientar()
}

// Dos predios colindantes en la carrera 52. Las placas que se leen en
// las fotografías son los identificadores visibles desde la calle.
function boutique(d){
  const {c,cuerpo,paño,jardin,placa,escalera}=predio(d,-2652.52,-1134.75,2.974)
  const negro=0x252628
  cuerpo(.012,-8.39,10.014,6.36,15.81,hueso)
  cuerpo(.1,-6.52,9.87,11.63,12.02,marfil)
  c(-2.43,7.49,.14,4.827,7.87,1.314,cal)
  c(1.893,9.61,.077,4.443,3.86,1.158,marfil)
  c(-2.507,1.714,-.44,4.66,3.706,.366,grafito)
  for(let i=0;i<3;i++)d.perfiles(-2.51,.591+i*1.087,-.223,4.652,.999,.077,8,true,0x646761)
  // En el paño de entrada se ven tres divisiones verticales y la hoja
  // de la derecha tiene dos tiradores entre las bandas esmeriladas.
  d.planta('boutique-m-puerta',0,0,0,0,1,b=>{
    b(2.56,4.54,-.324,3.393,6.953,.127,0x475d6c)
    b(2.56,1.716,-.253,3.29,1.147,.037,0x829294)
    b(.242,2.238,.042,1.232,2.847,.791,cal)
    b(.288,3.463,.486,1.045,1.042,.14,0x536069)
    b(4.434,2.237,.467,.171,.317,.065,negro)
    b(3.158,2.099,-.188,.38,.164,.047,negro)
    if(!d.detalle)return
    for(let i=0;i<=3;i++)b(.86+i*1.136,4.54,-.162,.061,7.036,.047,negro)
    for(const h of [1.145,3.595,4.837,6.051,7.266]){
      b(2.562,h,-.167,3.471,.077,.065,negro)
    }
    for(const s of lados){
      b(.288+s*.533,3.463,.582,.041,1.099,.073,negro)
      b(.288,3.463+s*.532,.582,1.112,.046,.079,negro)
      b(3.158+s*.151,2.071,-.106,.034,.853,.059,cal)
      b(2.56,2.442+s*.135,-.194,3.343,.16,.042,0x869292)
    }
    b(1.176,3.365,-.183,.439,.222,.057,0xe8c827)
    b(4.441,2.264,.511,.019,.164,.014,niebla)
  })
  for(const s of lados){
    c(2.533+s*1.933,4.384,-.123,.41,8.44,1.11,cal)
  }
  c(2.44,8.029,.62,4.76,.32,2.37,cal)
  paño(-2.67,5.941,.882,3.91,2.196,3,0xb69772)
  paño(-2.511,9.849,.892,3.29,1.423,2,sombra)
  paño(.411,9.34,.817,.892,3.62,1,0x556d71)
  paño(3.062,9.46,.717,2.12,1.779,2,sombra)
  c(.013,6.644,1.069,.89,5.43,.697,niebla)
  c(.101,7.066,1.436,.405,.689,.049,grafito)
  c(3.069,11.04,1.148,3.463,.204,1.768,marfil)
  placa(.364,2.613,.468,1.044,.338,'92111','black','800 119px sans-serif')
  if(d.detalle)for(let i=0;i<5;i++)c(-4.18+i,3.53,.201,.194,.037,.223,luz)
  escalera(2.456,-.151,4.044,7,1.14,.386,0xaf8163)
  jardin(-.131,1.722,1.385,gris,.718)
  jardin(5.038,1.355,1.109,gris,1.279)
  d.esfera(-.1,1.413,1.789,.764,1.083,.659,0x4c7141)
  if(d.detalle){
    for(let i=0;i<7;i++)for(const s of lados){
      const x=2.456+1.072*s,y=1.055-.163*i,z=.258+.386*i
      d.redondo(x,y,z,.056,.056,.023,negro)
      d.redondo(x,y,z+.017,.025,.025,.023,luz)
    }
    for(let i=0;i<7;i++)d.racimo(-.107+.622*cos(i*2.367),.914+.236*i,2.201,.443,i,0xd83d65)
    d.planta('boutique-m-zocalo',0,0,0,0,1,b=>{
      b(5.02,.639,1.331,.997,1.609,2.901,0x545354)
      for(let i=0;i<8;i++){
        b(5.029,.393+.142*i,2.791,1.019,.113,.068,i%2?0x65686a:0x787678)
        b(4.496,.393+.142*i,1.341,.083,.115,2.883,i%2?0x7a7b7a:0x636467)
      }
      b(2.456,1.044,-.308,4.043,.19,.442,arena)
    })
    for(const h of [1.455,1.663,1.856,2.046])d.viga(4.966,h,1.762,8.628,h+.817,.009,.022,niebla)
    for(let i=0;i<=4;i++){
      d.tronco(4.966+.916*i,1.717+.204*i,1.762-.439*i,.021,.021,.696,niebla)
      d.mata(5.314+.241*i,1.408,1.61-i*.26,.52+.114*cos(i),i,0x733f36)
    }
    for(let i=0;i<4;i++){
      c(3.172+i*.444,.317,3.522,.042,.597,.047,nogal)
      d.mata(3.172+i*.444,.058,3.736,.436+i*.117,i,0x4c7a43)
    }
    c(3.834,.554,3.513,1.487,.111,.027,0x95563d)
  }
  // Casa de teja vista por detrás de la rampa en la foto del 92-111.
  // La última franja de su extremo derecho queda fuera de la foto.
  d.planta('boutique-m-vecina',0,0,0,0,1,b=>{
    b(8.194,1.006,-8.39,6.416,4.556,15.81,marfil)
    b(8.194,4.764,-10.656,6.416,3.102,11.269,0xf4d8c5)
    b(8.176,6.286,-10.427,6.534,.132,11.673,0x9b573d)
    b(8.203,4.955,-4.87,2.316,1.193,.252,0x3c2522)
    b(10.335,4.955,-4.886,1.418,1.022,.205,0x63362e)
    b(8.301,3.456,-2.799,6.511,.151,5.229,0xb66642)
    b(8.203,5.542,-4.782,2.509,.087,.155,nogal)
    if(!d.detalle)return
    for(let i=0;i<27;i++){
      const x=5.061+i*.238
      b(x,6.375,-4.651,.133,.061,.528,0xa75834)
      if(i%2===1)b(x,6.122,-4.78,.08,.121,.536,0x643e25)
      b(x,3.562,-.391,.116,.084,.459,0x944e26)
    }
  })
  d.tronco(9.226,6.491,-6.391,.303,.296,.343,0x226bae)
  d.verja(8.203,4.947,-4.689,2.276,1.161,.031,0,0xba8b70)
  d.perfiles(8.203,4.947,-4.664,2.295,1.162,.029,8,true,0x9f816a)
  d.perfiles(10.347,4.944,-4.735,1.344,1.011,.033,5,false,arena)
  paño(8.217,1.948,-.42,4.659,1.552,4,sombra,marfil)
  jardin(8.222,.889,4.114,arena,.491)
  d.arbol(10.41,1.961,5.857,'copa')
  d.orientar()
}

// Dos frentes en la planta 683749150. El adosado de los arcos queda a
// la izquierda del hotel al mirar desde la carrera, en la misma huella.
function nico(d){
  const {c,cuerpo,paño,jardin,placa}=predio(d,-2636.72,-1133.51,-3.126)
  const madera=0x915e49,caramelo=0xc68970,negro=0x242228
  cuerpo(.102,-7.684,10.614,6.31,14.91,hueso)
  cuerpo(-2.403,-7.323,4.542,7.86,13.467,marfil)
  // La caja de vidrio de la derecha se retira respecto al balcón.
  d.planta('nico-52-porche',0,0,0,0,1,b=>{
    b(-2.409,1.801,-.208,4.519,3.67,.124,madera)
    b(-2.399,3.319,.754,4.307,.542,1.927,madera)
    b(-.07,3.573,.731,.488,7.325,2.122,marfil)
    b(-4.584,3.585,.656,.333,7.35,2.126,marfil)
    b(-2.402,3.847,.741,4.374,.491,2.251,caramelo)
    b(-2.377,7.673,.675,4.527,.496,2.321,madera)
    b(-2.388,7.458,.709,3.956,.142,1.91,cal)
    for(const x of [-4.371,-.389])b(x,5.739,.816,.193,3.611,2.065,madera)
    b(-2.446,4.932,1.766,3.876,.056,.067,niebla)
    b(2.121,6.586,-.511,4.141,.527,.741,hueso)
    b(1.986,6.65,.226,3.715,.246,1.371,madera)
    b(1.944,3.441,.181,3.583,.419,1.66,caramelo)
    b(4.686,3.554,.061,1.531,.253,1.196,marfil)
    if(!d.detalle)return
    b(-3.94,2.51,-.112,.914,1.371,.085,negro)
    b(-2.3,.821,.065,1.149,.038,.433,grafito)
    b(-2.486,1.961,.043,.043,.711,.061,niebla)
    for(const x of [-3.244,-1.549]){
      b(x,4.151,.849,.588,.111,.615,negro)
      b(x,4.359,.578,.588,.401,.076,negro)
      for(const s of lados)b(x+s*.236,4.036,.903,.052,.245,.051,gris)
    }
    for(let i=0;i<20;i++)b(-4.384+.211*i,3.034,.757,.004,.018,1.755,nogal)
    for(const u of [1.62,4.388]){
      b(u,2.043,-.124,2.568,1.437,.043,cal)
      for(let i=0;i<6;i++)b(u,.387+.383*i,-.07,2.508,.027,.048,0xb6c2c1)
    }
    b(2.056,6.746,.926,.161,.154,.072,grafito)
    b(2.056,6.746,.973,.114,.085,.023,luz)
    b(4.631,4.134,.625,1.605,.039,.048,niebla)
    for(const x of [3.945,5.366])b(x,3.904,.616,.031,.481,.039,grafito)
  })
  paño(-2.319,1.927,-.093,2.168,2.262,3,0x506166,gris)
  d.panel(-3.94,2.51,-.056,0,.814,1.1,'nico-casa',g=>{
    g.strokeStyle='#ece4cf';g.lineWidth=14
    g.beginPath();g.moveTo(191,56);g.lineTo(512,13);g.lineTo(835,56)
    g.moveTo(306,43);g.lineTo(306,75);g.lineTo(707,75);g.lineTo(707,42);g.stroke()
    g.textAlign='center';g.fillStyle='#f3e9db';g.font='bold 26px sans-serif'
    g.save();g.scale(5,1);g.fillText('CASA NICO',102.4,113,192);g.restore()
  })
  for(const u of [1.621,4.247])c(u,1.209,-.173,2.421,2.819,.143,0xd9dede)
  placa(1.589,2.924,-.062,.413,.117,'92-99','#152328','800 94px sans-serif')
  placa(4.316,3.086,-.036,1.814,.416,'92-99','#152328','900 108px sans-serif')
  paño(-2.457,5.282,-.154,1.962,2.722,2,0x466067,niebla)
  d.cristalClaro(-2.422,4.508,1.711,3.796,.822,.056,0xa2b7b4)
  paño(2.014,5.027,-.117,3.597,2.877,2,0x99c7ce,niebla,2)
  d.cristalClaro(4.623,3.879,.612,1.557,.507,.033,0xb8dcdf)
  // Tramos separados por sombra, pasamanos derecho y rampa lateral.
  d.planta('nico-52-gradas',0,0,0,0,1,b=>{
    b(-2.32,.244,.591,1.366,.931,1.433,grafito)
    b(-2.399,.737,.707,4.024,.138,1.843,gris)
    for(let j=0;j<4;j++){
      const y=.637-.123*j
      b(-2.416,.5*y-.144,1.926+j*.631,1.216,y+.194,.634,grafito)
      b(-2.416,y,1.933+j*.631,1.777+.109*j,.118,.683,gris)
      if(d.detalle)b(-2.416,y+.026,2.278+j*.631,1.777+.109*j,.054,.045,niebla)
    }
    if(d.detalle)for(let j=0;j<18;j++){
      b(-.79,.728-j*.022,1.688+.172*j,1.149,.132,.182,gris)
    }
  })
  if(d.detalle){
    d.tronco(-2.383,3.019,1.423,.112,.112,.038,cal)
    for(const h of [.11,.362,.617,.884])d.viga(-.967,.814+h,.401,-.967,.346+h,4.542,.018,niebla)
    for(let i=0;i<4;i++)d.tronco(-.967,1.129-.141*i,.411+i*1.378,.022,.022,.931,niebla)
  }
  jardin(.321,3.987,1.661,gris,.436)
  d.esfera(.193,.992,3.996,.811,.669,.799,0x78a547)
  // Dos ventanas arqueadas con reja y un hueco rectangular sobre ladrillo.
  d.planta('nico-52-casa-teja',0,0,0,0,1,b=>{
    b(-8.391,1.024,-7.702,6.744,4.254,14.923,hueso)
    b(-8.385,4.557,-10.007,6.773,3.058,10.207,marfil)
    b(-8.375,6.076,-9.964,6.935,.196,10.9,0xb45f3c)
    b(-7.777,3.883,-4.734,1.837,1.324,.356,0xb75b41)
    b(-7.777,5.077,-4.782,1.673,1.17,.299,0x3b2e35)
    if(!d.detalle)return
    for(let i=0;i<27;i++){
      const x=-11.767+i*.263
      b(x,6.189,-4.667,.116,.069,.694,0x99472c)
      if(i%2===1)b(x,5.916,-4.69,.077,.113,.671,0x654331)
    }
    for(let j=0;j<11;j++)b(-7.777,3.312+.112*j,-4.55,1.839,.012,.024,arena)
    for(let j=0;j<7;j++)b(-7.787,4.587+.17*j,-4.578,1.699,.027,.128,negro)
  })
  for(const u of [-11.241,-10.03]){
    d.ventanaArco(u,4.819,-4.814,.886,1.392,.217,0x3d3439)
    d.perfiles(u,4.803,-4.684,.762,1.202,.051,5,false,negro)
    d.perfiles(u,4.869,-4.667,.846,.909,.035,8,true,negro)
  }
  d.perfiles(-7.777,5.086,-4.57,1.624,1.199,.058,5,false,negro)
  paño(-8.366,1.748,-.218,4.939,1.696,6,sombra,nogal)
  if(d.detalle){
    for(let j=0;j<3;j++){
      const z=1.423+2.338*j
      d.verja(-4.971,1.779,z,2.297,1.571,.051,PI/2,negro)
      c(-4.971,2.369,z,.067,.062,2.365,negro)
      for(let i=0;i<22;i++)d.tronco(-4.971,2.621,z-1.149+.10938*i,.031,.006,.146,laton)
      d.esfera(-4.639,.506,z,.513,.664,1.352,0x577534)
      d.mata(-4.612,.086,z,1.446,3+j,0x789640)
      c(-4.976,1.311,z-1.133,.136,2.723,.137,gris)
    }
    c(-4.971,2.844,3.187,.19,.352,.196,grafito)
    c(-4.967,2.875,3.196,.199,.278,.207,luz)
  }
  jardin(-8.381,1.669,4.481,arena,.378)
  d.arbol(-6.79,2.91,6.87,'palma')
  d.orientar()
}

// Encuadres de las dos fachadas, expresados en el marco de cada puerta.
function ojos52(x,z,a,tomas){
  return tomas.map(([vista,nombre,u,y,v,r,b,campo])=>({
    vista,nombre,origen:[x,z],ojo:[x+cos(a)*u+sin(a)*v,y,z-sin(a)*u+cos(a)*v],
    rumbo:atan2(sin(r-a),cos(r-a)),inclinacion:-b,campo
  }))
}
const ojosNico=ojos52(-2636.72,-1133.51,-3.126,[
  ['escalones','Placa y gradas de Casa Nico',-2.302,1.47,8.079,.04,.211,61.92],
  ['arcos','Casa de los arcos contigua al hotel',-8.418,1.845,8.872,-.027,.182,43]
])
const ojosBoutique=ojos52(-2652.52,-1134.75,2.974,[
  ['puerta','Escalera y puerta de Boutique M',2.417,1.595,6.479,-.037,.0525,60.736],
  ['teja','Tejado al costado del hotel',8.142,1.82,8.538,.035,.164,42]
])

// En Plaza 59 el local de la esquina vuelve sobre la cara perpendicular.
// Los cristales terminan detrás de la perfilería y las sillas de la terraza.
function epoca(d){
  const {c,cuerpo,paño,placa,planta,jardin}=predio(d,-1337.15,-1152.95,.897)
  const azul=0x224574,tinta=0x162f57,miel=0xae865a
  cuerpo(-.88,-4.033,21.46,5.78,7.61,marfil)
  cuerpo(-.31,-10.806,9.891,5.78,8.09,marfil)
  c(-15.414,2.171,-6.227,8.59,7.25,15.02,marfil,.267)
  c(6.13,2.23,-8.173,3.713,7.1,16.112,hueso,-.242)
  c(-.946,5.876,-3.77,21.965,.229,8.96,hueso)
  // El extremo izquierdo del volumen sigue la alineación oblicua del lote.
  for(let i=0;i<6;i++){
    const u=-18.421+i*1.151,v=2.402-.273*(u+18.421)
    c(u,2.404,v,1.142,3.683,.137,0x4f6f79,.267)
    c(u-.514,2.404,v+.276,.088,3.729,.113,marfil,.267)
    c(u,4.646,v+.191,1.211,.438,.54,hueso,.267)
  }
  paño(3.62,2.28,-.099,11.74,3.975,8,0x6794a4,niebla)
  paño(-6.47,2.19,-.118,7.24,3.767,5,0x547683,gris)
  for(const u of [-10.29,-2.549,9.549])c(u,2.316,.09,.477,4.944,.55,marfil)
  c(3.522,4.796,.348,12.38,1.147,.193,azul)
  placa(3.563,4.789,.462,5.48,1.067,'É P O C A','#ffe7ae','500 107px Georgia,serif')
  placa(-.187,4.779,.462,3.11,.495,'SPECIALTY COFFEE','#fff6dd')
  placa(7.531,4.776,.462,3.11,.495,'ALL DAY CAFÉ','#fff6dd')
  for(const s of lados){
    c(3.522,4.796+s*.513,.457,12.291,.028,.027,marfil)
    c(3.522+s*6.11,4.796,.457,.028,1.029,.027,marfil)
    c(3.51+s*.161,1.759,.091,.036,.828,.063,laton)
  }
  // Retorno del rótulo y persianas de listones orientales.
  c(9.822,4.794,-3.671,.169,1.132,7.987,tinta)
  c(9.797,2.438,-3.483,.187,3.2,7.33,0x50778b)
  placa(9.938,4.829,-2.884,5.42,1.011,'É P O C A','#ffe7ae','500 107px Georgia,serif',PI/2)
  if(d.detalle)for(let i=0;i<19;i++)c(9.939,1.107+i*.149,-3.478,.089,.071,7.31,miel)
  c(2.057,5.52,1.662,15.704,.219,4.771,marfil)
  c(2.057,5.378,1.846,15.694,.072,4.231,0xd1c3ae)
  // Pavimento, bombillas esféricas y mesas de la galería.
  c(3.472,-.33,1.96,13.19,1.182,3.919,gris)
  if(d.detalle){
    for(let j=0;j<4;j++)for(let i=0;i<13;i++)c(i-2.5,.267,j+.47,.995,.032,.957,(i+j)%2?hueso:niebla)
    for(let i=0;i<9;i++){
      c(i*1.643-4.46,5.307,3.116,.16,.063,.151,luz)
      if(i%2===0){
        const u=-1.69+i*1.299
        c(u,3.951,.483,.031,.643,.03,nogal)
        d.esfera(u,3.516,.48,.179,.18,.183,luz)
      }
    }
    for(const u of [-.358,1.359,6.087,7.795]){
      const v=2.104
      d.tronco(u,1.071,v,.461,.461,.081,nogal)
      d.tronco(u,.662,v,.045,.045,.742,grafito)
      for(const s of lados){
        c(u,.748,v+s*.732,.52,.08,.514,miel)
        c(u,1.053,v+s*.955,.53,.323,.056,nogal)
        for(const k of lados){
          c(u+k*.22,.732,v+s*.965,.045,.883,.051,grafito)
          c(u+k*.22,.513,v+s*.542,.045,.431,.043,grafito)
        }
      }
    }
    planta(-1.91,1.117,2.34);planta(8.978,.883,2.42)
    c(1.734,1.001,3.144,.761,1.253,.064,nogal)
    c(1.733,1.008,3.187,.68,1.099,.049,grafito)
    placa(1.731,1.262,3.229,.596,.32,'CAFÉ','#fff3cf')
    for(let i=0;i<6;i++)c(1.723,1.042-.082*i,3.217,.38+.12*cos(i),.021,.021,marfil)
  }
  jardin(-3.377,.677,2.359,marfil,.568)
  d.orientar()
}

function amaria(d){
  const {c,cuerpo,paño,placa,jardin,escalera}=predio(d,-2505.7,-1436.6,-2.451)
  const menta=0x598780,verde=0x365e57
  cuerpo(0,-9.041,20.56,6.627,17.396,hueso)
  cuerpo(-4.488,-3.329,11.637,6.744,5.786,menta)
  paño(-4.603,1.754,-.227,10.95,2.734,5,0x658588,marfil)
  paño(-4.59,4.961,-.213,10.855,2.014,6,0x345965,niebla)
  for(const u of [-9.923,-5.11,.585])c(u,1.542,.009,.438,3.677,.431,menta)
  c(-4.501,3.463,-.029,11.64,1.078,.736,menta)
  c(-4.501,6.339,.044,11.66,.895,.959,verde)
  for(const u of [-7.292,-1.933])for(const s of lados){
    d.viga(u+2.516*s,5.957,.02,u-2.516*s,3.969,.038,.063,verde)
  }
  c(-4.44,3.578,2.193,12.072,.155,4.624,grafito)
  for(const u of [-9.593,.324]){
    c(u,1.661,4.384,.132,4.161,.138,grafito)
    d.viga(u,3.643,4.437,-4.58,5.856,.184,.041,grafito)
  }
  for(const u of [-7.96,-4.564,-1.224])c(u,3.494,2.439,.117,.057,3.882,luz)
  placa(-4.504,4.037,4.561,6.795,1.013,'amaría','#fffefa','bold 115px Georgia,serif')
  if(d.detalle){
    for(let i=0;i<22;i++)c(-4.42,3.476,.329+i*.191,11.938,.068,.082,0x384240)
    for(let i=0;i<11;i++)c(-9.624+i,2.883,.112,.16,.086,.151,luz)
    for(let i=0;i<3;i++){
      c(-9.817,1.621+i*.086,1.889,.048,.086,3.149,menta)
      c(-4+i*.264,1.752,-.038,.028,.562,.037,niebla)
    }
  }
  jardin(-7.697,3.888,5.184,marfil,.448)
  jardin(-.616,3.864,2.308,marfil,.448)
  for(let i=0;i<20;i++)d.viga(-9.921+i*.232,.617,3.89,-9.921+i*.232+.157*cos(i),1.222+.122*cos(i),3.98,.088,verde)
  // El vecino claro de la derecha y su escalera exterior.
  paño(5.937,4.317,-.261,5.851,1.962,8,sombra,marfil,3)
  c(5.809,5.991,.681,8.68,.32,2.149,marfil)
  escalera(3.837,.011,2.075,12,2.492,.285,gris)
  for(const s of lados){
    d.viga(3.837+s,3.527,.025,3.837+s,1.101,3.377,.052,grafito)
    c(3.837+s,.571,3.384,.074,1.108,.074,grafito)
  }
  d.arbol(-9.211,5.517,6.89,'copa')
  d.orientar()
}

// Alero de entrada, jardineras de ladrillo y corredor exterior del Biffi.
// La segunda crujía es la paralela que se ve tras las astas de la plaza.
function biffi(d){
  const {c,cuerpo,paño,placa,jardin}=predio(d,-1809.03,-966.58,1.184)
  const terracota=0x9f5441
  cuerpo(0,-26.89,12.36,4.04,53.31,hueso)
  cuerpo(1.854,-48.361,16.14,4.2,10.52,hueso)
  c(0,4.034,-26.84,12.98,.26,54.52,marfil)
  paño(0,1.853,-.199,2.11,3.192,2,sombra,niebla)
  for(const s of lados){
    paño(4.104*s,1.796,-.178,3.73,1.744,3,0x69808a,marfil,2)
    jardin(3.947*s,2.814,2.946,terracota,.57)
    jardin(5.725*s,6.42,3.614,terracota,.57)
    for(let j=0;j<8;j++){
      const v=-2.62-j*5.596
      c(s*6.203,1.924,v,.118,1.644,4.378,0x518292)
      c(s*6.351,1.421,v-2.817,.24,4.28,.206,marfil)
      if(d.detalle)for(let k=0;k<4;k++)c(s*6.306,1.937,v+(k-1.5)*1.1,.116,1.815,.082,hueso)
    }
  }
  c(0,3.633,.763,13.312,.828,2.862,0xd1c9bc)
  c(0,3.551,1.72,7.061,1.126,1.692,marfil)
  if(d.detalle){
    for(let i=0;i<54;i++)c(i*.246-6.481,3.611,2.209,.07,.791,.047,hueso)
    placa(-1.915,3.562,2.585,2.749,.697,'La      Salle','#253a68','800 112px sans-serif')
    placa(1.591,3.784,2.585,3.671,.382,'Colegio Biffi - Bilingual School','#203768','600 115px sans-serif')
    placa(2.611,3.392,2.586,1.666,.376,'Barranquilla','#203768')
    c(-.388,3.538,2.586,.025,.949,.026,grafito)
    const punto=i=>[-2.111+sin(i*PI*.2)*(i%2?.191:.437),3.597+cos(i*PI*.2)*(i%2?.191:.437)]
    for(let i=0;i<10;i++){
      const [x,y]=punto(i),[X,Y]=punto(i+1)
      d.viga(x,y,2.606,X,Y,2.606,.026,laton)
    }
    for(let j=0;j<8;j++)c(0,.139,j*.76+.37,4.102,.089,.71,j%2?marfil:hueso)
  }
  c(0,-.203,5.681,14.36,.614,11.64,terracota)
  // Bandera institucional y dos banderas del patio.
  const colores=[[0xbd2d2c,0xefa82e,0xbd2d2c],[0xf1c73a,0x21488b,0xb43732],[0x2a5093,marfil,0xd4343e]]
  for(let i=0;i<3;i++){
    const u=4.093+i*1.487
    c(u,.143,9.111,.77,.789,.834,hueso)
    d.tronco(u,3.373,9.111,.044,.044,6.163,niebla)
    for(let j=0;j<3;j++)for(let k=0;k<4;k++)c(u-.204-.394*k,6.182-j*.383-k*.124,9.111+.091*sin(k*1.64),.413,.411,.061,colores[i][j],.194*cos(k*1.6))
  }
  d.arbol(-7.31,5.211,10.32,'palma')
  d.arbol(8.41,6.77,8.53,'copa')
  const b=predio(d,-1789.48,-989.983,1.184)
  b.cuerpo(0,-28.366,12.328,7.229,56.937,hueso)
  b.c(0,7.397,-28.43,13.04,.384,57.412,marfil)
  for(let i=0;i<2;i++){
    b.paño(0,1.983+i*3.319,.169,10.82,1.78,9,cielo,marfil)
    for(const s of lados)for(let j=0;j<10;j++){
      b.c(s*6.214,1.98+i*3.312,-3.251-j*5.571,.138,1.78,4.73,0x4c6f80)
      if(d.detalle)b.c(s*6.352,1.98+i*3.312,-3.251-j*5.571,.161,1.79,.078,marfil)
    }
  }
  d.orientar()
}

// Medidas de los cuerpos que flanquean la vía interior de El Encanto.
// Cada pieza es una franja de un volumen multifamiliar.
// X, Z, ángulo de la puerta, ancho del frente y fondo útil en metros.
const patios=[
  [-2331.35,-1330,.93,6.93,11.53],[-2325.09,-1336.92,.93,9.78,12.16],
  [-2319.4,-1344.85,.93,8.31,11.09],[-2315.38,-1350.83,.93,4.78,11.85],
  [-2309.96,-1356.95,.93,9.28,10.71],[-2289.9,-1388.1,.9,8.89,10.54],
  [-2283.5,-1395.9,.91,10.18,11.13],[-2279.8,-1403.9,.91,5.5,10.36],
  [-2272.8,-1409.7,.91,10.17,11.55],[-2293.54,-1310.2,-2.21,13.32,13.91],
  [-2285.39,-1321.29,-2.22,9.68,13.04],[-2279.73,-1328.9,-2.22,8.32,13.37],
  [-2272.7,-1334.05,-2.21,6.34,12.26],[-2269.6,-1342.45,-2.21,8.81,12.47],
  [-2259.05,-1358.2,-2.28,7.74,10.24],[-2252.3,-1362.7,-2.27,7.09,10.16],
  [-2248.3,-1371.1,-2.27,9.68,12.43],[-2242.2,-1379,-2.28,9.24,13.57],
  [-2235.5,-1383.5,-2.28,5.11,10.95],[-2232.5,-1391.8,-2.28,10.19,10.44]
]
function encanto(d){
  const teja=0xb96555,rosa=0xe8b7ac,calido=0xfff8e9
  // Cada fila se compone de cuerpos de vivienda y franjas estrechas
  // de escalera. No hay una numeración de bloques asociada a las huellas.
  for(const [j,[x,z,a,w,f]] of patios.entries()){
    const {c,cuerpo,jardin}=predio(d,x,z,a)
    const v=f*.5-.461,estrecha=w<6.6
    cuerpo(0,-.237,w,18.12,f-.46,rosa)
    c(0,18.203,-.23,w+.027,.176,f-.419,0xf5c6b5)
    const lado=j<9?-1:1
    const bx=lado*w*.145,wx=-lado*w*.307,ancho=Math.min(w*.475,3.97)
    // Las ventanas de las galerías dan hacia la vía interna. Los
    // huecos de atrás y los de los testeros se estiman por ritmo.
    for(let h=0;h<6;h++){
      const base=h*3.02+.136
      const alto=base+1.294
      const u=estrecha?0:bx,an=estrecha?2.244:ancho
      if(h===5||estrecha||!h)d.ventanaArco(u,alto,v+.038,an,2.299,.113,sombra)
      else c(u,alto,v+.031,an,2.348,.143,sombra)
      if(d.detalle){
        d.cuadricula(u,alto,v+.135,an,2.348,marfil)
        c(u,alto+1.209,v+.101,an+.264,.119,.24,0xf2cabc)
        c(0,alto,-f*.5-.044,w*.593,1.584,.121,sombra)
        c(0,alto-.812,-f*.5-.084,w*.628,.1,.228,calido)
      }
      if(!estrecha){
        if(!h)c(wx,9.22,v+.258,w*.263,17.761,.585,rosa)
        c(wx,alto+.147,v+.583,w*.199,1.375,.124,0x515f69)
        if(d.detalle){
          c(wx,alto+.149,v+.658,.047,1.397,.046,marfil)
          c(wx,alto+.09,v+.654,w*.2,.042,.053,marfil)
          c(wx,alto-.598,v+.689,w*.228,.123,.405,calido)
        }
        if(h){
          d.balcon(u,base,v+.087,an+.351,1,calido)
          if(h===5&&j%4!==3){
            c(u,base+1.371,v+1.261,an+.427,.618,.093,0x158664)
            c(u,base+2.417,v+.67,an+.475,.164,1.456,0xefc5b7)
            if(d.detalle)for(const s of lados)d.tronco(u+s*an*.488,base+1.754,v+1.172,.036,.034,1.512,marfil)
          }
        }else if(d.detalle){
          jardin(u,v+.571,an+.32,rosa,.332)
        }
      }else if(h){
        c(0,base+.161,v+.166,2.561,.346,.467,calido)
        c(0,base+.992,v+.349,2.648,.106,.192,calido)
        if(d.detalle)for(let i=-4;i<=4;i++)d.tronco(i*.283,base+.616,v+.339,.051,.043,.72,calido)
      }
      if(j===5||j===14){
        const s=j<9?-1:1
        for(const b of [-1,0,1]){
          const t=f*.288*b
          c(s*(w*.5+.019),alto,t,.112,1.57,1.944,sombra)
          if(d.detalle){
            c(s*(w*.5+.107),alto-.819,t,.374,.142,2.217,calido)
            c(s*(w*.5+.097),alto,t,.072,1.565,.064,marfil)
          }
        }
      }
    }
    // En las dos esquinas que miran a la 53 continúa la balaustrada.
    // La placa vecina de la derecha queda fuera del encuadre de la foto.
    if(j===0||j===9){
      const s=j===0?-1:1
      d.orientar(x,z,a+s*PI*.5)
      const frente=w*.5+.023
      for(let i=0;i<6;i++){
        const y=i*3.02+.136
        for(const t of lados){
          const u=t*f*.215
          d.ventanaArco(u,y+1.207,frente,3.17,2.236,.144,sombra)
          d.cuadricula(u,y+1.198,frente+.096,3.167,2.16,calido)
          if(i)d.balcon(u,y,frente+.077,3.58,.93,calido)
          if(i===5){
            c(u,y+1.431,frente+1.165,3.707,.577,.081,0x16826b)
            c(u,y+2.493,frente+.683,3.829,.163,1.58,0xf5d1c2)
          }
          if(d.detalle){
            c(t*(f*.5-.73),y+1.602,frente+.093,1.012,1.538,.208,sombra)
            c(t*(f*.5-.73),y+.814,frente+.174,1.294,.138,.364,calido)
          }
        }
        if(d.detalle)d.ventanaArco(0,y+1.45,frente+.042,1.136,1.871,.177,sombra)
      }
      d.orientar(x,z,a)
    }
    // Retiro de la terraza superior. La altura de los áticos es aproximada.
    if(!estrecha){
      c(wx,19.221,v-.982,w*.289,2.109,2.267,rosa)
      d.tejado(wx,20.224,v-.982,w*.317,.484,2.432,teja)
      c(wx,19.132,v+.202,w*.171,1.481,.132,sombra)
      if(d.detalle){
        c(bx,18.912,v-.026,ancho+.35,.068,.067,grafito)
        for(let i=-4;i<=4;i++)c(bx+i*ancho*.125,18.493,v-.026,.044,.84,.05,grafito)
      }
    }else{
      // Vano común del bloque con pórtico blanco y teja de barro.
      c(0,2.88,v+1.032,3.544,.427,2.13,calido)
      d.tejado(0,3.074,v+1.074,3.934,.681,2.46,teja)
      for(const s of lados){
        d.tronco(s*1.448,1.216,v+1.838,.126,.126,3.219,calido)
        c(s*1.448,2.558,v+1.838,.44,.185,.418,calido)
        d.arbol(s*2.067,v+2.293,6.6,'palma')
      }
      d.adoquin(0,v+2.2,2.636,4.352,0xb36959)
    }
  }
  accesoEncanto(d)
  canchaEncanto(d)
  d.orientar()
}

function accesoEncanto(d){
  const rosa=0xe8b7ac,teja=0xba6051,oscuro=0x372a2c
  const {c,placa}=predio(d,-2324.8,-1314.6,-.55941)
  // La garita separa las entradas. Los portones de barrotes dejan ver
  // los bloques desde la calle y no alteran el límite de colisión existente.
  c(-2.005,1.077,-1.526,3.148,4.416,4.888,rosa)
  c(-2.005,3.104,-1.526,3.404,.243,5.068,marfil)
  c(-2.005,3.299,-1.526,3.632,.161,5.256,0xf3d4c2)
  d.tejado(-2.005,3.371,-1.526,4.253,1.112,5.797,teja)
  d.ventanaArco(-2.042,1.807,.964,2.158,1.964,.158,marfil)
  d.ventanaArco(-2.042,1.806,1.046,1.963,1.778,.079,sombra)
  for(const s of lados){
    const u=-2.005+s*1.607
    for(const v of [-2.351,-.464])c(u,1.899,v,.108,1.446,1.518,sombra)
    c(u,.992,-1.526,.161,.11,4.857,marfil)
    d.arbol(-2.005+s*1.187,1.262,5.93,'palma')
  }
  c(-2.005,1.728,1.117,.068,1.751,.079,oscuro)
  for(const [u,w] of [[-5.242,3.262],[1.468,3.638],[4.994,2.059]]){
    for(const y of [.16,1.34,2.573,2.724])c(u,y,.024,w,.072,.089,oscuro)
    const n=Math.ceil(w/(d.detalle?.17:.38))
    for(let i=0;i<=n;i++)c(u+w*(i/n-.5),1.414,.027,d.detalle?.047:.085,2.834,.061,oscuro)
    c(u,1.349,.027,.099,2.698,.107,oscuro)
  }
  for(const u of [-7.088,3.637,6.311]){
    const h=u===3.637?4.18:3.579
    c(u,h*.5-.57,.008,.614,h+1.14,.676,rosa)
    for(const y of [.11,.243,h-.208,h-.074])c(u,y,.008,.853,.152,.911,marfil)
    d.esfera(u,h+.154,0,.209,.211,.209,marfil)
  }
  placa(3.637,3.398,.362,.519,.116,'90B-42','#69433b','700 96px serif')
  c(-10.11,.685,-.06,5.68,2.695,.333,rosa)
  c(-10.11,2.092,-.06,5.764,.149,.437,marfil)
  for(const u of [-9.714,-12.776])c(u,1.143,-.063,.423,3.12,.453,rosa)
  for(const u of [-6.211,1.583,4.984])d.adoquin(u,1.09,3.539,6.852,0xc38a72)
  for(const u of [-3.427,-.57,3.63])c(u,.08,2.008,.139,.118,4.074,0xdba031)
  for(let j=0;j<5;j++)for(const s of lados)d.esfera(-2+s*.574,.43,1.374+j*.558,.747,.562,.726,j%2?0x597638:0x395629)
  for(const s of lados)for(let i=0;i<3;i++)d.arbol(s*(s<0?6.362:11.22),-5.7-i*7.674,10.79+i*.932,'palma')
  // El pabellón pequeño conserva su huella y su escala propia.
  const b=predio(d,-2311.6,-1320.05,-.661)
  b.cuerpo(0,0,4.803,4.102,7.044,rosa)
  b.c(0,4.119,0,5.123,.13,7.466,marfil)
  b.paño(0,1.891,3.553,3.877,1.643,3,sombra,marfil)
  b.c(-2.421,1.873,0,.127,1.643,5.31,sombra)
}

function vista(id,n,dir,dibujar,ocultar,x,z,X,Z,elevacion,fuente){
  return {id:'riomar-'+id,n,dir,dibujar,ocultar,x,z,a:atan2(X-x,z-Z),elevacion,fuente,radio:164}
}
export const riomarFotos=[
  {...vista('espiritu-santo','Parroquia Espíritu Santo','Calle 96 #56-10 · Altos de Riomar',espiritu,[[-2541,-1619]],-2555.32,-1658.09,-2548.2,-1636.5,-.212,'https://www.escuelateologiasje.com/images/_pitagoras_website/slider-portada-parroquia.jpg'),...costado56},
  vista('epoca','Época · Plaza 59','Calle 84 #58-47 · Riomar',epoca,[[-1339,-1158]],-1316.63,-1151.8,-1334.32,-1156.49,-.104,'https://epocacafe.co/pages/epoca-plaza-59'),
  vista('amaria','Amaría Repostería','Calle 94 #53-44 · Altos de Riomar',amaria,[[-2499.9,-1429.7]],-2509.69,-1448.64,-2503.76,-1441.94,-.168,'https://amaria-reposteria.wheree.com/'),
  vista('biffi','Colegio Biffi La Salle','Calle 85 #53-71 · Riomar',biffi,[[-1834,-977],[-1815.9,-1000.8]],-1788.73,-954.1,-1808.06,-966.21,-.032,'https://www.elheraldo.co/tags/colegio-biffi-la-salle/'),
  {...vista('encanto','El Encanto','Carrera 53 #90B-42 · Altos de Riomar',encanto,[[-2311.6,-1320.05],...patios.map(p=>p.slice(0,2))],-2326.1,-1304.98,-2323.08,-1316.08,-.237,'https://cdn2.infocasas.com.uy/repo/img/67577ca4730a9_infocdn__413-2-104163136jpg.jpg'),residenciaPropia:845263051,radio:250,perspectivas:vistasEncanto},
  {...vista('boutique-m','Hotel Boutique M','Carrera 52 #92-111 · Altos de Riomar',boutique,[[-2657,-1127.3]],-2649.1,-1151.54,-2652.5,-1134.75,-.208,'https://destinia.com/es/hoteles/america-del-sur/colombia/atlantico/barranquilla/boutique-m/ho-747891'),perspectivas:ojosBoutique},
  {...vista('casa-nico','Hotel Casa Nico','Carrera 52 #92-99 · Altos de Riomar',nico,[[-2633.4,-1125.9]],-2634.66,-1151.76,-2636.72,-1133.51,-.118,'https://www.booking.com/hotel/co/casa-nico.en-gb.html'),perspectivas:ojosNico}
]
