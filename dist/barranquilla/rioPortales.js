// Dos accesos en Altos de Riomar. Fotos, discrepancias de dirección
// y límites de la reconstrucción en norte/rioPortales.md.
const {sin,cos}=Math
const marfil=0xf6f3e8,blanco=0xf9f9f6,gris=0x9b9e9e,
      cristal=0x284559,acero=0xc0c6c4,carbon=0x272830

function frente(d){
 const c=(x,y,z,w,h,f,t)=>d.caja(x,y,z,w,h,f,0,t)
 function ventana(x,y,z,w,h,n,t=cristal,m=acero){
  c(x,y,z,w,h,.084,t)
  if(!d.detalle)return
  for(let i=0;i<=n;i++)c(x+w*(i/n-.5),y,z+.057,.047,h,.037,m)
  for(const s of [-1,1])c(x,y+s*h/2,z+.062,w+.049,.054,.04,m)
 }
 function seto(x,y,z,w,flores){
  const n=Math.ceil(w*(d.detalle?4.1:1.44))
  for(let i=0;i<n;i++){
   const u=x+w*((i+.5)/n-.5),v=z+.089*cos(i*2.431),h=y+.062*sin(7.314*u)
   d.esfera(u,h,v,.725*w/n,.234,.286,i%2?0x6d9238:0x547d34)
   if(flores&&d.detalle&&i%2)for(let k=0;k<4;k++){
    d.esfera(u+.095*sin(k*2.13),h+.131+.063*sin(k*1.765),v+.168+.072*cos(k*2.13),.061,.065,.069,k%3?0xcc4324:0xe89423)
   }
  }
 }
 return {c,ventana,seto}
}

function portarossa(d){
 const {c,ventana,seto}=frente(d)
 const X=-2398.1,Z=-1671.5,A=2.803304
 const teja=0xaa5438,arcilla=0xb76040,cemento=0xaba89f,
       piedra=0xe6dec9,oscuro=0x20323b,rojo=0xb63422
 d.orientar(X,Z,A)
 // La losa de los balcones arranca encima de la portería. La última
 // hilera se interrumpe a la derecha, donde baja el marco de ladrillo.
 c(0,13.39,-2.713,12.174,29.38,19.975,teja)
 c(0,15.903,9.134,12.148,24.262,3.758,marfil)
 for(const s of [-1,1]){
  const h=s<0?28.08:25.439
  c(s*5.034,(h+3.575)/2,11.824,2.101,h-3.575,2.006,arcilla)
  if(d.detalle)for(let i=0;i<Math.floor((h-3.608)/.109);i++){
   const y=3.643+i*.109
   c(s*5.034,y,12.833,2.09,.014,.016,0xb77960)
   // Juntas alternadas en la zona que se ve a pie.
   if(i<47)for(let j=0;j<7;j++){
    c(s*5.034-.936+j*.287+(i%2)*.143,y+.054,12.835,.013,.099,.014,0xb77960)
   }
  }
  for(let j=0;j<9;j++){
   const y=3.821+j*2.662
   for(const z of [-10.771,-7.234,-2.142,2.728,6.21,9.144]){
    c(s*6.108,y+1.321,z,.086,1.279,1.994,cristal)
    if(d.detalle)c(s*6.155,y+1.319,z,.037,1.281,.053,acero)
   }
   for(const u of [1.567,4.367]){
    c(s*u,y+1.356,-12.728,1.822,1.26,.097,cristal)
   }
   if(j===8&&s===1)continue
   const x=s*2.439
   ventana(x,y+1.307,11.046,2.711,2.203,3,j%3?oscuro:cristal)
   c(x,y,11.851,3.247,.495,1.879,blanco)
   c(x,y+.697,12.708,3.224,.897,.058,j%3?0x407880:0x386671)
   c(x,y+1.139,12.708,3.245,.062,.091,acero)
   if(d.detalle){
    for(const a of [-.548,.548])c(x+a,y+.697,12.752,.029,.899,.029,0x467276)
    c(x,y-.271,11.681,3.205,.056,.791,0xdddcd5)
   }
  }
  c(s*2.451,h-.371,11.837,3.496,.741,1.949,arcilla)
 }
 c(-.067,15.848,11.945,1.819,24.534,2.072,cemento)
 c(-.886,15.859,13.073,.204,24.602,.228,0xbcb7ac)
 if(d.detalle){
  for(let k=0;k<22;k++)c(.012,4.032+k*1.113,12.994,1.667,.023,.031,0x88887e)
  for(let k=0;k<9;k++){
   c(-.78,3.821+k*2.662,13.195,.039,.674,.022,gris)
  }
 }
 // Vestíbulo retirado y recepción visible por el centro del vano.
 c(0,-.172,10.552,12.126,1.944,6.641,piedra)
 c(0,3.598,10.062,12.158,.341,5.474,blanco)
 c(-2.712,2.167,11.334,6.618,2.789,1.163,teja)
 ventana(-2.832,2.276,11.943,3.802,1.174,3,oscuro)
 c(5.271,2.167,11.352,1.44,2.791,1.128,rojo)
 c(2.563,2.137,7.315,4.097,2.716,.13,piedra)
 c(4.557,2.136,9.101,.238,2.719,3.631,marfil)
 c(.588,2.123,9.09,.263,2.795,3.697,marfil)
 c(1.341,2.132,7.974,.812,2.719,1.238,0xc2ac8b)
 c(3.322,1.261,8.852,2.051,.927,.679,0x91502c)
 c(3.319,1.377,8.898,2.043,.641,.673,0x313237)
 c(3.321,1.755,8.893,2.122,.064,.743,0x94a7a6)
 ventana(3.228,2.432,7.398,2.009,1.262,3,0x7e9198)
 for(const x of [1.016,4.163])ventana(x,2.109,11.399,.857,2.654,1,oscuro)
 c(2.587,3.269,11.396,2.302,.309,.109,0x3d666d)
 if(d.detalle){
  for(const x of [1.849,3.301]){
   c(x,1.942,11.433,.044,.811,.049,acero)
   d.tronco(x,3.396,10.537,.102,.102,.042,0xffefd1)
  }
  for(let k=0;k<19;k++)c(1.341,.865+.136*k,8.613,.811,.094,.061,k%3?0xd3ba95:0xdec6a3)
 }
 // Gradas claras y dos niveles de jardineras. El andén cae hacia el norte.
 for(let j=0;j<9;j++){
  const z=14.037+.389*j,h=.772-.165*j
  c(2.444,(h-1.071)/2,z,4.097,h+1.071,.397,piedra)
  c(2.442,h+.024,z,4.104,.062,.408,marfil)
 }
 for(const j of [0,4,8]){
  const z=14.037+.389*j,h=.772-.165*j
  d.viga(4.406,h,z,4.406,h+.942,z,.038,acero)
 }
 d.viga(4.406,1.796,13.839,4.406,.327,17.304,.046,acero)
 for(const [x,w] of [[-2.831,6.343],[5.289,1.525]]){
  for(const j of [0,1]){
   const h=.967-j*.707,z=13.822+j*1.789
   c(x,(h-1.143)/2,z,w,h+1.143,2.138,teja)
   c(x,h+.037,z,w+.104,.104,2.178,cemento)
   seto(x,h+.236,z+.501,w-.073)
  }
  seto(x,-.261,17.308,w-.026,true)
 }
 d.adoquin(2.441,18.19,4.367,1.643,0xbbb8ad)
 terraza(d,c)
 d.orientar()
 d.arbol(X-4.301*cos(A)+17.767*sin(A),Z+4.301*sin(A)+17.767*cos(A),4.468,'palma')
}

