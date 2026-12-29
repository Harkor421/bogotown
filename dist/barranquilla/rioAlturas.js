// Dos plantas de la carrera 58 con evidencia fotográfica compartida.
// Alcance de cada vista y diferencias de nomenclatura en norte/rioAlturas.md.
const {sin,cos,PI}=Math
const ladrillo=0xa6644d,teja=0xb2755c,terracota=0x9d5944,
      crema=0xf1dfbb,marfil=0xf6f3e9,gris=0x979995,
      vidrio=0x394552,bronce=0x493c36,arena=0xd8cfba

function fachada(d){
 const c=(x,y,z,w,h,f,t)=>d.caja(x,y,z,w,h,f,0,t)
 function ventana(x,y,z,w,h,n,t=vidrio,m=bronce){
  c(x,y,z,w,h,.084,t)
  if(!d.detalle)return
  for(let i=0;i<=n;i++)c(x+w*(i/n-.5),y,z+.053,.043,h,.035,m)
  for(const s of [-1,1])c(x,y+s*h*.5,z+.058,w+.044,.061,.047,m)
 }
 function revestimiento(x,y,z,w,h){
  c(x,y,z,w,h,.197,ladrillo)
  if(!d.detalle)return
  // Placas verticales de dos largos y varios tonos, como en el dintel.
  const n=Math.ceil(w/.223),an=w/n
  for(let i=0;i<n;i++){
   const u=x+an*(i+.5)-w*.5
   for(let j=0,b=0;b<h-.014;j++){
    const a=Math.min(h-b,!j&&i%2?.196:.401)
    c(u,y-h*.5+b+a*.5,z+.101,an-.011,a-.009,.031,
     [0xb7755b,0xab674e,0xaf6d54,0xa8644c,0xb46d54][(i*i+j*7+i*4)%5])
    b+=a
   }
  }
 }
 return {c,ventana,revestimiento}
}

