// Villa Valentina · carrera 49C #100-211. Véase norte/villaValentina.md.
// Plantas de © colaboradores de OpenStreetMap, ODbL. Los dos frentes
// comparten un único acceso de peatones y un pasaje interior privado.
import {cota} from './terreno.js'

const X=-3840.5,Z=-1082.7,A=Math.PI
const mundo=(u,v)=>[X-u,Z-v]
const cal=0xf9f7f4,yeso=0xefedeb,sombra=0xddd9d5,remate=0x242327,
 aluminio=0xbcbfc2,reja=0x87837d,vidrio=0x37404b,gris=0x68717a,piso=0xc58061

// El balcón de la casa oriental se abre hacia la derecha. El segundo
// invierte el orden de ventanal, terraza y paño angosto.
function frente(d,b,u,v,h,s){
 const c=(x,y,z,w,k,l,t)=>b(u+s*x,h+y,v+z,w,k,l,t)
 const espejo=s>0,alto=espejo?6.644:6.42,fondo=espejo?8.83:9.186
 c(0,alto*.5-.808,-fondo*.5-.764,8.052,alto+1.614,fondo-1.515,yeso)
 c(-1.921,alto*.5-.181,-.879,4.227,alto+.284,1.773,cal)
 c(-1.925,alto-.565,-.908,4.23,1.145,1.832,cal)
 c(-1.92,alto+.023,-.92,4.282,.126,1.915,remate)
 // Repisa negra bajo la ventana partida, dintel y línea de la azotea.
 c(-1.838,4.548,.014,2.228,1.203,.128,sombra)
 c(-1.838,4.554,.086,2.119,1.054,.037,espejo?vidrio:remate)
 c(-1.838,3.941,.067,2.446,.154,.224,remate)
 c(-1.852,6.067,.023,4.07,.024,.031,sombra)
 c(1.021,4.198,-1.496,1.803,2.437,.092,aluminio)
 c(1.012,4.22,-1.43,1.67,2.313,.059,espejo?gris:vidrio)
 c(1.081,3.047,-.715,2.329,.172,1.683,yeso)
 c(1.074,2.991,.109,2.344,.127,.173,remate)
 c(1.051,5.748,-.737,2.342,.598,1.552,cal)
 c(1.043,6.075,-.725,2.384,.102,1.674,remate)
 for(const y of [.252,.573,.946])c(1.107,3.113+y,.102,2.443,.04,.043,aluminio)
 for(const x of [.068,1.097,2.184])c(x,3.572,.104,.045,.999,.046,reja)
 c(2.964,3.074,-.813,1.508,6.243,1.671,yeso)
 c(2.952,6.242,-.809,1.527,.123,1.733,remate)
 // Esquina achaflanada y franja vertical hacia el pasaje.
 c(3.87,3.044,-1.055,.402,6.093,1.366,yeso)
 d.caja(u+s*3.839,h+3.035,v-.175,.527,6.102,.087,s*.754,yeso)
 d.caja(u+s*3.843,h+6.167,v-.166,.567,.118,.127,s*.754,remate)
 c(4.067,6.126,-.996,.117,.121,1.377,remate)
 d.caja(u+s*3.844,h+4.176,v-.117,.366,1.809,.057,s*.754,gris)
 c(3.687,4.127,.014,.061,1.961,.063,aluminio)
 c(-1.774,1.694,.056,1.988,1.107,.103,vidrio)
 c(-1.787,1.086,.099,2.021,.108,.173,yeso)
 c(3.117,1.145,.039,1.07,2.312,.094,vidrio)
 c(2.728,1.091,.118,.044,.473,.067,aluminio)
 c(3.117,2.062,.108,1.083,.048,.067,reja)
 if(d.detalle)for(let i=0;i<6;i++)c(3.117,.416+i*.239,.092,.936,.023,.033,gris)
 for(const z of [-2.154,-5.446])c(4.057,1.527,z,.099,1.291,1.522,gris)
 for(let j=0;j<2;j++){
  c(4.032,4.649,-2.939-j*3.113,.052,.807,1.072,gris)
  c(4.071,4.222,-2.939-j*3.113,.234,.107,1.305,remate)
 }
 if(!d.detalle)return
 for(const [x,y,z,k] of [[-1.837,4.561,.114,1.091],[1.024,4.209,-1.378,2.334]])
  c(x,y,z,.035,k,.035,aluminio)
 c(1.061,3.827,-1.374,1.692,.031,.042,aluminio)
 c(1.198,5.427,-.662,.217,.055,.221,gris)
 c(1.192,5.407,-.668,.142,.045,.144,0xffebc8)
 for(let j=0;j<8;j++)c(-2.76+j*.277,1.658,.131,.029,1.178,.034,aluminio)
 c(-1.788,1.516,.139,2.014,.033,.042,aluminio)
 // Materas en el balcón derecho.
 if(!espejo)for(let i=0;i<2;i++){
  c(1.172+i*.36,3.258,-.153,.303,.289,.282,0xaf5d4f)
  d.mata(u+s*(1.172+i*.36),h+3.391,v-.15,.443,i,0x48632e)
  d.racimo(u+s*(1.162+i*.36),h+3.551,v-.12,.39,i,0xc44954)
 }
 for(let i=0;i<2;i++)for(const y of [1.719,4.588])
  c(-2.053+4.08*i,y,-fondo,2.104,1.217,.106,gris)
}

