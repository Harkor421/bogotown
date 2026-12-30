// Fachadas estudiadas desde la calle 87 y la carrera 58.
// Las vistas de acceso y los límites de la comparación se registran en norte/rioTorres.md.
const {cos,sin}=Math
const marfil=0xe6dfd0,blanco=0xf2f0e7,cal=0xf9f9f2,hierro=0x2a2b28,aluminio=0xbac1bd
function piezas(d){
 const c=(x,y,z,w,h,f,t)=>d.caja(x,y,z,w,h,f,0,t)
 function vano(x,y,z,w,h,n,color,marco){
  c(x,y,z,w,h,.087,color)
  if(!d.detalle)return
  for(let i=0;i<=n;i++)c(x+w*(i/n-.5),y,z+.064,.046,h,.054,marco)
  for(const s of [-1,1])c(x,y+s*h/2,z+.058,w+.069,.059,.053,marco)
 }
 function plantas(x,y,z,w){
  const n=Math.ceil(w*(d.detalle?4.1:1.29))
  for(let k=0;k<n;k++){
   const a=x+w*((k+.5)/n-.5)
   d.esfera(a,y+.035*cos(3*a),z+.091*sin(2*a),w*.72/n,.253+.071*sin(a*4),.276,k%3?0x476d33:0x77974a)
  }
 }
 return {c,vano,plantas}
}

