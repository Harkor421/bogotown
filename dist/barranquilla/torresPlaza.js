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
 const hotel=id==='nombre-hotel-crowne',esquina=id==='nombre-hotel-esquina'
 g.textAlign='center'
 g.textBaseline='middle'
 g.fillStyle='#fff9e9'
 if(esquina){
  g.fillStyle='#71233c'
  g.font='bold 87px Georgia,serif'
  g.fillText('CROWNE PLAZA',512,49,991)
  g.font='600 28px system-ui'
  g.fillText('B A R R A N Q U I L L A',512,106,773)
 }else if(hotel){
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
 function cortina(w,z,semilla,corto,exterior,corte=0){
  const n=corto?10:20,pasos=15,bajo=8.87,alto=60.62,dy=(alto-bajo)/pasos,dx=w/n
  // Los montantes son continuos. Una fila de paneles queda por delante
  // del vidrio de cada planta, con una faja opaca de antepecho.
  // Cinco bandas menos sobre la piscina. En cada lateral se retiran
  // seis paños de la parte alta. La torre sur conserva sus veinte.
  const ultima=corte===2?10:pasos,desfase=corte&&corte!==2?3*dx*corte:0
  const ancho=w-2*Math.abs(desfase)
  caja(0,bajo+5*dy,z,w,10*dy,.32,noche)
  if(ultima===pasos)caja(-desfase,bajo+12.5*dy,z,ancho,5*dy,.32,noche)
  for(let j=0;j<ultima;j++){
   const centro=j<10?0:-desfase,largo=j<10?w:ancho
   const y=bajo+j*dy
   const colores=bandas[j<5?0:j<11?1:2]
   if(!d.detalle){
    caja(centro,y+dy*.51,z+.166,largo-.09,dy-.112,.077,colores[(j+semilla)%6])
    continue
   }
   for(let i=0;i<n;i++){
    if(j>=10&&(desfase>0&&i>=n-6||desfase<0&&i<6))continue
    const q=(i*19+j*7+semilla*17)%91
    const x=(i+.5)*dx-w*.5
    const tono=q===12&&j<7?0x6995a9:colores[(i*7+(j>>1)+semilla*3)%6]
    caja(x,y+dy*.56,z+.173,dx-.048,dy*.855,.087,tono)
   }
   caja(centro,y+.228,z+.169,largo-.046,.411,.061,colores[0])
  }
  if(d.detalle)for(let i=0;i<=n;i++){
   const x=i*dx-w*.5
   const h=dy*(ultima===10||desfase>0&&i>n-6||desfase<0&&i<6?10:15)
   caja(x,bajo+h/2,z+.21,.042,h,.061,pizarra)
  }
  // Remate de vidrio por encima de la terraza y pantalla de lamas alta.
  if(ultima===10)return
  caja(-desfase,61.19,z+.038,ancho,1.2,.23,azul)
  if(d.detalle)for(let j=0;j<(desfase?n-6:n);j++)caja((j+.5)*dx-ancho*.5-desfase,61.14,z+.163,dx-.079,1.12,.06,reflejo)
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
  const cima=hotel?0.7*p:p
  caja(0,26,-p/2,w-.26,34.74,p-.3,azul)
  caja(0,51.9,-cima/2,w-.26,17.06,cima-.3,azul)
  // Frentes cortos al paseo central y a la transversal.
  escaparate(w,.04)
  if(hotel)d.panel(7.41,y+6.29,.347,0,5.19,1.26,'nombre-hotel-esquina',rotulo)
  cortina(w,0,hotel?1:0,true,false)
  orientar(f,0,-p,PI)
  cortina(w,0,4,false,false,hotel?2:0)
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
   cortina(p,.018,hotel?2:3,false,exterior,hotel?s:0)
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
  caja(0,60.47,-cima/2,w-.27,.42,cima-.34,acero)
  caja(-1.29,61.76,-cima/2,11.76,2.51,cima*.53,pizarra)
  if(hotel)terraza(w,p,cima)
  const inicio=cima/2-6.72
  if(!d.detalle)return
  for(let j=0;j<4;j++){
   caja(-1.3,63.23,-inicio-j*4.48,7.26,.54,3.37,gris)
   for(const s of [-1,1])tubo(-1.3+1.96*s,63.52,-inicio-j*4.48,.17,1.27,grafito)
  }
 }
 // La foto aérea de la 57 mira en la dirección de -X local.
 // El testero de Palm Avenue queda tras el extremo opuesto, +X.
 function terraza(w,p,cima){
  const piso=43.61,centro=-(p+cima)/2
  caja(0,piso-.154,centro,w,.308,p-cima,piedraClara)
  caja(0,46.21,-cima,w,5.79,.36,marfil)
  caja(0,48.98,-cima-.07,w,.68,1.27,blanco)
  caja(.66,46.48,-cima-.214,16.09,4.22,.121,azul)
  caja(0,55.36,-cima,w,12.87,.26,cristal)
  caja(-.48,49.1,-cima-1.08,13.97,.483,2.19,marfil)
  caja(-.48,55.62,-cima-1.059,13.61,12.54,2.115,0x786e61)
  // Celosía metálica y bandas de vidrio a lado y lado.
  for(let j=0;j<(d.detalle?65:18);j++){
   const paso=12.47/(d.detalle?65:18)
   const h=49.34+paso*(j+.5)
   caja(-.48,h,-cima-2.168,13.63,paso*.527,.204,0xd2c0a4)
   for(const s of [-1,1])caja(-.48+s*6.851,h,-cima-1.196,.179,paso*.527,2.141,0xb6a993)
  }
  // El rebosadero mira a la carrera 57. En el costado interior el
  // muro intercala piedra calada y paños transparentes.
  const x=.89,z=-47.21,an=15.64,f=4.54,Y=piso+.756
  caja(x,piso+.31,z,an+.37,.631,f+.35,marfil)
  caja(x,Y-.068,z,an,.136,f,agua)
  for(const s of [-1,1]){
   caja(x+s*(an/2+.081),Y-.081,z,.156,.159,f+.331,piedraClara)
   caja(s*(w/2-.19),piso+.106,centro,.14,.19,p-cima,acero)
  }
  caja(x,Y-.081,z-f/2-.082,an,.159,.157,piedraClara)
  caja(x,piso+.298,-44.878,an,.64,.244,0x177d87)
  for(const u of [-5.57,-1.28,3.01,7.3])caja(u,piso+.383,-44.79,2.39,.792,.471,0xb1835b)
  caja(0,piso+.12,-50.942,w,.283,.218,acero)
  for(const u of [-2.85,4.03]){
   // Dos pérgolas independientes, con plantas trepadoras en los pilares.
   caja(u,piso+3.57,-41.39,5.61,.47,5.18,madera)
   caja(u,piso+3.864,-41.39,5.77,.15,5.32,marfil)
   for(const s of [-1,1])for(const r of [-1,1]){
    const X=u+s*2.398,Z=-41.39+r*2.11
    caja(X,piso+1.72,Z,.147,3.44,.147,madera)
    if(d.detalle)for(let j=0;j<6;j++){
     const t=j*2.04
     d.esfera(X+.084*sin(t),y+piso+.38+j*.535,Z+.084*cos(t),.164,.371,.164,j%2?0x487331:0x789f42)
    }
   }
   if(!d.detalle)continue
   // Tiras cálidas en cada lado del borde inferior.
   for(const s of [-1,1]){
    caja(u,piso+3.322,-41.39+s*2.491,5.45,.037,.146,0xffdb9a)
    caja(u+s*2.657,piso+3.329,-41.39,.147,.039,4.895,0xffdb9a)
    for(const r of [-1,1])tubo(u+s*2.143,piso+3.29,-41.39+r*2.109,.059,.109,0xffedb9)
   }
   for(let j=0;j<10;j++)caja(u-2.55+j*.566,piso+3.98,-41.39,.129,.093,5.25,bronce)
   for(let j=0;j<3;j++){
    caja(u,piso+3.386+j*.128,-43.99,5.6,.058,.124,bronce)
    for(const s of [-1,1])caja(u+s*2.83,piso+3.386+j*.128,-41.39,.113,.058,5.17,bronce)
   }
  }
  if(!d.detalle)return
  // Un único plano recibe el material animado de agua. Las juntas
  // se pintan aquí para no dibujar cada tesela como una pieza.
  d.losa(x,y+Y+.009,z,an,f,(g,W,H)=>{
   g.fillStyle='#12859e'
   g.fillRect(0,0,W,H)
   g.fillStyle='#20a2b9'
   for(let i=0;i<W;i+=18)g.fillRect(i,0,1,H)
   for(let i=0;i<H;i+=18)g.fillRect(0,i,W,1)
   g.fillStyle='#38adbd'
   for(const v of [3,H-7])g.fillRect(0,v,W,4)
  },true)
  for(let j=0;j<6;j++)caja(-7.35+3.204*j,46.49,-cima-.34,.089,4.21,.171,marfil)
  for(const s of [-1,1]){
   for(let j=0;j<8;j++)caja(s*9.3,49.476+j*1.62,-cima-.157,4.06,.071,.05,reflejo)
   caja(s*9.3,55.393,-cima-.159,.077,12.37,.046,pizarra)
   d.cristalClaro(s*(w/2-.195),y+piso+.83,centro,.039,1.42,p-cima,0x94bcc9)
   caja(s*(w/2-.195),piso+1.564,centro,.07,.054,p-cima,acero)
   for(let j=0;j<9;j++)caja(s*(w/2-.195),piso+.736,-50.919+j*1.842,.039,1.421,.052,acero)
  }
  d.cristalClaro(0,y+piso+.86,-50.934,w-.348,1.409,.047,0x94bcc9)
  caja(0,piso+1.565,-50.934,w-.316,.057,.068,acero)
  for(let j=0;j<14;j++){
   const X=(j-6.5)*1.56
   caja(X+.78,piso+.728,-50.934,.05,1.427,.059,acero)
   caja(X,piso+.239,-50.46,1.359,.476,.514,pizarra)
   for(let k=0;k<3;k++)d.mata(X+(k-1)*.417,y+piso+.422,-50.46,.589,k*.519,0x829449)
  }
  for(let j=0;j<7;j++){
   const Z=-50.126+j*1.503
   caja(10.746,piso+.302,Z,.492,.606,1.303,gris)
   for(const s of [-1,1])d.mata(10.746,y+piso+.577,Z+s*.332,.595,j*1.044,0xa2b64f)
  }
  for(const u of [-5.57,-1.28,3.01,7.3]){
   caja(u,piso+.824,-44.79,2.479,.072,.535,piedraClara)
   for(let j=0;j<4;j++)caja(u+(j-1.5)*.541,piso+.394,-44.546,.115,.497,.031,0xffdfa1)
  }
  // Escalera en acero y cinco asoleadoras en el extremo de la torre.
  for(const s of [-1,1]){
   const Z=z+s*.31
   viga(-7.23,piso+.06,Z,-7.23,Y+.418,Z,.034,acero)
   viga(-7.23,Y+.418,Z,-7.12,Y+.502,Z,.034,acero)
   viga(-7.12,Y+.502,Z,-6.765,Y+.502,Z,.034,acero)
   viga(-6.765,Y+.502,Z,-6.606,Y+.386,Z,.034,acero)
   viga(-6.606,Y+.386,Z,-6.606,Y-.073,Z,.034,acero)
  }
  for(let j=0;j<5;j++){
   const Z=-49.06+1.069*j
   caja(-8.993,piso+.351,Z,1.476,.121,.716,blanco)
   for(const s of [-1,1]){
    tubo(-8.429,piso+.014,Z+s*.295,.304,.023,acero)
    viga(-8.282,piso+.298,Z+s*.324,-9.66,piso+.298,Z+s*.324,.025,acero)
    viga(-9.684,piso+.301,Z+s*.324,-10.09,piso+.042,Z+s*.324,.027,acero)
   }
   for(let k=0;k<4;k++)viga(-9.685,piso+.398,Z+(k-1.5)*.167,-10.174,piso+.943,Z+(k-1.5)*.167,.108,blanco)
  }
  for(let j=0;j<38;j++){
   const u=(j-18.5)*.554
   caja(u,piso+.004,-41.98,.547,.019,5.873,j%3===0?0x896444:0x997353)
  }
  for(const u of [-6.21,-3.91,-1.63,.66,2.96,5.26,7.56]){
   caja(u,46.663,-cima-.302,2.102,3.974,.084,0x274b61)
   caja(u,47.978,-cima-.381,2.201,.092,.079,acero)
   caja(u,45.068,-cima-.39,2.201,.11,.08,piedraClara)
  }
  // Barra, sillas y mesas al abrigo de las pérgolas.
  caja(4.017,piso+.569,-41.26,3.9,1.138,1.21,bronce)
  caja(4.017,piso+1.172,-41.26,4.083,.082,1.366,piedraClara)
  for(let j=0;j<5;j++){
   const u=2.414+j*.797
   tubo(u,piso,-42.429,.731,.053,acero)
   tubo(u,piso+.684,-42.429,.133,.265,grafito)
  }
  for(const u of [-4.15,-1.45]){
   tubo(u,piso,-41.22,.76,.068,bronce)
   tubo(u,piso+.722,-41.22,.064,.569,marfil)
   for(const s of [-1,1]){
    caja(u,piso+.239,-41.22+s*.893,.66,.48,.609,madera)
    caja(u,piso+.474,-41.22+s*.893,.668,.076,.609,marfil)
    caja(u,piso+.682,-41.22+s*1.179,.661,.516,.068,madera)
   }
  }
  for(const u of [-6.61,.65,8.19])maceta(u,piso,-42.714,.365)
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
  // Reloj exento junto al jardín del costado oriental.
  const [rx,rz]=punto(norte,13.91,1.78)
  d.orientar(rx,rz,norte.a)
  y=0
  tubo(0,-.48,0,4.74,.082,acero)
  tubo(0,-.17,0,.32,.212,pizarra)
  viga(0,4.86,-.148,0,4.86,.068,.686,pizarra)
  viga(0,4.86,.069,0,4.86,.117,.64,marfil)
  for(let j=0;j<12;j++){
   const a=j*PI/6
   viga(.501*sin(a),4.86+.501*cos(a),.131,.59*sin(a),4.86+.59*cos(a),.131,.022,noche)
  }
  viga(0,4.86,.164,-.11,5.18,.164,.034,noche)
  viga(0,4.86,.165,.236,4.451,.165,.027,noche)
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
 x,z,radio:148,a:atan2(-3019-x,z+1805),elevacion:-.436,
 perspectivas:[
  {vista:'terraza',nombre:'Terraza de la 57',origen:[puerta.x,puerta.z],
   ojo:[-2981.64,56.25,-1861.59],rumbo:-1.826,inclinacion:.31,campo:42,encuadre:.426},
  {vista:'piscina',nombre:'Piscina hacia Palm Avenue',origen:[puerta.x,puerta.z],
   ojo:[-3023.10,46.31,-1854.59],rumbo:1.734,inclinacion:.049,campo:54,encuadre:.533}
 ],
 dibujar:complejo,ocultar:[[-3054.9,-1797.8],[-3011.3,-1833.4]],huella:contorno,alto:13
}]
