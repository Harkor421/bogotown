// Villa Santos, frente de la calle 103. Ver norte/villaApartamentos.md.
// El eje +Z sale del edificio y el +X sigue el sentido descendente de la vía.
import {cota} from './terreno.js'

const X=-3779,Z=-1422.1,A=-2.036
const {sin,cos,atan2,PI}=Math
const situar=(u,v)=>[X+cos(A)*u+sin(A)*v,Z-sin(A)*u+cos(A)*v]
const cal=0xeeeae1,piedra=0xcfc4ad,acero=0xb4babc,aluminio=0xdadad4,
 metal=0x4f585e,miel=0xdca951,marfil=0xf5f2e9,vidrio=0x556772

// Desde el patio de la 102 se ven las dos terrazas inferiores, el paño
// color arena y la pareja de rejillas. Arriba solo se distingue una parte.
function trasera(b,baja,detalle){
 // El vuelo cabe en el contorno de planta. Se retrasa el cerramiento 1,59 m
 // en las plantas residenciales y se mantiene el basamento al borde.
 const gris=0x77878c,arena=0xd2ba89
 // El costado hacia la 103 se distingue sobre el antepecho de Equus.
 // En el opuesto se conservan los huecos estimados del lado del patio.
 for(const [u,signo,paños] of [[10.167,1,[-6.253,-3.139,1.784,5.937]],[-7.844,-1,[-5.441,-1.41,2.416]]]){
  for(const v of paños){
   if(signo>0){
    const w=v>0?2.017:1.738
    b(u,1.866,v,.104,1.36,w+.164,marfil)
    b(u+.068,1.872,v,.072,1.214,w,0x576064)
    if(detalle){
     b(u+.114,1.881,v,.046,1.198,.048,aluminio)
     b(u+.093,1.232,v,.235,.084,w+.182,marfil)
     b(u+.088,2.552,v,.176,.089,w+.159,marfil)
    }
    continue
   }
   b(u,1.827,v,.136,1.395,2.072,aluminio)
   b(u+.082*signo,1.827,v,.079,1.262,1.972,vidrio)
   if(detalle){
    b(u+.14*signo,1.827,v,.058,1.336,.046,aluminio)
    b(u+.08*signo,1.132,v,.248,.064,2.18,marfil)
   }
  }
 }
 b(10.184,.128,.042,.201,.203,16.389,marfil)
 b(10.207,1.511,-.434,.124,3.003,.517,0xdfdcd2)
 if(detalle){
  b(10.279,2.027,-.427,.047,.666,.348,0x51575c)
  b(10.206,2.881,.053,.145,.048,16.236,acero)
 }
 b(9.372,1.928,-8.338,.923,.463,.176,metal)
 b(9.374,1.928,-8.437,.052,.476,.067,marfil)
 const tramo=(x,w,color)=>{
  b(x,.08,-8.801,w,.248,1.214,marfil)
  b(x,.308,-9.282,w,.615,.253,color)
  b(x,1.011,-9.317,w-.084,.852,.069,gris)
  b(x,1.459,-9.328,w-.018,.056,.082,aluminio)
  b(x,1.576,-8.325,w-.379,2.483,.135,vidrio)
  b(x+.004,1.553,-8.416,.061,2.487,.07,aluminio)
  if(detalle)for(let k=-1;k<=1;k++)b(x+k*.342*w,1.005,-9.367,.044,.894,.049,acero)
 }
 tramo(1.183,5.046,marfil)
 b(-1.526,1.5,-8.801,.281,3.011,1.198,marfil)
 b(-2.478,1.68,-8.333,.901,1.611,.117,gris)
 b(4.829,1.496,-8.842,2.216,3.001,1.106,cal)
 if(baja){
  tramo(7.517,3.134,arena)
  b(9.207,1.5,-8.801,.242,3.004,1.197,marfil)
  b(4.839,1.541,-9.433,2.165,2.923,.116,metal)
 }else{
  b(7.527,1.5,-8.79,3.162,3.007,1.234,arena)
  b(7.52,1.66,-9.445,2.512,1.303,.128,gris)
  b(7.518,1.66,-9.53,.042,1.302,.062,aluminio)
  b(4.833,2.161,-9.432,1.747,.381,.138,metal)
  b(4.835,.92,-9.436,2.122,1.377,.119,metal)
 }
 const altura=baja?2.991:1.532,y=baja?1.514:.946
 b(4.839,y,-9.533,.144,altura,.139,marfil)
 if(detalle){
  for(const t of [3.776,5.902])b(t,y,-9.518,.067,altura,.109,marfil)
  for(let i=0;i<(baja?21:11);i++)b(4.831,y-altura*.481+i*.14,-9.507,2.151,.052,.139,aluminio)
 }else b(4.84,y,-9.535,2.037,altura-.141,.061,gris)
}

