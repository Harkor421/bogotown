// Torres del Atlántico. La torre norte incluye Crowne Plaza. El conjunto
// está en un predio distinto al de Plaza del Parque. Ver TORRES_PLAZA.md.
import {cota} from './terreno.js'
const {atan2,hypot,sin,cos,PI}=Math
function frente(x,z,X,Z){
 return {x:(x+X)/2,z:(z+Z)/2,a:atan2(z-Z,X-x),w:hypot(X-x,Z-z)}
}
const sur=frente(-3037.4,-1775.8,-3026.7,-1796.3)
const norte=frente(-3017.9,-1806.2,-2995.1,-1810.4)
const puerta=frente(-3026.7,-1796.3,-3017.9,-1806.2)
const trasera=frente(-3027.4,-1856.4,-3072.4,-1819.8)
const punto=(f,x,z)=>[f.x+cos(f.a)*x+sin(f.a)*z,f.z-sin(f.a)*x+cos(f.a)*z]
const yeso=0xf0efec,gris=0x979fa1,piedraClara=0xd8cfbc,blanco=0xf7f7ef,marfil=0xe8e6dc,acero=0xadbcc3,beton=0x828384,
 grafito=0x293239,noche=0x122336,pizarra=0x344657,bronce=0x8b715d,
 madera=0x6a4834,oro=0xe6bc73,agua=0x2dc1cb,anil=0x2b47ad,
 azul=0x1c4463,cristal=0x36799a,reflejo=0x508cab
