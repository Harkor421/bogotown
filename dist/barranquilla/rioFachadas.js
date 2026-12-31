// Calle y balcón en Altos de Riomar. Las plantas se orientan con el
// frente en el eje +Z. Ver fotos y reservas en norte/rioFachadas.md.
const {sin,cos,PI}=Math
const marfil=0xf1e3c9,arena=0xd9c3a3,metal=0x555557,azul=0x3b5264,
      bronce=0x7d6356,humo=0x304252,blanco=0xf5f0e9

function piezas(d){
 const c=(x,y,z,w,h,l,color,a=0)=>d.caja(x,y,z,w,h,l,a,color)
 function vidrio(x,y,z,w,h,n,tono=azul,marco=metal){
  c(x,y,z,w,h,.106,tono)
  if(!d.detalle)return
  for(let k=0;k<=n;k++){
   c(x+w*(k/n-.5),y,z+.061,.044,h,.052,marco)
  }
  for(const s of [-1,1])c(x,y+s*h*.5,z+.064,w+.055,.043,.065,marco)
 }
 function mata(x,y,z,w){
  if(!d.detalle){c(x,y,z,w,.414,.572,0x5b763e);return}
  const n=Math.ceil(w*4.4)
  for(let k=0;k<n;k++){
   d.esfera(x+w*((k+.5)/n-.5),y+.048*cos(4.81*k),z,.189,.209,.259,k%3?0x516c2d:0x75973d)
  }
 }
 return {c,vidrio,mata}
}