function terraza(d,c){
 // El proyecto muestra una piscina longitudinal y una zona de reposo.
 // La orientación es una aproximación. Mantener el agua en la propia losa.
 c(0,28.062,-.182,12.137,.12,23.554,marfil)
 c(-2.988,28.147,.363,4.046,.103,10.325,0x3d838f)
 for(const s of [-1,1]){
  c(-2.988+s*2.06,28.193,.363,.14,.154,10.391,blanco)
  c(-2.988,28.195,.363+s*5.19,4.257,.147,.146,blanco)
  c(s*5.914,28.671,-.103,.071,1.073,23.634,0x7faeb3)
  c(s*5.916,29.214,-.103,.109,.064,23.644,blanco)
  c(0,28.671,-.103+s*11.784,11.818,1.073,.071,0x7faeb3)
  c(0,29.214,-.103+s*11.784,11.829,.064,.105,blanco)
 }
 if(!d.detalle)return
 for(let i=0;i<22;i++){
  const v=-4.188+i*.443
  for(let k=0;k<5;k++){
   c(-4.332+k*.673+.233*sin(2.38*i+k),28.203,v+.133*cos(4.412*k+i),.361,.011,.047,i%2?0x5c97a1:0x669fa7)
  }
 }
 for(const z of [-3.818,-1.875,2.685,4.628]){
  c(2.328,28.317,z,1.983,.114,.803,0xa67d57)
  for(let k=0;k<8;k++)c(1.478+k*.256,28.394,z,.196,.06,.784,0xbe9668)
  for(let k=0;k<5;k++)c(3.246+k*.134,28.427+k*.121,z,.163,.118,.783,0xbe9668)
 }
 d.tronco(3.155,29.365,-8.346,.048,.048,2.483,acero)
 d.esfera(3.155,30.618,-8.346,1.647,.223,1.647,0xe55932)
}

