// Carrera 58, carrera 59 y calle 90. El eje +Z mira a la vía de cada predio.
// Fotografías, identificación y aproximaciones en source/barranquilla/norte/rioVillas.md.
const {sin,cos,atan2,hypot,PI}=Math
const cal=0xf5f3eb,blanco=0xf5f4ef,hierro=0x25252b,cedro=0x663f34,caoba=0x482c2a,
      inox=0xb3b9b8,negro=0x232129,humo=0x364151,cristal=0x495e71,arena=0xc8bda8
function taller(d){
 const caja=(u,y,v,w,h,l,c,a=0)=>d.caja(u,y,v,w,h,l,a,c)
 function vidrio(x,y,z,w,h,n,c=cristal,perfil=inox){
  caja(x,y,z,w,h,.115,c)
  if(!d.detalle)return
  for(let k=0;k<=n;k++)caja(x+w*(k/n-.5),y,z+.078,.055,h,.052,perfil)
  for(const s of [-1,1])caja(x,y+s*h/2,z+.078,w+.056,.057,.055,perfil)
 }
 function seto(x,y,z,w){
  const n=d.detalle?Math.ceil(w*2.65):Math.ceil(w)
  for(let j=0;j<n;j++){
   const u=x+((j+.5)/n-.5)*w
   d.esfera(u,y,z,.643*w/n,.256+.075*sin(j*16.24),.355,j%3?0x4e6f31:0x748d45)
  }
 }
 // Arcos y volutas en un plano vertical, expresados en metros.
 function arco(x,y,z,w,h,r,c,inicio=0,fin=PI,n=10){
  const punto=t=>[x+w*cos(t),y+h*sin(t),z]
  for(let j=0;j<n;j++){
   const t=inicio+(fin-inicio)*j/n
   d.viga(...punto(t),...punto(t+(fin-inicio)/n),r,c)
  }
 }
 return {caja,vidrio,seto,arco}
}

