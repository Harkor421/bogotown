// Fundanat. Comedor visto en sentidos opuestos (fotos 2 y 4 en
// Atrápalo), con remate de la escalera según la foto 3. Cotas estimadas.
const {sin,cos,PI}=Math
const hueso=0xece8dd,blanco=0xf8f5ea,cal=0xd4c9b8,teca=0x723e28,
 hierro=0x302824,crema=0xe7d8c0,caoba=0x5a3020,arcilla=0x99442b
const p=1.229
function silla(b){
 b(0,.423,0,.408,.059,.391,0xd2c0af)
 for(const i of [-1,1]){
  for(const j of [-1,1])b(i*.18,.201,j*.165,.042,.405,.044,0xcbb7a1)
  b(i*.198,.54,-.163,.041,.296,.053,0xcaad96)
  b(i*.195,.66,.018,.05,.047,.436,0xe1c9b0)
 }
 b(0,.775,.203,.442,.117,.041,0xe0c8b3)
 for(let j=-2;j<3;j++)b(j*.096,.597,.199,.041,.306,.034,0xd8c1ae)
}
function mesa(d,b,x,z,w,f,n,sillas){
 b(x,1.967,z,w,.066,f,arcilla)
 b(x,2.002,z,w-.012,.031,f-.013,blanco)
 for(const i of [-1,1])for(const j of [-1,1])
  b(x+i*(w/2-.05),1.577,z+j*(f/2-.05),.076,.768,.073,0x80321d)
 if(!d.detalle)return
 for(const i of sillas){
  const a=i*PI/2+.071*sin(i+n),u=x+(.236+w/2)*sin(a),v=z+(.23+f/2)*cos(a)
  d.planta('fundanat-silla',u,p,v,a,1,silla)
 }
 for(const i of [-1,1]){
  b(x+i*(w/2-.072),1.909,z,.06,.112,f-.07,arcilla)
  b(x,1.909,z+i*(f/2-.069),w-.09,.112,.055,arcilla)
 }
 if(n===2)return
 d.tronco(x,2.067,z,.071,.071,.102,[0x348197,0x9d9b6a,0x77624b,0x669e41,0x8a8983][n])
 for(const m of [-1,1]){
  d.tronco(x+m*.035,2.156,z,.026,.026,.089,0xc6c7ba)
  d.tronco(x+m*.035,2.212,z,.025,.024,.022,m>0?0x9c5b34:0x938780)
 }
}

// Vigas circulares en el plano inclinado del pasamanos. Su arranque
// se ensancha en el primer tramo hacia las mesas.
function pasamanos(d,x,y,z,X,Y,Z,n){
 const u=(X-x)/n,v=(Z-z)/n,h=(Y-y)/n
 const linea=(t,a,r,b,e,c=hierro)=>d.viga(x+t*u,y+t*h+a,z+t*v,x+r*u,y+r*h+b,z+r*v,e,c)
 linea(0,.926,n,.926,.043,teca)
 linea(0,.157,n,.157,.017)
 for(let j=0;j<=n;j++){
  const p=j===0||j===n
  linea(j,p?-.045:.148,j,.914,p?.023:.013)
  if(!d.detalle)continue
  if(j%3===0){
   const k=.533
   for(let m=0;m<3;m++)linea(j,k+.041*m,j,k+.041*m+.034,.023,0x947146)
  }
  if(j===n)continue
  linea(j,.155,j+.78,.676,.01)
  for(let k=0;k<9;k++){
   const r=i=>{const a=i*.608,t=.305-i*.024
    return [j+.497+t*cos(a),.671+.095*(1-.071*i)*sin(a)]}
   const [t,a]=r(k),[s,b]=r(k+1)
   linea(t,a,s,b,.009)
  }
 }
}
function escalera(d,b){
 const x=2.377,h=(2.395-p)/7,r=1.425/7
 for(let i=0;i<7;i++){
  const l=-7.149+.587*i/7,v=-4.925
  b(x+(i+.5)*r,p+.5*(i+1)*h,(l+v)*.5,r+.001,h*(i+1),v-l,cal)
  b(x+(i+.5)*r-.029,p+(i+1)*h,(l+v)*.5,r+.055,.033,v-l+.054,hueso)
  if(d.detalle)b(x+i*r-.038,p+(i+1)*h-.019,(l+v)*.5,.038,.024,v-l+.049,teca)
 }
 b(4.606,1.794,-6.72,1.63,1.166,3.62,blanco)
 b(4.598,2.375,-6.72,1.682,.051,3.695,crema)
 pasamanos(d,2.145,p,-7.15,3.816,2.395,-6.562,8)
 pasamanos(d,x,p,-4.925,3.816,2.395,-4.925,7)
 // Vuelo de vuelta, dejando abierta la parte alta hacia la baranda.
 for(let j=0;j<8;j++){
  const u=3.786-j*.222,y=2.395+(j+1)*.171
  b(u,y-.111,-7.883,.276,.222,1.476,blanco)
  b(u+.04,y,-7.883,.222,.029,1.481,cal)
  b(u+.141,y+.003,-7.883,.024,.034,1.487,teca)
 }
 pasamanos(d,3.906,2.387,-7.173,2.096,3.763,-7.173,9)
 pasamanos(d,2.096,3.763,-7.173,2.096,3.763,-6.106,5)
 for(const z of [-7.02,-5.06])b(4.11,3.024,z,.108,1.276,.102,teca)
 b(4.128,2.744,-6.096,.098,.716,1.025,0xb99767)
 b(4.128,3.359,-6.123,.115,.555,.994,0x907a5a)
 b(4.109,3.148,-5.069,.311,1.488,.253,blanco)
 b(4.068,3.215,-4.461,.114,1.005,.935,0x75624e)
 b(4.036,3.208,-4.388,.134,.816,.763,0x99aca1)
 b(4.029,3.208,-4.462,.158,.815,.043,teca)
}

