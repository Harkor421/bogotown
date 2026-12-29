// Villa Santos. Huellas © colaboradores de OpenStreetMap (ODbL).
// Fuentes, placas y márgenes de error en source/barranquilla/norte/villaPatios47.md.
import {cota} from './terreno.js'
const {cos,sin,atan2,PI}=Math
const blanco=0xf0efea,metal=0xf7f6f2,teja=0xa6452e,gris=0x8e8983,marco=0x352825,vidrio=0x45525a
function mundo([x,z,a],u,v){return [x+u*cos(a)+v*sin(a),z-u*sin(a)+v*cos(a)]}
function vista(id,n,dir,fuente,alcance,p,h,pisosJuego,ancho,u,v,dx,dz,elevacion,modelo){
 const [x,z]=mundo(p,u,v),[X,Z]=mundo(p,dx,dz)
 return {id:'villa-'+id,n,dir,fuente,alcance,x,z,a:atan2(X-x,z-Z),elevacion,
  radio:114,ocultar:[[p[0],p[1]]],alturaJuego:h,pisosJuego,
  edificio:{x:p[0],z:p[1],h,ancho,encuadre:.52,nombre:n},
  dibujar(d){
   const base=cota(p[0],p[1]),suelo=(u,v)=>cota(...mundo(p,u,v))-base
   d.orientar(...p)
   modelo(d,(x,y,z,w,h,f,t)=>d.caja(x,y,z,w,h,f,0,t),suelo)
   d.orientar()
  }}
}

// La primera foto de Sales mira a la esquina entre las dos fachadas.
// Desde el otro predio (98-94) asoman el mismo paño y la caja de escalera.
const sales='https://www.sales.com.co/inmueble-venta/casa-en-venta-en-barranquilla/17563'