function casa58(d){
 d.orientar(-1847.8,-1391.6,-.692)
 const {caja,vidrio,seto,arco}=taller(d)
 const marfil=0xe1ddd0,arcilla=0xb45942
 caja(0,2.62,-.54,13.148,7.24,12.526,cal)
 caja(1.892,2.731,6.183,9.337,6.974,1.051,cal)
 caja(-.038,6.261,-.13,13.304,.186,13.51,marfil)
 // Puerta y hojas vidriadas del segundo piso bajo el alero curvo.
 for(const y of [1.761,4.669]){
  vidrio(-4.582,y,5.765,3.369,2.298,6,humo,caoba)
  for(const x of [-5.413,-3.75]){
   caja(x,y-.724,5.851,1.609,.851,.092,caoba)
   if(!d.detalle)continue
   caja(x,y-.714,5.916,1.379,.614,.082,cedro)
   arco(x,y-.379,5.906,.811,.195,.061,cedro)
  }
  for(const x of [-6.253,-4.583,-2.913])caja(x,y,5.886,.109,2.343,.125,caoba)
 }
 // La foto desde el balcón permite seguir la baranda de piedra en planta.
 // Cada machón se modela con collarines, cuerpo torneado y pie cuadrado.
 const curva=t=>7.966-1.135*t*t,tramos=d.detalle?18:8
 for(let j=0;j<tramos;j++){
  const t=j*2/tramos-1,u=t+2/tramos,b=curva(t),B=curva(u)
  const w=4.161/tramos,x=-4.551+(t+u)*1.04,z=(b+B)/2
  const l=hypot(w,B-b),a=atan2(b-B,w)
  for(const y of [3.247,6.209]){
   caja(x,y,(5.665+z)/2,w+.006,.218,z-5.665,cal)
   caja(x,y,z,l+.026,.315,.167,marfil,a)
   caja(x,y+.154,z,l+.024,.07,.21,cal,a)
  }
  caja(x,3.535,z,l+.022,.263,.167,cal,a)
  caja(x,4.337,z,l+.023,.117,.225,cal,a)
  d.tronco(x,3.966,z,.062,.057,.673,marfil)
  if(d.detalle){
   d.esfera(x,3.866,z,.104,.126,.106,cal)
   for(const h of [3.705,4.204])caja(x,h,z,.148,.117,.145,cal,a)
   for(const h of [3.759,3.958,4.162])d.tronco(x,h,z,.086,.084,.046,marfil)
  }
 }
 for(const x of [-6.351,-2.756]){
  d.tronco(x,4.711,6.645,.149,.135,2.841,cal)
  for(const y of [3.541,5.991])d.tronco(x,y,6.645,.183,.186,.138,marfil)
 }
 d.esfera(-4.559,6.033,6.774,.138,.071,.138,arena)
 // Rosetón entre la ventana estrecha y la abertura lateral con reja.
 for(const [x,y,w,h] of [[-.881,1.774,2.205,1.393],[1.678,1.777,1.804,1.39],
  [-.124,4.895,1.26,.711],[4.651,4.795,1.657,1.23]]){
  vidrio(x,y,6.759,w,h,3,humo,caoba)
  if(d.detalle)for(let j=1;j<=8;j++)caja(x+w*(j/9-.5),y,6.887,.024,h,.024,hierro)
 }
 caja(4.804,1.718,6.763,3.499,2.486,.155,caoba)
 if(d.detalle){
  for(let k=0;k<16;k++)caja(3.204+.211*k,1.712,6.865,.168,2.327,.064,cedro)
  arco(1.343,4.965,6.782,.332,.332,.047,marfil,0,2*PI,22)
  for(let j=0;j<8;j++)d.esfera(1.343+.163*cos(j*PI/4),4.965+.163*sin(j*PI/4),6.791,.075,.075,.046,arena)
  for(const s of [-1,1])for(const z of [-4.56,-.721,3.892]){
   caja(s*6.609,4.653,z,.128,1.462,1.834,humo)
   for(let k=0;k<6;k++)caja(s*6.695,4.654,z-.777+k*.308,.051,1.484,.053,caoba)
  }
 }
 // Pérgola sobre baldosa rojiza al fondo.
 vidrio(-2.751,1.228,-6.839,3.822,2.314,4,humo,caoba)
 caja(0,-.111,-8.532,12.886,.186,3.561,arcilla)
 for(const x of [-6.346,.117,6.346])caja(x,1.266,-10.142,.159,3.043,.164,marfil)
 caja(0,2.756,-10.135,12.986,.238,.178,marfil)
 if(d.detalle)for(let k=0;k<=31;k++)caja(-6.324+k*.408,2.802,-8.52,.073,.144,3.648,cal)
 // Reja de la calle. El arco de mampostería enmarca dos hojas de hierro.
 const puerta=-4.648,v=14.851
 for(const x of [-6.731,-2.565,.018,2.54,5.081,7.619]){
  const alto=x<0?2.876:2.518
  caja(x,alto*.5+.221,v,.376,alto+.588,.396,cal)
  for(const [h,w] of [[.589,.49],[alto+.363,.474],[alto+.502,.548]])caja(x,h,v,w,.127,w,marfil)
  if(x<0){
   d.tronco(x,3.487,v,.108,.085,.214,marfil)
   d.esfera(x,3.618,v,.118,.167,.117,cal)
  }
 }
 arco(puerta,3.304,v,2.074,.591,.141,cal,0,PI,16)
 if(d.detalle)arco(puerta,3.344,v+.099,2.087,.599,.046,marfil,0,PI,16)
 for(const h of [.599,1.521,2.774,2.956])caja(puerta,h,v,3.931,.042,.056,hierro)
 for(const s of [-1,1]){
  for(const u of [.033,1.257,1.904])caja(puerta+s*u,1.77,v,.045,2.381,.048,hierro)
  if(!d.detalle)continue
  // Volutas en espejo. Una curva continua se enrolla desde cada hoja.
  for(const t of [-1,1]){
   const h=t>0?2.144:1.079
   function espiral(r){
    const a=r*PI*2.93,l=.606-.533*r
    return [puerta+s*(.661-l*cos(a)),h+t*l*sin(a),v+.027]
   }
   for(let k=0;k<24;k++)d.viga(...espiral(k/24),...espiral((k+1)/24),.021,hierro)
   for(const signo of [-1,1])arco(puerta+s*1.58+signo*.134,1.584+.145*t,v,.128,.133,.022,hierro,0,2*PI,9)
  }
  for(let k=0;k<3;k++)caja(puerta+s*(1.302+.279*k),2.379,v,.024,.755,.023,hierro)
  for(const t of [-1,1])d.viga(puerta+s*.025,1.567,v,puerta+s*1.154,1.577+t*1.048,v,.017,hierro)
  arco(puerta+s*.698,2.969,v,.68,.324,.025,hierro)
 }
 arco(puerta,2.969,v,1.742,.678,.031,hierro)
 caja(2.526,.376,v,9.943,.68,.297,cal)
 for(const [x,w] of [[2.543,10.064],[-8.005,2.221],[8.948,2.523]]){
  for(const y of [.75,2.681,2.846])caja(x,y,v,w,.062,.055,hierro)
  const n=Math.ceil(w/.182)
  for(let k=0;k<=n;k++)caja(x+w*(k/n-.5),1.748,v,.035,2.326,.038,hierro)
  if(!d.detalle)continue
  const m=Math.floor(w/.74)
  for(let k=0;k<m;k++)arco(x+w*((k+.5)/m-.5),2.853,v,w/(m*2),.322,.022,hierro,0,PI,7)
 }
 d.adoquin(puerta,12.732,4.353,13.873,arcilla)
 d.adoquin(8.537,12.979,3.647,13.445,arcilla)
 seto(2.216,.773,13.614,8.607)
 for(const [x,z,h] of [[-.416,16.852,6.87],[1.165,17.47,7.426],[3.179,16.82,6.481],[5.519,17.105,7.322]]){
  d.arbol(x,z,h,'palma')
 }
 d.orientar()
}

