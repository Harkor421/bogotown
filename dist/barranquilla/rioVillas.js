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

// Forest 59. Toda la cubierta utiliza el mismo eje de la torre. Los
// parámetros de cámara corresponden a las fotos 1, 8, 15 y 16 de Protal.
const XF=-1971.2,ZF=-1537.1,AF=.994,vestibuloF=6.346,altura=53.04,pasoF=(altura-vestibuloF)/15
const px=-19.9,pz=-1.917,terraza=altura+.139,playa=terraza+1.25
const ancho=7.045,fondo=2.972
function vistaForest(vista,nombre,x,y,z,a,inclinacion,campo,encuadre){
 return {vista,nombre,origen:[XF,ZF],
  ojo:[XF+x*cos(AF)+z*sin(AF),y,ZF-x*sin(AF)+z*cos(AF)],
  rumbo:a-AF,inclinacion,campo,encuadre}
}
const fotosForest=[
 vistaForest('piscina','Piscina hacia el oeste',px+8.732,playa+1.627,pz+6.436,-.6902,.01681,94.516,1.082),
 vistaForest('balcon','Balcón sobre la carrera 59',22.095,vestibuloF+pasoF*8+1.342,-3.802,.86614,.02529,63.897,1.24),
 vistaForest('parrilla','Terraza y parrilla',px+4.978,terraza+1.574,pz-4.436,1.55606,.02127,93.653,1.061),
 vistaForest('costado','Jardineras y esquina de ladrillo',-30.6,2.487,18.79,.99,-.39,82.3,.864),
 {...vistaForest('porteria','Acceso de noche por la calle 90',4.402674,1.019041,23.905935,-.917765,-.071955,53.861469,.2855),hora:20.25}
]

// La vista desde el balcón permite estimar un entrante entre dos
// muros de ladrillo. La repetición en cada nivel es aproximada.
function balconForest(d){
 const {caja:b}=taller(d)
 const teja=0xb85f42,canto=0xe7dfd2
 b(22.762,altura*.5-1,2.916,2.471,altura+2,10.467,teja)
 b(22.219,altura*.5-1,-10.471,1.385,altura+2,2.792,teja)
 b(22.761,vestibuloF*.5-1,-5.696,2.467,vestibuloF+2,6.767,cal)
 b(22.773,altura-.074,-5.691,2.499,.15,6.763,canto)
 for(let k=0;k<15;k++){
  const y=vestibuloF+pasoF*k+.122,z=-9.067
  b(22.712,y-.115,-5.704,2.461,.23,6.775,canto)
  b(22.217,y+1.393,z,1.404,2.816,.135,cal)
  b(21.577,y+1.325,-5.717,.087,2.653,6.623,humo)
  b(23.911,y+.1,-5.704,.145,.204,6.747,blanco)
  b(23.421,y+.1,z,1.014,.208,.145,blanco)
  if(d.detalle){
   d.cristalClaro(23.92,y+.611,-5.69,.024,.842,6.764,0xb8cdd1)
   d.cristalClaro(23.417,y+.612,z,1.014,.842,.024,0xb8cdd1)
   d.cristalClaro(21.637,y+1.307,-5.709,.029,2.568,6.587,0x799097)
   b(22.717,y+2.785,-5.689,2.426,.099,6.76,cal)
   b(23.923,y+1.049,-5.688,.071,.055,6.79,inox)
   b(23.417,y+1.049,z,1.029,.055,.062,inox)
   for(let j=0;j<=6;j++){
    const v=z+j*1.122
    b(23.923,y+.605,v,.027,.887,.023,hierro)
    b(21.658,y+1.325,v,.084,2.668,.077,caoba)
   }
   if(k===8){
    b(22.699,y+.045,z+.087,1.437,.089,.036,arena)
    b(21.689,y+.036,-5.717,.081,.071,6.58,inox)
    d.esfera(22.567,y+2.731,-8.366,.071,.014,.071,0xffecc5)
    d.tronco(23.417,y+.004,-8.516,.057,.057,.013,0x736553)
    // Baldosa pulida. Las dos aberturas están en los planos +X y -Z.
    d.orientar(XF,ZF,AF-PI/2)
    d.superficie(-5.692,y+.009,-22.754,'Sala · piso del balcón de Forest 59',T=>({
     geometria:new T.PlaneGeometry(6.721,2.215).rotateX(-PI/2),
     vanosEsquina:[[6.721,2.215],[-1.106,.206,-.251,2.698],[-3.313,.202,3.316,2.698]]
    }))
    d.orientar(XF,ZF,AF)
   }
  }else b(23.921,y+.604,-5.691,.101,.846,6.77,0x80989f)
 }
}

