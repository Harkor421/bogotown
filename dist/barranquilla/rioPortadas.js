// Casa de la carrera 59B y última planta sobre la 59 antes de la calle 91.
// El frente de la casa sigue fotografías de 2019. El testero de Golán se ve desde Arbebla.
// Véase norte/rioPortadas.md.
const {cos,sin,PI,atan2}=Math
const casa=[-1619.8,-1454.1,-.69949524],golan=[-2029,-1614.8,2.18438864]
const punto=([x,z,a],u,v)=>[x+u*cos(a)+v*sin(a),z-u*sin(a)+v*cos(a)]
const crema=0xf4ebdc,marfil=0xeee3cf,arena=0xe0cfb6,cal=0xf8f6ee,piedra=0xc2afa0,
 hierro=0x272328,bronce=0xc6a053,madera=0x463c3b,vidrio=0x455462,cielo=0x608aa6,
 verde=0x617538,perla=0xe9e6db
const reja=21.024

function portico(d,b){
 // Dos plantas completas y terraza sobre la cornisa. La anchura original
 // incluye las partes laterales que se cortan en la toma de la calle.
 b(0,-.142,-1.027,16.852,2.013,28.523,piedra)
 b(0,3.989,-1.045,16.849,6.328,28.482,crema)
 b(0,7.183,-1.039,17.02,.246,28.646,arena)
 b(0,7.309,-1.025,16.732,.085,28.392,piedra)
 b(0,7.507,-15.224,16.972,.646,.164,cal)
 // Patios posteriores y medianeras sin atribución fotográfica.
 for(let i=0;i<2;i++){
  const y=2.434+3.154*i
  for(const x of [-6.071,-2.842,.071,3.212,6.576]){
   b(x,y,-15.326,1.816,1.667,.145,vidrio)
   if(d.detalle)b(x,y-.892,-15.384,2.012,.12,.206,cal)
  }
  for(const s of [-1,1])for(const z of [-11.395,-6.483,1.772,8.183]){
   b(s*8.474,y,z,.128,1.294,1.59,vidrio)
   if(d.detalle)b(s*8.531,y-.697,z,.161,.116,1.76,marfil)
  }
 }
 // Columnas de dos alturas. La foto de la entrada permite ver el arco
 // rebajado por debajo del antepecho y las ventanas en los rincones.
 b(0,7.553,14.073,3.791,1.934,2.099,marfil)
 b(0,8.531,14.086,3.887,.087,2.172,cal)
 d.dintel(0,6.395,14.612,3.788,.568,1.026,0,arena)
 b(0,2.166,13.335,3.053,2.967,.351,madera)
 b(0,2.138,13.551,2.164,2.799,.144,hierro)
 for(const s of [-1,1]){
  b(s*.495,2.204,13.642,.927,2.407,.083,vidrio)
  b(s*.096,2.24,13.722,.048,.422,.061,bronce)
  b(s*1.814,4.897,13.284,.838,1.537,.164,vidrio)
  d.perfiles(s*1.814,4.897,13.397,.752,1.519,.078,5,false,hierro)
  const u=s*1.436
  d.tronco(u,3.788,14.659,.241,.241,5.909,crema)
  for(const [h,r,k] of [[.99,.335,.344],[1.221,.299,.128],[6.253,.279,.128],[6.414,.338,.222]]){
   d.tronco(u,h,14.659,r,r,k,arena)
   if(d.detalle)d.tronco(u,h+k*.5,14.659,r+.019,r+.019,.044,cal)
  }
  d.ventanaArco(s*4.481,2.179,13.246,3.71,2.496,.152,madera)
  d.ventanaArco(s*4.481,5.009,13.283,3.907,2.273,.195,hierro)
  d.ventanaArco(s*4.481,4.982,13.405,3.734,2.147,.094,vidrio)
  b(s*4.481,4.943,13.479,.071,2.241,.076,hierro)
  b(s*7.754,4.008,13.69,1.345,6.184,1.05,marfil)
  b(s*6.803,3.974,13.375,.628,6.262,.537,crema)
  if(d.detalle){
   d.perfiles(s*4.481,4.923,13.503,3.5,1.924,.06,5,false,hierro)
   d.perfiles(s*4.481,2.011,13.364,3.442,1.911,.072,3,false,hierro)
   b(s*4.481,2.896,13.366,3.592,.071,.091,hierro)
  }
  // Balcón de frente recto, pasamanos en tres costados y cantos moldurados.
  b(s*4.582,3.697,14.024,4.589,.369,1.912,arena)
  b(s*4.582,3.536,14.076,4.718,.102,2.011,cal)
  b(s*4.582,3.621,14.079,4.69,.057,1.966,piedra)
  b(s*4.582,4.746,14.886,4.47,.059,.065,hierro)
  d.verja(s*4.582,4.281,14.886,4.321,.921,.042,0,hierro)
  for(const e of [-1,1]){
   const r=s*4.582+e*2.18
   b(r,4.264,14.886,.057,.947,.06,hierro)
   b(r,4.741,14.105,.048,.061,1.601,hierro)
   if(d.detalle)for(let j=0;j<8;j++)b(r,4.278,13.485+.16*j,.031,.914,.032,hierro)
  }
  // Los aleros tienen una bóveda baja y luminaria en el intradós.
  b(s*4.647,7.113,14.041,4.685,1.356,1.597,crema)
  d.dintel(s*4.647,6.234,14.497,4.681,.658,.694,0,crema)
  d.tronco(s*4.647,6.332,14.459,.138,.138,.056,hierro)
  b(s*4.645,7.829,14.039,4.824,.086,1.722,cal)
  b(s*7.624,7.405,13.663,1.555,.964,1.127,arena)
  b(s*8.348,7.567,-.578,.17,.706,29.148,marfil)
 }
 // Vidrio y postes finos por encima de los tres antepechos.
 for(const [x,v,y,w,h] of [[0,15.069,8.571,3.596,.36],[-4.628,14.756,7.862,4.611,.634],[4.628,14.756,7.862,4.611,.634]]){
  b(x,y+h/2,v,w,h,.044,cielo)
  b(x,y+h,v,w+.102,.043,.066,cal)
  for(let j=0;j<=5;j++)b(x+(j/5-.5)*w,y+h/2,v+.043,.032,h,.047,perla)
 }
 for(let j=0;j<3;j++)b(0,.614+j*.083,15.379-.321*j,3.418,.221,1.914-.642*j,marfil)
}