// La entrada del 84-78 es independiente de la casa. Entre ambas hay una
// explanada de adoquines, una escalera ancha y un jardín de palmas de abanico.

// Cancha en la cubierta. La vista desde Duville permite separar el paño
// naranja de la franja de servicios que sobresale por el lado del jardín.
function polvoDeLadrillo(T){
 const W=640,H=288,px=new Uint8Array(W*H*4)
 let semilla=8478
 const ruido=()=>{semilla=(Math.imul(1664525,semilla)+1013904223)>>>0;return semilla/4294967296}
 for(let j=0;j<H;j++){
  const z=(j+.5)*14.31/H-7.155
  const barrido=ruido()*4.8+sin(z*21)*1.86
  for(let i=0;i<W;i++){
   const x=(i+.5)*32.93/W-16.465,k=4*(j*W+i)
   const sombra=Math.min(1,(7.155-Math.abs(z))*.85,(16.465-Math.abs(x))*.75)
   const surco=sin(2.16*x+z*.16)*sin(2.48*z+x*.18)
   const roce=Math.max(0,1-Math.abs(Math.abs(x)-11.3)/2.6)*Math.max(0,1-Math.abs(z)/6.6)
   const v=(ruido()-.5)*26+surco*5+barrido+roce*(7+11*ruido())-19*(1-sombra)
   px[k]=196+v;px[k+1]=96+v*.88;px[k+2]=49+v*.66;px[k+3]=255
  }
 }
 const map=new T.DataTexture(px,W,H)
 map.colorSpace=T.SRGBColorSpace
 map.generateMipmaps=true;map.minFilter=T.LinearMipmapLinearFilter
 map.magFilter=T.LinearFilter;map.anisotropy=4;map.needsUpdate=true
 return {geometria:new T.PlaneGeometry(32.93,14.31).rotateX(-PI/2),map}
}
function cancha59(d){
 const {caja}=taller(d)
 const ocre=0xbf6036,petreo=0x776a59,remate=0xab9c85,perfil=0x413d37,
  bajo=0x393844,clara=0xe7c392,sillar=0xb6a99a,vidrio=0x37424a
 const h=5.934
 // Se igualan las dos placas al borde de la terraza. Queda visible el
 // salto de la huella por la parte de atrás, junto al paño de vidrio.
 caja(-10.493,5.742,1.047,12.263,.304,14.502,petreo)
 caja(.083,5.88,1.073,32.972,.108,14.348,ocre)
 caja(6.159,5.901,9.623,21.321,.096,2.791,0xb85c35)
 if(d.detalle)d.superficie(.083,h+.008,1.073,'Cancha de la 59 · polvo de ladrillo',polvoDeLadrillo)
 // Bandas desvaídas a escala de tenis, sin afirmar homologación ni uso.
 const linea=(x,z,w,f)=>caja(x+.083,h+.023,z+1.073,w,.024,f,clara)
 for(const s of [-1,1]){
  linea(11.882*s,0,.096,11.054)
  linea(0,5.49*s,23.82,.068)
  linea(0,4.115*s,23.82,.067)
  linea(6.403*s,0,.071,8.249)
  if(d.detalle)linea(11.736*s,0,.241,.061)
 }
 linea(0,0,12.847,.06)
 // Paños de cierre, postes y remates con el quiebre hacia la calle.
 for(const [x,z,w,f,y] of [[-10.377,8.282,12.604,.177,2.125],
  [-4.159,9.588,.162,2.657,1.946],[6.228,10.914,20.913,.188,1.511],
  [16.708,2.348,.174,17.303,1.772],[-16.517,1.023,.182,14.695,1.635]]){
  caja(x,h+y/2,z,w,y,f,petreo)
  caja(x,h+y+.018,z,w+.088,.086,f+.072,remate)
  if(d.detalle)for(let j=-1;j<=1;j++)caja(x+(w>.2?(w-.11)*j/2:0),h+y*.5,z+(f>.2?(f-.11)*j/2:0),.17,y+.271,.17,sillar)
 }
 // Las columnas finas en el borde posterior quedan por delante del
 // cuerpo retranqueado y de la parte cercana a la piscina del vecino.
 for(const [x,w] of [[-10.45,12.217],[6.16,20.956]]){
  caja(x,h+.132,-6.134,w,.315,.164,remate)
  caja(x,h+1.894,-6.131,w,.064,.078,perfil)
  const n=x<0?7:11
  for(let i=0;i<=n;i++)caja(x+w*(i/n-.5),h+.977,-6.13,.087,1.94,.087,perfil)
  if(d.detalle){
   for(let j=0;j<4;j++)d.verja(x+w*(j-1.5)/4,h+1.084,-6.123,w/4,1.578,.015,0,0x685949)
   for(let i=1;i<8;i++)caja(x,h+.271+i*.203,-6.134,w,.012,.02,perfil)
  }
 }
 // Paño posterior en sombra, con un ritmo de paneles visibles desde arriba.
 for(let i=0;i<6;i++){
  const x=-15.445+i*2.012
  caja(x,3.625,-6.319,1.977,3.596,.121,vidrio)
  caja(x,3.625,-6.405,.09,3.625,.097,perfil)
  if(d.detalle){
   caja(x,4.884,-6.426,1.976,.076,.073,remate)
   caja(x-.973,3.6,-6.422,.156,3.682,.157,sillar)
  }
 }
 // Frente de la cubierta saliente, parcialmente velado por vegetación.
 caja(6.178,5.579,-11.21,21.172,.642,.159,petreo)
 caja(6.178,2.835,-11.265,21.131,.253,.137,bajo)
 for(let j=0;j<=10;j++){
  const x=-4.334+j*2.106
  caja(x,4.109,-11.308,.195,2.349,.225,sillar)
  if(j<10){
   caja(x+1.051,4.098,-11.201,1.947,2.265,.151,j<4?vidrio:0xb3aa99)
   if(d.detalle)caja(x+1.053,4.095,-11.311,.108,2.294,.108,perfil)
  }
 }
}