export function comedorFundanat(d,b){
 // Voladizo sobre el salón, intervalo abierto de la escalera y muros.
 b(1.004,4.873,-.472,9.021,2.251,9.051,blanco)
 b(-.968,4.873,-6.904,5.105,2.251,3.879,blanco)
 b(3.525,5.743,-6.904,3.974,.512,3.879,blanco)
 b(5.413,3.43,-5.899,.191,4.635,5.874,hueso)
 b(3.476,3.493,-8.739,3.826,4.531,.203,cal)
 b(1.683,3.505,-5.019,.229,.483,6.713,blanco)
 b(3.051,3.511,-5.056,2.73,.413,.221,hueso)
 b(.973,1.204,-5.902,8.932,.047,5.625,crema)
 b(-3.428,2.413,-5.912,.18,2.61,5.811,hueso)
 b(-2.056,2.453,-2.91,2.921,2.595,.178,hueso)
 b(-1.965,2.429,-8.743,2.869,2.536,.149,blanco)
 b(-1.759,2.462,-8.632,1.578,2.364,.12,teca)
 b(-1.768,2.411,-8.549,1.393,2.266,.058,0xbca684)
 for(const u of [-1.84,-1.512])b(u,2.448,-8.51,.04,2.218,.075,teca)
 b(-1.781,3.313,-8.501,1.445,.071,.106,caoba)
 // Retranqueo del mostrador y revestimiento de piedra moteada.
 b(-1.906,1.572,-2.747,3.067,.691,.984,0x794d3c)
 b(-1.896,1.94,-2.755,3.077,.085,1.112,0x523433)
 b(-.444,2.464,-2.946,.381,2.539,.572,0x785747)
 b(-.438,3.67,-2.945,.441,.094,.638,marfilMostrador)
 b(-1.73,2.758,-2.987,2.07,1.387,.052,0xbfa784)
 b(-1.731,2.86,-3.026,1.69,1.252,.052,0xf7edcd)
 b(3.616,2.417,-3.103,3.696,2.527,.273,blanco)
 b(2.348,2.441,-3.018,.227,2.384,.527,0x745045)
 b(3.298,2.372,-3.253,1.499,2.374,.207,caoba)
 b(3.215,2.44,-3.389,.98,2.144,.108,0xeecda5)
 b(3.055,1.599,-3.558,1.633,.739,.935,0x673f2a)
 b(3.055,1.995,-3.558,1.72,.06,.986,cal)
 b(1.606,2.549,-3.427,.218,2.622,.998,blanco)
 b(-.453,3.536,-4.521,5.082,.407,.168,blanco)
 b(.893,3.549,-7.114,1.319,.428,3.321,blanco)
 if(d.detalle){
  d.caja(-.442,2.463,-2.657,.36,2.348,.035,0,0x76544b,'lavado')
  for(const x of [-2.906,-2.081,-1.256,-.431,.394,1.219,2.044])
   b(x,1.23,-5.938,.006,.005,5.487,0xb29675)
  for(let k=0;k<=6;k++)b(-.449,1.229,-8.35+k*.81,5.827,.006,.007,0xa8957b)
 }
 mesa(d,b,-1.547,-6.309,1.018,.993,0,[0,1,2,3])
 mesa(d,b,.088,-6.622,1.083,.821,1,[0,2,3])
 mesa(d,b,-1.78,-4.296,1.053,.912,4,[1,2,3])
 mesa(d,b,.009,-4.435,1.111,.838,3,[0,2,3])
 escalera(d,b)
}
const marfilMostrador=0xe9e0d0
