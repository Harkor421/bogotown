// Villa Santos, calle 100 y calle 106. Orientación local +z hacia la calle.
// Fotos, correspondencia de la placa y límites en norte/villaNuevas.md.
const {PI,atan2}=Math
const blanco=0xeceae9,yeso=0xf5f4f1,aluminio=0xd6dcde,sombra=0x827e79,
 marco=0x48494a,vidrio=0x475961,agua=0x619b9e,verde=0x507342
const torre=[-3584.5,-1196,1.129],cafe=[-3961.6,-1479.8,4.282]

function frente(d,origen){
 d.orientar(...origen)
 return (x,y,z,w,h,f,c,a=0)=>d.caja(x,y,z,w,h,f,a,c)
}

function garaje(d,b){
 // Rampa corta de acceso. El andén sube respecto al centro de la huella.
 b(0,1.932,-.556,12.522,7.426,14.968,blanco)
 b(2.193,.032,10.204,3.864,1.212,6.486,0x948e88)
 for(let j=0;j<12;j++){
  const y=.694+.021*j,z=7.278+.537*j
  b(2.183,y-.137,z,3.843,.274,.541,0xbcb6ad)
  if(d.detalle){
   b(2.183,y,z,.025,.018,.527,sombra)
   for(const u of [.505,3.862])b(u,y+.007,z,.086,.021,.533,0xc49449)
  }
 }
 b(2.195,2.089,6.95,3.671,2.762,.15,marco)
 // Cuatro filas de paneles y rejilla superior, según la foto del acceso.
 b(2.195,1.929,7.044,3.633,2.397,.107,0xbfc1c0)
 if(d.detalle){
  for(let x=0;x<4;x++)for(let y=0;y<4;y++){
   const u=.84+.902*x,v=1.026+.593*y
   b(u,v,7.117,.883,.566,.059,0xd4d4d0)
   b(u,v,7.159,.789,.421,.045,0xe5e4e0)
  }
  for(let i=0;i<=19;i++)b(.395+.189*i,3.289,7.106,.044,.349,.081,yeso)
 }
 for(const h of [.742,3.147,3.466])b(2.193,h,7.104,3.688,.058,.127,aluminio)
 for(const s of [-1,1]){
  b(2.199+1.938*s,1.493,8.668,.237,3.25,3.786,blanco)
  b(2.199+1.938*s,1.121,11.491,.235,1.856,2.159,blanco)
  b(2.199+1.938*s,3.136,8.668,.281,.086,3.803,yeso)
  d.viga(2.199+1.938*s,3.169,10.573,2.199+1.938*s,2.048,12.552,.044,aluminio)
 }
 b(2.201,3.917,6.998,.116,.109,.166,marco)
 b(4.483,3.946,7.017,.24,.427,.176,0x4b423a)
 b(4.483,3.93,7.113,.147,.305,.062,0xe5c194)
 d.panel(2.188,4.929,6.954,0,1.993,.291,'piacenza-nombre',g=>{
  g.fillStyle='#544f50';g.font='109px Georgia,serif';g.textAlign='center'
  g.textBaseline='middle';g.fillText('P I A C E N Z A',512,64,1008)
 })
 d.panel(2.188,4.611,6.955,0,.639,.132,'piacenza-numero',g=>{
  g.fillStyle='#575353';g.font='bold 102px Georgia,serif';g.textAlign='center'
  g.textBaseline='middle';g.fillText('49 C 137',512,64)
 })
 // La foto alcanza la baranda izquierda y los dos jardines.
 // El vestíbulo, oculto al lado de la rampa, es aproximado.
 b(-3.406,3.371,6.99,3.501,2.693,.156,vidrio)
 for(const x of [-5.116,-4.167,-2.687,-1.699])b(x,3.369,7.089,.077,2.719,.085,aluminio)
 b(-3.502,4.867,7.539,4.842,.214,1.579,yeso)
 for(let i=0;i<7;i++)b(-3.36,.295,7.438+i*.768,3.213,3.418-.318*i,.778,0xcac7c2)
 for(const x of [-5.5,-.655,5.185]){
  b(x,1.15,8.59,1.343,2.888,3.331,blanco)
  b(x,2.616,8.59,1.258,.098,3.208,0x73503d)
  for(let i=0;i<6;i++){
   d.esfera(x,2.776+.073*(i%3),7.335+i*.481,.709,.615,.721,i%2?verde:0x475737)
   if(d.detalle)d.esfera(x+.168,3.034+.091*(i%3),7.408+i*.481,.214,.212,.185,0xb55669)
  }
 }
 for(const x of [-4.942,-1.738]){
  for(let j=0;j<=3;j++)d.viga(x,3.025-j*.315,7.152+1.511*j,x,1.982-j*.315,7.152+1.511*j,.033,marco)
  for(let j=0;j<3;j++)d.viga(x,3.024-.213*j,7.152,x,2.081-.213*j,11.685,.035,aluminio)
 }
 d.arbol(-.961,9.189,3.998,'arbol')
}

