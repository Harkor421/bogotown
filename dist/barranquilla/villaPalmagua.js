// Palmagua, calle 110 y carrera 50. La esquina entrante del agua es el
// origen de las medidas. El eje +Z va a la 110 y el −X va a la 50.
// Fotos, cotas relativas y puntos de control en norte/villaPalmagua.md.
const {sin,cos,PI}=Math
const x=-4242.507,z=-1561.036,a=-2.014839,u=-4.764,v=5.11,base=.518
const piedra=0xd4ba92,borde=0xecd1a6,blanco=0xf5f3ee,marco=0xe8e9e3,verde=0x557e76
const metal=0x3c3833,vidrio=0x8bafb3,fondo=0x2e484e,luz=0xfff3c4
function vista(vista,nombre,i,h,j,r,inclinacion,f,w,t){
 const X=i+u,Z=j+v
 return {vista,nombre,origen:[x,z],ojo:[x+cos(a)*X+sin(a)*Z,h+base,z-sin(a)*X+cos(a)*Z],
  rumbo:r-a,inclinacion,campo:360/PI*Math.atan(t/(2*f)),encuadre:Math.min(w,t*1.42)/(2*f)}
}
export const vistasPalmagua=[
 vista('calle','Palmas de la 110',9.64285,1.97706,14.23568,-.36555,-.11276,414.456,640,435),
 vista('balcones','Bajo los balcones',-4.193,.491,2.491,.835,-.378,416.985,375,500),
 vista('esquina','Los dos brazos de la piscina',-2.485,.662,3.714,.775,.088,396.546,500,375),
 vista('mosaico','El mosaico y la grada',-4.208,1.737,2.511,1.172,.423,404.464,500,375),
 vista('mesa','El comedor exterior',4.766,1.753,-1.899,2.753,.155,347.884,500,282),
 vista('patio','Hacia las jardineras',-2.095,.274,1.209,1.507,-.063,610.283,1000,648),
 vista('porton','Hacia la carrera 50',5.701,.492,.282,-1.5928,.1469,544.08,1000,667)
]

// El dibujo de las baldosas sigue el perímetro de cada brazo. El paño
// menor lleva dos gradas y un mosaico enmarcado bajo la lámina de agua.
function pintar(g,w,h,largo){
 g.save()
 g.scale(w,h)
 const azul=g.createLinearGradient(0,0,.17,1)
 azul.addColorStop(0,largo?'#147fa2':'#519fab')
 azul.addColorStop(.6,largo?'#279ebc':'#8ac6c8')
 azul.addColorStop(1,'#256d91')
 g.fillStyle=azul
 g.fillRect(0,0,1,1)
 if(largo){
  g.fillStyle='#184e89'
  g.fillRect(.31,.217,.537,.065)
  g.fillRect(.31,.743,.537,.064)
  g.fillRect(.836,.273,.027,.482)
  for(const y of [.196,.726])g.fillRect(.813,y,.045,.096)
 }else{
  for(const y of [.742,.858]){
   g.fillStyle='#458a9e'
   g.fillRect(0,y,1,.046)
   g.fillStyle='#e1c595'
   g.fillRect(0,y+.021,1,.013)
  }
  g.fillStyle='#d8b568'
  g.fillRect(.265,.228,.47,.376)
  g.fillStyle='#226082'
  g.fillRect(.28,.244,.44,.344)
  for(let i=0;i<12;i++){
   g.fillStyle=i%3===0?'#428894':'#aad7d8'
   for(let j=0;j<3;j++)g.fillRect(.338+i*.028,.374+j*.07+.034*sin(.54*i+j),.029,.027)
  }
 }
 g.fillStyle='rgba(12,53,82,.18)'
 const n=largo?42:16
 for(let i=1;i<n;i++)g.fillRect(i/n,0,.045/n,1)
 for(let i=1;i<16;i++)g.fillRect(0,i/16,1,.0026)
 g.restore()
}
function piscina(d,b){
 // La superficie del agua queda por encima del terreno y debajo del
 // borde. El chaflán a 45° ocupa solo el triángulo que corta ese borde.
 b(3.94,-.533,-2.99,16.793,.877,14.749,piedra)
 const agua=(p,q,r,s,largo)=>{
  const i=(p+q)/2,j=(r+s)/2
  b(i,-.063,j,q-p,.04,s-r,0x258eae)
  d.losa(i+u,base-.041,j+v,q-p,s-r,(g,w,h)=>pintar(g,w,h,largo),true)
 }
 agua(-3.172,5.057,0,3.17,true)
 agua(-3.172,0,-3.336,0,false)
 // Cuatro paños de piso alrededor de la L.
 for(const [i,j,w,t] of [[-3.803,.501,1.262,7.674],[4.732,-1.668,9.464,3.336],
  [3.943,-6.781,16.758,6.89],[.92,3.758,8.23,1.176],[7.255,2.173,4.396,4.347]]){
  b(i,-.067,j,w,.131,t,piedra)
 }
 // La caja diagonal no atraviesa el cerramiento.
 b(-2.755,-.044,2.753,2.622,.088,1.41,borde,PI/4)
 for(const [i,j,w,t] of [[-3.244,-.998,.144,4.686],[.072,-1.668,.144,3.336],
  [-1.587,-3.412,3.174,.152],[2.528,-.076,5.056,.152],
  [5.133,1.585,.152,3.17],[1.86,3.249,6.41,.158]]){
  b(i,-.026,j,w,.101,t,borde)
 }
 b(-2.31,.002,2.313,2.608,.05,.158,borde,PI/4)
 b(-1.586,-.034,-.028,3.174,.041,.055,piedra)
 b(-1.586,-.044,-.138,3.174,.025,.068,borde)
 if(d.detalle){
  for(const i of [1.645,4.334])d.tronco(i+u,base-.01,2.804+v,.074,.074,.046,0x193e49)
  for(const j of [-.565,-.894,-1.223])b(-1.586,-.037,j,3.162,.013,.028,borde)
 }
}

