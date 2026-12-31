// Carrera 64, Malibú Plaza y el patio que se ve desde Trivento.
// Ejes comunes a las dos fotos. +X apunta a la 64, +Z a la piscina.
// Unidades y distribución en norte/rioMalibu.md.
const {atan2,cos,sin,PI}=Math
const X=-1985.8,Z=-1800.7,A=.73
const punto=(u,v)=>[X+u*cos(A)+v*sin(A),Z-u*sin(A)+v*cos(A)]
const ladrillo=0xb26b61,rosa=0xb97d71,marfil=0xe5ceae,leche=0xf7f4ea,arena=0xcead90,
 hierro=0x333539,azul=0x384752,aluminio=0xc0c2bb,piedra=0xddd0bc,grano=0xcfbda7,borra=0x595856
const plataforma=[[-16.03,10.691],[7.33,10.691],[7.47,30.44],[-1.97,30.44],[-16.03,17.172]]
const foto='https://s3-us-west-2.amazonaws.com/pictures.domus.la/inmobiliaria_234/7653_'
const balcon=foto+'4_1780601606.jpg',patio=foto+'14_1780601610.jpg'
const malibu=[X,Z],trivento=[-1969.8,-1767],vecino=[-2002.2,-1788.5]

function herramientas(d){
 d.orientar(X,Z,A)
 function b(x,y,z,w,h,f,c,a=0){d.caja(x,y,z,w,h,f,a,c)}
 function vidrio(x,y,z,w,h,n,m=azul){
  b(x,y,z,w,h,.105,m)
  if(!d.detalle)return
  for(let i=0;i<=n;i++)b(x+w*(i/n-.5),y,z+.074,.047,h,.051,aluminio)
  for(const s of [-1,1])b(x,y+s*h/2,z+.073,w+.069,.054,.061,aluminio)
 }
 function bloque(x,u,z,v,h,m,base=-1.31){b((x+u)/2,(h+base)/2,(z+v)/2,u-x,h-base,v-z,m)}
 return {b,vidrio,bloque}
}