function entrada(d,b){
 const dintel=0xf5f3ed
 // Dos portones de estacionamiento y puerta independiente. Los
 // barrotes recorren el ancho completo sin escribir una vía en el mapa.
 function hoja(x,y,w,h,n){
  const z=5.74
  for(const v of [y+.051,y+h-.344])b(x,v,z,w,.085,.098,reja)
  for(let i=0;i<n;i++)d.verja(x+w*((i+.5)/n-.5),y+h*.5,z,w*.973/n,h,.065,0,reja)
  if(!d.detalle)for(let i=0;i<9;i++)b(x-w*.49+i*w*.122,y+h*.5,z,.059,h,.049,reja)
 }
 hoja(-2.548,.171,5.663,2.401,2)
 hoja(2.721,.108,4.871,2.412,2)
 for(const x of [.183,.327,5.127])b(x,1.326,5.818,.065,2.422,.079,reja)
 b(.263,2.28,5.798,9.987,.128,.143,reja)
 b(.274,2.281,5.879,9.968,.047,.022,aluminio)
 b(-6.089,1.16,5.738,1.417,3.051,.258,dintel)
 b(-6.694,1.218,-7.488,.219,3.393,26.638,cal)
 b(-6.696,2.899,-7.49,.321,.1,26.657,yeso)
 for(const [x,w] of [[5.321,.304],[6.369,.263],[9.279,.882]]){
  b(x,.791,5.758,w,2.811,.404,dintel)
  b(x,.029,5.949,w,.173,.051,sombra)
 }
 b(7.445,2.334,5.796,4.612,.522,.592,cal)
 b(7.453,2.619,5.789,4.757,.129,.684,remate)
 for(const [x,w] of [[5.931,.932],[7.685,2.358]]){
  b(x,.319,5.747,w,.537,.112,reja)
  b(x,1.992,5.746,w,.075,.083,reja)
  b(x,.587,5.749,w,.066,.074,reja)
  if(d.detalle)for(let i=0;i<=Math.round(w/.143);i++){
   const u=x-w*.5+i*w/Math.round(w/.143)
   b(u,1.334,5.757,.042,1.516,.036,reja)
  }
 }
 // Placa de la pilastra, sin reproducir datos ni textos ilegibles.
 b(9.361,1.232,5.991,.338,.487,.058,sombra)
 for(let i=0;i<3;i++)b(9.359+.038*i,1.367-.071*i,6.035,.232-.054*i,.074,.051,[0x485572,0x639363,0xdf9346][i])
 b(5.326,1.334,5.972,.119,.238,.082,gris)
 b(13.923,-.125,5.741,8.438,1.149,.239,dintel)
 hoja(13.885,.433,8.314,1.962,3)
 b(18.192,.758,-7.331,.173,3.372,26.248,yeso)
 if(!d.detalle)return
 for(const x of [-4.521,-2.105,.334,2.732,5.134])b(x,.161,3.837,.036,.015,3.744,0xe6c257)
 for(let j=0;j<20;j++){
  const u=-4.744+j*.44
  d.mata(u,.24,1.764,.727+.068*Math.cos(j),1.91*j,j%3?0x587243:0x768748)
 }
 for(let j=0;j<11;j++)d.mata(10.247+.56*j,-.03,1.284,.932,2*j,0x547442)
 d.estacionado(3.731,3.65,-.122,0x686661,.156,true,.907)
}

