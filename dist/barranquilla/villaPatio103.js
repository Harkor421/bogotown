// Calle 103 junto a la 50. Ubicación probable según los dos ejes de la
// manzana. Véase villaPatio103.md. Planta © colaboradores de OpenStreetMap.
const {sin,cos,PI,atan2}=Math
const casa=[-3846.8,-1373.3],vecina=[-3852.5,-1358.2],A=1.133
const blanco=0xeeeae1,cal=0xf5f3ed,hueso=0xede2cb,marco=0xbbc2bc,
 humo=0x3f5a5b,vidrio=0x97bfb9,barro=0xb96646,teja=0xc8795e,
 piso=0xbd735f,tronco=0x69503b,hojas=0x536f28
const fuente='https://evendo.com/locations/colombia/barranquilla/villa-santos/restaurant/little-sheep'
const sitio=(o,u,v)=>[o[0]+u*cos(A)+v*sin(A),o[1]-u*sin(A)+v*cos(A)]

function herramientas(d,o){
 d.orientar(...o,A)
 const b=(x,y,z,w,h,f,t=blanco)=>d.caja(x,y,z,w,h,f,0,t)
 function vano(x,y,z,w,h,n){
  b(x,y,z,w+.177,h+.177,.127,cal)
  b(x,y,z+.074,w,h,.093,humo)
  if(!d.detalle)return
  d.cristalClaro(x,y,z+.149,w,h,.048,vidrio)
  for(let j=1;j<n;j++)b(x+w*(j/n-.5),y,z+.169,.057,h,.064,marco)
  b(x,y-h*.5-.042,z+.134,w+.188,.111,.212,cal)
 }
 return {b,vano}
}

function patio(d){
 const {b,vano}=herramientas(d,casa)
 // Los árboles ocultan el segundo nivel y el retorno sobre la 50.
 b(.036,2.373,-.634,13.198,6.732,15.715)
 b(.037,5.878,-.648,13.429,.244,16.029,hueso)
 for(const x of [-4.409,-.577,3.767])vano(x,4.388,7.261,2.561,1.712,3)
 vano(-.005,1.801,7.291,1.415,2.462,2)
 vano(3.637,1.954,7.276,3.765,1.457,4)
 // Portón opaco bajo el alero. La cubierta baja arranca antes del segundo piso.
 b(-4.062,1.328,7.983,5.201,3.961,2.116,barro)
 b(-4.023,1.894,9.076,4.372,2.306,.156,blanco)
 b(-4.054,3.346,8.074,5.572,.177,2.927,barro)
 d.tejado(-4.062,3.401,7.848,5.744,1.138,3.762,teja)
 if(d.detalle){
  for(let k=-10;k<=10;k++)b(-4.025+k*.197,1.878,9.157,.014,2.207,.027,marco)
  for(const y of [.817,2.973])b(-4.022,y,9.154,4.396,.096,.037,marco)
 }
 // Pavimento rojo con rombos claros que continúa bajo la reja.
 b(-2.121,.311,12.847,8.959,.779,7.412,piso)
 if(d.detalle){
  const paso=.992
  for(let i=-4;i<=4;i++)for(let j=-3;j<=3;j++)
   d.caja(-2.125+i*paso,.705,12.853+j*paso,.678,.025,.678,PI*.25,hueso)
 }
 b(.794,.416,9.748,1.632,.665,4.767,cal)
 for(let i=0;i<5;i++)b(.789,.771,10.864+i*.511,1.594,.112,.307,blanco)
 b(5.115,.237,10.974,6.855,.829,7.383,0x758d45)
 b(5.386,.314,15.052,6.053,.742,.874,piso)
 b(5.392,.252,16.149,6.061,.759,1.335,0x587539)
 // Corredera de dos cuerpos, puerta peatonal con travesaños y reja fija.
 function reja(x,z,w,y,h){
  for(const k of [-1,1]){
   b(x,y+k*h*.478,z,w,.098,.118,cal)
   b(x+k*(w*.5-.023),y,z,.093,h+.151,.143,blanco)
  }
  if(d.detalle)d.verja(x,y,z,w,h,.057,0,cal)
  else for(let k=1;k<6;k++)b(x+w*(k/6-.5),y,z,.054,h,.041,cal)
 }
 const l=14.573
 for(const x of [-5.028,-1.946])reja(x,l,3.081,1.802,2.142)
 for(const x of [-.009,1.852]){
  for(const y of [.819,2.857])b(x,y,l,.778,.093,.123,cal)
  for(let j=-2;j<=2;j++)b(x+j*.161,1.829,l,.047,2,.061,blanco)
 }
 reja(.917,l-.065,1.026,1.788,2.106)
 for(let j=0;j<5;j++)b(.922,.894+j*.135,l+.046,1.023,.047,.101,marco)
 b(.442,1.714,l+.077,.052,.304,.079,humo)
 b(5.351,.785,l,6.247,.492,.248,cal)
 for(let i=0;i<8;i++)d.esfera(2.539+i*.727,1.044,12.732,.497,.541,.632,i%2?hojas:0x6c8329)
 for(let j=0;j<3;j++)reja(3.268+2.074*j,l,2.074,1.922,1.941)
 // Tronco en horquilla en la franja de césped. El follaje baja frente al portal.
 d.tronco(4.542,1.237,15.951,.211,.164,1.438,tronco)
 for(const s of [-1,1]){
  const x=4.549+s*1.215,z=15.938+s*.183
  d.viga(4.545,1.739,15.949,x,3.214,z,.197,tronco)
  d.viga(x,3.214,z,x+s*1.438,4.464,z-.56,.132,tronco)
 }
 d.esfera(4.308,5.074,15.548,2.752,1.468,1.351,hojas)
 d.esfera(1.568,4.227,15.248,2.034,1.434,1.208,0x587834)
 if(d.detalle){
  d.esfera(-.733,5.469,15.36,1.827,1.252,1.087,0x607834)
  for(let j=0;j<11;j++){
   const x=.311+j*.674,v=15.294+.147*sin(j*3.177),h=4.031+.775*cos(j*1.839)+.497*sin(j*.461)
   d.esfera(x,h,v,1.193,1.113,.915,j%2?0x618631:hojas)
   d.mata(x,h-.733,v+.737,.874,j*1.895,0x567738)
  }
  d.orientar(...casa,A+PI/2)
  for(const x of [-4.021,.161,4.767])for(const y of [1.948,4.386])vano(x,y,6.664,2.126,1.229,3)
  d.orientar(...casa,A+PI)
  for(const x of [-4.321,.524,4.559])for(const y of [1.825,4.392])vano(x,y,8.525,1.944,1.323,2)
 }
 d.orientar()
}

