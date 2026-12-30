// Altos de Villa Santos. El +Z local mira a la carrera 49C. Las filas
// interiores giran hacia la vía de servicio. Medidas en metros.
// Sufijo OSM de 7518999xx (0 indica la pieza 24175), centro, planta y rumbo.
const piezas=[
 [25,-3997.5,-1134.3,6.6,5.2,2.6385],
 [26,-4026.7,-1134.9,2.9,5.3,1.0554],
 [27,-4028,-1132.3,3.1,5.7,1.0554],
 [28,-4029.2,-1129.5,2.9,6.4,1.0554],
 [30,-4033.5,-1126.2,3.9,7.7,1.0554],
 [31,-4036.7,-1121.3,4.5,7.8,2.6262],
 [32,-4032.4,-1118.9,5.5,7.8,2.6384],
 [33,-4028.6,-1116.8,3.2,7.8,2.6384],
 [34,-4024.7,-1114.8,6,7.8,2.6262],
 [35,-4007.5,-1155.6,4.5,9.3,2.6384],
 [36,-4003.2,-1153.3,5.3,9.3,2.6384],
 [37,-3999.3,-1151.1,3.7,9.2,2.6262],
 [38,-3996.2,-1149.4,3.6,9.3,2.6384],
 [39,-3990.7,-1131.1,6.7,6,2.6385],
 [40,-3988,-1136.3,3.8,7.3,-2.07389],
 [41,-3985.7,-1140.5,3.9,7.3,-2.07389],
 [42,-3983.7,-1144.3,2.5,6.9,-2.06169],
 [0,-4015,-1130.9,25.7,5.5,-2.08619]
]
const blanco=0xf5f4ee,metal=0xe7e9e6,sillar=0xb9a98e,gris=0x88857b,
 pizarra=0x635950,caliza=0xc5ac8a,teja=0x895645,vidrio=0x566b79,oscuro=0x2b414b
const {sin,cos,PI}=Math

// Dos filas para las letras con distinto tamaño y un renglón de numeración.
// El sol del muro se pinta sobre la misma lámina de rótulos de la celda.
function placa(d){
 const tinta='#352b22'
 d.panel(5.39,1.945,.324,0,2.47,.315,'altos-de',g=>{
  g.fillStyle=tinta
  g.font='bold 99px Georgia,serif';g.fillText('ALTOS DE',200,114,451)
  g.beginPath();g.arc(786,110,98,-PI,0);g.fill()
  g.fillRect(684,112,286,7)
 })
 d.panel(5.49,1.648,.324,0,2.77,.345,'altos-villa',g=>{
  g.fillStyle=tinta
  g.textAlign='center';g.font='bold 123px Georgia,serif'
  g.fillText('VILLA SANTOS',512,106,995)
 })
 d.panel(5.49,1.379,.324,0,1.89,.243,'altos-placa',g=>{
  g.fillStyle=tinta;g.textAlign='center';g.font='bold 111px Arial,sans-serif'
  g.fillText('102-107',512,111)
 })
}

