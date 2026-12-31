// Hilera de la calle 94. Ver fotos y alcance en rioChicamocha.md.
const {sin,cos,atan2}=Math
const blanco=0xf4f0e9,arena=0xdbceb6,oscuro=0x443d39,vidrio=0x556568,azul=0x29496a,
      verde=0x346a59,rojo=0x993d36,teja=0x8a463b,crudo=0xd3c8b1,piedra=0xaba79e
const plantas=[
 [-2308.1,-1629.9,-2.09472,20.837],
 [-2303.2,-1637.2,-2.14424,19.561],
 [-2313.4,-1622.5,-2.05458,21.903]
]
function punto(i,u,v){
 const [x,z,a]=plantas[i]
 return [x+u*cos(a)+v*sin(a),z-u*sin(a)+v*cos(a)]
}
function local(d,i){
 d.orientar(...plantas[i].slice(0,3))
 const c=(x,y,z,w,h,f,t=blanco,g=0)=>d.caja(x,y,z,w,h,f,g,t)
 function vano(x,y,z,w,h,n=2){
  c(x,y,z,w+.106,h+.102,.102,oscuro)
  c(x,y,z+.058,w,h,.064,vidrio)
  c(x,y-.5*h-.052,z+.11,w+.194,.098,.296)
  if(!d.detalle)return
  d.cristalClaro(x,y,z+.143,w-.011,h-.008,.018,0xb3c5c5)
  for(let j=1;j<n;j++)c(x+w*(j/n-.5),y,z+.115,.036,h,.047,arena)
 }
 return {c,vano}
}
// Ilustración del surtido como plano de color. Sin marcas comerciales.
function fondo(g){
 const colores=['#eac652','#9c3934','#e78c48','#385664','#f5ecdd','#95a254','#c65934','#f7beaa']
 g.fillStyle='#504239';g.fillRect(0,0,1024,128)
 for(let j=0;j<4;j++){
  let x=5
  for(let k=0;x<1014;k++){
   const w=11+(j*31+k*17+k*j)%18,h=15+(3*j+17*k+5*j*k)%13
   g.fillStyle=colores[(k*3+j*5+Math.floor(k/6))%8]
   g.fillRect(x,(j+1)*32-h-4,w,h)
   g.fillStyle='#f7f0db';g.fillRect(x+2,(j+1)*32-h*.68-4,w-4,4)
   x+=w+3
  }
  g.fillStyle='#d2cab8';g.fillRect(0,j*32+28,1024,4)
 }
}
function tienda(d){
 const {c,vano}=local(d,0)
 c(.072,1.138,-2.21,5.188,4.217,7.274,arena)
 c(.073,4.748,.013,5.191,2.98,11.58,0xbb9f87)
 c(.086,6.127,.047,5.232,.224,11.697,arena)
 // Estimación del segundo nivel. La cubierta del comercio queda por debajo.
 vano(-1.093,4.841,5.825,1.664,1.346)
 vano(1.245,4.841,5.825,1.72,1.346)
 c(.075,3.351,3.617,5.24,.194,4.461,rojo)
 c(.075,-.19,5.994,5.215,1.036,9.325,piedra)
 for(const x of [-2.412,2.552]){
  c(x,1.836,3.617,.222,3.023,4.431,crudo)
  c(x,1.854,5.795,.241,3.065,.209,verde)
 }
 // Mostrador claro, vitrinas, entrepaños y repisas detrás de la abertura.
 c(-.307,.698,4.968,2.424,.783,.68,0xd48851)
 c(-.305,1.122,4.965,2.535,.091,.729,blanco)
 c(-.311,1.372,4.946,2.302,.482,.489,0x92a3a0)
 for(let j=0;j<4;j++)c(-1.423+j*.741,1.387,5.213,.032,.463,.075)
 c(-.317,1.622,4.958,2.308,.049,.604,crudo)
 c(1.882,1.556,4.791,.824,2.362,1.112,azul)
 c(1.882,1.483,5.361,.754,1.874,.064,vidrio)
 c(1.882,2.57,5.396,.734,.203,.051,blanco)
 for(let j=0;j<4;j++)c(1.883,.83+j*.434,5.41,.718,.029,.062)
 if(d.detalle){
  d.panel(-.321,1.671,1.47,0,4.095,2.082,'estante-94',fondo)
  for(let j=0;j<4;j++){
   c(-.192,.727+j*.515,1.644,4.33,.041,.471,crudo)
   for(let k=0;k<15;k++){
    const h=.174+(j*17+k*9)%13*.014
    c(-2.125+k*.274,.762+j*.515+h*.5,1.773,.14,h,.088,[0xc8994b,rojo,0xdbc6a8,verde,azul][(k*k+2*j+k)%5])
   }
  }
  for(const x of [-2.156,-.177,1.335])c(x,1.804,1.921,.058,2.171,.06,crudo)
  d.cristalClaro(1.882,1.483,5.456,.728,1.832,.024,0x98aebe)
  d.cristalClaro(-.311,1.371,5.277,2.292,.432,.027,0x9ec2bd)
 }
 // Franja amarilla con extremos azules y cubierta delantera.
 c(.072,2.972,5.897,5.188,.549,.21,azul)
 c(.071,2.968,6.017,3.443,.483,.062,0xeac75c)
 if(d.detalle){
  // Dos bastidores estrechos junto a las neveras del local.
  for(const x of [-2.476,2.633]){
   c(x,1.378,7.737,.049,.053,3.643,azul)
   for(let j=0;j<4;j++)c(x,1.422,6.143+j*1.09,.073,2.226,.058,verde)
  }
 }
 c(.078,3.204,7.976,5.925,.115,4.65,0x663c34)
 c(.078,3.121,10.268,5.946,.132,.099,rojo)
 for(const x of [-2.744,2.897]){
  c(x,1.689,9.909,.105,3.117,.093,azul)
  c(x,3.068,7.971,.092,.14,4.121,azul)
 }
 if(d.detalle){
  d.cieloRaso(.075,3.098,7.621,4.916,.059,2.811,0,0xf7f0e2)
  for(let j=0;j<29;j++)c(-2.786+j*.204,3.27,7.976,.055,.044,4.654,teja)
  for(const z of [6.593,8.64])c(.079,3.038,z,4.829,.027,.134)
 }
 d.adoquin(.12,11.872,5.741,2.352,0xb0967b)
 d.orientar()
}