// Textura de piedra porosa con veta, juntas y piezas de tono desigual.
// Las coordenadas UV se repiten cada cuatro losas hasta la escalinata.
function piedraForest(rects){
 return T=>{
  const N=256,datos=new Uint8Array(N*N*4)
  let s=590090
  const azar=()=>{s=(Math.imul(1664525,s)+1013904223)>>>0;return s/4294967296}
  const tono=Array.from({length:16},()=>azar()*18-9)
  for(let j=0;j<N;j++)for(let i=0;i<N;i++){
   const k=4*(j*N+i),x=i/64,z=j/64,humus=sin(4*z-2*x+.82*cos(7*x+3*z))
   const veta=6*humus+3*sin(17*z+4*x+humus*5)+2*cos(55*z-3*x)
   const trama=(i%64===0||j%64===0)?-28:0
   const t=tono[(i>>6)+4*(j>>6)]+veta+trama+azar()*11-6-(azar()<.04?azar()*26:0)
   datos[k]=196+t;datos[k+1]=165+t;datos[k+2]=132+t;datos[k+3]=255
  }
  const map=new T.DataTexture(datos,N,N)
  map.wrapS=map.wrapT=T.RepeatWrapping
  map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
  map.generateMipmaps=true;map.minFilter=T.LinearMipmapLinearFilter
  map.magFilter=T.LinearFilter;map.needsUpdate=true
  const puntos=[],uv=[],caras=[]
  for(const [i,j,k,l,y=0] of rects){
   const a=puntos.length/3
   for(const [x,z] of [[i,k],[i,l],[j,l],[j,k]]){
    puntos.push(x,y,z)
    uv.push(x/2.401,z/2.401)
   }
   caras.push(a,a+1,a+2,a,a+2,a+3)
  }
  const geometria=new T.BufferGeometry()
  geometria.setAttribute('position',new T.Float32BufferAttribute(puntos,3))
  geometria.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  geometria.setIndex(caras);geometria.computeVertexNormals()
  return {geometria,map}
 }
}

function mosaicoForest(g,w,h){
 // La animación y el reflejo de las fachadas los aplica acabadoPiscina.
 const nx=136,ny=57
 g.fillStyle='#598da0';g.fillRect(0,0,w,h)
 for(let i=0;i<nx;i++)for(let j=0;j<ny;j++){
  const orilla=Math.min(i,j,nx-i-1,ny-j-1)
  const r=Math.round(6*sin(i*33.7+j*14.27)-27*Math.exp(-orilla/4))
  g.fillStyle='rgb('+Math.max(6,18+r)+','+(129+r)+','+(173+r)+')'
  g.fillRect(i*w/nx,j*h/ny,w/nx-.68,h/ny-.51)
 }
}