function piacenza(d){
 const b=frente(d,torre)
 garaje(d,b)
 b(0,18.846,-.829,12.561,26.468,14.466,blanco)
 // El ala junto al acceso se adelanta y el vidrio remata en un peto
 // blanco. El escalón del balcón también se ve desde la sala del dúplex.
 for(let i=0;i<9;i++){
  const y=5.708+i*2.924
  b(0,y,.001,12.609,.238,16.082,yeso)
  b(4.726,y+1.49,7.191,3.091,2.901,1.624,blanco)
  b(-1.081,y+1.441,7.164,1.798,2.823,1.574,blanco)
  b(-5.768,y+1.388,7.168,1.004,2.748,1.602,blanco)
  for(const s of [-1,1]){
   const x=s>0?1.503:-3.606
   b(x,y+.097,8.154,3.459,.364,.458,yeso)
   b(x,y+.373,8.207,3.441,.27,.278,blanco)
   b(x-1.262,y+.934,8.226,.912,.937,.296,blanco)
   b(x+.455,y+.914,8.227,2.516,.824,.106,agua)
   b(x+.452,y+1.357,8.23,2.577,.054,.109,aluminio)
   b(x-.099,y+1.27,6.437,2.315,2.342,.164,vidrio)
   b(x-.099,y+1.27,6.541,.067,2.35,.052,aluminio)
   b(x-1.535,y+.712,7.241,.207,1.361,1.768,blanco)
   b(x+1.621,y+.716,7.186,.178,1.369,1.722,blanco)
   if(d.detalle){
    for(const u of [-.796,.042,.874,1.689])b(x+u,y+.925,8.28,.031,.837,.046,aluminio)
    for(const u of [-1.261,1.064])b(x+u,y+1.275,6.532,.079,2.386,.056,aluminio)
    b(x+.028,y+.249,7.863,3.206,.046,.591,0xded3bc)
   }
   for(const z of [-5.776,-2.632,2.418,5.165]){
    b(6.307*s,y+1.586,z,1.397,1.31,.113,vidrio,PI/2)
    if(d.detalle)b(6.361*s,y+1.586,z,.031,1.318,.061,aluminio,PI/2)
   }
   for(const u of [1.494,4.482]){
    b(s*u,y+1.613,-8.112,1.833,1.452,.124,vidrio)
    if(d.detalle)b(s*u,y+1.613,-8.175,.052,1.458,.045,aluminio)
   }
  }
  b(6.314,y+1.509,.012,.092,2.411,1.167,0x95a6a7)
  if(d.detalle){
   b(6.394,y+1.928,.012,.081,.421,1.062,0xe7efe9)
   b(-6.316,y+1.607,.074,.121,.837,1.424,vidrio)
  }
 }
 b(0,32.059,0,12.669,.294,16.619,yeso)
 b(0,32.284,0,12.42,.257,16.27,blanco)
 b(-.581,33.367,-2.783,5.966,2.167,5.14,blanco)
 b(-.581,34.548,-2.783,6.227,.208,5.38,aluminio)
 d.orientar()
}

const cacao=0x50392c,madera=0xac764c,laton=0xc79e63,azucar=0xf9e3af

