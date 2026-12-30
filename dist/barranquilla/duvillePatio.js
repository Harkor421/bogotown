// Zonas comunes de Duville. El plano y las cinco referencias del
// conjunto se explican en source/barranquilla/norte/duvillePatio.md.
import {terrazaPiscina,escalera,cercaBlanca} from './buenaPatios.js'
const {PI,cos,sin,atan2}=Math
const claro=0xf3efdf,beige=0xdec5a7,losa=0xded6c4,tierra=0xb59371,canela=0x804839,
 carbon=0x303739,aluminio=0xcacfc9,humo=0x344f54,hierba=0x779842
const punto=([x,z,a],u,v)=>[x+u*cos(a)+v*sin(a),z-u*sin(a)+v*cos(a)]
const piscina=[-1322.46,-1346.72,.924,31.94,13.64,0]
const jardin=[-1355.6,-1334.25,.029]
const torre=[-1381.34,-1320.27,-.453]

// Pantallas metálicas. Las perforaciones se muestrean en una lámina
// por color. Los mipmaps suavizan la trama con la distancia.
function chapa(T,placa){
 const w=placa?512:192,h=placa?128:1024
 const bytes=new Uint8Array(w*h*4)
 for(let j=0;j<h;j++)for(let i=0;i<w;i++){
  const x=i%5-2,y=j%5-2,k=(j*w+i)*4
  const banda=Math.floor(i/5),fila=Math.floor(j/5)
  const valor=(banda*53+fila*89+31*banda*fila)%79
  const vacio=placa?(banda<30||banda>72||fila<4||fila>21)&&valor<50:valor<43
  const hueco=vacio&&x*x+y*y<=(valor%4?1:2)
  const junta=placa?i%85===0:j%18===0
  const base=placa?[134,79,57]:[203,200,187],v=hueco?.3:junta?.7:1
  for(let k0=0;k0<3;k0++)bytes[k+k0]=(base[k0]+(valor%5-2))*v
  bytes[k+3]=255
 }
 const map=new T.DataTexture(bytes,w,h)
 map.colorSpace=T.SRGBColorSpace;map.generateMipmaps=true;map.needsUpdate=true
 map.minFilter=T.LinearMipmapLinearFilter;map.magFilter=T.LinearFilter;map.anisotropy=4
 return {geometria:new T.PlaneGeometry(placa?8.518:3.02,placa?1.959:49.176),map}
}
export function frenteDuville(d,t,z,nombre){
 const {c,paneles,maceta,fino}=t
 // Paño de piedra hasta la acera, placa separada y lobby en esquina.
 c(-9.884,1.95,z-.178,17.653,5.01,.552,beige)
 c(-5.47,1.988,z+.27,8.583,2.01,.23,canela)
 c(2.576,1.697,z-.169,7.205,4.361,.335,humo)
 paneles(2.577,1.837,z+.061,7.164,3.793,6,0x4a9897,aluminio)
 c(1.734,1.823,z+.154,2.362,3.596,.026,0x267775)
 for(const u of [.524,1.747,2.951])c(u,1.864,z+.199,.059,3.651,.064,aluminio)
 for(const u of [1.616,1.866])c(u,1.765,z+.251,.042,.924,.055,claro)
 // El vano vehicular y los dos pilares están al lado derecho del salón.
 c(10.845,1.632,z-.596,9.209,4.916,.442,beige)
 c(10.141,1.547,z-.335,7.044,3.706,.131,carbon)
 c(10.141,3.465,z-.183,7.334,.152,.466,losa)
 for(const x of [7.283,13.783]){
  c(x,1.538,z+1.578,.641,4.243,.643,beige)
  c(x,.104,z+1.578,.728,.426,.728,tierra)
 }
 // Se acorta el vuelo para respetar el borde vial de la carrera 59B.
 c(3.859,3.999,z+.791,20.886,.513,2.516,0xcaccce)
 d.cieloRaso(3.859,3.707,z+.799,20.766,.097,2.461,losa)
 for(const [x,w] of [[-1.947,3.184],[1.871,3.174]]){
  c(x,29.068,z+.398,w,49.294,1.264,aluminio)
  if(fino)d.superficie(x,29.066,z+1.048,'Duville · celosía',T=>chapa(T,false))
 }
 // La franja oscura entre las dos pantallas y los dos pasamanos
 // corresponden al costado de la torre 1 en las fotos del acceso.
 c(-.038,29.042,z+.031,.704,49.196,.102,carbon)
 for(let i=0;i<16;i++){
  const y=4.18+3.12*i
  const vidrio=[0x587b88,0x3e6879,0x537783][i%3]
  c(-4.891,y+1.556,z-.806,2.725,3.122,1.945,beige)
  c(-5.54,y+1.836,z+.174,1.134,1.879,.043,vidrio)
  c(-5.539,y+1.328,z+.206,1.161,.065,.054,aluminio)
  c(-.039,y+.273,z+.162,.729,.35,.327,tierra)
  c(5.045,y+1.41,z+.023,3.115,2.762,.111,humo)
  c(5.152,y+.214,z+.517,3.253,.333,1.223,beige)
  d.cristalClaro(5.14,y+.858,z+1.051,3.073,.925,.068,0x5baaa9)
  c(5.143,y+1.346,z+1.059,3.168,.053,.074,aluminio)
  c(8.746,y+.201,z-.311,4.315,.304,2.203,losa)
  c(8.749,y+1.59,z-.156,4.382,2.894,.741,beige)
  c(7.512,y+1.76,z+.266,1.514,2.422,.11,vidrio)
  c(9.297,y+1.774,z+.268,1.201,.592,.112,vidrio)
  c(8.749,y+.844,z+.746,4.268,1.033,.079,fino?0x898d8a:aluminio)
  if(fino){
   d.perfiles(8.749,y+.851,z+.816,4.318,.931,.066,8,true,claro)
   c(5.169,y+1.683,z+.144,.059,2.532,.139,aluminio)
   c(6.743,y+1.57,z+.579,.143,2.835,1.025,beige)
   c(3.58,y+1.571,z+.535,.174,2.857,1.194,beige)
   c(11.023,y+1.118,z+.778,.123,1.646,.172,aluminio)
  }
 }
 maceta(-5.74,z+.874,9.011)
 maceta(13.517,z+1.372,1.619)
 if(!fino)return
 d.superficie(-5.47,1.99,z+.397,'Duville · acero perforado',T=>chapa(T,true))
 nombre(d,t,-5.47,1.759,z+.471,.745,'Duville')
 d.panel(-5.47,1.493,z+.445,0,3.212,.294,'duville-subtitulo',g=>{
  g.textAlign='center';g.fillStyle='#e2d6b2'
  g.font='54px Arial';g.fillText('A P A R T A M E N T O S',512,58,915)
  g.font='48px Arial';g.fillText('Carrera 59B # 84-100',512,119,918)
 })
 for(let j=0;j<8;j++)c(-9.844,.446+j*.479,z+.11,17.631,.017,.014,tierra)
 for(let j=0;j<19;j++)c(-5.881+1.086*j,3.651,z+.789,.024,.025,2.424,0x968c7f)
 for(let j=0;j<3;j++)d.perfiles(7.844+j*2.298,1.534,z-.23,2.198,3.478,.063,22,false,aluminio)
 for(let j=0;j<=7;j++)c(1.92,.475,z+.322+j*.348,2.542,.031,.182,0xeee8dc)
 c(1.886,.153,z+1.501,3.907,.591,2.972,0x8c8981)
 c(8.733,.05,z+1.143,9.057,.315,2.709,0x999993)
}