function ibiza(d){
 const X=-1981.7,Z=-1220.8,A=-2.261545
 d.orientar(X,Z,A)
 const {c,vano,plantas}=piezas(d)
 const crema=0xdcd1bc,vidrio=0x3e4b51,gris=0x6e706e
 // La vista alta de Mallorca permite identificar dos módulos y parte del tercero de la 87.
 // Se conservan los bajos y el acceso de la foto de Waze.
 const rosa=0xd5c1b3,piedra=0xb4978a,canal=0x604d42,azul=0x4985ad,sombra=0x343739
 for(const [k,x] of [-18,0,18].entries()){
  const z=x*.024
  c(x,5.763,z-.133,18,13.44,14.804,marfil)
  c(x,12.469,z-.048,18,.152,15.362,blanco)
  const retiro=k===0?2.091:0
  c(x+retiro,13.834,z-1.457,17.927-2*retiro,3.528,8.528,crema)
  c(x+retiro,15.511,z-1.457,17.978-2*retiro,.178,8.684,blanco)
  if(k===0){
   c(-22.813,13.641,z-.929,.11,1.848,4.257,sombra)
   c(-19.699,15.641,z-.359,.102,1.195,2.227,hierro)
   c(-26.634,13.268,z-1.956,.076,.052,6.615,hierro)
   c(-24.633,13.264,z+1.289,4.069,.048,.047,hierro)
  }
  c(x,15.445,z-.601,3.786,3.112,6.33,marfil)
  c(x,16.711,z-.61,3.943,.187,6.522,blanco)
  for(const s of [-1,1]){
   // Muros de cierre a ambos lados de los vanos en celosía.
   c(x+s*7.679,6.261,z+7.298,2.584,12.507,.758,crema)
   c(x+s*4.115,12.85,z+7.442,4.466,.865,.317,crema)
   c(x+s*6.366,13.11,z+5.061,.177,1.171,4.738,marfil)
   vano(x+s*4.053,13.609,z+2.848,3.272,2.014,3,sombra,hierro)
   for(let j=0;j<4;j++){
    const y=1.773+j*3.068,u=x+s*4.129
    c(x+s*4.384,y,z-7.57,3.07,1.553,.116,vidrio)
    c(x+s*1.527,y,z-7.572,1.324,1.186,.112,vidrio)
    if(j===0&&k===1)continue
    vano(u,y+.175,z+7.299,3.604,1.642,4,j%3?vidrio:sombra,hierro)
    c(u,y-1.214,z+7.445,4.392,1.412,.361,rosa)
    const r=u+s*.729
    c(r,y-1.049,z+7.631,1.993,.228,.063,canal)
    if(d.detalle){
     for(let f=0;f<4;f++)c(r-.681+f*.448,y-1.046,z+7.665,.022,.202,.054,piedra)
     c(u,y-.499,z+7.429,4.421,.07,.468,crema)
     for(let n=0;n<10;n++){
      const w=u-1.989+n*.433
      c(w,y-1.682+.09*sin(n+j),z+7.64,.069,.045,.022,piedra)
     }
     if(j===3&&s<0&&k===0){
      c(u-.646,y-.188,z+7.59,.861,.594,.306,blanco)
      d.esfera(u-.748,y-.188,z+7.761,.239,.233,.034,gris)
     }
    }
    if(j>0&&((j*3+s+k)%4===0||j===3&&s<0)){
     plantas(u+.639,y-.412,z+7.524,1.625)
     if(d.detalle)d.mata(u+.644,y-.42,z+7.418,.861,x+j,0x537348)
    }
   }
   // Toldos azules sobre la última terraza, con caída hacia el pasamanos.
   const u=x+s*4.109
   for(let j=0;j<(d.detalle?9:3);j++){
    const f=(j+.5)/(d.detalle?9:3)
    c(u,15.126-.674*f,z+3.027+4.331*f,4.146,d.detalle?.117:.29,d.detalle?.51:1.498,j%2?azul:0x508bb4)
   }
   if(d.detalle){
    c(u,14.433,z+7.437,4.149,.121,.086,aluminio)
    for(const b of [-1,1])d.viga(u+b*1.889,15.103,z+3.029,u+b*1.889,14.383,z+7.425,.033,hierro)
    if(k===1&&s===-1)for(let i=0;i<6;i++)d.esfera(u+.263*cos(i*4),13.412+.246*sin(i*1.58),z+7.625,.166,.184,.18,0xad4366)
   }
  }
  // Cuerpo central estrecho con arco sobre el último descansillo.
  c(x,k===1?9.347:7.592,z+5.053,3.286,k===1?12.506:16.016,5.539,marfil)
  c(x,16.074,z+5.053,3.286,.948,5.539,marfil)
  c(x,16.653,z+2.874,3.435,.218,10.153,blanco)
  d.ventanaArco(x,12.58,z+7.889,1.987,1.872,.151,vidrio)
  c(x,12.251,z+7.98,1.981,.083,.082,hierro)
  for(let j=0;j<4;j++){
   if(!j&&k===1)continue
   vano(x,1.495+j*3.028,z+7.86,1.491,1.251,2,sombra,hierro)
  }
  if(k!==0){
   c(x,16.894,z+1.978,1.314,.335,1.484,crema)
   for(const b of [-1,1])d.tronco(x+b*.38,17.104,z+1.999,.207,.207,.14,gris)
  }
 }
 // Testero hacia la 56. El paño ciego y los huecos profundos se ven a la izquierda.
 for(const s of [-1,1]){
  const z=s*27*.024
  c(s*26.965,6.082,z-1.131,.335,13.412,12.951,crema)
  c(s*27.071,12.909,z-.245,.206,.72,14.745,marfil)
  for(let j=0;j<4;j++){
   const y=1.785+j*3.018
   c(s*27.168,y,z+2.029,.161,1.774,1.639,sombra)
   c(s*27.186,y+.343,z+3.475,.171,.461,.491,hierro)
   c(s*27.347,y-1.361,z+2.601,.586,.223,1.742,crema)
   if(d.detalle){
    for(const dy of [-.489,.933])c(s*27.331,y+dy,z+2.121,.459,.033,10.346,0xd1c5ac)
   }
  }
  for(let j=0;j<(d.detalle?8:3);j++){
   const f=j/(d.detalle?7:2)
   c(s*(22.592+4.433*f),15.016-.689*f,z-1.921,d.detalle?.663:2.361,d.detalle?.132:.388,6.22,0xc3b69f)
  }
  for(const w of [-4.941,-2.181,.61])c(26.814*s,13.867,z+w,.066,1.414,.072,hierro)
 }
 for(const s of [-1,1]){
  // Ventanas de los bajos a la sombra del acceso.
  c(s*4.079,1.271,7.32,4.193,2.749,.521,0x484945)
  vano(s*4.074,1.533,7.639,4.133,1.896,5,0x253335,hierro)
  c(s*4.069,2.677,7.642,4.883,.321,.935,cal)
  c(s*4.081,.231,7.647,4.249,.748,.443,blanco)
 }
 c(0,1.397,7.315,3.372,2.955,.437,hierro)
 vano(0,1.529,7.588,3.315,2.575,4,0x29476a,hierro)
 c(0,2.974,8.081,3.707,.317,1.591,marfil)
 // Murete escalonado con barrotes. La calle sube más de un metro de punta a punta.
 for(const s of [-1,1]){
  for(let i=0;i<8;i++){
   const x=s*(3.315+i*3.13),base=.196+.0193*x
   c(x,base-.073,12.565,3.128,1.227,.248,marfil)
   c(x,base+.571,12.559,3.128,.097,.311,blanco)
   for(const h of [.719,1.796])c(x,base+h,12.576,3.13,.056,.087,hierro)
   const n=d.detalle?17:7
   for(let k=0;k<n;k++)c(x+3.13*((k+.5)/n-.5),base+1.232,12.568,.044,1.294,.052,hierro)
   c(x+s*1.543,base+1.216,12.573,.086,1.441,.089,hierro)
   if(i%3!==1)plantas(x,base+.558,11.576,3.038)
   if(i===0||i===3)plantas(x,base+.251,13.076,2.628)
  }
  c(s*1.481,1.191,12.46,.542,2.947,.968,marfil)
  c(s*1.473,2.615,12.565,.573,.141,1.18,cal)
  c(s*1.176,1.394,12.731,.093,2.308,.112,hierro)
 }
 // El nombre va en el dintel claro, encima de la reja de dos hojas.
 c(0,2.787,12.484,3.568,.645,1.031,marfil)
 c(0,3.116,12.48,3.672,.079,1.163,cal)
 for(const h of [.333,1.309,2.414])c(0,h,12.738,2.365,.068,.085,hierro)
 for(let k=-8;k<=8;k++)c(k*.135,1.368,12.743,k?.042:.075,2.187,.052,hierro)
 c(0,.514,12.732,2.274,.344,.108,hierro)
 if(d.detalle){
  c(.209,1.38,12.802,.083,.332,.039,aluminio)
  c(1.462,1.61,12.963,.144,.279,.041,gris)
  c(1.462,1.65,12.991,.097,.096,.024,hierro)
 }
 d.panel(0,2.797,13.016,0,1.704,.532,'ibiza-53-122',g=>{
  g.fillStyle='#302e2c';g.textAlign='center';g.font='bold 89px sans-serif'
  g.scale(2,1);g.fillText('I b i z a',256,78,478)
  g.font='bold 31px sans-serif';g.fillText('53-122',256,120,282)
 })
 d.adoquin(0,10.988,2.38,6.743,0xb6b1a7)
 d.orientar()
 for(const [u,v,h] of [[-21.819,10.22,8.974],[-6.398,11.382,9.214],[7.282,11.252,9.472],[18.711,10.523,7.491]]){
  d.arbol(X+cos(A)*u+sin(A)*v,Z-sin(A)*u+cos(A)*v,h,'arbol')
 }
}

