// Carrera 55 de la calle 91 a la 94. La casa del pórtico tiene dos tomas
// de fachada. Los demás grados de identificación constan en rioPortico55.md.
const {sin,cos,PI,hypot,atan2}=Math
const blanco=0xf6f4ef,cal=0xe9e2d6,gris=0xbeb7ae,cemento=0x978d80,aluminio=0xcccac4,
      madera=0x442922,sombra=0x2d3130,ocre=0xcaac82,terracota=0xb4664e
const mapa=[
 // Centro X y Z, giro del frente, color del cuerpo, plantas y vértices del contorno.
 [-2343.6,-1464,2.449,blanco,1,[
  [-5.94,-2.74],[-7.9,-2.74],[-7.9,3.71],[-6.04,3.71],[-6.04,9.26],[1.38,9.26],
  [1.38,10.7],[7.97,10.7],[7.97,4.37],[6.5,4.37],[6.5,.2],[7.73,.2],[7.73,-10.68],[-5.94,-10.68]
 ]],
 [-2356.4,-1472.1,2.441,0xefe8db,3,[
  [-6.35,-11.53],[-6.35,9.8],[-2.29,9.8],[-2.29,11.59],[2.85,11.59],[2.85,9.77],
  [4.86,9.77],[4.86,6.26],[6.36,6.26],[6.36,-11.53]
 ]],
 [-2330.1,-1454.1,2.49,0xe6d1ae,2,[[-6.13,11.23],[6.09,11.23],[6.09,-11.12],[.94,-11.12],[.94,-6.02],[-6.13,-6.02]]],
 [-2313.6,-1448.1,2.49,0xe8e2d8,2,[[7.34,-1.04],[6.78,-1.04],[6.78,-5.95],[-7.27,-5.95],[-7.27,5.88],[1.35,5.88],[1.35,4.29],[7.34,4.29]]],
 [-2370.2,-1479.1,2.436,0xe3d2ba,2,[[-6.6,-9.69],[-6.6,9.68],[2.085,9.68],[2.085,7.27],[6.56,7.27],[6.56,-9.69]]],
 [-2384.4,-1487.2,2.467,0xe1d9c9,2,[[-6.65,9.7],[.73,9.7],[.73,8.44],[6.51,8.44],[6.51,-9.71],[-6.65,-9.71]]],
 [-2389.9,-1493.9,2.468,0xf1e7d4,3,[[-1.523,-6.58],[-1.523,6.48],[1.565,6.48],[1.565,-6.58]]],
 [-2398.7,-1492.1,2.469,0xe6dece,3,[[-6.78,-.765],[-3.66,-.765],[-3.66,12.52],[6.66,12.52],[6.66,-12.52],[1.045,-12.52],[1.045,-9.08],[-6.78,-9.08]]]
]