function casa(d,b,suelo){
 const cal=0xf9f7f1,cemento=0xb9b5ae,claro=0xdedcd7
 // Reproducir los dos escalones de la planta sin cerrar el porche izquierdo.
 b(-1.171,1.312,-.927,9.236,4.627,11.418,blanco)
 b(4.609,1.247,1.473,2.324,4.461,7.009,blanco)
 b(-2.191,1.672,5.657,7.194,3.871,1.784,cal)
 b(.266,1.635,6.593,2.485,3.829,.172,blanco)
 const remate=(x,z,w,f)=>{
  b(x,3.596,z,w,.781,f,cal)
  for(const h of [3.498,3.751]){
   b(x,h,z+f/2,w,.023,.021,cemento)
   for(const s of [-1,1])b(x+s*w/2,h,z,.022,.023,f,cemento)
  }
 }
 remate(-1.168,-.949,9.484,11.747)
 remate(3.579,1.486,4.644,7.192)
 remate(-2.158,5.848,7.511,1.917)
 b(-1.151,3.999,-.974,9.37,.049,11.569,claro)
 b(3.648,3.998,1.455,4.414,.04,7.108,claro)
 b(-2.188,3.996,5.857,7.466,.049,1.889,claro)
 // Zaguán en sombra, zócalo macizo a la izquierda y puerta a ras del descanso.
 b(-3.422,1.916,6.568,4.827,2.587,.122,0x302421)
 b(-3.942,1.924,6.643,2.824,2.203,.043,0x201d1b)
 b(-4.117,.541,6.683,3.428,1.449,.141,cal)
 b(-1.693,1.876,6.698,1.393,2.554,.109,0x3e261f)
 b(-1.695,1.862,6.783,1.227,2.421,.084,0x231d19)
 for(const x of [-5.726,-2.397,-.992])b(x,1.94,6.738,.096,2.596,.095,marco)
 for(let j=0;j<22;j++){
  const x=-5.584+j*.211,y=x< -2.397?1.245:.605
  b(x,(y+3.209)/2,6.837,.031,3.209-y,.036,marco)
 }
 b(-1.19,1.676,6.889,.031,.337,.084,0xb09c6c)
 b(-.692,3.023,6.692,.344,.123,.037,marco)
 // Rejillas horizontales altas, independientes en cada quiebre.
 for(const [x,z,w] of [[.27,6.699,2.324],[3.433,4.994,4.209]]){
  b(x,2.969,z,w,.447,.055,0x302c2a)
  for(let j=1;j<w/.215;j++)b(x-w/2+j*.215,2.969,z+.039,.039,.431,.052,0x645144)
  if(d.detalle)b(x,3.045,z+.043,w,.041,.04,marco)
 }
 b(-3.299,.094,7.284,5.129,1.061,1.161,cal)
 b(-3.307,.441,8.051,5.097,.207,.414,claro)
 b(-3.309,.271,8.469,5.091,.212,.452,cemento)
 b(-3.313,.107,8.908,5.089,.21,.454,claro)
 d.adoquin(-.145,10.705,12.155,5.584,0xd4cabe)
 d.adoquin(-.121,14.836,12.158,2.756,0xc3b9ac)
 // Reja del antejardín. Tres paños y un tramo lateral
 // con abanico curvo junto a la casa del 98-94.
 function paño(x,z,w,giro,abanico=false){
  const poste=(u,y,v,a,h,t,c)=>giro?b(x+v,y,z+u,t,h,a,c):b(x+u,y,z+v,a,h,t,c)
  for(const s of [-1,1]){
   poste(s*w/2,1.312,0,.085,2.451,.087,metal)
   poste(s*w/2,2.566,0,.114,.099,.117,cal)
  }
  const n=Math.ceil(w/(d.detalle ? .146 : .244))
  for(let j=1;j<n;j++){
   const u=w*(j/n-.5)
   poste(u,1.403,0,.022,2.171,.022,metal)
   if(!d.detalle)continue
   d.tronco(giro?x:x+u,2.558,giro?z+u:z,.032,.002,.145,cal)
  }
  for(const y of [.494,1.674,2.324])poste(0,y,0,w,.031,.035,metal)
  if(abanico)for(let j=0;j<8;j++){
   const a=j*PI/16,u=w/2-.767*cos(a),h=1.65+.767*sin(a)
   d.viga(x,1.654,z+w/2,x,h,z+u,.014,metal)
   d.viga(x,h,z+u,x,1.65+.767*sin(a+.196),z+w/2-.767*cos(a+.196),.021,metal)
  }
 }
 for(let i=-1;i<=1;i++){
  const x=i*4.012,y=suelo(x,13.275)-.174
  b(x,(.367+y)/2,13.275,4.012,.367-y,.151,cal)
  paño(x,13.275,4.012,false)
 }
 paño(6.024,9.352,7.847,true,true)
 paño(-6.035,10.251,6.056,true)
 b(-6.05,.048,10.249,.207,.529,6.05,cal)
 b(6.031,.191,9.356,.146,.425,7.849,cal)
 // Jardinera en L: ciprés central, palmera fina y masa de flores claras.
 const jardin=(x,z,w,l)=>{
  b(x,.414,z,w,.839,l,cal)
  b(x,.806,z,w+.078,.086,l+.072,claro)
  b(x,.851,z,w-.153,.037,l-.146,0x5d4533)
 }
 jardin(.576,7.418,2.891,1.32)
 jardin(1.684,5.954,.618,1.632)
 jardin(3.948,5.923,3.956,1.611)
 d.tronco(1.078,1.512,7.397,.088,.068,1.519,0x695032)
 for(let j=0;j<6;j++){
  const r=.536-j*.078
  d.esfera(1.071,1.344+j*.464,7.346,r,.709,r*.863,j%2?0x435d2a:0x3e5420)
 }
 d.viga(3.519,.859,5.908,3.886,3.163,6.081,.074,0x866743)
 for(let j=0;j<11;j++){
  const a=j*2.397,r=1.213+.091*(j%3)
  const hoja=(u,v,y)=>d.viga(3.886+u*r*cos(a),y,6.081+u*r*sin(a),3.886+v*r*cos(a),y+(u?-.515:.321),6.081+v*r*sin(a),.038,0x778132)
  hoja(0,.49,3.163)
  hoja(.49,1,3.484)
  if(d.detalle)for(let k=0;k<8;k++)for(const s of [-1,1]){
   const t=k/8,x=3.886+t*r*cos(a),z=6.081+t*r*sin(a),y=3.163+(t<.49?t*.653:.321-(t-.49))
   d.viga(x,y,z,x+.196*cos(a+s*.913),y-.204,z+.196*sin(a+s*.913),.019,0x75813c)
  }
 }
 for(let j=0;j<8;j++){
  const x=2.202+j*.451
  d.esfera(x,1.069,6.146,.339,.247,.392,j%3?0x637b35:0x773c45)
 }
 for(let j=0;j<(d.detalle?42:9);j++){
  const t=j*2.398
  d.esfera(-.458+.533*cos(t),1.07+.353*sin(2*t),7.813+.432*sin(t),.193,.169,.172,j%4?0xe0d9bd:0x6c783e)
 }
 // Patio trasero. No asumir propiedad de la cubierta independiente del fondo.
 d.adoquin(-1.243,-8.186,9.47,2.993,0xad6550,.042)
 b(-1.218,.937,-9.521,9.539,2.881,.192,blanco)
 b(-1.219,2.391,-9.519,9.627,.127,.312,teja)
 b(-1.212,.132,-9.154,9.543,.561,.528,cal)
 b(-1.216,.414,-9.159,9.444,.025,.346,0x5d4533)
 for(let j=0;j<7;j++){
  const u=-5.375+j*1.397
  b(u,.225,-8.884,.151,.155,.032,teja)
  d.esfera(u,.903,-9.125,.527,.638,.417,0x55682f)
  for(let i=0;i<5;i++)d.esfera(u+.396*cos(2.4*i),1.253+.393*sin(i),-9.102+.185*sin(2.4*i),.224,.19,.212,[0xd78da3,0xb74452,0xe2ae83][j%3])
 }
 if(!d.detalle)return
 for(let j=0;j<57;j++)d.viga(-5.953+j*.169,2.484,-9.664,-5.953+j*.169,2.436,-9.365,.062,teja)
 // Pavimento de rombos sin texturas fotográficas.
 for(let j=0;j<7;j++)for(let i=0;i<22;i++){
  const x=-5.657+.422*i+.211*(j%2),z=-8.672+.286*j
  d.caja(x,.048,z,.285,.011,.285,PI/4,[0xa76050,0x9f5241,0xad6c56,0x904b3e][(i+j*5)%4])
 }
}