function monticello(d){
 d.orientar(-2387.1,-1749.7,2.796747)
 const {c,vano,plantas}=piezas(d)
 const nogal=0x7e6154,laton=0xb39f92,vidrio=0x447177,verde=0x76a7a3,pizarra=0x3d4748
 c(0,13.36,-.615,8.355,29.44,22.787,blanco)
 // Ventanal estrecho entre las dos alas. El recuadro desciende por debajo de la primera losa.
 c(-.783,15.022,11.645,1.913,26.052,1.86,cal)
 c(-.779,15.112,12.602,1.192,25.071,.074,vidrio)
 for(let j=0;j<8;j++){
  const y=3.034+j*3.109
  c(-.777,y+.046,12.657,1.186,.164,.045,0x5d898d)
  if(d.detalle){
   for(const x of [-1.334,-.212])c(x,y+1.467,12.667,.038,3.082,.034,aluminio)
   c(-.77,y+1.589,12.662,1.118,.034,.033,aluminio)
  }
  for(const [x,w,n] of [[-2.975,2.475,3],[2.184,4.039,5]]){
   // Los apartamentos de arriba repiten el lenguaje visible sobre el vestíbulo.
   c(x,y,11.49,w,.443,1.935,cal)
   vano(x,y+1.445,10.836,w-.184,2.406,n,j%2?vidrio:0x41666b,aluminio)
   c(x,y+.667,12.266,w-.083,.914,.088,j%2?verde:0x74a0a0)
   c(x,y+1.142,12.265,w,.061,.103,aluminio)
   for(let k=0;k<=n;k++)c(x+(w-.052)*(k/n-.5),y+.685,12.318,.039,.943,.045,aluminio)
   if(d.detalle){
    c(x,y+1.053,12.323,w,.028,.027,0xe0eae4)
    c(x,y+.249,12.331,w,.035,.039,aluminio)
    c(x,y-.234,11.773,w-.071,.037,1.108,0xe2e1d5)
   }
  }
  for(const s of [-1,1]){
   c(s*4.131,y+1.46,11.414,.141,2.81,1.447,blanco)
   for(const z of [-8.65,-4.23,5.417]){
    c(s*4.196,y+1.647,z,.079,1.544,1.861,0x50717a)
    if(d.detalle)c(s*4.219,y+.824,z,.132,.118,2.019,cal)
   }
   c(s*1.987,y+1.647,-12.05,2.631,1.568,.094,0x526e76)
  }
 }
 c(0,27.919,11.413,8.418,.322,1.919,cal)
 // Frente retranqueado en vidrio, jardinera alta y paño marrón con juntas.
 vano(-2.255,1.096,10.836,3.647,3.058,5,0x315353,pizarra)
 c(-4.086,1.178,11.297,.231,3.739,1.338,blanco)
 c(-2.731,-.475,11.623,2.081,.234,1.641,0xb5af9f)
 c(-.962,.047,11.829,1.389,1.45,1.959,pizarra)
 c(-.962,.817,11.827,1.448,.108,2.011,0x505450)
 plantas(-.936,1.033,12.286,1.256)
 c(1.994,.928,10.974,4.308,3.778,.488,nogal)
 if(d.detalle){
  for(let j=0;j<6;j++){
   const y=-.288+j*.584
   c(1.999,y,11.233,4.297,.576,.027,[0x7a5c50,0x816257,0x846659][j%3])
   if(j<5)c(1.996,y+.293,11.257,4.291,.017,.019,laton)
  }
  for(const x of [-3.075,-2.967])c(x,1.007,10.926,.032,.796,.051,aluminio)
  c(-1.577,1.557,10.924,.162,.241,.048,aluminio)
  c(-1.581,1.608,10.952,.091,.088,.026,pizarra)
  for(let i=0;i<9;i++)d.tronco(-1.49+i*.14,1.245+.063*sin(i),12.222,.039,.007,.546+.186*cos(i),0x608436)
 }
 d.panel(1.995,1.481,11.279,0,3.383,.821,'monticello-94-121',g=>{
  g.fillStyle='#e4e8e6';g.textAlign='left';g.font='bold 34px sans-serif'
  g.scale(2,1);g.fillText('EDIFICIO',11,32,423)
  g.font='bold 63px sans-serif';g.fillText('MONTICELLO',8,90,501)
  g.textAlign='center';g.font='bold 24px sans-serif';g.fillText('94 - 121',256,123,257)
 })
 // Pendiente modelada sobre el terreno. El acceso lateral queda cerrado al tráfico.
 d.adoquin(-2.898,16.73,2.597,8.538,0xc0b7a6)
 d.adoquin(1.779,16.263,4.76,9.914,0x9c9181)
 for(let i=0;i<6;i++){
  const z=12.062+1.441*i
  c(-.408,-.512-.077*i,z,.214,1.236,1.441,blanco)
  c(-.408,.117-.077*i,z,.254,.064,1.441,cal)
  if(d.detalle)for(let k=0;k<6;k++)d.adoquin(1.968,z-.582+.231*k,4.283,.032,0x82786b)
 }
 for(const x of [-.381,4.047]){
  for(const h of [.285,.556])d.viga(x,h,11.487,x,h-.447,19.893,.043,pizarra)
  for(let k=0;k<5;k++)d.tronco(x,-.037-k*.112,11.489+2.094*k,.047,.047,1.213,pizarra)
 }
 d.orientar()
}