function porteria(d){
 // El borde del recinto atraviesa la calzada de la 49C en el recorte.
 // El retranqueo deja el portón, los maceteros y el piso tras el bordillo.
 d.orientar(-3987.217,-1152.377,2.65217)
 const b=(u,y,v,w,h,f,t=blanco)=>d.caja(u,y,v,w,h,f,0,t)
 // Vano completo de 7,4 m, con el postigo a la derecha del pilar de piedra.
 function hoja(x,w,n){
  for(const y of [.22,1.51])b(x,y,.056,w,.068,.086,metal)
  for(let i=0;i<=n;i++){
   const m=i/n,u=x+w*(m-.5),larga=i%3===0,alto=larga?2.13+.46*cos(m*PI*2)**2:1.68
   if(!d.detalle&&!larga)continue
   b(u,(alto+.2)*.5,.06,larga?.049:.031,alto-.2,.049,metal)
   if(!d.detalle)continue
   d.tronco(u,alto+.055,.06,larga?.048:.035,.008,.137,metal)
   if(larga)d.esfera(u,alto-.1,.06,.047,.055,.047,metal)
  }
  if(!d.detalle)return
  // Dos festones simétricos de hierro forjado.
  for(let i=0;i<20;i++){
   const h=t=>1.847+.375*cos(2*PI*t)**2
   d.viga(x+w*(i/20-.5),h(i/20),.081,x+w*((i+1)/20-.5),h((i+1)/20),.081,.02,metal)
  }
  for(const s of [-1,1])for(let j=0;j<12;j++){
   const punto=i=>{
    const a=i*.53,r=.117+i*.011
    return [x+s*(.19+r*cos(a)),2.23+r*sin(a),.08]
   }
   d.viga(...punto(j),...punto(j+1),.013,metal)
  }
 }
 hoja(-.82,5.22,39)
 hoja(2.93,1.26,9)
 for(const u of [-3.66,2.04,3.71]){
  b(u,.75,0,.43,3.84,.57,pizarra)
  b(u,2.707,0,.49,.103,.625)
  b(u,2.79,0,.36,.063,.51)
  if(d.detalle)for(let i=0;i<24;i++)
   b(u,.14+.106*i,.284,.428,.079,.043,i%3?0x87796d:0xad9982)
 }
 // Garita acristalada bajo el alero de la vivienda en esquina.
 b(3.959,-.12,-1.216,2.984,2.37,1.506,pizarra)
 b(3.959,1.81,-1.216,2.933,1.54,1.482,oscuro)
 b(3.959,2.786,-1.149,3.245,.485,1.944,gris)
 b(3.959,2.517,-1.149,3.269,.077,1.967)
 b(3.959,1.087,-1.216,3.021,.116,1.551,caliza)
 for(const u of [2.492,3.517,4.413,5.42])b(u,1.8,-.478,.085,1.52,.105,sillar)
 for(const v of [-1.097,-1.564,-1.921])b(2.478,1.8,v,.101,1.53,.071,sillar)
 // Muro con zócalo de travertino y remate en laja horizontal.
 b(5.87,.665,.062,4.3,3.25,.464)
 b(5.87,.524,.296,4.19,1.34,.042,caliza)
 b(5.87,2.411,.05,4.59,.237,.56,pizarra)
 b(8.06,.87,.06,.36,3.61,.579)
 b(8.06,2.72,.06,.415,.109,.661)
 if(d.detalle){
  placa(d)
  for(let i=0;i<5;i++){
   const t=i%2?0xbaab9b:0x8e7a65
   b(5.88,2.311+.047*i,.333,4.42,.035,.046,t)
   b(3.959,2.61+.089*i,-.159,3.207,.056,.037,t)
   b(2.33,2.61+.089*i,-1.149,.037,.056,1.909,t)
  }
  for(let i=0;i<7;i++)for(let j=0;j<3;j++)
   b(4.1+.591*i,.211+.392*j,.323,.581,.376,.034,(i+2*j)%4?0xc7b28f:0xbda481)
  for(let i=0;i<9;i++){
   b(3.957,.175+.101*i,-.451,2.943,.077,.048,i%2?0x9e8774:0xbca994)
   b(2.448,.175+.101*i,-1.216,.051,.077,1.483,i%2?0xb09b80:0x827361)
  }
 }
 // Jardinera al pie de la placa, maceta y palmera detrás del muro.
 b(5.99,-.306,1.017,4.36,.862,1.33,caliza)
 b(5.99,.139,1.017,4.19,.06,1.186,0x665345)
 d.arbol(7.62,-.842,5.53,'palma')
 d.arbol(-5.9,-1.842,5.38,'palma')
 if(!d.detalle)return
 d.tronco(4.14,.426,.845,.29,.26,.536,0x897961)
 for(let j=0;j<4;j++)
  d.esfera(4.14+.136*cos(2*j),.91+.14*sin(3*j),.875+.14*sin(2*j),.299,.379,.236,0x385429)
 for(let j=0;j<12;j++){
  const x=4.72+.269*j,z=1.09+.19*sin(13*j)
  d.esfera(x,.239,z,.199,.139,.267,j%2?0x566626:0x254129)
  for(const s of [-1,1])
   d.viga(x,.218,z,x+.137*s,.657+.143*cos(j*3+s),z+.144*s,.038,j%3?0x697835:0x9a9e53)
 }
 // Adoquines en la franja corta de llegada. La franja exterior del
 // andén y la pendiente de la calzada quedan en manos del terreno.
 b(-.01,-.378,.556,7.17,.844,2.32,0xc5b499)
 for(let i=0;i<13;i++)
  b(0,.046,1.667-.171*i,7.063,.008,.014,0x897965)
}