function azoteaForest(d){
 const {caja}=taller(d)
 const b=(x,y,z,w,h,f,c)=>caja(px+x,playa+y,pz+z,w,h,f,c)
 const v=(x,y,z,i,j,k,r,c=inox)=>d.viga(px+x,playa+y,pz+z,px+i,playa+j,pz+k,r,c)
 const beige=0xc9af91,arcilla=0x973c2a,cromo=0xb4ac9f
 const xl=-.58,xf=7.321,zl=-.458,zf=3.868
 caja(-.067,altura+.031,-.478,42.597,.212,17.183,blanco)
 // El escalón de 1,25 m deja el agua por encima de la terraza baja.
 const paños=[[xl,xf,zl,0],[xl,0,0,fondo],[ancho,xf,0,fondo],[xl,xf,fondo,9.123],[xf,9.15,3.991,9.123]]
 for(const [x,u,z,t] of paños)b((x+u)/2,-.637,(z+t)/2,u-x,1.274,t-z,beige)
 b(3.522,-.786,1.486,ancho,1.151,fondo,0x136887)
 b(3.522,-.17,1.486,ancho,.081,fondo,0x147b9e)
 d.losa(px+ancho/2,playa-.12,pz+fondo/2,ancho,fondo,mosaicoForest,true)
 for(const x of [.01,ancho-.01])b(x,-.105,1.485,.025,.201,fondo,0x326e7f)
 for(const z of [.01,fondo-.01])b(3.522,-.105,z,ancho,.201,.025,0x266a86)
 // Acero a la derecha y siete tabicas sobre el pasillo inferior.
 const peldaños=[]
 for(let i=0;i<7;i++){
  const z=3.991-.29*i,y=-(i+1)*1.25/8
  b(8.241,y-.635,z-.145,1.835,1.27,.291,beige)
  peldaños.push([xf,9.152,z-.29,z,y])
 }
 b(7.396,-.676,1.793,.149,1.33,4.75,cal)
 b(9.149,-.925,2.276,.207,1.621,3.455,cal)
 b(12.527,1.125,1.82,6.781,4.81,4.372,cal)
 b(12.528,3.59,1.82,6.868,.192,4.541,blanco)
 b(13.677,-.226,3.878,2.671,2.037,.327,0x4d5554)
 if(d.detalle){
  d.superficie(px,playa+.005,pz,'Forest 59 · piedra de la terraza',piedraForest([
   ...paños,...peldaños,[-1.291,12.45,-7.1,zl,-1.249],
   [7.477,9.119,zl,1.959,-1.249]
  ]))
  for(const x of [xf,9.052]){
   const fin=x===xf?-.491:1.913
   for(const y of [.226,.584,.921])v(x,y,zf+.088,x,y,fin,.032+(y>.8 ? .013 : 0))
   const tramos=x===xf?5:2
   for(let j=0;j<=tramos;j++){
    const t=zf+(fin-zf)*j/tramos
    v(x,0,t,x,.923,t,.031)
    d.tronco(px+x,playa+.017,pz+t,.054,.054,.035,cromo)
   }
  }
  // Dos pasamanos curvados de la escalera de piscina.
  for(const z of [2.42,2.91]){
   const curva=a=>[.136-.398*cos(a),.217+.369*sin(a),z]
   v(-.262,.01,z,-.262,.217,z,.037)
   for(let i=0;i<11;i++)v(...curva(PI*i/11),...curva(PI*(i+1)/11),.037)
   v(.534,.217,z,.534,-.245,z,.037)
   d.tronco(px-.262,playa+.018,pz+z,.065,.065,.035,cromo)
  }
  for(const x of [1.791,6.616])d.tronco(px+x,playa+.016,pz+3.389,.105,.105,.021,inox)
 }
 b(xl,.405,4.361,.173,.83,9.649,arcilla)
 b(3.357,.409,zl,7.846,.838,.157,blanco)
 b(3.387,.849,zl,7.874,.068,.254,arena)
 b(xl,.846,4.373,.258,.069,9.735,arcilla)
 b(3.387,1.822,zl,7.879,.057,.056,cromo)
 b(xl,1.823,4.37,.056,.057,9.732,cromo)
 if(d.detalle){
  for(let i=0;i<=4;i++){
   const x=xl+1.961*i
   b(x,1.331,zl,.036,.994,.061,cromo)
   b(x,.685,zl+.087,.058,.058,.031,0x696250)
  }
  for(let i=1;i<=5;i++)b(xl,1.328,zl+i*1.928,.054,.992,.031,cromo)
  d.cristalClaro(px+3.361,playa+1.341,pz+zl,7.875,.943,.022,0x87a5aa)
  d.cristalClaro(px+xl,playa+1.34,pz+4.351,.022,.941,9.602,0x88a1a7)
  for(let j=1;j<10;j++)b(xl+.091,j*.081,4.38,.015,.008,9.643,0x71291b)
  for(let j=0;j<5;j++)b(xl+.06,.413,.011+j*2.178,.218,.847,.136,0x8d3424)
  // Dos tumbonas junto a la escalera, cada una con respaldo elevado.
  for(const z of [0,.712]){
   const t=.262
   const u=(x,f)=>[2.47+x*cos(t)+f*sin(t),5.611-x*sin(t)+f*cos(t)]
   const tubo=(x,y,f,i,j,k,r)=>{
    const [x1,z1]=u(x,f),[x2,z2]=u(i,k)
    v(x1,y,z1,x2,j,z2,r,cal)
   }
   const [x1,z1]=u(1.309,z)
   caja(px+x1,playa+.325,pz+z1,1.334,.087,.598,cal,t)
   for(const s of [-1,1]){
    const f=z+s*.312
    const p=[[0,.736],[.679,.358],[1.793,.374],[2.001,.318],[1.938,.081],
     [1.741,.044],[1.574,.059],[1.367,.361],[.673,.08],[.436,.074],[.454,.507]]
    for(let i=1;i<p.length;i++)tubo(...p[i-1],f,...p[i],f,.058)
    tubo(.662,.591,f,1.138,.579,f,.044)
    tubo(1.138,.579,f,1.401,.359,f,.046)
   }
   for(let j=0;j<10;j++){
    const x=.035+j*.067,y=.719-j*.038
    tubo(x,y,z-.292,x,y,z+.292,.065)
   }
  }
 }
 b(4.263,.486,9.121,9.674,1.023,.174,cal)
 b(9.099,.494,6.563,.176,1.023,5.262,blanco)
 // Cerramiento de la zona de cubierta que queda fuera del encuadre.
 for(const [x,z,w,f] of [[.016,7.929,42.616,.163],[10.997,-8.967,20.652,.167],
  [21.159,-.523,.186,16.811],[-21.184,-.529,.196,16.871]]){
  caja(x,terraza+.535,z,w,1.073,f,blanco)
 }
 // Parrilla. La techumbre tiene una viga ancha y nervios en dos sentidos.
 const p=(x,y,z,w,h,f,c)=>b(x+7.91,y-1.25,z-4.43,w,h,f,c)
 p(3.303,1.918,.02,.183,3.885,5.618,cal)
 p(1.607,3.629,0,4.067,.144,5.709,beige)
 for(const z of [-2.582,2.582]){
  p(.015,1.584,z,.303,3.21,.302,blanco)
  p(1.609,3.281,z,3.49,.567,.32,cal)
 }
 p(0,3.292,0,.356,.525,5.527,cal)
 p(-.133,3.616,0,.188,.185,5.649,beige)
 p(1.611,.439,-2.552,3.451,.893,.16,cal)
 p(1.608,.92,-2.541,3.446,.079,.236,arena)
 p(2.924,.724,-.233,.621,1.457,1.983,arcilla)
 p(2.585,.741,-.231,.678,.073,2.041,0xc8a482)
 p(2.592,1.11,-.449,.092,.652,.609,0x292623)
 p(2.604,.364,-.242,.076,.641,1.787,0x603126)
 for(const z of [-1.101,-.092,.634])p(2.506,.381,z,.268,.73,.095,arcilla)
 p(2.797,1.544,-.456,.728,.121,.724,inox)
 p(2.927,2.553,-.459,.293,1.901,.288,0x99968b)
 p(2.217,1.667,2.532,2.364,3.358,.208,cal)
 p(1.758,1.941,2.4,.891,.393,.081,humo)
 p(3.173,1.078,2.018,.069,2.172,.67,0x576363)
 if(d.detalle){
  for(let j=0;j<9;j++)p(1.61,3.499,(j-4)*.565,3.261,.101,.045,0x634d39)
  for(let j=1;j<=4;j++)p(j*.68,3.441,0,.071,.107,4.973,0x423228)
  for(let j=0;j<7;j++)p(2.821+j*.017,1.636+j*.044,-.454,.584-j*.051,.049,.624-j*.054,inox)
  for(let j=1;j<5;j++)p(2.528,.817+j*.056,-.446,.023,.016,.591,hierro)
  for(let j=0;j<6;j++)p(2.603,.86+j*.093,.334,.037,.014,.821,0x7a3422)
  for(const y of [.032,1.021,2.166])p(3.132,y,2.023,.069,.049,.691,inox)
  for(const z of [1.683,2.356])p(3.13,1.074,z,.071,2.204,.052,inox)
  p(-.113,1.769,-2.781,.093,3.546,.094,arena)
 }
}