function barra(d,b){
 // La pared, la vitrina y los listones horizontales se ven desde la entrada.
 b(2.479,1.978,-2.084,5.392,3.542,.226,0x936640)
 b(2.549,.814,-.688,3.995,1.074,.738,cacao)
 b(2.549,1.374,-.672,4.112,.111,.864,0x42382e)
 const franjas=[0x7f9235,0xd8d6b4,0x9a3b33,0xb38951,0xf1eacc]
 for(let i=0;i<11;i++)b(2.549,.522+i*.073,-.299,3.937,.055,.065,franjas[i%5])
 b(1.169,1.139,.088,.802,1.591,.566,0x362a24)
 b(1.151,1.938,.09,.864,.082,.632,cacao)
 b(3.681,1.764,-.731,1.473,.715,.538,0x736f62)
 for(const h of [1.441,1.749,2.066])b(3.682,h,-.412,1.524,.048,.218,aluminio)
 b(3.103,2.461,-1.897,3.511,.091,.314,madera)
 d.esfera(2.443,2.98,-1.919,.617,.617,.087,azucar)
 d.esfera(2.443,2.98,-1.864,.541,.541,.056,cacao)
 d.esfera(2.443,2.98,-1.825,.436,.436,.042,azucar)
 if(!d.detalle)return
 for(let i=0;i<18;i++)b(2.479,.517+i*.168,-1.958,5.315,.015,.047,0x6b472d)
 for(let i=0;i<8;i++)d.tronco(2.926+.211*i,2.626,-1.756,.072,.059,.234,i%2?blanco:laton)
 for(const y of [1.518,1.84])for(const x of [3.244,3.546,3.837,4.141])d.esfera(x,y,-.344,.133,.079,.106,y>1.6?laton:madera)
 b(2.443,2.868,-1.776,.228,.105,.034,cacao)
 for(let i=0;i<3;i++)d.esfera(2.427+.038*i,2.968+.043*i,-1.761,.074-i*.011,.036,.011,cacao)
}