// El paño central de arcilla cae por delante de las dos galerías.
// Las barandas son bastidores metálicos subdivididos con malla tupida.
function valladolid(d){
 d.orientar(-2404.5,-1755.2,2.831606)
 const {c,vidrio,mata}=piezas(d)
 const barro=0xb46d54,teja=0x98573e,granito=0xada18e,aluminio=0xd5cebf
 c(0,7.05,-.917,13.33,17.1,22.793,barro)
 c(.233,9.097,11.525,3.276,12.958,2.109,barro)
 c(.233,1.019,10.98,3.268,3.265,1.068,teja)
 // Tres hiladas escalonadas bajo el vuelo.
 for(let j=0;j<3;j++)c(.233,2.221+j*.174,11.049+.184*j,3.239,.166,1.339+.366*j,barro)
 for(let k=0;k<4;k++){
  const y=2.886+3.12*k
  for(const [x,w] of [[-4.062,5.232],[4.317,4.812]]){
   c(x,y-.123,11.469,w,.274,2.042,marfil)
   vidrio(x,y+1.41,10.514,w-.283,2.724,4,k%2?azul:humo,bronce)
   c(x,y+.522,12.38,w,.973,.054,d.detalle?0x918681:0x968b83)
   for(const t of [0,1])c(x,y+.032+1.014*t,12.441,w+.03,.059,.082,aluminio)
   for(let j=0;j<=4;j++)c(x+w*(j/4-.5),y+.536,12.431,.056,1.019,.079,aluminio)
   if(d.detalle){
    for(let j=1;j<69;j++){
     const u=x+w*(j/69-.5)
     c(u,y+.52,12.414,.016,.962,.017,granito)
    }
    for(let j=0;j<11;j++)c(x,y+.106+j*.084,12.424,w,.015,.012,granito)
    for(const t of [-1,1]){
     const u=x+t*(w*.5-.028)
     c(u,y+.52,11.432,.052,1.014,1.969,granito)
     c(u,y+1.047,11.432,.069,.041,1.986,aluminio)
    }
   }
  }
  for(const s of [-1,1]){
   for(const z of [-9.1,-3.5,1.56,6.684])c(s*6.68,y+1.414,z,.091,1.533,2.407,humo)
   c(s*3.588,y+1.374,-12.337,3.154,1.753,.096,azul)
  }
 }
 c(0,15.41,11.447,13.388,.312,2.032,marfil)
 c(-3.905,3.891,12.004,4.444,.273,.48,teja)
 mata(-3.905,4.112,12.001,4.432)
 // Listones de ladrillo en vertical, con un soporte libre de relieve
 // para la firma metálica que aparece en la foto.
 if(d.detalle)for(let k=0;k<14;k++){
  for(let j=0;j<19;j++){
   const x=.232+.228*(k-6.5),y=3.083+.63*j+(k%2)*.278
   if(y>4.39&&y<5.856)continue
   c(x,y,12.581,.211,.604,.027,(j+3*k)%5?0xb97561:0xa85f46)
  }
 }
 d.panel(.161,5.087,12.619,0,2.044,.444,'villa-valladolid-58',g=>{
  g.save();g.scale(1.69,1);g.textAlign='center';g.font='italic 102px Georgia'
  g.fillStyle='#634c44';g.fillText('Valladolid',306,104,576)
  g.fillStyle='#c2b9ac';g.fillText('Valladolid',302,100,576);g.restore()
 })
 vidrio(-3.72,1.042,10.505,2.602,2.707,3,humo,bronce)
 c(-3.719,2.452,11.398,3.469,.152,1.885,bronce)
 c(4.351,.946,10.549,4.064,2.866,.176,0x483b35)
 if(d.detalle){
  for(let k=0;k<25;k++)c(2.461+k*.158,.941,10.65,.132,2.856,.052,bronce)
  for(const s of [-1,1])c(-3.72+s*.093,.928,10.612,.036,.581,.052,arena)
  for(let k=0;k<4;k++)c(-3.681,-.542-.072*k,11.024+.392*k,3.216,.484,.401,granito)
 }
 d.adoquin(-3.839,16.94,3.851,8.434,teja)
 d.adoquin(4.384,16.092,4.228,10.38,teja)
 // Jardín a dos alturas, borde de piedra y abanico de palma.
 function jardin(x,z,w,l,y){
  c(x,y*.5-.626,z,w,y+1.252,l,barro)
  c(x,y+.067,z,w+.128,.14,l+.131,granito)
  c(x,y+.148,z,w-.129,.038,l-.138,0x617436)
 }
 jardin(-.086,13.569,3.887,2.599,.706)
 jardin(-.432,15.974,2.819,2.174,.096)
 jardin(-6.069,14.094,1.091,3.797,.376)
 mata(-.504,.357,16.586,2.19)
 mata(-6.084,.688,15.128,.902)
 d.tronco(.57,1.166,13.887,.166,.131,.783,0x79563c)
 const n=d.detalle?44:10
 for(let k=0;k<n;k++){
  const a=k*2.4,r=.43+.307*sin(k*1.363)
  const x=.57+cos(a)*r,z=13.887+sin(a)*r,h=2.301+.484*cos(3.155*k)
  d.viga(.57,1.452,13.887,x,h,z,.033,k%3?0x5f733a:0x97a654)
  if(d.detalle)d.viga(x,h,z,x+.224*cos(a),h-.197,z+.224*sin(a),.022,0x6d803f)
 }
 d.orientar()
}