// La foto solo deja ver la esquina superior derecha del frente vecino,
// un arbusto, un vano dividido y un tramo de losa volada.
function alero(d){
 const {b,vano}=herramientas(d,vecina)
 b(.007,2.539,-.052,10.584,7.171,13.974,cal)
 b(.022,6.133,.022,10.742,.209,14.058,blanco)
 b(3.169,6.139,7.094,4.271,.286,1.262,cal)
 b(5.081,4.621,7.092,.413,2.941,.62,blanco)
 vano(3.206,4.827,6.962,3.019,1.827,4)
 for(const y of [4.457,5.174])b(3.192,y,7.165,3.1,.057,.062,marco)
 b(3.118,3.826,7.019,3.648,.163,.771,blanco)
 d.tronco(7.603,1.832,8.766,.119,.092,3.163,tronco)
 for(let i=0;i<3;i++)d.esfera(7.587,2.864+i*.793,8.84,1.625-i*.349,1.161,1.692-i*.319,i===1?0x587a32:0x74943c)
 vano(-2.031,4.678,6.958,3.022,1.574,3)
 vano(-2.441,1.815,6.957,3.448,1.401,3)
 b(.577,1.643,6.954,1.368,2.471,.121,0x62523e)
 b(.585,.236,7.478,2.156,.512,1.169,hueso)
 b(3.126,1.612,6.957,3.091,2.389,.142,blanco)
 if(d.detalle){
  for(let j=0;j<10;j++)b(3.127,.533+j*.233,7.037,3.035,.035,.053,marco)
  d.orientar(...vecina,A-PI/2)
  for(const v of [-3.221,2.522])for(const h of [1.991,4.644])vano(v,h,5.321,1.67,1.364,3)
  d.orientar(...vecina,A+PI)
  for(const v of [-2.306,2.583])for(const h of [1.969,4.825])vano(v,h,7.082,1.702,1.275,2)
 }
 d.orientar()
}

const [x,z]=sitio(casa,-3.731,25.085),[u,v]=sitio(vecina,4.991,24.905)
export const villaPatio103=[{
 id:'villa-103-damero',n:'Antejardín de rombos',dir:'Calle 103 junto a carrera 50',
 x,z,a:atan2(casa[0]-x,z-casa[1]),elevacion:-.147,radio:110,
 fuente,ocultar:[casa],pisosJuego:2,alturaJuego:6,dibujar:patio,
 perspectivas:[{vista:'patio',nombre:'Reja y antejardín',origen:casa,ojo:[-3827.445,2.841,-1366.029],
  rumbo:-A,inclinacion:.001,campo:67.06,encuadre:.439}],
 alcance:'Portón, piso y árbol según la foto · parcela probable, cuerpo principal aproximado'
},{
 id:'villa-103-alero',n:'Alero blanco sobre la 103',dir:'Calle 103 hacia la carrera 49E',
 x:u,z:v,a:atan2(vecina[0]-u+3.21*cos(A),v-vecina[1]+3.21*sin(A)),elevacion:-.171,radio:110,
 fuente,ocultar:[vecina],pisosJuego:2,alturaJuego:6.282,dibujar:alero,
 alcance:'Extremo del alero y ventana superior · parcela probable, resto estimado'
}]