// Se conserva una sola plataforma horizontal por encima de la pendiente.
const largo=[[-8.26,2.033],[12.426,2.033],[12.426,-3.396],
 [8.478,-4.184],[-4.124,-4.184],[-8.26,-2.764]]
const infantil=Array.from({length:36},(_,i)=>{
 const a=2*PI*i/36
 return [-12.41+2.729*cos(a),-.444-2.729*sin(a)]
})
const zona=p=>p.flatMap(([x,z])=>punto(piscina,x,z))
function patioPiscina(d,h){
 const b=(x,y,z,w,a,l,c)=>d.caja(x,y+h,z,w,a,l,0,c)
 escalera(d,infantil,30,h)
 escalera(d,largo,1,h)
 escalera(d,largo,4,h)
 escalera(d,largo,0,h)
 cercaBlanca(d,-15.793,-6.591,15.803,-6.591,h)
 cercaBlanca(d,15.803,-6.591,15.803,6.599,h)
 cercaBlanca(d,-15.793,-6.591,-15.793,2.99,h)
 // Pérgola del lado de la torre 3. Columnas cuadradas con una línea
 // fina de sombra bajo el capitel. Los listones dan sombra real.
 for(const z of [3.318,6.063]){
  for(const x of [-7.64,-3.761,.118,3.997,7.876]){
   b(x,1.321,z,.281,2.648,.274,0xceb993)
   b(x,.141,z,.379,.316,.378,tierra)
   b(x,2.525,z,.358,.105,.356,0xb19f81)
   b(x,2.642,z,.486,.156,.487,beige)
  }
  b(.118,2.832,z,16.563,.283,.285,beige)
 }
 const n=d.detalle?55:17
 for(let j=0;j<n;j++)b(-8.043+16.322*j/(n-1),3.061,4.689,.158,.217,3.698,beige)
 // Separador plantado en el borde que mira al exterior.
 for(let i=0;i<19;i++){
  const x=-14.624+i*1.617
  d.esfera(x,h+.179,-6.257,.379,.31,.282,i%2?0x385c32:0x678039)
  if(d.detalle)d.mata(x,h+.135,-6.203,.562,i*.714,0x7f9943)
 }
 for(let j=0;j<3;j++){
  const z=3.36+j*.923
  b(11.685,.277,z,2.125,.17,.695,claro)
  b(12.46,.405,z,.634,.139,.674,0xabc1bf)
  if(d.detalle)for(const s of [-1,1])b(11.691+s*.871,.143,z,.136,.31,.638,aluminio)
 }
}

