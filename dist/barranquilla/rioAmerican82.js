// Hotel American Golf, calle 82. Geometría y fotos contrastadas en rioAmerican82.md.
// Plantas de © colaboradores de OpenStreetMap, ODbL. Sin imágenes remotas.
const {PI,cos,sin,atan2}=Math
const X=-1265.9,Z=-1089.8,A=1.24
const punto=(u,v)=>[X+u*cos(A)+v*sin(A),Z-u*sin(A)+v*cos(A)]
const fuente='https://www.hotelamericangolf.com/galeria.html'
const cal=0xefede5,plata=0xb5bcc3,caliza=0xd9c7ab,gris=0x68747c,antracita=0x515760,
  ventana=0x425964,azul=0x116c9e,metal=0x353b42,pizarra=0x262930,
  ocre=0xc99c57,dorado=0xd5ab5d,oro=0xf0c771,vino=0x7d2032,cuero=0x7b5039,
  blanco=0xe2e5e4,beige=0xd3c7b5,calido=0xffe3b4,vidrio=0x899f9e

// El ventanal se pinta con contornos y paños de color en el atlas local de rótulos.
function vitral(g){
 g.scale(1024/180,128/486)
 g.beginPath()
 g.moveTo(0,486);g.lineTo(0,90);g.arc(90,90,90,PI,2*PI);g.lineTo(180,486);g.closePath()
 g.clip()
 g.fillStyle='#ffc251';g.fillRect(0,0,180,486)
 const color=['#e89742','#698e54','#63a2b5','#95c5d0','#b4d9d3','#53926e','#90ad5c','#62923b']
 g.lineWidth=2;g.strokeStyle='#36505a'
 for(let j=0;j<8;j++){
  g.beginPath();g.moveTo(-2,72+j*54)
  for(let i=0;i<=5;i++)g.lineTo(i*37,66+j*54+16*sin(j*9+i*1.37))
  g.lineTo(181,495);g.lineTo(-2,495);g.closePath()
  g.fillStyle=color[j];g.fill();g.stroke()
 }
 function trazo(tono,w,...p){
  for(const [b,t] of [[w+4,'#25363a'],[w,tono]]){
   g.beginPath();g.lineCap='round';g.lineJoin='round';g.strokeStyle=t;g.lineWidth=b
   g.moveTo(p[0],p[1])
   for(let i=2;i<p.length;i+=2)g.lineTo(p[i],p[i+1])
   g.stroke()
  }
 }
 trazo('#255181',21,89,298,77,366,35,444)
 trazo('#296199',25,96,298,112,370,127,442)
 trazo('#fff0d1',13,25,456,47,451)
 trazo('#fff0d1',13,119,451,150,452)
 trazo('#fff4d3',49,92,279,77,207)
 trazo('#b67650',28,71,166,74,182)
 trazo('#374653',11,47,157,95,152)
 trazo('#f6f0e1',13,66,211,131,175,93,146)
 trazo('#c7885d',12,93,146,61,129)
 trazo('#243333',2.3,63,126,157,75)
 trazo('#2f494e',5,156,77,141,68)
 g.strokeStyle='rgba(28,34,37,.56)';g.lineWidth=2.3
 for(const i of [45,90,135]){
  g.beginPath();g.moveTo(i,0);g.lineTo(i,486);g.stroke()
 }
 for(let i=1;i<8;i++){
  g.beginPath();g.moveTo(0,61*i);g.lineTo(180,61*i);g.stroke()
 }
}
function letras(g){
 g.textAlign='center';g.textBaseline='middle'
 g.font='900 59px system-ui';g.scale(3,1)
 for(const [i,t] of ['HOTEL','AMERICAN'].entries())for(const b of [1,0]){
  g.fillStyle=b?'#917a5e':'#463932'
  g.fillText(t,170+b*2,30+i*61+b*4,i?332:244)
 }
}
function mosaico(g,w,h){
 g.fillStyle='#11649c';g.fillRect(0,0,w,h)
 const t=['#2274ac','#267db7','#1e69a1','#2873b8','#3283be']
 for(let y=0;y<h;y+=14)for(let x=0;x<w;x+=14){
  g.fillStyle=t[(x+y*3+x*y)%t.length];g.fillRect(x,y,13,13)
 }
}

