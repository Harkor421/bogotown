// Carrera 50B, desde la calle 43 hasta la 42. Véase BARRIO_ABAJO.md.
// Los polígonos del juego se orientan en sentido horario en el plano X,Z.
const alturas=new Map([[776500756,5.26],[776500755,4.54],[776500753,3.86],[776500752,4.62],[776500750,7.28],[776500749,5.92]])
export const alturaBarrioAbajo=osm=>alturas.get(osm)||0
const {hypot,cos,sin,PI,min,max,ceil}=Math
export function plantaBarrioAbajo(osm,p){
 if(!p||p.length!==8||osm!==776500756&&osm!==776500749)return p
 // El borde de la calle 43 cruza unos centímetros de asfalto en la malla
 // de 6 m. Se retrae hacia la fachada catastral antes de cortar la esquina.
 if(osm===776500756){
  p=Float32Array.from(p)
  for(const [a,b] of [[0,2],[6,4]]){
   const x=p[b]-p[a],z=p[b+1]-p[a+1],d=.74/hypot(x,z)
   p[a]+=x*d;p[a+1]+=z*d
  }
 }
 const j=osm===776500756?6:4,u=(j+6)%8,v=(j+2)%8
 // Chaflanes documentados en las figuras 49 y 51 del diagnóstico municipal.
 const d=osm===776500756?1.49:1.38
 function cortar(k){
  const dx=p[k]-p[j],dz=p[k+1]-p[j+1],t=min(d/hypot(dx,dz),.29)
  return [p[j]+dx*t,p[j+1]+dz*t]
 }
 return Float32Array.from([...p.slice(0,j),...cortar(u),...cortar(v),...p.slice(j+2)])
}
export const visitasBarrioAbajo=[
 ['la-preferida',776500756,'Tienda La Preferida',1894.4,1111.3,2.36,-.11,'Calle 43 con carrera 50B',189329169],
 ['casa-de-hierro',776500752,'Fundación Casa de Hierro',1930.3,1111.2,3.07,-.063,'Carrera 50B #42-43',189329171],
 ['taller-arrieta',776500750,'Taller Industrial Arrieta · 2018',1951.7,1115.4,-2.913,-.14,'Carrera 50B #42-27',189329184],
 ['nuevo-renacer',776500749,'Tienda Nuevo Renacer',1985.7,1118.3,-2.285,-.086,'Carrera 50B #42-01, local 2',189329195]
]
const claro=0xf1e3ce,carbon=0x222931,metal=0x697375,azul=0x1d5888,marfil=0xfffcf5
const crema=0xe2c496,granate=0x75332e,verde=0x4b7b3c,acero=0x187362
export function alzadoBarrioAbajo(b,detalle,marco,plano,caja,techo,avisos){
 const H=alturaBarrioAbajo(b.osm)
 if(!H)return false
 const p=plantaBarrioAbajo(b.osm,b.huella),n=p.length/2,id=b.osm-776500000
 if((id===749||id===756)?n!==5:n!==4)return false
 const frente=id===749?3:2,base=id===749?0xe1d1b9:id===750?0xbac2a9:id===752?0xbbb9aa:id===753?0x8b8f7d:crema
 const h=H-(id===749?1.28:id===756?.82:0)
 let x,z,dx,dz,l
 const lado=j=>{
  const q=j*2,k=(q+2)%p.length
  x=(p[q]+p[k])/2;z=(p[q+1]+p[k+1])/2
  l=hypot(p[k]-p[q],p[k+1]-p[q+1]);dx=(p[k]-p[q])/l;dz=(p[k+1]-p[q+1])/l
  marco(x,z,dx,dz)
 }
 const paño=(u,y,d,w,t,c,m=0)=>plano(u-w*.5,y,d,w,0,0,0,t,0,m,1,1,c,.89)
 const banda=(y,t,c,d=.03)=>paño(0,y,d,l,t,c)
 const texto=(nombre,u,y,w,t,d,letra='#fffcef')=>{
  avisos.push({x:x+dx*u-dz*d,z:z+dz*u+dx*d,dx,dz,w,y,h:t,nombre,colores:[null,0,letra]})
 }
 const liston=(u,y,a,w,k,d,c)=>caja(u,y,a,w,k,d,c,0,true)
 function moldura(c,m){
  caja(0,h-.34,.052,l,.096,.12,m)
  caja(0,h-.244,.062,l,.21,.145,c)
  caja(0,h-.058,.103,l,.058,.219,m)
  if(detalle)liston(0,h-.12,.095,l,.037,.215,c)
 }
 function puerta(u,y,w,t,c,modo='tienda'){
  const reja=modo==='reja',cerrada=modo==='bodega'
  paño(u,y,.059,w+.12,t+.09,0x574e42)
  paño(u,y,.072,w,t,cerrada?0x665853:reja?0x27363b:0x302d29,0)
  if(modo==='tienda'||modo==='entrada'){
   paño(u,y,.075,w,t,0x273133)
   if(detalle){
    const d=w*.39,a=u+w*.23
    paño(a,y+.24,.08,d,t*.62,0x755540)
    for(let i=0;i<4;i++){
     const v=y+.27+.38*i
     paño(a,v,.087,d,.035,0xb99a64)
     for(let k=0;k<4;k++)paño(a+d*(k-1.5)*.24,v+.04,.088,d*.115,.2+.045*((i+k)%2),[0xdeb95f,0xc24423,0xbebbad,0x4d8069][(i+k)%4])
    }
    paño(u-w*.177,y+.39,.082,w*.37,.43,0x915337)
    paño(u-w*.177,y+.82,.087,w*.37,.04,0xe1c098)
    paño(u,y+t-.32,.076,w,.32,0x292f38)
    for(let q=-w/2+.08;q<w/2;q+=.127)paño(u+q,y+t-.31,.086,.027,.31,0x726957)
   }
  }
  for(const s of [-1,1])caja(u+s*(w/2+.045),y,.077,.095,t+.075,.116,c)
  liston(u,y+t,.082,w+.2,.091,.12,c)
  if(!detalle)return
  if(cerrada){
   for(let k=.08;k<t;k+=.096)paño(u,y+k,.094,w,.021,0x9d968b)
  }else if(reja){
   for(let k=-w/2+.066;k<w/2;k+=.14)paño(u+k,y,.103,.026,t,0x626364)
   for(let k=.11;k<t;k+=.34)paño(u,y+k,.11,w,.027,metal)
  }else{
   const pasos=max(1,ceil(y/.17))
   for(let i=0;i<pasos;i++)caja(u,i*y/pasos,.151,w+.11,y/pasos,.31+.22*(pasos-i-1),c)
   for(const s of [-1,1]){
    const a=u+s*(w*.5-.087)
    paño(a,y,.098,.171,t-.06,carbon)
    for(let j=0;j<4;j++)paño(a-.074+.043*j,y,.105,.015,t-.06,metal)
   }
  }
 }
 function arco(u,y,w,t,c){
  const radio=w/2
  paño(u,y,.061,w,t,carbon)
  for(let j=0;j<18;j++){
   const a=j*PI/18,A=(j+1)*PI/18
   const x0=radio*cos(a),x1=radio*cos(A),y0=radio*sin(a),y1=radio*sin(A)
   const arriba=max(0,min(y0,y1))
   if(arriba>.0001)paño(u+(x0+x1)/2,y+t-.01,.067,x0-x1+.006,arriba+.01,0x2f3540)
   plano(u+x0,y+t+y0,.091,x1-x0,y1-y0,0,-.105*cos(a),-.105*sin(a),0,0,1,1,c)
  }
  for(const s of [-1,1])caja(u+s*(radio+.055),y,.065,.11,t,.075,c)
  if(detalle){
   paño(u,y,.075,w,t,0x71514c)
   for(let a=.06;a<w;a+=.16)paño(u-radio+a,y,.081,.022,t,0x533c33)
   caja(u,y,.09,.069,t,.04,0x453132)
  }
 }
 // Tejas a cuatro aguas. Cada hilada sigue el borde de su faldón y termina
 // en una cumbrera interior. Se conserva la orientación real de cada paño.
 function tejado(){
  const v=Array.from({length:n},(_,j)=>[p[j*2],p[j*2+1]])
  const centro=v.reduce(([x,z],[u,w])=>[x+u/n,z+w/n],[0,0])
  const largo=id===756?[v[3][0]-v[0][0],v[3][1]-v[0][1]]:[v[1][0]-v[0][0],v[1][1]-v[0][1]]
  const meta=signo=>[centro[0]+signo*largo[0]*.278,centro[1]+signo*largo[1]*.278]
  const destinos=(id===756?[-1,-1,1,1,1]:[-1,1,1,1,-1]).map(meta)
  const interpolar=(j,t)=>[v[j][0]*(1-t)+destinos[j][0]*t,v[j][1]*(1-t)+destinos[j][1]*t]
  const pasos=detalle?16:6
  for(let j=0;j<n;j++)for(let k=0;k<pasos;k++){
   const K=(j+1)%n,t=k/pasos
   const A=interpolar(j,t),B=interpolar(K,t),C=interpolar(j,(k+1)/pasos),D=interpolar(K,(k+1)/pasos)
   const W=hypot(B[0]-A[0],B[1]-A[1]),U=(B[0]-A[0])/W,V=(B[1]-A[1])/W
   const mx=(C[0]+D[0]-A[0]-B[0])/2,mz=(C[1]+D[1]-A[1]-B[1])/2
   marco((A[0]+B[0])/2,(A[1]+B[1])/2,U,V)
   plano(-W/2,h+t*(H-h),0,W,0,0,mx*U+mz*V,(H-h)/pasos,mz*U-mx*V,2,max(1,W/2.8),.18,k%2?0xa88f72:0xbaa381)
  }
 }
 for(let j=0;j<n;j++){
  lado(j)
  banda(-.09,h+.09,base,0)
  banda(0,.32,0x857664,.012)
  if(id===756||id===749)moldura(0xe5cb9d,0x80634e)
 }
 techo({...b,huella:p,h},2,id===750?0xb3ae9f:0x96816e)
 if(id===749||id===756)tejado()
 if(id===756){
  // La Preferida. Dos accesos sobre 50B y una tercera puerta en el chaflán.
  lado(2)
  banda(0,h-.34,0xf3bf31)
  for(const q of [-.273,.165])puerta(q*l,.24,1.41,2.73,azul)
  caja(.22,3.19,.085,4.35,.765,.104,claro)
  paño(1.42,3.19,.142,1.93,.765,0x9b202a)
  texto('LA PREFERIDA',-.73,3.365,2.24,.46,.155,'#16202d')
  texto('Zenú',1.42,3.245,1.51,.646,.16)
  if(detalle){
   paño(-.27,1.22,.065,.57,.43,azul)
   texto('ÁGUILA',-.27,1.27,.54,.335,.076,'#ffefb4')
   texto('1913',l*.4,1.09,.66,.41,.078,'#462f29')
   for(let i=0;i<8;i++)paño(-l*.471+i*.071,3.26,.043,.064,.168,0x785e27)
  }
  lado(3)
  banda(0,h-.34,azul)
  puerta(0,.2,1.39,2.78,azul)
  for(let k=0;k<7;k++)paño(-.57+k*.188,3.33,.054,.148,.143,0x183c60)
  lado(4)
  paño(-l*.5+1.705,0,.029,3.41,h-.34,azul)
  paño(1.705,0,.033,l-3.41,.83,granate)
  if(detalle){
   for(const u of [-.18,.04,.26])puerta(l*u,1.07,1.11,1.45,crema,'reja')
   puerta(l*.391,.13,1.37,2.34,crema,'bodega')
  }
 }else if(id===755){
  lado(frente)
  banda(0,.76,granate)
  moldura(0xe2c496,0x8a553e)
  for(const f of [-.015,.164])puerta(l*f,.17,.98,2.49,granate,'reja')
  for(const f of [-.168,.33])puerta(l*f,1.06,1.17,1.65,granate,'reja')
  puerta(-l*.365,.11,1.92,2.39,granate,'bodega')
  if(detalle)for(const u of [-.126,.181])for(let j=0;j<8;j++)paño(l*u-.29+j*.09,3.11,.078,.07,.177,0x695b4c)
 }else if(id===753){
  // La Casa de Hierro se retranquea detrás de la reja de la calle.
  lado(frente)
  banda(.12,h-.2,0x2d393c)
  banda(0,.59,0x98705b,.055)
  liston(0,h-.22,.27,l,.108,.59,0x854334)
  for(let j=0;j<9;j++)caja(l*(j/8-.5)*.986,.49,.086,.069,h-.65,.103,acero)
  for(const y of [.58,1.76,2.28,3.15])caja(0,y,.096,l,.075,.1,acero)
  if(detalle){
   for(let q=-l/2+.14;q<l/2;q+=.153)paño(q,.6,.099,.018,2.58,acero)
   for(let q=.69;q<3.22;q+=.157)paño(0,q,.102,l,.019,0x3c796c)
   for(let k=0;k<3;k++)caja(l*.11,k*.129,.184,1.14,.129,.36+.19*(2-k),0xc4ad95)
  }
 }else if(id===752){
  lado(frente)
  banda(0,h-.11,0xe5d8bb)
  const g=l*.455,m=l*.37
  const a=-l*.19,u=l*.254
  paño(a,.04,.061,g,3.85,0x932a27)
  paño(a,3.89,.065,g,.29,carbon)
  if(detalle){
   for(let k=0;k<8;k++)paño(a-g*.5+(k+.5)*g/8,.13,.076,g/8-.019,3.71,k%2?0x8d2829:0x99302f)
   for(let k=1;k<16;k++)paño(a-g*.5+k*g/16,3.89,.078,.034,.29,claro)
  }
  paño(a-.37,.06,.089,.94,2.12,carbon)
  // Panel interpretativo en la posición y la paleta del mural de poesía.
  paño(u,.014,.065,m,3.16,0xe1b53e)
  // Composición original con pluma, libro y perfiles anónimos. No se
  // reproducen el retrato ni las palabras de la pintura de la fotografía.
  const trazo=(a,b,c,y,w,d,t)=>{
   const l=hypot(c-a,y-b),X=-(y-b)*w/l,Y=(c-a)*w/l
   plano(u+a-X/2,b-Y/2,d,c-a,y-b,0,X,Y,0,0,1,1,t)
  }
  const elipse=(a,b,w,H,d,c)=>{
   const n=detalle?14:7
   for(let k=0;k<n;k++){
    const l=2*(k+.5)/n-1
    paño(u+a,b+H*l-H/n,d,w*2*Math.sqrt(1-l*l),H*2/n+.002,c)
   }
  }
  const tinta=0x3d3444
  elipse(-.59,2.2,.81,.84,.069,0xeecb60)
  elipse(-.53,1.93,.589,.72,.073,tinta)
  elipse(-.38,1.96,.455,.53,.077,0xce8143)
  elipse(-.46,2.181,.403,.394,.081,0xf3c950)
  trazo(-.91,2.38,-.13,2.59,.214,.085,tinta)
  trazo(-.035,2.56,.029,1.94,.161,.087,tinta)
  trazo(-.95,2.07,-.659,2.18,.049,.086,tinta)
  trazo(-.629,2.16,-.809,1.86,.052,.089,tinta)
  trazo(-.568,2.17,-.23,2.23,.073,.089,tinta)
  trazo(-.758,1.764,-.34,1.777,.064,.091,tinta)
  if(detalle)for(let k=0;k<6;k++){
   trazo(-1.15,1.98+k*.082,-1.67+k*.041,2.44+k*.097,.06,.083,k%2?0x5d94a3:claro)
  }
  for(const s of [-1,1]){
   const a=s*1.36,t=s>0?0xae432b:0x79678d
   elipse(a,.74,.49,.6,.073,tinta)
   elipse(a,1.35,.303,.36,.075,t)
   elipse(a-s*.13,1.303,.206,.231,.078,0xe5b35d)
   trazo(a-s*.28,1.45,a+s*.15,1.62,.125,.081,tinta)
   trazo(a-s*.2,.93,a-s*.67,.59,.183,.08,t)
   trazo(.167,.285,s*.79,.45,.317,.091,tinta)
   trazo(.167,.39,s*.812,.623,.246,.094,0xf4dea1)
   trazo(.167,.45,s*.89,.71,.027,.097,tinta)
  }
  trazo(.193,.522,.712,1.791,.047,.1,tinta)
  trazo(.4,1.003,.758,1.804,.18,.096,0x327f7d)
  if(detalle)for(let k=0;k<6;k++){
   trazo(.312,2.004+k*.089,1.42-(k%3)*.129,2.055+k*.089,.033,.092,0x66422b)
   trazo(.432+k*.052,1.06+.112*k,.66+k*.055,1.145+.113*k,.044,.11,tinta)
  }
  caja(0,h-.17,.114,l,.161,.256,0x84715e)
 }else if(id===750){
  lado(frente)
  banda(0,3.95,0xead7b5)
  banda(0,.89,0x527363,.043)
  banda(3.95,h-3.95,0x548563)
  liston(0,3.76,.194,l,.215,.443,0xd1b794)
  puerta(0,.095,l*.35,3.14,0x96836e,'bodega')
  paño(0,.137,.12,l*.35,2.61,0x352e29)
  if(detalle){
   paño(.25,.22,.134,1.88,.75,0x494e4a)
   paño(.25,.98,.136,2.1,.16,0x7d7f70)
   paño(-.47,1.13,.138,.68,.65,metal)
   paño(.4,1.27,.151,1.32,.15,0xb4aa8d)
   paño(-.47,1.46,.143,.44,.117,0x425146)
   for(const s of [-1,1])caja(s*l*.159,.13,.18,.113,2.61,.13,0x645e51)
   paño(0,2.59,.159,l*.33,.069,0xa5a39a)
  }
  for(const s of [-1,1]){
   puerta(l*.348*s,1.13,1.53,1.57,0x6e644f,'reja')
   const u=l*.318*s
   paño(u,5.35,.075,2.14,1.44,claro)
   for(let j=0;j<3;j++)paño(u+(j-1)*.655,5.45,.085,.607,1.22,j===1?0x3d3435:0x553632)
  }
  paño(0,5.73,.068,1.94,1.02,claro)
  paño(0,5.806,.08,1.73,.864,0x463632)
  texto('TALLER INDUSTRIAL',0,4.88,3.6,.46,.109)
  texto('ARRIETA',0,4.35,2.3,.55,.11)
  if(detalle)for(let k=0;k<15;k++)paño(k*.117-.82,5.83,.107,.029,.8,acero)
 }else{
  // Nuevo Renacer. Un único frente del mapa reúne el anexo azul y la tienda.
  lado(3)
  banda(.01,h-.35,0x537598)
  const w=l*.51,u=-l/2+w*.5
  paño(u,0,.04,w,h-.35,verde)
  for(const q of [-.36,-.098,.163])puerta(u+q*w,.26,1.36,2.79,verde,q===.163?'reja':'entrada')
  paño(u+.366*w,2.455,.062,.92,.84,0x2b4a31)
  for(const q of [-.5,.5])caja(u+q*(w-.105),.04,.095,.206,h-.42,.128,0x587f46)
  caja(u,3.223,.093,4.87,.787,.13,0x354e32)
  texto('TIENDA NUEVO RENACER',u,3.29,4.55,.65,.182)
  if(detalle){
   for(const s of [-1,1]){
    const a=u+s*w*.239
    plano(a-.21,.66,.071,.43,0,0,-.49,1.37,0,0,1,1,0xcdac3b)
    paño(a-.04,1.12,.08,.23,.34,0xe1d7bf)
   }
   for(let i=0;i<6;i++)paño(u+w*.32+.154*i,2.47,.078,.044,.81,metal)
   texto('PONY',u+.357*w,1.085,1.08,.44,.09)
  }
  puerta(l*.111,.14,1.45,2.64,claro,'bodega')
  arco(l*.286,.06,1.52,2.36,claro)
  puerta(l*.43,.08,1.54,2.81,0x8f7e6f,'bodega')
  lado(2)
  banda(0,h-.36,verde)
  puerta(0,.23,1.384,2.92,verde,'entrada')

  lado(1)
  paño(l*.25,0,.03,l*.5,h-.36,verde)
  paño(-l*.25,0,.04,l*.5,.69,0x8b7363)
  paño(l*.241,.34,.069,1.12,2.49,0x557e43)
  texto('PONY',l*.24,1.3,1.01,.38,.09)
 }
 return true
}