function malibuPlaza(d){
 const {b,bloque,vidrio}=herramientas(d)
 bloque(-5.61,5.62,-8.147,7.938,12.48,marfil)
 bloque(5.596,9.38,-7.474,7.917,12.38,marfil)
 b(1.846,12.484,-.072,15.225,.162,16.418,arena)
 // Costado de la 64. Los dos planos rojizos envuelven los núcleos sin ventanas.
 bloque(.084,2.443,7.929,8.199,14.127,rosa)
 bloque(5.263,7.089,7.872,8.218,14.231,ladrillo)
 bloque(-5.543,-.211,6.314,7.995,14.806,marfil,12.43)
 b(-5.07,7.218,8.105,.41,14.527,.369,arena)
 b(-.358,7.255,8.053,.423,14.513,.308,arena)
 for(let j=0;j<4;j++){
  const y=.469+j*3.12
  // Logia central acristalada con la baranda blanca de balaustres en curva.
  vidrio(-2.81,y+1.367,8.022,3.93,2.381,4,j%2?0x3b3436:0x56494a)
  b(-2.81,y+2.758,8.255,4.368,.224,.74,arena)
  d.balcon(-2.808,y,8.079,3.988,1.006,leche)
  for(const x of [3.122,7.823]){
   vidrio(x,y+1.227,7.997,1.218,2.061,2)
   d.balcon(x,y,8.079,1.481,.526,leche)
  }
  for(const x of [4.279,4.942])vidrio(x,y+2.214,8.004,.622,.448,1,0x312d2b)
  for(const z of [-5.612,-2.29,2.108,5.464]){
   b(9.424,y+1.468,z,.114,1.406,1.955,azul)
   b(9.484,y+.729,z,.294,.126,2.152,leche)
   if(d.detalle)for(const t of [-.965,0,.965])b(9.494,y+1.471,z+t,.047,1.408,.055,aluminio)
  }
  // Vanos secundarios del costado opuesto a la piscina.
  for(const x of [-4.02,-1.324,1.384,4.087,6.884]){
   b(x,y+1.444,x>6?-7.531:-8.189,1.517,1.324,.133,azul)
   if(d.detalle)b(x,y+1.441,x>6?-7.623:-8.277,.055,1.35,.061,aluminio)
  }
 }
 vidrio(-2.801,13.899,8.074,3.984,1.747,4,0x4b4340)
 d.balcon(-2.808,12.916,8.082,3.991,1.01,leche)
 for(const x of [3.122,7.823])d.balcon(x,12.897,8.082,1.479,.513,leche)
 b(-2.842,15.003,7.933,5.41,.426,2.925,marfil)
 b(-2.824,15.238,7.938,5.482,.082,2.979,arena)
 for(const [x,w,z] of [[1.261,2.393,8.21],[6.173,1.871,8.216]])b(x,14.214,z,w,.095,.227,arena)
 // Petos y barandal de terraza visibles desde el balcón. Retranqueo estimado.
 bloque(-3.338,.843,2.83,5.119,18.167,marfil,12.477)
 b(-1.239,18.208,3.979,4.288,.125,2.393,arena)
 for(const x of [2.425,6.337])b(x,13.573,6.324,3.934,2.145,.327,marfil)
 for(let j=0;j<2;j++)b(4.303,14.759+j*.553,6.563,8.269,.054,.056,hierro)
 if(d.detalle)for(let j=0;j<=26;j++)b(.165+j*.318,15.032,6.566,.036,.576,.045,hierro)
 // El ingreso queda fuera de las dos tomas. Se evita asignar un rótulo o placa.
 b(9.471,1.135,-.062,.145,2.458,2.728,0x4c4138)
 b(9.576,1.124,-.052,.092,2.267,1.982,0x795848)
 b(10.054,2.513,-.062,1.539,.215,3.097,arena)
 b(10.162,-.525,-.06,1.66,.963,3.04,piedra)
 d.adoquin(16.141,-.067,10.784,2.829,grano)
 for(const z of [-6.838,5.956])d.arbol(13.909,z,z>0?8.273:5.739,z>0?'arbol':'palma')
 d.orientar()
}

function alaContigua(d){
 const {b,bloque,vidrio}=herramientas(d)
 // Conservar la huella occidental. La unión aparente en la foto se deja abierta.
 bloque(-28.02,-12.724,-7.26,3.624,13.015,0xead7bd)
 bloque(-12.735,-6.394,-5.247,6.611,12.946,marfil)
 bloque(-18.934,-12.68,3.616,6.614,12.927,marfil)
 b(-20.316,13.05,-1.845,15.531,.185,11.093,arena)
 b(-12.572,12.981,1.553,12.747,.177,10.43,marfil)
 b(-9.451,6.521,6.733,2.846,13.148,.31,0xa25d57)
 for(let j=0;j<4;j++){
  const y=.87+j*3.098
  vidrio(-14.29,y+1.441,6.658,2.813,1.701,3,0x50535b)
  for(const x of [-9.426,-7.211])vidrio(x,y+1.451,x<-8?6.938:6.671,1.433,1.324,2)
  // Rejas horizontales más anchas que el vano en las plantas laterales.
  b(-14.243,y+.354,6.819,3.038,.145,.617,marfil)
  for(const h of [.52,.803,1.083])b(-14.243,y+h,7.078,3.129,.108,.135,leche)
  for(const s of [-1,1])b(-14.243+s*1.483,y+.748,6.915,.118,.786,.339,leche)
  if(d.detalle&&j<2)for(const x of [-9.426,-7.211])for(let k=-3;k<=3;k++)
   b(x+k*.204,y+1.452,x<-8?7.033:6.76,.031,1.349,.042,hierro)
  for(const x of [-26.225,-23.438,-20.592]){
   vidrio(x,y+1.521,3.696,1.48,1.289,2)
   b(x,y+.803,3.751,1.696,.097,.29,arena)
  }
  for(const x of [-26.034,-22.762,-19.528,-16.274,-13.947,-10.93,-7.997])
   b(x,y+1.579,x<-12?-7.304:-5.31,1.463,1.231,.142,azul)
 }
 b(-23.682,1.975,3.772,1.967,2.287,.15,0x765344)
 b(-23.682,3.261,4.14,2.674,.155,1.186,marfil)
 b(-23.682,.35,4.36,2.652,.895,1.571,piedra)
 b(-24.3,13.619,-2.517,4.716,1.161,5.253,arena)
 d.orientar()
}