function valentina(d){
 d.orientar(X,Z,A)
 const b=(x,y,z,w,h,f,c)=>d.caja(x,y,z,w,h,f,0,c)
 // El andén y el parqueadero acompañan la pendiente de la 49C.
 b(-.17,-.462,2.916,10.76,1.194,5.908,piso)
 d.adoquin(-.103,3.585,10.634,4.439,0xc99b80,.153,true)
 b(6.714,-.554,-2.697,4.043,1.124,17.156,piso)
 d.adoquin(6.705,-2.602,4.036,16.998,0xce9a7b,.029,true)
 b(13.503,-.895,2.836,9.407,1.532,5.964,0x729356)
 b(8.84,.026,3.084,.107,.299,5.365,cal)
 b(-.481,.241,1.986,8.973,.208,.136,cal)
 b(-5.33,.198,3.467,.119,.31,4.316,cal)
 b(-4.818,.21,1.732,.925,.217,.156,cal)
 frente(d,b,.163,1.111,.209,1)
 frente(d,b,12.832,.327,-.139,-1)
 // Un paño similar aparece al final del paso. Se limita a lo visible
 // y no se le asigna un número de vivienda ni una huella independiente.
 b(5.792,2.507,-14.192,8.938,7.042,5.758,yeso)
 b(5.801,6.074,-14.191,8.988,.113,5.829,remate)
 b(6.6,4.489,-11.243,2.113,1.181,.141,gris)
 b(6.584,3.88,-11.195,2.262,.119,.177,remate)
 b(6.611,1.597,-11.212,1.222,2.488,.123,vidrio)
 b(5.756,1.231,-20.822,24.897,3.062,.207,yeso)
 b(5.749,2.795,-20.813,24.918,.103,.257,cal)
 // Umbrales escalonados del garaje, color de baldosa y jardinera.
 b(2.471,-.485,5.951,5.391,1.213,.278,0xd69774)
 b(-2.764,-.447,5.957,5.263,1.193,.279,0xcd916e)
 b(6.999,-.639,6.023,3.737,1.321,.437,0xc38868)
 b(7.326,-.643,6.275,3.126,1.025,.163,0xbb8262)
 b(13.932,-.613,5.744,8.406,1.013,.257,cal)
 b(9.916,-.601,6.263,.496,1.024,.754,sombra)
 if(d.detalle)for(let j=0;j<5;j++){
  const v=6.531-.122*j
  d.esfera(9.901,-.023,v,.204,.161,.162,0x4d622e)
  d.racimo(9.916,.039,v,.41,1.712*j,0xc34f37)
 }
 for(let i=0;i<7;i++){
  const v=.139-i*1.454
  b(4.621,.107,v,.384,.263,1.397,cal)
  d.mata(4.644,.224,v,.619,i,0x446437)
 }
 entrada(d,b)
 d.orientar()
 d.arbol(...mundo(11.42,3.54),5.84,'palma')
}

const rect=(x,z,u,v)=>[...mundo(x,z),...mundo(u,z),...mundo(u,v),...mundo(x,v)]
const [x,z]=mundo(6.42,16.751),[px,pz]=mundo(3.45,13.793),[cx,cz]=mundo(6.6,4.78)
export const villaValentina=[{
 id:'villa-valentina',n:'Villa Valentina',dir:'Carrera 49C #100-211',
 fuente:'https://www.legaltica.com/co/abogados/rodriguez-correa-abogados/',
 alcance:'Dos casas con balcones, acceso doble y jardín. Fondo y reparto de las viviendas estimados.',
 x,z,a:Math.PI,elevacion:-.147,radio:95,alturaJuego:6.91,pisosJuego:2,
 perspectivas:[
  {vista:'porton',nombre:'Desde la carrera 49C',origen:[X,Z],ojo:[px,2.308,pz],rumbo:-.043-A,inclinacion:.026,campo:74.05,encuadre:1.015},
  {vista:'pasaje',nombre:'Desde el paso interior',origen:[X,Z],ojo:[cx,1.689,cz],rumbo:.746-A,inclinacion:-.258,campo:68,encuadre:.92}
 ],
 solidos:[rect(-6.81,5.634,18.219,5.96),rect(-6.81,-20.903,-6.589,5.714),rect(18.082,-20.915,18.301,5.82),
  rect(-6.676,-20.93,18.184,-20.707),rect(1.343,-17.071,10.261,-11.197),rect(8.815,-8.806,17.105,.429),
  rect(-3.919,-7.731,4.259,1.206)],
 altosSolidos:[2.967,3.017,3.046,3.056,6.085,6.552,6.91],alto:6.91,
 ocultar:[[X,Z],[-3854.3,-1081.1]],dibujar:valentina
}]