// El entrante de la mitad posterior derecha pertenece a la planta OSM.
// En el frente se separan los miradores de esquina y los balcones pequeños.
function bambu(d){
 d.orientar(-2208.9,-2103.1,2.772569)
 const {c,vidrio,mata}=piezas(d)
 const barro=0xb76647,tierra=0xa3543c,piedra=0xe3c299,acero=0x99958a
 c(-2.241,7.008,-.946,14.462,17.184,25.417,barro)
 c(7.242,6.594,5.768,4.565,16.508,11.888,barro)
 c(-.047,7.87,12.104,19.039,9.389,.746,barro)
 c(-5.815,13.702,12.179,7.436,2.416,.658,tierra)
 c(4.264,13.379,12.153,10.378,1.867,.659,tierra)
 c(.432,13.762,11.882,2.101,3.585,.577,barro)
 // Tres plantas de balcones. En los miradores el vidrio gira antes
 // del encuentro con la franja de ladrillo junto a la puerta vecina.
 for(let k=0;k<3;k++){
  const y=3.196+k*3.12
  for(const x of [-8.359,-2.331,2.058,5.108,8.217]){
   const w=x<0?1.705:1.933
   vidrio(x,y+1.495,12.502,w-.243,2.431,2,(x<0)===(k===1)?humo:azul)
   c(x,y+.142,12.931,w,.293,1.124,piedra)
   for(const s of [-1,1]){
    c(x+s*w*.459,y+.815,13.431,.034,1.075,.043,metal)
    c(x+s*w*.453,y+1.344,12.982,.044,.062,.962,acero)
   }
   c(x,y+1.347,13.427,w+.017,.068,.067,acero)
   if(d.detalle){
    for(let j=1;j<6;j++)c(x,y+.298+.174*j,13.438,w*.941,.025,.027,metal)
    c(x,y+.794,13.448,.04,1.081,.052,acero)
   }
   if(k===2)c(x,y+2.893,12.846,w+.082,.241,.925,piedra)
  }
  const x=-4.451
  c(x,y+1.436,12.85,1.857,2.917,.784,tierra)
  c(x,y+.406,12.946,1.909,.703,.955,piedra)
  vidrio(x,y+1.726,13.264,1.808,1.894,2,humo)
  for(const s of [-1,1])c(x+s*.939,y+1.726,12.88,.083,1.897,.858,humo)
  c(-6.664,y+1.449,12.542,.642,3.131,.167,piedra)
  vidrio(-6.664,y+1.746,12.656,.552,1.725,1,humo)
  // La ventana pequeña y las rejillas del ducto pertenecen a planos distintos.
  vidrio(.063,y+1.759,12.513,.984,.668,2,humo,bronce)
  c(-.791,y+1.515,12.508,.342,2.286,.143,bronce)
  if(d.detalle){
   for(let h=0;h<2;h++)d.perfiles(-.791,y+.947+h*1.107,12.593,.313,.932,.082,8,true,0xa1988a)
   c(-.787,y+.427,12.582,.362,.059,.154,marfil)
   c(-.787,y+2.633,12.582,.362,.064,.157,barro)
   for(const x of [-2.331,2.058,5.108])c(x,y+2.776,12.572,1.86,.122,.169,tierra)
  }
  for(const z of [-9.325,-4.119,2.241,7.658]){
   c(-9.513,y+1.372,z,.102,1.742,1.584,azul)
   c(z<0?5.004:9.553,y+1.372,z,.102,1.742,1.584,azul)
  }
  for(const x of [-7.553,-2.091,3.101])c(x,y+1.525,-13.688,2.233,1.698,.098,azul)
 }
 for(const x of [-5.035,-3.014,3.827])vidrio(x,13.808,12.526,1.627,.929,2,humo)
 c(-3.834,15.521,9.816,7.07,.121,3.97,tierra)
 c(3.72,15.266,8.983,2.515,.459,3.442,tierra)
 // Pérgola estrecha y huecos del ático retirado.
 for(const x of [4.144,6.606,9.119])c(x,14.469,12.069,.044,1.172,.062,metal)
 for(const z of [11.511,12.817])c(6.621,15.063,z,5.026,.063,.059,metal)
 if(d.detalle)for(let k=0;k<14;k++)c(4.174+.373*k,15.102,12.163,.152,.037,1.331,acero)
 // Planta baja con acceso elevado y escalones abiertos sobre murete.
 vidrio(1.741,2.021,11.784,2.404,2.209,3,humo)
 vidrio(-5.797,2.186,11.807,1.944,.892,2,humo)
 c(-8.093,2.113,11.859,1.652,1.017,.163,acero)
 if(d.detalle)for(let k=0;k<14;k++)c(-8.089,1.683+.067*k,11.972,1.564,.027,.069,metal)
 d.panel(-.891,1.961,11.819,0,1.563,1.949,'bambu-64c-94',g=>{
  // Letras en diagonal, número en la esquina superior y dos cañas a la derecha.
  g.save();g.scale(10.4,1);g.textAlign='center'
  g.lineJoin='round';g.lineCap='round'
  for(const i of [1,0]){
   g.save();g.translate(i*1.7,i*2.4)
   g.fillStyle=g.strokeStyle=i?'#482b21':'#e4e0d8'
   g.font='bold 24px cursive'
   for(const [x,y,t] of [[14,23,'B'],[22,41,'a'],[32,60,'m'],[42,79,'b'],[53,96,'ú']])g.fillText(t,x,y)
   g.font='italic 21px serif';g.fillText('94',49,29)
   g.lineWidth=2.1
   g.beginPath();g.moveTo(69,87);g.quadraticCurveTo(77,54,78,16)
   g.moveTo(67,88);g.quadraticCurveTo(59,63,63,46);g.stroke()
   for(const [x,y,s] of [[78,16,1],[78,16,-1],[75,39,-1],[63,46,1],[63,46,-1],[63,63,-1]]){
    g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+s*11,y-2,x+s*14,y+14)
    g.quadraticCurveTo(x+s*7,y+4,x,y);g.fill()
   }
   g.restore()
  }
  g.fillStyle='#45271e';g.font='bold 9px sans-serif';g.fillText('Cra. 64C   94 - 227',49,119,96)
  g.restore()
 })
 c(1.751,-.147,12.497,2.953,2.205,1.441,barro)
 const n=13
 for(let j=0;j<n;j++){
  const z=13.414+.296*j,y=.932-.156*j
  c(1.749,(y-1.386)*.5,z,2.686,y+1.386,.296,tierra)
  c(1.749,y-.029,z+.021,2.735,.073,.337,marfil)
 }
 c(1.752,-1.186,17.707,3.118,.408,1.194,arena)
 for(const x of [.468,3.027]){
  for(const h of [.362,.606,.932])d.viga(x,.929+h,13.307,x,-.981+h,16.966,.025,acero)
  for(let j=0;j<=12;j+=4)c(x,1.395-.156*j,13.422+.296*j,.049,.988,.046,acero)
  c(x,-.059,17.351,.055,.061,.787,acero)
  c(x,-.523,17.73,.051,.96,.052,acero)
 }
 // Ventana de la planta de acceso y doble rejilla sobre el semisótano.
 vidrio(4.711,2.482,11.811,2.93,1.239,3,0x587371,acero)
 c(4.701,1.489,12.158,2.912,.688,.933,tierra)
 for(const x of [4.013,5.387]){
  c(x,1.487,12.639,1.37,.653,.11,0x54555c)
  c(x,1.487,12.707,.038,.654,.042,acero)
  if(d.detalle)d.perfiles(x,1.488,12.708,1.342,.573,.058,8,true,acero)
 }
 for(const h of [1.171,1.809])c(4.7,h,12.699,2.83,.056,.079,blanco)
 for(const x of [6.984,8.287])vidrio(x,2.614,11.796,1.01,.496,2,humo)
 c(.412,2.076,11.952,.327,2.112,.507,barro)
 c(1.741,3.104,12.333,2.552,.191,1.161,blanco)
 if(d.detalle){
  for(const y of [.239,.456,.673])c(1.748,y,13.181,2.456,.035,.046,metal)
  for(const x of [.431,3.062])for(const h of [.44,.734,1.051]){
   c(x,-.886+h,17.46,.044,.047,1.169,acero)
   d.viga(x,-.884+h,16.886,x,-.201+h,16.446,.023,acero)
  }
 }
 // Reja sobre zócalo alto y cantero lineal a nivel de la acera.
 c(6.476,-.448,16.935,6.271,1.981,.396,barro)
 for(const h of [.63,1.743])c(6.479,h,16.966,6.302,.068,.058,blanco)
 const m=d.detalle?48:14
 for(let j=0;j<m;j++)c(3.411+6.17*j/(m-1),1.267,16.944,.04,1.466,.042,blanco)
 c(5.303,-.943,17.521,4.741,.562,.761,barro)
 mata(5.302,-.492,17.516,4.569)
 c(-6.871,-.79,14.116,5.285,.734,1.235,barro)
 mata(-6.849,-.284,14.121,5.098)
 d.adoquin(-3.909,17.524,8.388,6.23,0xbdafa0)
 d.adoquin(1.787,19.131,3.039,1.655,0xb6aa99)
 d.tronco(4.114,-.422,16.095,.479,.479,1.061,barro)
 d.arbol(4.114,16.095,4.483,'palma')
 d.orientar()
}