function casa59(d){
 d.orientar(-1370.6,-1223.7,-.392)
 const {caja,vidrio,seto}=taller(d)
 const piedra=0x888786,muro=0x918a80,pizarra=0x55585c,chapa=0x343a3e
 caja(6.229,2.375,-.075,21.159,6.75,22.115,piedra)
 caja(-10.475,2.362,1.053,12.303,6.364,14.623,piedra)
 caja(6.193,5.756,-.104,21.332,.209,22.304,pizarra)
 caja(-10.462,5.515,1.011,12.405,.19,14.757,pizarra)
 for(const s of [-1,1]){
  const x=s>0?16.826:-16.657
  for(const z of [-3.809,1.306,5.148])caja(x,3.239,z,.105,2.396,2.203,cristal)
 }
 cancha59(d)
 vidrio(-9.058,2.349,8.426,5.323,2.574,4,humo,chapa)
 vidrio(.983,2.144,11.024,4.103,2.839,4,cristal,chapa)
 // Acceso con vestíbulo empotrado, hojas de piedra y dos tiradores de madera.
 caja(-4.301,1.543,16.548,3.427,3.892,2.345,muro)
 caja(-2.694,1.584,16.201,.288,3.871,2.646,pizarra)
 caja(.194,1.634,16.531,.657,3.732,2.384,muro)
 caja(-1.236,3.178,16.498,3.305,.626,2.466,muro)
 caja(-1.327,1.662,15.807,2.624,2.545,.245,negro)
 for(const x of [-1.901,-.72]){
  caja(x,1.687,15.949,1.111,2.218,.152,0xb0a698)
  caja(x+(x< -1?.231:-.231),1.539,16.09,.443,.348,.118,cedro)
  if(d.detalle)for(const y of [.752,1.291,1.842,2.365]){
   caja(x,y,16.029,1.08,.021,.015,0x918b82)
  }
 }
 vidrio(-3.492,1.937,17.747,.911,1.426,1,negro,chapa)
 for(let k=0;k<3;k++)caja(-1.302,.21-.111*k,16.652+.446*k,2.435,.707,.456,pizarra)
 d.adoquin(-1.22,19.751,3.385,4.33,0xc2bcb5)
 // El portón de barrotes oscuros está a la derecha de la puerta de dos hojas.
 caja(3.259,2.818,17.392,5.663,.658,.692,muro)
 caja(6.803,1.419,17.215,1.648,3.472,1.089,muro)
 caja(3.258,1.234,17.315,5.459,2.575,.158,negro)
 for(let k=0;k<34;k++)caja(.602+k*.161,1.247,17.441,.111,2.513,.115,chapa)
 d.adoquin(3.203,16.487,5.637,10.815,0xb2aeaa)
 d.panel(6.498,1.624,17.798,0,.527,2.44,'casa-59-8478',g=>{
  g.save();g.scale(36,1);g.textAlign='center';g.font='bold 29px Arial'
  for(const [i,t] of [...'8478'].entries()){
   g.fillStyle='#55534c';g.fillText(t,14.71,28+i*31)
   g.fillStyle='#706e63';g.fillText(t,13.72,27+i*31)
  }
  g.restore()
 })
 // Cerramiento escalonado con la pendiente de la calle.
 for(const [x,w,y] of [[-12.161,12.317,3.016],[12.665,10.201,2.511]]){
  caja(x,(y-1.245)*.5,17.301,w,y+1.245,.359,muro)
  if(d.detalle){
   const n=Math.floor(w/.188)
   for(let k=0;k<n;k++)caja(x+w*((k+.5)/n-.5),y+.466,17.267,.145,.981,.097,chapa)
  }
  seto(x,y+.037,16.873,w-.111)
 }
 for(let j=0;j<10;j++){
  const h=1.903-j*.156
  caja(.863,h-.996,11.331+.362*j,3.823,1.992,.372,pizarra)
  if(d.detalle)caja(.866,h-.015,11.503+.362*j,3.825,.043,.04,arena)
 }
 for(const x of [-1.313,3.031])d.viga(x,2.277,11.173,x,.627,14.821,.112,pizarra)
 // Palmas bajas de hojas radiales y buganvilia junto a las gradas.
 for(const [x,z,h] of [[-11.091,18.973,3.414],[-7.617,18.21,4.856],[-2.361,12.454,4.369],
  [4.825,12.323,4.496],[9.861,18.918,3.492],[12.821,17.583,5.121]]){
  d.tronco(x,h*.5-.637,z,.245,.191,h+1.482,0x78604a)
  const n=d.detalle?17:5
  for(let k=0;k<n;k++){
   const a=2*PI*k/n+.11,p=x+sin(a)*.837,q=z+cos(a)*.837
   const y=h+.371*cos(4*a)
   if(d.detalle)d.viga(x,h-.198,z,p,y,q,.038,0x667747)
   const verde=k%3?0x4c6f35:0x7f904a
   if(!d.detalle)d.esfera(p,y,q,.694,.449,.712,verde)
   else{
    for(let j=-3;j<=3;j++){
     const t=a+j*.132
     d.viga(p,y,q,p+sin(t)*.92,y+.517-.117*Math.abs(j),q+cos(t)*.92,.076,verde)
    }
   }
  }
 }
 d.arbol(-15.354,13.752,8.647,'palma')
 d.arbol(15.721,13.197,7.851,'palma')
 seto(-4.781,1.266,13.247,5.305)
 seto(.191,.352,18.664,.821)
 if(d.detalle){
  for(let k=0;k<23;k++)d.esfera(-2.232+.547*cos(k),1.55+.161*sin(k*9),13.167+.31*sin(k*4),.081,.079,.11,k%3?0xbf3869:0xf18894)
 }
 d.orientar()
}

