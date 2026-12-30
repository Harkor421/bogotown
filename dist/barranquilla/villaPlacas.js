import {vistasAlojamiento,bordePiscina,patioAlojamiento} from './villaMosaico.js'
// Villa Santos. Huellas © colaboradores de OpenStreetMap (ODbL).
// Fuentes, placas y márgenes de error en source/barranquilla/norte/villaPlacas.md.
import {cota} from './terreno.js'
const {cos,sin,atan2,PI}=Math
const ladrillo=0xbe7757,teja=0xb6634a,caoba=0x663323,forja=0x604f40,
 blanco=0xf1f0e9,moldura=0xfbfaf2,cal=0xe4dfd9,umbria=0x47413a
function mundo([x,z,a],u,v){return [x+u*cos(a)+v*sin(a),z-u*sin(a)+v*cos(a)]}
function vista(id,n,dir,fuente,alcance,p,h,ancho,u,v,dx,dz,elevacion,modelo){
 const [x,z]=mundo(p,u,v),[X,Z]=mundo(p,dx,dz)
 return {id:'villa-'+id,n,dir,fuente,alcance,x,z,a:atan2(X-x,z-Z),elevacion,
  radio:114,ocultar:[[p[0],p[1]]],alturaJuego:h,
  edificio:{x:p[0],z:p[1],h,ancho,encuadre:.52,nombre:n},
  dibujar(d){
   const base=cota(p[0],p[1]),suelo=(u,v)=>cota(...mundo(p,u,v))-base
   d.orientar(...p)
   modelo(d,(x,y,z,w,h,f,t)=>d.caja(x,y,z,w,h,f,0,t),suelo)
   d.orientar()
  }}
}