function plaza94(d){
 const {c,ventana,seto}=frente(d)
 const X=-2388.5,Z=-1799.9,A=-.3448457
 d.orientar(X,Z,A)
 const hueso=0xe6e0d2,arena=0xc9beaf,reja=0x20232a,bronce=0x403c39,
       humo=0x4e4c50,pilar=0xddd2c1,ux=1.985
 // El primer nivel deja libre la zona de parqueo bajo las viviendas.
 // Conservar el paso posterior y los retranqueos del costado occidental.
 c(1.987,5.622,-2.973,28.174,14.116,21.663,hueso)
 c(-14.152,5.609,-9.297,4.124,14.076,9.178,hueso)
 c(-13.029,5.605,-3.423,1.913,14.072,2.537,hueso)
 c(-12.621,5.605,-1.083,1.098,14.07,2.175,hueso)
 c(-13.074,5.604,3.526,2.013,14.067,7.054,hueso)
 c(1.976,8.153,10.114,28.178,8.986,4.57,hueso)
 c(1.971,12.648,-.706,28.396,.15,26.338,marfil)
 c(ux,.646,10.906,28.18,.747,6.154,0xb7b1a7)
 c(ux,2.351,9.259,5.429,2.683,2.919,hueso)
 ventana(ux,2.278,10.762,3.172,2.427,4,0x363e41,reja)
 for(const s of [-1,1]){
  for(const u of [3.548,8.526,13.417]){
   c(ux+s*u,2.297,12.745,.519,2.838,.649,pilar)
   c(ux+s*u,2.317,8.832,.487,2.81,.614,pilar)
  }
  c(ux+s*4.21,1.201,14.234,4.426,.499,.82,pilar)
  seto(ux+s*4.21,1.606,14.217,4.315)
 }
 // Tres hileras de ventanas sobre el primer nivel. En el centro
 // los dos paños de vidrio se retiran respecto de las alas.
 for(let j=0;j<3;j++){
  const y=3.739+j*2.914
  for(const x of [-10.623,-5.687,.381,6.646,12.607])c(x,y+1.409,-13.837,2.252,1.398,.113,cristal)
  for(const z of [-11.251,-5.678,-1.94,3.51,9.342]){
   c(16.118,y+1.442,z,.119,1.378,1.866,cristal)
   const u=z<-4.68?-16.252:z<0?-13.219:z<7?-14.116:-12.156
   c(u,y+1.523,z,.104,1.342,1.733,cristal)
  }
  c(ux,y+.246,12.474,5.791,.707,.237,blanco)
  for(const s of [-1,1]){
   const x=ux+s*1.485
   ventana(x,y+1.769,12.451,2.834,2.267,4,j%2?humo:0x555357,bronce)
   c(x,y+1.535,12.512,2.849,.063,.055,bronce)
   c(x,y+1.762,12.534,2.888,.036,.041,0x757076)
   for(const u of [3.779,13.271]){
    const m=ux+s*u
    ventana(m,y+1.839,13.663,1.085,1.327,2,0x484447,bronce)
    c(m,y+.393,13.702,1.551,.504,.208,bronce)
    c(m,y+.923,13.688,1.577,.532,.483,hueso)
    if(d.detalle){
     for(let k=0;k<4;k++)c(m,y+.201+k*.127,13.857,1.555,.062,.137,reja)
     c(m,y+2.579,13.777,1.592,.152,.302,marfil)
    }
   }
  }
 }
 c(ux,8.468,12.557,.138,8.233,.171,blanco)
 c(ux,12.511,12.479,5.869,.363,.242,blanco)
 for(const s of [-1,1]){
  const x=ux+s*8.471,m=ux+s*7.731
  c(x,8.129,12.976,11.215,8.999,1.302,hueso)
  c(x,12.531,13.021,11.343,.265,1.582,marfil)
  // Fajas continuas de vidrio ahumado con remate en arco.
  d.ventanaArco(m,11.473,13.085,2.589,3.999,1.442,hueso)
  d.ventanaArco(m,11.083,13.806,1.551,3.647,.092,0x46454d)
  c(m,6.648,13.811,1.554,5.324,.087,0x434249)
  for(let k=0;k<6;k++)c(m,4.772+k*1.456,13.867,1.566,.081,.067,bronce)
  c(m,8.199,13.883,.047,8.389,.033,0x57575a)
  for(const u of [5.438,10.981]){
   c(ux+s*u,12.05,13.797,2.506,.823,.437,marfil)
   if(d.detalle)for(let k=0;k<3;k++)c(ux+s*u,12.516+k*.103,13.811,2.618+.102*k,.101,.549+.111*k,pilar)
  }
 }
 // La inscripción queda sobre el paso, en el borde blanco de la losa.
 d.panel(ux,4.015,12.608,0,1.213,.494,'plaza94-58',g=>{
  g.scale(2,1);g.textAlign='center';g.fillStyle='#3c3736'
  g.font='italic bold 87px serif';g.fillText('Plaza 94',256,78,468)
  g.font='bold 37px serif';g.fillText('Nº 150',256,119,296)
 })
 // Dos hojas de listones con huecos, pilares exentos y cerramiento de reja.
 const z=16.153
 for(const s of [-1,1]){
  const x=ux+s*.423
  for(let j=0;j<9;j++)c(x,1.177+j*.259,z+.061,.855,.139,.104,j%2?reja:carbon)
  for(const v of [-.391,.391])c(x+v,2.206,z+.078,.076,2.389,.122,carbon)
  if(d.detalle)c(ux+s*.101,2.135,z+.149,.044,.365,.067,acero)
  c(ux+s*1.169,2.098,z,.631,2.744,.513,pilar)
 }
 for(const [x0,x1] of [[-12.026,ux-1.472],[ux+1.472,16.097]]){
  const w=x1-x0,x=(x0+x1)/2,n=Math.ceil(w/4.325)
  c(x,1.187,z,w,1.683,.321,pilar)
  for(let i=1;i<=n;i++)c(x0+i*w/n,2.047,z,.274,2.452,.441,pilar)
  for(const y of [2.121,3.129])c(x,y,z,w,.076,.086,reja)
  const k=Math.ceil(w/(d.detalle?.153:.226))
  for(let j=0;j<k;j++){
   const u=x0+(j+.5)*w/k
   c(u,2.648,z,.054,1.289,.069,reja)
   if(d.detalle)d.tronco(u,3.335,z,.051,.012,.109,reja)
  }
  d.adoquin(x,16.541,w,.454,0xa15e4a)
  d.adoquin(x,17.608,w,1.681,0x6f8d52)
  d.adoquin(x,18.624,w,.347,0xc7c1b9)
 }
 c(ux+5.433,2.244,z,2.334,3.054,.483,pilar)
 for(let j=0;j<3;j++)c(ux+5.433,3.811+j*.103,z,2.415+j*.169,.114,.562+j*.089,hueso)
 d.adoquin(ux,16.403,1.918,4.937,0x9b503d)
 d.adoquin(ux,12.354,1.92,3.212,0x9f5844,1.035)
 if(d.detalle){
  c(ux+1.227,2.415,16.426,.146,.274,.093,marfil)
  c(ux+1.227,2.457,16.479,.092,.061,.028,gris)
 }
 d.orientar()
 for(const [u,v,h] of [[-5.843,17.229,9.328],[4.328,17.206,10.169],[10.976,17.31,9.471]]){
  d.arbol(X+cos(A)*u+sin(A)*v,Z-sin(A)*u+cos(A)*v,h,'palma')
 }
}

