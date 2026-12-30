// Manzana junto a Madrid. Alturas y contornos de OpenStreetMap, ODbL.
// El dron documenta las cubiertas. Frentes interpretados y cruce de
// direcciones en source/barranquilla/norte/rioAzoteas85.md.
const {sin,cos,PI,atan2}=Math
const blanco=0xebe8dc,arena=0xd6b997,aluminio=0xa4a49d,acero=0x434645,
 teca=0x805437,gris=0xa8a298,oliva=0x546e3e,piedra=0xc4b39c
function solar(x,z,a){
 return {x,z,a,p:(u,v)=>[x+cos(a)*u+sin(a)*v,z-sin(a)*u+cos(a)*v]}
}
const parque=solar(-1485.6,-1430,2.69),local=solar(-1486.6,-1401.8,.944),
 cruce=solar(-1500.3,-1378.9,-.474)
function taller(d,o){
 d.orientar(o.x,o.z,o.a)
 const c=(x,y,z,w,h,f,t,a=0)=>d.caja(x,y,z,w,h,f,a,t)
 function ventana(x,y,z,w,a=0){
  d.planta('azoteas-85-ventana',x,y,z,a,w,b=>{
   b(0,0,0,1,1.664,.079,0x524842)
   b(0,0,.057,.969,1.556,.054,0x405257)
   b(0,-.833,.021,1.061,.104,.214,blanco)
   if(!d.detalle)return
   for(let i=0;i<3;i++){
    b((i-1)*.32,0,.081,.299,1.493,.026,[0x657576,0x4c6367,0x55676a][i])
    if(i<2)b((i-.5)*.32,0,.103,.016,1.537,.052,acero)
   }
   for(const s of [-1,1])b(0,s*.758,.089,.979,.033,.031,aluminio)
  })
 }
 function puerta(x,y,z,w){
  c(x,y+1.111,z,w+.142,2.338,.168,0x49392b)
  c(x,y+1.099,z+.104,w,2.193,.101,teca)
  if(d.detalle)for(let i=0;i<13;i++)
   c(x+w*((i+.5)/13-.5),y+1.093,z+.177,w/15,2.131,.058,i%3?0x936345:0x845733)
  c(x+w*.351,y+1.106,z+.224,.041,.836,.057,blanco)
 }
 function matera(x,y,z,w,h){
  c(x,y+h/2-.237,z,w,h+.474,1.111,piedra)
  c(x,y+h,z,w+.079,.099,1.167,blanco)
  c(x,y+h+.044,z,w-.181,.072,.961,0x59462f)
  const n=Math.ceil(w/.577)
  for(let i=0;i<n;i++){
   const u=x+w*((i+.5)/n-.5),v=z+.191*sin(i*2.8)
   if(d.detalle){
    d.mata(u,y+h+.055,v,.852+.136*cos(i),1.467*i,i%2?0x45773b:0x638936)
    d.mata(u+.144,y+h+.073,v+.212,.523+.106*cos(i),2.113*i,0x799748)
   }else if(i%2===0)d.esfera(u,y+h+.251,v,.616,.337,.391,oliva)
  }
 }
 // El tono varía entre bandas de impermeabilización. Las paredes del
 // pretil se dibujan aparte para seguir los entrantes de cada cubierta.
 function azotea(x,y,z,w,l,oscura){
  c(x,y-.101,z,w,.202,l,oscura?0x626365:0x77716b)
  if(!d.detalle)return
  const n=Math.ceil(w/1.067)
  for(let j=0;j<n;j++){
   const u=x+w*((j+.5)/n-.5)
   c(u,y+.012,z,w/n-.024,.032,l-.086,oscura?
    [0x626466,0x606163,0x676a69][j%3]:[0x7b766d,0x807c76,0x7a746e][j%3])
   for(let i=0;i<3;i++)
    c(u,y+.033,z+l*(.337*(i-1)+.047*sin(j*2.731)),w/n-.067,.012,.032,0x96938a)
  }
 }
 function pretil(x,y,z,w,l,h,t){
  c(x,y+h/2-.032,z,w,h+.062,l,t)
  c(x,y+h-.023,z,w+.042,.046,l+.043,blanco)
 }
 function acceso(x,z,w,l,y,t){
  c(x,y-.457,z,w,.853,l,0x978b79)
  d.adoquin(x,z,w,l,t,y)
 }
 function terminar(...plantas){
  d.orientar()
  for(const [x,z,h,palma] of plantas)d.arbol(...o.p(x,z),h,palma?'palma':'copa')
 }
 return {c,ventana,puerta,matera,azotea,pretil,acceso,terminar}
}