function portones(d,b){
 const H=2.22,L=-4.425,T=4.337
 // Acceso peatonal y cochera de la 110, con medianera interior.
 const verja=(i,j,w,lateral=false)=>{
  const a=lateral?PI/2:0
  for(const y of [.095,1.934,2.16])b(i,y,j,w,.082,.107,blanco,a)
  if(d.detalle)d.verja(i+u,base+1.1,j+v,w,2.122,.043,a,blanco)
  else for(let k=-4;k<=4;k++)b(i+cos(a)*k*w/9,1.102,j-sin(a)*k*w/9,.06,2.14,.047,blanco)
 }
 const columna=(i,j)=>{
  b(i,1,j,.216,2.502,.216,blanco)
  b(i,2.255,j,.298,.054,.298,marco)
  if(d.detalle)d.tejado(u+i,base+2.284,v+j,.344,.095,.344,piedra)
 }
 for(const i of [-3.099,.418,4.544,7.56,9.358,12.242])columna(i,T)
 for(const j of [2.813,-.474,-3.841,-9.631])columna(L,j)
 verja(8.459,T,1.8)
 verja(10.8,T,2.906)
 verja(L,-6.72,5.744,true)
 b(L,-.194,-6.72,.299,.563,5.74,piedra)
 const pared=(i,j,w,a=0)=>{
  b(i,.804,j,w,2.797,.137,blanco,a)
  b(i,.303,j,w,.607,.17,piedra,a)
  b(i,H-.016,j,w,.069,.198,marco,a)
 }
 pared(2.228,T,10.66)
 pared(L,-.514,6.66,PI/2)
 pared(-3.762,3.575,2.047,-.855)
 b(9.426,1.123,.989,.19,3.342,6.68,blanco)
 b(9.311,1.033,2.52,.065,1.496,1.838,borde)
 b(9.244,1.949,2.516,.16,.052,.374,luz)
 b(9.287,.255,2.524,.115,.487,1.847,piedra)
 
 b(9.197,.105,2.523,.132,.212,1.835,borde)
 b(12.273,.751,-2.93,.144,2.88,14.544,marco)
 b(3.932,.8,-10.224,16.796,2.842,.133,blanco)
 for(const [i,w] of [[8.462,1.733],[10.81,2.863]]){
  b(i,-.344,4.693,w,.333,.718,piedra)
  b(i,-.209,4.261,w,.342,.301,borde)
 }
 if(!d.detalle)return
 // Celosía del jardín, azulejos decorativos, mueble y listón de ducha.
 b(3.466,1.753,T-.103,1.15,.612,.06,0x937950)
 for(let k=-4;k<=4;k++)for(const s of [-1,1])
  d.viga(u+3.466+k*.13-.127*s,base+1.45,T-.144+v,u+3.466+k*.13+.127*s,base+2.046,T-.144+v,.017,blanco)
 for(const [i,j,r] of [[-1.126,T-.098,0],[5.6,T-.098,0],[L+.117,1.213,PI/2]]){
  b(i,1.376,j,.841,.83,.055,piedra,r)
  const signo=r?1:-1
  for(let k=-2;k<=2;k++)for(let n=-2;n<=2;n++)b(i+(r?.036:.137*k),1.376+n*.131,
   j+(r?-.137*k:signo*.036),.135,.129,.036,[0x4f8a6c,0x254b53,0xd2b160,0x3b7184][(11+k+Math.abs(k+n))%4],r)
 }
 for(const i of [-.23,2.388,6.478])b(i,.397,T-.097,.152,.085,.076,luz)
 b(L+.132,.376,-2.074,.091,.1,.17,luz)
 b(-2.802,.918,T-.13,.03,1.734,.032,metal)
 b(-2.802,1.773,T-.226,.034,.032,.262,metal)
 b(-2.802,1.741,T-.381,.125,.042,.113,metal)
 for(const [i,j,w,h,r] of [[5.755,4.07,1.857,.746,0],[-3.547,3.47,1.332,.963,-.956]]){
  b(i,h/2,j,w,h,.511,borde,r)
  for(const s of [-1,1])b(i+cos(r)*w*.234*s-sin(r)*.269,h*.486,j-sin(r)*w*.234*s-cos(r)*.269,w*.437,h*.771,.034,0x728383,r)
 }
}
function carpinteria(d,b){
 const J=2.687,C=-2.243,A=2.474
 function arco(i,h,j,w,lateral=false){
  const r=lateral?PI/2:0
  for(const [k,t,m] of [[0,blanco,1],[.056,vidrio,.923]])
   d.ventanaArco(u+i-(lateral?k:0),base+h,v+j+(lateral?0:k),w*m,1.895*m,.113,t,r)
  const l=i-(lateral?.129:0),p=j+(lateral?0:.129)
  b(l,h-.041,p,.048,1.76,.051,marco,r)
  for(const a of [-.516,.019,.522])b(l,h+a,p,w*.935,.044,.045,marco,r)
 }
 function ventanal(i,j,w){
  b(i,1.165,j,w,2.331,.101,verde)
  for(const y of [.04,1.945,2.3])b(i,y,j+.07,w,.061,.045,blanco)
  for(const n of [-1,0,1])b(i+n*w*.49,1.168,j+.068,.058,2.313,.05,blanco)
 }
 // Los dos arcos inferiores miran al garaje de la 50. El muro de
 // vidrio del otro paño se ve entre las palmeras de interior.
 b(5.939,1.27,-6.018,6.931,2.89,7.55,blanco)
 b(A-.049,1.33,-7.084,.189,2.69,.261,blanco)
 for(const j of [-4.409,-8.38])arco(A-.042,1.341,j,1.77,true)
 for(const i of [3.661,6.341,8.409])ventanal(i,C+.042,1.371)
 if(d.detalle){
  for(let i=0;i<3;i++)for(let j=0;j<2;j++)b(2.4+i*2.71,2.646,-.81-j*2.761,.186,.042,.181,luz)
  for(const j of [-4.76,-7.861])b(1.133,2.649,j,.168,.048,.168,luz)
 }
 b(5.517,J+.088,-5.436,10.836,.176,9.352,blanco)
 b(11.608,J+.082,-3.014,1.369,.162,5.018,blanco)
 // Dos balcones que doblan hacia la carrera 50 y un tercer antepecho
 // en el último nivel. Los rellanos quedan remetidos en ambas caras.
 const H=12.48-base,iz=.073,fr=-.923
 b(5.53,(H+J)/2,-6.622,10.849,H-J,6.359,blanco)
 b(7.387,(H+J)/2,-2.199,7.146,H-J,2.535,blanco)
 b(2.837,(H+J)/2,-2.868,1.959,H-J,1.185,blanco)
 b(1.687,(H+J)/2,-2.957,1.137,H-J,1.069,blanco)
 b(2.516,(H+J+6.138)/2,-1.593,2.757,H-J-6.138,1.34,blanco)
 for(let n=0;n<3;n++){
  const y=J+3.069*n
  arco(9.36,y+1.551,fr,1.744)
  if(n===2)arco(3.077,y+1.557,fr,1.733)
  for(const j of [-4.633,-8.535])arco(iz-.032,y+1.494,j,1.283,true)
  for(let k=-4;k<=4;k++){
   const w=.706*Math.sqrt(1-(k/4.31)**2)
   b(6.667,y+1.937+k*.078,fr+.03,w,.081,.083,0x3a4844)
   if(d.detalle&&k%2===0)b(6.667,y+1.964+k*.078,fr+.084,w,.038,.031,marco)
  }
  if(n<2){
   b(2.498,y+1.451,-2.233,2.46,2.535,.087,fondo)
   for(const k of [-1,0,1])b(2.498+k*1.207,y+1.45,-2.161,.057,2.577,.041,marco)
   b(2.498,y+2.309,-2.155,2.412,.048,.05,marco)
   b(1.076,y+1.53,-2.919,.121,1.816,.942,vidrio)
  }
  const ancho=n===2?1.04:3.719
  b(iz+ancho*.5,y+.122,-2.086,ancho,.252,2.725,blanco)
  for(let k=0;k<4;k++){
   const h=y+.353+k*.27
   b(iz+ancho*.5,h,-.771,ancho,.038,.047,marco)
   b(iz,h,-2.119,.044,.036,2.694,marco)
  }
  for(let k=0;k<=2;k++){
   b(iz+k*ancho/2,y+.675,-.771,.056,1.041,.056,marco)
   b(iz,y+.683,-.771-k*1.33,.058,1.013,.057,marco)
  }
 }
 // Testeros y huecos posteriores estimados.
 for(let n=0;n<3;n++){
  const y=J+n*3.069+1.517
  for(const i of [2.387,7.921])b(i,y,-9.832,1.836,1.655,.089,vidrio)
  b(10.984,y,-5.571,.107,1.679,1.71,vidrio)
 }
 b(5.525,H-.095,-5.336,12.59,.192,10.705,marco)
 d.tejado(u+5.525,12.48,v-5.336,12.64,.97,10.756,0x919488)
}