function mosaico(g,w,h){
 const nx=126,ny=64
 g.fillStyle='#76afbd';g.fillRect(0,0,w,h)
 for(let i=0;i<nx;i++)for(let j=0;j<ny;j++){
  const o=Math.min(i,j,nx-1-i,ny-1-j)
  const k=Math.round(7*sin(i*52.4-j*15.4)-24*Math.exp(-o/3))
  g.fillStyle='rgb('+(32+k)+','+(139+k)+','+(189+k)+')'
  g.fillRect(i*w/nx,j*h/ny,w/nx-.54,h/ny-.56)
 }
}

// Las fotos muestran el vaso grande, un vaso menor y la escalera con el murete
// quebrado ante las asoleadoras. Las dos bandas de escaleras suben hacia la cámara.
export function terrazaTrivento(d){
 const {b,bloque}=herramientas(d)
 const v=(...p)=>d.viga(...p)
 const metal=0x9d9f9d
 // El lindero oblicuo sigue el ángulo de la torre. Un único zócalo llega
 // a la diagonal bajo el pavimento, también en la prueba de colisión.
 d.superficie(-4,-1.33,20,'Patio de Trivento',T=>{
  const contorno=new T.Shape()
  plataforma.forEach(([x,z],i)=>contorno[i?'lineTo':'moveTo'](x+4,20-z))
  contorno.closePath()
  const geometria=new T.ExtrudeGeometry(contorno,{depth:5.79,bevelEnabled:false})
  geometria.rotateX(-PI/2)
  return {geometria}
 },grano)
 for(let i=0;i<5;i++){
  const x=-14.84+2.91*i
  b(x,2.252,10.624,1.83,1.198,.145,azul)
  b(x,1.577,10.535,2.016,.158,.287,grano)
 }
 for(let i=0;i<6;i++){
  const z=12.66+2.98*i
  b(7.435,2.16,z,.215,1.29,2.158,borra)
  b(7.442,1.48,z,.278,.164,2.287,leche)
 }
 b(-4.514,5.106,10.843,23.075,1.554,.328,leche)
 b(-4.511,5.928,10.836,23.178,.115,.367,piedra)
 b(7.019,5.188,17.128,.343,1.647,13.243,leche)
 b(7.106,5.976,17.171,.433,.114,13.188,piedra)
 const enlosar=(x,u,z,v,h,m,base)=>d.caja((x+u)/2,(h+base)/2,(z+v)/2,u-x,h-base,v-z,0,m,'lajas')
 const piso=(a,u,c,f,y=4.687)=>enlosar(a,u,c,f,y,piedra,4.446)
 piso(-15.986,7.074,10.975,11.832)
 piso(-15.985,-6.429,11.823,15.626)
 piso(-12.312,-6.429,15.623,18.914)
 piso(-8.519,-6.429,18.907,19.331)
 piso(-2.916,7.043,11.818,13.121)
 piso(6.262,7.112,13.102,19.358)
 piso(-8.519,7.131,19.322,20.357)
 piso(-8.511,2.243,20.34,23.551)
 piso(5.364,7.157,20.343,23.563)
 piso(-3.81,7.243,23.541,28.539)
 piso(-1.951,7.351,28.526,30.444)
 for(const [x,u,z,t] of [[-6.435,-2.891,11.809,19.348],[-2.909,6.274,13.111,19.347],[2.214,5.379,20.336,23.553]]){
  b((x+u)/2,4.493,(z+t)/2,u-x,.087,t-z,0x177fae)
  d.losa((x+u)/2,4.556,(z+t)/2,u-x,t-z,mosaico,true)
 }
 for(let k=0;k<4;k++){
  b(-6.033+.883*k,4.558-k*.012,18.497,.478,.078,1.612,k===0?grano:0x7baeb8)
  b(-5.5+.882*k,4.565-k*.012,18.493,.132,.099,1.616,0x326488)
 }
 for(const x of [-.3,.312]){
  v(x,4.343,19.109,x,5.088,19.109,.036,metal)
  v(x,5.088,19.109,x,5.234,19.254,.036,metal)
  v(x,5.234,19.254,x,5.184,19.467,.036,metal)
  v(x,5.184,19.467,x,4.679,19.514,.036,metal)
 }
 for(const y of [4.588,4.792])v(-.3,y,19.114,.312,y,19.114,.024,metal)
 function baranda(x,z,u,t,n){
  for(let j=0;j<=n;j++){
   const a=x+(u-x)*j/n,c=z+(t-z)*j/n
   v(a,4.652,c,a,5.589,c,.026,metal)
  }
  for(const h of d.detalle?[4.877,5.103,5.319,5.603]:[5.603])v(x,h,z,u,h,t,.027,metal)
 }
 baranda(-9.079,11.041,-8.026,18.733,4)
 baranda(-8.026,18.733,-2.222,24.181,5)
 baranda(-2.222,24.181,1.898,24.198,4)
 baranda(1.898,24.198,2.215,23.635,1)
 baranda(2.215,23.635,7.158,23.639,5)
 baranda(1.826,19.943,6.554,19.939,4)
 // Pavimento, escalones y jardineras. El recinto de abajo se cierra hasta el suelo.
 for(let j=0;j<4;j++){
  const x=-14.77+j*2.851,z=16.336+j*2.711
  b(x,5.09,z,.541,.883,.597,borra)
  if(d.detalle)for(let k=0;k<6;k++)d.mata(x,5.455,z,.57+.235*sin(k),k*1.73,k%2?0x45743d:0x80a146)
 }
 for(let i=0;i<8;i++){
  const h=4.688+.164*(i+1)
  bloque(1.448,2.543,23.775+i*.302,24.087+i*.302,h,grano,4.672)
  const iz=-3.386+.198*i
  enlosar(iz,1.512,26.381+i*.389,26.779+i*.389,h,piedra,4.67)
  b((iz+1.51)/2,h+.008,26.376+i*.389,1.53-iz,.042,.054,leche)
 }
 bloque(2.55,7.384,23.811,30.402,6.009,piedra,4.667)
 bloque(1.514,2.556,26.201,30.402,6.009,piedra,4.667)
 enlosar(-1.932,1.555,29.482,30.415,6.015,grano,4.677)
 for(const x of [-1.684,1.173]){
  v(x,6.004,30.341,x,6.903,30.341,.041,metal)
  v(x,6.903,30.341,x,5.636,26.674,.041,metal)
 }
 for(let j=0;j<4;j++){
  const z=24.794+j*1.462
  b(6.934,6.287,z,.667,.566,1.044,hierro)
  b(6.934,6.572,z,.613,.04,.968,0x604434)
  if(d.detalle)for(let k=0;k<8;k++)d.mata(6.95,6.566,z+.256*sin(k),.45+.14*cos(k*3.2),k*2.41,k%3?0x6a8f3d:0x899941)
 }
 if(d.detalle){
  for(let j=0;j<3;j++){
   const x=-7.763+.219*j,z=12.473+1.463*j
   b(x,4.986,z,1.177,.108,.657,leche)
   for(const t of [-.284,.284]){
    v(x-.55,4.718,z+t,x+.357,5.035,z+t,.031,aluminio)
    v(x+.516,4.716,z+t,x-.421,5.029,z+t,.032,aluminio)
    v(x-.542,5.037,z+t,x-.953,5.313,z+t,.037,leche)
   }
   for(let k=0;k<6;k++)b(x-.575-k*.07,5.069+.042*k,z,.087,.104,.572,leche)
  }
  // Mesa y sombrilla cerrada.
  d.tronco(-2.824,5.244,22.627,.661,.66,.087,0x243746)
  d.tronco(-2.824,5.473,22.627,.037,.037,1.618,metal)
  d.tronco(-2.824,6.205,22.627,.211,.03,1.28,0x172b51)
  d.tronco(-2.824,4.724,22.627,.272,.271,.099,borra)
  for(let i=1;i<9;i++)b(1.407+.616*i,6.013,27.127,.017,.013,6.557,grano)
  for(let i=0;i<10;i++)b(4.43,6.016,23.82+.644*i,5.785,.012,.019,grano)
 }
 d.orientar()
}