// El volumen se retranquea en la izquierda para dejar libre la pequeña
// huella de la entrada de Laureles. No se presupone un paso entre ambos.
function tresNiveles(d){
 const {c,ventana,puerta,matera,azotea,pretil,acceso,terminar}=taller(d,parque)
 const trigo=0xd3b698,marfil=0xe6d6bf
 c(.004,3.784,-2.481,14.166,10.114,9.932,trigo)
 c(1.827,3.795,4.978,10.414,10.082,4.913,arena)
 // Pared posterior pálida, dos cuerpos y junta bajo el pretil claro.
 c(-.004,4.275,-7.472,14.172,9.097,.071,marfil)
 for(let i=0;i<3;i++){
  const y=1.471+i*2.966
  for(const x of [-5.405,-1.746,1.815,5.31])ventana(x,y,-7.524,2.133,PI)
  for(const z of [-5.341,-1.691,1.491])ventana(-7.105,y,z,1.647,-PI/2)
  for(const z of [-5.28,-1.055,3.009,5.956])ventana(7.109,y,z,1.856,PI/2)
  ventana(-5.21,y,2.493,2.015)
  if(i){
   ventana(-.947,y,7.449,3.276)
   ventana(4.874,y,7.462,3.105)
   c(1.838,y+1.257,7.533,10.64,.164,.356,marfil)
  }
  c(.017,y+1.276,-7.535,14.233,.132,.159,blanco)
 }
 puerta(-.936,.101,7.443,1.463)
 ventana(4.183,1.439,7.448,3.56)
 c(-.974,2.613,8.371,4.296,.247,2.128,marfil)
 d.cieloRaso(-.965,2.423,8.406,4.151,.139,2.057,0xe5d8c4)
 for(const x of [-2.878,1.051]){
  c(x,1.066,9.069,.216,2.834,.259,arena)
  c(x,1.023,9.204,.119,2.784,.046,blanco)
 }
 c(-.921,-.236,8.304,3.586,.651,1.766,piedra)
 for(let i=0;i<4;i++)c(-.925,-.33-i*.133,9.331+i*.344,3.116,.669,.368,i%2?0xc6b69c:0xd7c5aa)
 for(const x of [-2.31,.444]){
  d.viga(x,1.021,9.147,x,.436,10.745,.031,acero)
  for(let i=0;i<2;i++)c(x,.519-.513*i,9.162+1.541*i,.046,1.001,.042,acero)
 }
 for(let i=0;i<6;i++)acceso(-.918,11.623+1.948*i,2.692,1.959,-.391-.067*i,0xbbafa2)
 matera(4.057,-.184,8.383,5.402,.557)
 matera(4.458,-.491,16.229,5.812,.551)
 // Cubierta oscura en L y bordillo claro, en el extremo inferior
 // izquierdo de la foto 24 de Arquitectura y Concreto.
 azotea(.004,8.967,-2.474,14.311,10.117,false)
 azotea(1.825,8.965,5.011,10.662,5.017,false)
 for(const [x,z,w,l] of [[0,-7.451,14.259,.16],[-7.074,-2.473,.173,10.054],
  [-5.248,2.479,3.777,.169],[-3.446,4.995,.161,5.119],
  [1.808,7.451,10.634,.17],[7.073,-.011,.173,14.984]])
  pretil(x,8.965,z,w,l,.395,blanco)
 terminar([2.474,12.277,5.568,true],[6.111,13.774,6.112])
}

