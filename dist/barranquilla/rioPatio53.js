// Project House, carrera 53 #91-44. La ubicación del patio y del salón
// dentro de esta planta es tentativa. Ver fotos y límites en rioPatio53.md.
const X=-2395.5,Z=-1367.9,A=Math.atan2(-7.4,10.9)
const {sin,cos,PI,hypot,atan2}=Math,C=cos(A),S=sin(A)
const par=(x,z)=>[X+C*x+S*z,Z-S*x+C*z]
const blanco=0xf5f4ef,cal=0xece9e4,rosa=0xe7bdde,lila=0xbd99d7,
 piso=0xddc9ae,bronce=0x916a44,acero=0x57585c,azul=0x245777,
 grama=0x487f45,claro=0x75a84e,lima=0x92bc1c,amarillo=0xfed033,
 coral=0xda5b55,menta=0x93d5aa,cielo=0x5cbad1,morado=0x71439a

// La lona cuelga entre sus amarres. La rampa usa la misma malla con
// otra curvatura y una sección en U. Se ven ambas caras desde el patio.
function lamina(d,nombre,n,m,punto,t){
 d.superficie(0,0,0,nombre,T=>{
  const xyz=[],indices=[]
  for(const cara of [1,-1]){
   for(let i=0;i<=n;i++)for(let j=0;j<=m;j++){
    const [x,y,z]=punto(i/n,j/m)
    const a=xyz.length/3,b=a+m+1
    xyz.push(x,y+.006*cara,z)
    if(i<n&&j<m)indices.push(...(cara===1?[a,a+1,b,b,a+1,b+1]:[a,b,a+1,b,b+1,a+1]))
   }
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
  g.setIndex(indices)
  g.computeVertexNormals()
  return {geometria:g}
 },t)
}

// El cojín comparte la esfera de radio 1 del taller.
function cojin(d,x,y,z,w,h,f,t){
 d.cojin(x,y,z,w*.5,h*.5,f*.5,t)
}

function patio(d,c){
 // Se conserva libre la pequeña huella de la esquina este del patio.
 c(-1.019,-.376,-13.347,12.677,.694,6.223,grama)
 c(-2.654,-.265,-8.632,9.492,.458,3.317,grama)
 c(-.706,.053,-15.766,11.936,.264,1.291,0x427543)
 c(-7.407,1.776,-11.758,.12,3.827,9.716,blanco)
 c(-.856,1.776,-16.527,13.221,3.827,.123,blanco)
 c(5.401,1.722,-13.399,.117,3.786,6.233,cal)
 c(-7.312,.071,-11.741,.092,.172,9.532,0x425449)
 c(-.831,.245,-16.451,13.078,.123,.073,0x40523c)
 c(-2.527,.082,-8.467,8.977,.659,3.168,lila)
 c(-2.491,.041,-10.175,8.997,.337,.501,0x487548)
 c(-2.514,3.112,-8.273,9.139,.229,3.432,0xf1a472)
 c(-2.515,2.984,-8.221,9.088,.059,3.368,blanco)
 for(const x of [-5.387,1.2]){
  c(x,.462,-9.08,.637,.157,.652,lila)
  d.tronco(x,1.735,-9.08,.205,.205,2.422,blanco)
  for(const [y,r] of [[.586,.278],[.649,.236],[2.834,.245],[2.915,.294]])
   d.tronco(x,y,-9.08,r,r,.082,cal)
  if(d.detalle)for(let j=0;j<15;j++){
   const a=2*PI*j/15
   d.tronco(x+.203*cos(a),1.743,-9.08+.203*sin(a),.017,.017,2.174,blanco)
  }
 }
 for(const [j,x0,x1] of [[0,-7.369,-1.799],[1,-1.724,2.081],[2,2.145,5.363]]){
  const z0=-16.468,z1=j===2?-10.388:-8.867
  lamina(d,'Lona azul '+j,12,13,(u,v)=>[
    x0+u*(x1-x0)+.082*sin(PI*v)*(1-2*u),
    3.592-.32*sin(PI*v)-.23*sin(PI*u)+.052*sin(2*PI*v+j)-.119*j*u,
    z0+v*(z1-z0)+.14*sin(PI*u)*(1-2*v)
   ],j?0x155b72:0x176485)
  for(const z of [z0,z1])d.viga(x0,3.61,z,x1,3.567,z,.022,acero)
 }
 // La rayuela blanca ocupa el eje largo de la franja de grama baja.
 let x=.733
 for(const n of [1,1,1,2,1,2]){
  const w=.474*n
  for(const e of [-1,1])c(x+e*.232,-.017,-11.849,.022,.011,w,blanco)
  for(let j=0;j<=n;j++)c(x,-.016,-11.849-w*.5+.474*j,.481,.012,.021,blanco)
  x-=.461
 }
 // Tarima, cubierta azul y rampa amarilla.
 c(-5.492,1.159,-11.891,.957,.119,.96,0x3a8338)
 for(const x of [-5.887,-5.092])for(const z of [-12.273,-11.507]){
  c(x,1.147,z,.093,2.337,.094,bronce)
  c(x,1.686,z,.108,.888,.109,0x459339)
  c(x,.431,z,.105,.075,.108,coral)
 }
 for(const s of [-1,1]){
  d.viga(-6.022,2.332,-11.891+s*.531,-6.022,2.69,-11.891,.077,azul)
  c(-5.494,2.29,-11.891+s*.28,1.176,.114,.621,azul,0)
 }
 lamina(d,'Tejado del juego',2,4,(u,v)=>[-6.084+1.184*u,2.693-.737*Math.abs(v-.5),-12.455+1.129*v],0x12669b)
 lamina(d,'Testero del juego',2,3,(u,v)=>[-4.902+.009*v,2.701-.39*v,-11.89+(.547*(u*2-1))*(.02+.98*v)],0x12669b)
 lamina(d,'Canal del tobogán',24,12,(u,v)=>[
  -5.135+1.898*u,1.227-1.117*u+.109*sin(2*PI*u)+.128*(2*v-1)**6,-12.184+.589*v
 ],amarillo)
 for(const z of [-12.151,-11.65])d.viga(-5.98,1.215,z,-6.692,.059,z,.101,bronce)
 for(let j=0;j<5;j++)c(-6.583+.132*j,.203+j*.212,-11.897,.144,.06,.508,0x77ae36)
 c(-3.462,.044,-11.889,.149,.154,.147,bronce)
 for(let i=0;i<12;i++){
  const a=i*PI/12,b=(i+1)*PI/12
  d.viga(-5.063,1.74+.356*sin(a),-11.89+.352*cos(a),-5.063,1.74+.356*sin(b),-11.89+.352*cos(b),.057,0x49923b)
 }
 c(-5.05,2.146,-11.891,.112,.14,.79,0x49923b)
 // La foto de la jardinera muestra el asiento azul y las dos cadenas.
 d.viga(-5.357,2.059,-12.311,-5.357,2.059,-15.164,.105,bronce)
 for(const s of [-1,1])d.viga(-5.357+s*.536,.038,-15.017,-5.357,2.062,-15.017,.094,bronce)
 for(const z of [-13.121,-14.172]){
  for(const s of [-1,1]){
   d.viga(-5.358,2.045,z+s*.227,-5.358,.385,z+s*.227,.015,acero)
   c(-5.358,2.045,z+s*.227,.121,.126,.072,0x5b9c2e)
  }
  cojin(d,-5.358,.367,z,.257,.067,.509,0x207dac)
 }
 // Casita, maceta y juguetes junto al estrecho banco de grama.
 c(1.641,.421,-15.743,1.294,.537,1.023,0x804c47)
 c(1.669,.633,-15.222,.503,.708,.081,coral)
 for(const x of [1.077,2.207])for(const z of [-16.153,-15.307])c(x,.917,z,.109,.85,.093,0xf1d399)
 lamina(d,'Casita de juegos',4,2,(u,v)=>[.866+1.55*u,1.537-.532*Math.abs(u-.5),-16.32+1.189*v],menta)
 for(const x of [-2.378,.414]){
  c(x,.363,-15.413,.43,.37,.444,0xc4b19a)
  c(x,.558,-15.415,.474,.044,.477,cal)
  d.mata(x,.554,-15.413,.869,1.2,claro)
 }
}

function ventanal(d,c,x){
 // Seis bandas. Las dos alas quedan a escuadra y el centro arranca
 // en los montantes interiores de la primera y última hojas.
 c(x,1.155,10.069,3.679,1.396,.164,cal)
 c(x,1.819,10.021,3.814,.109,.357,blanco)
 c(x,1.748,10.019,3.749,.066,.276,cal)
 for(const s of [-1,1])c(x+s*1.427,2.942,10.073,.705,.088,.148,blanco)
 for(let j=-3;j<=3;j++){
  c(x+.577*j,2.371,10.081,.053,1.136,.149,blanco)
  if(d.detalle)c(x+.577*j,3.055,10.115,.02,.327,.034,0xa7a79f)
 }
 for(let j=0;j<4;j++)c(x,1.864+j*.264,10.078,3.491,.051,.137,blanco)
 for(let j=0;j<16;j++){
  const u=(j-8)/8,v=(j-7)/8,y=t=>2.937+.283*(1-t*t)
  d.viga(x+1.166*u,y(u),10.074,x+1.166*v,y(v),10.074,.064,blanco)
 }
 for(const j of [-1,0,1])c(x+.577*j,2.936,10.076,.054,j?.384:.531,.147,blanco)
 c(x,3.288,10.078,3.515,.09,.183,cal)
 if(d.detalle){
  d.cristalClaro(x,2.555,10.058,3.515,1.35,.025,0x91a9af)
  for(let j=0;j<10;j++)c(x-1.584+j*.352,2.541,10.162,.014,1.309,.023,0xa6a69e)
  c(x,3.178,9.837,3.855,.028,.039,acero)
 }else c(x,2.539,10.035,3.525,1.363,.036,0x71858a)
}

function aulas(d,c){
 // Mesita, bandeja y útiles de la actividad de dibujo.
 const x=-3.167
 c(x,.659,7.171,5.077,.106,5.402,0x435171)
 c(x,1.013,8.203,2.063,.085,1.122,0xd9b075)
 for(const i of [-1,1])for(const k of [-1,1])c(x+i*.809,.856,8.203+k*.426,.088,.337,.089,bronce)
 c(x-.066,1.064,8.18,.443,.011,.301,cal)
 for(let j=0;j<3;j++){
  const u=x-.664+.198*j
  d.tronco(u,1.129,8.322,.072,.071,.155,j%2?cielo:0x658791)
  for(let k=0;k<7;k++)d.viga(u,1.153,8.325,u+.091*cos(k),1.323+.041*sin(k+j),8.32+.088*sin(k),.014,[morado,coral,lima,amarillo][k%4])
 }
 c(-1.033,.86,9.423,1.112,.063,.225,lila)
 c(-1.539,1.121,9.51,.041,.477,.31,rosa)
 for(let i=0;i<3;i++){
  c(-1.049,1.146+i*.17,9.5,.84,.028,.321,cal)
  for(let j=0;j<8;j++)c(-1.385+.079*j,1.218+.167*i,9.452,.053,.136,.134,[cielo,rosa,lima,amarillo][(i+j)%4])
 }
 for(const u of [-5.016,-3.999,-2.987,-1.978])c(u,1.278,9.951,.879,.838,.031,0x919899)
 // El ventanal del rincón de lectura lleva un mueble bajo de persianas.
 c(4.24,1.156,9.768,3.636,.986,.404,lila)
 for(let i=0;i<6;i++){
  const u=2.786+.579*i
  c(u,1.157,9.543,.516,.831,.073,rosa)
  for(let j=0;j<8;j++)c(u,.863+.078*j,9.486,.385,.037,.052,lila)
  c(u+(i%2?-.191:.191),1.184,9.454,.047,.054,.075,blanco)
 }
 c(6.469,1.986,9.769,.811,2.738,.432,lila)
 c(6.477,2.012,9.518,.683,2.539,.075,rosa)
 cojin(d,4.032,.752,8.232,2.961,.232,1.318,0xd4a8d5)
 // En la sala de eventos, la alberca de pelotas está contra la esquina
 // y los paneles a dos colores se prolongan hasta las colchonetas.
 c(-3.914,.319,-4.176,5.969,.086,5.014,piso)
 for(const x of [-4.251,-2.737])for(const z of [-4.658,-3.226])d.tronco(x,.374,z,.898,.898,.018,0x739352)
 for(let j=0;j<9;j++)c(-6.49+.641*j,1.098,-6.671,.622,.681,.066,j%2?0xd785b9:0x8d9acb)
 for(let j=0;j<3;j++)cojin(d,-6.077+j*1.124,.581,-6.156,1.087,.391,.78,j%2?morado:lima)
 for(const x of [-3.173,-1.159])cojin(d,x,.672,-5.809,.148,.638,1.834,morado)
 for(const z of [-6.61,-5.012])cojin(d,-2.167,.684,z,2.055,.649,.154,morado)
 for(let i=0;i<8;i++)for(let j=0;j<6;j++){
  const r=i*17+j*11
  d.esfera(-2.982+i*.223,.914+.069*sin(r),-6.404+j*.238,.122,.122,.122,[lima,coral,amarillo,cielo,rosa][r%5])
 }
 for(const [u,t] of [[-1.532,lima],[-2.156,0x748fc1],[-2.779,0x5bbd49]])
  c(u,.549,-4.62,.583,.149+(u+2.8)*.38,.511,t)
 c(-3.864,3.059,-5.534,6.032,.302,.444,cal)
 // Escritorios claros con patas negras y tabiques bajos en el coworking.
 c(4.523,.311,-5.721,4.832,.108,8.747,0x225b8b)
 c(4.797,1.084,-7.068,3.729,.078,1.273,0xe7dcc6)
 for(const u of [3.157,6.491])for(const z of [-7.627,-6.549])c(u,.695,z,.067,.741,.094,acero)
 d.cristalClaro(4.794,1.521,-7.064,3.68,.828,.044,0x8dadae)
 for(const i of [-1,1])for(const j of [-1,1]){
  const u=4.816+i*.861,z=-7.074+j*.991
  cojin(d,u,.801,z,.505,.095,.472,0x373c3f)
  c(u,1.139,z+j*.244,.488,.676,.044,0x393e40)
  d.tronco(u,.563,z,.038,.038,.401,acero)
  for(const a of [0,PI/2])c(u,.403,z,.589,.028,.044,acero,a)
 }
}

function dibujar(d){
 d.orientar(X,Z,A)
 const c=(x,y,z,w,h,f,t=cal,a=0)=>d.caja(x,y,z,w,h,f,a,t)
 patio(d,c)
 // Contorno local de ocho lados. Altura provisional de la cartografía.
 const p=[[7.13,10.15],[7.21,-10.21],[2.02,-10.2],[2.05,-6.95],[-7.16,-6.98],[-7.17,1.36],[-5.95,1.38],[-6.04,10.15]]
 d.superficie(0,3.283,0,'Project House · cubierta',T=>{
  const s=new T.Shape()
  p.forEach(([x,z],j)=>j?s.lineTo(x,-z):s.moveTo(x,-z))
  s.closePath()
  return {geometria:new T.ExtrudeGeometry(s,{depth:2.717,bevelEnabled:false}).rotateX(-Math.PI/2)}
 },0xe8dfce)
 // Laterales, testero y tabiques. La posición de las salas se estima.
 for(let i=0;i<7;i++){
  const [x,z]=p[i],[u,v]=p[i+1],w=hypot(u-x,v-z),a=atan2(z-v,u-x)
  c((x+u)*.5-.076*sin(a),1.347,(z+v)*.5-.076*cos(a),w,3.963,.156,cal,a)
 }
 c(.543,.115,5.714,13.018,1.001,8.791,0xd4b696)
 c(.035,-.053,-2.874,14.089,.671,8.438,piso)
 c(4.637,-.216,-8.466,4.938,.992,3.339,piso)
 c(.538,3.253,5.718,12.997,.064,8.754,cal)
 c(0,3.265,-2.78,14.051,.064,8.211,cal)
 c(4.617,3.271,-8.461,4.879,.075,3.201,cal)
 for(const u of [-.428,1.838])c(u,1.807,6.986,.153,2.891,6.177,rosa)
 c(-5.781,1.881,7.37,.147,2.821,5.095,rosa)
 c(-3.105,1.891,4.334,5.21,2.767,.145,lila)
 c(4.37,1.879,4.334,5.09,2.785,.152,cal)
 c(-.677,1.773,-4.16,.149,3.065,5.426,blanco)
 c(2.085,1.767,-4.179,.122,3.077,5.467,blanco)
 c(-3.89,1.781,-1.464,6.389,3.007,.156,blanco)
 c(4.676,1.783,-1.464,4.979,3.008,.153,blanco)
 // El vano de seis bastidores, visto desde el aula, da a la 53 en esta
 // interpretación. No hay placa fotografiada ni puerta identificada.
 for(const [x,w] of [[-5.415,1.248],[-.949,1.22],[1.949,1.209],[6.59,1.08]])c(x,1.443,10.069,w,3.712,.177,cal)
 for(const x of [-3.054,4.277])ventanal(d,c,x)
 c(.501,1.802,10.032,1.716,2.431,.179,0x546477)
 c(.501,3.134,10.063,1.761,.303,.177,cal)
 c(.501,1.788,10.151,.058,2.342,.074,blanco)
 c(.553,3.311,10.164,13.173,.137,.434,cal)
 c(.54,5.927,10.135,13.164,.157,.284,cal)
 for(const u of [-3.099,.519,4.25]){
  c(u,4.527,10.153,2.657,1.438,.14,blanco)
  c(u,4.526,10.234,2.487,1.325,.059,0x758c95)
  c(u,3.789,10.251,2.796,.11,.324,cal)
  if(d.detalle)d.perfiles(u,4.52,10.291,1.899,1.326,.083,3,false,blanco)
 }
 if(d.detalle)aulas(d,c)
 d.orientar()
}

function toma(vista,nombre,u,y,v,r,inclinacion,campo){
 const [x,z]=par(u,v)
 return {vista,nombre,origen:[X,Z],ojo:[x,y,z],rumbo:r-A,inclinacion,campo}
}
function tapia(x,z,w,f){
 return [[1,1],[1,-1],[-1,-1],[-1,1]].flatMap(([a,b])=>par(x+a*w/2,z+b*f/2))
}
const [x,z]=par(-.418,19.056)
export const rioPatio53=[{
 id:'riomar-project-house',n:'Project House',dir:'Carrera 53 #91-44 · Riomar',
 x,z,a:.11-A,elevacion:-.032,radio:96,alto:6,alturaJuego:6,pisosJuego:0,
 solidos:[tapia(-7.407,-11.758,.12,9.716),tapia(-.856,-16.527,13.221,.123),tapia(5.401,-13.399,.117,6.233)],
 altosSolidos:[3.69,3.69,3.615],
 ocultar:[[X,Z]],edificio:{x:X,z:Z,h:6,ancho:13.17,nombre:'Project House',encuadre:.643},
 fuente:'https://projecthouse.com.co/eventos',
 alcance:'Patio de juegos, ventanal y detalles de las salas según las fotos del centro. Distribución aproximada, frente y altura por verificar.',
 perspectivas:[
  toma('rayuela','Cancha de rayuela',4.825,1.385,-12.071,-1.681,.085,40),
  toma('juegos','Patio y toldos',-5.984,1.301,-10.516,1.257,.071,60),
  toma('dibujo','Ventanal de dibujo',-2.653,1.91,5.766,Math.PI+.037,.091,46),
  toma('lectura','Rincón de lectura',3.318,1.809,6.503,Math.PI-.392,.067,58),
  toma('sala','Salón de eventos',-4.847,1.608,-2.081,.433,.171,59),
  toma('trabajo','Mesas compartidas',3.037,1.691,-3.597,.337,.144,57)
 ],dibujar
}]