function rigal(d){
 const {c,ventana,revestimiento}=fachada(d)
 const X=-2124.1,Z=-1661.8,A=-.696
 d.orientar(X,Z,A)
 // La huella incluye el quiebro profundo del centro y el estrechamiento
 // de la derecha, donde se lee el número 91-46 desde la carrera.
 function tramo(u,v,a,b,h=18.663,t=ladrillo){
  c((u+v)*.5,(h-1.358)*.5,(a+b)*.5,v-u,h+1.358,b-a,t)
 }
 tramo(-13.785,12.898,-7.33,5.612,18.72)
 tramo(-16.798,-13.768,-9.507,1.975)
 tramo(-13.784,-3.732,-9.505,-7.302)
 tramo(3.841,15.581,-10.809,-7.307)
 tramo(12.877,15.508,-7.341,-2.432)
 tramo(15.487,16.773,-4.493,-2.503)
 tramo(12.879,14.473,-2.46,3.027)
 tramo(12.882,13.271,3.004,5.781)
 tramo(-13.771,-4.712,5.605,9.907)
 tramo(-.831,12.871,5.591,8.648)
 tramo(3.672,12.892,8.644,9.323)
 tramo(6.233,12.868,9.321,9.667)
 // Cinco niveles de viviendas sobre la planta de acceso.
 for(let j=0;j<5;j++){
  const y=4.085+j*2.906
  for(const [u,v,z] of [[-13.779,-4.723,9.951],[-.81,3.642,8.689],[3.66,6.204,9.365],[6.192,12.861,9.707]]){
   const x=(u+v)*.5,w=v-u
   const exterior=z+.736
   c(x,y+.162,exterior-.412,w,.28,.929,crema)
   ventana(x,y+1.538,z,w-.316,1.768,Math.ceil(w/1.271),j===0?0x414452:vidrio)
   c(x,y+2.518,exterior-.416,w,.196,.942,crema)
   c(x,y+2.764,exterior-.401,w,.306,.879,teja)
   if(j<2)revestimiento(x,y+.453,exterior,w,.673)
   else c(x,y+.453,exterior,w,.673,.192,teja)
   if(j===0&&d.detalle){
    const n=Math.ceil(w/.635)
    for(let i=0;i<n;i++)c(u+w*(i+.5)/n,y-.124,exterior-.677,.106,.308,1.463,crema)
   }
  }
  // Los paños oscuros giran sin muro intermedio en los dos extremos.
  for(const [x,z] of [[-13.813,9.059],[12.925,8.809]]){
   c(x,y+1.538,z,.096,1.768,1.791,vidrio)
   if(d.detalle){
    c(x,y+1.534,z,.121,1.768,.064,bronce)
    for(const s of [-1,1])c(x,y+1.538+s*.884,z,.121,.06,1.822,bronce)
   }
  }
  ventana(-2.718,y+1.507,5.641,2.549,1.512,3,0x34414a)
  for(const [x,z] of [[-16.826,-7.211],[-16.826,-1.112],[-13.823,3.772],[-13.823,7.213],[15.635,-8.731],[14.511,.712]]){
   c(x,y+1.427,z,.132,1.373,1.791,vidrio)
  }
  for(const [x,z] of [[-14.611,-9.547],[-9.312,-9.547],[-5.641,-9.547],[-.353,-7.372],[6.134,-10.851],[10.419,-10.851],[13.744,-10.851]]){
   c(x,y+1.474,z,1.849,1.191,.097,vidrio)
  }
 }
 for(const [x,w,z] of [[-9.259,9.148,10.422],[1.395,4.563,9.131],[4.927,2.619,9.677],[9.546,6.797,10.061]]){
  c(x,18.591,z,w,.229,1.037,terracota)
 }
 // Tramo vidriado de la planta baja y jardinera que regresa hasta el andén.
 ventana(-9.241,2.421,9.933,7.533,2.387,7)
 ventana(1.371,2.408,8.676,3.528,2.479,4)
 ventana(4.981,2.373,9.352,2.156,2.542,2)
 ventana(9.411,2.371,9.691,5.848,2.529,5,0x292e31)
 c(12.654,2.212,10.007,.516,3.452,.785,teja)
 c(8.017,.564,11.617,9.711,1.109,.34,ladrillo)
 c(8.023,1.153,11.621,9.783,.104,.395,teja)
 c(12.658,.615,12.601,.386,1.194,4.815,ladrillo)
 c(12.659,1.229,12.615,.446,.119,4.818,teja)
 for(const x of [6.401,8.028,9.653,11.284])matera(d,x,.486,10.742)
 // La cubierta de la recepción forma una terraza en el extremo derecho.
 c(15.34,3.861,6.754,4.949,.261,7.652,crema)
 revestimiento(15.353,4.257,10.532,4.896,.647)
 c(15.361,4.897,10.525,4.884,.273,.207,teja)
 c(15.357,5.448,10.517,4.891,.831,.215,ladrillo)
 c(14.161,6.344,10.247,2.351,.991,.088,0x758288)
 d.ventanaArco(16.164,6.257,10.235,1.594,1.173,.084,0x6b797e)
 for(const x of [13.029,15.337,16.953])c(x,6.323,10.307,.063,1.107,.058,bronce)
 c(14.188,6.851,10.276,2.361,.057,.098,bronce)
 for(let i=0;i<12;i++){
  d.esfera(13.141+i*.362,5.937+.063*sin(i),10.081,.208,.162,.137,i%3?0x68773e:0x819855)
 }
 c(15.27,2.161,5.493,4.977,3.454,1.064,terracota)
 c(17.619,2.042,8.232,.31,3.494,4.937,ladrillo)
 ventana(14.078,2.541,6.071,1.731,.993,3,0x746559)
 ventana(16.202,2.291,6.088,1.878,2.436,2,0x2b3135)
 c(15.071,.487,7.329,4.379,1.233,2.708,arena)
 for(let k=0;k<4;k++){
  const h=1.066-.162*k
  c(14.174,h-.212,8.866+.404*k,2.563,.408,.416,marfil)
 }
 d.adoquin(14.213,12.108,2.558,5.418,0xe3d5b9)
 d.adoquin(16.369,12.085,1.591,5.27,0x82904f)
 d.panel(15.819,4.197,10.672,0,.875,.253,'rigal-91-46',g=>{
  g.scale(2,1);g.font='bold 110px sans-serif';g.fillStyle='#302c2f'
  g.textAlign='center';g.fillText('91-46',256,107,476)
 })
 // Gradas y vegetación se modelan únicamente en el costado del acceso.
 if(d.detalle){
  for(const x of [12.218,12.734])c(x,3.721,10.539,.192,.077,.147,0xfbeed2)
  for(let k=0;k<12;k++){
   const u=10.877+.419*k
   d.esfera(16.33+.113*cos(k*3.254),.723+.057*sin(k),u,.602,.272,.314,k%3?0x719d42:0x8da750)
  }
  // Líneas de junta en los paños verticales de ladrillo.
  for(let k=0;k<41;k++)c(13.307,6.589+.288*k,4.571,.043,.018,2.671,0x985542)
 }
 d.orientar()
}

