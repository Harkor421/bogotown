// Croquis fotográfico de Arte 57. Se dibuja en el hueco de la manzana
// sin quitar las dos casas vecinas ni generar una ficha de Catastro.
// Ver source/barranquilla/norte/rioArte57.md.
const X=-1722.45,Z=-1189.82,A=-.489
const {sin,cos,atan2}=Math
const ladrillo=0xd09b7f,terra=0xab725e,grava=0x9e9a90,miel=0xc49274,
 arena=0xcfa784,crema=0xf1e7d4,perfil=0x21252a,acero=0xc4c2b8,
 verde=0x526832,madera=0x7d604b,sombra=0x313638
const vidrios=[0x3d5662,0x384c56,0x485f6a,0x354b57,0x57717b]
const base=4.433,paso=3.22,H=base+paso*6
function punto(x,z){return [X+x*cos(A)+z*sin(A),Z-x*sin(A)+z*cos(A)]}

// La escalera y las jardineras no llegan al separador ni al andén.
// El lado del fondo y los sótanos quedan pendientes de medición.
const huella=[
 [-10.334,-11.826],[10.426,-11.826],[10.426,10.637],[7.789,10.637],
 [7.789,15.736],[2.561,15.736],[2.561,14.859],[-3.822,14.859],
 [-3.822,10.637],[-10.334,10.637]
].flatMap(([x,z])=>punto(x,z))

function ventana(d,b,x,y,z,w,h,c,n=2){
 b(x,y,z,w,h,.154,perfil)
 b(x,y,z+.088,w-.108,h-.107,.053,c)
 if(!d.detalle)return
 for(let k=1;k<n;k++)b(x+w*(k/n-.5),y,z+.134,.049,h-.038,.052,perfil)
 b(x,y-h*.5,z+.065,w+.072,.049,.177,0x6e6157)
}

function jardinera(d,b,x,y,z,w,f,t){
 b(x,y+.171,z,w,.338,f,t)
 b(x,y+.348,z,w-.063,.046,f-.048,0x634e39)
 const n=Math.ceil(w/.372)
 for(let i=0;i<n;i++){
  const u=x+w*((i+.5)/n-.5)
  d.esfera(u,y+.505,z+.064*cos(i),.239,.218+.049*sin(i*4),.209,i%2?verde:0x748a45)
 }
}

function balcon(d,b,x,y,z,w,maximo,indice){
 const borde=z+1.543
 b(x,y-.016,z+.742,w,.228,1.608,crema)
 b(x,y+.279,borde,w,.877,.176,terra)
 b(x,y+.902,borde,w-.074,.411,.059,0x567885)
 b(x,y+1.133,borde,w+.049,.056,.072,perfil)
 for(const s of [-1,1]){
  const u=x+s*(w/2-.078)
  b(u,y+.274,z+.749,.163,.872,1.573,terra)
  b(u,y+.897,z+.742,.057,.406,1.529,0x54727c)
  if(d.detalle)b(u,y+1.132,z+.741,.066,.053,1.554,perfil)
 }
 const cristal=vidrios[(indice+1)%5],h=maximo?5.822:2.625
 ventana(d,b,x,y+h*.5+.21,z+.02,w-.367,h,cristal,4)
 if(maximo){
  for(const k of [2.491,3.181,4.059])b(x,y+k,z+.151,w-.326,.057,.054,perfil)
 }
 if(d.detalle){
  d.perfiles(x,y+.921,borde+.036,w-.179,.449,.033,5,false,perfil)
  b(x,y-.122,borde+.084,w,.051,.029,0x674f43)
  for(let j=0;j<Math.floor(w/.101);j++)b(x-w/2+.045+j*.101,y+.609,borde+.091,.009,.189,.009,0xd4af97)
 }
 if(indice%3!==1||maximo)for(const s of [-1,1]){
  const u=x+s*(w*.5-.493)
  d.tronco(u,y+.394,z+.831,.245,.244,.529,maximo?grava:arena)
  d.esfera(u,y+.869,z+.849,.292,.371,.334,verde)
  if(!maximo||!d.detalle)continue
  d.tronco(u,y+1.157,z+.817,.062,.039,1.421,madera)
  for(let i=0;i<10;i++){
   const a=i*2.4,p=u+.424*cos(a),v=z+.817+.419*sin(a)
   d.viga(u,y+1.77,z+.817,p,y+2.147,v,.054,0x607837)
   d.viga(p,y+2.147,v,p+.236*cos(a),y+1.853,v+.242*sin(a),.064,0x6b8435)
  }
 }
 if(!d.detalle||indice%3===0)return
 d.tronco(x,y+.809,z+.828,.328,.322,.066,crema)
 b(x,y+.467,z+.827,.068,.686,.065,acero)
 for(const s of [-1,1]){
  b(x+s*.589,y+.569,z+.83,.409,.17,.497,grava)
  b(x+s*.793,y+.852,z+.81,.081,.643,.513,crema)
  b(x+s*.578,y+.331,z+.81,.144,.416,.122,acero)
 }
}