// El eje horizontal local recorre el ala larga, desde la carrera 47
// hasta el fondo del solar. El costado de las fotos queda en +Z.
function edificio(d,b){
 const carmin=0x94332f,vino=0x7d2927,blancoFrio=0xe5e6e3,cemento=0xc9cac7
 // Dos cuerpos blancos y el volumen de escalera que sobresale en el centro.
 b(-.021,5.127,-.507,22.392,12.429,7.268,blancoFrio)
 b(.64,5.153,-4.831,7.368,12.381,3.391,blanco)
 b(-.653,6.742,4.252,2.533,15.807,4.432,blanco)
 b(-.656,14.665,4.241,2.653,.085,4.573,cemento)
 b(-.818,6.313,6.476,.194,14.558,.142,blancoFrio)
 for(const x of [-1.936,.623])b(x,6.694,4.236,.133,15.898,4.639,blanco)
 // Cuatro filas de ranuras. El ático se retranquea bajo
 // las fajas rojas de la cubierta. El remate no se cuenta como vivienda.
 for(const [x,w,balcon,ranura] of [[-6.871,8.688,-4.272,-9.367],[6.393,9.544,5.025,9.726]]){
  const iz=x-w/2,de=x+w/2
  b(x,5.362,4.552,w,12.674,3.659,blanco)
  b(x,11.569,6.417,w,.193,.241,cemento)
  const retranqueo=x<0?1.313:.224,an=w-retranqueo,centro=x+retranqueo/2
  b(centro,12.188,1.036,an,2.676,10.335,blancoFrio)
  for(const y of [13.022,13.508]){
   b(centro,y,6.229,an+.068,.391,.201,carmin)
   b(centro,y,-4.139,an+.055,.387,.187,vino)
   for(const v of [iz+retranqueo,de])b(v,y,1.024,.152,.391,10.469,carmin)
  }
  b(centro,13.683,1.018,an+.074,.102,10.432,cemento)
  b(balcon,13.432,6.283,1.416,1.025,.266,carmin)
  b(balcon,12.401,6.467,1.667,.167,.651,cemento)
  for(const u of [balcon,balcon+(x<0?-2.237:2.357)]){
   b(u,12.048,6.224,1.773,.519,.138,marco)
   b(u,12.044,6.294,1.652,.432,.063,vidrio)
   b(u,12.041,6.337,.049,.431,.058,marco)
  }
  for(const u of [iz+.071,de-.077,ranura+(x<0?1.342:-1.343)])b(u,5.826,6.394,.145,11.752,.169,blancoFrio)
  b(ranura+(x<0?1.342:-1.343),12.445,6.307,.276,2.531,.214,vino)
  for(let j=0;j<4;j++){
   const y=.144+j*2.866
   // Abertura ranurada junto al frente ciego.
   b(ranura,y+1.912,6.412,1.434,.393,.149,marco)
   b(ranura,y+1.904,6.495,1.374,.322,.054,vidrio)
   // Pequeñas tribunas de concreto pintado. El hueco del antepecho
   // se forma con cuatro piezas y deja pasar luz entre ellas.
   b(balcon,y+1.163,6.424,1.315,2.235,.144,0x33383c)
   b(balcon,y+1.225,6.509,1.057,2.046,.074,vidrio)
   b(balcon,y+.046,6.842,1.666,.172,1.041,cemento)
   for(const s of [-1,1])b(balcon+s*.751,y+.598,6.832,.148,1.185,.946,vino)
   if(j===3)b(balcon,y+.618,7.296,1.632,1.249,.174,carmin)
   else{
    for(const s of [-1,1])b(balcon+s*.544,y+.615,7.298,.56,1.247,.166,carmin)
    b(balcon,y+.271,7.301,.531,.574,.169,carmin)
    b(balcon,y+.979,7.301,.531,.519,.169,carmin)
   }
   if(d.detalle){
    b(balcon,y+1.251,7.299,1.69,.055,.221,0x8e302d)
    b(balcon,y+1.541,6.549,.056,1.309,.042,marco)
    b(ranura,y+1.702,6.477,1.525,.056,.219,cemento)
    for(const s of [-1,1])b(ranura+s*.343,y+1.904,6.534,.026,.322,.041,marco)
   }
  }
 }
 for(let j=0;j<5;j++){
  const y=1.303+j*2.673
  for(const [x,w,h] of [[-1.385,.624,.615],[.263,.232,.611]]){
   b(x,y,6.477,w,h,.127,marco)
   b(x,y,6.551,w-.082,h-.08,.055,vidrio)
  }
 }
 // Medianeras y cara hacia la calle simplificadas. Sin atribuir locales
 // ni nombres comerciales a los paños que no salen en las fotografías.
 for(let j=0;j<4;j++){
  const y=1.525+j*2.866
  for(const s of [-1,1]){
   const u=s<0?-11.234:11.181
   for(const z of [-2.427,.903,4.944]){
    b(u,y,z,.105,1.338,1.736,gris)
    b(u+s*.061,y,z,.117,1.201,1.574,vidrio)
    b(u+s*.129,y,z,.069,1.19,.053,marco)
    b(u+s*.089,y-.652,z,.298,.085,1.857,cemento)
   }
  }
  for(const x of [-8.612,-5.569,6.48,9.369]){
   b(x,y,-4.175,1.821,1.345,.112,marco)
   b(x,y,-4.242,1.697,1.221,.077,vidrio)
   b(x,y,-4.309,.048,1.271,.07,cemento)
  }
 }
 // Acceso bajo el núcleo de circulación señalado por la placa distrital.
 b(-.584,1.308,6.536,1.837,2.596,.162,marco)
 b(-.579,1.297,6.654,1.708,2.462,.084,vidrio)
 b(-.57,1.294,6.712,.061,2.501,.052,gris)
 b(-.634,2.809,7.106,2.411,.146,1.423,blancoFrio)
 b(-.608,.066,7.126,2.469,.303,1.458,cemento)
 d.adoquin(-6.331,8.479,13.321,1.682,0xc2bbb1)
 d.adoquin(-16.225,8.411,6.631,1.841,0xa9a49d)
}

export const villaPatios47=[
 vista('casa-98-110','Casa con ciprés','Carrera 47 #98-110',sales,
  'Casa y antejardín según dos vistas · patio y dimensiones estimados',
  [-3480.6,-827.4,-.453],4.023,1,11.67,1.85,20.492,-1.515,6.472,-.034,casa),
 vista('costado-98-128','Edificio de la carrera 47','Carrera 47 #98-128',sales,
  'Costado probable junto al 98-110 · pisos y demás caras aproximados',
  [-3497.1,-838.5,1.165796],13.944,4,22.445,-22.375,20.451,-4.272,6.413,-.232,edificio)
]