// La cornisa circular se compone de discos concéntricos. Las hornacinas
// tienen fondo y un borde sombreado en vez de una textura pegada.
function portico(d){
 const cx=-.932,cz=10.694
 function medio(r,y,h,t){
  d.superficie(cx,y,cz,'Pórtico · cornisa',T=>{
   const s=new T.Shape()
   s.moveTo(-r,0)
   for(let k=0;k<=32;k++)s.lineTo(-r*cos(k*PI/32),-r*sin(k*PI/32))
   s.closePath()
   const geom=new T.ExtrudeGeometry(s,{depth:h,bevelEnabled:false})
   return {geometria:geom.rotateX(-PI/2)}
  },t)
 }
 medio(1.946,2.925,.487,blanco)
 medio(1.985,3.412,.084,cal)
 medio(1.964,3.496,1.175,blanco)
 medio(2.004,4.671,.155,cal)
 medio(2.073,4.826,.088,blanco)
 if(d.detalle){
  d.superficie(cx,4.065,cz,'Pórtico · relieves',T=>{
   const pos=[]
   // Molduras estrechas con extremos redondos sobre el tambor.
   for(let i=-5;i<=5;i++){
    const a=i*.266
    const p=(u,v,l)=>[u*cos(a)+l*sin(a),v,l*cos(a)-u*sin(a)]
    const aro=(j,s,l)=>{
     const t=PI*((j%10)/9+(j>9?1:0))
     return p(s*cos(t),s*sin(t)+(j>9?-.219:.219),l)
    }
    for(let j=0;j<20;j++){
     const n=(j+1)%20
     const a=aro(j,.123,1.974),b=aro(n,.123,1.974)
     const e=aro(j,.1,1.967),f=aro(n,.1,1.967)
     pos.push(...a,...b,...f,...a,...f,...e,...p(0,0,1.967),...e,...f)
    }
   }
   const g=new T.BufferGeometry()
   g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.computeVertexNormals()
   return {geometria:g}
  },0xe2ddd2)
 }
 for(const x of [cx-1.098,cx+1.098]){
  const f=(y,r,h,t=blanco)=>d.tronco(x,y,11.345,r,r,h,t)
  f(.344,.329,.464)
  f(.589,.29,.047,cal)
  f(.647,.264,.073)
  f(1.774,.226,2.222)
  f(2.815,.269,.074,cal)
  f(2.89,.317,.084)
 }
 for(const [x,z] of [[cx,11.841],[cx,9.623],[-4.317,8.576],[4.477,10.377]]){
  d.tronco(x,2.891,z,.124,.124,.059,madera)
  d.esfera(x,2.783,z,.117,.106,.117,0xffe6b0)
  if(d.detalle)d.cieloRaso(x,2.778,z,.099,.086,.099,0xffe7ad)
 }
}
// Paños superiores con el árido a escala de las gradas. Una sola malla
// de detalle, sin una segunda escalera ni cambios en la colisión.
function gradas(d){
 d.superficie(0,0,0,'Pórtico · granito lavado',T=>{
  const p=[],uv=[],ind=[]
  function cara(x,y,z,w,f){
   const i=p.length/3,l=x-w*.5,r=x+w*.5
   p.push(l,y,z,r,y,z,r,y,z+f,l,y,z+f)
   uv.push(0,f,1,f,1,0,0,0)
   ind.push(i,i+2,i+1,i,i+3,i+2)
  }
  cara(-4.456,.296,6.913,3.13,2.593)
  cara(-.886,.304,8.469,3.296,3.558)
  cara(-.878,.436,8.446,2.353,1.095)
  for(let j=0;j<5;j++)cara(-.928,.139-.145*j,12.032+.404*j,2.432,.389)
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(p,3))
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  g.setIndex(ind)
  g.computeVertexNormals()
  return {geometria:g,granito:true}
 })
}
function construir(d,k){
 const [X,Z,A,tono,pisos,planta]=mapa[k],h=pisos*3.12
 d.orientar(X,Z,A)
 const c=(x,y,z,w,b,f,t,a=0)=>d.caja(x,y,z,w,b,f,a,t)
 function cuerpo(l,r,z,v,b=-1.16,y=h,t=tono){
  c((l+r)*.5,(y+b)*.5,(z+v)*.5,r-l,y-b,v-z,t)
 }
 function cara(x,z,g=0){
  const m=cos(g),s=sin(g)
  const b=(u,y,v,w,l,f,t)=>c(x+u*m+v*s,y,z-u*s+v*m,w,l,f,t,g)
  function ventana(u,y,w,l,i,n=Math.ceil(w/1.18),t=aluminio){
   const vidrios=[0x445353,0x404746,0x365752,0x3c464b,0x596466,0x36403f,0x40595b]
   b(u,y,.036,w+.126,l+.114,.089,t)
   b(u,y,.106,w,l,.066,vidrios[i%7])
   if(l<2.13)b(u,y-.5*l-.081,.155,w+.224,.096,.304,blanco)
   if(!d.detalle)return
   for(let j=1;j<n;j++)b(u+(j/n-.5)*w,y,.151,.042,l,.044,t)
   if(i%3===0)b(u+.312*w,y,.146,w*.338,l-.05,.012,0x989187)
   if(w>2.1&&l<2)b(u,y+.5*l-.319,.161,w,.047,.045,t)
   d.cristalClaro(x+u*m+.189*s,y,z-u*s+.189*m,w-.015,l-.014,.016,0x9aafb1,g)
  }
  function serie(u,w,i,desde=0,al=1.375){
   for(let j=desde;j<pisos;j++)ventana(u,1.702+j*3.12,w,al,i+j)
  }
  return {b,ventana,serie}
 }
 function acceso(x,z,l,t){
  const r=cara(0,z)
  r.b(x,1.354,.052,1.996,2.615,.161,t)
  r.b(x,1.324,.149,1.692,2.423,.093,madera)
  r.b(x,1.305,.219,.039,.548,.076,aluminio)
  if(d.detalle){
   for(const s of [-1,1]){
    r.b(x+s*.442,1.369,.218,.693,1.861,.061,0x644133)
    r.b(x+s*.761,1.326,.221,.036,2.377,.065,ocre)
   }
   r.b(x+1.129,1.581,.088,.161,.361,.141,sombra)
  }
  r.b(x,2.795,l*.5,2.566,.193,l,blanco)
  r.b(x,-.613,l*.5,2.477,1.566,l+.039,cemento)
  for(let j=0;j<4;j++)r.b(x,-.633-j*.051,l+.164+.316*j,2.457,1.291-j*.125,.33,cal)
  d.adoquin(x,z+l+4.997,2.468,7.635,0xc0b5a3)
 }
 function garaje(x,z,w,t){
  const f=cara(0,z)
  f.b(x,1.145,.076,w,2.814,.181,sombra)
  f.b(x,1.142,.169,w-.199,2.654,.09,t)
  if(d.detalle){
   for(let j=0;j<14;j++)f.b(x,-.107+j*.195,.226,w-.212,.019,.049,sombra)
   f.b(x,.703,.259,.356,.061,.046,gris)
  }
  d.adoquin(x,z+5.902,w,11.64,0xb8b0a4,null,true)
 }
 function jardin(x,z,w,n){
  c(x,-.678,z,w,1.665,1.154,cal)
  c(x,.143,z,w-.148,.088,1.056,0x594636)
  for(let j=0;j<n;j++)d.mata(x+w*((j+.5)/n-.5),.191,z+.125*sin(j),.656+.109*sin(j*3.71),j*2.31,[0x677e44,0x92a154,0x51743c][j%3])
 }
 function contorno(t,b){
  for(let i=0;i<planta.length;i++){
   const [u,z]=planta[i],[v,w]=planta[(i+1)%planta.length]
   const l=hypot(v-u,w-z),a=atan2(z-w,v-u)
   const borde=(y,r,f,q)=>c((u+v)*.5,y,(w+z)*.5,l+.064,r,f,q,a)
   borde(h+.131,.334,.166,t)
   borde(-.613,1.758,.096,cemento)
   if(d.detalle){
    borde(h+.321,.058,.197,b)
    for(let j=1;j<pisos;j++)borde(3.12*j,.178,.112,blanco)
   }
  }
 }
 if(k===0){
  // La planta se retranquea tres veces. Frente bajo, terraza a la izquierda
  // y vano del garaje a la derecha con el fondo abierto a la vista.
  cuerpo(-5.94,7.73,-10.68,.2)
  cuerpo(-7.9,-5.94,-2.74,.2)
  cuerpo(-7.9,6.5,.2,3.71)
  cuerpo(-6.04,6.5,3.71,4.37)
  cuerpo(-6.04,1.38,4.37,6.777)
  cuerpo(-2.869,1.38,6.777,8.363)
  cuerpo(-6.04,1.38,6.777,9.26,2.925,4.216)
  cuerpo(-2.869,1.38,9.26,10.701,2.925,4.697)
  cuerpo(1.38,7.97,4.37,10.7,2.925,4.163)
  cuerpo(1.38,1.831,4.37,10.7,-.821,2.925)
  cuerpo(7.469,7.97,4.37,10.7,-.821,2.925)
  cuerpo(6.5,7.47,4.37,4.625,-.821,2.925)
  c(4.678,1.321,4.439,5.636,3.175,.156,0x393632)
  c(7.434,1.353,7.245,.088,2.874,5.847,0x5c5851)
  c(4.671,-.556,7.54,5.625,1.227,6.32,0x9c988e)
  c(4.668,2.731,10.394,5.539,.393,.491,cemento)
  for(const s of [-1,1])c(4.639+s*2.733,1.264,10.378,.096,2.569,.105,sombra)
  for(const [x,w,z] of [[-4.456,3.217,9.26],[4.651,6.665,10.7]]){
   c(x,3.453,z+.013,w,.018,.044,gris)
   c(x,4.143,z+.044,w+.069,.061,.124,cal)
   c(x,4.195,z+.051,w+.073,.066,.164,blanco)
  }
  c(-5.843,1.479,7.991,.375,3.007,2.492,blanco)
  const f=cara(0,6.777)
  f.b(-4.289,2.186,.176,2.787,.047,.033,blanco)
  f.b(-4.289,.957,.176,2.787,.047,.033,blanco)
  f.ventana(-4.289,1.534,2.792,2.241,1,4,blanco)
  const e=cara(0,8.363)
  e.b(-.934,1.659,.053,1.957,2.536,.214,madera)
  e.b(-.938,1.621,.197,1.752,2.367,.119,0x2b1914)
  e.b(-.452,1.559,.272,.033,.327,.043,gris)
  e.b(-2.316,1.426,.098,.108,.17,.085,cemento)
  portico(d)
  if(d.detalle)gradas(d)
  c(-3.626,-.518,8.138,4.845,1.615,2.772,cal)
  c(-.877,-.457,10.197,3.318,1.512,3.685,cal)
  c(-.878,.36,8.967,2.37,.142,1.163,blanco)
  for(let j=0;j<5;j++)c(-.928,-.523-.086*j,12.217+.404*j,2.453,1.314-.118*j,.416,cal)
  c(-4.242,-.467,11.877,3.793,1.286,4.758,0x739249)
  c(-2.281,-.315,12.973,.185,1.317,2.654,blanco)
  d.adoquin(-.947,18.346,2.47,9.279,0xd3cabc)
  d.adoquin(4.651,16.508,5.57,11.664,0xb9b4a8,null,true)
  jardin(1.389,13.896,2.136,5)
  for(let i=0;i<10;i++)d.esfera(.663+.409*(i%5),.743,13.586+.526*(i%2),.869,.651,.866,[0x779439,0x658632,0x638139][i%3])
  if(d.detalle){
   for(let i=0;i<33;i++){
    const a=i*2.398,v=13.883+.664*sin(a),x=.752+.497*cos(a)
    d.racimo(x,1.116+.232*sin(i*4.72),v,.339+.077*cos(i),a,i%4?0xf3f0dc:0xd4d9ad)
   }
   for(let i=0;i<32;i++)d.esfera(.371+2.209*(.5+.5*cos(i*7.93)),1.285+.061*sin(i*4.21),14.557+.081*cos(i*2.307),.076,.056,.069,i%4?0xf5f0df:0xdfa6b2)
   for(const j of [-1,1]){
    c(-4.616+.337*j,.578,8.545,.065,.567,.052,0x77422b)
    c(-4.616+.337*j,.846,8.362,.083,.072,.562,0x77422b)
    c(-4.616+.337*j,.365,8.266,.087,.074,.878,0x77422b)
   }
   c(-4.616,.712,8.246,.687,.19,.555,0xb69c79)
   c(-4.616,.946,7.957,.704,.642,.125,0x80482a)
  }
  for(let i=0;i<4;i++)d.mata(-5.883+.166*i,.196,9.761+.256*i,1.128+i*.236,i*2.26,0x4e6b3e)
  for(const u of [-5.733,-1.566,3.447])cara(0,-10.68,PI).serie(u,2.168,2)
  cara(-7.9,0,-PI*.5).serie(.533,2.991,5)
  cara(7.73,0,PI*.5).serie(4.382,2.388,6)
 }else if(k===1){
  // Los dos paños que se cruzan junto al garaje se leen en la foto de 91-63.
  cuerpo(-6.35,6.36,-11.53,6.26)
  cuerpo(-6.35,4.86,6.26,9.77)
  cuerpo(-2.29,2.85,9.77,11.59)
  contorno(tono,blanco)
  const ala=cara(0,9.77),torre=cara(0,11.59),lado=cara(-6.35,0,-PI*.5)
  acceso(.364,11.59,2.277,cal)
  garaje(-4.331,9.77,3.388,gris)
  torre.serie(.312,3.589,1,1,1.883)
  ala.serie(3.861,1.141,4)
  for(let j=1;j<3;j++){
   const y=j*3.12
   ala.ventana(-4.455,y+1.573,3.541,2.123,j+3,4)
   lado.ventana(8.549,y+1.573,2.18,2.123,j+3,2)
   ala.b(-4.331,y+2.813,.147,4.559,.554,.691,blanco)
   lado.b(8.332,y+2.813,.142,3.411,.554,.687,blanco)
   ala.b(-4.475,y+.414,.095,3.933,.226,.356,cal)
   torre.b(.308,y+.241,.183,4.28,.311,.567,cal)
   if(d.detalle)for(let i=0;i<6;i++)torre.b(.286,y+.482+i*.121,.427,4.162,.038,.048,aluminio)
  }
  for(const u of [-8.339,-3.096,2.319])lado.serie(u,1.733,3)
  cara(6.36,0,PI*.5).serie(4.263,1.364,6)
  for(const u of [-4.173,.067,4.362])cara(0,-11.53,PI).serie(u,2.365,4)
  jardin(3.85,12.934,2.573,4)
  d.arbol(-6.317,16.012,6.572,'palma')
 }else if(k===2){
  cuerpo(-6.13,6.09,-6.02,11.23)
  cuerpo(.94,6.09,-11.12,-6.02)
  contorno(tono,ocre)
  const frente=cara(0,11.23)
  acceso(-1.864,11.23,2.796,terracota)
  garaje(3.269,11.23,4.938,0x9c8065)
  frente.serie(-4.583,1.946,5)
  frente.serie(-1.902,1.458,2,1)
  frente.serie(3.127,3.416,1,1)
  frente.b(2.958,3.415,.473,5.902,.397,1.178,blanco)
  frente.b(2.958,3.919,1.024,5.829,.613,.125,ocre)
  for(let i=0;i<3;i++)frente.b(2.958,4.298+i*.107,1.022,5.836,.039,.055,cal)
  frente.b(-.184,3.066,.16,.417,6.197,.462,terracota)
  jardin(-4.616,13.19,2.525,4)
  for(const x of [-3.163,1.824,7.882])cara(-6.13,0,-PI*.5).serie(x,1.667,3)
  cara(0,-11.12,PI).serie(-3.416,2.641,2)
  cara(0,-6.02,PI).serie(2.676,3.132,6)
 }else if(k===3){
  cuerpo(-7.27,6.78,-5.95,-1.04)
  cuerpo(-7.27,7.34,-1.04,4.29)
  cuerpo(-7.27,1.35,4.29,5.88)
  contorno(blanco,cemento)
  acceso(-2.056,5.88,3.391,0xc6b096)
  garaje(4.479,4.29,4.836,0x797468)
  const alto=cara(0,5.88)
  alto.serie(-5.31,2.371,1)
  alto.serie(-.189,1.876,4)
  alto.serie(-2.289,1.298,5,1)
  cara(0,4.29).serie(4.716,3.973,2,1)
  alto.b(-2.837,5.894,.262,9.068,.307,.944,blanco)
  for(const s of [-1,1])alto.b(-2.026+1.377*s,1.261,3.179,.198,3.042,.249,cemento)
  if(d.detalle)for(let j=0;j<13;j++)alto.b(-6.653+j*.286,3.079,.447,.067,.184,.91,ocre)
  for(const u of [-4.466,-.884,3.528])cara(0,-5.95,PI).serie(u,2.314,6)
  cara(-7.27,0,-PI*.5).serie(1.163,2.138,3)
  jardin(-5.196,9.673,3.451,5)
  d.arbol(1.183,13.411,5.924)
 }else if(k===4){
  cuerpo(-6.6,6.56,-9.69,7.27)
  cuerpo(-6.6,2.085,7.27,9.68)
  contorno(blanco,ocre)
  const f=cara(0,9.68)
  acceso(.055,9.68,2.554,cal)
  f.serie(-4.029,3.383,1)
  f.serie(-.027,1.581,3,1)
  garaje(4.352,7.27,3.616,0x735744)
  cara(0,7.27).serie(4.185,2.563,3,1)
  for(const u of [-6.278,-1.682])f.b(u,3.065,.144,.389,6.329,.409,terracota)
  f.b(-3.949,3.098,.416,4.847,.268,1.114,blanco)
  for(let i=0;i<4;i++)f.b(-3.949,3.378+i*.229,.923,4.837,.059,.082,ocre)
  if(d.detalle)for(let j=0;j<14;j++)f.b(-6.196+j*.347,3.703,.939,.041,.824,.038,aluminio)
  for(const x of [-6.464,.114,5.506])cara(-6.6,0,-PI*.5).serie(x,1.644,4)
  for(const u of [-3.422,.133,4.262])cara(0,-9.69,PI).serie(u,2.278,0)
  jardin(-4.077,12.311,4.042,6)
  d.arbol(-4.97,16.154,6.135)
 }else if(k===5){
  cuerpo(-6.65,6.51,-9.71,8.44)
  cuerpo(-6.65,.73,8.44,9.7)
  contorno(tono,gris)
  acceso(-1.226,9.7,3.495,cemento)
  garaje(3.849,8.44,4.675,0x797b73)
  const f=cara(0,9.7)
  f.serie(-4.759,2.775,2)
  f.serie(-1.167,1.652,3,1)
  f.b(-2.988,3.138,.15,.337,6.268,.379,blanco)
  f.b(-3.118,5.916,.197,7.808,.266,.69,cal)
  const r=cara(0,8.44)
  r.serie(3.887,3.082,1,1)
  for(const x of [1.642,6.011])r.b(x,2.845,.592,.221,6.877,1.399,cemento)
  r.b(3.791,3.233,.538,5.613,.364,1.588,cal)
  if(d.detalle)for(let j=0;j<5;j++)r.b(3.678,4.562+j*.23,.759,5.084,.092,.207,gris)
  for(const u of [-4.269,.315,4.357])cara(0,-9.71,PI).serie(u,2.565,1)
  cara(-6.65,0,-PI*.5).serie(-3.472,2.429,4)
  jardin(-4.743,12.92,3.216,5)
 }else if(k===6){
  // La pieza estrecha se conserva libre de la casa y del cuerpo de tres pisos.
  // No hay registro suficiente para atribuirle una puerta ni un acceso común.
  cuerpo(-1.523,1.565,-6.58,6.48)
  contorno(cal,gris)
  const f=cara(0,6.48)
  f.serie(.019,1.255,6,0,1.839)
  for(let j=0;j<3;j++){
   f.b(.04,.632+3.12*j,.068,2.248,.428,.239,cemento)
   if(d.detalle)for(let i=0;i<6;i++)f.b(.04,3.12*j+.46+i*.066,.201,2.169,.027,.068,aluminio)
  }
 }else{
  cuerpo(-6.78,6.66,-9.08,-.765)
  cuerpo(-3.66,6.66,-.765,12.52)
  cuerpo(1.045,6.66,-12.52,-9.08)
  contorno(blanco,gris)
  const f=cara(0,12.52)
  acceso(-.855,12.52,2.916,cemento)
  garaje(3.797,12.52,4.297,0x827a70)
  f.serie(-2.982,.789,2,0,1.863)
  f.serie(-.897,1.653,4,1)
  for(let j=1;j<3;j++){
   const y=3.12*j
   f.ventana(3.576,y+1.624,3.563,1.947,1+j,4)
   f.b(3.646,y+.181,.512,5.169,.364,1.177,cal)
   f.b(3.646,y+.626,1.013,5.113,.689,.137,tono)
   for(let i=0;i<3;i++)f.b(3.646,y+1.026+i*.129,1.084,5.111,.053,.073,aluminio)
  }
  f.b(.734,4.733,.188,.437,9.426,.418,0xbb9d7f)
  cara(0,-12.52,PI).serie(-3.564,2.539,1)
  cara(0,-9.08,PI).serie(2.197,2.824,4)
  cara(-6.78,0,-PI*.5).serie(-5.187,1.593,3)
  jardin(-2.848,16.969,1.379,2)
  d.arbol(6.541,18.593,5.77,'palma')
 }
 d.orientar()
}