function fachada(d,b){
 // Las dos crujías son diferentes. A la izquierda las bandas de
 // ladrillo se extienden bajo las ventanas en los niveles alternos.
 const centro=(base+H)/2,h=H-base
 b(.008,centro,-1.684,17.619,h,20.279,ladrillo)
 b(-6.443,centro,9.247,4.716,h,2.062,ladrillo)
 b(1.215,centro,9.159,2.768,h,2.187,ladrillo)
 b(-2.128,centro,8.971,3.995,h,1.469,miel)
 b(5.962,centro,8.895,5.731,h,1.25,miel)
 b(8.363,centro,9.367,.921,h,2.196,ladrillo)
 b(3.124,centro,8.658,1.134,h,.593,miel)
 for(let j=0;j<6;j++){
  const y=base+j*paso,t=vidrios[(3*j+1)%5]
  ventana(d,b,-5.027,y+1.793,10.287,1.25,1.477,t)
  ventana(d,b,1.389,y+1.795,10.282,1.49,1.482,vidrios[j%5])
  if(j<5)ventana(d,b,-6.888,y+1.798,10.288,1.295,1.475,vidrios[(j+2)%5])
  if(j===5)continue
  balcon(d,b,-2.156,y,9.722,3.978,j===4,j)
  balcon(d,b,5.771,y,9.529,4.216,j===4,j+3)
  const z=11.264
  // Antepechos con retornos de ladrillo y paneles acristalados.
  for(const [u,w] of [[-5.021,1.871],...(j%2===0?[[1.198,2.771]]:[])]){
   b(u,y-.018,10.782,w,.232,1.094,crema)
   b(u,y+.279,z,w,.878,.179,terra)
   if(d.detalle)b(u,y-.115,z+.093,w,.041,.026,0x735647)
  }
 }
 // Los vanos apaisados del costado no coinciden con los de la calle.
 for(const s of [-1,1]){
  const x=s*8.829
  for(const z of [-7.838,-3.329,1.981]){
   b(x,centro,z,.213,h,.327,arena)
  }
  for(let j=0;j<6;j++){
   const y=base+paso*j
   for(const [z,w,k] of [[7.36,.741,.601],[5.116,1.452,.605],[3.37,.723,.655],
    [.346,1.295,1.633],[-1.819,.867,1.125],[-5.495,2.143,1.538],[-9.793,1.045,1.486]]){
    if(j===5&&z>5)continue
    b(x,y+1.867,z,.145,k,w,perfil)
    b(x+.076*s,y+1.873,z,.057,k-.081,w-.112,vidrios[(j+2)%5])
    if(d.detalle&&w>1)b(x+s*.126,y+1.873,z,.044,k-.058,.037,perfil)
   }
  }
 }
 for(let j=0;j<6;j++)for(let k=0;k<6;k++){
  const x=-7.205+2.884*k,y=base+j*paso+1.687
  b(x,y,-11.851,1.654,1.421,.101,perfil)
  b(x,y,-11.919,1.483,1.296,.064,vidrios[(j+k)%5])
  if(d.detalle)b(x,y,-11.976,.061,1.334,.062,perfil)
 }
}