export const rioPortales=[
 {id:'riomar-portarossa',pisosJuego:9,n:'Edificio Portarossa',dir:'Carrera 57 #94-73 · Altos de Riomar',
  x:-2390.658,z:-1692.654,a:-2.803304,elevacion:-.28,radio:129,
  ocultar:[[-2398.1,-1671.5]],dibujar:portarossa,
  perspectivas:[{vista:'vecinos',nombre:'Maya y los miradores del 94-93',origen:[-2398.1,-1671.5],ojo:[-2388.476,1.462,-1698.856],rumbo:-2.803304,inclinacion:-.478,campo:68}],
  alcance:'Frente de ladrillo, balcones y gradas según fotos. Vestíbulo y piscina según el proyecto',
  edificio:{x:-2398.1,z:-1671.5,h:28.08,ancho:12.27,encuadre:.522,nombre:'Edificio Portarossa'},
  fuente:'https://www.construiza.com/gal_porta/index.html'},
 {id:'riomar-plaza-94',pisosJuego:4,n:'Edificio Plaza 94',dir:'Carrera 58 #94-150 · Altos de Riomar',
  x:-2394.099,z:-1778.442,a:.344846,elevacion:-.186,radio:119,
  ocultar:[[-2388.5,-1799.9]],dibujar:plaza94,alcance:'Planta libre, placa y tres niveles de ventanales según fotos. Altura y extremo derecho estimados',
  edificio:{x:-2388.5,z:-1799.9,h:12.68,ancho:28.38,encuadre:.511,nombre:'Edificio Plaza 94'},
  fuente:'https://www.fincaraiz.com.co/apartamento-en-venta-en-altos-de-riomar-barranquilla/191775021'}
]
