// Plaza del Parque. Planta municipal 34670. (u,v) sigue la parrilla del
// edificio desde la carrera 56, con la fachada orientada hacia la calle 99.
import {cota} from './terreno.js'
const {sin,cos,atan2,PI,abs,max,min,floor}=Math
const A=atan2(-.8344,-.551),C=cos(A),S=sin(A)
const punto=(u,v)=>[-2864.1+C*u+S*v,-1746-S*u+C*v]
const base=()=>cota(...punto(85,0))
const crema=0xead29a,cal=0xeeeae0,marfil=0xd9d3c4,hierro=0x393938,oscuro=0x24201f,sol=0xffe8a3
const columnas=[0,10.7,21.45,32.2,41.9,51.6,61.3,71,80.7,90.4,100.1,109.8,119.5,128.5,137.5,146.5,155.5]
const locales=['Alcaldía Local Riomar','','','','','','DAVIVIENDA','','','Claudia Chacón','Palatsi','Wairua','KASANA','Cosechas','','']
const frente=i=>i<3?0:i<12?-3.12:1.23
const tinta={'DAVIVIENDA':'#ca0915','Palatsi':'#523460','Wairua':'#16503d','Cosechas':'#669f29','Alcaldía Local Riomar':'#075235','Zamba':'#ff4522'}
function pintar(g,id){
 g.textBaseline='middle';g.textAlign='center'
 if(id==='plaza'){
  g.fillStyle='#34271f';g.shadowColor='#32200ca0';g.shadowBlur=4;g.shadowOffsetY=3
  // Composición escalonada con inicial capitular y rombo calado.
  g.save();g.translate(126,64);g.scale(1.62,1);g.rotate(Math.PI/4)
  g.strokeStyle='#382a20';g.lineWidth=6;g.strokeRect(-28,-28,56,56)
  for(const x of [-11,11])for(const y of [-11,11]){
   g.beginPath();g.arc(x,y,7.3,0,PI*2);g.stroke()
  }
  g.restore()
  g.scale(2.14,1);g.font='bold 140px Georgia,serif';g.fillText('P',122,74)
  g.font='800 40px Arial,sans-serif';g.fillText('L A Z A   D E L',293,30,249)
  g.font='bold 86px Georgia,serif';g.fillText('ARQUE',297,89,301)
 }else if(id==='celosia'||id==='faroles'){
  // El mismo motivo perforado se repite a escala más pequeña en los pilares.
  const p=id==='faroles'
  g.fillStyle=p?'#eac456':'#52514d';g.fillRect(0,0,1024,128)
  const w=1024/(p?5:26),h=128/12
  for(let y=0;y<12;y++)for(let i=0;i<1024/w;i++){
   const u=w*(i+.5),v=(y+.5)*h
   g.fillStyle=p?'#322b21':'#222221';g.fillRect(u-w*.47,v-h*.47,w*.94,h*.94)
   g.fillStyle=p?'#ffeb80':(sin(i*15+y*7)>.23?'#88847d':'#65625d')
   for(let a of [-1,1])for(let b of [-1,1]){
    g.beginPath();g.ellipse(u+a*w*.206,v+b*h*.203,w*.152,h*.153,0,0,PI*2);g.fill()
   }
  }
 }else if(id==='GYM'){
  g.fillStyle='#fffbed';g.font='bold 50px Arial';g.fillText('SPINNING',328,39);g.fillText('C E N T E R',328,92)
  g.fillStyle='#ffc228';g.font='900 112px Arial';g.fillText('GYM',710,70)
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
 [119,-15.9],[90.4,-15.9],[90.4,-3.12],[119.5,-3.12],[119.5,1.23],[155.5,1.23],[155.14,-51.76],[73,-52.2],[73,-58.2],[18.34,-58.2],[18.34,-53],[-12.97,-53]]]
