// Villa Santos. Galería y controles de proyección en norte/villaCarmen.md.
// Plantas © colaboradores de OpenStreetMap, ODbL.
const {sin,cos,atan2,PI}=Math
const carmen=[-3408.7,-798.8,-.454058],h=12.48
const miel=0xe7bd80,mostaza=0xdbad68,trigo=0xf3d9a4,barro=0xa85d3c,
 teja=0x9c5037,cafe=0x754436,vino=0x6b3329,metal=0x483934,marfil=0xeee7de,
 azabache=0x332621,grava=0xb7a38f,vidrio=0x364651
const punto=([x,z,A],u,v)=>[x+u*cos(A)+v*sin(A),z-u*sin(A)+v*cos(A)]
function toma(o,vista,nombre,u,v,y,a,b,alto,campo){
 const [x,z]=punto(o,u,v),[X,Z]=punto(o,a,b)
 return {vista,nombre,origen:o.slice(0,2),ojo:[x,y,z],rumbo:atan2(X-x,z-Z),
  inclinacion:atan2(y-alto,Math.hypot(x-X,z-Z)),campo}
}
function placa(g){
 g.fillStyle='#95472e'
 g.fillRect(0,0,1024,128)
 g.textAlign='center'
 g.textBaseline='middle'
 g.font='57px Georgia, serif'
 for(const [letras,eje,y] of [['VILLA',394,37],['CARMEN',777,88]]){
  const t=letras.length
  for(let j=0;j<t;j++){
   const x=eje+(j-(t-1)/2)*49
   g.fillStyle='#6d3421'
   g.fillText(letras[j],x+4,y+4)
   g.fillStyle='#e4d8c8'
   g.fillText(letras[j],x,y)
  }
 }
}
function patio(d){
 const [x,z,A]=carmen
 const orientar=(a=0)=>d.orientar(x,z,A+a)
 const b=(u,y,v,w,l,f,c)=>d.caja(u,y,v,w,l,f,0,c)
 function muro(i,j,k,l,c=miel){
  const u=(i+j)/2,v=(k+l)/2,w=j-i,f=l-k
  b(u,5.762,v,w,13.194,f,c)
  b(u,12.405,v,w,.092,f,mostaza)
  b(u,12.465,v,w-.034,.03,f-.034,grava)
 }
 function vano(u,y,v,w,alto,c,n=3){
  b(u,y,v+.035,w,alto,.096,metal)
  b(u,y,v+.094,w-.067,alto-.087,.047,c)
  if(!d.detalle)return
  d.perfiles(u,y,v+.132,w-.046,alto-.051,.054,n,false,0x716967)
  if(y<3.1)d.cuadricula(u,y,v+.193,w-.051,alto-.025,0xa99e90)
  else d.cristalClaro(u,y,v+.161,w-.096,alto-.094,.041,0x737f82)
 }
 orientar()
 // Tres crujías. El ala izquierda llega 80 cm más adelante.
 muro(-14.59,14.58,-11.511,-4.064)
 muro(-14.59,-6.173,-4.064,11.618)
 muro(5.398,14.58,-4.064,10.752)
 const niveles=[1.985,4.903,7.831,10.759]
 // Tras el patio hay una franja horizontal de ventanas con antepechos
 // de tono teja, más ancha que los vanos de esquina de las alas.
 b(-2.28,6.119,-3.815,4.881,11.446,.553,teja)
 for(const [j,y] of niveles.entries()){
  vano(-2.28,y-.176*j,-3.534,4.804,1.322,[0x978579,0x537786,0xa28c83,vidrio][j],5)
  for(const s of [-1,1]){
   vano(s>0?1.643:-5.406,y,-4.062,s>0?1.214:.752,1.215,vidrio,2)
   const u=s>0?5.39:-6.179,f=s>0?10.752:11.618
   vano(u+s*.754,y,f,1.508,1.283,j===1?0x8a8e88:vidrio,2)
   vano(u+s*4.017,y,f,1.906,1.244,0x626669)
   if(d.detalle&&j>0){
    b(u+s*4.152,y-.886,f+.251,.89,.495,.521,marfil)
    d.perfiles(u+s*4.152,y-.886,f+.522,.783,.377,.037,3,true,0x898480)
   }
  }
 }
 // Esquinas retranqueadas con ventanas que giran sobre cada frente.
 for(const s of [-1,1]){
  const v=s===1?-5.398:-6.173,f=s===1?10.752:11.618
  orientar(-s*PI/2)
  for(const [u,w] of [[-3.076,1.942],[3.716,1.104],[6.408,.926]])
   b(s*u,6.479,v+.036,w,11.79,.137,u<0?teja:barro)
  for(const [u,w] of [[-2.224,1.889],[5.451,1.795]]){
   b(s*u,6.224,v+.213,w,12.366,.459,u<0?barro:mostaza)
   for(const [j,y] of niveles.entries()){
    vano(s*u,y,v+.442,w-.123,1.171,[0x514747,0x907668,0x44434a,vidrio][j],2)
    if(u>0)b(s*(u+w*.5),y,v+.301,.035,1.161,.43,0x454548)
   }
  }
  for(const [j,y] of niveles.entries()){
   vano(s*(f-.812),y,v,1.623,1.284,j===0?0x78695c:vidrio,2)
   vano(s*2.244,y,v,1.952,1.304,j===1?0x6a5f51:vidrio,2)
   b(-s*.103,y,v+.025,.439,.941,.075,metal)
   if(d.detalle)for(const u of [3.693,6.41])
    b(u*s,y-.852,v+.121,.915,.084,.116,0xdaa785)
  }
  orientar(s*PI/2)
  for(const y of niveles)for(const u of [-7.941,-1.846,5.662])
   vano(s*u,y,14.581,1.853,1.23,vidrio)
 }
 orientar(PI)
 for(const y of niveles)for(const u of [-11.492,-8.087,-3.967,0,4.131,8.211,11.641])
  vano(u,y,11.512,2.027,1.156,0x52616a)
 orientar()
 // Baldosas bicolores. El juego conserva continua la rasante de la calle.
 function paño(u,v,w,l,c){
  b(u,.25,v,w,.87,l,c)
  if(d.detalle)d.adoquin(u,v,w,l,c,.702,true)
 }
 paño(-.367,1.512,10.646,9.672,0xd9aa7b)
 paño(-5.417,12.298,1.602,11.881,0xcb855f)
 paño(-3.565,8.578,2.054,4.435,0xad6643)
 paño(-.686,8.578,.781,4.435,0xad6643)
 paño(-1.809,10.294,1.45,.883,0xb87754)
 paño(2.357,8.499,5.211,4.266,0xd2a07c)
 paño(7.331,14.633,15.059,7.203,0xe2b884)
 if(d.detalle){
  for(const u of [-4.192,-2.14,1.946,4.282])d.adoquin(u,1.465,.625,9.42,0xb85030,.715,true)
  for(const v of [-2.031,1.126,4.283])d.adoquin(-.34,v,10.351,.663,0xc16d46,.723,true)
  for(const u of [-5.877,-4.934,1.097,3.993,6.889,9.785,12.681])d.adoquin(u,14.131,.341,7.915,0xeeb489,.719,true)
 }
 // Caseta bicolor. Las dos palabras ocupan alturas distintas.
 b(-2.726,1.846,7.873,3.622,2.76,.241,azabache)
 b(-4.446,1.917,8.643,.656,3.179,1.851,trigo)
 b(-.825,1.847,8.667,.367,3.053,1.896,trigo)
 b(-4.809,1.821,8.527,.185,2.997,1.426,barro)
 b(-5.075,1.881,8.821,.43,2.739,1.303,teja)
 b(-5.147,1.507,8.832,.461,.083,1.373,mostaza)
 b(-2.623,2.815,9.542,3.382,.607,.211,barro)
 d.panel(-2.623,2.815,9.665,0,3.316,.582,'villa-carmen-47',placa)
 b(-3.447,1.564,9.192,1.201,1.997,.113,0x7e4737)
 b(-2.743,1.572,9.229,.137,2.003,.112,marfil)
 if(d.detalle){
  d.perfiles(-3.445,1.564,9.286,1.239,1.957,.046,5,false,marfil)
  d.perfiles(-3.445,1.564,9.285,1.239,1.957,.052,3,true,marfil)
 }
 // Arranque en pendiente y peto. No se recorta el terreno para fabricar
 // un sótano que no se ve completo en la fotografía.
 for(let j=0;j<11;j++){
  const y=.492+.024*j
  b(-2.462,y-.221,10.909+j*.692,3.918,.442,.693,
   [0x241e20,0x34272b,0x473839,0x584447,0x625356,0x6e6363,0x827571,0x837a77,0x898181,0x978d85,0xab9a8f][j])
 }
 b(-2.463,.654,10.708,3.91,.702,.165,0x282228)
 b(-1.382,1.649,8.42,1.808,2.06,.153,0x191416)
 for(let j=0;j<6;j++)b(-1.794,.362+.054*j,8.521+j*.271,1.421,.104,.273,0x685349)
 for(const u of [-2.491,-1.172])d.viga(u,1.153,8.46,u,1.53,10.234,.032,marfil)
 for(const u of [-4.49,-.434]){
  b(u,.327,14.545,.134,.882,7.18,grava)
  for(const v of [11.146,12.34,13.559,15.697,18.062])
   b(u,1.191,v,.169,1.181,.184,barro)
  for(const y of [.867,1.525])b(u,y,14.614,.063,.065,7.001,metal)
  for(const v of [12.339,14.596,16.889])d.verja(u,1.184,v,2.218,.981,.039,PI/2,metal)
 }
 for(const u of [-6.212,-.377,3.839,7.462,11.038,14.799])
  b(u,1.126,18.116,.22,1.582,.218,teja)
 for(const [u,w] of [[-3.324,5.548],[1.727,3.996],[5.65,3.387],[9.241,3.329],[12.924,3.539]]){
  for(const y of [.853,1.62])b(u,y,18.113,w,.077,.061,metal)
  d.verja(u,1.241,18.113,w,1.107,.046,0,metal)
 }
 // La palmera asoma detrás de la copa por el extremo de la reja.
 d.arbol(13.459,18.682,10.323,'palma')
 d.arbol(9.171,19.136,6.362,'arbol')
 for(let i=0;i<4;i++){
  const u=-4.759+i*1.471
  b(u,.823,-2.526,.478,.423,.432,barro)
  d.esfera(u,1.19,-2.526,.357,.386,.305,0x5f713e)
  if(d.detalle)d.mata(u,1.185,-2.526,.854,i,0x63743d)
 }
 d.orientar()
}
const [X,Z,A]=carmen,[x,z]=punto(carmen,-2.623,20.367),[xf,zf]=punto(carmen,-6.32,14.59)
export const villaCarmen=[
 {id:'villa-carmen',n:'Villa Carmen',dir:'Carrera 47 #98-40 · Villa Santos',
  x,z,a:-A,elevacion:-.067,radio:146,alturaJuego:h,pisosJuego:4,
  ocultar:[punto(carmen,0,-7.33)],edificio:{x:X,z:Z,h,ancho:29.19,nombre:'Villa Carmen',encuadre:.523},
  perspectivas:[
   {vista:'patio',nombre:'Rótulo y ventanas de esquina',origen:[X,Z],ojo:[xf,2.128,zf],
    rumbo:1.04-A,inclinacion:-.244,campo:89.6},
   toma(carmen,'alas','Alas del patio',0,21.764,23.371,0,1.713,6.172,66),
   toma(carmen,'acceso','Portería y reja',-4.429,20.928,3.382,-2.582,9.631,2.623,49)
  ],
  fuente:'https://www.puntopropiedad.com/inmueble/4970-84d4-196838a-6c8a1ee7fe4b-7a16',
  alcance:'Frente y patio de la foto. Acceso al semisótano aproximado sobre el terreno continuo. Ala opuesta, altura, fondos y colores estimados.',
  dibujar:patio}
]