// Forest 59. Los dos extremos del edificio avanzan más que el centro.
// Se mantienen en planta los tres retranqueos de la cara posterior.
// La terraza de Arbebla muestra las dos franjas blancas del reverso,
// una con las ventanas escalonadas y la otra con cuatro paños en línea.
function espaldaForest(c,cerca){
 const p=pasoF,trigo=0xaf5d47,marco=0xcdcdc3,tiza=0xf2f1e7
 const ax=x=>x>8.819?-11.927:x< -8.885?-10.713:-9.234
 function ventana(x,w,h,n=1,y=1.736,t=0x475e6a){
  const z=ax(x)-.117
  c(x,y,z,w,h,.129,t)
  if(!cerca)return
  for(let j=1;j<n;j++)c(x+w*(j/n-.5),y,z-.082,.052,h,.051,marco)
  if(w>1.345)c(x,y+.189,z-.083,w,.049,.048,marco)
  c(x,y-.5*h-.044,z-.079,w+.066,.092,.172,marco)
 }
 for(const [x,w,t] of [[-12.804,7.745,tiza],[-7.266,3.267,tiza],
  [-.717,9.822,trigo],[6.489,4.566,tiza],[11.472,5.342,tiza]]){
  c(x,p*.5,ax(x)-.023,w,p,.157,t)
 }
 // Se mantienen los dos retornos en planta a ambos lados del eje.
 c(8.866,p*.5,-10.645,.169,p,2.891,tiza)
 c(-8.917,p*.5,-9.985,.179,p,1.567,tiza)
 for(const [x,w] of [[-12.766,7.814],[-7.165,3.495],[6.511,4.641],[11.501,5.452]]){
  c(x,.374,ax(x)-.211,w,.749,.384,blanco)
  c(x,p-.203,ax(x)-.194,w,.409,.349,tiza)
 }
 // El extremo junto al balcón y la franja estrecha de servicio.
 ventana(17.324,2.933,1.248,3)
 ventana(14.946,.992,.957,2)
 ventana(13.119,1.936,1.623,2)
 ventana(11.098,.596,.546,1,2.022,0x31464c)
 ventana(9.784,1.534,1.639,2)
 ventana(7.264,1.677,1.626,2)
 ventana(5.087,1.548,1.963,1)
 ventana(3.434,.697,1.197)
 ventana(-5.004,.786,1.064)
 ventana(-7.082,2.864,1.598,2)
 ventana(-10.269,1.953,1.608,2)
 ventana(-12.776,1.973,1.598,2)
 ventana(-15.374,2.075,1.838,1)
 ventana(-18.117,.439,.398,1,2.041,0x694535)
 if(cerca){
  for(const [x,w] of [[-12.816,7.736],[-7.266,3.16],[6.489,4.566],[11.472,5.311]]){
   c(x,1.073,ax(x)-.361,w,.064,.095,marco)
   c(x,.812,ax(x)-.349,w,.172,.089,0xd4dfde)
  }
  for(const x of [-11.474,-14.053,10.832,11.392,6.017])c(x,1.742,ax(x)-.242,.149,2.042,.197,tiza)
 }
}