// Los tres cuerpos tienen vuelos y aleros independientes. El del centro
// retrocede hasta el arco de la puerta. El pasillo lateral queda a la derecha.
function apartaestudios(d,b){
 b(2.15,4.13,-4.3,6.98,10.46,3.69,ladrillo)
 b(-.05,2.77,.64,11.45,7.54,6.26,ladrillo)
 b(-4.13,2.775,4.73,3.27,7.55,2.93,cal)
 b(-2.28,2.78,4.73,2.48,7.56,2.87,ladrillo)
 b(-.11,2.766,4.29,1.94,7.532,1.42,blanco)
 b(2.49,2.64,4.51,3.36,7.28,2.41,ladrillo)
 b(4.9,2.8,4.18,1.56,7.6,1.11,teja)
 b(2.52,5.452,5.65,4.42,2.945,1.25,ladrillo)
 b(-.474,6.286,5.181,.968,.63,1.43,blanco)
 b(2.11,5.386,6.294,2.12,2.8,.073,blanco)
 // Junto a la puerta de servicio se ven una abertura baja con reja,
 // un cajetín y una bajante. El muro vuelve hacia la cámara sin hueco.
 b(5.158,2.394,4.755,2.118,3.095,.112,blanco)
 b(5.158,1.574,4.821,2.118,1.423,.053,0xa8553b)
 b(5.487,2.184,4.854,1.001,2.255,.135,caoba)
 b(5.487,2.178,4.935,.851,2.151,.059,0x302b29)
 b(5.487,1.054,5.051,1.141,.121,.486,cal)
 ventana(4.593,2.132,4.878,.562,.923,2)
 b(4.51,3.335,4.863,.237,.363,.126,0xb4b0ab)
 b(4.519,3.33,4.939,.126,.228,.053,forja)
 if(d.detalle){
  d.viga(4.799,3.683,5.829,4.799,6.818,5.829,.043,cal)
  d.viga(4.799,6.818,5.829,4.814,6.948,6.812,.049,cal)
  for(const y of [4.441,5.986])b(4.798,y,5.837,.099,.035,.098,forja)
  for(const r of [1.843,2.118,2.382])b(4.593,r,5.058,.602,.032,.037,forja)
 }
 // Garaje con cuatro hileras de entrepaños. Zócalos continuos en las esquinas.
 b(-6.049,1.45,6.28,5.5,4.9,3.88,ladrillo)
 b(-6.06,2.33,8.28,5.09,2.37,.16,caoba)
 b(-6.06,2.302,8.39,4.96,2.318,.131,cal)
 b(-6.451,5.16,5.063,2.91,2.72,2.36,blanco)
 for(const [x,z,w] of [[-3.235,8.22,.55],[-2.09,6.19,1.87],[2.46,5.74,3.28]]){
  b(x,2.55,z,w,.098,.18,moldura)
  b(x,2.478,z,w,.067,.13,cal)
 }
 function alero(x,y,z,w,f){
  b(x,y-.08,z,w-.12,.155,f-.09,caoba)
  d.tejado(x,y,z,w,.53,f,teja)
  if(!d.detalle)return
  for(let j=0;j<w-.12;j+=.32)b(x-w/2+j+.1,y-.192,z+f/2-.22,.085,.105,.38,0x764329)
  for(let j=.1;j<w;j+=.205)d.viga(x-w/2+j,y-.019,z+f/2+.016,x-w/2+j*.93+w*.035,y+.105,z+f*.40,.066,j%.41<.2?teja:0xbd6c50)
 }
 alero(-6.05,3.927,7.282,5.92,3.023)
 alero(-3.631,6.622,5.121,8.422,3.54)
 alero(2.522,6.946,5.31,4.981,3.32)
 alero(5.09,6.672,4.13,1.88,2.187)
 function ventana(x,y,z,w,h,n){
  b(x,y,z,w,h,.085,caoba)
  b(x,y,z+.055,w-.129,h-.147,.053,0x384956)
  for(let i=1;i<n;i++)b(x-w/2+w*i/n,y,z+.106,.056,h-.101,.085,caoba)
  b(x,y-h/2-.043,z+.029,w+.153,.091,.24,blanco)
  if(!d.detalle)return
  for(let j=0;j<n;j++){
   const u=x-w/2+w*(.5+j)/n
   b(u,y,z+.172,.025,h-.083,.031,forja)
   for(const s of [-1,1])for(const t of [-1,1])
    d.viga(u,y+s*h*.214,z+.189,u+t*w*.405/n,y,z+.189,.017,forja)
  }
 }
 ventana(-6.523,5.61,6.266,1.461,1.33,3)
 ventana(-1.97,5.164,6.195,1.206,1.736,2)
 ventana(2.068,5.792,6.36,1.797,1.605,3)
 ventana(2.54,2.65,5.748,2.224,2.164,4)
 ventana(5.425,5.244,4.762,.82,1.078,2)
 d.ventanaArco(-.115,3.194,5.025,1.828,4.036,.125,caoba)
 d.ventanaArco(-.115,3.186,5.106,1.669,3.845,.071,0x2e3034)
 for(const y of [1.438,3.625,4.35])b(-.115,y,5.193,1.713,.062,.057,forja)
 for(let i=-4;i<=4;i++)b(-.115+i*.197,2.781,5.199,.026,3.091,.042,forja)
 for(let i=0;i<=10;i++){
  const a=i*PI/10
  d.viga(-.115,4.349,5.186,-.115+.814*cos(a),4.351+.74*sin(a),5.186,.018,forja)
 }
 if(d.detalle){
  for(let i=0;i<8;i++)for(let j=0;j<4;j++){
   const x=-8.20+i*.612,y=1.461+j*.55
   b(x,y,8.46,.56,.427,.04,0xd2ccc1)
   b(x,y,8.49,.477,.343,.04,blanco)
  }
  for(let i=-1;i<=1;i++)for(const s of [-1,1])for(const t of [-1,1]){
   const x=-.115+i*.51
   d.viga(x,2.556+s*.48,5.224,x+t*.241,2.556,5.224,.021,forja)
  }
 }
 for(let j=0;j<3;j++)b(-.115,.978-j*.064,5.53+j*.346,1.978,.494,.67,0xb86f54)
 jardin(d,b)
 piscina(d,b)
}