function esquina(d){
 const {c,vano}=local(d,1)
 c(.025,2.568,-.047,5.606,7.18,12.462)
 c(.031,6.142,-.039,5.69,.192,12.523,0xe1ddd1)
 c(-.657,3.341,6.403,4.374,.19,.691,arena)
 vano(1.389,4.562,6.216,1.537,1.286,3)
 vano(.007,4.627,6.212,.431,.906,1)
 if(d.detalle)for(let k=0;k<5;k++)c(1.393,4.1+k*.227,6.385,1.574,.026,.034,crudo)
 // Lamas horizontales de la esquina sobre el patio.
 for(let j=0;j<7;j++){
  c(-2.033,4.042+j*.192,6.305,1.377,.111,.179,0xb8b6ad)
  c(-2.799,4.042+j*.192,5.278,.182,.11,2.134,0xb8b6ad)
 }
 c(.018,-.308,8.057,5.774,1.171,4.168,0xb8806b)
 c(-.622,1.499,6.232,1.493,2.419,.197,oscuro)
 vano(1.374,1.66,6.201,1.414,1.354)
 // Portón oscuro y paño contiguo con barrotes de sección gruesa.
 c(.018,.183,9.758,5.836,.297,.301,0x999492)
 c(-1.038,2.703,9.713,3.576,.165,.682,oscuro)
 if(d.detalle){
  for(let j=0;j<9;j++)c(.011,.283,6.461+j*.375,5.728,.011,.013,0xe3d6b9)
  for(let j=0;j<15;j++)c(-2.464+j*.358,.283,8.013,.011,.011,3.546,0xe3d6b9)
 }
 for(let j=0;j<10;j++)c(-2.556+j*.337,1.382,9.861,.043,2.42,.08,oscuro)
 for(const y of [.427,1.271,2.524])c(-1.035,y,9.87,3.276,.077,.095,oscuro)
 for(const x of [-2.824,.743,2.886])c(x,1.301,9.753,.222,2.768,.256)
 c(1.846,1.349,9.832,1.913,2.322,.083,0x342d29)
 // Retorno hacia la 57, separado del paso peatonal de la esquina.
 for(let j=0;j<3;j++){
  const x=-4.411-2.964*j
  c(x,.201,9.74,2.994,.528,.211,0xcda296)
  c(x,2.51,9.74,2.994,.077,.127,teja)
  for(let k=0;k<8;k++)c(x-1.285+.368*k,1.482,9.749,.119,2.03,.131,j?0xc47c69:0xd9b0a1)
  c(x-1.466,1.153,9.739,.156,2.769,.174,0xc0705e)
 }
 for(const z of [-2.846,2.089,7.017]){
  c(-11.845,.212,z,.194,.53,4.963,arena)
  c(-11.845,2.514,z,.093,.083,4.985,teja)
  d.verja(-11.845,1.482,z,4.943,2.031,.083,Math.PI/2,0xbc7f6c)
 }
 d.orientar()
 d.arbol(...punto(1,-7.564,11.02),8.753)
}
function contigua(d){
 const {c,vano}=local(d,2)
 c(-.021,1.114,.016,6.538,4.29,11.389,0xe2d6c5)
 c(-.014,3.224,.039,6.596,.209,11.434)
 c(-.191,2.813,6.251,6.181,.145,1.413,arena)
 c(-.764,1.427,5.731,1.164,2.426,.086,0x775745)
 vano(1.577,1.638,5.718,1.968,1.432,3)
 vano(-2.131,1.616,5.718,.969,1.376)
 c(-.768,.149,6.466,1.651,.261,1.461,crudo)
 c(.017,.121,6.406,5.828,.199,.617,crudo)
 d.adoquin(-.677,9.818,1.572,5.453,0xb7a68d)
 for(const x of [-2.143,1.586]){
  c(x,.542,8.043,1.513,.617,1.131,0xbdb6a5)
  for(let j=0;j<3;j++)d.mata(x-.49+.481*j,.845,8.047,.574,j,0x4d6334)
 }
 d.orientar()
}