function forest59(d){
 d.orientar(XF,ZF,AF)
 const {caja,vidrio,seto}=taller(d)
 const teja=0xbd6549,barro=0xad553e,gris=0xd0cabe,azul=0x4c6d80
 const h=altura,lobby=vestibuloF,paso=pasoF
 caja(-.082,h/2-1,-.521,17.748,h+2,17.298,blanco)
 caja(-15.183,h/2-1,-1.264,12.501,h+2,18.791,teja)
 caja(-22.751,h/2-.92,3.624,2.676,h+1.84,9.087,teja)
 caja(15.128,h/2-1,-1.856,12.797,h+2,20.023,teja)
 balconForest(d)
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
  for(const [x,z] of [[-21.482,-7.617],[22.951,-10.657],[24.044,-1.266]]){
   caja(x,y+1.731,z,.12,1.246,1.371,humo)
   if(d.detalle)caja(x+(x>0?.083:-.083),y+1.724,z,.052,1.26,.05,inox)
  }
  d.planta('forest-reverso',0,y,0,0,1,c=>espaldaForest(c,d.detalle))
 }
 // Acceso iluminado de la foto nocturna. El nombre queda en el muro
 // blanco que flanquea las puertas y las dos rejillas de ventilación.
 d.cieloRaso(-17.361,lobby-.171,9.12,13.169,.311,3.403,blanco)
 // La cinta de ladrillo avanza por delante del dintel y separa la
 // baranda de vidrio de la de cinco tubos sobre la jardinera.
 caja(-16.998,lobby+3.991,10.337,1.826,8.51,1.461,teja)
 if(d.detalle){
  for(let i=0;i<2;i++){
   const u=lobby+paso*i
   for(let j=0;j<5;j++)caja(-13.565,u+.391+j*.181,10.146,4.992,.034,.056,0x353b3b)
   for(const x of [-16.026,-13.567,-11.101])caja(x,u+.741,10.138,.041,.829,.045,hierro)
   d.cristalClaro(-19.254,u+.752,10.964,2.568,.716,.025,0x6b838a)
  }
 }
 caja(-20.393,2.914,9.311,1.181,6.672,2.607,teja)
 vidrio(-16.291,3.451,8.257,6.862,5.332,6,humo)
 if(d.detalle){
  for(const x of [-16.411,-16.17])caja(x,1.84,8.414,.054,1.013,.061,inox)
  caja(-16.291,3.613,8.352,6.869,.082,.08,inox)
 }
 d.bajoMarquesina(-8.293,2.387,9.586,9.524,7.553,2.957,blanco)
 d.bajoMarquesina(-17.99,3.118,8.41,2.846,5.925,.121,0xd5b083)
 for(const x of [-7.079,-5.036]){
  caja(x,4.423,11.118,1.234,1.54,.126,humo)
  if(d.detalle)for(let k=0;k<13;k++)caja(x,3.758+k*.109,11.192,1.223,.04,.06,gris)
 }
 caja(-5.549,.811,11.144,3.375,1.461,.212,azul)
 d.panel(-10.897,3.779,11.113,0,3.464,1.779,'forest-59-calle-90',g=>{
  g.save();g.scale(3.701,1)
  g.fillStyle='#333934';g.font='bold 53px Arial';g.textAlign='left'
  g.fillText('FOREST',11,113,213);g.font='bold 24px Arial';g.fillText('59',228,112,39)
  for(const s of [-1,1]){
   g.fillStyle=s<0?'#799246':'#334633'
   const a=s<0?PI/2:-PI/2
   g.beginPath();g.arc(135+s,25,22,a,a+PI);g.fill()
  }
  g.restore()
 })
 for(let k=0;k<6;k++)caja(-16.343,.423-.128*k,9.091+k*.413,5.349,1.097,.447,gris)
 d.adoquin(-15.928,13.254,6.274,5.122,0x977663)
 // La jardinera baja continúa hasta el retorno de la rampa.
 caja(-9.902,.201,12.938,7.984,1.441,1.271,blanco)
 caja(-9.902,.931,12.938,7.998,.054,1.359,arena)
 caja(-9.902,.965,12.938,7.934,.026,1.191,0x4c422f)
 seto(-9.751,.901,12.942,7.325)
 // El paño termina antes del límite de calzada de la 90.
 d.adoquin(-9.215,14.711,7.096,2.179,0x806553,undefined,'trenzado')
 if(d.detalle){
  caja(-10.991,.346,13.591,.947,.689,.076,arena)
  caja(-10.991,.346,13.636,.813,.609,.045,hierro)
  for(let j=0;j<7;j++)caja(-10.991,.093+j*.084,13.679,.812,.034,.072,0x9c8777)
  for(let i=0;i<13;i++){
   const a=i*2.4,r=.41+.212*sin(i*4.4),x=-10.456,z=13.018
   const u=x+cos(a)*r,v=z+sin(a)*r
   d.viga(x,.972,z,u,1.474+sin(i)*.082,v,.031,0x526b23)
   d.viga(u,1.474+sin(i)*.082,v,x+cos(a)*1.67*r,1.309,z+sin(a)*r*1.67,.055,i%2?0x475628:0x5e7130)
  }
  for(const x of [-7.079,-5.036]){
   for(const s of [-1,1]){
    caja(x+s*.632,4.423,11.205,.052,1.62,.096,inox)
    caja(x,4.423+s*.789,11.205,1.284,.041,.092,inox)
   }
   d.bajoMarquesina(x,4.422,11.185,1.207,1.495,.032,0xb5c5c3)
  }
 }
 vidrio(3.946,2.479,8.217,5.469,4.267,5,cristal)
 caja(17.706,1.035,8.239,8.617,4.581,.168,hierro)
 if(d.detalle)for(let j=0;j<45;j++)caja(13.502+j*.19,1.044,8.331,.099,4.372,.042,0x4b4b47)
 d.adoquin(17.671,12.112,8.613,7.753,0x9f8976)
 // Esquina suroccidental desde la acera. Las dos jardineras siguen
 // el desnivel entre la parte alta de la 58 y el acceso principal.
 caja(-22.509,2.07,9.035,3.013,5.041,1.765,blanco)
 caja(-22.486,5.263,8.281,2.796,1.579,.109,0x383633)
 caja(-22.719,5.308,8.754,.281,1.585,1.274,arena)
 caja(-20.839,3.166,9.643,.716,6.144,1.643,blanco)
 caja(-23.992,altura/2-.511,4.323,.284,altura+1.022,10.455,teja)
 for(let j=0;j<15;j++){
  const y=lobby+j*paso
  for(let k=0;k<2;k++){
   const z=3.584+k*.915
   caja(-24.139,y+1.713,z,.085,1.228,.753,humo)
   if(d.detalle)caja(-24.194,y+1.269,z,.066,.048,.786,inox)
  }
 }
 for(const [x,y,z,w,f] of [[-24.288,1.425,11.63,6.28,1.92],[-22.059,1.257,13.471,3.236,1.218]]){
  caja(x,y/2-.23,z,w,y+.46,f,blanco)
  caja(x,y+.021,z,w+.087,.064,f+.079,arena)
  seto(x,y+.181,z,w-.066)
  if(d.detalle)for(let j=0;j<9;j++)d.mata(x+(j-4)*w/9,y+.039,z+.293,.391+.045*sin(j*3),j,0x6c8b38)
 }
 d.adoquin(-24.612,12.81,10.816,4.461,0xb6a38c)
 for(const [x,z,y] of [[2.517,13.859,6.227],[8.177,13.841,8.297]])d.arbol(x,z,y,'palma')
 azoteaForest(d)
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
  ocultar:[[-1971.2,-1537.1]],dibujar:forest59,alcance:'Acceso nocturno, celosías, jardinera, balcón lateral, piscina, parrilla y reverso desde Arbebla. Piso de la toma y ubicación sobre la cubierta estimados.',
  perspectivas:fotosForest,
  edificio:{x:-1971.2,z:-1537.1,h:53.04,ancho:48.3,encuadre:.618,nombre:'Edificio Forest 59'},
  fuente:'https://construiza.com/gal_forest/index.html'}
]