// El andén sigue el desnivel. Sobre cada explanada se marca el aparejo que
// se ve en la foto frontal y en las dos vistas oblicuas de los parqueaderos.
function jardin(d,b){
 b(-.09,.675,11.041,1.877,.829,10.268,0xc8ac90)
 b(-6.102,.753,11.986,5.602,.821,7.646,0xc39679)
 b(4.256,.657,10.369,4.095,.826,11.129,0xb45942)
 for(const [x,z,w,f] of [[-.09,16.698,1.876,1.195],[-6.102,16.539,5.602,1.436],[4.256,16.82,4.095,1.716]]){
  d.adoquin(x,z,w,f,0xad5a42)
 }
 b(6.21,1.28,10.117,.115,1.478,10.832,0xad573b)
 b(6.21,2.749,10.117,.124,1.505,10.832,blanco)
 b(6.21,3.522,10.117,.173,.076,10.866,moldura)
 if(d.detalle)patioAlojamiento(d)
 for(const s of [-1,1]){
  const x=s*1.689-.238
  b(x,.99,11.103,1.382,.864,9.592,blanco)
  b(x,1.452,11.103,1.442,.067,9.612,moldura)
  b(x,1.486,11.103,1.245,.051,9.379,0x573d27)
  for(let i=0;i<10;i++){
   const z=6.958+i*.912
   d.esfera(x,1.796,z,.613,.488,.694,i%2?0x537b33:0x436732)
   if(!d.detalle)continue
   const u=s*.878-.09
   b(u,1.234,z,.227,.226,.622,0x93442c)
   for(let j=0;j<3;j++){
    d.esfera(u,1.44,z+(j-1)*.172,.157,.149,.135,0x5f7b3c)
    d.racimo(u-s*.047,1.589+.057*sin(i+3*j),z+(j-1)*.163,.329+.066*sin(i+j),i+j*1.79,
     [0xfef5df,0xe88741,0xad3c86,0xecdfde][(j+i)%4])
    d.racimo(x+.416*cos(i+j*4),2.146,z+.364*sin(i+4*j),.367,i+j*2.389,j%2?0xbd4933:0xdd643e)
    if(!j)d.mata(u,1.349,z,.371,i*3.82,0x627d3d)
   }
  }
 }
 d.arbol(-2.11,12.37,6.49,'palma')
 d.arbol(-1.33,7.075,3.67,'palma')
 d.arbol(1.249,7.334,3.38,'palma')
}

function piscina(d,b){
 b(-.053,6.586,.639,11.424,.125,5.949,0xcca482)
 b(-.771,6.666,.653,6.742,.059,2.526,0x44bade)
 for(const z of [-.682,1.982])b(-.771,6.711,z,7.044,.084,.197,0xe8ad85)
 for(const x of [-4.216,2.667])b(x,6.712,.653,.196,.089,2.546,0xe8ad85)
 b(-5.61,7.244,.635,.152,1.236,5.914,blanco)
 b(-.131,7.24,-2.218,11.047,1.215,.155,cal)
 b(5.569,7.072,.623,.146,.928,5.832,blanco)
 b(2.151,9.31,-4.296,7.044,.1,3.732,teja)
 b(3.911,8.126,-2.41,1.036,2.35,.113,caoba)
 bordePiscina(d,b)
 if(!d.detalle)return
 for(let j=0;j<5;j++)for(let i=0;i<5;i++)b(-.568+i*.845,7.991+j*.286,-2.432,.449,.142,.074,0xeccbb3)
 for(const x of [3.473,4.401]){
  b(x,6.861,.506,.632,.114,1.713,0x354647)
  for(const s of [-1,1]){
   b(x+s*.264,6.763,.936,.051,.233,.578,umbria)
   d.viga(x+s*.257,6.887,-.091,x+s*.257,7.47,-.864,.034,umbria)
  }
  for(let i=0;i<6;i++)b(x,6.923+.095*i,-.122-.134*i,.59,.08,.129,0x28383a)
 }
}