function ficha(i,id,n,dir,h,pisosJuego,dibujar,fuente,alcance,vistas){
 const [X,Z,a,l]=plantas[i]
 const [x,z]=punto(i,0,l)
 const perspectivas=vistas.map(([vista,nombre,u,y,v,m,o,inclinacion,campo])=>{
  const [x,z]=punto(i,u,v)
  return {vista,nombre,origen:[X,Z],ojo:[x,y,z],rumbo:atan2(m-u,v-o)-a,inclinacion,campo}
 })
 return {id,n,dir:dir+' · Altos de Riomar',x,z,a:-a,elevacion:i===2?-.016:-.059,
  radio:98,alto:h,alturaJuego:h,pisosJuego,ocultar:[[X,Z]],
  edificio:{x:X,z:Z,h,ancho:[5.22,5.69,6.59][i],nombre:n,encuadre:.46},
  dibujar,fuente,alcance,perspectivas}
}
function limite(i,x,z,u,v){
 return [...punto(i,x,z),...punto(i,u,z),...punto(i,u,v),...punto(i,x,v)]
}
const foto='https://alternativacaribe.info/wp-content/uploads/2025/06/IMG_1717-1024x576.jpeg'
export const rioChicamocha=[
 {...ficha(0,'riomar-chicamocha','Autoservicio Chicamocha','Calle 94 #56-50',6.24,2,tienda,
  'https://co.near-place.com/autoservicio-chicamocha-esq-carrera-57-calle-94-56-50-barranquilla',
  'Abertura, cubierta, colores y frente comercial según dos vistas parciales. Estantería, fondo y planta alta aproximados.',
  [['tienda','Ventanilla desde el andén',-1.623,1.939,12.815,-.235,5.41,.084,49],
   ['hilera','Frentes de la calle 94',7.875,2.467,22.36,-1.474,5.752,-.034,41]]),
  tipoJuego:'comercio'},
 {...ficha(1,'riomar-94-56-58','Casa de la esquina · 94 con 57','Calle 94 #56-58',6.24,2,esquina,
  foto,'Se distinguen un portón oscuro, las barras del costado, el volumen claro y algunas ventanas en altura. Retiro y límites laterales aproximados.',
  [['jardin','Vista del cierre hacia la 57',-14.912,2.013,17.902,-3.518,9.672,.035,47],
   ['ventanas','Planta alta hacia el cruce',6.591,4.872,15.01,.816,6.231,.044,36]]),
  solidos:[limite(1,-11.909,9.603,2.996,9.901),limite(1,-11.964,-5.34,-11.731,9.591)],
  altosSolidos:[2.694,2.616]},
 ficha(2,'riomar-94-56-42','Casa baja de la 94','Calle 94 · altura del 56-42',3.33,0,contigua,
  'https://www.openstreetmap.org/way/675042886',
  'Planta y orientación cartográficas. Altura, vanos, acceso y jardín estimados, sin confirmación visual.',
  [['antejardin','Retiro hacia la 94',4.669,1.937,14.835,.128,5.72,.057,49]])
]