function entrada(d,b){
 const x=5.632,z=10.591
 // Zócalo de piedra clara y dos vanos para vehículos.
 b(.028,1.827,-2.684,20.728,4.961,18.278,ladrillo)
 b(-.634,1.883,8.52,8.815,4.847,4.189,ladrillo)
 b(-9.201,1.873,8.522,2.269,4.861,4.205,ladrillo)
 b(10.363,1.875,8.452,.148,4.869,4.314,ladrillo)
 b(5.515,1.912,8.447,4.364,4.831,4.166,miel)
 b(.042,3.956,8.578,20.756,.737,4.103,ladrillo)
 b(.008,4.352,-.599,17.657,.177,22.456,miel)
 // Debajo de las terrazas laterales se ven las dos entradas de garaje.
 for(const [u,w] of [[-6.591,2.982],[9.006,2.612]]){
  b(u,1.929,10.647,w,3.026,.164,sombra)
  b(u,1.903,10.752,w-.136,2.987,.077,0x25282a)
  b(u,3.504,10.788,w+.149,.112,.277,perfil)
  d.perfiles(u,1.901,10.817,w-.189,2.908,.049,22,false,0x57595a)
 }
 b(x,2.741,z,3.991,2.975,.246,perfil)
 b(x,2.741,z+.141,3.888,2.851,.081,0x384c58)
 b(x,3.754,z+.197,3.913,.054,.066,perfil)
 for(const s of [-1,1]){
  b(x+s*.81,2.741,z+.206,.065,2.882,.07,perfil)
  b(x+s*.093,2.413,z+.278,.03,.551,.054,acero)
  for(const y of [2.175,2.651])b(x+s*.094,y,z+.245,.032,.029,.106,acero)
 }
 b(x,2.523,z+.189,.047,2.415,.064,perfil)
 b(x,1.68,z+.221,3.875,.116,.025,0x57686b)
 // Atril a la izquierda de la puerta.
 b(3.404,1.868,11.041,.059,1.184,.063,perfil)
 b(3.399,2.484,11.046,.643,.069,.438,perfil)
 b(3.399,2.529,11.049,.535,.018,.346,acero)
 d.panel(7.839,3.877,10.671,0,.535,.219,'arte57-placa',g=>{
  g.textAlign='center'
  g.fillStyle='#373735'
  g.font='bold 106px system-ui'
  g.scale(3,1)
  g.fillText('85-82',170,98,319)
 })
 d.panel(1.541,2.912,10.655,0,1.462,.539,'arte57-metal',g=>{
  g.textAlign='left'
  g.font='110px system-ui'
  g.fillStyle='#191e24'
  g.scale(2.65,1)
  g.fillText('Arte',11,88,207)
  g.fillText('57',211,111,149)
 })
 b(5.22,.721,11.514,4.926,1.089,1.898,crema)
 for(let i=0;i<6;i++){
  const u=5.23-.073*i,v=12.67+.512*i,y=1.112-i*.136,w=4.991+.114*i
  b(u,(y+.176)*.5,v,w,y-.176,.529,0xd6c6ac)
  b(u,y+.027,v+.023,w+.034,.073,.569,crema)
  if(d.detalle)for(let j=1;j<5;j++)b(u+(j/5-.5)*w,y+.067,v,.011,.009,.522,0xb7a98f)
 }
 // Pasamanos junto al tramo inclinado y parterres intercalados.
 for(const h of [.327,.605,.892])d.viga(2.606,1.241+h,12.345,2.102,.535+h,15.45,.022,acero)
 for(let j=0;j<4;j++)b(2.597-.164*j,1.662-j*.229,12.371+j*1.02,.035,.997,.041,acero)
 for(let j=0;j<5;j++){
  const y=1.004-j*.128
  b(1.59-.089*j,y-.208,12.661+j*.493,1.89,.428,.473,j%2?verde:crema)
 }
 jardinera(d,b,2.457,1.153,11.633,1.327,1.261,arena)
 jardinera(d,b,7.674,.99,11.779,.994,1.754,arena)
 for(let j=0;j<3;j++)jardinera(d,b,7.718,.825-.171*j,13.14+j*.811,.688,.754,arena)
 if(d.detalle)for(let j=0;j<18;j++){
  const t=2.4*j
  d.esfera(7.677+.218*cos(t),1.682-j*.024,11.969+.866*sin(t),.056,.065,.053,j%2?0xb94d86:0xda7598)
 }
 jardinera(d,b,-1.427,.408,11.437,4.201,1.152,arena)
 d.arbol(-1.761,12.854,5.787,'palma')
 d.arbol(-2.804,12.617,4.596,'palma')
 d.arbol(2.527,11.647,3.398,'palma')
 d.adoquin(-6.728,15.278,3.923,9.387,0x777776)
 d.adoquin(9.147,15.273,2.586,9.371,0x757575)
 d.adoquin(1.526,17.778,12.526,4.336,0x85827c)
 b(1.128,.496,19.57,11.926,.144,.758,grisClaro)
 b(1.128,.584,19.57,11.817,.048,.648,0x72864a)
}
const grisClaro=0xb9b7af