export const rioTorres=[
 {id:'riomar-ibiza-87',pisosJuego:5,n:'Edificio Ibiza',dir:'Calle 87 #53-122 · Riomar',
  x:-1995.467,z:-1232.18,a:2.261545,elevacion:-.171,radio:126,
  ocultar:[[-1981.7,-1220.8]],dibujar:ibiza,
  perspectivas:[{
   vista:'mallorca',nombre:'Desde la terraza de Mallorca',origen:[-1961.3,-1263.2],
   ojo:[-1974.141,11.072,-1269.287],rumbo:2.88724,inclinacion:.11082,campo:58.14
  }],
  alcance:'Reja y acceso según Waze. Testero, arcos y toldos hacia Mallorca por la toma de terraza. Repetición y alturas aproximadas.',
  edificio:{x:-1981.7,z:-1220.8,h:15.6,ancho:54.56,encuadre:.521,nombre:'Edificio Ibiza'},
  fuente:'https://www.waze.com/live-map/directions/edificio-ibiza-calle-87-53-122-barranquilla?to=place.w.186908782.1868956749.6123172'},
 {id:'riomar-monticello',pisosJuego:9,n:'Edificio Monticello',dir:'Carrera 58 #94-121 · Altos de Riomar',
  x:-2378.756,z:-1772.93,a:-2.796747,elevacion:-.28,radio:132,
  ocultar:[[-2387.1,-1749.7]],dibujar:monticello,alcance:'Acceso, muro con letras plateadas, jardinera y balcones bajos. Modulación superior estimada',
  edificio:{x:-2387.1,z:-1749.7,h:28.08,ancho:8.51,encuadre:.526,nombre:'Edificio Monticello'},
  fuente:'https://www.waze.com/live-map/directions/edificio-monticello-carrera-58-94-121-barranquilla?to=place.w.186908782.1868956750.15743128'}
]