function celosia(b){
 for(let j=0;j<22;j++)b(-9.388,.708+j*.104,9.708,1.47,.047,.123,acero)
}

function danges(d){
 d.orientar(X,Z,A)
 const base=cota(X,Z)
 const rasante=(u,v)=>cota(...situar(u,v))-base
 const b=(u,y,v,w,h,f,c,a=0)=>d.caja(u,y,v,w,h,f,a,c)
 const detalle=d.detalle

 // Los dos quiebres del muro izquierdo corresponden a la planta 678022380.
 // Por delante quedan 1,55 m libres para las terrazas y sus vigas.
 b(3.39,16.77,.01,13.5,36.46,16.54,cal)
 b(3.391,1.268,-9.012,13.499,5.701,1.674,cal)
 b(-5.598,16.765,.68,4.482,36.45,15.2,cal)
 b(-8.97,16.755,6.33,2.29,36.43,3.88,cal)
 b(.29,34.79,9.036,19.72,.42,1.591,cal)
 b(.113,34.408,9.01,20.49,.36,1.654,marfil)
 // El remate llega al mismo nivel del frente y conserva el quiebre
 // con la última ventana de la fachada corta.
 b(10.167,34.806,-.038,.416,.388,16.59,marfil)
 b(10.278,34.477,-.041,.134,.137,16.576,0xaaa89d)
 // Ventanas de las fachadas cortas, orientadas en el plano del muro.
 function ventana(u,y,v,w,h,a=0,c=vidrio){
  const s=sin(a),t=cos(a)
  b(u,y,v,w+.13,h+.135,.136,aluminio,a)
  b(u+s*.082,y,v+t*.082,w,h,.079,c,a)
  if(!detalle)return
  b(u+s*.14,y,v+t*.14,.046,h+.074,.058,aluminio,a)
  b(u+s*.08,y-h*.5-.064,v+t*.08,w+.209,.064,.248,marfil,a)
 }
 function terraza(u,y,w,n,dorada){
  b(u,y+.054,9.007,w,.224,1.604,cal)
  b(u,y+.338,9.736,w,.474,.272,dorada?miel:marfil)
  b(u,y+.937,9.698,w-.13,.791,.064,0x798e96)
  b(u,y+1.356,9.693,w-.031,.059,.073,metal)
  b(u,y+1.328,8.326,w-.15,2.392,.1,0x394854)
  if(!detalle)return
  for(let k=0;k<=n;k++){
   const x=u+(w-.101)*(k/n-.5)
   b(x,y+.937,9.733,.038,.826,.047,acero)
   if(!(k%2))b(x,y+1.346,8.419,.061,2.435,.096,aluminio)
  }
  b(u,y+2.617,8.375,w-.06,.18,.195,piedra)
  b(u+w*.294,y+3.007,9.134,.177,.038,.177,metal)
 }
 const paños=[0x404b57,0x87989e,0x485563,0xadada2,0x74848b]
 for(let i=0;i<10;i++){
  const y=4.34+3*i
  // Hueco de lamas a la izquierda y ventana partida sobre antepecho gris.
  b(-9.388,y+1.495,8.99,1.477,3.001,1.365,metal)
  b(-9.387,y+.345,9.735,1.486,.643,.204,miel)
  if(detalle)d.planta('danges-lamas',0,y,0,0,1,celosia)
  b(-5.985,y+1.501,9.01,5.35,3.002,1.499,cal)
  ventana(-6.014,y+1.768,9.777,3.92,1.469,0,paños[i%5])
  b(-6.014,y+1.018,9.89,3.926,.221,.083,0x81888c)
  terraza(-.875,y,4.955,4,false)
  // En las dos primeras plantas la ventana derecha ocupa la mitad de
  // la crujía. Más arriba la sustituye el balcón ancho con faja ocre.
  if(i<2){
   terraza(4.493,y,3.557,3,false)
   b(8.197,y+1.5,8.99,3.903,3.004,1.48,cal)
   ventana(8.11,y+1.737,9.743,2.87,1.577,0,paños[3-i])
  }else{
   terraza(6.425,y,7.416,6,true)
   b(10.064,y+.965,9.026,.081,.795,1.389,0x798e96)
   b(10.057,y+.341,9.026,.121,.471,1.417,miel)
   b(10.057,y+1.356,9.026,.089,.059,1.417,metal)
  }
  d.planta(i<2?'danges-patio-bajo':'danges-patio-alto',0,y,0,0,1,m=>trasera(m,i<2,detalle))
  if(detalle){
   b(-5.99,y+.228,9.765,5.322,.027,.022,0xd7d2c9)
   b(-5.99,y+2.732,9.765,5.322,.022,.022,0xd7d2c9)
  }
 }

 // Piezas a matajunta en la columna central y el zócalo del vestíbulo.
 function revestir(x,y,z,w,h,n,m,colores){
  b(x,y,z,w,h,.137,colores[0])
  if(!detalle)return
  const dx=w/n,dy=h/m
  for(let k=0;k<m;k++)for(let j=0;j<n+(k%2);j++){
   const inicio=Math.max(0,j-.5*(k%2)),fin=Math.min(n,j+1-.5*(k%2))
   const q=colores[(3*j+k*5+k%4)%colores.length]
   b(x+dx*((inicio+fin)*.5-n*.5),y+dy*(k+.5-m*.5),z+.079,
    dx*(fin-inicio)-.012,dy-.017,.042+.003*((2*k+j)%3),q)
  }
 }
 b(2.161,19.467,9.122,1.15,30.933,1.699,piedra)
 revestir(2.161,19.47,9.987,1.158,30.92,3,111,[0xcfc4ad,0xdbcdb7,0xe7dac1,0xd6c6b2,0xcabca5,0xe2d8c7])
 b(.019,4.138,9.036,20.36,.379,1.714,marfil)
 b(-.03,3.868,8.991,19.97,.214,1.524,cal)
 const pizarra=[0x707769,0x69767e,0x7e8283,0x949183,0x6b7275,0x9b9080]
 b(-.052,.018,8.996,19.66,2.249,1.369,marfil)
 revestir(-5.283,1.245,9.65,8.718,.354,16,2,pizarra)
 revestir(-9.321,2.573,9.642,1.23,2.417,3,12,pizarra)
 revestir(-.778,2.568,9.64,.573,2.441,2,12,pizarra)
 function cristalera(x,w,n,puerta){
  b(x,2.538,9.184,w,2.663,.963,0x32434b)
  b(x,3.232,9.681,w,1.002,.086,puerta?0x54636c:0x9aa7a3)
  b(x,2.676,9.733,w,.052,.09,acero)
  for(let j=0;j<=n;j++)b(x+(j/n-.5)*w,2.541,9.732,.055,2.664,.083,acero)
 }
 cristalera(-4.876,7.591,5,false)
 cristalera(3.756,8.312,7,true)
 for(const u of [3.632,3.884])b(u,2.033,9.861,.047,.821,.064,aluminio)
 b(9.011,2.366,9.254,2.17,2.946,1.288,cal)
 ventana(8.994,2.645,9.94,1.579,1.96)
 // Hueco de ventilación del semisótano y acceso vehicular lateral.
 b(-7.662,.248,9.731,3.826,1.588,.103,0x202831)
 for(let j=0;j<10;j++)b(-7.663,-.405+j*.144,9.805,3.852,.054,.104,acero)
 b(-7.664,.234,9.809,.071,1.578,.134,acero)
 for(const u of [-13.459,-11.905,-10.344])b(u,1.118,9.183,.09,3.018,.11,aluminio)
 for(let j=0;j<17;j++)b(-11.904,-.189+j*.175,9.264,3.199,.112,.071,marfil)
 d.adoquin(-11.89,13.271,3.337,8.123,0xc6bdb0)
 if(detalle){
  const rotulo=(texto,y,w,h)=>d.panel(-3.315,y,9.741,0,w,h,'danges-'+texto,g=>{
   g.font='bold 102px Georgia,serif'
   g.textAlign='center';g.textBaseline='middle'
   g.fillStyle='#a4a09a';g.fillText(texto,518,69,987)
   g.fillStyle='#34393b';g.fillText(texto,512,62,987)
  })
  rotulo('DANGES',.765,4.035,.54)
  rotulo('50-56',.385,2.067,.319)
 }


 // Costado a la derecha de la escalera. El paño vidriado queda detrás
 // de la jardinera. Se conserva el paso inclinado hasta el portón.
 const jardinera=rasante(11.477,12.314)
 b(11.588,1.361,8.074,3.069,4.346,3.748,cal)
 b(11.598,2.458,9.974,2.998,2.108,.142,0x30444e)
 b(13.152,2.472,8.619,.111,2.115,2.69,0x35484f)
 b(11.661,3.704,8.398,3.587,.313,4.267,marfil)
 b(11.657,3.481,10.09,3.463,.143,.622,metal)
 b(11.658,1.387,10.097,3.339,.113,.399,aluminio)
 b(11.573,.834,10.638,3.041,.875,1.142,cal)
 for(const u of [10.283,11.736,13.098])b(u,2.478,10.066,.087,2.094,.096,aluminio)
 for(const v of [8.582,9.877])b(13.211,2.458,v,.086,2.193,.101,aluminio)
 for(const u of [13.439,16.508,19.577]){
  const y=rasante(u,12.037)
  b(u,y+1.192,12.037,.217,3.2,.336,marfil)
  b(u,y+2.816,12.037,.285,.103,.422,cal)
 }
 const zP=12.038
 for(const u of [14.976,18.042]){
  const y=rasante(u,zP)
  for(const h of [.128,2.728])b(u,y+h,zP,2.939,.103,.138,acero)
  for(let k=0;k<15;k++)b(u,y+.294+k*.161,zP,2.963,.082,.144,0x969994)
  if(detalle){
   b(u,y+1.392,zP-.093,.087,2.677,.089,metal)
   b(u-1.313,y+1.387,zP-.096,.089,2.662,.09,acero)
   b(u+1.313,y+1.387,zP-.096,.089,2.662,.09,acero)
  }
 }
 d.adoquin(16.473,14.567,6.172,4.893,0xc5bbb1)
 b(11.953,jardinera+.263,12.049,2.673,1.291,.305,cal)
 b(11.956,jardinera+.914,12.048,2.761,.098,.402,marfil)
 b(11.926,jardinera+.364,12.692,2.761,.987,1.157,0x898479)
 b(11.937,jardinera+.886,12.703,2.847,.115,1.25,cal)
 for(let i=0;i<7;i++){
  const u=10.721+.397*i
  d.esfera(u,jardinera+1.037+.104*sin(i),12.697,.475,.411,.38,i%2?0x51652f:0x5b733a)
  if(detalle)for(let k=0;k<3;k++)d.mata(u,jardinera+1.057,12.633+.131*k,.741+.12*cos(k*i),i+k*2.38,k?0x4a6a33:0x788346)
 }
 if(detalle)for(let k=0;k<11;k++){
  const u=12.914+.235*cos(k*2.41),v=10.69+.222*sin(k*2.41)
  d.viga(12.914,1.25,10.64,u,1.683+.188*sin(k),v,.035,0x344d25)
  d.mata(u,1.71,v,.75+.263*cos(k*3.147),k*2.414,0x526c2c)
 }

 // Escalera de piedra con descansillo y pasamanos paralelos al tramo.
 const piso=1.224,llegada=14.08,escalones=11,paso=.314,
  arranque=llegada-escalones*paso,calle=rasante(3.22,llegada)+.074
 b(3.219,.969,10.146,4.473,.51,1.04,cal)
 for(let j=0;j<escalones;j++){
  const y=piso+(calle-piso)*(j+1)/escalones,z=arranque+paso*(j+.5)
  b(3.219,y-.098,z,4.451,.201,paso+.014,0xcebaa1)
  b(3.219,y-.026,z+.115,4.474,.062,.166,0xeddabb)
 }
 for(const u of [1.244,5.209]){
  for(const y of [.316,.587,.86]){
   d.viga(u,calle+y,llegada,u,piso+y,arranque,.025,acero)
   d.viga(u,piso+y,arranque,u,piso+y,9.792,.025,acero)
  }
  for(const t of [0,.333,.667,1]){
   const z=arranque+t*(llegada-arranque),y=piso+t*(calle-piso)
   d.viga(u,y-.16,z,u,y+.876,z,.027,acero)
  }
 }
 d.adoquin(3.217,15.868,4.414,3.604,0xc2ada0)
 d.adoquin(-.91,13.64,3.737,2.99,0xdad5ca)
 d.adoquin(8.394,15.348,5.795,4.254,0xccc4b5)
 for(let k=0;k<4;k++)d.adoquin(-10.317+5.628*k,17.473,5.604,.737,0xbdb9b0)
 d.adoquin(-7.673,15.308,4.119,5.313,0xc9c1b8)
 // Muros de las jardineras escalonados con la rasante de la calle.
 function jardin(u,v,w,f,h){
  const a=rasante(u,v)
  b(u,a+h*.5-.321,v,w,h+.642,f,0x908979)
  b(u,a+h,v,w+.03,.079,f+.04,piedra)
  b(u,a+h+.049,v,w-.169,.046,f-.138,0x55412d)
  for(let k=0;k<Math.ceil(w/.38);k++){
   const x=u+w*((k+.5)/Math.ceil(w/.38)-.5)
   d.esfera(x,a+h+.148,v+.11*sin(k),.373,.21+.039*cos(k),.322,k%2?0x50662f:0x6e7a40)
  }
 }
 jardin(-2.361,10.626,5.394,1.197,.414)
 jardin(-2.355,11.588,5.386,.718,.223)
 jardin(8.317,11.35,5.433,3.267,.884)
 jardin(-.91,15.893,3.478,1.244,.052)
 jardin(-9.87,15.261,2.676,1.471,.061)
 for(let k=0;k<5;k++){
  const u=-9.516+k*.556
  d.esfera(u,.521+sin(k)*.164,10.941,.69,.89,.704,k%2?0x4b5f30:0x41572e)
  if(detalle)for(let j=0;j<7;j++)d.esfera(u+.32*sin(2*j),.944+.287*sin(j*k+1),11.502+.133*cos(j),.092,.075,.074,j%3?0xb44636:0xe3aa84)
 }
 if(detalle)for(const [u,v] of [[-.88,15.822],[-9.885,15.34],[7.12,11.596]]){
  const y=rasante(u,v)+(u>0?.959:.112)
  for(let j=0;j<27;j++){
   const t=j*2.4,l=.35+(j%9)*.085
   d.viga(u,y,v,u+sin(t)*l,y+1.622-l,v+cos(t)*l,.067,j%3?0x375238:0x557553)
  }
 }
 d.orientar()
}

