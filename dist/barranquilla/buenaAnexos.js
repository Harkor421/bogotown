import {patioAlameda} from './buenaPatios.js'
// Altos de Bonavista. Planta general del proyecto y encaje en la huella
// OSM 682830839 documentados en source/barranquilla/norte/buenaAnexos.md.
// El módulo no modifica los accesos del conjunto ni las torres de Brizo.
const {sin,cos,PI,atan2,hypot}=Math
const salon=[-2657.95,-1986.45,-.288]
const marfil=0xf4f1e9,sombra=0x414641,aluminio=0xb1bcb9
const arena=0xd7ba93,rojo=0xbd2023,teca=0xaa7546,gris=0x827f79
const pares=[-1,1],nivel=.672
const sitio=(u,v)=>{
 const [x,z,a]=salon
 return [x+u*cos(a)+v*sin(a),z-u*sin(a)+v*cos(a)]
}
const vaso=[[11.07,7.02],[16.71,10.48],[24.14,-2.19],[18.5,-5.65],
 [17.51,-4.64],[14.95,-6.17],[12.87,-3.07],[15.42,-1.36]]
const solido=Float32Array.from(vaso.flatMap(p=>sitio(...p)))
function edificio(d,b){
 // El plano muestra el salón principal hacia la terraza y un cuerpo
 // pequeño detrás. La foto desde Brizo muestra la escalera exterior.
 b(0,-.4,0,12.42,2.07,12.21,arena)
 b(0,.58,0,12.39,.171,12.17,0xbc9977)
 b(1.97,2.32,.62,7.98,3.52,9.54,marfil)
 b(-3.76,2.08,-2.57,3.58,3.15,3.16,0xe5dfd3)
 b(-3.76,3.76,-2.57,3.85,.213,3.46,marfil)
 b(-3.83,2.85,-.981,2.2,.667,.101,0x58727b)
 b(1.94,4.12,.62,8.61,.34,10.16,marfil)
 // Amarilo sitúa el salón y el espacio de gimnasio en dos niveles.
 // El volumen superior se ajusta al cuerpo principal de la planta.
 b(1.944,5.652,.621,7.849,2.946,9.417,marfil)
 b(1.949,7.169,.615,8.742,.358,10.298,marfil)
 b(1.95,7.392,.61,8.29,.176,9.837,0x9d9e98)
 b(5.895,5.655,.611,.112,2.056,8.566,0x57787b)
 zonaEscalera(d,b)
 const lateral=-4.123
 b(1.972,5.66,lateral,6.892,2.011,.103,0x617d80)
 b(1.964,4.581,lateral,7.096,.162,.354,marfil)
 if(d.detalle){
  for(let j=-2;j<=2;j++)b(1.982+1.14*j,5.653,lateral-.069,.072,2.112,.089,aluminio)
  b(1.974,6.135,lateral-.062,6.926,.069,.086,aluminio)
  for(let j=-3;j<=3;j++)b(5.992,5.657,.611+1.206*j,.114,2.093,.072,aluminio)
  b(5.999,6.124,.611,.11,.073,8.562,aluminio)
  b(5.938,4.558,.612,.334,.147,8.68,marfil)
 }
 b(6.057,2.15,.62,.28,3.01,8.73,sombra)
 for(let j=0;j<6;j++){
  const v=.62+1.417*(j-2.5)
  const c=[0x47747a,0x65878d,0x36595f,0x335960,0x5f7c86,0x80a1a3][j]
  b(6.199,2.25,v,.084,2.77,1.366,c)
  if(d.detalle)b(6.265,2.23,v-.707,.069,2.84,.057,aluminio)
 }
 for(const s of pares){
  b(6.05,2.31,.62+s*4.46,.366,3.31,.568,marfil)
  if(d.detalle){
   b(6.35,1.87,.62+s*.166,.059,.854,.049,marfil)
   b(-3.71,2.32,-2.53+1.61*s,2.02,.79,.084,0x60828a)
  }
 }
 b(1.99,2.43,-4.17,6.82,2.33,.125,0x4a6974)
 b(1.99,1.17,-4.17,7.13,.146,.33,marfil)
 if(d.detalle){
  for(let j=-2;j<=2;j++)b(1.99+1.11*j,2.43,-4.233,.071,2.34,.092,aluminio)
  b(1.99,3.037,-4.244,6.87,.061,.08,aluminio)
  b(6.269,3.028,.62,.074,.068,8.52,aluminio)
  b(6.28,.763,.62,.299,.143,8.49,0xc6b8a5)
  for(let i=0;i<4;i++)b(-3.66,.372-i*.113,6.27+i*.365,2.31,.348,.373,0xd2bd9e)
 }
}
// En el reverso se ve una escalera oscura bajo una cubierta plana,
// una celosía vertical y vanos apaisados en la cara lateral. El alzado
// hacia la piscina sigue estimado. Ver brizoPatio.md.
function zonaEscalera(d,b){
 const piedra=0xdcdad0,gris=0x9c9d9a,acero=0x353936
 b(-3.835,4.924,-2.564,3.534,3.571,3.128,piedra)
 b(-5.632,2.314,-2.586,.125,.376,1.873,acero)
 b(-2.056,3.743,2.054,.119,5.97,5.589,0x626767)
 b(-4.021,6.807,.353,4.114,.796,10.124,piedra)
 b(-3.99,7.206,.353,4.128,.119,10.167,gris)
 // Parapeto y pantalla de ranuras horizontales en la esquina.
 b(-3.786,6.631,5.379,3.252,1.07,.247,piedra)
 b(-5.519,3.577,4.142,.277,5.861,.251,marfil)
 b(-3.47,3.577,4.142,.276,5.861,.251,marfil)
 b(-3.496,3.702,4.831,3.377,5.943,.974,piedra)
 b(-1.963,3.744,5.418,1.41,6.145,.159,0x777873)
 b(1.858,3.607,5.491,7.853,6.024,.122,piedra)
 b(1.809,5.381,5.572,6.666,.422,.081,acero)
 b(1.809,1.631,5.572,6.666,.322,.081,acero)
 b(-3.578,4.051,-.42,2.946,.148,.517,acero)
 if(!d.detalle){
  b(-3.881,2.258,1.11,1.81,3.092,3.281,acero)
  return
 }
 for(let j=0;j<15;j++)b(-1.96,.947+j*.39,5.534,1.494,.109,.084,gris)
 for(let j=0;j<3;j++){
  b(.171+j*1.675,5.36,5.613,.13,.459,.149,piedra)
  b(.171+j*1.675,1.647,5.613,.13,.381,.149,piedra)
 }
 // Tramos opuestos, con descanso. La foto no resuelve las contrahuellas.
 for(let tramo=0;tramo<2;tramo++){
  const x=tramo?-4.427:-2.91
  for(let j=0;j<10;j++){
   const z=tramo?2.76-j*.31:-.44+j*.31
   const h=.738+(j+10*tramo)*.17
   b(x,h,z,1.472,.152,.336,acero)
   if(j%3===0)b(x-.662,h+.456,z,.043,.954,.054,acero)
  }
  const a=.738+1.7*tramo
  for(const y of [.02,.923])d.viga(x-.661,a+y,tramo?2.83:-.523,x-.661,a+y+1.621,tramo?-.183:2.46,.046,acero)
 }
 b(-3.676,2.398,3.265,3.018,.174,1.243,acero)
}
function contorno(g){
 g.beginPath()
 vaso.forEach(([u,v],j)=>j?g.lineTo(u,v):g.moveTo(u,v))
 g.closePath()
}
function mosaico(g,W,H){
 g.scale(W/20.46,H/20.6)
 g.translate(-6.21,7.91)
 g.fillStyle='#b78b67';g.fillRect(6.21,-7.91,20.46,20.6)
 const colores=['#d1aa84','#e5c59c','#deb88f','#d8b58b','#dbb48b']
 for(let j=0;j<51;j++)for(let k=0;k<50;k++){
  g.fillStyle=colores[(j*j+3*k+Math.floor(j/3))%5]
  g.fillRect(6.21+.417*k,-7.91+.413*j,.398,.396)
 }
 g.save()
 contorno(g);g.clip()
 const agua=g.createLinearGradient(14,-5,19,9)
 agua.addColorStop(0,'#6acbc8');agua.addColorStop(.39,'#208da6')
 agua.addColorStop(.72,'#359fbb');agua.addColorStop(1,'#53c6cd')
 g.fillStyle=agua;g.fillRect(10,-7,15,19)
 // Las juntas del mosaico siguen el eje del vaso, girado con respecto
 // a la terraza. Los reflejos se mantienen estables al mover la cámara.
 g.save();g.translate(17.61,2.47);g.rotate(.54)
 g.beginPath()
 for(let j=-55;j<=55;j++){
  const u=j*.185
  g.moveTo(-10,u);g.lineTo(10,u);g.moveTo(u,-10);g.lineTo(u,10)
 }
 g.strokeStyle='rgba(206,249,249,.28)';g.lineWidth=.012;g.stroke()
 g.restore()
 g.beginPath()
 for(let i=0;i<68;i++)for(let j=0;j<88;j++){
  const x=10+.18*j,z=-7+.273*i
  const u=x+.121*sin(z*4.2+x*2.3),v=z+.084*cos(x*4-z*3.4)+.041*sin(x*6+z*2)
  if(j===0)g.moveTo(u,v)
  else g.lineTo(u,v)
 }
 for(let j=0;j<44;j++)for(let i=0;i<100;i++){
  const x=10+.36*j,z=-7+.19*i
  const u=x+.075*sin(z*5.6+x*3.8)+.05*cos(z*3+x*6),v=z+.081*cos(x*4-z*3.4)
  if(i===0)g.moveTo(u,v)
  else g.lineTo(u,v)
 }
 g.strokeStyle='rgba(198,251,248,.13)';g.lineWidth=.079;g.stroke()
 g.strokeStyle='rgba(239,255,252,.26)';g.lineWidth=.017;g.stroke()
 contorno(g);g.lineWidth=.41;g.strokeStyle='#19597096';g.stroke()
 g.restore()
}
function piscina(d,b){
 b(16.44,-.32,2.39,20.46,1.97,20.6,arena)
 if(d.detalle)d.losa(16.44,nivel,2.39,20.46,20.6,mosaico,true)
 else{
  b(17.71,nivel-.027,2.415,6.64,.084,14.69,0x2c9faa,-.54)
  b(15.21,nivel-.016,-3.746,3.06,.073,3.73,0x56babf,-.54)
 }
 for(let j=0;j<vaso.length;j++){
  const [x,z]=vaso[j],[X,Z]=vaso[(j+1)%vaso.length]
  const l=hypot(X-x,Z-z),a=atan2(z-Z,X-x),c=cos(a),s=sin(a)
  const n=d.detalle?Math.ceil(l/.64):1
  for(let i=0;i<n;i++){
   const u=l*(i+.5)/n
   b(x+c*u+s*.117,nivel+.032,z-s*u+c*.117,l/n-.009,.083,.277,i%3?0xead6b6:0xe6cdab,a)
  }
  if(!d.detalle||j!==1&&j!==6)continue
  const p=(u,h,v)=>[x+u*c+v*s,nivel+h,z-u*s+v*c]
  for(const lado of pares){
   const u=l*.5+lado*.309
   d.tronco(...p(u,.241,.429),.036,.036,.55,aluminio)
   d.tronco(...p(u,.241,-.242),.036,.036,.55,aluminio)
   const arco=t=>p(u,.503+.327*sin(t),.094+.336*cos(t))
   for(let k=0;k<10;k++)d.viga(...arco(k*PI/10),...arco((k+1)*PI/10),.034,aluminio)
  }
 }
}
function mesa(d,b,x,z){
 d.tronco(x,1.97,z,.044,.044,2.76,teca)
 d.tronco(x,3.097,z,1.568,.28,.497,rojo)
 d.tronco(x,2.836,z,1.568,1.568,.097,0xa91d23)
 d.tronco(x,1.39,z,.544,.544,.075,teca)
 if(!d.detalle)return
 d.tronco(x,3.365,z,.255,.069,.095,0xb41d24)
 for(let j=0;j<8;j++){
  const a=PI*(j+.5)/4
  d.viga(x,3.266,z,x+cos(a)*1.533,2.759,z+sin(a)*1.533,.018,0x70452b)
 }
 for(const s of pares)for(const r of pares){
  const a=atan2(s,r),u=x+s*.662,v=z+r*.662
  b(u,1.109,v,.51,.068,.46,teca,a)
  for(const k of pares){
   b(u+k*cos(a)*.213,.911,v-k*sin(a)*.213,.048,.479,.287,0x88542f,a)
   b(u+s*.147,1.414+k*.088,v+r*.147,.501,.116,.053,teca,a)
  }
 }
}
function tumbona(d,b,x,z){
 b(x,.975,z,.762,.155,1.837,teca,-.54)
 if(!d.detalle)return
 for(let j=0;j<9;j++){
  const v=(j-4)*.216
  b(x-.514*v,1.071+Math.max(0,v-.18)*.89,z+.858*v,.804,.084,.196,0xe7cda8,-.54)
 }
 for(const s of pares){
  const u=x+.274*s,v=z+.164*s
  b(u,.837,v,.087,.294,1.193,teca,-.54)
  d.viga(u,1.07,v,u-.476,1.67,v+.796,.045,teca)
 }
}
function dibujar(d){
 d.orientar(...salon)
 const b=(x,y,z,w,h,f,t,a=0)=>d.caja(x,y,z,w,h,f,a,t)
 edificio(d,b)
 piscina(d,b)
 for(const p of [[8.82,-2.73],[11.63,-1.56],[9.54,.79]])mesa(d,b,...p)
 for(const p of [[10.84,8.889],[11.879,9.524],[12.915,10.156],[13.952,10.791]])tumbona(d,b,...p)
 // Palmeras del borde exterior. Sus raíces toman la cota del terreno.
 d.orientar()
 for(const [x,z,h] of [[27.46,-4.77,6.94],[28.71,-1.17,7.83],[26.82,5.12,6.68],[23.67,13.92,7.43],[17.14,14.87,5.96],[6.23,-9.04,6.73]]){
  d.arbol(...sitio(x,z),h,'palma')
 }
}
const [x,z]=sitio(25.31,7.73),[X,Z]=sitio(5.95,.897)

