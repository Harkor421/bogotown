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
  g.fillStyle=tinta;g.textAlign='center';g.font='bold 116px Georgia,serif'
  g.fillText('102-107',512,111)
 })
}

function porteria(d){
 d.orientar(-3985.50,-1155.60,2.65217)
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
 b(3.86,-.12,-3.1,3.24,2.37,3.45,pizarra)
 b(3.86,1.81,-3.1,3.15,1.54,3.39,oscuro)
 b(3.86,2.786,-3.04,3.73,.485,3.91,gris)
 b(3.86,2.517,-3.04,3.75,.077,3.925)
 b(3.86,1.087,-3.1,3.32,.116,3.58,caliza)
 for(const u of [2.25,3.41,4.4,5.47])b(u,1.8,-1.38,.085,1.52,.105,sillar)
 for(const v of [-2.6,-3.86,-4.77])b(2.24,1.8,v,.101,1.53,.071,sillar)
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
   b(3.85,2.61+.089*i,-1.07,3.7,.056,.037,t)
   b(1.99,2.61+.089*i,-3.04,.037,.056,3.89,t)
  }
  for(let i=0;i<7;i++)for(let j=0;j<3;j++)
   b(4.1+.591*i,.211+.392*j,.323,.581,.376,.034,(i+2*j)%4?0xc7b28f:0xbda481)
  for(let i=0;i<9;i++){
   b(3.82,.175+.101*i,-1.362,3.18,.077,.048,i%2?0x9e8774:0xbca994)
   b(2.224,.175+.101*i,-3.08,.051,.077,3.4,i%2?0xb09b80:0x827361)
  }
 }
 // Jardinera al pie de la placa, maceta y palmera detrás del muro.
 b(5.99,-.306,1.017,4.36,.862,1.33,caliza)
 b(5.99,.139,1.017,4.19,.06,1.186,0x665345)
 d.arbol(7.62,-2.64,5.53,'palma')
 d.arbol(-5.9,-2.62,5.38,'palma')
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

function vivienda(d,[num,x,z,w,f,a]){
 d.orientar(x,z,a)
 const b=(u,y,v,w,h,f,t=blanco)=>d.caja(u,y,v,w,h,f,0,t)
 const frente=num>=35&&num<=38,esquina=num===38
 const v=f*.5,l=w*.5
 b(0,3.46,0,w,11.02,f)
 b(0,8.999,0,w+.25,.175,f+.548)
 b(0,9.168,0,w+.363,.183,f+.636,teja)
 // Paños escalonados para la pendiente suave de los faldones.
 if(d.detalle){
  for(let k=1;k<5;k++)
   b(0,9.13+k*.138,0,w+.295,.174,(f+.62)*(1-k*.213),k%2?teja:0x965d45)
  if(frente||num===25||num===39)
   for(let u=.12;u<w;u+=.21)d.viga(u-l,9.208,v+.344,u-l,9.821,.265,.054,0x975c42)
 }
 // La pieza larga del ramal occidental comparte huella. Los ejes de
 // ventanas modulan el frente sin subdividir el contorno cartográfico.
 const n=num===0?6:1,m=w/n
 function ventana(u,y,v,w,h,t=vidrio){
  b(u,y,v,w,h,.096,t)
  if(!d.detalle)return
  b(u,y,v+.068,.04,h,.042,metal)
  b(u,y-h*.5,v+.036,w+.1,.073,.146,gris)
  if(!frente&&num!==25&&num!==39)return
  for(const s of [-1,1])b(u+w*.5*s,y,v+.055,.066,h,.064)
  if(esquina||num===25)for(let j=-2;j<=2;j++)
   b(u+j*w*.173,y,v+.092,.021,h,.021,metal)
 }
 for(let i=0;i<n;i++){
  const u=m*(i+.5)-l
  b(u+m*.221,1.17,v,.867,2.37,.145,oscuro)
  b(u-m*.185,1.62,v,m*.356,1.36,.105,vidrio)
  if(d.detalle){
   b(u,2.528,v+.2,m*.91,.135,.644)
   b(u,.036,v+.257,m*.86,.25,.617,sillar)
   if(frente)b(u,1.27,-v,m*.79,2.47,.127,oscuro)
  }
  for(let j=1;j<3;j++){
   const y=3*j+.085
   if(esquina||num===25||num===39){
    const p=esquina?u-m*.176:u+m*.154
    ventana(p,y+1.135,v,m*.516,2.239,j===1?oscuro:vidrio)
    if(!esquina)ventana(u-m*.289,y+1.548,v,m*.253,1.313)
    // Murete opaco de esquina con dos testeros y vierteaguas gris.
    const c=esquina?-l+1.003:p,an=esquina?2.06:m*.575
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
 if(esquina||num===42||num===35||num===34||num===0){
  // Costados visibles desde el acceso y las esquinas de la vía interior.
  for(let j=1;j<3;j++){
   const s=esquina?-1:1,y=3*j+1.595
   for(const k of [-.57,.581]){
    b(l*s,y,v*k,.124,1.31,esquina?.78:1.505,vidrio)
    if(d.detalle)b((l+.066)*s,y-.67,v*k,.107,.08,esquina?.93:1.545,gris)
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
 if(esquina&&d.detalle){
  // Marquesina liviana con ménsulas negras e hilera de tejas en el testero.
  b(.37,2.899,v+.329,2.48,.083,.733,gris)
  for(const k of [-.716,.375,1.488])d.viga(k,2.524,v,k,2.889,v+.58,.028,oscuro)
  for(let u=.12;u<f;u+=.214)d.viga(-l-.187,9.169,u-v,-l+.081,9.231,u-v,.063,0x744435)
 }
}

export const altosVilla=[{
 id:'villa-altos',n:'Altos de Villa Santos',dir:'Carrera 49C #102-107',
 x:-3980.28,z:-1165.58,a:-2.433,elevacion:-.102,radio:106,
 fuente:'https://www-img-cc.s3.amazonaws.com/inmuebles/images/3192601/___17339335851_plana.jpeg',
 alcance:'Conjunto de referencia',residenciaPropia:1001167144,
 ocultar:piezas.map(([,x,z])=>[x,z]),
 dibujar(d){
  porteria(d)
  for(const pieza of piezas)vivienda(d,pieza)
  d.orientar()
 }
}]