// Casa baja de la calle 85. El comercio se identifica por dirección.
// La terraza, la barra y la carpintería son interpretativas.
function cafe(d){
 const {c,ventana,matera,azotea,pretil,acceso,terminar}=taller(d,local)
 const crema=0xe8e2d2,sauce=0x637048,tierra=0x98725b
 c(.026,.797,-3.302,15.253,4.098,18.907,crema)
 for(const s of [-1,1]){
  c(s*7.395,.837,9.33,.431,3.982,6.586,crema)
  for(let z of [-9.983,-5.624,-1.449,2.706])ventana(s*7.663,1.657,z,2.368,s*PI/2)
 }
 for(const x of [-5.339,-1.767,1.826,5.471])ventana(x,1.503,-12.781,2.427,PI)
 azotea(0,2.922,-.024,15.384,25.638,true)
 for(const s of [-1,1]){
  pretil(7.604*s,2.921,0,.154,25.506,.199,gris)
  pretil(0,2.921,12.725*s,15.211,.146,.199,gris)
 }
 c(-4.741,3.021,-3.307,.99,.166,1.367,0x929088)
 c(-4.747,3.108,-3.298,.762,.022,1.058,0xb2b4ad)
 c(2.812,3.041,3.648,.683,.134,.759,aluminio)
 // Local abierto hacia la franja de acceso. Un marco de vidrio por
 // cada lado de la puerta deja visible el mesón.
 acceso(0,9.721,14.849,7.153,.279,0xcdbb9e)
 c(.021,2.703,12.591,15.291,.249,.483,blanco)
 c(.024,2.862,12.687,15.437,.114,.533,oliva)
 d.cieloRaso(0,2.601,9.352,14.277,.113,6.244,0xebdac1)
 for(const s of [-1,1]){
  const x=s*4.061
  d.cristalClaro(x,1.438,11.816,5.798,2.187,.037,0x527673)
  for(let k=0;k<4;k++)c(x+(k-1.5)*1.943,1.452,11.833,.055,2.291,.067,acero)
  for(const y of [.355,2.547])c(x,y,11.84,5.93,.091,.119,acero)
  c(s*7.016,1.225,12.199,.365,2.827,1.141,crema)
  c(s*1.145,1.266,12.231,.134,2.886,1.087,teca)
 }
 c(-3.369,1.481,6.187,6.376,2.326,.163,sauce)
 for(let k=0;k<3;k++){
  const y=1.169+k*.479
  c(-3.385,y,6.48,5.588,.074,.511,teca)
  if(d.detalle)for(let j=0;j<12;j++)
   d.tronco(-5.925+.349*j+.207*(j%3),y+.166,6.564,.091,.084,.245,j%3?crema:tierra)
 }
 c(-3.491,.679,8.026,5.98,.828,.783,tierra)
 c(-3.487,1.122,8.038,6.128,.117,.86,crema)
 if(d.detalle){
  d.perfiles(-3.419,.665,8.459,5.624,.743,.053,22,false,teca)
  c(-2.266,1.383,8.085,.821,.447,.511,acero)
  c(-2.266,1.559,8.245,.807,.097,.487,aluminio)
 }
 // Dejar una vista del mostrador a través de las hojas abiertas.
 c(.811,1.516,6.194,2.084,2.323,.146,sauce)
 c(.546,.691,8.041,2.122,.819,.757,tierra)
 c(.544,1.119,8.033,2.167,.123,.876,crema)
 c(.285,1.236,8.157,.42,.122,.238,acero)
 c(.298,1.464,8.174,.438,.336,.067,acero)
 if(d.detalle){
  for(let j=0;j<17;j++)c(1.887+j*.277,1.534,6.254,.219,2.293,.147,j%3?teca:tierra)
  for(let j=0;j<5;j++){
   const x=-4.06+j*2.121
   d.tronco(x,2.366,8.697,.015,.015,.482,acero)
   d.tronco(x,2.147,8.697,.16,.069,.197,tierra)
   d.esfera(x,2.037,8.697,.073,.079,.073,0xffe3a6)
  }
  for(let j=0;j<4;j++)d.tronco(-1.117+.189*j,1.29,8.059,.063,.062,.231,crema)
 }
 // La cota del andén cambia a lo ancho del solar.
 for(let j=0;j<7;j++){
  const x=-6.331+j*2.122
  acceso(x,16.541,2.131,6.553,.214-.044*j,0xbfac91)
 }
 acceso(.02,20.251,2.868,2.722,.065,0xbfb5a1)
 for(const x of [-4.826,4.625]){
  const y=x<0?.243:.036
  matera(x,y,18.698,5.618,.354)
  for(let j=0;j<2;j++){
   const u=x+(j-.5)*2.119
   d.tronco(u,y+.332,15.405,.067,.062,.644,acero)
   d.tronco(u,y+.698,15.405,.426,.422,.091,teca)
   for(const s of [-1,1]){
    c(u,y+.425,15.408+s*.651,.467,.089,.444,sauce)
    c(u,y+.641,15.408+s*.839,.456,.486,.065,sauce)
    for(let t of [-1,1])
     c(u+t*.173,y+.222,15.408+s*.666,.054,.416,.219,acero)
   }
  }
 }
 terminar([-6.691,17.009,4.917],[6.214,17.15,5.316],[-8.245,4.426,5.233])
}