function infantilDuville(d){
 d.orientar(...jardin)
 const b=(x,y,z,w,h,f,t,a=0)=>d.caja(x,y+.602,z,w,h,f,a,t)
 const v=(x,y,z,X,Y,Z,r,c)=>d.viga(x,y+.602,z,X,Y+.602,Z,r,c)
 const selva=0x006352,verde=0x149549,sol=0xffb905,limon=0xffdc26,metal=0xc9ccbf
 b(0,-.793,0,24.207,1.566,10.423,hierba)
 b(1.146,.045,-.809,10.219,.113,6.374,losa)
 b(-7.031,.044,-.833,4.972,.113,5.706,0xe1dbcb)
 for(let i=0;i<14;i++){
  b(-7.642+i*1.062,.019,3.322+.231*sin(i*4.3),.705,.07,.565,0xcecabd)
  b(-7.27+i*1.062,.017,4.1+.163*cos(i),.524,.073,.47,losa)
 }
 // Columpio de dos puestos con marcos curvados.
 for(const x of [-8.908,-5.141]){
  for(const s of [-1,1])v(x,.084,-.85+1.066*s,x,1.939,-.85+1.066*s,.068,selva)
  for(let j=0;j<12;j++){
   const p=k=>[x,1.939+.855*sin(PI*k/12),-.85+1.066*cos(PI*k/12)]
   v(...p(j),...p(j+1),.068,selva)
  }
 }
 v(-8.947,2.775,-.85,-5.112,2.775,-.85,.077,metal)
 for(const x of [-7.845,-6.201]){
  b(x,.512,-.858,.52,.084,.267,selva)
  for(const s of [-1,1])v(x+s*.211,.555,-.85,x+s*.211,2.741,-.85,.016,metal)
 }
 // Dos módulos amarillos conectados por el túnel verde.
 for(const x of [-1.019,2.517]){
  b(x,1.146,-1.084,1.378,.171,1.367,selva)
  for(const s of [-1,1]){
   for(const k of [-1,1]){
    v(x+s*.605,.097,-1.082+k*.609,x+s*.605,2.924,-1.082+k*.609,.066,metal)
    if(d.detalle)b(x+s*.605,2.591,-1.082+k*.609,.152,.154,.152,claro)
   }
   for(let j=0;j<10;j++){
    const p=k=>[x+.604*cos(PI*k/10),2.878+.58*sin(PI*k/10),-1.082+s*.609]
    v(...p(j),...p(j+1),.119,sol)
   }
  }
 }
 v(-.386,1.719,-1.084,1.032,1.719,-1.084,.499,verde)
 v(1.024,1.719,-1.084,1.909,1.719,-1.084,.502,sol)
 for(let j=0;j<3;j++)for(let k=0;k<3;k++)b(1.606+j*.298,1.298+k*.296,-.319,.251,.259,.19,sol)
 // Perfil curvo del tobogán y sus dos bordes levantados.
 const slide=t=>[1.204-1.01*t*t*(3-2*t),-.518+2.617*t]
 for(let j=0;j<14;j++){
  const [y,z]=slide(j/14),[Y,Z]=slide((j+1)/14)
  for(const i of [-1,0,1])v(-1.019+i*.214,y,z,-1.019+i*.214,Y,Z,.141,limon)
  for(const s of [-1,1])v(-1.019+s*.346,y+.111,z,-1.019+s*.346,Y+.111,Z,.103,sol)
 }
 for(let i=0;i<6;i++)b(3.27+i*.229,1.047-.17*i,-1.089,.243,.071,.878,selva)
 for(const s of [-1,1]){
  const z=-1.089+s*.455
  v(3.119,1.827,z,4.552,.768,z,.045,selva)
  for(let j=0;j<=6;j++)v(3.123+.234*j,1.105-j*.166,z,3.123+.234*j,1.82-j*.171,z,.031,selva)
 }
 v(-.411,2.813,-1.694,-.411,3.508,-1.694,.098,verde)
 for(let i=0;i<6;i++){
  const a=i*PI/3
  v(-.411,3.491,-1.694,-.411+.526*cos(a),3.796,-1.694+.526*sin(a),.116,verde)
  v(-.411+.526*cos(a),3.796,-1.694+.526*sin(a),-.411+.831*cos(a),3.543,-1.694+.831*sin(a),.126,verde)
 }
 for(const x of [7.838,10.197]){
  b(x,.474,.923,.516,.124,2.007,0x8c5b36)
  for(const s of [-1,1])b(x,.217,.925+s*.792,.465,.449,.269,aluminio)
 }
 for(const [x,z,h] of [[-10.72,3.037,3.451],[8.149,-3.765,4.576],[6.892,3.671,3.707]]){
  v(x,-.178,z,x,h-.337,z,.105,0x695742)
  for(let i=0;i<5;i++)d.esfera(x+cos(i*1.257)*.654,h+.688+sin(i)*.233,z+sin(i*1.257)*.624,.993,.877,.982,i%3?0x457734:0x748f3b)
 }
 d.orientar()
}
export function patioDuville(d){
 terrazaPiscina(d,piscina,.841,[largo,infantil],patioPiscina,true)
 infantilDuville(d)
}
function toma(vista,nombre,origen,u,v,h,x,z,inclinacion,campo,encuadre){
 const [a,b]=punto(origen,u,v),[X,Z]=punto(origen,x,z)
 return {vista,nombre,origen:origen.slice(0,2),ojo:[a,h,b],rumbo:atan2(X-a,b-Z),inclinacion,campo,encuadre}
}
export const vistasDuville={
 radio:178,solidos:[zona(largo),zona(infantil)],alto:1.172,
 alcance:'Entrada, dos pantallas caladas, piscina y parque según fotos. Distribución interior del conjunto ajustada al plano comercial.',
 perspectivas:[
  toma('portada','Marquesina de la 59B',torre,15.983,18.505,2.026,.162,8.492,-.138,48,.668),
  toma('placa','Placa y lobby',torre,-13.218,14.437,1.928,-1.782,8.676,-.035,49,.496),
  toma('piscinas','Desde el vaso circular',piscina,-15.58,2.049,2.919,1.961,-.474,.134,54,.543),
  toma('pergola','Pérgola y terraza',piscina,13.944,-4.99,4.441,-4.389,1.175,.178,53,.624),
  toma('juegos','Juegos y columpios',jardin,-8.168,4.561,2.407,.514,-1.039,-.016,56,.781),
  toma('parque','Parque interior',jardin,9.464,4.186,2.463,-1.075,-1.042,.012,54,.823)
 ]
}