function vista(vista,nombre,u,y,v,a,inclinacion,campo){
 const [x,z]=punto(u,v)
 return {vista,nombre,origen:malibu,ojo:[x,y,z],rumbo:a-A,inclinacion,campo}
}
function prismas(...rects){
 return {solidos:rects.map(([x,u,z,t])=>[...punto(x,z),...punto(u,z),...punto(u,t),...punto(x,t)]),
  altosSolidos:rects.map(r=>r[4])}
}

export const patioTrivento={
 solidos:[plataforma.flatMap(([x,z])=>punto(x,z))],altosSolidos:[6.04],
 perspectivas:[
  vista('piscina','Piscina desde el descanso',1.19,11.92,32.279,-.112,.604,63.43),
  vista('balcon','Balcón hacia Malibú Plaza',3.719,10.16,35.873,.289,.063,65.7)
 ]
}

function sitio(id,n,centro,principal,ancho,h,dibujar,alcance,vistas,solidos,fuente){
 const [u,v,a,elevacion]=principal,[x,z]=punto(u,v)
 // El ala nace 0,815 m más arriba que el origen común de las dos piezas.
 return {desnivel:[centro===vecino ? .815 :0],id:'riomar-'+id,n,dir:'Carrera 64 #91-125 · Altos de Riomar',pisosJuego:4,
  x,z,a:a-A,elevacion,ocultar:[centro],alturaJuego:h,radio:122,alcance,dibujar,fuente,
  edificio:{x:centro[0],z:centro[1],ancho,h,nombre:n,encuadre:.49},perspectivas:vistas,...solidos}
}
export const rioMalibu=[
 sitio('malibu-plaza','Malibú Plaza · costado de la 64',malibu,[20.429,13.7,-1.077,-.323],16.27,12.48,
  malibuPlaza,'Cuatro niveles en planta. Balcones y costado según dos fotos de Trivento. Acceso, remate y reparto entre bloques estimados.',
  [vista('logias','Balaustradas hacia Trivento',.477,9.034,21.663,-.139,-.096,62)],
  prismas([5.565,9.391,-7.477,7.943,12.38]),balcon),
 sitio('malibu-ala','Ala contigua a Malibú Plaza',vecino,[-18.362,10.078,.839,-.515],17.35,12.2,
  alaContigua,'Costado izquierdo probable según la vista de la piscina. Cuatro pisos estimados. Filiación exacta y otros alzados pendientes.',
  [vista('costado','Encuentro junto a las rejas',-6.071,9.005,19.218,-.458,.174,58)],
  prismas([-12.761,-6.379,-5.251,6.625,12.26],[-18.944,-12.688,3.604,6.633,12.26]),patio)
]
