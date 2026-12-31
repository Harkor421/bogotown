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
 b(w*.221,1.17,v,.867,2.37,.145,oscuro)
 b(-w*.185,1.62,v,w*.356,1.36,.105,vidrio)
 if(d.detalle){
  b(0,2.528,v+.2,w*.91,.135,.644)
  b(0,.036,v+.257,w*.86,.25,.617,sillar)
 }
 for(let j=1;j<3;j++){
  const y=3*j+.085
  if(num===25||num===39){
   const p=w*.154
   ventana(p,y+1.135,v,w*.516,2.239,j===1?oscuro:vidrio)
   ventana(-w*.289,y+1.548,v,w*.253,1.313)
   // Murete opaco de esquina con dos testeros y vierteaguas gris.
   const c=p,an=w*.575
   b(c,y,v+.499,an,.226,1.11)
   b(c,y+.54,v+.973,an,.97,.16)
   if(d.detalle){
    for(const s of [-1,1])b(c+s*(an*.5-.074),y+.55,v+.473,.148,.94,.951)
    b(c,y+1.033,v+.976,an+.032,.068,.208,gris)
   }
  }else{
   ventana(0,y+1.534,v,w*.497,1.469,j===1&&num%2?oscuro:vidrio)
  }
  if(num>=40&&num<=42&&j===2){
   // La corredera de Bio Banús recorta la cara trasera de esta
   // fila. El paño superior y la visera están a distinta altura.
   const tono=num===40?0xc66842:num===41?0xbe603a:0xb9623e
   const u=num===40?-.18:0
   b(u,7.621,-v-.424,w+.183,.143,.916,blanco)
   d.tejado(u,7.683,-v+.046,w+.244,.586,2.074,tono,true)
   b(u,6.912,-v-.044,w*.622,1.077,.107,vidrio)
   if(d.detalle){
    b(u,7.611,-v-.933,w+.182,.079,.123,caliza)
    b(u,6.327,-v-.106,w*.652,.063,.241,metal)
    for(const s of [-1,1]){
     b(u+s*w*.129,6.912,-v-.122,.041,1.082,.051,metal)
     b(u+s*w*.388,7.441,-v-.299,.122,.272,.636,gris)
    }
    d.viga(u-w*.44,7.628,-v-.992,u+w*.44,7.628,-v-.992,.043,metal)
    for(let k=-4;k<=4;k++)d.viga(u+k*w*.119,7.739,-v-.962,
     u+k*w*.119,8.272,-v,.025,0xe2996c)
   }
  }else if(d.detalle)b(0,y+1.444,-v,w*.456,1.37,.102,vidrio)
 }
 if(num===42||num===34){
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

// El anuncio V105290 identifica la casa 4, pero no sitúa su número dentro
// del conjunto. Usamos una posición de referencia en la pieza distrital.
const ramal=[-4015,-1130.9,-2.08619]
function camaraCasa(vista,nombre,x,y,z,u,h,v,campo){
 const [X,Z,a]=ramal
 return {vista,nombre,origen:[X,Z],ojo:[X+x*cos(a)+z*sin(a),y,Z-x*sin(a)+z*cos(a)],
  rumbo:Math.atan2((u-x)*cos(a)+(v-z)*sin(a),(u-x)*sin(a)-(v-z)*cos(a)),
  inclinacion:Math.atan2(y-h,Math.hypot(u-x,v-z)),campo,encuadre:.669}
}
function galeria(d,b){
 const piedra=0xece5d9,marfil=0xf6f0df,bronce=0x554538
 function cristal(x,y,z,w,h,n,abierto=false){
  if(!d.detalle){b(x,y,z,w,h,.079,vidrio);return}
  if(abierto){
   for(const lado of [-1,1])cristal(x+lado*w/3,y,z,w/3,h,2)
   return
  }
  d.cristalClaro(x,y,z,w,h,.018,0x98a9ab)
  for(let i=0;i<=n;i++)b(x+w*(i/n-.5),y,z+.047,.026,h,.033)
  for(let i=0;i<=5;i++)b(x,y+h*(i/5-.5),z+.047,w,.025,.034)
 }
 // El cierre de la vivienda es escalonado. La sala mira a través del
 // ventanal de la izquierda y el comedor queda sobre el garaje.
 b(-3.213,7.569,0,6.425,2.86,5.5)
 b(-4.796,5.277,0,3.247,1.788,5.5)
 b(-1.581,5.855,-.077,3.19,.748,5.349)
 b(-3.207,9.102,0,6.41,.208,5.952)
 d.tejado(-3.218,9.215,0,6.54,.701,6.068,0x865040,true)
 b(-4.787,6.146,2.792,3.16,.18,.194,gris)
 b(-4.296,5.834,2.854,2.248,.092,.207,metal)
 for(const x of [-5.344,-4.81])b(x,5.613,2.757,.328,.348,.068,oscuro)
 b(-5.531,6.71,2.767,.452,.55,.062,vidrio)
 b(-1.451,7.446,2.758,2.262,1.71,.062,vidrio)
 // Arcos de la escalera. La foto 2 deja ver la hoja del farol,
 // las lamas de la ventana y un nervio de yeso junto al arco.
 for(const [cx,base,alto,z,l] of [[-3.772,1.302,3.43,2.784,.814],[-3.683,6.248,8.222,2.784,.82]]){
  const h=alto-base,y=base+h*.5
  d.ventanaArco(cx,y,z,l,h,.114,oscuro)
  d.dintel(cx,alto-.092,2.881,.963,.31,.118,0,piedra)
  b(cx,base,2.877,1.112,.074,.207,metal)
  for(const s of [-1,1])b(cx+.445*s,y-.089,2.879,.062,h-.216,.087,piedra)
  if(!d.detalle)continue
  b(cx,y-.114,2.872,.045,h-.261,.059)
  for(let j=0;j<17;j++)b(cx,base+.089+(h-.542)*j/17,2.86,l-.055,.044,.045,metal)
  b(cx,alto-.411,2.887,l-.035,.039,.038)
  for(const s of [-1,1])d.viga(cx,alto-.411,2.895,cx+s*.253,alto-.172,2.894,.017,metal)
 }
 b(-3.688,2.298,2.615,1.047,4.24,.249)
 // Hueco real para la escalera de abanico, sin losa interpuesta.
 b(-4.786,.585,-.788,3.268,1.736,3.903)
 b(-5.381,.585,1.745,2.078,1.736,1.177)
 b(-5.381,1.319,2.543,2.078,.27,.417)
 b(-3.742,.027,1.941,1.18,.33,1.576,marfil)
 b(-5.384,.691,2.357,1.981,1.051,.062,oscuro)
 b(-6.356,2.906,0,.138,3.037,5.5)
 b(-3.219,3.994,-.826,.135,3.123,3.753)
 b(-3.219,1.243,-.826,.135,2.441,3.753)
 // Se conserva el hueco junto a la escalera. La cuadrícula blanca de la
 // sala avanza respecto a la pared y se apoya sobre una repisa de piedra.
 b(-5.236,1.692,2.641,2.131,.536,.218)
 b(-5.244,3.956,2.643,2.133,.885,.213)
 b(-4.402,2.734,2.639,.455,1.586,.221)
 cristal(-5.463,2.735,2.813,1.668,1.55,6)
 b(-5.466,1.958,2.856,1.894,.085,.221,gris)
 b(-3.187,2.683,2.74,.142,5.581,.233)
 // Farol de cuatro aristas con vidrio color ámbar.
 b(-3.274,2.861,2.938,.088,.202,.17,bronce)
 d.viga(-3.274,2.91,2.94,-3.274,2.984,3.062,.042,bronce)
 for(const y of [2.879,3.12])b(-3.274,y,3.062,.177,.037,.154,bronce)
 d.esfera(-3.274,3.004,3.061,.064,.107,.058,0xeacb84)
 if(d.detalle){
  for(const s of [-1,1])for(const a of [-1,1])
   d.viga(-3.274+s*.078,3.104,3.061+a*.068,-3.274+s*.056,2.882,3.061+a*.049,.012,bronce)
  d.tronco(-3.274,3.177,3.06,.132,.01,.089,bronce)
  d.tronco(-3.274,3.24,3.06,.019,.017,.057,bronce)
  b(-3.342,1.526,2.863,.064,.107,.044,metal)
 }
 // El portón está 1,25 m detrás del borde. La parte superior de la
 // jardinera queda a la izquierda de la entrada lateral, fuera de su paso.
 b(-1.585,1.039,-.709,3.159,2.961,4.042)
 b(-1.556,1.161,1.4,2.994,2.28,.189,piedra)
 b(-.081,2.725,0,.162,5.619,5.496)
 b(-1.567,2.632,0,3.1,.304,5.503)
 b(-1.598,3.038,2.649,3.145,1.155,.254)
 b(-1.596,5.147,2.638,3.155,.695,.238)
 b(-2.89,4.209,2.657,.572,1.196,.215)
 b(-.302,4.209,2.657,.289,1.196,.215)
 cristal(-1.524,4.208,2.718,2.159,1.186,6,true)
 b(-1.596,3.609,2.781,3.114,.091,.214,gris)
 b(-3.086,1.251,2.143,.087,2.144,1.011,marfil)
 d.ventanaArco(-3.028,1.244,2.212,.771,2.16,.031,caliza,PI/2)
 b(-1.548,.059,2.166,3.066,.14,2.415,sillar)
 b(-2.806,.147,2.067,.431,.031,.644,oscuro)
 b(-1.548,2.451,2.323,.231,.039,.176,metal)
 for(const s of [-1,1])b(-1.56+s*1.373,1.178,1.551,.099,2.124,.134,blanco)
 for(let i=-1;i<=1;i++){
  const u=-1.563+i*.802
  b(u,2.022,1.523,.488,.216,.088,oscuro)
  if(!d.detalle)continue
  for(let j=0;j<3;j++){
   b(u,.356+.575*j,1.517,.685,.459,.067,metal)
   b(u,.356+.575*j,1.559,.618,.393,.026,blanco)
  }
  if(i!==1){
   b(u,2.022,1.578,.024,.217,.027)
   b(u,2.022,1.578,.496,.021,.025)
  }
 }
 for(const [u,y,w,h] of [[-1.521,2.325,.021,.135],[-1.547,2.319,.119,.018]]){
  b(u,y,1.554,w,h,.023,oscuro)
 }
 d.viga(-1.601,2.319,1.554,-1.521,2.399,1.554,.009,oscuro)
 b(-4.87,.281,2.986,3.512,.58,.532,metal)
 b(-4.87,.583,2.966,3.372,.046,.409,0x6a5847)
 b(-4.87,.569,3.236,3.516,.09,.093)
 if(d.detalle)for(let i=0;i<13;i++){
  const x=-6.444+i*.258
  d.mata(x,.602,2.987,.281+.09*cos(4*i),i,0x44652c)
  if(i%3!==0)d.esfera(x,.877,3.062,.047,.046,.045,i%2?0x9a4752:0xd2a6a8)
 }
 // Patio de la pared posterior y escalones que suben a la cocina.
 b(-3.195,.615,-3.827,6.394,1.668,2.162,0x9e6e55)
 b(-3.195,2.373,-4.935,6.411,5.125,.167,0xc8a482)
 b(-3.195,4.96,-4.945,6.516,.141,.329,teja)
 for(const x of [-6.341,-.083])b(x,2.262,-3.79,.161,4.842,2.195,blanco)
 b(-4.793,4.101,-2.64,3.142,.656,.218)
 cristal(-4.79,2.622,-2.652,3.034,2.363,3)
 // Desembarco y salida desde la cocina, con un paño acristalado.
 b(-2.451,2.699,-3.273,1.245,.19,1.298)
 b(-1.588,5.124,-2.651,3.13,.745,.206)
 b(-.98,3.743,-2.648,1.823,1.994,.199)
 b(-2.994,3.774,-2.648,.321,2.017,.197)
 cristal(-2.4,3.771,-2.686,.881,1.995,2)
 b(-1.849,3.191,-3.297,.137,.867,1.235)
 b(-1.849,3.643,-3.297,.175,.073,1.291,gris)
 b(-5.188,2.841,-4.817,.891,1.102,.146,0x77533d)
 b(-5.188,2.841,-4.712,.698,.892,.102,0xaa8d68)
 if(!d.detalle)return
 for(let j=0;j<4;j++)for(let i=0;i<4;i++)b(-6.043+.563*i,1.808+j*.629,-4.84,.55,.617,.075,(i+j)%2?0xdbc09d:0xcbae8f)
 for(let i=0;i<7;i++){
  b(-4.414+i*.244,1.381+i*.194,-3.421,.265,.509,1.02,0xb5694d)
  if(i)b(-4.414+i*.244,1.451+.093*i,-3.421,.259,.226+.195*i,1.017)
  b(-4.414+i*.244,2.038+i*.194,-3.882,.043,.953,.036)
 }
 d.viga(-4.433,2.519,-3.882,-2.953,3.696,-3.882,.027,metal)
 for(let i=0;i<7;i++)b(-5.169,2.543+i*.105,-4.641,.667,.046,.042,0x836549)
 // Escalera de abanico bajo el arco, desde el vestíbulo a la sala.
 for(let i=0;i<8;i++){
  const a=PI/2+i*PI/14,x=-4.321+.617*sin(a),z=2.262+.617*cos(a)
  d.caja(x,.283+i*.155,z,.255,.17,1.021,a,marfil)
  d.caja(x-.101*cos(a),.375+i*.155,z+.101*sin(a),.023,.017,.643,a,gris)
 }
 for(const x of [-4.068,-3.269])b(x,1.848,1.151,.046,.816,.061,metal)
 d.cristalClaro(-3.658,1.833,1.148,.793,.727,.033,0x8d9997)
 for(const y of [1.573,2.244])b(-3.681,y,1.145,.825,.066,.067,metal)
 // Tres muros de la sala y el jardín se reconocen en ambas direcciones.
 b(-6.273,2.77,-.55,.041,2.679,4.054,0x7e7774)
 for(let j=0;j<3;j++)b(-6.105,3.075+j*.381,-.493+j*.318,.332,.065,1.021,blanco)
 for(const [x,z,w,t] of [[-5.878,-.388,2.02,0xf7f0e4],[-3.629,-.684,1.853,0xe6c9c1]]){
  const u=Math.sign(x+5)
  d.cojin(x,1.735,z,.721,.381,w,t)
  d.cojin(x+.301*u,1.992,z,.172,.682,w,t)
  for(let j=0;j<3;j++)d.cojin(x+.176*u,2.072,z+(j-1)*.561,.192,.423,.447,j===1?t:0x705455,.139*j)
 }
 b(-4.718,1.931,-.366,.655,.036,1.242,0x362f32)
 for(const s of [-1,1]){
  for(const k of [-1,1])b(-4.718+s*.258,1.68,-.366+k*.532,.026,.47,.036,metal)
  b(-5.433+s*.346,1.705,2.021,.568,.502,.612,bronce)
  d.cojin(-5.433+s*.346,1.973,2.009,.553,.104,.603,0xf2decb)
  b(-5.433+s*.346,2.024,2.36,.57,.432,.045,bronce)
 }
 d.tronco(-4.173,1.661,.791,.21,.183,.422,metal)
 d.mata(-4.173,1.853,.791,.555,3,0x405a41)
 // Comedor azul entre dos ventanas, cocina al costado y espejo largo.
 for(const z of [-1.929,1.807])d.dintel(-1.461,5.207,z,2.46,1.012,.133,0,piedra)
 b(-.177,4.239,-.077,.063,.98,1.855,bronce)
 b(-.217,4.238,-.077,.053,.871,1.752,0x899697)
 b(-1.468,3.508,.015,.919,.061,1.382,0x858788)
 for(const i of [-1,1])for(const j of [-1,1]){
  b(-1.468+i*.409,3.143,.017+j*.611,.056,.72,.058,metal)
  b(-1.468+i*.681,3.205,.016+j*.395,.421,.097,.477,0x1d6b8b)
  b(-1.468+i*.886,3.444,.016+j*.395,.071,.519,.469,0x2c6484)
 }
 b(-2.88,3.171,-.687,.574,.821,2.498,piedra)
 b(-2.88,3.633,-.687,.623,.073,2.532,0x433f3b)
 b(-2.934,4.69,-.687,.431,.724,2.461,piedra)
 for(let i=0;i<5;i++){
  b(-2.572,3.199,.247-i*.47,.061,.661,.442,blanco)
  b(-2.707,4.696,.249-i*.47,.043,.621,.437,blanco)
 }
}

function hileraRamal(d){
 d.orientar(...ramal)
 const b=(x,y,z,w,h,f,t=blanco)=>d.caja(x,y,z,w,h,f,0,t)
 galeria(d,b)
 // Saliente a la izquierda de la casa fotografiada.
 b(-9.641,3.664,-.196,6.43,10.659,5.109)
 b(-9.641,9.075,0,6.432,.171,5.776)
 d.tejado(-9.641,9.173,0,6.514,.672,5.921,0x994e38,true)
 b(-8.093,6.755,2.69,3.072,4.447,.738)
 b(-8.083,6.914,3.072,1.531,1.309,.103,vidrio)
 b(-8.082,6.282,3.152,1.711,.083,.217,gris)
 // Paño de retorno acristalado. La retícula gira por los dos costados.
 b(-8.217,2.006,2.624,2.301,.994,.592)
 b(-8.217,2.507,2.663,2.387,.081,.668,gris)
 b(-8.217,4.252,2.624,2.302,.56,.601)
 b(-8.217,3.246,2.856,2.257,1.462,.052,vidrio)
 for(let i=-3;i<=3;i++)b(-8.217+i*.371,3.242,2.899,.035,1.52,.053)
 for(let i=0;i<6;i++)b(-8.217,2.511+i*.292,2.901,2.252,.033,.043)
 for(const s of [-1,1]){
  b(-8.217+s*1.109,3.242,2.618,.061,1.478,.557,vidrio)
  if(d.detalle){
   for(let i=0;i<6;i++)b(-8.217+s*1.149,2.511+i*.292,2.627,.038,.033,.545)
   for(const z of [2.437,2.604,2.782,2.881])b(-8.217+s*1.149,3.228,z,.04,1.476,.033)
  }
 }
 d.ventanaArco(-10.226,2.415,2.367,.838,2.314,.114,vidrio)
 b(-11.683,1.275,2.388,2.019,2.493,.104,metal)
 for(const y of [3.987,6.862])b(-11.66,y,2.427,1.898,1.261,.13,vidrio)
 // Dos portones juntos, ventana recta y arco alto observados desde
 // el balcón. La fotografía no identifica el número de estas casas.
 // El portón izquierdo se ve abierto. La profundidad es una estimación.
 b(6.428,5.708,-.132,12.85,6.582,5.236)
 b(1.767,.387,-.132,3.528,4.071,5.236)
 b(9.461,.387,-.132,6.784,4.071,5.236)
 b(4.799,.387,-1.625,2.541,4.071,2.251)
 b(4.799,-.106,1.003,2.539,.379,3.014,gris)
 b(4.799,1.232,-.462,2.53,2.262,.081,oscuro)
 b(2.097,.199,3.11,2.186,.482,.998,metal)
 b(2.097,.45,3.11,2.05,.062,.814,0x745c46)
 for(const [x,h] of [[1.735,3.753],[2.692,2.369]]){
  d.tronco(x,.662,3.141,.079,.073,.718,0x79593d)
  d.tronco(x,h*.5+.72,3.141,.472,.094,h,0x30522d)
  if(d.detalle)for(let i=0;i<13;i++){
   const t=i/13,r=(1-t)*.33
   d.esfera(x+r*cos(2.407*i),.872+h*t,3.141+r*sin(2.407*i),.084+r*.52,h*.139,.091+r*.51,i%2?0x2e512b:0x325931)
  }
 }
 b(6.427,9.072,-.023,12.888,.161,5.729)
 d.tejado(6.428,9.183,0,12.963,.672,6.025,0x98503c,true)
 for(const s of [-1,1]){
  const x=6.427+1.628*s
  if(s===1)b(x,1.125,2.512,2.536,2.42,.109,0xeee9de)
  b(x,5.82,2.622,3.09,5.901,.371)
  b(x,4.316,2.845,1.846,1.331,.132,vidrio)
  b(x,3.641,2.907,2.519,.081,.165,metal)
  b(x,7.323,2.841,2.866,2.679,.123,metal)
  d.ventanaArco(x+s*2.101,2.341,2.539,.798,2.466,.122,vidrio)
  b(x+s*3.694,2.648,2.52,1.991,1.718,.089,vidrio)
  b(x+s*3.694,6.361,2.521,1.713,1.327,.089,vidrio)
  if(!d.detalle)continue
  for(let j=-1;j<=1;j++){
   if(s===1)b(x+j*.775,2.064,2.602,.62,.241,.039,oscuro)
   b(x+j*.456,4.318,2.934,.036,1.32,.041)
   b(x,4.314+j*.337,2.936,1.843,.032,.043)
  }
  if(s===1)for(let j=0;j<4;j++)b(x,.172+j*.477,2.603,2.487,.024,.021,gris)
 }
}

export const altosVilla=[{
 id:'villa-altos',n:'Altos de Villa Santos',dir:'Carrera 49C #102-107',
 x:-3980.28,z:-1165.58,a:-2.433,elevacion:-.102,radio:106,
 fuente:'https://www-img-cc.s3.amazonaws.com/inmuebles/images/3192601/___17339335851_plana.jpeg',
 alcance:'Portería, aleros y casa 4 por fotos · ubicación de las viviendas y distribución aproximadas',residenciaPropia:1001167144,
 pisosJuego:3,alturaJuego:9.92,
 perspectivas:[
  {vista:'esquina',nombre:'Casa de la esquina',origen:[-3996.2,-1149.4],ojo:[-3986.2,3.74,-1163.1],rumbo:Math.atan2(-10,-13.7),inclinacion:-.084,campo:53},
  camaraCasa('foto-4','Casa 4 desde el acceso del garaje · ubicación estimada',-2.036134,1.777765,5.574864,-3.000405,2.720823,2.734057,92.157887),
  camaraCasa('casa-4','Frente de la casa 4 · ubicación estimada',-.047,1.611,7.577,-3.934,2.837,2.628,67),
  camaraCasa('mirador','Ventanal vecino',-6.091,1.734,7.647,-8.623,3.184,2.713,65),
  camaraCasa('escalera','Escalera de abanico',-3.337,1.772,2.294,-4.003,1.218,1.149,81),
  camaraCasa('sala','Sala y escalera de la casa 4',-4.892,2.821,-2.054,-5.056,2.261,2.312,71),
  camaraCasa('patio','Patio y corredera',-5.331,2.946,1.417,-4.653,2.31,-2.632,72),
  camaraCasa('gradas','Escalones de terracota',-6.078,2.755,-3.544,-4.181,2.217,-3.526,76),
  camaraCasa('comedor','Mesa y cocina',-1.23,4.097,1.972,-1.76,3.811,-1.469,78),
  camaraCasa('garajes','Pareja de portones',4.517,1.414,7.525,6.46,3.182,2.732,69),
  {vista:'bulevar',nombre:'Desde Bio Banús',origen:[-4000.79,-1120.83],ojo:[-4000.79,16.88,-1120.83],rumbo:-.058,inclinacion:.242,campo:51},
  {vista:'aleros-47',nombre:'Tejas hacia la carrera 47',origen:[-3985.7,-1140.5],
   ojo:[-3977.365,10.452,-1134.275],rumbo:-.944,inclinacion:.315,campo:56,encuadre:.719}
 ],
 ocultar:piezas.map(([,x,z])=>[x,z]),
 dibujar(d){
  porteria(d)
  for(const pieza of piezas){
   if(pieza[0]===0)hileraRamal(d)
   else if(pieza[0]>=35&&pieza[0]<=38)alaPorteria(d,pieza)
   else vivienda(d,pieza)
  }
  d.orientar()
 }
}]