// Fila de la derecha al entrar en Altos. Los balcones de la esquina
// miran a la vía interior. La ventana enrejada queda hacia la calle.
function alaPorteria(d,[num,x,z,w,f,a]){
 const l=w*.5,v=f*.5,esquina=num===38
 const b=(u,y,v,w,h,f,t=blanco)=>d.caja(u,y,v,w,h,f,0,t)
 d.orientar(x,z,a)
 function ventana(u,y,v,w,h,reja=false){
  b(u,y,v,w+.188,h+.144,.139,metal)
  b(u,y,v+.076,w,h,.087,reja?0x879495:vidrio)
  if(!d.detalle)return
  b(u,y,v+.127,.054,h,.062,metal)
  b(u,y-h*.5-.073,v+.108,w+.247,.087,.236,gris)
  if(!reja)return
  for(let j=-3;j<=3;j++)b(u+w*j*.14,y,v+.169,.024,h,.028,metal)
  for(let j=-1;j<=1;j++)b(u,y+j*h*.334,v+.166,w,.027,.034,metal)
 }
 // El retranqueo del piso alto deja espacio para los aleros de teja
 // vistos desde Bio Banús. No se prolongan sobre la calle de servicio.
 const fondo=esquina?1.415:num===36?1.154:1.038
 b(0,2.044,0,w,8.105,f)
 b(0,7.545,fondo*.5,w,3.021,f-fondo)
 b(.11,1.307,-v,w*.694,2.584,.121,oscuro)
 b(-.296,1.248,v,1.192,2.537,.119,vidrio)
 const tono=num%2?0xad6043:0xb96b47
 if(esquina){
  b(.023,9.057,2.633,w+.973,.213,5.407)
  d.tejado(.023,9.16,2.638,w+1.047,.826,5.476,0x94472f)
  b(0,9.068,-1.615,w+.077,.177,3.384)
  d.tejado(0,9.143,-1.615,w+.185,.923,3.503,blanco,true)
  d.tejado(0,9.192,-1.615,w+.141,.953,3.602,tono,true)
  b(-l-.253,8.853,-1.626,.596,.186,2.956)
  d.tejado(-l-.274,8.938,-1.624,1.257,.464,2.942,tono)
 }else{
  b(0,9.004,.419,w+.095,.189,f-.332)
  d.tejado(0,9.095,v-2.292,w+.129,.733,5.404,0x97513d)
  b(0,9.163,-1.278,w-.127,.171,2.113,0xd4d2c6)
  d.tejado(0,9.081,-2.901,w+.069,.735,2.415,tono,true)
 }
 if(d.detalle){
  for(let h=.114;h<w;h+=.208)d.viga(h-l,9.106,v+.462,h-l,9.162,v+.247,.058,0xa65537)
  for(let h=-4;h<=4;h++)b(w*.073*h,1.307,-v-.085,.044,2.557,.047,metal)
 }
 for(const y of [4.569,7.562]){
  if(esquina)ventana(.111,y,v,1.751,1.478,true)
  else if(num===36){
   for(const k of [-1,1])ventana(k*1.312,y,v,1.977,1.36,true)
  }else ventana(-.092,y,v,w*.548,1.378,num===37)
 }
 if(num===35){
  d.orientar(x,z,a+PI/2)
  for(const y of [4.595,7.595])for(const u of [-2.702,2.651])ventana(u,y,l,1.505,1.31)
 }
 if(esquina){
  // La hoja de la puerta y los testeros miran al corredor oriental.
  // La marquesina de tres ménsulas queda al lado, en la fachada norte.
  b(.116,2.951,v+.423,2.639,.092,.941,gris)
  for(let j=-1;j<=1;j++){
   const u=.112+1.068*j
   d.viga(u,2.565,v+.056,u,2.907,v+.821,.033,oscuro)
   b(u,2.91,v+.443,.06,.057,.878,oscuro)
  }
  d.orientar(x,z,a-PI/2)
  for(const y of [3.092,6.082]){
   ventana(v-1.082,y+1.188,l,1.431,2.302,true)
   ventana(-2.563,y+1.934,l,.675,.553)
   const u=v-1.177
   b(u,y,l+.523,2.351,.193,1.118)
   b(u,y+.521,l+1.006,2.358,.964,.137)
   b(u,y+1.023,l+1.018,2.389,.074,.188,gris)
   for(const s of [-1,1]){
    b(u+s*1.102,y+.539,l+.449,.154,.941,.915)
    if(d.detalle)b(u+s*1.104,y+1.018,l+.461,.191,.079,.951,gris)
   }
  }
  if(d.detalle)for(let u=.092;u<v+.571;u+=.207)
   d.viga(u,9.164,l+.228,u,9.129,l+.516,.052,0x8c5143)
 }
 d.orientar(x,z,a+PI)
 const balcon=esquina?2.291:w-.37,centro=esquina?.023:0
 ventana(-.041,4.492,v,w*.541,1.493)
 ventana(centro,7.414,v-fondo,balcon*.738,esquina?2.238:1.442,esquina)
 b(centro,6.067,v-fondo*.5,balcon+.179,.184,fondo+.021)
 const h=esquina?7.026:6.081
 if(esquina){
  b(centro,6.548,v-.069,balcon,.991,.124)
  for(const s of [-1,1])b(centro+s*1.071,6.532,v-.711,.151,.961,1.361)
 }
 d.tejado(centro,h,v-.574,balcon+.018,.533,1.332,tono,true)
 if(d.detalle)for(let u=.104;u<balcon;u+=.207)
  d.viga(centro+u-balcon*.5,h+.112,v-.065,centro+u-balcon*.5,h-.014,v+.092,.047,tono)
}

