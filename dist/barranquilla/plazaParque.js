// Plaza del Parque. Planta municipal 34670. (u,v) sigue la parrilla del
// edificio desde la carrera 56, con la fachada orientada hacia la calle 99.
import {cota} from './terreno.js'
const {sin,cos,atan2,PI,abs,max,min,floor}=Math
const A=atan2(-.8344,-.551),C=cos(A),S=sin(A)
const punto=(u,v)=>[-2864.1+C*u+S*v,-1746-S*u+C*v]
const base=()=>cota(...punto(85,0))
const crema=0xead29a,cal=0xeeeae0,marfil=0xd9d3c4,hierro=0x393938,oscuro=0x24201f,sol=0xffe8a3
const columnas=[0,10.7,21.45,32.2,41.9,51.6,61.3,71,80.7,90.4,100.1,109.8,119.5,128.5,137.5,146.5,155.5]
const locales=['Alcaldía Local Riomar','','','','','','DAVIVIENDA','Yepes Porto','','Claudia Chacón','','KASANA','Cosechas','','','']
const frente=i=>i<3?0:i<12?-3.12:1.23
const tinta={'DAVIVIENDA':'#ca0915','Alcaldía Local Riomar':'#075235'}
function pintar(g,id){
 g.textBaseline='middle';g.textAlign='center'
 const panelOscuro=(texto,fondo,color,tipo='bold 85px Arial')=>{
  g.fillStyle=fondo;g.fillRect(0,0,1024,128)
  g.font=tipo;g.fillStyle=color;g.fillText(texto,512,68,940)
 }
 if(id==='plaza'){
  // La P ocupa las dos líneas y el motivo repite el de los paneles.
  g.save();g.translate(101,64);g.scale(1.78,1);g.rotate(.6545)
  g.strokeStyle='#362a22';g.lineWidth=7;g.strokeRect(-29,-29,58,58)
  g.lineWidth=4
  for(const x of [-11,11])for(const y of [-11,11]){
   g.beginPath();g.arc(x,y,7.4,0,PI*2);g.stroke()
  }
  g.restore()
  g.scale(2.14,1);g.shadowColor='#38230e85';g.shadowBlur=3;g.shadowOffsetY=2
  g.fillStyle='#392e25';g.font='bold 137px Georgia,serif';g.fillText('P',123,71)
  g.font='bold 42px Arial,sans-serif';g.fillText('L A Z A   D E L',295,29,250)
  g.font='bold 87px Georgia,serif';g.fillText('ARQUE',301,87,310)
 }else if(id==='celosia'||id==='faroles'){
  const p=id==='faroles',nx=p?4:23,ny=p?12:10,w=1024/nx,h=128/ny
  g.fillStyle=p?'#392c21':'#242322';g.fillRect(0,0,1024,128)
  for(let y=0;y<ny;y++)for(let i=0;i<nx;i++){
   const u=w*(i+.5),v=h*(y+.5)
   g.fillStyle=p?'#ffdf85':sin(11.3*i+6.8*y)>.22?'#aaa69c':'#77736d'
   g.fillRect(u-.456*w,v-.45*h,w*.912,h*.9)
   g.fillStyle=p?'#46311d':'#37332f'
   for(const a of [-1,1])for(const b of [-1,1]){
    g.fillRect(u+a*w*.23-.144*w,v+b*h*.23-.134*h,.288*w,.268*h)
    g.beginPath();g.ellipse(u+a*w*.166,v+b*h*.166,w*.137,h*.137,0,0,PI*2);g.fill()
   }
  }
 }else if(id==='Zamba'){
  g.save();g.translate(512,1);g.scale(3.03,1)
  g.font='900 89px Arial,sans-serif'
  g.strokeStyle='#d32338';g.lineWidth=4;g.shadowColor='#b62929';g.shadowBlur=9
  g.strokeText('Zamba',0,53,298)
  g.fillStyle='#fff2aa';g.fillText('Zamba',0,53,298)
  g.restore()
  g.font='900 21px Arial,sans-serif';g.fillStyle='#181627'
  g.scale(3.32,1);g.fillText('CASINO APUESTAS ONLINE',154,106,298)
 }else if(id==='Yepes Porto'){
  g.fillStyle='#efeee9';g.fillRect(0,0,1024,128)
  for(let j=0;j<5;j++){
   const a=j*PI*.4
   g.fillStyle=['#02517c','#64bdd3','#9cbd3f','#e8ac40','#93659b'][j]
   g.beginPath();g.ellipse(119+44*cos(a),64+27*sin(a),27,14,a*.32,0,PI*2);g.fill()
  }
  g.scale(1.62,1);g.font='italic 900 92px Georgia,serif'
  g.fillStyle='#1c405f';g.fillText(id,357,70,455)
  g.fillStyle='#135893';g.fillText(id,355,66,455)
 }else if(id==='Claudia Chacón'){
  panelOscuro(id,'#171e26','#f7f2e9','66px Arial,sans-serif')
  g.strokeStyle='#f7f2e9';g.lineWidth=6;g.beginPath();g.arc(178,64,38,.2,PI*1.8);g.stroke()
 }else if(id==='Palatsi')panelOscuro(id,'#47314e','#eee1ed','italic 81px Georgia,serif')
 else if(id==='Wairua')panelOscuro(id,'#164331','#faf4ed','75px Georgia,serif')
 else if(id==='Cosechas')panelOscuro(id,'#7cac49','#f5f2eb','italic bold 83px Arial')
 else if(id==='GYM'){
  g.fillStyle='#fffbed';g.font='bold 50px Arial';g.fillText('SPINNING',358,39);g.fillText('C E N T E R',358,92)
  g.fillStyle='#ffc228';g.font='900 112px Arial';g.fillText('GYM',742,70)
  for(const s of [-1,1]){
   g.save();g.translate(120,64+s*28);g.rotate(-.48)
   g.fillStyle=s===1?'#fbc32f':'#f6f4ed'
   g.fillRect(-62,-7,124,14)
   for(const a of [-1,1])g.fillRect(44*a-10,-19,20,38)
   g.restore()
  }
 }else if(id==='Playground'){
  g.font='bold 100px Arial'
  for(const [i,c] of [...id].entries()){
   g.fillStyle=['#de2b46','#efae23','#6b5490','#328ae2','#ec4881','#4b9d61'][i%6]
   g.fillText(c,134+83*i,60+sin(i*3.3)*13)
  }
 }else{
  g.font=('bold ')+'89px Arial,sans-serif'
  g.fillStyle=tinta[id]||'#28272b'
  g.fillText(id,512,65,968)
 }
}
// Peldaños y pasillo central transitables, incluido el descenso de la rasante
// natural hacia la 56. El borde exterior de la escalinata queda a nivel de vía.
export function dentroPlaza(x,z){
 const dx=x+2864.1,dz=z+1746,u=dx*C-dz*S,v=dx*S+dz*C
 return v< -3.15&&v>=-37&&(v<=-15.9?u>=47&&u<119:u>=80.7&&u<=90.4)
}
export function pisoPlaza(x,z){
 if(abs(x+2897)>92||abs(z+1670)>98)return 0
 const dx=x+2864.1,dz=z+1746,u=dx*C-dz*S,v=dx*S+dz*C
 if(u<46||u>120||v< -38||v>3.25)return 0
 if(v>0&&(u<79.9||u>91.2))return 0
 if(v>0)return .13*(7-min(6,floor(v/.464)))+base()-cota(x,z)
 return .91+base()-cota(x,z)
}
const coches=[]
for(let i=0;i<56;i++){
 const x=3.8+2.69*i
 if(x>29&&x<48||x>70&&x<89||x>115&&x<139||i%8===2||i%13===4)continue
 coches.push([x,12.28+.12*cos(i),i])
}
const zonas=[[[0,0],[32.2,0],[32.2,-3.12],[80.7,-3.12],[80.7,-15.9],[47,-15.9],[47,-37],[119,-37],
 [119,-15.9],[90.4,-15.9],[90.4,-3.12],[119.5,-3.12],[119.5,1.23],[155.5,1.23],[155.14,-51.76],[73,-52.2],[18.34,-53],[-12.97,-53]]]