// Fundanat. El acceso se ve alineado con el hueco en la verja.
// A la izquierda sobresale el ventanal de la habitación situada sobre el garaje.
function fundanat(d,b,suelo){
 b(.997,2.52,-1.026,9.031,6.96,15.631,blanco)
 b(-4.604,2.439,-.981,2.237,6.797,12.736,cal)
 b(-3.861,4.089,6.625,3.6,3.498,4.799,blanco)
 b(-3.862,2.383,7.082,3.649,.218,4.046,cal)
 b(-3.946,1.466,6.798,3.451,2.106,.104,0x867e6b)
 b(-5.562,1.361,8.002,.213,2.697,2.109,blanco)
 b(-2.474,1.37,8.004,.248,2.73,2.111,blanco)
 b(3.885,3.239,7.286,3.249,5.371,3.141,blanco)
 b(.111,5.356,7.572,4.344,1.133,2.504,cal)
 b(-1.32,3.164,7.467,1.472,3.732,2.289,blanco)
 // Ventanal corrido de cuatro paños, alféizar escalonado y doble cornisa.
 b(-3.592,4.318,9.032,2.769,1.322,.059,0x455c63)
 b(-3.609,3.603,9.114,2.938,.169,.249,moldura)
 b(-3.608,3.497,9.081,2.817,.082,.189,cal)
 for(let j=0;j<=4;j++)b(-4.974+j*.69,4.318,9.093,.045,1.397,.052,blanco)
 for(const [x,z,w] of [[-3.856,9.037,3.724],[.109,8.871,4.352],[3.903,8.92,3.364]]){
  b(x,5.454,z,w,.066,.133,moldura)
  b(x,5.771,z,w+.044,.135,.207,moldura)
  b(x,5.911,z,w-.146,.157,.138,blanco)
 }
 // Paso retranqueado, carpintería y marquesina.
 b(.926,2.454,6.822,2.958,2.473,.162,caoba)
 b(.925,2.438,6.918,2.761,2.129,.098,0x393835)
 b(.89,3.795,7.938,3.045,.257,2.431,moldura)
 for(const x of [-.494,2.335])b(x,2.398,8.786,.192,2.608,.363,blanco)
 for(let j=0;j<=6;j++)b(-.466+j*.452,2.417,6.986,.082,2.26,.079,caoba)
 for(let j=0;j<4;j++)b(.917,.977-j*.142,8.125+j*.342,2.804,.654,2.629,0xd4c7b1)
 if(d.detalle){
  for(const s of [-1,1]){
   const x=.907+s*.61
   for(const t of [-1,1])d.viga(x,2.563+t*.667,7.052,x+s*.483,2.567,7.052,.031,caoba)
  }
  for(let i=0;i<11;i++)b(-3.963,.749+i*.133,6.872,3.104,.049,.058,0xa59c87)
 }
 // Seguir el terreno del antejardín hasta el andén.
 d.adoquin(.922,13.791,2.211,8.614,0xb89f82)
 d.adoquin(-4.306,13.25,4.595,9.629,0xbfb29f)
 for(const [x,w] of [[-1.33,2.137],[3.961,3.795]]){
  b(x,.964,11.997,w,.759,5.828,blanco)
  b(x,1.356,11.996,w+.081,.095,5.892,moldura)
  b(x,1.418,11.997,w-.216,.052,5.433,0x616f36)
 }
 d.arbol(3.139,12.972,8.368,'arbol')
 for(let j=0;j<5;j++)d.esfera(-1.437,1.992,9.826+j*.726,.623,.916,.556,j%2?0x41622d:0x5c7134)
 // Hueco peatonal entre dos jardineras. Portón de garaje en la crujía izquierda.
 for(const [iz,de] of [[-7.722,-2.23],[-2.23,.337],[1.527,4.65],[4.65,6.083]]){
  const y=suelo(iz,15.831),w=de-iz,x=(iz+de)/2
  for(const h of [.157,2.109])b(x,y+h,15.826,w,.078,.094,blanco)
  const n=Math.ceil(w/(d.detalle ? .126 : .273))
  for(let j=0;j<n;j++)b(iz+j*w/n,y+1.111,15.884,d.detalle ? .069 : .123,2.213,.072,blanco)
  if(iz===-2.23||iz===1.527){
   b(x,y+.321,16.152,w-.55,.344,.382,blanco)
   b(x,y+.498,16.152,w-.469,.076,.438,moldura)
   b(x,y+.567,16.152,w-.622,.075,.294,0x5f763e)
  }
 }
 for(const x of [-7.727,-2.232,.333,1.528,4.653,6.086])b(x,2.068,15.858,.118,2.307,.163,blanco)
 b(.929,3.149,15.855,1.246,.117,.143,moldura)
 for(let j=-4;j<=4;j++)b(.928+j*.12,3.267,15.859,.06,.26-.043*Math.abs(j),.076,blanco)
 patio(d,b)
}