function hierroForjado(d,b){
 // Fotografías tomadas durante el Carnaval. Se conserva la estructura
 // permanente, sin los paneles, personajes ni envolturas de la fiesta.
 const L=(x,y,u,h,r=.013,t=hierro)=>d.viga(x,y,reja+.079,u,h,reja+.079,r,t)
 function rosca(x,y,r,s){
  let p=x+r*s,q=y
  for(let j=1;j<=15;j++){
   const a=j*.456,t=r*(1-.044*j),u=x+s*cos(a)*t,h=y+sin(a)*t
   L(p,q,u,h);p=u;q=h
  }
  d.esfera(p,q,reja+.078,.045,.045,.044,bronce)
 }
 for(const s of [-1,1]){
  const p=s*1.383
  d.tronco(p,1.917,reja,.148,.148,2.627,crema)
  for(const [h,r,v] of [[.833,.198,.21],[3.032,.196,.071],[3.213,.19,.107],[3.329,.226,.127]])
   d.tronco(p,h,reja,r,r,v,piedra)
  b(s*4.342,.724,reja,5.71,.343,.188,arena)
  b(s*4.342,2.974,reja,5.674,.052,.078,hierro)
  d.verja(s*4.342,1.979,reja,5.603,2.187,.039,0,hierro)
  b(s*1.108,1.946,reja,.056,2.451,.087,hierro)
  b(s*3.964,1.823,reja,.073,2.379,.082,hierro)
  b(s>0?6.936:-7.714,1.847,reja,.211,2.682,.214,crema)
  if(!d.detalle)continue
  for(let i=0;i<5;i++){
   const u=s*(1.82+.637*i)
   rosca(u,3.083,.158,s)
   rosca(u,1.062,.117,-s)
  }
  // Roleos crecientes en los dos montantes que enmarcan el paso peatonal.
  for(let i=0;i<5;i++){
   const u=s*(1.576+.118*i),y=2.743-.256*i
   rosca(u,y,.111+.035*i,s)
   if(i>0)d.esfera(u,y,reja+.096,.055,.055,.036,bronce)
  }
  L(s*1.117,.769,s*.789,1.449,.025)
  L(s*.789,1.449,s*.964,2.493,.019)
  L(s*.964,2.493,s*1.13,2.873,.026)
 }
 for(let i=0;i<10;i++){
  const u=i*.224-1.12,v=u+.224
  L(u,3.243-.169*u*u,v,3.243-.169*v*v,.025)
 }
 // La huella 675003474 cruza el acceso y llega hasta el andén. En la
 // foto de 2019 hay una superficie diáfana delante de la reja.
 d.adoquin(-3.903,23.34,9.266,4.483,0xc4b4a0)
 d.adoquin(-3.941,18.92,9.228,4.116,0xd5c3a4)
 d.adoquin(1.312,19.953,1.057,10.198,0xceba9e)
 d.adoquin(.115,16.653,1.599,2.151,0xd0c0a4)
 for(const s of [-1,1])for(let i=0;i<5;i++)d.mata(s*(1.84+.379*i),.537,20.644,.486+.102*sin(i),i,verde)
 d.arbol(-5.352,21.548,5.443,'palma')
}
function frente(d){
 d.orientar(...casa)
 const b=(x,y,z,w,h,f,t)=>d.caja(x,y,z,w,h,f,0,t)
 portico(d,b)
 hierroForjado(d,b)
 d.orientar()
}