function rect(x,z,w,l){zonas.push([[x-w,z-l],[x+w,z-l],[x+w,z+l],[x-w,z+l]])}
for(const [x,z] of coches)rect(x,z,.98,2.28)
for(const x of [51,60,69,78,93,102,111])for(const z of [-20,-33])rect(x,z,.51,.51)
for(const x of [52,61,70,78,93,102,111])for(const z of [-21,-32])rect(x,z,.91,.36)
for(let i=0;i<19;i++){
 const x=49.72+i*3.53
 if(abs(x-85.55)>=5)for(let z of [-22.44,-30.65])rect(x,z,1.14,.58)
}
for(let i=0;i<16;i++)if(i!==8)rect((columnas[i]+columnas[i+1])*.5,frente(i)+.68,(columnas[i+1]-columnas[i])*.5,.65)
function camara(u,v,U,V){
 const [x,z]=punto(u,v),[X,Z]=punto(U,V)
 return {x,z,a:atan2(X-x,z-Z)}
}
function toma(vista,nombre,u,v,h,rumbo,inclinacion,campo){
 const [x,z]=punto(u,v)
 return {vista,nombre,origen:punto(85,0),ojo:[x,h,z],rumbo:rumbo-A,inclinacion,campo}
}
export const plazaParque=[
 {id:'plaza-del-parque',n:'Plaza del Parque',dir:'Calle 99 #53-40 · Frente a Mallplaza',alias:'Centro comercial Plaza del Parque Buenavista',...camara(96.1,32.8,84,-3),elevacion:-.114,
  radio:185,ocultar:[[-2895.5,-1683.9]],solidos:zonas.map(p=>new Float32Array(p.flatMap(q=>punto(...q)))),alto:13.4,dibujar:plaza,
  perspectivas:[
   toma('entrada','Rótulos sobre la escalinata',90.242,20.984,1.85,-.190767,-.341973,36.363),
   toma('pasillo','Óptica y casetones',87.29,-2.475,2.567,-.84379,-.239,66)
  ]},
 {id:'plaza-galeria',n:'Plaza del Parque · Galería',dir:'Plazoleta interior · Calle 99 #53-40',...camara(86,-26.1,52,-24.6),elevacion:-.063}
]
// Luz difusa, juntas, sombras de apoyo y reflejos de columnas horneados
// en la propia planta una vez al cargar la celda, incluso sin sombras WebGL.
function mosaico(g,w,h){
 g.scale(w/72,h/21);g.translate(-47,37)
 g.fillStyle='#8b8176';g.fillRect(47,-37,72,21)
 for(let i=0;i<96;i++)for(let j=0;j<28;j++){
  const x=47+.75*i,z=-37+.75*j
  const k=sin(27*i+61*j)*4+sin(17*i+23*j)*2+(j<5||j>=23?14:0)-(i%4===0?28:0)
  g.fillStyle='rgb('+(177+k)+','+(162+k)+','+(145+k)+')'
  g.fillRect(x,z,.737,.737)
 }
 function sombra(x,z,r,l,c){
  g.save();g.translate(x,z);g.scale(r,l)
  const halo=g.createRadialGradient(0,0,.01,0,0,1)
  halo.addColorStop(0,c);halo.addColorStop(1,'rgba(0,0,0,0)')
  g.fillStyle=halo;g.fillRect(-1,-1,2,2);g.restore()
 }
 for(const z of [-20,-33]){
  for(const x of [51,60,69,78,93,102,111]){
   sombra(x,z,4.12,3.63,'rgba(255,224,132,.64)')
   sombra(x,z,1.63,1.58,'rgba(35,18,4,.92)')
   sombra(x,z,1,.95,'rgba(23,12,5,.85)')
   sombra(x,z,1.16,5,'rgba(255,224,166,.42)')
  }
 }
 for(let j=0;j<8;j++)for(let z of [-21,-26.4,-31.8])sombra(51.27+9*j,z,4.42,3.38,'rgba(255,234,196,.72)')
 for(let i=0;i<19;i++){
  const x=49.72+i*3.53
  if(abs(x-85.55)<5)continue
  for(let z of [-22.44,-30.65]){
   sombra(x,z,2.55,1.44,'rgba(41,24,12,.65)')
   for(let s of [-1,0,1])sombra(x+s*.93,z,.64,.54,'rgba(29,18,6,.93)')
  }
 }
 for(const z of [-37,-15.96]){
  const v=g.createLinearGradient(0,z,0,z+(z< -26?2:-2))
  v.addColorStop(0,'rgba(29,19,13,.65)');v.addColorStop(1,'rgba(29,19,13,0)')
  g.fillStyle=v;g.fillRect(47,z,72,z< -26?2:-2)
 }
}
function plaza(d){
 const {detalle,caja:b,tronco:t,panel,viga}=d
 const caja=(x,y,z,w,h,f,c,a=0)=>b(x,y,z,w,h,f,a,c)
 // Todas las cotas verticales se refieren a la puerta, no a la esquina baja.
 d.orientar(...punto(0,0),A)
 const y0=base()-cota(...punto(0,0))
 const B=(x,y,z,w,h,f,c,a=0)=>caja(x,y+y0,z,w,h,f,c,a)
 const P=(x,y,z,w,h,id,a=0)=>panel(x,y+y0,z,a,w,h,id,pintar)
 const V=(x,y,z,X,Y,Z,r,c)=>viga(x,y+y0,z,X,Y+y0,Z,r,c)
 const T=(x,y,z,r,al,c)=>t(x,y+y0,z,r,r,al,c)
 // Los dos cuerpos laterales encierran la galería central.
 B(77.7,2.3,-44.5,155.4,16.2,15,marfil)
 // La saliente posterior cubre la vía de servicio 99359 y la senda de la 98.
 B(45.68,7.065,-55.1,54.7,6.57,6.2,marfil)
 B(45.68,3.82,-55.1,54.7,.26,6.22,cal)
 for(let i=0;i<6;i++){
  const u=23.1+i*9.07
  B(u,6.92,-58.24,8.69,4.58,.16,0x364e56)
  B(u,4.25,-58.31,9.05,.57,.24,crema)
  if(detalle)for(let j=-3;j<=3;j++)B(u+j*1.34,6.91,-58.38,.061,4.61,.113,hierro)
 }
 B(23.5,2.2,-23,47,16.3,28,marfil)
 B(137.25,2.2,-23,36.5,16.3,28,marfil)
 for(let i=0;i<13;i++)B(-i-.5,2.2,-26.5-2.04*(i+.5),1.009,16.23,53-4.08*(i+.5),marfil)
 B(63,10.47,-32.4,126.2,.25,39.6,0xc2c0b5)
 B(124,10.32,-33,57,.24,37,0xb2b3ae)
 B(85.55,5.95,-9.48,9.76,1.4,12.95,marfil)
 B(85.55,.095,-7.95,10,1.63,15.92,0xcec3ad)
 B(83,.305,-26.5,72.3,1.21,21.1,0xdcd2bb)
 // Zócalo independiente bajo cada vitrina. Los vanos extremos siguen
 // la inflexión de la planta, la banda superior salva los retranqueos.
 for(let i=0;i<16;i++){
  const x=(columnas[i]+columnas[i+1])*.5,w=columnas[i+1]-columnas[i],z=frente(i),f=z+15.94
  if(i!==8){
   B(x,2.32,z-f*.5-.15,w-.008,16.22,f-.3,cal)
   B(x,6.81,z-.57,w-.009,7.31,1.18,marfil)
   B(x,-2.05,z+.29,w,5.94,1.98,0xbbaa8c)
  }else B(x,8.66,z-6.41,w,5.79,12.59,marfil)
  B(x,8.46,z+.069,w-.44,4.38,.28,0x343232)
  B(x,11.96,z+.43,w,3.11,3.47,crema)
  B(x,10.401,z+.45,w,.096,3.5,cal)
  B(x,13.55,z+.41,w,.103,3.59,0xefdfc5)
  B(x,5.39,z+.044,w,1.16,.33,cal)
  B(x,5.943,z+.61,w,.09,1.38,hierro)
  if(i!==8)B(x,2.827,z-.018,w-.5,3.82,.125,[0x3a4a4d,0x47606b,0x839ca4,0x465355,0x56757b][i%5])
  for(const lado of [-1,1]){
   const u=x+lado*(w/2-.188)
   B(u,5.4,z+.22,.37,10.02,.62,cal)
   if(detalle)for(const y of [1.05,3,4.9,6.6,8.55])B(u,y,z+.535,.37,.019,.013,0x9e9d90)
  }
  if(!detalle)continue
  if(i===8){
   B(x,10.17,z+.217,w-.46,.445,.051,marfil)
   P(x,8.065,z+.246,w-.65,3.75,'celosia')
  }else P(x,8.229,z+.246,w-.65,4.27,'celosia')
  B(x,13.28,z+2.172,w,.022,.04,0xbea572)
  B(x,10.65,z+2.172,w,.022,.04,0xceb582)
  for(let j=-1;j<=1;j++){
   B(x+j*w*.329,10.333,z+1.52,.19,.042,.19,hierro)
   B(x+j*w*.329,10.306,z+1.52,.13,.021,.13,sol)
   B(x+j*w*.329,6.01,z+1.21,.032,.032,1.5,0x505356)
   V(x+j*w*.329,5.975,z+1.3,x+j*w*.329,6.38,z+.34,.016,hierro)
  }
  for(let j=0;j<6;j++)B(x,5.865,z+.298+j*.192,w-.42,.058,.092,hierro)
  if(i===8)continue
  for(let k=0;k<7;k++){
   const u=x+(k-3)*(w-.79)/6
   B(u,2.869,z+.094,.071,3.94,.118,hierro)
   if(k===0||k===6)B(u,3.52,z+.267,.14,.39,.3,hierro)
   if(k===3)for(const s of [-1,1])B(u+s*.133,2.238,z+.2,.039,.79,.074,0xdcd7c8)
  }
  for(const y of [1,2.131,4.72])B(x,y,z+.088,w-.68,.071,.087,hierro)
  for(let k=0;k<3;k++)B(x,2.29+.061*k,z+.171,w-.72,.028,.02,0xd8d4ca)
  // La óptica va sobre la mitad derecha. Palatsi y Wairua comparten otro vano.
  if(i===10){
   P(x-w*.228,5.317,z+.244,w*.451,1.005,'Palatsi')
   P(x+w*.228,5.317,z+.244,w*.451,1.005,'Wairua')
  }else if(locales[i]){
   const medio=i===7||i===11||i===12
   P(x+(medio?w*.211*(i===12?-1:1):0),5.317,z+.244,w*(medio?.473:.915),1.005,locales[i])
  }
  for(let k=0;k<6;k++){
   const u=x+(k-2.5)*(w-.79)/6
   d.cristalClaro(u,y0+3.416,z+.072,(w-.79)/6-.098,2.48,.026,0x74838b)
  }
  if(i>=6&&i<=9)for(const signo of [-1,1]){
   const m=x+signo*(w/2-.212)
   B(m,3.727,z+.592,.164,.399,.132,hierro)
   B(m,3.521,z+.59,.129,.035,.097,sol)
  }
  if(i===6){
   for(let j=0;j<22;j++){
    const m=(j+.5)/22
    B(x+5.98*(m-.5),1.26+2.26*sin(m*PI),z+.224,.28,.71,.027,0xd51322)
   }
  }
  if(i%3!==1){
   B(x-1,-.46,z+1.49,4.6,3.6,.64,crema)
   B(x-1,1.36,z+1.49,4.72,.075,.69,marfil)
   for(let j=0;j<17;j++){
    const u=x-3.04+j*.25
    V(u,1.4,z+1.5,u+.22*cos(j),1.7+.21*(.5+.5*sin(j*13)),z+1.52+.1*sin(j),.077,j%2?0x597535:0x758835)
   }
  }
 }
 for(const [x,z] of [[32.2,0],[119.5,1.23]]){
  B(x,5.62,(z-3.12)/2,.446,10.01,z+3.47,cal)
  B(x,11.94,(z-3.12)/2,1.036,3.11,z+4,crema)
 }
 P(85.55,12.166,-.895,11.443,2.61,'plaza')
 P(75.86,8.18,-2.761,8.85,1.76,'GYM')
 P(95.28,8.17,-2.761,8.97,2.22,'Playground')
 P(85.55,7.831,-2.759,7.658,3.158,'Zamba')
 for(let i=0;i<7;i++){
  const y=.91-i*.13,z=.232+i*.464
  B(85.55,y-.244,z,11.3,.488,.464,0xc7bda9)
  if(detalle)B(85.55,y-.016,z+.218,11.29,.024,.033,0xece6dc)
 }
 for(const x of [80.2,90.9]){
  V(x,1.9,.14,x,1.09,3.09,.042,hierro)
  for(let i=0;i<=6;i++)T(x,1.39-i*.13,.232+i*.464,.038,1.025,hierro)
 }
 if(!detalle)return
 // Azotea técnica y paños de ventilación en el frente sobre la 53.
 for(let j=0;j<9;j++){
  const x=16+15*j
  B(x,10.92,-43,4.51,1.12,3.1,0xaaa8a0)
  for(const dx of [-1.04,1.04])T(x+dx,11.5,-43,.95,.13,0x585957)
 }
 for(let i=0;i<12;i++){
  B(155.56,3.15,-1.2-4.25*i,.36,14.63,.44,cal)
  B(155.49,7.32,-3.33-4.25*i,.13,3.79,3.83,0x484b4c)
  B(155.46,11.74,-3.33-4.25*i,.74,2.73,4.26,crema)
 }
 // Continuidad visual desde la escalinata a través del vestíbulo.
 for(const s of [-1,1]){
  const u=85.55+s*4.57
  B(u,3.15,-9.49,.26,4.59,12.98,0x455359)
  for(let j=0;j<9;j++)B(u-s*.15,3.11,-3.69-j*1.48,.127,4.42,.062,0x1d1e20)
  B(u-s*.094,4.79,-9.49,.19,.87,13,0xf4ebde)
  // Vidrio interior en ocho paños y canto del rótulo sobre las vitrinas.
  for(let j=0;j<8;j++)d.cristalClaro(u-s*.142,y0+2.693,-4.43-j*1.48,1.367,3.211,.02,0x758991,PI/2)
  B(u-s*.117,4.388,-9.49,.064,.045,12.802,hierro)
  for(const z of [-3.86,-10.955]){
   B(u-s*.181,4.791,z,.045,.806,.093,hierro)
   for(const dy of [2.784,2.976])B(u-s*.18,dy,z,.071,.099,.118,0xd1c6b5)
  }
  // Casetones. Las vigas quedan sobre los dinteles de las tiendas.
  for(let j=0;j<5;j++){
   const z=-4.472-j*2.448
   d.cieloRaso(85.55+s*1.535,y0+5.224,z,2.683,.057,1.97,0xb79779)
   for(const m of [-1,1])B(85.55+s*1.535,5.094,z+.967*m,2.725,.19,.064,0x694c38)
   for(const m of [-1,1])B(85.55+s*1.535+1.328*m,5.094,z,.063,.19,1.939,0x77543a)
   d.cieloRaso(85.55+s*3.608,y0+5.086,z,1.429,.317,2.45,0xf2ebdb)
   B(85.55+s*3.539,4.91,z,.161,.039,.162,sol)
  }
 }
 d.cieloRaso(85.55,y0+5.086,-9.38,.344,.317,12.235,cal)
 for(let j=0;j<6;j++)d.cieloRaso(85.55,y0+5.086,-3.248-2.448*j,5.81,.317,.454,0xf5efdf)
 // La óptica ocupa también el primer tramo del pasillo a la izquierda.
 P(81.188,4.788,-7.35,6.688,.764,'Yepes Porto',PI/2)
 for(const z of [-4.31,-5.86,-7.41,-8.96,-10.51]){
  B(81.158,2.432,z,.058,2.9,.053,oscuro)
  for(const y of [1.36,1.828,2.296,2.764])
   B(81.174,y,z-.005,.087,.041,1.364,0xd2c4aa)
 }
 for(let i=0;i<13;i++)B(85.55,.917,-.52-i*1.226,9.65,.014,.164,0x978f7b)
 // Puentes, mesas y pilares luminosos de la plazoleta.
 for(const z of [-18,-35]){
  const s=z===-18?-1:1
  B(83,5.68,z,72,.39,4.11,0xcfbe9e)
  B(83,6.87,z+2.04*s,72,.079,.09,0x404041)
  for(let j=0;j<42;j++)B(48+j*1.72,6.35,z+2.028*s,.06,1.06,.07,hierro)
  for(let i=0;i<8;i++){
   const x=51.5+i*9
   if(i!==4||z!==-18){
    B(x,4.91,z-1.93*s,8.73,.71,.17,0x362d28)
    B(x,2.96,z-1.93*s,8.73,3.36,.158,0x354348)
    B(x,8.15,z-1.93*s,8.73,4.33,.158,0x3d555b)
    for(let j=-2;j<=2;j++)B(x+j*1.71,5.81,z-1.79*s,.065,9.76,.096,oscuro)
   }
   if(z===-35){
    const nombre=['Woma','Humo','Umi Sushi','La María','ELVIS','Archies','Shakin’','Trucu'][i]
    if(i!==1&&i!==5)d.aviso(x,-36.71,0,nombre,y0+4.87,5.66)
   }
  }
  for(const x of [51,60,69,78,93,102,111]){
   B(x,5.63,z+s*2,1.16,9.58,1.16,0x514827)
   for(let j=0;j<4;j++){
    const a=j*PI/2
    for(const y of [3.217,7.968])P(x+.592*sin(a),y,z+s*2+.592*cos(a),1.157,4.76,'faroles',a)
   }
  }
 }
 for(let i=0;i<8;i++){
  const x=51.27+9*i
  B(x,10.2,-26.47,8.07,.34,19.8,0x875831)
  for(let j=0;j<14;j++)B(x-3.93+j*.596,9.976,-26.47,.083,.119,19.8,0x513721)
  for(let j=0;j<3;j++){
   T(x,9.521,-21-5.4*j,.028,1.29,0x231f1b)
   T(x,8.873,-21-5.4*j,.35,.162,sol)
  }
 }
 for(let i=0;i<19;i++){
  const x=49.72+i*3.53
  B(x,.92,-26.5,.16,.018,20.94,0x9a7e64)
  if(abs(x-85.55)<5)continue
  for(let z of [-22.44,-30.65]){
   T(x,1.35,z,.076,.89,hierro);T(x,1.799,z,.744,.091,0x965830)
   for(let s of [-1,1]){
    B(x+s*.935,1.422,z,.466,.074,.5,i%2?0xa74724:0x45362b)
    B(x+s*1.161,1.711,z,.068,.489,.5,i%2?0xc65b27:0x45362b)
    for(const q of [-1,1])for(const j of [-1,1])T(x+s*.935+q*.185,1.164,z+j*.184,.028,.47,oscuro)
    T(x+s*.46,1.925,z,.081,.17,marfil)
   }
  }
 }
 // Jardineras, rieles y luminarias de la galería.
 d.losa(83,y0+.934,-26.5,72,21,mosaico)
 for(const x of [47.23,118.79]){
  B(x,5.49,-26.5,.28,9.38,20.92,0x273b41)
  for(let j=0;j<14;j++)B(x+(x>80?-.19:.19),5.56,-36.3+j*1.49,.124,9.56,.074,0x222225)
  B(x+(x>80?-.29:.29),5.7,-26.5,.56,.59,20.99,0xab8c6b)
 }
 for(const z of [-18,-35])for(const s of [1,-1]){
  for(let j=0;j<20;j++)B(49+j*3.55,5.446,z+s*.95,.179,.044,.179,0xfff4cd)
 }
 for(const x of [52,61,70,78,93,102,111])for(const z of [-21,-32]){
  B(x,1.241,z,1.81,.604,.711,0x77533a)
  for(const dy of [1,1.18,1.36,1.54])B(x,dy,z,1.818,.045,.724,0x4d3629)
  for(let n=0;n<18;n++){
   const u=x+.72*sin(n*1.978)
   const dx=u+.29*cos(n),dz=z+.34*sin(3.34*n)
   const h=1.8+.189*cos(4*n)
   V(u,1.45,z,dx,h,dz,.052,n%4?0x64833c:0x414d1a)
   V(dx,h,dz,dx+.18*cos(n),h-.105,dz+.11*sin(n),.029,0x788036)
  }
 }
 // Modelos de la flota con neumáticos, parabrisas, placas y sombra de contacto.
 for(const [u,v,i] of coches){
  d.orientar(...punto(u,v),A+(i%3===0?PI:0))
  d.estacionado(0,0,.018*sin(i*2.87),[0xf6f4ed,0x23476c,0x7e919b,0xf6f4ed,0xcd3727,0x232329,0x7e919b][i%7])
  caja(1.34,.057,.012,.081,.034,4.64,0xe6bd59)
 }
}