// Alameda Campestre, planta en L 679345398. Los tres arcos se miran
// desde el vaso grande. La terraza del vaso de niños se dibuja en buenaPatios.
const ejePatio=patioAlameda.eje
const haciaPiscina=(u,v)=>{
 const [x,z,a]=ejePatio
 return [x+u*cos(a)+v*sin(a),z-u*sin(a)+v*cos(a)]
}
const ejeAnexo=[-2486.1,-2221.4,-.69564]
function anexoAlameda(d){
 d.orientar(...ejeAnexo)
 const b=(x,y,z,w,h,f,t)=>d.caja(x,y,z,w,h,f,0,t)
 const crema=0xf1e6c6,cal=0xf4f4ec,marco=0xefece5,verde=0x558681,
  teja=0xc77152,penumbra=0x464744,base=1.121
 // El juego toma la cota en el centro de la huella. El andén del anexo
 // queda al nivel del borde de la piscina, unos 90 cm más alto.
 b(-.089,.356,2.728,14.038,1.519,9.633,0xc8bea7)
 b(5.093,4.628,-4.727,3.909,10.331,5.631,crema)
 b(5.093,9.914,-4.773,4.207,.266,5.877,marco)
 b(-.109,5.422,.675,13.982,8.701,5.445,crema)
 for(const y of [base,4.029,6.95,9.838]){
  b(-.143,y,2.709,14.088,.181,9.665,cal)
  if(d.detalle)b(-.143,y-.037,7.546,14.049,.036,.039,0xb8ac92)
 }
 // Pórtico abierto frente a los dos vasos. La sala cierra al fondo.
 for(const x of [-6.907,-2.809,2.361,6.738]){
  b(x,2.608,5.365,.434,2.971,4.362,x<0?cal:crema)
  b(x,2.586,7.472,.506,2.942,.362,cal)
 }
 for(const [i,[x,w]] of [[-4.857,3.655],[-.224,4.724],[4.553,3.929]].entries()){
  const tono=i===1?cal:crema
  b(x,2.516,3.427,w+.035,2.638,.126,penumbra)
  b(x,2.481,3.534,w-.202,2.432,.088,0x263d43)
  d.perfiles(x,2.487,3.597,w-.196,2.486,.061,5,false,marco)
  b(x,3.94,7.376,w+.136,.365,.376,tono)
  if(d.dintel)d.dintel(x,3.537,7.39,w+.091,.753,.383,0,tono)
  else{
   const n=d.detalle?32:12
   for(let j=0;j<n;j++){
    const u=2*(j+.5)/n-1,h=.129+.653*u*u
    b(x+u*w*.5,3.913-h*.5,7.392,(w+.128)/n,h,.381,tono)
   }
  }
  // Barandillas blancas que cruzan cada vano a media altura.
  for(const y of [1.287,2.041])b(x,y,7.111,w,.059,.072,marco)
  b(x,1.677,7.113,.056,.779,.064,marco)
  if(d.detalle)for(const s of pares)d.perfiles(x+s*w*.25,1.659,7.113,w*.457,.714,.036,22,false,marco)
  // El ventanal central en marfil ocupa un cuerpo más adelantado.
  const v=i===1?7.49:7.413
  b(x,5.462,5.418,w+.071,2.919,3.963,tono)
  if(i)b(x,8.387,5.42,w+.071,2.878,3.965,tono)
  if(!i){
   // En la esquina superior izquierda se ve el cielo a través del corredor.
   b(x,7.511,7.204,w+.184,1.113,.469,crema)
   b(x,7.159,4.044,w+.085,.257,1.316,cal)
   ventanaAnexo(d,b,x,5.558,v,w-.375,1.412,verde,3)
  }else{
   ventanaAnexo(d,b,x,5.557,v,w-.992,1.452,verde,i===1?2:3)
   ventanaAnexo(d,b,x,8.563,v,w-.952,1.364,0x32414b,i===1?2:3)
   for(const t of pares){
    const u=x+t*(w*.5-.295)
    b(u,8.583,v+.046,.314,1.257,.111,penumbra)
    d.perfiles(u,8.588,v+.118,.336,1.234,.049,8,true,marco)
    b(u,5.555,v+.046,.207,1.417,.091,0x65736b)
    d.perfiles(u,5.557,v+.112,.207,1.408,.037,8,true,marco)
   }
   b(x,8.374,v+.183,w-.577,.057,.051,marco)
   d.perfiles(x,8.112,v+.189,w-.541,.529,.026,22,false,marco)
  }
 }
 for(const x of [-6.893,-2.81,2.368,6.731]){
  b(x,5.542,5.298,.475,2.931,4.287,crema)
  const largo=x===-6.893?.624:4.325
  b(x,8.438,7.451-largo/2,.47,2.851,largo,x===-6.893?crema:cal)
 }
 // En la vista aérea de la carrera 65 se ven el faldón naranja
 // y dos huecos apaisados alineados sobre el muro del costado.
 b(-.109,9.978,2.768,14.639,.224,10.066,0x9c9a8c)
 b(-.118,10.129,2.832,14.807,.106,10.23,marco)
 d.tejado(-.149,10.176,2.801,14.928,1.684,10.316,teja)
 d.tejado(5.093,10.039,-4.773,4.432,.893,6.159,teja)
 b(7.056,5.464,-.021,.137,8.929,15.136,0xebd0bc)
 for(const h of [5.547,8.537]){
  b(7.139,h,2.895,.084,1.472,3.424,marco)
  b(7.193,h,2.895,.046,1.344,3.245,h>7?0x3d4b4d:0x617475)
  if(!d.detalle)continue
  b(7.226,h,2.895,.035,1.366,.064,marco)
  b(7.272,h-.725,2.895,.301,.082,3.601,cal)
 }
 if(d.detalle){
  b(7.139,8.159,-4.587,.073,.718,.539,0x615d59)
  b(7.152,5.37,-5.79,.072,8.66,.092,0xbdada1)
  b(7.134,5.373,-2.082,.096,8.721,.105,0xc6b5a7)
  b(-.149,11.811,2.801,5.048,.098,.159,0xb75b44)
 }
 for(const x of [-7.243,6.951])b(x,5.912,-.89,.139,8.126,.172,cal)
 for(const x of [-4.937,.062])for(const y of [2.521,5.556,8.519]){
  b(x,y,-2.064,2.676,1.366,.136,cal)
  b(x,y,-2.156,2.521,1.211,.088,verde)
  if(d.detalle)b(x,y,-2.223,.047,1.236,.042,marco)
 }
 // Marquesina baja a la izquierda, visible junto a la palma.
 b(-7.856,3.764,6.534,2.584,.318,2.407,cal)
 b(-8.846,2.352,7.082,.219,2.654,.251,cal)
 b(-7.245,2.347,7.127,.145,2.314,.171,rojo)
 d.orientar()
 d.arbol(...haciaPiscina(14.491,-8.366),9.611,'palma')
}
function ventanaAnexo(d,b,x,y,z,w,h,c,n){
 b(x,y,z,w,h,.151,0xf6f1dd)
 b(x,y,z+.106,w-.087,h-.091,.077,c)
 d.perfiles(x,y,z+.156,w-.048,h-.041,.047,n,false,0xdadfda)
 if(d.detalle)b(x,y-h*.5,z+.071,w+.072,.062,.255,marfil)
}