function bloque(d){
 // Altos del Golán. El costado a +X da a la calle 91. La vista desde
 // Arbebla permite separar las ventanas de los vanos de servicio.
 d.orientar(...golan)
 const b=(x,y,z,w,h,f,t)=>d.caja(x,y,z,w,h,f,0,t)
 b(0,.961,0,24.06,4.291,15.442,piedra)
 b(0,9.316,0,24.056,12.568,15.44,0xe7dfd0)
 b(0,15.604,0,24.189,.134,15.572,arena)
 // Cubierta baja a cuatro aguas, quiebre en torno al volumen técnico.
 d.tejado(7.753,15.655,.049,9.602,1.364,16.142,0xd5cabe)
 d.tejado(-4.766,15.649,.024,15.479,1.183,15.881,0xccc2b3)
 b(1.547,17.921,-3.045,5.63,4.762,5.713,perla)
 b(1.551,20.299,-3.043,5.726,.167,5.832,0x898377)
 b(4.419,18.156,-3.969,.176,.488,1.191,0x383739)
 b(4.461,18.489,-3.928,.184,.084,1.371,piedra)
 b(12.027,9.283,-.026,.146,12.535,15.497,cal)
 b(0,9.271,-7.765,24.135,12.516,.154,perla)
 // Paño claro, vano remetido de dos hojas y un vuelo hacia la esquina.
 for(const z of [-.433,2.753]){
  b(12.223,9.326,z,.428,12.643,.231,arena)
 }
 b(12.269,15.432,1.164,.411,.284,3.564,piedra)
 for(let i=0;i<5;i++){
  const y=1.613+i*3.12
  b(12.138,y,1.169,.141,1.977,2.947,vidrio)
  b(12.252,y,1.172,.224,2.134,.158,cal)
  b(12.231,y-1.084,1.172,.349,.226,3.118,piedra)
  b(12.164,y,-6.996,.171,1.567,1.192,hierro)
  b(12.127,y,-4.528,.119,1.806,.839,0x957d6d)
  for(const z of [-5.628,-6.25])b(12.154,y+.327,z,.121,.519,.349,hierro)
  if(i>0){
   b(12.151,y,6.463,.132,2.228,2.216,vidrio)
   b(12.669,y-1.271,6.483,1.426,.179,2.719,piedra)
   b(13.333,y-.934,6.491,.102,.681,2.713,0x849291)
   b(13.331,y-.557,6.493,.129,.063,2.733,hierro)
  }
  if(d.detalle){
   for(const z of [-.103,2.363])b(12.228,y,z,.051,1.934,.067,cal)
   b(12.271,y,-7.159,.071,1.473,.068,perla)
   for(let k=0;k<7;k++)b(12.235,y-.742+k*.243,-4.52,.064,.058,.845,perla)
   b(12.199,y-.513,-5.733,.269,.496,.731,arena)
   b(12.352,y-.517,-5.71,.047,.347,.519,vidrio)
  }
  for(const [x,w] of [[10.987,1.229],[6.179,1.723],[1.842,.889],[-2.506,1.79],[-7.136,1.619],[-10.538,1.41]]){
   b(x,y,-7.909,w,1.511,.216,vidrio)
   if(d.detalle){
    b(x,y,-8.048,.064,1.552,.073,perla)
    b(x,y-.782,-8.04,w+.211,.125,.173,piedra)
   }
  }
 }
 for(let j=0;j<5;j++){
  const y=1.617+j*3.12
  for(const s of [-1,1]){
   for(const x of [-10.238,-6.942,-3.562,0,3.562,6.942,10.238]){
    if(s<0||(!j&&(x===0||x< -6)))continue
    const w=x===0?1.38:2.048
    b(x,y,s*7.739,w,1.47,.159,vidrio)
    if(!d.detalle)continue
    b(x,y-.814,s*7.845,w+.201,.141,.279,arena)
    b(x-.272,y,s*7.85,.054,1.493,.085,perla)
    b(x,y+.76,s*7.822,w+.149,.079,.181,marfil)
   }
   if(s<0)for(const z of [-5.377,-1.685,1.685,5.377]){
    b(s*12.074,y,z,.144,1.418,1.953,vidrio)
    if(d.detalle)b(s*12.146,y-.756,z,.197,.126,2.102,marfil)
   }
  }
 }
 b(0,1.064,7.766,2.769,2.662,.179,madera)
 for(const s of [-1,1]){
  b(s*.655,1.16,7.885,1.172,2.354,.193,vidrio)
  b(s*1.541,1.063,7.98,.266,3.25,.681,arena)
  if(d.detalle)b(s*.122,1.104,8.022,.059,.628,.063,perla)
 }
 b(0,2.614,8.419,3.71,.252,1.665,marfil)
 b(-8.422,1.097,7.762,5.369,2.806,.162,0x776e64)
 d.perfiles(-8.422,1.105,7.887,5.256,2.678,.123,8,true,piedra)
 d.adoquin(-8.422,12.811,5.415,9.384,0xb8b1a9)
 d.adoquin(0,12.173,2.855,8.521,0xdacfbf)
 d.orientar()
}