function matera(d,x,y,z){
 d.tronco(x,y+.276,z,.319,.23,.558,0xd7d4c8)
 for(let k=0;k<(d.detalle?9:4);k++){
  const a=k*2.401,h=1.25+.188*sin(k*3.57)
  if(d.detalle)d.viga(x,y+.44,z,x+.319*cos(a),y+h,z+.319*sin(a),.021,0x506839)
  d.esfera(x+.344*cos(a),y+h,z+.344*sin(a),.246,.366,.174,k%3?0x446333:0x598049)
 }
}

function areia(d){
 const {c,ventana}=fachada(d)
 d.orientar(-2101.3,-1643.2,-.746)
 // El costado visible desde el acceso de Rigal queda junto al paso.
 // Se alternan ventanas altas, rectángulos cortos y paños horizontales.
 const beige=0xc9b699,marco=0x50545a
 c(-.068,13.371,-.701,11.219,29.418,14.723,beige)
 for(let j=0;j<9;j++){
  const y=.329+j*3.073
  for(const [z,w,h,a] of [[-6.061,1.269,1.683,1.578],[-3.404,.983,.624,1.863],[-.58,1.862,.685,2.094],[2.602,.762,1.339,1.703],[5.189,1.211,1.702,1.589]]){
   c(-5.728,y+a,z,.111,h,w,0x455461)
   if(d.detalle){
    for(const s of [-1,1])c(-5.799,y+a+s*h*.5,z,.063,.075,w+.042,marco)
    if(w>1)c(-5.804,y+a,z,.044,h,.055,marco)
   }
  }
  for(const z of [-5.642,-1.198,2.517,5.122])c(5.573,y+1.597,z,.094,1.245,1.614,vidrio)
  for(const x of [-3.435,-.11,3.281])c(x,y+1.57,-8.103,1.929,1.379,.093,vidrio)
 }
 // Distribución provisional de los balcones hacia la carrera 58.
 for(const x of [-5.197,5.078])c(x,13.629,7.164,.944,28.853,1.282,beige)
 for(let j=1;j<9;j++){
  const y=.329+j*3.073
  c(-.08,y,7.328,9.726,.306,1.595,marfil)
  for(const x of [-2.441,2.304]){
   ventana(x,y+1.446,6.701,3.49,2.296,4,0x4d626a,marco)
   c(x,y+.642,8.025,4.588,.981,.068,0x638693)
   c(x,y+1.156,8.024,4.628,.074,.093,marco)
  }
  c(-.064,y+1.527,7.379,.207,3.079,1.313,arena)
 }
 c(-.064,27.926,7.282,11.202,.269,1.71,marfil)
 ventana(-.068,1.964,6.686,5.059,2.477,5,0x32444b,marco)
 c(-.071,3.177,7.701,6.445,.133,2.169,marfil)
 c(-.07,.34,7.163,6.436,.766,1.822,arena)
 d.adoquin(-.07,11.236,4.751,6.828,0xb1aa9d)
 d.orientar()
}

export const rioAlturas=[
 {id:'riomar-rigal',pisosJuego:6,n:'Edificio Rigal',dir:'Carrera 58 #91-46 · Altos de Riomar',
  x:-2124.766,z:-1638.833,a:.696,elevacion:-.183,radio:129,
  ocultar:[[-2124.1,-1661.8]],dibujar:rigal,alcance:'Placa, entrada y ventanales según foto. Repetición de los cinco niveles residenciales y altura estimadas',
  edificio:{x:-2124.1,z:-1661.8,h:18.72,ancho:33.64,encuadre:.547,nombre:'Edificio Rigal'},
  fuente:'https://www.fincaraiz.com.co/apartamento-en-venta-en-altos-de-riomar-barranquilla/194173205'},
 {id:'riomar-areia',pisosJuego:9,n:'Edificio Areia',dir:'Carrera 58 #91-30 · Altos de Riomar',
  x:-2119.9,z:-1635.2,a:.90028,elevacion:-.207,radio:125,
  ocultar:[[-2101.3,-1643.2]],dibujar:areia,alcance:'Paño lateral a la derecha de Rigal. Frente, acceso y distribución de los balcones estimados',
  edificio:{x:-2101.3,z:-1643.2,h:28.08,ancho:11.39,encuadre:.531,nombre:'Edificio Areia'},
  fuente:'https://barranquilla.gov.co/espaciopublico/personeria-juridica-propiedad-horizontal'}
]