const galeria='https://co.inmuebles.eu.org/propiedad/43145-casa-en-venta-altos-de-riomar-barranquilla'
function sitio(k,id,n,dir,cam,tomas,alcance,fuente=galeria){
 const [X,Z,a,,pisosJuego,planta]=mapa[k],h=3.12*pisosJuego
 const g=(u,v)=>[X+u*cos(a)+v*sin(a),Z-u*sin(a)+v*cos(a)]
 const [m,l,p,r,elevacion]=cam,[x,z]=g(m,l),[t,s]=g(p,r)
 const perspectivas=tomas.map(([vista,nombre,u,Y,v,o,j,inclinacion,campo])=>{
  const [i,b]=g(u,v)
  return {vista,nombre,origen:[X,Z],ojo:[i,Y,b],rumbo:atan2(o-u,v-j)-a,inclinacion,campo}
 })
 const xs=planta.map(p=>p[0]),ancho=Math.max(...xs)-Math.min(...xs)
 return {id:'riomar-'+id,n,dir:dir+' · Altos de Riomar',x,z,a:atan2(t-x,z-s),elevacion,radio:137,
  ocultar:[[X,Z]],alturaJuego:h,pisosJuego,alto:k?h+.35:4.914,
  edificio:{x:X,z:Z,h,ancho,nombre:n,encuadre:.435},perspectivas,
  dibujar:d=>construir(d,k),fuente,alcance}
}
const tramo='Carrera 55 entre calles 91 y 94'
export const rioPortico55=[
 sitio(0,'casa-portico-55','Casa del pórtico circular','Carrera 55 #91-63',
  [-2.586,27.844,-.994,9.893,-.109],[
   ['columnas','Marquesina y garaje',-3.79,1.72,17.154,-.051,10.13,-.163,52],
   ['terraza','Terraza y salón',-1.435,1.413,16.461,-2.882,8.25,-.035,39],
   ['cornisa','Planta y cornisa semicircular',-7.276,11.381,20.624,.186,7.545,.491,54]
  ],'Pórtico, columnas, ventana, garaje y jardín contrastados con dos vistas. Escala estimada sobre la planta de un nivel. Falta el fondo y el interior.'),
 sitio(1,'ventana-esquina-55','Edificio de ventana esquinera',tramo,
  [-3.352,28.652,-2.691,9.96,-.184],[
   ['esquina','Costado hacia la casa del pórtico',-12.444,6.487,16.073,-5.397,8.973,-.136,39]
  ],'La foto de la casa vecina muestra parcialmente la esquina superior clara y el vidrio. Las demás caras, la puerta y la distribución son estimaciones.'),
 sitio(2,'ala-patio-55','Casa con ala posterior',tramo,
  [-1.846,28.015,-1.279,11.22,-.146],[
   ['ala','Ala posterior y terraza',-8.127,17.522,-17.449,1.206,-4.695,.669,56]
  ],'Dos pisos y contorno en L. La pista 91-45 coincide con registros de esa dirección. Acceso y fachada estimados sin foto propia.',
  'https://www.openstreetmap.org/way/675029990'),
 sitio(3,'patio-bajo-55','Casa del frente escalonado',tramo,
  [-1.495,23.485,-1.83,5.822,-.146],[],
  'Dos niveles con retranqueo junto al lindero lateral. Sin verificación visual del inmueble ni de la placa.',
  'https://www.openstreetmap.org/way/675029991'),
 sitio(4,'voladizo-55','Casa del entrante lateral',tramo,
  [.163,29.972,-1.243,9.68,-.133],[],
  'Dos pisos y retranqueo lateral en la planta. Las ventanas, el garaje y los materiales se estimaron. Sin foto propia.',
  'https://www.openstreetmap.org/way/675029987'),
 sitio(5,'dos-panos-55','Casa de dos paños',tramo,
  [-1.437,29.931,-1.403,9.7,-.129],[],
  'La numeración cercana 91-101 figura en un directorio. Conserva dos plantas. Queda por confirmar la fachada desde la calle.',
  'https://www.openstreetmap.org/way/675029988'),
 sitio(6,'ala-estrecha-55','Cuerpo estrecho sobre la 55',tramo,
  [.053,26.442,.024,6.477,-.193],[],
  'Planta independiente de tres niveles. Falta comprobar si forma parte del edificio vecino. Sin puerta atribuida ni foto propia.',
  'https://www.openstreetmap.org/way/675179488'),
 sitio(7,'vecina-pietra-55','Edificio junto a Pietra Blanca',tramo,
  [-.796,32.514,.121,12.514,-.191],[
   ['medianera','Relación entre los dos volúmenes',-10.146,13.659,25.914,-1.373,7.589,.328,48]
  ],'Tres pisos y patio posterior irregular. El punto cercano 91-123 se conserva como pista. Sin foto frontal ni acceso común acreditado.',
  'https://www.openstreetmap.org/way/675030002')
]