// Monza. La foto de coronación corta los pisos bajos. Las bandas
// inferiores prolongan el ritmo de las visibles. Sin placa inventada.
function monza(d){
 d.orientar(-1941.8,-1872.1,2.362182)
 const {c,vidrio,mata}=piezas(d)
 const barro=0xad654e,arcilla=0xb97055,crema=0xe7dcd3,gris=0x726660
 const alto=31.2
 c(.012,14.931,-1.907,20.252,32.538,19.376,barro)
 c(-.062,15.22,8.698,1.616,31.831,2.21,crema)
 c(-.026,15.26,9.844,.946,31.34,.326,humo)
 // El balcón de Trivento deja ver el dorso detrás de los bloques de la 64.
 // Se conserva la altura de la torre. Las dos bandas laterales avanzan
 // respecto a la junta central en sombra, con ventanas mucho menores.
 const teja=0xba815d,junta=0x55453f,ventana=0x566474
 for(const [x,w,z,t] of [[-5.856,8.424,-12.26,teja],[-.207,2.912,-11.646,junta],[4.539,6.463,-11.934,0xb37958],[8.832,2.009,-12.116,teja]]){
  c(x,15.28,(z-11.546)/2,w,31.826,-11.546-z,t)
  c(x,31.317,(z-11.391)/2,w+.014,.239,-11.391-z,gris)
 }
 c(-5.921,32.273,-10.967,6.281,2.153,2.486,teja)
 c(-5.924,33.398,-10.967,6.442,.127,2.572,gris)
 c(-5.381,34.386,-10.642,3.346,1.926,2.383,0x898376)
 c(-3.626,32.722,-12.234,.888,.492,.151,humo)
 for(let j=0;j<9;j++){
  const y=4.553+j*3.12
  for(const [x,w,z] of [[-4.866,1.357,-12.313],[-7.376,.426,-12.314],[3.566,1.182,-11.988],[8.946,.753,-12.192]]){
   const h=w<.5?.417:1.274
   c(x,y,z,w,h,.13,j%4?ventana:0x759395)
   if(!d.detalle||w<.5)continue
   for(const a of [-.5,0,.5])c(x+a*w,y,z-.089,.04,h,.047,metal)
   c(x,y-h/2,z-.109,w+.081,.069,.225,crema)
  }
  for(const [z,w] of [[-10.074,1.361],[-7.151,.584],[-5.668,.931],[-2.024,.765],[1.639,1.003]]){
   c(-10.179,y,z,.127,1.097,w,ventana)
   if(d.detalle)c(-10.259,y-.606,z,.187,.079,w+.096,metal)
  }
 }
 // Huecos prolongados en los testeros y una franja vertical de remate.
 for(const s of [-1,1]){
  c(s*9.495,15.39,9.109,1.322,31.595,3.263,barro)
  c(s*10.137,15.391,5.951,.095,31.592,1.927,humo)
  c(s*10.166,15.391,4.704,.107,31.592,.531,crema)
  if(s>0)c(s*10.14,15.388,-7.838,.107,31.592,.725,humo)
 }
 for(let j=0;j<9;j++){
  const y=3.12*(j+1)
  for(const s of [-1,1]){
   const x=s*5.141,z=s<0?11.571:11.816
   const tono=(j+2*s)%3?0x305159:0x2a464e
   c(x,y+1.32,8.706,7.77,3.117,1.945,barro)
   vidrio(x,y+1.459,9.709,7.59,2.762,6,tono,metal)
   // Las dos losas no vuelan exactamente lo mismo. Un peto cerámico
   // pasa delante del vidrio y vuelve hacia la medianera.
   c(x,y-.12,s<0?10.532:10.678,8.739,.254,s<0?2.184:2.32,crema)
   c(x,y+.232,z,8.746,.923,.265,s<0?barro:arcilla)
   c(x+s*4.245,y+.219,10.661,.247,.91,2.025,arcilla)
   c(x,y+.898,z-.073,8.614,.441,.079,0x587481)
   c(x,y+1.121,z-.054,8.728,.038,.06,gris)
   if(s>0)for(const v of [-9.629,-3.788,1.594])c(s*10.159,y+1.387,v,.137,1.636,1.776,tono)
   if(!d.detalle)continue
   for(let k=0;k<8;k++)c(x+1.217*(k-3.5),y+.89,z-.022,.042,.479,.063,gris)
   for(const t of [-1,1])c(x+t*4.294,y+1.47,z-.351,.077,2.946,.083,gris)
   c(x,y+2.962,z-.132,8.621,.065,.486,crema)
  }
  c(-.022,y-.024,10.058,1.084,.132,.08,gris)
 }
 // Cubierta partida, pérgola y cuarto blanco de servicio retranqueado.
 for(const s of [-1,1]){
  const x=s*5.142
  c(x,alto-.145,9.743,8.709,.284,4.018,crema)
  c(x,alto+.341,11.493,8.719,.938,.336,arcilla)
 }
 c(-4.326,32.094,3.911,6.571,1.953,7.718,barro)
 c(-.162,32.365,6.11,2.31,2.387,4.381,crema)
 c(-2.354,34.101,2.202,3.85,2.092,3.777,blanco)
 for(const x of [1.853,4.577,7.286]){
  for(const z of [4.262,8.69])c(x,32.022,z,.165,1.704,.245,blanco)
  c(x,32.905,6.541,.218,.11,4.859,gris)
 }
 for(const z of [4.251,8.706])c(4.558,32.976,z,5.969,.169,.178,crema)
 // La base no se distingue en las tomas altas. Frente de acceso
 // neutro por debajo de los vuelos.
 vidrio(-4.691,1.161,7.834,6.112,3.054,5,humo)
 vidrio(4.773,1.168,7.834,6.087,3.042,5,humo)
 for(const x of [-8.356,-1.317,1.41,8.332])c(x,1.107,9.492,.603,3.658,2.743,crema)
 c(-3.076,-.554,9.697,3.169,.505,3.828,arena)
 d.adoquin(-3.054,13.143,3.171,3.049,0xb2a594)
 c(4.951,-.354,11.225,5.912,.674,.583,barro)
 mata(4.957,.157,11.225,5.754)
 d.orientar()
}