function patio(d,b){
 b(.332,-.524,-11.199,10.387,.612,4.971,0xb9a68c)
 b(-4.133,-.526,-8.083,1.436,.611,1.561,0xb9a68c)
 b(.327,1.318,-13.636,10.397,3.465,.167,blanco)
 b(.339,2.984,-9.853,10.407,.138,2.967,blanco)
 for(const x of [-4.747,5.429])b(x,1.309,-10.818,.184,3.444,5.737,blanco)
 for(const x of [-4.436,-1.293,1.855,5.083]){
  b(x,1.396,-11.147,.23,3.133,.263,blanco)
  for(const y of [.057,2.743])b(x,y,-11.147,.356,.296,.338,moldura)
 }
 if(!d.detalle)return
 for(let j=0;j<5;j++){
  const x=-3.719+2.037*j
  d.ventanaArco(x,1.325,-13.531,1.856,2.622,.106,0xa1613a)
  b(x,1.691,-13.427,.207,.235,.113,cal)
  d.esfera(x,.674,-12.983,.945,.538,.504,j%2?0x395933:0x486b36)
 }
 b(.334,.041,-12.919,9.993,.474,.854,blanco)
 b(.334,.288,-12.919,10.115,.094,.933,moldura)
 for(const x of [-3.706,2.873]){
  b(x,.538,-9.913,1.17,.081,.845,blanco)
  b(x,.173,-9.913,.133,.728,.137,cal)
  for(const s of [-1,1]){
   b(x+s*.893,.247,-9.931,.446,.094,.441,0xc52f25)
   b(x+s*1.09,.496,-9.931,.082,.464,.425,0xb32b23)
   for(const z of [-10.092,-9.739])b(x+s*.893,.021,z,.083,.487,.071,0xab3028)
  }
 }
}

export const villaPlacas=[
 {...vista('apartaestudios','Villa Santos Apartaestudios','Calle 96A #50-27',
   'https://villasantosapartaestudios.com/',
   'Frente, accesos y piscina · posición de la terraza y fondo estimados',
   [-3082.4,-1078.2,atan2(10.8,4.8)],9.36,14.73,1.423,26.28,-.574,6.2,-.073,apartaestudios),
   perspectivas:vistasAlojamiento,
   pisosJuego:3},
 vista('fundanat','Albergue Fundanat','Carrera 49C #98-86',
  'https://www.atrapalo.com.ar/hoteles/3348864-0_albergue-fundanat',
  'Acceso y patio · altura, linderos y posición del patio estimados',
  [-3387.1,-967.9,atan2(-2.8,10.9)],6,13.89,1.118,34.376,.731,8.6,-.019,fundanat)
]