// El local de la carrera 58 usa su propio eje. x apunta a la 82 y z hacia la acera.
// La dirección consta en la web del local. Se desconoce el reparto de espacios dentro del edificio.
function sala(d){
 d.orientar(X,Z,A-PI*.5)
 const c=(x,y,z,w,h,f,t,a=0)=>d.caja(x,y,z,w,h,f,a,t)
 const madera=0x6a3e29,roble=0x9f653c,cedro=0x472c20,caoba=0x34221c,
  fondo=0x1b1513,laton=0xdcad5d,marfil=0xeadbc2,granate=0x861d27,luz=0xffdc97,
  cafe=0x50372b,pizarra=0x372e29
 const piso=.924,techo=3.884
 c(-1.844,7.07,13.623,15.893,6.384,18.643,gris)
 c(-1.844,-.098,13.623,15.893,2.044,18.643,madera)
 c(-1.844,2.439,6.132,15.893,3.168,3.66,gris)
 c(-5.552,2.399,15.452,8.477,3.064,15.043,gris)
 c(5.958,2.418,15.381,.27,3.043,15.071,cedro)
 c(2.298,techo,15.413,7.249,.078,15.001,madera)
 // Dintel y puerta abierta. El retranqueo asegura una visual desde la acera.
 c(2.265,3.756,22.832,7.578,.384,.288,pizarra)
 c(-.569,2.208,22.837,1.79,2.679,.274,pizarra)
 c(4.563,2.205,22.834,2.959,2.804,.281,pizarra)
 c(1.704,3.591,23.042,3.103,.184,.398,gris)
 for(const x of [.277,3.115])c(x,2.212,22.88,.102,2.619,.294,caoba)
 c(1.678,.823,23.558,3.433,.203,1.486,caliza)
 c(1.671,.76,24.568,3.424,.241,.597,0xc8baa3)
 for(const [x,w] of [[-.588,1.663],[4.619,2.821]]){
  let y=.869
  for(let j=0;j<14;j++){
   const h=[.162,.239,.347,.121,.323][j%5]
   const b=x-w*.5,paso=w/(j%3===2?2:3)
   if(d.detalle){
    let i=0
    for(let u=b;u<b+w-.01;i++){
     const largo=Math.min((i===0&&j%2?.544:1)*paso,b+w-u)
     const t=[0x544236,0x493829,0x564638,0x47382e,0x564839,0x3d3027][(i+j*5+i*j)%6]
     c(u+largo*.5,y+h*.5,23.003+.009*sin(i+8*j),largo-.012,h-.012,.107,t)
     u+=largo
    }
   }else c(x,y+h*.5,23.004,w-.018,h-.015,.093,cafe)
   y+=h
  }
 }
 // Letras de latón y farol de caras inclinadas sobre las juntas de piedra.
 d.panel(4.481,2.552,23.098,0,1.836,.561,'sala-58',g=>{
  g.textAlign='center';g.textBaseline='middle';g.font='116px Georgia,serif'
  g.scale(2.456,1)
  for(let i=0;i<4;i++)for(const s of [1,0]){
   g.fillStyle=s?'#20170e':'#e8b35c'
   g.fillText('SALA'[i],54+i*103+s*1.65,71+s*3,99)
  }
 })
 c(4.481,3.223,23.083,.176,.218,.15,metal)
 d.esfera(4.481,3.214,23.332,.138,.207,.138,luz)
 for(const s of [-1,1]){
  const r=s<0?.096:.17
  d.tronco(4.481,3.226+s*.195,23.318,r,r,.056,metal)
  if(d.detalle)for(let j=0;j<3;j++){
   const a=j*PI/3+(s<0?PI:0)
   d.viga(4.481+.093*cos(a),3.036,23.325+.093*sin(a),4.481+.158*cos(a),3.409,23.325+.158*sin(a),.015,metal)
  }
 }
 // Nicho al fondo, mesas de mármol y estantería de discos.
 c(2.184,2.381,8.089,7.208,2.957,.304,caoba)
 c(1.652,2.452,8.267,2.522,2.309,.095,fondo)
 c(1.672,2.503,8.342,1.498,1.86,.091,cafe)
 for(const s of [-1,1]){
  const u=1.75+s*2.552
  c(u,2.427,11.692,.19,2.984,7.098,roble)
  c(u-s*.078,1.411,11.704,.135,1.031,7.027,caoba)
  c(u-s*.12,1.941,11.704,.136,.058,7.046,laton)
  c(1.682+s*2.297,2.43,15.287,1.647,2.99,.224,madera)
  for(let i=0;i<(d.detalle?7:3);i++){
   const x=1.682+s*(1.226+i*(d.detalle?.074:.225))
   d.tronco(x,2.463,15.442,d.detalle?.078:.158,d.detalle?.078:.158,2.908,i%2?granate:0x5d1a24)
  }
 }
 const asiento=(x,z,w,t)=>{
  c(x,1.146,z,w,.381,.719,t)
  c(x,1.364,z+.056,w,.106,.646,t)
  c(x,1.493,z-.331,w,.682,.157,t)
  for(const s of [-1,1])c(x+s*(w*.5-.081),1.384,z,.156,.385,.726,t)
  if(d.detalle)for(let i=0;i<6;i++)d.esfera(x+(i-2.5)*w*.136,1.65,z-.236,.021,.021,.015,caoba)
 }
 for(let i=0;i<3;i++)asiento(.566+1.099*i,8.876,.946,madera)
 asiento(4.698,17.811,1.956,granate)
 asiento(-.411,16.641,1.326,madera)
 for(const [u,v] of [[4.174,18.889],[5.081,18.58],[-.469,17.683]]){
  d.tronco(u,1.193,v,.104,.104,.521,metal)
  d.tronco(u,1.465,v,.345,.345,.057,marfil)
  d.tronco(u,1.596,v,.026,.026,.212,laton)
  d.esfera(u,1.712,v,.114,.061,.114,laton)
  d.tronco(u,1.667,v,.087,.087,.018,luz)
 }
 const tapas=[0xb95337,0x365862,0xc6ab6e,0x847154,0x61343e,0x856750,0xb38d56]
 for(let j=0;j<5;j++){
  const y=1.255+j*.495
  c(5.635,y,20.189,.454,.061,4.281,caoba)
  c(5.491,y-.044,20.198,.049,.043,4.109,luz)
  if(j===4)break
  for(let i=0;i<7;i++){
   const v=18.412+i*.59
   c(5.637,y+.253,v,.082,.381,.397,tapas[(i+j*3)%7])
   if(d.detalle){
    d.esfera(5.581,y+.236,v,.024,.139,.139,fondo)
    d.esfera(5.546,y+.236,v,.016,.043,.043,laton)
   }
  }
 }
 if(d.detalle){
  // Los cambios leves de tono marcan juntas de la tarima y del revestimiento.
  for(let i=0;i<23;i++){
   c(-1.104+i*.3,piso+.007,15.469,.291,.016,14.172,[0x75482c,0x805133,0x7b4d31][i%3])
   for(const s of [-1,1])c(1.75+s*2.449,2.887,8.503+.282*i,.016,1.816,.022,0x74412b)
  }
  for(let j=0;j<5;j++)c(2.266,3.783,16.423+j*1.458,7.038,.16,.1,cedro)
  for(let j=0;j<4;j++)c(-.463+j*1.809,3.789,18.971,.116,.143,7.142,cedro)
  c(-1.221,2.288,19.211,.196,2.927,7.127,cedro)
  c(-1.107,1.642,19.137,.108,1.438,6.948,madera)
  c(-1.082,2.38,19.181,.145,.076,7.033,laton)
  for(const z of [18.094,20.655]){
   c(-1.124,3.043,z,.179,.612,.105,metal)
   d.esfera(-.978,3.012,z,.108,.159,.147,luz)
  }
  // Gramófono frente al sofá de la biblioteca.
  c(-.339,1.173,19.384,.728,.46,1.035,caoba)
  c(-.339,1.431,19.384,.807,.074,1.072,marfil)
  c(-.344,1.526,19.361,.492,.148,.503,madera)
  d.tronco(-.344,1.626,19.361,.206,.206,.052,fondo)
  d.tronco(-.344,1.657,19.361,.066,.066,.013,laton)
  d.viga(-.521,1.597,19.181,-.521,1.914,19.181,.039,laton)
  const borde=a=>[-.272+.22*cos(a),2.125+.235*sin(a),19.455-.11*cos(a)-.081*sin(a)]
  for(let j=0;j<24;j++){
   const b=borde(j*PI/12)
   d.viga(-.521,1.89,19.181,...b,.032,j%2?0xb18635:laton)
   d.viga(...b,...borde((j+1)*PI/12),.018,laton)
  }
 }
 // Araña de ocho brazos en el salón.
 d.tronco(1.793,3.543,18.519,.023,.023,.613,laton)
 d.esfera(1.793,3.312,18.519,.167,.198,.166,laton)
 for(let i=0;i<8;i++){
  const a=i*PI/4,x=1.793+.545*cos(a),z=18.519+.545*sin(a)
  d.viga(1.793,3.346,18.519,x,3.271,z,.018,laton)
  d.esfera(x,3.312,z,.074,.124,.074,luz)
  if(d.detalle){
   d.tronco(x,3.268,z,.117,.117,.025,laton)
   for(let n=0;n<3;n++)d.esfera(x,3.199-n*.059,z,.031,.032,.031,marfil)
  }
 }
 // Mesa blanca redondeada y paño rojo. Las troneras se apoyan sobre el borde interior.
 const u=1.681,v=12.097
 c(u,1.558,v,1.356,.345,2.716,marfil)
 c(u,1.732,v,1.315,.062,2.682,cedro)
 c(u,1.762,v,1.177,.055,2.477,granate)
 for(const s of [-1,1]){
  c(u+s*.646,1.793,v,.104,.105,2.628,madera)
  c(u,1.793,v+s*1.299,1.332,.107,.105,madera)
  c(u+s*.575,1.812,v,.046,.045,2.522,granate)
  c(u,1.812,v+s*1.241,1.187,.044,.05,granate)
  d.esfera(u+s*.655,1.574,v,.106,.16,1.319,marfil)
  d.esfera(u,1.574,v+s*1.348,.677,.16,.088,marfil)
  for(const t of [-1,1]){
   d.tronco(u+t*.436,1.165,v+s*1.096,.116,.116,.474,marfil)
   d.tronco(u+t*.44,.954,v+s*1.096,.117,.117,.058,gris)
  }
  for(const k of [-1,0,1])d.tronco(u+s*.547,1.829,v+k*1.218,.059,.059,.031,fondo)
 }
 d.tronco(u,3.798,v,.621,.621,.12,marfil)
 d.tronco(u,3.735,v,.567,.567,.036,luz)
 if(d.detalle){
  for(const s of [-1,1]){
   d.viga(u-.174+s*.051,1.812,v+1.127,u+.201+s*.049,1.812,v-.017,.012,laton)
   d.viga(u-.218+s*.051,1.812,v+1.223,u-.108+s*.049,1.812,v+.874,.018,madera)
  }
  const bolas=[marfil,0xdd9934,0x165697,0xce3826,0x244a31,fondo,0x5d2150]
  for(const [i,t] of bolas.entries())d.esfera(u+.295*sin(i*3.79),1.824,v-.433-i*.096,.035,.035,.035,t)
  for(let i=0;i<5;i++)c(1.37+i*.154,1.963,8.457,.024,1.806,.028,laton)
  c(1.668,2.624,8.512,.811,.055,.084,caoba)
 }
 d.orientar(X,Z,A)
}