function remates(d,b){
 // Las terrazas laterales sobre las cocheras reciben dos cubiertas
 // ligeras y cortas. El costado derecho tiene huecos rectangulares.
 for(const s of [-1,1]){
  const x=9.64*s
  b(x,4.361,-.651,1.576,.204,22.413,grava)
  b(x,4.954,10.462,1.585,1.269,.209,ladrillo)
  b(10.339*s,4.913,-.672,.192,1.242,22.336,ladrillo)
  b(x,4.957,-11.739,1.516,1.258,.195,ladrillo)
  const v=s===1?5.298:-.257
  b(x,6.717,v,1.614,.113,3.779,s===1?perfil:grisClaro)
  for(const k of [-1,1])b(s*10.223,5.648,v+k*1.691,.09,2.241,.09,perfil)
  if(d.detalle)for(let j=0;j<6;j++)b(x,6.799,v-1.779+j*.697,1.601,.059,.042,acero)
 }
 for(let j=0;j<3;j++){
  const z=8.451-j*3.168
  b(10.422,2.305,z,.067,1.317,2.125,perfil)
  b(10.47,2.306,z,.044,1.223,2.044,sombra)
 }
 // Azotea retirada. Dos paños macizos a cada lado de la jardinera
 // dejan ver la galería, la perfilería clara y la cubierta metálica.
 b(0,H+.033,-1.656,17.754,.195,20.454,grava)
 b(-3.013,H+.126,9.018,11.743,.208,3.352,grava)
 b(5.917,H+.113,9.042,5.997,.183,2.632,grava)
 b(.009,H+.577,-11.694,17.748,1.089,.204,ladrillo)
 for(const s of [-1,1])b(8.725*s,H+.609,-1.012,.211,1.155,21.568,ladrillo)
 b(2.977,H+.712,-2.895,3.621,1.433,9.43,miel)
 b(-6.545,H+.622,10.51,4.687,1.142,.197,ladrillo)
 b(1.697,H+.627,10.511,3.129,1.158,.192,ladrillo)
 b(6.061,H+.538,9.678,5.841,.882,.251,miel)
 b(-2.014,H+.477,10.495,4.273,.782,.094,0x5f8282)
 jardinera(d,b,-2.019,H+.189,10.104,4.147,.612,grava)
 b(-2.014,H+.961,10.463,4.319,.062,.088,perfil)
 b(-2.884,H+1.242,4.068,11.067,2.362,3.883,miel)
 ventana(d,b,-2.886,H+1.302,6.021,10.881,2.259,0x364649,7)
 b(-3.092,H+2.478,6.196,11.778,.131,7.257,grisClaro)
 for(const u of [-8.712,-4.083,1.15,2.431])b(u,H+1.344,9.659,.113,2.218,.117,acero)
 b(-3.092,H+2.487,9.805,11.793,.201,.109,acero)
 // Voladizo perforado sobre la terraza de doble altura.
 b(-1.726,H-.114,10.557,9.707,.172,2.564,grisClaro)
 b(5.903,H-.092,9.846,5.729,.197,1.242,grava)
 for(let j=0;j<16;j++)b(3.234+.361*j,H-.071,11.038,.144,.178,1.414,grava)
 b(5.939,H-.092,11.693,5.646,.181,.174,grava)
}

const [x,z]=punto(1.371,25.182),[u,v]=punto(3.839,10.651)
export const rioArte57=[{
 id:'riomar-arte-57',n:'Edificio Arte 57',dir:'Carrera 57 #85-82 · Riomar',
 fuente:'https://ddes.co/proyecto-arte57/',
 alcance:'Entrada, frente, balcones y costados según fotos de calle y dron · croquis y dimensiones estimados',
 x,z,a:atan2(u-x,z-v),elevacion:-.232,radio:145,
 ocultar:[],huella,alto:H+2.591,
 edificio:{x:X,z:Z,h:H,ancho:20.76,encuadre:.49,nombre:'Edificio Arte 57'},
 dibujar(d){
  d.orientar(X,Z,A)
  const b=(x,y,z,w,h,f,c)=>d.caja(x,y,z,w,h,f,0,c)
  entrada(d,b)
  fachada(d,b)
  remates(d,b)
  d.orientar()
 }
}]