// El parque queda a la derecha de la rampa, junto al único retranqueo
// del bloque de apartamentos. La fotografía no fija su extensión.
function parqueAlameda(d){
 d.orientar(...ejePatio)
 const b=(x,y,z,w,h,f,t)=>d.caja(x,y,z,w,h,f,0,t)
 const cal=0xf8f6ec,piedra=0xe5d7b7,azul=0x2775ac,tablero=0x57392b,rojo=0xc94239,nivel=1.904
 // La rampa de adoquín asciende desde la vía hacia el tramo retranqueado.
 const pie=1.311
 for(let i=0;i<18;i++){
  const y=pie+(17-i)*.0523
  b(-24.651,y-.418,6.209+i*.607,3.176,.836,.611,0xb96347)
  d.adoquin(-24.65,6.211+i*.607,3.167,.604,0xc7734d,y+.012)
 }
 for(const x of [-25.27,-24.093])d.tronco(x,1.726,12.273,.213,.21,.081,0x645a4e)
 b(-24.888,3.287,5.812,1.981,2.32,.71,0x383e40)
 b(-24.888,3.253,6.178,1.672,2.119,.123,0x242c2f)
 b(-24.837,4.499,6.649,2.618,.102,2.524,cal)
 if(d.detalle){
  for(let i=0;i<12;i++)b(-26.057+i*.224,4.415,6.669,.047,.082,2.389,0xb1ada1)
  for(const s of pares)d.viga(-24.837+1.106*s,4.09,5.963,-24.837+1.106*s,4.36,7.409,.066,cal)
 }
 for(let i=0;i<4;i++){
  const x=-26.192,z=8.479+i*1.755
  b(x,2.142-i*.092,z,.472,.416,1.707,cal)
  d.esfera(x,2.499-i*.092,z,.376,.323,.866,0x516a36)
  if(d.detalle)for(let j=0;j<7;j++)
   d.esfera(x+.123*cos(j),2.669-i*.092+.107*sin(i+j),z+.202*(j-3),.113,.114,.142,j%2?0xd24f97:0xa73282)
 }
 b(-17.731,1.292,11.79,10.493,1.164,8.602,piedra)
 b(-17.731,1.884,11.79,10.467,.042,8.556,0x749f42)
 b(-17.559,1.255,16.102,9.93,1.289,.177,piedra)
 for(const [u,l] of [[-21.785,2.121],[-16.159,7.159]]){
  for(const y of [2.162,2.838])b(u,y,16.154,l,.069,.058,cal)
  for(let j=0;j<=4;j++)b(u+(j/4-.5)*l,2.372,16.154,.065,.977,.061,cal)
 }
 // Marquesina del descansillo y arranque de la escalera.
 for(const s of pares){
  b(-20.051+s*1.813,3.038,14.471,.224,3.504,.246,0xd5c6a9)
  b(-20.051+s*1.813,4.674,14.66,.147,.134,3.395,0xa29985)
  d.viga(-20.05+s*.642,2.616,15.977,-20.05+s*.642,2.021,17.232,.038,cal)
 }
 b(-20.038,4.827,14.664,4.781,.134,3.688,0xe7e0cf)
 if(d.detalle)for(let j=0;j<24;j++)
  b(-22.321+j*.2,4.751,14.646,.049,.101,3.691,gris)
 for(let j=0;j<4;j++)b(-20.05,1.811-.151*j,16.269+j*.298,1.387,.177,.297,0xb5aa98)
 for(const [u,v,techo] of [[-15.726,12.521,rojo],[-13.51,10.17,azul]]){
  const y=nivel+1.028
  for(const a of pares)for(const s of pares)
   b(u+.618*a,y+.188,v+.599*s,.089,2.554,.097,tablero)
  b(u,y,v,1.427,.123,1.399,tablero)
  d.tejado(u,y+1.438,v,1.823,.508,1.771,techo)
  for(const s of pares)b(u+.637*s,y+.648,v,.079,.109,1.266,tablero)
  d.perfiles(u,y+.376,v-.574,1.102,.71,.052,5,false,tablero)
 }
 d.viga(-15.149,nivel+1.071,12.677,-13.875,nivel+.16,13.176,.227,azul)
 d.viga(-15.158,nivel+1.071,12.263,-13.889,nivel+.16,12.762,.229,azul)
 b(-18.649,3.763,10.986,3.709,.123,.129,tablero)
 for(const s of pares){
  for(const t of pares)d.viga(-18.644+1.608*s,3.811,10.953,-18.648+1.814*s,nivel,10.962+.851*t,.061,tablero)
  const x=-18.634+.738*s
  b(x,nivel+.445,10.921,.486,.091,.34,rojo)
  if(d.detalle)for(const t of pares)b(x+t*.217,nivel+1.138,10.942,.018,1.443,.019,gris)
 }
 d.orientar()
}
const [xa,za]=haciaPiscina(-11.737,8.382)
const [xb,zb]=haciaPiscina(15.937,4.732)
const [xr,zr]=haciaPiscina(-24.879,19.457)
const [ur,vr]=haciaPiscina(-23.807,5.933)
export const buenaAnexos=[{
 id:'buena-bonavista-salon',n:'Altos de Bonavista · Salón y piscina',dir:'Calle 99 #58-112',
 x,z,a:atan2(X-x,z-Z),elevacion:.049,aPie:true,radio:99,
 fuente:'https://image3.slideserve.com/6495905/slide6-l.jpg',
 alcance:'Escalera y costado hacia Brizo según fotografía · frente de piscina estimado',alturaJuego:7.48,pisosJuego:2,
 ocultar:[salon.slice(0,2)],solidos:[solido],alto:.85,dibujar
},{
 id:'buena-alameda-anexo',n:'Alameda Campestre · Pabellón de la piscina',dir:'Carrera 64 #98-90 · Patio',
 x:xa,z:za,a:atan2(xb-xa,za-zb),elevacion:-.106,aPie:true,radio:103,
 fuente:patioAlameda.foto,alcance:'Frente, cubierta y costado hacia la carrera 65 según fotografías. Cara posterior y posición de los juegos estimadas',
 alturaJuego:11.86,pisosJuego:3,edificio:{x:ejeAnexo[0],z:ejeAnexo[1],h:11.86,ancho:14.192,encuadre:.52,nombre:'Alameda Campestre · Pabellón de la piscina'},
 perspectivas:[
  {vista:'piscina',nombre:'Arcos de la piscina',origen:[xa,za],ojo:[xa,1.65,za],
   rumbo:atan2(xb-xa,za-zb),inclinacion:-.106,campo:42,encuadre:.52},
  {vista:'costado',nombre:'Testero y tejas',origen:ejeAnexo.slice(0,2),
   ojo:[-2466.065,10.354,-2211.382],rumbo:-1.20099,inclinacion:.254,campo:48,encuadre:.667}
 ],
 ocultar:[ejeAnexo.slice(0,2)],solidos:[patioAlameda.infantil],alto:.881,
 dibujar(d){anexoAlameda(d);parqueAlameda(d)}
},{
 id:'buena-alameda-rampa',n:'Alameda Campestre · Rampa y juegos',dir:'Carrera 64 #98-90 · Patio',
 x:xr,z:zr,a:atan2(ur-xr,zr-vr),elevacion:-.298,aPie:true,
 alcance:'Galería lateral y núcleo de escaleras · posición de la cámara y proporciones estimadas',
 fuente:'https://image.wasi.co/eyJidWNrZXQiOiJzdGF0aWN3Iiwia2V5IjoiaW5tdWVibGVzL2dyMTE1NTk2MTQyMDI2MDgwNjAzMTU1My5qcGciLCJlZGl0cyI6eyJyZXNpemUiOnsid2lkdGgiOjEyMDAsIndpdGhvdXRFbmxhcmdlbWVudCI6dHJ1ZX0sInRvRm9ybWF0Ijoid2VicCJ9fQ%3D%3D'
}]