function hotel(d){
 d.orientar(X,Z,A)
 const c=(x,y,z,w,h,f,t,r=0)=>d.caja(x,y,z,w,h,f,r,t)
 const v=(...a)=>d.viga(...a)
 function luz(x,y,z,w,h,s=1,tono=ventana,n=3){
  c(x,y,z,w,h,.093,metal)
  c(x,y,z+s*.052,w-.104,h-.119,.061,tono)
  if(!d.detalle)return
  if(sin(x*3+y*1.4)>.219)c(x-.252*w,y,z+s*.096,w*.377,h-.18,.033,0xb6a291)
  d.cristalClaro(x,y,z+s*.122,w-.137,h-.139,.061,tono)
  d.perfiles(x,y,z+s*.171,w-.124,h-.144,.042,n,false,plata)
  c(x,y-.5*h,z+s*.084,w+.048,.065,.219,plata)
 }
 function cristal(x,y,z,w,h,n){
  d.cristalClaro(x,y,z,w,h,.042,vidrio)
  for(let j=0;j<=n;j++)c(x+(j/n-.5)*w,y,z,.059,h,.065,plata)
  for(const s of [-1,1])c(x,y+s*h*.49,z,w,.07,.081,metal)
  if(d.detalle)c(x,y-.328,z,w,.043,.067,ocre)
 }
 function jardinera(x,y,z,w,h){
  c(x,y-.564,z,w,h+1.128,.681,antracita)
  c(x,y+h*.5,z,w+.052,.073,.728,beige)
  const n=Math.ceil(w/.616)
  for(let i=0;i<n;i++){
   const u=x+w*((i+.5)/n-.5)
   d.esfera(u,y+h*.5+.218,z,.375,.344,.322,0x5e7d41)
   if(d.detalle)d.mata(u,y+h*.5+.105,z-.081,.739+.159*sin(i*.913),u,0x688341)
  }
 }
 function balaustrada(x,y,z,w,s){
  c(x,y+.07,z,w,.128,.201,cal)
  c(x,y+.845,z,w+.077,.131,.18,cal)
  if(d.detalle){
   const n=Math.max(6,Math.round(w/.249))
   for(let j=0;j<n;j++)d.balaustre(x+w*((j+.5)/n-.5),y+.116,z,.178,.673,cal)
  }else c(x,y+.468,z,w-.11,.571,.095,beige)
  for(const t of [-1,1])c(x+t*(w-.085)*.5,y+.841,z-.438*s,.153,.131,1.03,cal)
 }

 // Centro a la izquierda de la junta de la parcela, recepción en el cuerpo adelantado.
 c(9.27,8.831,3.326,18.34,10.258,26.01,blanco)
 c(20.308,8.831,3.326,3.817,10.258,26.01,blanco)
 c(-2.061,8.831,-1.707,4.333,10.258,15.915,blanco)
 c(9.294,1.119,-1.901,27.167,5.196,15.592,blanco)
 c(11.48,-.708,11.782,22.895,1.49,12.271,caliza)
 c(11.44,.011,11.939,22.923,.191,12.212,0xe8e2d5)
 c(.224,1.94,11.448,.344,3.829,11.107,cal)
 c(22.75,1.948,11.439,.243,3.846,11.09,cal)
 c(11.476,3.686,11.713,23.002,.211,12.069,cal)
 c(11.943,3.897,16.691,22.314,.184,2.682,plata)
 // Las franjas de balcones son asimétricas. En el segundo paño hay ventana en vez de balcón.
 const eje=12.542
 c(eje,9.059,16.711,6.051,10.289,.865,antracita)
 c(eje,9.119,17.092,3.848,10.212,.635,caliza)
 d.ventanaArco(eje,8.311,17.494,2.684,8.342,.105,0xb4b688)
 d.panel(eje,8.328,17.563,0,2.606,8.204,'american82-vitral',vitral)
 for(let j=0;j<18;j++){
  const p=t=>[eje+1.369*cos(t*PI/18),11.09+1.351*sin(t*PI/18),17.607]
  v(...p(j),...p(j+1),.062,cal)
 }
 for(const s of [-1,1])c(eje+s*1.373,7.592,17.598,.122,7.021,.115,cal)
 d.panel(eje,13.318,17.426,0,3.008,1.164,'american82-rotulo',letras)
 for(let j=0;j<3;j++){
  const y=4.047+3.266*j
  for(const x of [1.611,8.623,16.475,21.682]){
   c(x,y+1.424,16.62,2.367,2.878,.674,cal)
   luz(x,y+1.143,16.967,1.933,2.373,1,0x67554b,2)
   c(x,y,17.471,2.608,.192,1.367,cal)
   balaustrada(x,y+.05,18.076,2.312,1)
   c(x,y+2.946,17.426,2.59,.939,1.496,antracita)
   d.cieloRaso(x,y+2.454,17.416,2.39,.032,1.374,cal)
  }
  c(5.227,y+1.447,16.918,2.548,2.889,1.236,blanco)
  luz(5.227,y+1.343,17.55,2.222,1.469,1,0x7a6151,3)
  c(5.227,y+2.74,17.467,2.653,.751,1.243,antracita)
  // En la cara de la piscina las cajas vuelan a distinta profundidad.
  for(const [x,w,l] of [[-2.354,3.225,1.209],[2.396,3.276,1.713],[11.224,3.102,1.362],[15.854,3.609,2.012]]){
   const z=-9.604-l*.5
   luz(x,y+1.305,-9.692,w-.667,1.995,-1,0x594a40,2)
   c(x,y,z,w,.18,l,cal)
   balaustrada(x,y+.051,-9.54-l,w-.15,-1)
   c(x,y+2.876,z,w-.057,.925,l+.017,antracita)
   c(x,y+2.41,z,w,.056,l+.041,cal)
   if(d.detalle)for(const signo of [-1,1]){
    // Las ménsulas se estrechan bajo las losas hacia el borde exterior.
    for(let t=0;t<4;t++)
     c(x+signo*(w*.5-.194),y+2.181+t*.062,z+.19-t*.05,.326,.071,l-.39+t*.1,cal)
   }
  }
  if(j<2)luz(5.17,y+1.323,-9.687,1.723,1.29,-1,0x6a5a4b,2)
  // Lateral de la carrera 59. Volúmenes en voladizo y pequeñas
  // franjas de ventilación entre las cortinas del piso superior.
  for(let k=0;k<6;k++){
   const z=-7.436+k*4.185
   c(22.246,y+1.465,z,.084,2.493,3.861,metal)
   c(22.314,y+1.446,z,.067,2.329,3.646,k%3?0x94a4a6:0xb7b3aa)
   c(22.518,y+.04,z,.744,.157,4.175,cal)
   c(22.551,y+.037,z,.79,.919,3.588,0x787e86)
   c(22.578,y+.486,z,.808,.069,3.616,cal)
   if(d.detalle){
    if(k%2===0||j===2)c(22.371,y+1.495,z,.062,2.274,3.337,0xdedacb)
    d.cristalClaro(22.436,y+1.519,z,.039,2.233,3.756,vidrio)
    for(let a of [-1,1])c(22.482,y+1.485,z+a*1.784,.067,2.426,.064,plata)
    c(22.511,y+1.478,z,.072,2.487,.053,plata)
   }
  }
 }
 // Condensadoras bajo las ventanas del lateral. En la toma se
 // reconocen las unidades claras. Las rejillas son esquemáticas.
 if(d.detalle)for(const [y,z] of [[4.812,9.863],[4.795,6.835],[7.983,3.728]]){
  c(22.718,y,z,.445,.591,.858,cal)
  d.esfera(22.952,y,z-.073,.036,.211,.211,gris)
  for(let j=0;j<4;j++)c(22.982,y+(j-1.5)*.096,z-.073,.018,.021,.354,plata)
  for(const t of [-1,1])c(22.667,y-.345,z+t*.276,.614,.066,.057,antracita)
 }
 // Remate visto en la toma de Vivesco desde L’Angolo. La elevación
 // del ojo de buey y la profundidad del paño alto son aproximadas.
 c(13.93,12.155,-11.651,7.431,3.131,.215,0x737985)
 c(13.927,13.751,-11.677,7.556,.117,.302,cal)
 c(13.93,10.565,-11.414,7.422,.16,.712,cal)
 c(13.931,12.762,-10.536,7.292,2.015,2.116,0x656c72)
 c(2.346,12.489,-11.266,3.402,2.303,.193,0x737985)
 c(-2.313,12.458,-10.887,3.583,2.342,.161,0x737985)
 c(2.311,13.741,-11.248,3.47,.157,.307,cal)
 c(-2.301,13.742,-10.879,3.723,.167,.307,cal)
 const centro=6.319,alto=12.582
 c(centro,12.094,-9.881,3.589,4.348,.526,blanco)
 c(centro,10.164,-10.183,3.62,.267,.113,cal)
 d.esfera(centro,alto,-10.165,1.059,1.077,.049,ventana)
 const radio=1.021,p=t=>[centro+radio*cos(t),alto+radio*sin(t),-10.221]
 const n=d.detalle?24:16
 for(let k=0;k<n;k++)v(...p(2*k*PI/n),...p(2*(k+1)*PI/n),.093,metal)
 c(centro,alto,-10.259,.071,1.981,.057,metal)
 c(centro,alto-.173,-10.267,1.943,.069,.049,metal)
 if(d.detalle)for(const s of [-1,1]){
  c(centro+s*.524,alto,-10.244,.051,1.725,.057,metal)
  c(centro+s*.157,alto+.254,-10.229,.19,.452,.021,0x72878a)
 }
 c(15.526,14.709,-6.197,14.588,1.137,6.231,0xe5e3da)
 c(15.498,15.442,-6.152,14.927,.784,6.881,0x939898)
 c(15.463,15.028,-6.14,15.074,.092,7.011,cal)
 for(const u of [8.72,11.396,14.121,16.769,19.428,22.141]){
  c(u,14.523,-9.36,2.535,1.011,.119,0xdcd8ce)
  if(d.detalle){
   c(u,14.491,-9.472,.051,1.017,.091,plata)
   c(u-1.302,14.533,-9.426,.093,1.085,.104,metal)
  }
 }
 c(2.204,14.359,-9.401,12.415,.382,.739,0x8f9495)
 // Marquesina en V del último nivel, con un cuerpo blanco más alto al fondo.
 c(11.515,14.08,4.168,23.001,.251,27.877,gris)
 c(-2.061,14.08,-1.707,4.291,.251,15.915,gris)
 c(11.514,15.348,7.844,23.174,.195,20.725,metal)
 for(const x of [1.791,5.123,9.192,12.564,15.902,19.233,21.94]){
  for(const s of [-1,1])v(x,14.16,17.798,x+s*.563,15.286,17.798,.051,plata)
  c(x,14.692,6.718,.187,1.264,.194,metal)
 }
 c(.646,14.938,-1.017,8.631,1.769,9.623,blanco)
 c(.289,15.826,-1.036,8.147,.16,9.349,gris)
 // Escalinata, ménsulas del arco, mástiles y dos paños acristalados de la planta baja.
 cristal(11.527,1.919,16.883,22.267,3.392,12)
 for(let j=0;j<6;j++)c(eje,-.493+.132*j,19.907-.341*j,8.16,.437,.53,0xdbcdb1)
 c(eje,-.108,18.081,8.17,.432,1.133,caliza)
 c(eje,.121,18.098,2.179,.038,1.111,vino)
 for(const s of [-1,1]){
  c(eje+3.681*s,1.452,19.918,.181,4.732,.203,vino)
  for(let j=0;j<9;j++){
   const a=j*.45,b=(j+1)*.45,h=x=>4.541-.049*x*x
   c(eje+s*(a+b)*.5,h((a+b)*.5)-.186,18.429,.478,.187,3.418,0x888985)
   for(const y of [0,-.432])v(eje+s*a,h(a)+y,20.187,eje+s*b,h(b)+y,20.187,.046,metal)
   if(d.detalle){
    v(eje+s*a,h(a),20.186,eje+s*a,h(a)-.432,20.186,.024,plata)
    v(eje+s*a,h(a)-.432,20.186,eje+s*b,h(b),20.186,.022,plata)
   }
  }
 }
 jardinera(13.037,-.637,20.579,14.741,.327)
 const banderas=[[0xb62c36,ocre,0xb62c36],[0xf5c225,0x244590,0xb82a39],[0x6196ba,cal,0x6196ba],[0x2c654e,cal,0xad4841],[vino,cal,vino],[cal,0x4c82b9,cal],[0xe5cb40,0x6d9a4f,0x246c52]]
 for(let i=0;i<banderas.length;i++){
  const x=6.207+i*2.252
  d.tronco(x,.944,20.557,.04,.034,3.687,plata)
  for(let k=0;k<3;k++)c(x+.471,2.49-k*.19,20.561,.938,.199,.034,banderas[i][k])
 }
 for(const s of [-1,1]){
  const x=eje+6.906*s
  c(x,1.677,16.981,3.371,3.274,.325,beige)
  luz(x,1.704,17.153,2.04,2.813,1,0x81776c,2)
  c(x,3.395,17.298,3.108,.238,1.093,antracita)
 }
 // La huella vecina a la carrera 59 corresponde al ala de dos pisos.
 c(32.51,1.465,-2.612,18.841,7.169,31.281,beige)
 c(32.51,5.112,-2.609,18.924,.169,31.431,gris)
 for(let j=0;j<2;j++){
  for(let k=0;k<5;k++){
   const x=25.136+k*3.678
   luz(x,.829+j*2.862,13.04,1.625,1.524,1,0x587183,2)
   luz(x,.869+j*2.838,-18.266,1.581,1.58,-1,ventana,2)
  }
  for(let k=0;k<8;k++){
   const z=-15.647+k*3.755
   c(41.965,.818+j*2.804,z,.117,1.444,1.906,ventana)
   d.cristalClaro(42.031,.824+j*2.807,z,.055,1.292,1.815,vidrio)
  }
 }
 c(32.517,5.251,12.953,18.923,.453,.303,beige)
 c(23.409,1.07,15.168,.348,5.161,4.467,caliza)
 c(24.079,-.733,17.321,1.417,1.664,.378,caliza)
 c(24.079,1.733,17.357,1.133,3.438,.167,caliza)
 c(23.976,3.474,17.174,1.917,.297,.751,vino)
 if(d.detalle){
  d.panel(24.054,1.866,17.478,0,.961,2.893,'american82-ponte',g=>{
   g.fillStyle='#795533';g.font='800 15px system-ui';g.textAlign='center';g.scale(39,1)
   for(const [x,t] of [[7.84,'PONTE'],[18.59,'VEDRA']])for(let j=0;j<5;j++)g.fillText(t[j],x,26+j*20)
  })
 }
 // Salones, a la izquierda de la entrada. Se ven los pilares torneados bajo el mosaico.
 sala(d)
 c(-11.482,7.217,9.354,22.827,6.107,6.505,plata)
 c(-11.48,10.346,1.783,22.938,.272,22.924,gris)
 c(-11.43,.002,9.405,22.857,1.244,6.848,0xad9f84)
 c(-22.867,2.172,9.379,.313,4.011,6.653,cal)
 c(-4.401,2.17,9.426,.316,4.19,6.777,cal)
 c(-11.486,4.268,12.749,22.892,.601,.56,metal)
 cristal(-11.353,2.354,12.627,22.297,3.449,11)
 const tonos=[0xc74e43,0x2270b8,0x77a052,0xe9ddc4,0xe6b247,0x58b5bf]
 for(let j=0;j<4;j++)for(let k=0;k<7;k++)
  c(-8.729+k*1.358,5.26+j*1.319,12.715,1.318,1.28,.132,tonos[(j*5+k*2+j*k)%tonos.length])
 for(const x of [-22.317,-17.989,-13.701,-9.405,-.314])
  c(x,6.699,12.907,.19,7.426,.234,antracita)
 for(const x of [-20.137,-15.818,-11.532])for(const y of [5.973,8.494])
  luz(x,y,12.704,3.978,2.304,1,ventana,3)
 for(let k=0;k<5;k++){
  const x=-18.072+k*2.463
  const z=k%2===0?10.434:8.328
  d.balaustre(x,.527,z,1.027,3.633,0xd7b584)
  if(d.detalle){
   d.tronco(x,1.111,z,.521,.519,1.037,0xd4ae75)
   d.tronco(x,1.626,z,.54,.54,.095,0xc49752)
   d.tronco(x,4.119,z,.639,.639,.086,0x876645)
   d.esfera(x,3.108,z,.549,.652,.552,0xdab982)
  }
  if(!d.detalle)c(x,2.324,k%2===0?10.434:8.328,.701,3.789,.706,caliza)
 }
 if(d.detalle){
  d.cieloRaso(-11.441,4.139,9.392,22.692,.036,6.497,cal)
  c(-15.021,2.297,6.249,15.49,3.616,.252,cal)
  for(let j=0;j<5;j++){
   const x=-20.342+j*3.227
   d.tronco(x,4.101,9.502,.122,.122,.071,calido)
   c(x,4.099,7.121,.311,.049,.315,calido)
  }
  d.esfera(-22.671,2.663,10.994,.066,.609,.645,metal)
  d.esfera(-22.639,2.663,10.994,.093,.528,.556,ventana)
  for(let j=0;j<48;j++){
   const cruz=t=>{const a=PI*t/24,r=.57+.124*sin(a*8);return [-16.841+r*cos(a),2.71+r*sin(a),6.407]}
   v(...cruz(j),...cruz(j+1),.041,dorado)
  }
  for(const x of [-16.416,-10.603,-9.417]){
   c(x,1.022,7.021,.983,.683,1.139,vino)
   c(x,1.541,6.656,.983,.602,.312,vino)
  }
  for(let j=0;j<3;j++)c(-11.238,.269-j*.117,12.901+j*.382,8.016,.378,.44,caliza)
  for(const x of [-18.041,-13.357,-7.823]){
   c(x,.965,7.267,1.912,.563,1.121,caliza)
   c(x,1.282,6.769,1.915,.677,.271,cal)
  }
 }
 d.adoquin(-11.746,17.563,8.697,9.543,0xb6ab9f)
 jardinera(-18.872,.203,16.682,3.165,.538)
 jardinera(-4.164,.174,18.188,4.266,.591)

 // Patio posterior. El espejo de agua queda entre las habitaciones y la tapia de paneles amarillos.
 c(9.449,-.258,-13.949,27.36,1.945,8.993,caliza)
 c(9.389,.74,-14.128,26.428,.158,7.776,0xd2bea2)
 c(9.419,1.36,-18.217,27.009,3.999,.317,gris)
 for(let i=0;i<10;i++){
  const x=-2.492+i*2.553
  c(x,2.485,-17.948,2.062,1.38,.286,i%2?0xe1a13b:0xabaeab,.148)
 }
 c(10.492,.848,-13.845,17.871,.092,5.679,azul)
 d.losa(10.492,.913,-13.845,17.904,5.695,mosaico,true)
 for(const s of [-1,1]){
  c(10.492,.907,-13.846+s*2.994,18.559,.177,.286,cal)
  if(s>0)c(19.619,.911,-13.838,.337,.189,6.177,cal)
 }
 d.esfera(1.55,.86,-13.845,2.38,.044,2.898,azul)
 const borde=t=>[1.55+2.362*cos(PI*(.5+t/16)),.911,-13.846+2.881*sin(PI*(.5+t/16))]
 for(let i=0;i<16;i++)v(...borde(i),...borde(i+1),.143,cal)
 c(7.482,.891,-10.417,5.711,.113,1.578,azul)
 c(19.953,2.686,-10.128,3.921,4.576,1.041,caliza)
 c(20.66,4.193,-13.661,4.484,.385,7.931,gris)
 c(22.614,2.655,-16.652,.342,4.437,.338,gris)
 c(17.934,2.385,-10.85,4.457,.201,1.138,antracita)
 d.cristalClaro(17.947,1.633,-11.383,3.774,1.453,.052,0xb1d8e8)
 c(9.191,1.947,-9.768,4.509,3.142,.168,cuero)
 for(let i=0;i<5;i++)c(9.121,1.286-.143*i,-9.926-.293*i,4.179,.155,.379,beige)
 for(let i=0;i<2;i++){
  const z=-14.28+i*1.19
  c(19.576,1.173,z,2.371,.198,.891,pizarra)
  for(let j=0;j<7;j++)c(20.151+j*.072,1.291+j*.094,z,.106,.176,.872,metal)
 }
 c(-2.451,1.151,-13.839,.081,.878,.087,gris)
 c(-2.451,1.59,-13.839,1.252,.136,1.107,cal)
 for(const s of [-1,1]){
  c(-2.467,1.109,-13.839+s*1.151,.854,.4,.812,beige)
  c(-2.467,1.511,-13.839+s*1.48,.813,.748,.191,cal)
 }

 // Recepción de listones, lámpara circular, asientos y escalera con alfombra.
 c(11.601,1.895,5.891,22.313,3.612,.182,cal)
 c(17.716,1.927,6.062,7.205,3.59,.216,0x503d31)
 c(17.724,.647,8.536,5.867,1.058,1.074,0x4a423e)
 c(17.724,1.212,8.536,5.966,.126,1.173,caliza)
 c(17.724,.187,8.54,5.985,.121,1.093,dorado)
 c(8.832,1.598,6.134,2.35,3.107,.337,gris)
 for(const s of [-1,1])c(8.835+.517*s,1.49,6.321,.989,2.672,.099,plata)
 for(let i=0;i<11;i++){
  const y=.246+i*.178,z=9.65-i*.312
  c(11.908,y-.078,z,2.537,.248,.371,antracita)
  c(11.907,y+.047,z,1.797,.064,.369,vino)
  if(d.detalle)c(11.919,y+.075,z+.127,2.413,.036,.054,dorado)
  for(const s of [-1,1]){
   const x=11.909+s*1.245
   v(x,y,z,x,y+.91,z,.036,dorado)
   if(i)v(x,y+.91,z,x,y+.732,z+.312,.061,cuero)
  }
 }
 for(const s of [-1,1]){
  const x=11.903+s*1.242
  d.tronco(x,.661,9.712,.106,.074,1.14,dorado)
  d.esfera(x,1.274,9.712,.127,.141,.127,oro)
 }
 for(const [x,z,r] of [[4.431,12.6,1],[7.973,12.6,-1],[4.431,9.942,1],[7.973,9.942,-1]]){
  c(x,.453,z,1.092,.562,1.171,caliza)
  c(x,.758,z,1.035,.204,1.122,beige)
  c(x-.442*r,.774,z,.267,.902,1.164,caliza)
  for(const s of [-1,1])c(x,.716,z+s*.508,1.097,.457,.184,caliza)
 }
 c(6.198,.421,11.247,1.448,.489,2.747,cuero)
 c(6.198,.717,11.247,1.549,.117,2.868,caliza)
 for(let i=0;i<8;i++){
  const a=PI*i/4,u=cos(a),w=sin(a)
  c(12.382+u*.903,.115,13.015+w*.903,.97,.017,.36,pizarra,-a)
  const b=a+PI/4
  v(12.382+u*1.23,.126,13.015+w*1.23,12.382+cos(b)*1.23,.126,13.015+sin(b)*1.23,.056,metal)
 }
 if(d.detalle){
  for(let i=0;i<46;i++)c(14.914+i*.125,.701,9.097,.029,.909,.068,plata)
  for(let i=0;i<35;i++)c(14.225+i*.205,1.914,6.202,.041,3.371,.108,i%8?cuero:calido)
  for(let i=0;i<24;i++){
   const a=i*PI/12,b=a+PI/12
   const anillo=(x,y,z,r,t)=>v(x+r*cos(a),y,z+r*sin(a),x+r*cos(b),y,z+r*sin(b),.035,t)
   anillo(12.349,3.166,13.11,1.172,oro)
   anillo(12.349,2.941,13.11,.833,oro)
   anillo(17.641,1.951,6.316,.788,dorado)
   d.esfera(12.349+1.17*cos(a),3.041,13.11+1.17*sin(a),.048,.143,.048,calido)
  }
  for(const x of [14.891,20.116]){
   d.tronco(x,1.452,8.477,.138,.203,.457,caliza)
   d.mata(x,1.632,8.477,.621,x,0x527335)
  }
  for(let i=0;i<5;i++)for(let j=0;j<3;j++)c(2.031+4.434*i,3.554,7.051+3.951*j,.242,.081,.242,calido)
 }
 d.orientar()
}