function vivienda(d,[num,x,z,w,f,a]){
 d.orientar(x,z,a)
 const b=(u,y,v,w,h,f,t=blanco)=>d.caja(u,y,v,w,h,f,0,t)
 const v=f*.5,l=w*.5
 b(0,3.46,0,w,11.02,f)
 b(0,8.999,0,w+.25,.175,f+.548)
 b(0,9.168,0,w+.363,.183,f+.636,teja)
 d.tejado(0,9.245,0,w+.375,.672,f+.663,0xa4533d)
 if(d.detalle&&(num===25||num===39))
  for(let u=.12;u<w;u+=.21)d.viga(u-l,9.218,v+.344,u-l,9.25,v+.179,.054,0x975c42)
 // La pieza larga del ramal occidental comparte huella. Los ejes de
 // ventanas modulan el frente sin subdividir el contorno cartográfico.
 const n=num===0?6:1,m=w/n
 function ventana(u,y,v,w,h,t=vidrio){
  b(u,y,v,w,h,.096,t)
  if(!d.detalle)return
  b(u,y,v+.068,.04,h,.042,metal)
  b(u,y-h*.5,v+.036,w+.1,.073,.146,gris)
  if(num!==25&&num!==39)return
  for(const s of [-1,1])b(u+w*.5*s,y,v+.055,.066,h,.064)
  if(num===25)for(let j=-2;j<=2;j++)
   b(u+j*w*.173,y,v+.092,.021,h,.021,metal)
 }
 for(let i=0;i<n;i++){
  const u=m*(i+.5)-l
  b(u+m*.221,1.17,v,.867,2.37,.145,oscuro)
  b(u-m*.185,1.62,v,m*.356,1.36,.105,vidrio)
  if(d.detalle){
   b(u,2.528,v+.2,m*.91,.135,.644)
   b(u,.036,v+.257,m*.86,.25,.617,sillar)
  }
  for(let j=1;j<3;j++){
   const y=3*j+.085
   if(num===25||num===39){
    const p=u+m*.154
    ventana(p,y+1.135,v,m*.516,2.239,j===1?oscuro:vidrio)
    ventana(u-m*.289,y+1.548,v,m*.253,1.313)
    // Murete opaco de esquina con dos testeros y vierteaguas gris.
    const c=p,an=m*.575
    b(c,y,v+.499,an,.226,1.11)
    b(c,y+.54,v+.973,an,.97,.16)
    if(d.detalle){
     for(const s of [-1,1])b(c+s*(an*.5-.074),y+.55,v+.473,.148,.94,.951)
     b(c,y+1.033,v+.976,an+.032,.068,.208,gris)
    }
   }else{
    ventana(u,y+1.534,v,m*.497,1.469,j===1&&num%2?oscuro:vidrio)
   }
   if(d.detalle)b(u,y+1.444,-v,m*.456,1.37,.102,vidrio)
  }
 }
 if(num===42||num===34||num===0){
  // Costados visibles desde el acceso y las esquinas de la vía interior.
  for(let j=1;j<3;j++){
   const y=3*j+1.595
   for(const k of [-.57,.581]){
    b(l,y,v*k,.124,1.31,1.505,vidrio)
    if(d.detalle)b(l+.066,y-.67,v*k,.107,.08,1.545,gris)
   }
  }
 }
 if(num===42){
  // Testero de la primera casa a la izquierda del portón.
  for(const y of [1.6,4.6,7.6]){
   b(-l,y,.073,.1,1.44,2.196,vidrio)
   if(d.detalle)b(-l-.066,y,.065,.07,1.45,.073)
  }
 }
}