const bandas=[
 [0x194568,0x1e567b,0x28638c,0x235982,0x23658b,0x235778],
 [0x29638a,0x3578a8,0x397aa5,0x4181a8,0x34739d,0x35769d],
 [0x4c849d,0x5c93b0,0x619aba,0x5794b5,0x548da7,0x5c98b9]
]
function rotulo(g,id){
 const hotel=id==='nombre-hotel-crowne'
 g.textAlign='center'
 g.textBaseline='middle'
 g.fillStyle='#fff9e9'
 if(hotel){
  g.font='bold 93px Georgia,serif'
  g.fillText('CROWNE PLAZA',512,65,974)
 }else{
  g.font='600 38px system-ui'
  g.fillText('T O R R E S   D E L',512,29,567)
  g.font='bold 81px system-ui'
  g.fillText('A T L Á N T I C O',512,87,984)
 }
}
function complejo(d){
 const H=cota(puerta.x,puerta.z)+1.03
 // La explanada frente a la 57 queda más baja que el paseo central.
 // Se mantiene un datum para todas las aristas de un mismo volumen.
 let y=0
 function orientar(f,x=0,z=0,a=0){
  const [u,v]=punto(f,x,z)
  d.orientar(u,v,f.a+a)
  y=H-cota(u,v)
 }
 function caja(x,Y,z,w,h,p,c,a=0){d.caja(x,y+Y,z,w,h,p,a,c)}
 function viga(x,Y,z,u,V,w,r,c){d.viga(x,y+Y,z,u,y+V,w,r,c)}
 function tubo(x,Y,z,h,r,c){d.tronco(x,y+Y+h/2,z,r,r,h,c)}
 function maceta(x,Y,z,r){
  if(!d.detalle)return
  tubo(x,Y,z,r*1.31,r,marfil)
  tubo(x,Y+r*1.29,z,.058,.93*r,0x473d35)
  for(let j=0;j<5;j++){
   const u=x+.54*r*cos(j*1.28),v=z+.54*r*sin(j*1.28)
   d.esfera(u,y+Y+r*1.93,v,r*.62,r*(.84+j%2*.39),r*.57,j%2?0x74a447:0x477437)
  }
 }
 function vidrio(x,b,z,w,h,n){
  caja(x,b+h/2,z,w,h,.18,pizarra)
  if(!d.detalle){caja(x,b+h/2,z+.1,w-.16,h-.14,.09,cristal);return}
  const a=w/n
  for(let j=0;j<n;j++){
   const u=x-w*.5+a*(j+.5)
   caja(u,b+h/2,z+.09,a-.085,h-.13,.066,[azul,cristal,reflejo,cristal][j%4])
  }
  caja(x,b+.76*h,z+.133,w,.079,.067,acero)
 }
 // Los niveles públicos tienen grandes paños sin la retícula de las plantas altas.
 function escaparate(w,z){
  vidrio(0,.09,z,w-.29,3.61,8)
  vidrio(0,4.28,z,w-.29,3.93,10)
  for(const a of [-1,1])caja(a*w*.48,4.04,z+.18,.44,8.42,.59,blanco)
  for(const h of [3.96,8.58])caja(0,h,z+.27,w+.13,.61,1.06,blanco)
  if(!d.detalle)return
  for(let j=0;j<5;j++)caja((j-2)*w*.176,3.635,z+.47,.38,.067,.21,0xffdda1)
 }
 function cortina(w,z,semilla,corto,exterior){
  const n=corto?10:20,pasos=15,bajo=8.87,alto=60.62,dy=(alto-bajo)/pasos,dx=w/n
  // Los montantes son continuos. Una fila de paneles queda por delante
  // del vidrio de cada planta, con una faja opaca de antepecho.
  caja(0,34.73,z,w,alto-bajo,.32,noche)
  for(let j=0;j<pasos;j++){
   const y=bajo+j*dy
   const colores=bandas[j<5?0:j<11?1:2]
   if(!d.detalle){
    caja(0,y+dy*.51,z+.166,w-.09,dy-.112,.077,colores[(j+semilla)%6])
    continue
   }
   for(let i=0;i<n;i++){
    const q=(i*19+j*7+semilla*17)%91
    const x=(i+.5)*dx-w*.5
    const tono=q===12&&j<7?0x6995a9:colores[(i*7+(j>>1)+semilla*3)%6]
    caja(x,y+dy*.56,z+.173,dx-.048,dy*.855,.087,tono)
   }
   caja(0,y+.228,z+.169,w-.046,.411,.061,colores[0])
  }
  if(d.detalle)for(let i=0;i<=n;i++){
   const x=i*dx-w*.5
   caja(x,34.72,z+.21,.042,51.8,.061,pizarra)
  }
  // Remate de vidrio por encima de la terraza y pantalla de lamas alta.
  caja(0,61.19,z+.038,w,1.2,.23,azul)
  if(d.detalle)for(let j=0;j<n;j++)caja((j+.5)*dx-w*.5,61.14,z+.163,dx-.079,1.12,.06,reflejo)
  if(corto){
   caja(0,51.59,z+.27,7.91,8.81,.26,acero)
   caja(0,51.59,z+.41,7.5,8.38,.24,grafito)
   if(d.detalle)for(let j=0;j<26;j++)caja(0,47.65+j*.317,z+.56,7.43,.063,.16,0x4b545b)
  }
  if(!exterior)return
  // Los cuerpos proyectados sobre los costados largos se ven desde la
  // calle 99A y la 55. En el hotel los acentúan franjas de azul intenso.
  const hotel=semilla===2,c=hotel?anil:acero
  caja(0,27.31,z+.49,35.78,36.87,.61,marfil)
  caja(0,27.15,z+.856,34.73,35.61,.39,grafito)
  for(let j=0;j<10;j++){
   const y=9.33+j*3.45
   caja(0,y+1.71,z+1.04,34.59,3.28,.21,j%2?azul:0x244d65)
   caja(0,y,z+1.22,34.81,.31,.46,noche)
   caja(0,y+.055,z+1.46,34.77,.111,.08,c)
  }
  caja(0,44.53,z+1.04,35.63,.73,1.12,blanco)
  caja(0,43.95,z+1.36,34.84,.17,.29,c)
  if(hotel)d.panel(0,y+57.41,z+.39,0,16.8,2.1,'nombre-hotel-crowne',rotulo)
 }
 function torre(f,hotel){
  const w=f.w,p=hotel?51.08:51.41
  orientar(f)
  caja(0,-2.06,-p/2,w,21.62,p,grafito)
  caja(0,34.55,-p/2,w-.26,51.74,p-.3,azul)
  // Frentes cortos al paseo central y a la transversal.
  escaparate(w,.04)
  cortina(w,0,hotel?1:0,true,false)
  orientar(f,0,-p,PI)
  cortina(w,0,4,false,false)
  vidrio(0,.09,.06,w-.49,7.96,8)
  caja(0,8.37,.14,w,.69,.58,blanco)
  // La planta de garaje asoma a la vía trasera por el desnivel.
  for(let j=0;j<3;j++){
   const h=-1.53-j*3.24
   caja(0,h,.073,w-.6,2.9,.23,noche)
   caja(0,h+1.28,.179,w,.52,.61,beton)
   if(d.detalle)for(let k=0;k<7;k++)caja(0,h-1.09+k*.298,.268,w-.56,.074,.25,acero)
  }
  for(const s of [-1,1]){
   orientar(f,s*w/2,-p/2,s*PI/2)
   const exterior=hotel?s===1:s===-1
   cortina(p,.018,hotel?2:3,false,exterior)
   for(let j=0;j<2;j++){
    const x=(j-.5)*p/2
    vidrio(x,.069,.017,p/2-.26,3.52,8)
    vidrio(x,4.21,.017,p/2-.26,3.92,8)
   }
   for(const h of [3.92,8.51])caja(0,h,.11,p+.17,.59,.78,blanco)
   for(let j=0;j<6;j++)caja((j-2.5)*p/6,4.11,.16,.47,8.67,.38,yeso)
   for(let j=0;j<3;j++){
    const h=-1.52-j*3.28
    caja(0,h,.066,p-.27,2.77,.15,0x424c55)
    caja(0,h+1.21,.18,p,.49,.52,gris)
    if(d.detalle)for(let k=0;k<5;k++)caja(0,h-1.02+k*.416,.175,p-.31,.086,.093,beton)
   }
  }
  orientar(f)
  caja(0,60.47,-p/2,w-.27,.42,p-.34,acero)
  caja(-1.29,61.76,-p/2,11.76,2.51,p*.53,pizarra)
  if(!d.detalle)return
  for(let j=0;j<4;j++){
   caja(-1.3,63.23,-16.92-j*4.48,7.26,.54,3.37,gris)
   for(const s of [-1,1])tubo(-1.3+1.96*s,63.52,-16.92-j*4.48,.17,1.27,grafito)
  }
  // Jardín de cubierta de la torre norte, visible desde el aire.
  if(hotel){
   caja(7.61,60.78,-25,5.58,.36,27.08,marfil)
   caja(7.61,61.01,-25,4.93,.16,26.72,agua)
   for(let j=0;j<6;j++)caja(7.61,61.106,-15-j*4.06,4.79,.021,.032,0x9be6dc)
   for(let j=0;j<3;j++){
    const x=1.3,z=-16.63-j*7.47
    caja(x,64.2,z,6.51,.31,6.49,madera)
    for(let k=0;k<9;k++)caja(x,64.39,z-2.91+k*.72,6.62,.13,.18,bronce)
    for(const s of [-1,1])tubo(4.2,60.72,z+s*2.97,3.49,.091,madera)
   }
  }
 }
 torre(sur,false)
 torre(norte,true)
 // Los dos testeros se abren en abanico hacia el paseo. El vestíbulo
 // coincide con el espacio entre las aristas interiores de los edificios.
 orientar(puerta)
 const vano=puerta.w
 caja(0,2.1,-4.1,vano+.11,16.08,8.57,grafito)
 caja(0,-1.62,4.22,17.91,3.49,8.79,0xc5c3b8)
 caja(0,.147,4.26,17.91,.09,8.81,marfil)
 for(let j=0;j<6;j++){
  const k=9.22+j*.58
  caja(k,-1.22,6.46,.591,2.75-j*.32,4.39,marfil)
 }
 vidrio(0,.24,.23,vano-.13,3.85,6)
 vidrio(0,4.09,.24,vano-.13,6.62,6)
 // Un tablero de bronce oscuro se adelanta a las vitrinas.
 caja(0,7.29,.76,11.31,6.59,1.19,0x544c4c)
 if(d.detalle){
  for(let j=0;j<24;j++)caja(0,4.19+j*.266,1.365,11.32,.017,.04,bronce)
  for(const s of [-1,1]){
   for(let j=0;j<3;j++){
    const x=s*(.2+j*.312)
    viga(x,9.97-j*.18,1.42,x,8.73-j*.18,1.42,.089,marfil)
    viga(x,8.73-j*.18,1.42,x+s*.29,8.24-j*.18,1.42,.089,marfil)
   }
   caja(3.74*s,2.09,.55,.13,3.93,.83,blanco)
   tubo(1.17*s,.28,.63,3.89,.072,acero)
   tubo(.197*s,1.08,.81,1.04,.033,acero)
  }
 }
 d.panel(0,y+6.29,1.4,0,8.37,1.56,'nombre-torres-atlantico',rotulo)
 // Marco continuo con intradós blanco y techo ligeramente adelantado.
 for(const s of [-1,1]){
  caja(s*12.97,5.87,4.29,1.32,13.61,3.05,blanco)
  caja(s*12.97,5.93,2.54,1.09,13.19,1.37,marfil)
  caja(s*9.97,3.96,1.25,6.64,.55,1.53,blanco)
  caja(s*10.03,10.09,1.15,7.81,.52,1.57,blanco)
 }
 caja(0,12.14,3.03,27.28,1.62,5.58,blanco)
 caja(0,11.32,2.94,24.62,.14,5.17,marfil)
 caja(0,3.97,1.04,13.63,.39,2.03,blanco)
 if(d.detalle){
  for(let j=0;j<15;j++)tubo((j-7)*1.51,11.18,4.33,.079,.106,0xffebba)
  for(let j=0;j<10;j++)caja((j-4.5)*1.64,.196,4.79,.028,.021,7.51,gris)
  for(const s of [-1,1]){
   maceta(4.07*s,.2,2.17,.67)
   maceta(7.87*s,.2,6.54,.59)
   for(const x of [2.52,5.43,6.61]){
    tubo(s*x,.2,7.92,.88,.067,acero)
    tubo(s*x,.98,7.92,.057,.076,0xf8e7b9)
   }
  }
  // Dos carros portaequipajes, cada uno con una plataforma y arco.
  for(let j=0;j<2;j++){
   const u=4.98+j*1.09,v=3.04+j*.48
   caja(u,.43,v,.93,.124,.65,0x893943)
   for(const s of [-1,1]){
    tubo(u+s*.413,.48,v,1.28,.025,oro)
    viga(u+s*.413,1.76,v,u+s*.19,1.98,v,.028,oro)
    for(const z of [-.21,.21])viga(u+s*.34,.318,v+z-.042,u+s*.34,.318,v+z+.042,.119,grafito)
   }
   viga(u-.21,1.98,v,u+.21,1.98,v,.028,oro)
   if(!j){
    caja(u-.173,.86,v,.43,.72,.35,0x865536)
    caja(u+.19,.79,v,.27,.58,.4,azul)
    tubo(u-.173,1.2,v,.146,.023,grafito)
   }
  }
 }
 // Por el costado de la 57 la calle queda a una cota inferior.
 // Volumen de acceso en la planta baja y marquesina del descenso.
 orientar(trasera)
 caja(0,-4.37,-5.18,24.68,12.17,9.05,beton)
 vidrio(0,-8.6,-.57,23.83,4.91,9)
 vidrio(0,-3.27,-.57,23.83,4.47,10)
 caja(0,-3.52,-.37,24.71,.49,.92,blanco)
 caja(0,1.49,-.39,24.85,.56,.91,blanco)
 for(const s of [-1,1])caja(11.92*s,-4.14,-.19,.92,12.19,1.72,marfil)
 caja(0,-4.22,3.97,17.21,.48,9.34,blanco)
 caja(0,-4.556,3.97,16.76,.22,9.34,marfil)
 for(const s of [-1,1]){
  tubo(s*7.64,-11.9,7.88,7.58,.245,blanco)
  caja(s*7.64,-4.46,8.01,1.16,.45,1.19,marfil)
 }
 caja(0,-10.37,2.32,19.85,3.1,5.67,piedraClara)
 for(let j=0;j<6;j++)caja(0,-10.85-j*.09,5.34+j*.36,15.17,4.1-j*.18,.38,marfil)
 d.panel(0,y-2.33,-.39,0,6.8,.87,'nombre-hotel-crowne',rotulo)
 vidrio(0,-8.79,-.31,5.96,3.97,4)
 if(d.detalle){
  for(let j=0;j<8;j++)for(const s of [-1,1])tubo(s*4.67,-4.727,.08+j*1.13,.061,.113,0xffe6b3)
  for(const s of [-1,1]){
   maceta(s*4.24,-8.81,.98,.61)
   tubo(s*2.98,-8.89,-.017,4.21,.061,acero)
  }
 }
 if(d.detalle){
  // Mástiles junto al ingreso peatonal. La cota de cada árbol sigue la
  // pendiente del paseo, con el centro del acceso libre.
  orientar(puerta)
  for(const [i,color] of [0x9c375b,0xf0c636,0x98c6df].entries()){
   const u=-8.14+i*1.17
   tubo(u,.12,5.86,9.66,.037,acero)
   caja(u+.39,8.45,5.86,.77,2.41,.054,color)
   if(i===1){
    caja(u+.39,8.14,5.9,.77,.61,.055,anil)
    caja(u+.39,7.54,5.9,.77,.61,.055,0xb63534)
   }
  }
  for(const [u,v,h] of [[-24.37,9,7.93],[-19.21,8.2,7.13],[-16.35,7.95,6.08],[17.37,12.13,5.92],[22.17,15.91,6.49]]){
   d.orientar(...punto(puerta,u,v),puerta.a)
   d.arbol(0,0,h,'palma')
  }
 }
 d.orientar()
}
// Acceso a pie en el extremo de la pasarela OSM 1089117289, mirando al
// portal común y con las dos torres a ambos lados.
const x=-2957,z=-1790.3
const contorno=new Float32Array([
 ...punto(puerta,-puerta.w/2,0),...punto(puerta,puerta.w/2,0),
 ...punto(puerta,puerta.w/2,-8.3),...punto(puerta,-puerta.w/2,-8.3)
])
export const torresPlaza=[{
 id:'torres-atlantico',n:'Torres del Atlántico · Crowne Plaza',dir:'Carrera 57 #99A-65',
 x,z,a:atan2(-3019-x,z+1805),elevacion:-.436,
 dibujar:complejo,ocultar:[[-3054.9,-1797.8],[-3011.3,-1833.4]],huella:contorno,alto:13
}]