function toma(vista,nombre,u,h,v,i,j,inclinacion,campo){
 const [x,z]=punto(u,v),[a,b]=punto(i,j)
 return {vista,nombre,origen:[X,Z],ojo:[x,h,z],rumbo:atan2(a-x,z-b),inclinacion,campo}
}

const [x,z]=punto(-4.843,26.241),[a,b]=punto(11.838,17.463)
export const rioAmerican82=[{
 id:'riomar-american-golf',n:'Hotel American Golf',dir:'Calle 82 #58-41 · Riomar',
 x,z,a:atan2(a-x,z-b),elevacion:-.331,radio:168,
 ocultar:[[X,Z],[-1257.8,-1121.4]],fuente,dibujar:hotel,
 desnivel:[0,-1.1905],alturaJuego:13.96,pisosJuego:4,alto:16.083,
 edificio:{x:X,z:Z,h:13.96,ancho:46.04,nombre:'Hotel American Golf',encuadre:.439},
 alcance:'Fachada, centro de eventos, ala de dos niveles, recepción, escalera, piscina, remate posterior y local SALA según fotos. Profundidades, conexión interior y posición de la piscina aproximadas.',
 perspectivas:[
  toma('fachada','Vitral, balcones y marquesina',10.651,5.347,42.663,11.846,17.487,-.078,49),
  toma('entrada','Banderas y acceso',20.684,1.074,27.149,12.32,17.549,-.155,60),
  toma('recepcion','Recepción y escalera',10.732,1.764,15.158,15.262,7.13,.005,74),
  toma('eventos','Columnas del centro de eventos',-6.113,2.145,12.063,-14.772,8.795,-.029,75),
  toma('piscina','Patio con piscina',-.598,2.402,-15.171,10.132,-13.415,.06,66),
  toma('trasera','Vista elevada del hotel hacia la 58',38.54,10.211,-30.666,6.319,-10.221,-.062,82),
  toma('circular','Ventana circular sobre la piscina',7.022,11.144,-17.346,6.319,-10.221,-.197,43),
  toma('sala','SALA desde la carrera 58',-29.885,2.514,1.681,-23.104,2.198,.036,42),
  toma('farol','SALA · farol y piedra',-25.61,2.421,3.037,-23.075,4.346,-.148,42),
  toma('salon','SALA · luz y vinilos',-22.338,2.327,1.732,-17.627,1.931,.043,61),
  toma('billar','SALA · mesa de billar',-15.65,2.167,1.619,-11.896,1.658,.097,67),
  toma('ala','Ala baja hacia la carrera 59',38.45,7.946,26.177,28.543,12.963,.266,61)
 ]
}]
