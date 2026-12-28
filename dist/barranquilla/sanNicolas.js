// Iglesia y plaza de San Nicolás, Barranquilla. Eje frontal local +Z.
// Anclaje del juego (2409.1, 2196.3), giro 1.369 rad. Ver SAN_NICOLAS.md.
const {cos,sin,sqrt,PI,abs,hypot,min,max}=Math
const cal=0xfff9e8,piedra=0xdbcaa8,crema=0xf4ead6,moldura=0xd1b990,
 barro=0xbc5c48,salmon=0xde8267,coral=0xc96856,teja=0x99513b,
 bronce=0x785745,azabache=0x292b31,cristal=0x263347,miel=0x97603e,
 nogal=0x693625,caoba=0x49241e,azul=0x80aec4,dorado=0xd2a058
const xy=(x,y,z)=>[x,y,z]
const faroles=[[-23,40],[-23,57],[-23,74],[15.25,42],[14.6,58],[13.6,74]]
const bancos=[[-28.1,46.5],[-25.6,58.7],[-24.9,71.4],[14,46],[13.42,62],[12.43,78]]

// Las superficies de la plaza y los tres peldaños se pueden recorrer.
// Los volúmenes altos se comprueban según la altura de vuelo.
export function bloqueoSanNicolas(grupo,x,z,r=0,y=0){
 const dx=x-grupo.position.x,dz=z-grupo.position.z
 if(abs(dx)>97+r||abs(dz)>97+r||y>=36)return false
 const c=cos(grupo.rotation.y),s=sin(grupo.rotation.y)
 const u=dx*c-dz*s,v=dx*s+dz*c,w=abs(u)
 if(y<.55)for(const [a,b] of bancos)if(abs(u-a)<.37+r&&abs(v-b)<1.71+r)return true
 if(y<5.6)for(const [a,b] of faroles)if(hypot(u-a,v-b)<.12+r)return true
 if(w<13.34+r&&v> -30.84-r&&v<30.75+r){
  if(y<=9.74||v>23.54-r&&y<14.08)return true
  if(w<5.74+r&&y<14.93-.29*w)return true
  if(y<11.58-.22*max(w-5.74,0))return true
 }
 if(abs(v-30.21)<.68+r&&w<3.08+r&&y<20.1-w*.96)return true
 if(abs(v+8.96)<5.46+r&&w<4.76+r&&y<19.12)return true
 if(hypot(w,v+8.96)<2.18+r&&y<26.84)return true
 const a=abs(w-9.52),b=abs(v-27.25),radio=y<25.58?2.71:y<31.9?2.48:1.19
 return max(a,b)<radio+r&&a+b<(radio+r)*1.4143
}