function muebles(d,b){
 // Seis sillas de ratán oscuro, con dos travesaños bajo la encimera.
 const i=7.124,j=1.309
 b(i,.736,j,1.631,.072,1.057,metal)
 for(const s of [-1,1]){
  b(i,.22,j+.343*s,1.42,.048,.055,metal)
  for(const t of [-1,1])b(i+.671*t,.353,j+.343*s,.069,.718,.067,metal)
 }
 for(const [x,z,r] of [[6.665,.424,PI],[7.536,.424,PI],[6.665,2.216,0],[7.536,2.216,0],
 [6.029,1.307,-PI/2],[8.298,1.307,PI/2]]){
  const pieza=(k,y,l,w,h,f,c)=>b(x+k*cos(r)+l*sin(r),y,z+l*cos(r)-k*sin(r),w,h,f,c,r)
  pieza(0,.418,0,.466,.061,.471,metal)
  pieza(0,.694,.234,.47,.521,.042,0x443e39)
  for(const s of [-1,1]){
   for(const t of [-1,1])pieza(s*.189,.196,t*.189,.037,.398,.039,metal)
   if(d.detalle)pieza(s*.224,.642,.012,.041,.037,.411,metal)
  }
 }
 const planta=(i,j,h,k,tono)=>{
  d.tronco(i+u,base+k+.194,j+v,.203,.141,.385,tono)
  if(d.detalle){
   d.tronco(i+u,base+k+.393,j+v,.217,.207,.05,tono)
   d.mata(i+u,base+k+.387,j+v,h,i,0x40703c)
   if(h<.67)for(const s of [-1,0,1])d.esfera(i+u+s*.152,base+k+.63+.056*cos(i*5+s),j+v+.073*cos(s*3),.193,.139,.193,0xb94571)
  }else d.esfera(i+u,base+k+.37+h*.36,j+v,.514,h*.821,.538,0x508046)
 }
 for(const [i,j,h] of [[1.991,-1.832,.39],[2.967,-1.58,1.913],[3.842,-1.609,1.767],
 [5.406,-1.566,1.528],[5.987,-1.641,1.33],[6.499,-1.615,1.536],[8.46,-1.375,1.394],
 [2.066,-3.166,.429],[2.066,-5.715,.439],[1.894,-6.29,1.252],[8.819,3.592,.46]])
  planta(i,j,h,0,h<.6?0xb66f43:0x514036)
 planta(-3.489,3.531,.376,.966,0x9d4338)
 for(const k of [5.042,5.703,6.443])planta(k,3.981,.383,.738,0xa77a5d)
 for(const i of [-1.62,1.899,5.258]){
  d.arbol(i+u,5.268+v,i<0?3.945:4.6,'palma')
  if(d.detalle)for(const s of [-1,1])d.arbol(i+u+s*.248,5.251+v,2.853+s*.31,'palma')
 }
}

export function palmagua(d,{piso}){
 const b=(i,h,j,w,g,t,c,r=0)=>d.caja(u+i,base+h,v+j,w,g,t,r,c)
 piscina(d,b)
 portones(d,b)
 carpinteria(d,b)
 muebles(d,b)
 // La llegada a pie y la cochera conservan la rasante de la calle.
 d.adoquin(5.144,9.494,4.811,3.68,0xe0d6c6)
 for(let k=0;k<16;k++){
  const i=-2.854+k*.631
  b(i,piso(u+i,v+5.28)-base-.057,5.28,.633,.216,1.262,0x71863c)
 }
}