// En la 64C los dos puntos de los directorios aparecen intercambiados
// respecto de la numeración. Se conserva sin nombre propio la esquina.
const esquina=[-1987.5,-1995.3,2.52800034]
function esquina64(d){
 d.orientar(...esquina)
 const b=(x,y,z,w,h,f,t)=>d.caja(x,y,z,w,h,f,0,t)
 b(0,6.907,-.035,21.572,17.386,18.47,0xe2dbcc)
 b(0,15.613,-.035,21.672,.192,18.611,arena)
 b(0,15.708,-.035,21.316,.093,18.178,0x95948d)
 b(0,.133,-.035,21.619,1.386,18.524,piedra)
 for(let j=0;j<5;j++){
  const y=1.621+j*3.12
  for(const s of [-1,1]){
   for(const x of [-9.226,-6.348,-2.946,0,2.946,6.348,9.226]){
    if(!j&&s>0&&(x===0||x>5))continue
    const w=Math.abs(x)>4?1.821:1.506
    b(x,y,s*9.282-.035,w,1.592,.133,vidrio)
    if(!d.detalle)continue
    b(x,y-.858,s*9.341-.035,w+.189,.111,.271,crema)
    b(x,y,s*9.37-.035,.048,1.606,.085,perla)
   }
   for(const z of [-7.224,-4.297,0,4.297,7.224]){
    const f=z===0?1.152:1.892
    b(s*10.823,y,z,.133,1.562,f,vidrio)
    if(d.detalle){
     b(s*10.908,y-.842,z,.221,.134,f+.148,marfil)
     b(s*10.936,y,z,.068,1.569,.048,perla)
    }
   }
  }
 }
 b(0,1.103,9.285,2.872,2.873,.209,madera)
 b(0,1.118,9.426,2.21,2.475,.108,vidrio)
 b(0,1.154,9.537,.117,2.641,.159,arena)
 b(0,2.643,9.784,3.116,.242,1.476,crema)
 b(7.666,.987,9.292,4.776,2.656,.258,0x696561)
 d.perfiles(7.666,.998,9.461,4.732,2.489,.069,8,true,piedra)
 d.adoquin(0,13.822,2.506,8.511,0xd4c6ab)
 d.adoquin(7.668,13.786,4.772,8.658,0xb0a794)
 d.orientar()
}
const [e,f]=punto(esquina,0,28.936),[i,j]=punto(esquina,16.417,17.22)
const [k,m]=punto(esquina,6.704,4.817)
const [x,z]=punto(casa,0,34.583),[u,v]=punto(golan,0,27.684)
const rect=(i,j,p,q)=>[...punto(casa,i,p),...punto(casa,j,p),...punto(casa,j,q),...punto(casa,i,q)]
const [a,r]=punto(casa,.0461,25.558)
export const rioPortadas=[
 {id:'riomar-59b-156',n:'Casa de la terraza de vidrio',dir:'Carrera 59B #85-156 · Riomar',
  x,z,a:-casa[2],elevacion:-.112,radio:127,alturaJuego:8.934,pisosJuego:2,
  ocultar:[casa.slice(0,2),[-1636.6,-1440.3]],dibujar:frente,
  solidos:[rect(-7.792,-.839,20.905,21.138),rect(.839,7.145,20.905,21.138)],
  alto:3.41,altosSolidos:[3.41,3.41],
  fuente:'https://carnavaldebarranquilla.org/wp-content/uploads/2019/02/WhatsApp-Image-2019-02-02-at-3.56.34-PM.jpeg',
  perspectivas:[{vista:'terraza',nombre:'Pórtico de la 59B y terraza de vidrio',
   ojo:[a,2.328,r],origen:casa.slice(0,2),rumbo:.00975-casa[2],inclinacion:-.10106,campo:60.884}],
  alcance:'Frente en 2019 sin los adornos de carnaval. Dos pisos y terraza abiertos a la calle. Antejardín estimado a partir del acceso visible. Costados y fondo estimados.'},
 {id:'riomar-golan',n:'Altos del Golán',dir:'Carrera 59 #90-131 · Altos de Riomar',
  x:u,z:v,a:-golan[2],elevacion:-.315,radio:125,alturaJuego:15.6,pisosJuego:5,
  edificio:{x:golan[0],z:golan[1],h:15.6,ancho:24.12,encuadre:.52,nombre:'Altos del Golán'},
  ocultar:[golan.slice(0,2)],dibujar:bloque,
  fuente:'https://www.fincaraiz.com.co/apartamento-en-venta-en-altos-de-riomar-barranquilla/193607417',
  perspectivas:[{vista:'arbebla',nombre:'Costado de la calle 91',origen:[-2080.3,-1634.9],
   ojo:[-2074.0553,13.969,-1640.4086],rumbo:2.069,inclinacion:-.021,campo:30.5}],
  alcance:'Cinco pisos. Testero, cubierta y costado observados desde Arbebla. Repetición inferior y acceso estimados.'},
 {id:'riomar-esquina-64c-94',n:'Edificio en la esquina de la 64C',dir:'Carrera 64C con calle 94 · Altos de Riomar',
  x:e,z:f,a:-esquina[2],elevacion:-.32,radio:128,alturaJuego:15.6,pisosJuego:5,
  edificio:{x:esquina[0],z:esquina[1],h:15.6,ancho:21.58,encuadre:.54,nombre:'Esquina de la 64C'},
  ocultar:[esquina.slice(0,2)],dibujar:esquina64,
  fuente:'https://www.openstreetmap.org/way/674393509',
  perspectivas:[{vista:'esquina',nombre:'Desde la esquina de la calle 94',origen:[i,j],ojo:[i,1.63,j],
   rumbo:atan2(k-i,j-m),inclinacion:-.396,campo:65}],
  alcance:'Planta de cinco pisos. La ubicación de los marcadores de la 64C contradice la secuencia de placas. Identidad y fachada sin confirmar.'}
]