export function sanNicolas({caja,cara,viga}){
 function plano(P,x,y,X,Y,d,color,tipo){
  cara(color,[P(x,y,d),P(X,y,d),P(X,Y,d),P(x,Y,d)],tipo)
 }
 // Sección de revolución para columnas, cornisas octogonales y campanas.
 function torno(x,z,perfil,n=8){
  const p=(i,y,r)=>[x+r*sin((i-.5)*2*PI/n),y,z+r*cos((i-.5)*2*PI/n)]
  for(let j=1;j<perfil.length;j++){
   const [y,r]=perfil[j-1],[h,R,color]=perfil[j]
   for(let i=0;i<n;i++){
    const v=[p(i,y,r),p(i+1,y,r),p(i+1,h,R)]
    if(R)v.push(p(i,h,R))
    cara(color,v)
   }
  }
 }
 // Círculos de piedra y divisiones radiales en el plano de cada fachada.
 function circulo(P,x,y,d,r,color,borde,ancho=.085,rayos=0){
  const n=rayos?rayos*2:16
  const p=(a,R,b=0)=>P(x+R*cos(2*PI*a/n),y+R*sin(2*PI*a/n),d+b)
  for(let j=0;j<n;j++){
   cara(color,[P(x,y,d),p(j,r),p(j+1,r)],rayos?'cristal':'obra')
   cara(borde,[p(j,r,.033),p(j+1,r,.033),p(j+1,r+ancho,.025),p(j,r+ancho,.025)])
   if(rayos&&j%2===0)cara(cal,[p(j-.12,r,.055),p(j+.12,r,.055),p(j+.6,.15*r,.055),p(j-.6,.15*r,.055)])
  }
  if(rayos)circulo(P,x,y,d+.063,r*.14,cristal,cal,.045)
 }
 // Arco de dos centros. Los radios concéntricos conservan el vértice
 // apuntado y permiten variar profundidad, luz y número de arquivoltas.
 function ojiva(P,x,y,w,h,d,color,bandas,subida=.76*w,n=7){
  const r=w*.5,m=y+h-subida,c=(subida*subida-r*r)/(2*r),R=c+r
  const punto=(s,t,a,b)=>{
   const H=sqrt((R+a)*(R+a)-c*c),v=H*t
   return P(x+s*(sqrt(max(0,(R+a)*(R+a)-v*v))-c),m+v,d+b)
  }
  if(color!==null){
   if(m>y)plano(P,x-r,y,x+r,m,d,color,color===cristal?'cristal':'obra')
   for(const s of [-1,1])for(let j=0;j<n;j++)
    cara(color,[P(x,m,d),punto(s,j/n,0,0),punto(s,(j+1)/n,0,0)],color===cristal?'cristal':'obra')
  }
  for(const s of [-1,1]){
   let a=0
   for(const [g,k,b] of bandas){
    const A=a+g
    if(m>y)plano(P,x+s*(r+a),y,x+s*(r+A),m,d+b,k)
    for(let j=0;j<n;j++){
     const u=j/n,v=(j+1)/n
     cara(k,[punto(s,u,a,b),punto(s,v,a,b),punto(s,v,A,b),punto(s,u,A,b)])
    }
    a=A
   }
  }
  return m
 }
 function cruz(x,y,z,h){
  caja(x,y+.5*h,z,.088*h,h,.1*h,cal)
  caja(x,y+.69*h,z,.63*h,.09*h,.1*h,cal)
 }
 function aguja(x,z,y,h){
  torno(x,z,[[y,.108*h],[y+.29*h,.108*h,coral],[y+.34*h,.135*h,salmon],
   [y+.91*h,.017*h,barro],[y+h,0,piedra]],4)
  cara(cal,[[x-h*.04,y+h*.365,z+h*.099],[x+h*.04,y+h*.365,z+h*.099],[x,y+h*.84,z+h*.025]])
 }
 function busto(x,y,z,k){
  torno(x,z,[[y,k*.33],[y+k*.17,k*.36,piedra],[y+.42*k,k*.13,cal],[y+.54*k,.11*k,crema],
   [y+.59*k,.155*k,piedra],[y+.82*k,.175*k,cal],[y+.94*k,0,crema]],6)
 }
 function portada(x,central){
  const r=central?1.56:.94,arranque=central?5.57:4.05,ancho=2*r
  const z=30.27
  ojiva(xy,x,.37,ancho,arranque-.37+1.45*r,z,caoba,
   [[.08,moldura,.036],[.11,cal,.082],[.08,piedra,.121]],1.45*r)
  // Hojas de madera con cuarterones en relieve.
  for(const s of [-1,1]){
   const a=x+s*(r*.5+.018)
   caja(a,(arranque+.37)*.5,z+.041,r-.047,arranque-.37,.043,nogal)
   for(let j=0;j<(central?4:3);j++)for(let k=0;k<2;k++){
    const alto=(arranque-.47)/(central?4:3),b=a+(k-.5)*r*.439,y=.47+(j+.5)*alto
    plano(xy,b-.18*r,y-alto*.45,b+.18*r,y+alto*.45,z+.075,caoba)
    plano(xy,b-.14*r,y-alto*.38,b+.14*r,y+alto*.38,z+.091,j%2?nogal:0x80422b)
   }
   caja(x+s*.125,1.64,z+.116,.048,.39,.071,dorado)
  }
  const m=arranque
  caja(x,m,z+.089,2*r,.116,.096,caoba)
  for(let i=-2;i<=2;i++){
   const a=x+i*r*.30,h=(1.43-.39*abs(i))*r
   plano(xy,a-.031,m,a+.031,m+h,z+.069,miel)
  }
  for(let i=-2;i<=2;i++){
   const u=x+i*r*.323,H=m+r*(1.14-.29*abs(i))
   cara(miel,[[u-.14*r,m+.07,z+.079],[u+.14*r,H,z+.079],[u+.14*r+.034,H,z+.079],[u-.14*r+.034,m+.07,z+.079]])
   cara(miel,[[u+.14*r,m+.07,z+.079],[u-.14*r,H,z+.079],[u-.14*r+.034,H,z+.079],[u+.14*r+.034,m+.07,z+.079]])
  }
  if(!central){
   for(const s of [-1,1])viga([x,6.39,30.51],[x+s*1.54,5.55,30.51],.16,piedra,.14)
   ojiva(xy,x,6.72,2.08,1.94,z,cristal,[[.075,caoba,.031],[.105,cal,.071]],1.18)
   for(const j of [-1,0,1])plano(xy,x+j*.41-.029,6.72,x+j*.41+.029,8.09-.33*abs(j),z+.09,miel)
   caja(x,6.6,30.45,2.71,.13,.29,piedra)
  }
 }
 function ventanal(P,x,y,d,w,h){
  const m=ojiva(P,x,y,w,h,d,cristal,[[.075,caoba,.037],[.11,piedra,.074],[.097,cal,.097]],w*.72)
  const v=w/6
  for(let i=-2;i<=2;i++){
   const u=x+i*v
   plano(P,u-.033,y,u+.033,m+w*(.69-.22*abs(i)),d+.109,i?nogal:miel)
  }
  for(let i=0;i<5;i++){
   const h=(m-y)/5,Y=y+i*h
   plano(P,x-w/2,Y,x+w/2,Y+.046,d+.128,caoba)
   for(const s of [-1,1]){
    const u=x+s*.244*w
    for(const a of [-1,1]){
     const p=(b,k)=>P(u+s*w*b,Y+h*k,d+.143)
     cara(nogal,[p(-.185,.5),p(0,.51+a*.41),p(0,.51+a*.31),p(-.132,.5)])
     cara(nogal,[p(.185,.5),p(0,.51+a*.41),p(0,.51+a*.31),p(.132,.5)])
    }
   }
  }
 }
 function frontis(){
  caja(0,6.86,26.79,26.12,13.72,6.82,cal)
  caja(0,.365,27.16,26.45,.73,6.12,barro)
  for(const y of [13.28,13.53,13.77])caja(0,y,26.96,26.56,y<1?.14:.19,7.21,y===13.53?crema:coral)
  for(const x of [-12.47,-7.58,-2.98,2.98,7.58,12.47]){
   const z=30.36
   caja(x,.58,z,1.07,1.16,.83,barro)
   torno(x,z,[[.89,.49],[1.03,.52,coral],[1.13,.45,salmon],[1.22,.48,barro],[1.29,.364,coral],
    [11.58,.341,salmon],[11.66,.38,barro],[11.76,.358,coral],[12.68,.539,salmon],[12.84,.56,barro],[13.04,.63,crema]],10)
   for(let j=0;j<7;j++){
    const a=(j-3)*.405
    cara(piedra,[[x+sin(a-.19)*.51,12.67,z+cos(a-.19)*.51],[x+sin(a+.19)*.51,12.67,z+cos(a+.19)*.51],
     [x+sin(a)*.425,11.93,z+cos(a)*.425]])
   }
   caja(x,.86,30.812,.43,.063,.074,0xffdfa6,'led')
  }
  for(const x of [-9.94,-5.19,0,5.19,9.94]){
   const central=x===0,exterior=abs(x)>8
   const ancho=central?5.02:3.74
   ojiva(xy,x,.91,ancho,central?10.43:9.5,30.235,null,[[.064,moldura,.141],[.127,crema,.184],[.062,piedra,.225]],central?3.87:2.93)
   if(exterior){
    ventanal(xy,x,3.16,30.281,1.84,5.63)
    caja(x,2.86,30.45,2.75,.24,.47,piedra)
    caja(x,1.84,30.34,2.37,1.16,.22,hueso)
    caja(x,1.85,30.48,2.1,.89,.083,cal)
   }else portada(x,central)
   // Lóbulos del arco y medallones de fondo celeste.
   for(const s of [-1,1])for(let i=0;i<3;i++){
    const u=x+s*[1.45,1.13,.64][i]*(central?1.24:1),v=[7.88,8.56,9.01][i]+(central?.39:0)
    circulo(xy,u,v,30.337,.236,piedra,moldura,.071)
    for(let a=0;a<6;a++){
     const p=t=>[u+.204*cos(t*PI/3),v+.204*sin(t*PI/3),30.409]
     cara(cal,[[u,v,30.409],p(a-.27),p(a+.27)])
    }
   }
   const Y=central?10.78:11.63
   circulo(xy,x,Y,30.404,.734,azul,moldura,.118)
   busto(x,Y-.56,30.49,1.1)
   if(!central)for(const s of [-1,1]){
    circulo(xy,x+s*.96,Y-.035,30.402,.173,crema,moldura,.063)
    for(const b of [-1,1]){
     cara(moldura,[[x+s*.63,Y+b*.56,30.447],[x+s*1.31,Y+.07,30.447],[x+s*.92,Y,30.447]])
     circulo(xy,x+s*.84,Y+b*.32,30.461,.114,piedra,cal,.052)
    }
   }
  }
  // Galería de doce nichos y sus esculturas por encima de las portadas.
  for(const s of [-1,1]){
   const x=s*5.21
   cara(coral,[[x-1.76,13.73,30.28],[x+1.76,13.73,30.28],[x,16.88,30.28]])
   cara(cal,[[x-1.29,13.74,30.33],[x+1.29,13.74,30.33],[x,16.23,30.33]])
   for(let j=0;j<6;j++){
    const u=s*(3.93+1.372*j+(j>=3?.74:0))
    ojiva(xy,u,13.87,1.16,1.17,30.49,0x8c7768,[[.1,barro,.052],[.08,crema,.071]],.81,5)
    busto(u,13.88,30.67,.83)
   }
   for(const u of [7.57,12.47])aguja(u*s,30.1,13.73,3.62)
  }
  plano(xy,-3.13,12.56,3.13,13.44,30.594,cal)
  // Frontón mixtilíneo con hornacina sobre la puerta mayor.
  for(const s of [-1,1]){
   const perfil=[[3.25,13.04],[3.19,13.97],[3.03,14.48],[2.81,14.81],[2.5,15.01],
    [2.32,15.73],[1.96,16.52],[1.48,17.16],[.79,17.93],[0,18.44]]
   for(let i=0;i<perfil.length-1;i++){
    const [x,y]=perfil[i],[X,Y]=perfil[i+1]
    const a=[x*s,y,30.62],b=[X*s,Y,30.62]
    cara(cal,[[0,13.01,30.62],a,b])
    cara(ocre,[a,b,[X*s,Y,29.92],[x*s,y,29.92]])
    viga(a,b,.235,coral,.28)
   }
  }
  ojiva(xy,0,13.46,2.21,4.15,30.653,crema,[[.114,piedra,.044],[.074,cal,.084]],1.93)
  torno(0,30.79,[[13.51,.23],[13.93,.45,piedra],[14.04,.49,cal],[14.08,.43,moldura],[15.51,.26,crema],
   [15.68,.37,cal],[15.86,.142,crema],[16.06,.21,piedra],[16.29,.177,cal],[16.39,0,cal]],8)
  for(const s of [-1,1])viga([.25*s,15.63,30.85],[.38*s,15.19,31.13],.125,crema)
  cruz(0,18.49,30.61,1.31)
  for(let j=0;j<3;j++)caja(0,.083+j*.118,31.23-j*.32,18.74-j*.42,.137,1.22,granito)
 }
 function linterna(x,z,h,s){
  const p=(i,y,r)=>[x+sin((i-.5)*PI/4)*r*s,h+y*s,z+cos((i-.5)*PI/4)*r*s]
  for(let j=0;j<8;j++){
   viga(p(j,0,.93),p(j,2.09,.93),.139*s,crema,.172*s)
   // Huecos abiertos para ver el cielo entre los fustes de la linterna.
   for(const k of [0,1]){
    const a=p(j+k,2.03,.96),b=p(j+.5,2.59,.88)
    viga(a,b,.111*s,crema,.119*s)
    cara(cal,[a,b,p(j+k,2.63,.96)])
   }
  }
  torno(x,z,[[0,1.18],[.16,1.19,barro],[.24,1.03,coral]].map(([a,r,k])=>[h+a*s,r*s,k]),12)
  torno(x,z,[[2.56,.96],[2.69,1.14,barro],[2.83,1.14,coral],[2.89,1.01,barro],[3.17,.9,cal],[3.61,.52,cal],
   [3.77,.25,crema],[3.94,.23,piedra],[4.03,.13,barro],[4.16,.14,cal],[4.35,0,crema]].map(([a,r,k])=>[h+a*s,r*s,k]),12)
 }
 function torre(x,z,izquierda){
  torno(x,z,[[13.33,2.75],[21.8,2.75,cal],[21.91,2.86,barro],[22.13,2.86,coral],
   [22.13,2.74,cal],[24.42,2.74,crema],[24.58,2.91,coral],[24.78,3.02,barro],[24.91,2.88,crema],
   [25.07,2.87,coral],[25.16,2.41,barro],[29.89,2.41,cal],[30.02,2.52,barro],[30.23,2.59,coral],
   [30.42,2.45,crema],[30.87,2.45,cal],[31.05,2.5,coral],[31.07,0,ocre]])
  for(let j=0;j<8;j++){
   const a=j*PI/4,u=sin(a),v=cos(a)
   const P=(q,y,d)=>[x+u*d+v*q,y,z+v*d-u*q]
   const q=(R,h)=>[x+R*sin(a+PI/8),h,z+R*cos(a+PI/8)]
   viga(q(2.74,13.7),q(2.74,24.76),.327,coral,.334)
   viga(q(2.41,25.11),q(2.41,30.97),.223,coral,.27)
   const [U,,V]=q(2.39,0)
   aguja(U,V,30.92,1.74)
   if(j%2===0){
    const [a,,b]=q(2.61,0)
    aguja(a,b,25,2.18)
    ojiva(P,0,14.25,.84,2,2.553,cristal,[[.133,barro,.038]],.67,5)
    ojiva(P,0,16.47,1,4.59,2.559,cristal,[[.073,barro,.042],[.091,coral,.079]],.84)
    plano(P,-.64,16.34,.64,16.51,2.705,coral)
    for(let i=-2;i<=2;i++)plano(P,i*.245-.029,16.54,i*.245+.029,17.19,2.69,coral)
    plano(P,-.64,17.13,.64,17.22,2.71,barro)
    if(izquierda&&j===0){
     viga(P(0,19.44,2.63),P(0,20.67,2.63),.082,bronce)
     torno(x,z+2.774,[[18.69,.38],[18.8,.35,0x658077],[18.99,.25,0x445e5c],[19.38,.2,0x69837b],[19.5,.07,bronce]])
    }else for(let k=-2;k<=2;k++)plano(P,k*.151-.027,17.21,k*.151+.024,20.62-.21*abs(k),2.682,crema)
    circulo(P,0,23.28,2.559,.818,azabache,barro,.122,16)
    ojiva(P,0,26.25,.91,2.91,2.244,cristal,[[.101,salmon,.051]],.71,6)
    for(let k=-2;k<=2;k++)plano(P,k*.145-.024,26.27,k*.145+.023,28.86-.167*abs(k),2.344,crema)
    plano(P,-.46,27.08,.46,27.159,2.356,cal)
   }else{
    ojiva(P,0,22.22,1.18,1.9,2.555,crema,[[.12,coral,.049]],.78,4)
    ojiva(P,0,26.32,1.25,2.55,2.254,crema,[[.102,coral,.05]],.78,4)
   }
   plano(P,-.87,25.22,.87,25.48,2.263,coral)
   plano(P,-.87,26.01,.87,26.21,2.261,coral)
   for(let k=-2;k<=2;k++)cara(coral,[P(k*.28-.095,29.82,2.268),P(k*.28+.095,29.82,2.268),P(k*.28,29.51,2.268)])
  }
  linterna(x,z,31.09,1.1287)
 }
 function naves(){
  caja(0,4.8,-3.52,25.96,9.6,54.13,cal)
  caja(0,11,-3.52,11.4,3.34,54.13,crema)
  for(const s of [-1,1]){
   const lateral=(u,y,d)=>[s*d,y,-s*u]
   cara(teja,[[s*13.22,9.67,-30.61],[s*13.22,9.67,23.69],[s*5.55,11.42,23.69],[s*5.55,11.42,-30.61]])
   cara(teja,[[s*5.91,12.65,-30.61],[s*5.91,12.65,24],[0,14.92,24],[0,14.92,-30.61]])
   for(let i=0;i<30;i++){
    const x=i*.195,y=14.97-.384*x
    cara(0xc4714a,[[s*x,y,-30.6],[s*(x+.067),y-.025,-30.6],[s*(x+.067),y-.025,23.81],[s*x,y,23.81]])
   }
   for(const [h,w,c] of [[.48,.87,coral],[9.19,.12,piedra],[9.48,.18,barro],[9.66,.15,salmon]])caja(s*12.98,h,-3.49,.44,w,54.34,c)
   for(const z of [-10.99,-5.87,-1.93,1.93,5.81,9.62,13.52,21.35]){
    ventanal(lateral,-s*z,2.02,13.019,1.88,5.3)
    caja(s*13.14,1.9,z,.345,.22,2.53,piedra)
   }
   ojiva(lateral,-s*17.52,.17,2.45,5.86,13.024,nogal,[[.18,piedra,.074],[.1,crema,.118]],1.67)
   caja(13.095*s,2.36,17.52,.087,4.41,.065,caoba)
   caja(13.08*s,5.51,-16.71,.45,10.96,.63,coral)
   for(let i=0;i<3;i++){
    const z=-27.89+i*4.11
    for(const y of [1.26,5.56])ojiva(lateral,-s*z,y,1.04,2.57,13.023,cristal,[[.118,coral,.035]],.68,5)
   }
  }
  const reves=(u,y,d)=>[-u,y,-d]
  for(let i=-2;i<=2;i++){
   const x=i*4.81
   ojiva(reves,x,.63,2.2,5.12,30.64,i===0?nogal:cristal,[[.175,coral,.057]],1.55)
   caja(x+2.35,4.78,-30.6,.39,9.47,.38,coral)
  }
  caja(0,9.6,-30.59,26.32,.24,.45,barro)
  cara(crema,[[-5.84,12.59,-30.62],[5.84,12.59,-30.62],[0,14.92,-30.62]])
  circulo(reves,0,11.36,30.65,1.02,cristal,coral,.174,12)
 }
 function cimborrio(){
  const z=-8.96
  caja(0,15.63,z,8.55,6.06,10.12,cal)
  for(const s of [-1,1]){
   const P=(u,y,d)=>[d*s,y,z-s*u]
   for(let i=-1;i<=1;i++)circulo(P,i*3.11,16.48,4.31,.81,cristal,coral,.16,12)
   for(const b of [-1,1])caja(s*4.27,15.45,z+b*5,.39,6.52,.42,coral)
  }
  caja(0,18.7,z,9.05,.36,10.54,barro)
  caja(0,18.96,z,9.19,.19,10.65,crema)
  torno(0,z,[[18.95,2.37],[19.5,2.37,coral],[19.65,2.07,cal],[23,2.07,crema],[23.25,2.19,coral],[23.37,0,piedra]])
  for(let j=0;j<8;j++){
   const a=j*PI/4,s=sin(a),c=cos(a),P=(u,y,d)=>[u*c+d*s,y,z+d*c-u*s]
   ojiva(P,0,19.95,.84,2.84,1.93,cristal,[[.086,coral,.06]],.78,5)
   viga(P(.761,19.61,1.923),P(.761,23,1.923),.137,coral)
  }
  linterna(0,z,23.37,.79)
 }
 function plaza(){
  // El adoquinado se ciñe al espacio peatonal de la vía 742982767.
  // Se aparta del viario y del local 776560055 en el lado de la galería.
  const tramo=(z,Z,x,X,u,U)=>{
   const punto=(t,q)=>[x+(u-x)*t+q*((X-x)*(1-t)+(U-u)*t),.048,z+(Z-z)*t]
   const n=Math.ceil((Z-z)/1.39),m=Math.ceil(Math.max(X-x,U-u)/2.55)
   for(let j=0;j<n;j++)for(let i=0;i<m;i++){
    const a=j/n,b=(j+1)/n,c=i/m,d=(i+1)/m
    const tono=[0xb2816a,0xae7f6a,0xb17e68,0xb6816a,0xad7c66][(j*3+i*i+7*i)%5]
    cara(tono,[punto(a,c),punto(a,d),punto(b,d),punto(b,c)])
   }
  }
  tramo(-33.64,-11.42,-22.25,-13.62,-21.47,-13.62)
  tramo(-11.42,14.33,-21.47,-13.62,-27.14,-13.62)
  tramo(14.33,30.88,-27.14,-13.62,-37.92,-13.62)
  tramo(30.88,57.68,-37.92,18.8,-55.12,17.47)
  tramo(57.68,72.27,-55.12,17.47,-61.82,16.53)
  tramo(72.27,86.51,-27.72,16.53,-27.72,15.79)
  tramo(86.51,98.31,-27.72,15.79,-27.72,10.37)
  tramo(98.31,103.28,-27.72,10.37,-5.03,7.93)
  const banda=(a,b,z,Z)=>cara(0xe6d2b9,[[a,.072,z],[b,.072,z],[b,.072,Z],[a,.072,Z]])
  for(const x of [-26.17,-14.35,14.33])banda(x,x+.3,x===-14.35?-33.35:31,85.71)
  for(const z of [33.6,52.93,72.97,85.37])banda(-26.17,14.62,z,z+.29)
  for(const [x,z] of bancos){
   for(const s of [-1,1])caja(x,.224,z+s*1.28,.56,.38,.24,0x746963)
   caja(x,.48,z,.66,.17,3.42,0xd2c1af)
  }
  for(const [x,z] of faroles){
   caja(x,2.7,z,.132,5.38,.132,azabache)
   caja(x,5.38,z,.62,.095,.49,0xffdb9b,'led')
   caja(x,5.486,z,.65,.119,.56,azabache)
  }
 }
 const ocre=0xcdab87,hueso=0xe7d7b7,granito=0xb7aaa2
 plaza();naves();cimborrio();frontis()
 torre(-9.52,27.25,true);torre(9.52,27.25,false)
}