// El entrante profundo de la fachada posterior sigue el límite con
// 675202760. La casa de dos pisos solo sustituye la huella 674911431.
function esquina(d){
 const {c,ventana,puerta,matera,acceso,terminar}=taller(d,cruce)
 const cal=0xe4e3db,nube=0xb7b9b6,tinta=0x455354
 c(2.034,2.473,-.797,7.712,6.556,13.934,cal)
 c(7.416,2.497,-.041,2.933,6.524,12.206,cal)
 c(-5.39,2.488,2.017,6.967,6.537,10.21,blanco)
 c(3.392,4.246,6.955,10.936,2.945,1.696,blanco)
 c(5.904,1.031,6.917,5.872,3.788,1.673,cal)
 // Frente de dos piezas sobre una cornisa. Los paños se deducen
 // de la posición de la casa de la esquina, no de un local comercial.
 for(const x of [-7.121,-3.665]){
  ventana(x,4.466,7.148,2.749)
  c(x,1.748,7.151,3.334,2.147,.066,tinta)
  if(d.detalle)for(let i=0;i<16;i++)c(x,.745+i*.132,7.211,3.219,.109,.054,0x757879)
 }
 for(const x of [.505,5.806])ventana(x,4.434,7.837,3.772)
 ventana(5.826,1.813,7.777,3.413)
 puerta(.255,.592,6.232,1.672)
 d.cieloRaso(.422,2.846,7.042,4.641,.102,1.728,0xd7c6ae)
 c(3.351,2.961,7.993,11.077,.231,.552,blanco)
 c(-5.421,2.972,7.438,7.169,.217,.658,nube)
 for(let i=0;i<2;i++){
  const y=1.843+2.623*i
  for(const z of [-4.247,.409,5.298])ventana(8.911,y,z,3.101,PI/2)
  for(const z of [-1.48,4.627])ventana(-8.907,y,z,2.089,-PI/2)
  for(const x of [.161,3.644])ventana(x,y,-7.816,2.036,PI)
  ventana(-5.359,y,-3.112,2.302,PI)
 }
 c(-1.583,1.533,7.305,.335,2.689,1.316,nube)
 c(2.632,1.583,7.297,.316,2.741,1.305,nube)
 c(.443,.215,7.572,4.259,.817,2.803,gris)
 acceso(.348,11.784,3.219,6.481,.838,0xc6b89e)
 for(let i=0;i<3;i++)acceso(-5.483,8.864+2.868*i,6.833,2.894,.657+.104*i,0xb0aea6)
 matera(5.394,.711,9.182,5.062,.381)
 matera(4.938,.794,13.746,5.39,.463)
 // Faldones grises de muy poca pendiente y listón claro. La forma de
 // los recortes de atrás se conserva también al mirar desde arriba.
 for(const [x,z,w,l,h] of [[3.461,.822,11.095,14.272,.41],
  [-5.327,2.066,7.239,10.697,.33],[2.009,-7.008,8.125,1.903,.176]]){
  c(x,5.726,z,w,.184,l,cal)
  c(x,5.789,z,w+.137,.082,l+.126,blanco)
  d.tejado(x,5.83,z,w-.078,h,l-.079,0x808183)
 }
 terminar([-8.249,13.541,4.538,true],[8.337,11.691,6.196],[11.961,-2.133,5.72])
}

const fuente='https://arquitecturayconcreto.com/proyectos/caribe/lunique-apartamentos/'
function visita(o,id,n,dir,pisos,ancho,dibujar,camara,cubierta,alcance){
 const [i,j,k,l,elevacion]=camara,[x,z]=o.p(i,j),[u,v]=o.p(k,l)
 const [ox,oz,h,inclinacion]=cubierta
 return {id,n,dir:dir+' · Riomar',x,z,a:atan2(u-x,z-v),radio:132,elevacion,
  edificio:{x:o.x,z:o.z,h:pisos*3.12,ancho,encuadre:.54,nombre:n},
  pisosJuego:pisos,alturaJuego:pisos*3.12,ocultar:[[o.x,o.z]],dibujar,fuente,alcance,
  perspectivas:[{vista:'cubierta',nombre:'Vista de la cubierta',origen:[o.x,o.z],
   ojo:[ox,h,oz],rumbo:atan2(o.x-ox,oz-o.z),inclinacion,campo:48}]}
}

export const rioAzoteas85=[
 visita(parque,'riomar-vecina-laureles','Edificio junto a Laureles','Carrera 64 entre 85-35 y 85-53',
  3,14.29,tresNiveles,[.074,29.023,.092,7.414,-.156],[-1508,-1404,25.781,.516],
  'Cubierta oscura de borde claro y planta en L. Tres niveles por cartografía. Entrada y relación con Laureles pendientes.'),
 visita(local,'riomar-aura-85','Casa de Aura Coffee Matcha','Calle 85 #59B-33',
  1,15.41,cafe,[-.632,26.185,.077,11.959,-.021],[-1513,-1378,24.057,.538],
  'Techo gris junto al Madrid y local identificado por dirección. Falta foto frontal. Acceso, barra y mobiliario interpretativos.'),
 visita(cruce,'riomar-esquina-59b-85','Casa de la esquina de la 59B','Carrera 59B #85-12',
  2,17.824,esquina,[-2.178,20.886,.652,7.592,-.096],[-1525,-1358,23.703,.543],
  'Esquina y parte de la cubierta junto a la calle 85. Dos plantas del mapa. Aleros, vanos y porche aproximados.')
]