function rect(x,z,w,l){zonas.push([[x-w,z-l],[x+w,z-l],[x+w,z+l],[x-w,z+l]])}
for(const [x,z] of coches)rect(x,z,.9,2.1)
for(const x of [51,60,69,78,93,102,111])for(const z of [-20,-33])rect(x,z,.51,.51)
for(let i=0;i<16;i++)if(i!==8)rect((columnas[i]+columnas[i+1])*.5,frente(i)+.68,(columnas[i+1]-columnas[i])*.5,.65)
function camara(u,v,U,V){
 const [x,z]=punto(u,v),[X,Z]=punto(U,V)
 return {x,z,a:atan2(X-x,z-Z)}
}
export const plazaParque=[
 {id:'plaza-del-parque',n:'Plaza del Parque',dir:'Calle 99 #53-40 · Frente a Mallplaza',alias:'Centro comercial Plaza del Parque Buenavista',...camara(94,32.8,83,-3),elevacion:-.114,
  radio:185,ocultar:[[-2895.5,-1683.9]],solidos:zonas.map(p=>new Float32Array(p.flatMap(q=>punto(...q)))),alto:13.4,dibujar:plaza},
 {id:'plaza-galeria',n:'Plaza del Parque · Galería',dir:'Plazoleta interior · Calle 99 #53-40',...camara(84,-18.5,58,-30),elevacion:-.097}
]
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
 B(45.68,2.2,-55.1,54.7,16.3,6.2,marfil)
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
  P(x,8.229,z+.246,w-.65,4.27,'celosia')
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
  if(locales[i])P(x,5.317,z+.244,w*.915,1.005,locales[i])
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
 P(85.55,11.98,-.895,13.28,2.91,'plaza')
 P(75.86,8.18,-2.761,8.85,1.76,'GYM')
 P(95.28,8.17,-2.761,8.97,2.22,'Playground')
 P(66.1,8.18,-2.76,8.7,2.39,'Zamba')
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
  for(let i=0;i<6;i++)B(85.55+s*2.62,5.213,-3.8-2.09*i,.259,.081,.259,0xffebbf)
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
    B(x+s*.935,1.18,z,.4,.54,.496,i%2?0xa74724:0x45362b)
    B(x+s*1.161,1.647,z,.074,.624,.518,i%2?0xc65b27:0x45362b)
   }
  }
 }
 // Coordenadas de cada vehículo relativas al terreno en el centro de la plaza.
 for(const [u,v,i] of coches){
  d.orientar(...punto(u,v),A+(i%3===0?PI:0))
  const alto=i%3===1?.205:0,c=[0xe6e5dc,0x27262a,0xbec1c4,0xf9f7ec,0xb72222,0x1e2b39,0x665447][i%7]
  caja(0,.622,0,1.825,.712,4.286,c)
  caja(0,1.108+alto/2,-.137,1.691,.623+alto,2.466,0x23303a)
  caja(0,1.435+alto,-.185,1.633,.085,2.344,c)
  caja(0,.399,0,1.847,.131,4.38,0x272727)
  for(let s of [-1,1]){
   caja(0,.512,s*2.203,.41,.198,.028,0xe7b932)
   caja(0,.751,s*2.15,.86,.198,.019,0x171917)
   caja(s*.843,1.218+alto/2,0,.041,.48+alto,.112,oscuro)
   caja(s*.984,1.07,.839,.222,.153,.155,c)
   for(let j of [-1,1]){
    caja(.649*s,.747,j*2.162,.439,.174,.059,j<0?0xaa1415:0xede9d8)
    viga(.799*s,.332,1.348*j,.964*s,.332,1.348*j,.321,0x1b1a1c)
    viga(.965*s,.332,1.348*j,.984*s,.332,1.348*j,.19,0x979999)
    viga(.814*s,1.442+alto,1.119*j-.125,.847*s,.94,1.429*j-.125,.062,c)
   }
  }
  caja(1.34,.057,.012,.081,.034,4.64,0xe6bd59)
 }
}