const galeria='https://cl.theinformationspot.com/c/barranquilla/edificio/'
export const rioFachadas=[
 {id:'riomar-valladolid',n:'Edificio Villa Valladolid',dir:'Carrera 58 #94-143 · Altos de Riomar',
  x:-2396.75,z:-1779.39,a:-2.831606,elevacion:-.254,radio:113,
  ocultar:[[-2404.5,-1755.2]],dibujar:valladolid,alcance:'Paño de arcilla, balcones y jardines escalonados',
  edificio:{x:-2404.5,z:-1755.2,h:15.6,ancho:13.44,encuadre:.535,nombre:'Edificio Villa Valladolid'},
  fuente:galeria+'edificio-valladolid'},
 {id:'riomar-bambu-94',pisosJuego:5,n:'Edificio Bambú 94',dir:'Carrera 64C #94-227 · Altos de Riomar',
  x:-2200,z:-2126.1,a:-2.772569,elevacion:-.235,radio:116,
  ocultar:[[-2208.9,-2103.1]],dibujar:bambu,alcance:'Entrada, antejardín y miradores de la carrera 64C',
  edificio:{x:-2208.9,z:-2103.1,h:15.6,ancho:19.41,encuadre:.529,nombre:'Edificio Bambú 94'},
  fuente:galeria+'bambu-94'},
 {id:'riomar-monza',pisosJuego:10,n:'Edificio Monza',dir:'Carrera 64B #91-139 · Altos de Riomar',
  x:-1928.69,z:-1885.36,a:-2.362182,elevacion:-.437,radio:143,
  ocultar:[[-1941.8,-1872.1]],dibujar:monza,alcance:'Balcones del frente y remate. Costado posterior probable desde Trivento. Altura estimada.',
  perspectivas:[{vista:'reverso',nombre:'Monza desde Trivento',origen:[-1985.8,-1800.7],ojo:[-1955.293,13.25,-1780.177],
   rumbo:.093,inclinacion:-.053,campo:31.5}],
  edificio:{x:-1941.8,z:-1872.1,h:31.2,ancho:20.72,encuadre:.518,nombre:'Edificio Monza'},
  fuente:galeria+'edificio-monza'}
]