// Forest 59. Los dos extremos del edificio avanzan más que el centro.
// Se mantienen en planta los tres retranqueos de la cara posterior.
function forest59(d){
 d.orientar(-1971.2,-1537.1,.994)
 const {caja,vidrio,seto}=taller(d)
 const teja=0xbd6549,barro=0xad553e,gris=0xd0cabe,azul=0x4c6d80
 const h=53.04,lobby=6.346,paso=(h-lobby)/15
 caja(-.082,h/2-1,-.521,17.748,h+2,17.298,blanco)
 caja(-15.183,h/2-1,-1.264,12.501,h+2,18.791,teja)
 caja(-22.751,h/2-.92,3.624,2.676,h+1.84,9.087,blanco)
 caja(16.364,h/2-1,-1.856,15.269,h+2,20.023,teja)
 // Cintas de ladrillo y paños claros en planos distintos.
 for(const [x,w,c] of [[-21.044,.722,teja],[-15.886,.794,teja],[-8.343,.893,barro],
  [-3.07,1.309,teja],[8.717,.64,blanco],[14.333,2.471,teja],[19.383,1.592,teja]]){
  caja(x,(lobby+h)/2,8.901,w,h-lobby+.329,1.786,c)
 }
 caja(-.997,h*.5-.745,8.665,2.817,h+1.49,1.386,blanco)
 caja(11.665,h*.5-.785,8.297,4.69,h+1.57,.666,gris)
 // Los balcones de vidrio alternan con antepechos metálicos. Los fondos
 // conservan la altura libre de 2,70 m descrita por la constructora.
 for(let k=0;k<15;k++){
  const y=lobby+paso*k
  for(const [x,w,z,reja] of [[-22.763,2.607,10.842,false],[-18.466,4.383,10.992,false],
   [-13.251,4.478,9.921,true],[-10.067,1.919,10.638,false],[4.282,7.246,10.612,false],
   [17.059,3.018,11.667,true],[21.949,3.454,11.944,false]]){
   const largo=z-8.12
   vidrio(x,y+1.497,8.218,w-.19,2.659,w<4?2:4,(k+Math.floor(x))%4?azul:cristal)
   caja(x,y,8.115+largo*.5,w,.241,largo,gris)
   caja(x,y+.119,z-.103,w+.062,.483,.251,blanco)
   if(!reja)caja(x,y+.718,z-.159,w-.046,.678,.095,0x86a2af)
   caja(x,y+1.083,z-.144,w,.059,.063,inox)
   if(d.detalle){
    if(reja)for(let j=0;j<4;j++)caja(x,y+.476+j*.151,z-.137,w,.043,.067,inox)
    for(const s of [-1,1]){
     const p=x+s*(w*.5-.047)
     caja(p,y+.718,z-.156,.051,.797,.058,inox)
     caja(p,y+.718,8.128+largo*.5,.075,.69,largo-.243,0x80999f)
     caja(p,y+1.081,8.128+largo*.5,.056,.056,largo-.163,inox)
    }
    if(w>3.011)caja(x,y+.713,z-.167,.051,.726,.063,inox)
    caja(x,y-.136,z-.043,w+.04,.053,.146,gris)
   }
  }
  for(const [x,w,z] of [[-5.741,4.14,8.221],[11.215,3.992,8.675]]){
   vidrio(x,y+1.689,z,w,1.342,4,cristal)
   caja(x,y+.317,z+.252,w+.21,.687,.588,gris)
  }
  for(const [x,z] of [[-24.11,4.026],[-21.482,-7.617],[24.046,-8.267],[24.044,-4.166]]){
   caja(x,y+1.731,z,.12,1.246,1.371,humo)
   if(d.detalle)caja(x+(x>0?.083:-.083),y+1.724,z,.052,1.26,.05,inox)
  }
  for(const [x,w,z] of [[-15.179,11.671,-10.696],[-.076,16.711,-9.234],[16.366,14.685,-11.919]]){
   for(const s of [-1,1]){
    caja(x+s*w*.258,y+1.649,z,w*.33,1.423,.121,azul)
    if(d.detalle)caja(x+s*w*.258,y+1.649,z-.09,.056,1.427,.074,inox)
   }
  }
 }
 // Acceso iluminado de la foto nocturna. El nombre queda en el muro
 // blanco que flanquea las puertas y las dos rejillas de ventilación.
 caja(-17.361,lobby-.171,9.12,13.169,.311,3.403,blanco)
 caja(-20.393,2.914,9.311,1.181,6.672,2.607,teja)
 vidrio(-16.291,3.451,8.257,6.862,5.332,6,humo)
 if(d.detalle){
  for(const x of [-16.411,-16.17])caja(x,1.84,8.414,.054,1.013,.061,inox)
  caja(-16.291,3.613,8.352,6.869,.082,.08,inox)
 }
 caja(-8.293,2.387,9.586,9.524,7.553,2.957,blanco)
 for(const x of [-7.079,-5.036]){
  caja(x,4.423,11.118,1.234,1.54,.126,humo)
  if(d.detalle)for(let k=0;k<13;k++)caja(x,3.758+k*.109,11.192,1.223,.04,.06,gris)
 }
 caja(-5.996,.985,11.144,4.069,1.515,.212,azul)
 d.panel(-10.897,3.779,11.113,0,3.464,1.779,'forest-59-calle-90',g=>{
  g.save();g.scale(3.701,1)
  g.fillStyle='#333934';g.font='bold 53px Arial';g.textAlign='left'
  g.fillText('FOREST',11,113,213);g.font='bold 24px Arial';g.fillText('59',228,112,39)
  for(const s of [-1,1]){
   g.fillStyle=s<0?'#799246':'#334633'
   const a=s<0?PI/2:-PI/2
   g.beginPath();g.arc(135+s,33,24,a,a+PI);g.fill()
  }
  g.restore()
 })
 for(let k=0;k<6;k++)caja(-16.343,.423-.128*k,9.091+k*.413,5.349,1.097,.447,gris)
 d.adoquin(-15.928,13.254,6.274,5.122,0x977663)
 caja(-9.628,.425,12.938,8.865,1.585,1.271,blanco)
 caja(-9.628,1.236,12.938,8.927,.084,1.359,arena)
 seto(-9.608,1.373,12.938,8.608)
 if(d.detalle)for(let j=0;j<7;j++)caja(-10.081,.434+j*.067,13.601,.783,.033,.054,hierro)
 vidrio(3.946,2.479,8.217,5.469,4.267,5,cristal)
 caja(17.706,1.035,8.239,8.617,4.581,.168,hierro)
 if(d.detalle)for(let j=0;j<45;j++)caja(13.502+j*.19,1.044,8.331,.099,4.372,.042,0x4b4b47)
 d.adoquin(17.671,12.112,8.613,7.753,0x9f8976)
 for(const [x,z,y] of [[-22.6,13.413,7.676],[2.517,13.859,6.227],[8.177,13.841,8.297]])d.arbol(x,z,y,'palma')
 // Azotea con el vaso de piscina retranqueado. Distribución aproximada.
 caja(-.067,h+.031,-.478,42.597,.212,17.183,blanco)
 caja(8.496,h+.264,-.632,14.883,.252,6.422,arena)
 caja(8.496,h+.39,-.631,14.303,.053,5.881,0x45a9b9)
 caja(-9.524,h+.959,-2.701,9.036,1.779,7.96,gris)
 for(const s of [-1,1])caja(.031,h+.531,s*8.208-.516,42.493,1.135,.174,blanco)
 d.orientar()
}