// Límites de la pieza lateral y del portón. La calzada y la escalera
// no están dentro de estos polígonos.
const limite=(a,b,c,d)=>[...situar(a,b),...situar(c,b),...situar(c,d),...situar(a,d)]
const [x,z]=situar(-7.46,26.15),[u,v]=situar(-.16,9.72)
export const villaApartamentos=[{
 id:'villa-danges',n:'Edificio Danges',dir:'Calle 103 #50-56',
 x,z,a:atan2(u-x,z-v),elevacion:-.252,radio:126,
 alcance:'Frente en la 103 y terrazas traseras vistas desde la 102. Costados y remate estimados.',
 fuente:'https://cdn2.infocasas.com.uy/repo/img/6a0e07f99eea1_infocdn__97350-25-18795340jpeg.jpeg',
 ocultar:[[X,Z]],pisosJuego:11,alturaJuego:35,
 edificio:{x:X,z:Z,h:35,ancho:20.4,encuadre:.556,nombre:'Edificio Danges'},

 perspectivas:[{vista:'calle',nombre:'Danges y la 103',origen:[X,Z],
  ojo:[-3796.647,1.0594,-1444.5472],rumbo:2.705,inclinacion:-.27822,campo:66.606,encuadre:.68},
  {vista:'terrazas',nombre:'Terrazas desde el patio de la 102',origen:[-3764.38,-1401.88],
   ojo:[-3768.643,2.149,-1410.207],rumbo:-.9312,inclinacion:-.466,campo:76,encuadre:.992}],
 solidos:[limite(10.109,6.174,13.238,10.01),limite(13.303,11.86,19.697,12.21),limite(10.539,12.013,13.317,13.27)],
 alto:3.866,altosSolidos:[3.866,2.87,1.08],
 dibujar:danges
}]