function cheveronni(d){
 const b=frente(d,cafe)
 // Los dos puntos de la placa y del comercio caen delante de esta misma
 // crujía. Mantenemos cerrado el paño vecino sin atribuirle ningún negocio.
 b(0,-.597,.011,11.066,1.899,8.073,0xcbb69b)
 b(-2.76,2.02,.011,5.603,4.813,8.048,0xebede8)
 b(-2.788,1.926,4.065,4.179,3.164,.156,0x888681)
 b(-2.777,3.67,4.181,4.519,.27,.436,yeso)
 if(d.detalle)for(let i=0;i<22;i++)b(-2.779,.466+.131*i,4.15,4.052,.035,.037,0xb4afaa)
 b(2.789,2.132,-3.066,5.496,4.412,1.961,0xb6a895)
 b(5.302,2.154,.471,.479,4.415,7.107,0xebede8)
 b(.071,2.028,.921,5.774,3.306,.067,0xcbb395,PI/2)
 b(0,4.226,.019,11.147,.591,8.174,0xebede8)
 b(.014,4.65,3.951,11.164,.354,.261,blanco)
 b(.014,4.009,4.098,11.171,.175,.385,aluminio)
 barra(d,b)
 for(const x of [.439,1.628,3.007,4.918])b(x,1.881,3.821,.092,2.986,.137,marco)
 for(const y of [.408,.614,3.271])b(2.665,y,3.815,4.551,.078,.121,marco)
 for(const x of [1.752,2.883])b(x,1.501,3.937,.034,.648,.054,aluminio)
 // Acceso de vidrio. Los montantes dejan ver las mesas y el mostrador.
 for(const z of [.319,1.319,2.318,3.31]){
  b(3.182,3.678,z,.03,.614,.033,cacao)
  d.esfera(3.182,3.252,z,.141,.147,.141,azucar)
  d.esfera(3.149,3.214,z,.115,.093,.138,0xfff6da)
 }
 for(const x of [1.011,4.058])for(const z of [1.341,2.902]){
  d.tronco(x,1.098,z,.351,.35,.085,madera)
  d.tronco(x,.713,z,.053,.058,.756,marco)
  for(const sign of [-1,1]){
   const u=x+.453*sign
   b(u,.77,z,.377,.084,.326,0x774d30)
   b(u,.541,z,.067,.392,.067,marco)
   b(u+.145*sign,.968,z,.057,.395,.389,0x825839)
  }
  if(d.detalle){
   d.tronco(x,1.218,z,.064,.044,.151,azucar)
   d.tronco(x+.189,1.161,z,.097,.097,.034,yeso)
  }
 }
 for(const x of [.143,5.162]){
  b(x,2.188,4.028,.431,4.019,.526,yeso)
  b(x,2.072,5.779,.194,4.161,.195,aluminio)
  b(x,4.193,4.961,.195,.171,1.93,aluminio)
 }
 b(2.662,3.586,4.156,4.569,.651,.175,cacao)
 d.panel(2.662,3.596,4.265,0,4.482,.527,'cheveronni-cafe',g=>{
  g.fillStyle='#fff4da';g.font='bold 101px Georgia,serif';g.textAlign='center'
  g.textBaseline='middle';g.fillText('ICECREAM-COFFEE®',512,64,976)
 })
 for(let j=0;j<12;j++)b(2.648,4.163,4.12+j*.149,5.172,.094,.082,yeso)
 b(2.649,4.188,5.903,5.225,.211,.193,aluminio)
 b(2.662,-.106,5.081,5.301,.894,2.133,0xb09b84)
 for(let i=0;i<3;i++)b(2.662,-.289,6.313+i*.358,5.301,1.006-i*.251,.368,0xb8b0a5)
 for(const x of [.755,4.626]){
  d.tronco(x,.721,4.778,.266,.186,.754,cacao)
  d.tronco(x,1.573,4.778,.045,.048,1.094,madera)
  for(let i=0;i<2;i++)d.esfera(x,1.352+.595*i,4.778,.334-.064*i,.311-.045*i,.297,verde)
 }
 for(const x of [2.05,2.86]){
  d.viga(x,1.277,5.632,x,.731,7.434,.041,aluminio)
  for(let i=0;i<3;i++)d.viga(x,1.257-i*.239,5.773+i*.731,x,.211-i*.199,5.773+i*.731,.028,marco)
  if(d.detalle)for(const h of [.343,.684])d.viga(x,1.277-h,5.632,x,.731-h,7.434,.021,aluminio)
 }
 if(d.detalle){
  for(let j=0;j<19;j++)d.esfera(.462+j*.246,4.029,5.869,.034,.049,.035,0xfff0c1)
  for(let j=0;j<9;j++)b(.242+j*.593,.342,5.088,.006,.016,1.93,sombra)
 }
 d.orientar()
}

function vista([X,Z],x,z,elevacion,alturaJuego,pisosJuego,[u,v]=[X,Z]){
 return {x,z,a:atan2(u-x,z-v),elevacion,radio:116,ocultar:[[X,Z]],alturaJuego,pisosJuego}
}
export const villaNuevas=[
 {id:'villa-piacenza',n:'Edificio Piacenza',dir:'Calle 100 #49C-137',
  fuente:'https://s3.amazonaws.com/imagenesprof.fincaraiz.com.co/OVFR_COL/2019/2/7/1973302_218_4.jpg',
  alcance:'Portón, placa y balcones de vidrio escalonado · alzado completo y vestíbulo estimados',
  ...vista(torre,-3565.837,-1185.126,-.272,34.65,10),
  edificio:{x:torre[0],z:torre[1],h:34.65,ancho:12.63,encuadre:.548,nombre:'Edificio Piacenza'},
  dibujar:piacenza},
 {id:'villa-cheveronni',n:'Cheveronni Café',dir:'Calle 106 #50-30',
  fuente:'https://cl.theinformationspot.com/c/barranquilla/cafeter%C3%ADa/cheveronni-caf%C3%A9-desayunos-sorpresa-y-mucho-m%C3%A1s',
  alcance:'Entrada, letrero, pérgola y barra · posición dentro del predio y planta aproximadas',
  ...vista(cafe,-3975.542,-1484.506,-.095,4.82,1,[-3966.293,-1479.075]),dibujar:cheveronni}
]