export const altosVilla=[{
 id:'villa-altos',n:'Altos de Villa Santos',dir:'Carrera 49C #102-107',
 x:-3980.28,z:-1165.58,a:-2.433,elevacion:-.102,radio:106,
 fuente:'https://www-img-cc.s3.amazonaws.com/inmuebles/images/3192601/___17339335851_plana.jpeg',
 alcance:'Portería, aleros y hastial de esquina · casas interiores aproximadas',residenciaPropia:1001167144,
 pisosJuego:3,alturaJuego:9.92,
 perspectivas:[
  {vista:'esquina',nombre:'Casa de la esquina',origen:[-3996.2,-1149.4],ojo:[-3986.2,3.74,-1163.1],rumbo:Math.atan2(-10,-13.7),inclinacion:-.084,campo:53},
  {vista:'bulevar',nombre:'Desde Bio Banús',origen:[-4000.79,-1120.83],ojo:[-4000.79,16.88,-1120.83],rumbo:-.058,inclinacion:.242,campo:51}
 ],
 ocultar:piezas.map(([,x,z])=>[x,z]),
 dibujar(d){
  porteria(d)
  for(const pieza of piezas){
   if(pieza[0]>=35&&pieza[0]<=38)alaPorteria(d,pieza)
   else vivienda(d,pieza)
  }
  d.orientar()
 }
}]