export const rioVillas=[
 {id:'riomar-casa-58-86',n:'Casa del balcón curvo',dir:'Carrera 58 #86-30 · Riomar',
  x:-1863.84,z:-1375.38,a:.759,elevacion:-.061,radio:105,
  ocultar:[[-1847.8,-1391.6]],dibujar:casa58,alcance:'Balcón, carpintería y reja de acceso',
  edificio:{x:-1847.8,z:-1391.6,h:6.24,ancho:13.256,encuadre:.536,nombre:'Casa del balcón curvo'},
  fuente:'https://colombia.mercad.net/aviso/casa-en-gestion-barranquilla-atlantico-7'},
 {id:'riomar-casa-59-84',n:'Casa de la carrera 59',dir:'Carrera 59 #84-78 · Riomar',
  x:-1378.31,z:-1199.07,a:.634,elevacion:-.056,radio:113,
  ocultar:[[-1370.6,-1223.7]],dibujar:casa59,alturaJuego:8.195,alcance:'Pórtico, jardín y cancha en la cubierta · medidas y paños traseros estimados',
  perspectivas:[
   {vista:'cancha',nombre:'Cancha desde Duville',origen:[-1370.6,-1223.7],ojo:[-1377.589,52.491,-1299.17],rumbo:3.04925,inclinacion:.551,campo:30,encuadre:.236},
   {vista:'cubierta',nombre:'Terraza y cerramiento',origen:[-1370.6,-1223.7],ojo:[-1381.06,19,-1250.748],rumbo:2.7726,inclinacion:.424,campo:46,encuadre:.596}
  ],
  edificio:{x:-1370.6,z:-1223.7,h:5.75,ancho:33.6,encuadre:.613,nombre:'Casa de la carrera 59'},
  fuente:'https://saesas.gov.co/transparencia-y-acceso-a-la-informacion-publica/5-tramites-y-servicios/arriendos/arrendamientos/casa-040-42714'},
 {id:'riomar-forest-59',n:'Edificio Forest 59',dir:'Calle 90 #58-51 · Altos de Riomar',
  x:-1962.02,z:-1515.64,a:atan2(-5.83,5.45),elevacion:-.269,radio:163,
  ocultar:[[-1971.2,-1537.1]],dibujar:forest59,alcance:'Acceso y frente de la torre',
  edificio:{x:-1971.2,z:-1537.1,h:53.04,ancho:48.3,encuadre:.618,nombre:'Edificio Forest 59'},
  fuente:'https://construiza.com/gal_forest/index.html'}
]
