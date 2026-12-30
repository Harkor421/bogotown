// Dos frentes de abastos, con comercio, reja y andén a escala de la calle.
// Fotos, trazado y discrepancias en source/barranquilla/norte/rio94Comercios.md.
const {cos,sin,atan2}=Math
const blanco=0xe9e8df,aluminio=0xc8c9be,acero=0x37383b,oscuro=0x222932
const caja=d=>(x,y,z,w,h,f,c)=>d.caja(x,y,z,w,h,f,0,c)
const colocar=(X,Z,A)=>(x,z)=>[X+x*cos(A)+z*sin(A),Z-x*sin(A)+z*cos(A)]

// Los rótulos se dibujan en el atlas del barrio. Se omiten las marcas de
// proveedores y los teléfonos. Las franjas de color recuerdan los anuncios.
function letrero(g,id){
 const bloque=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)}
 function rotular(t,x,y,n,c,italica='italic '){
  g.fillStyle=c;g.font=italica+'900 '+n+'px Arial, sans-serif'
  g.fillText(t,x,y)
 }
 g.textAlign='center';g.textBaseline='middle'
 if(id==='tienda-merkakosta'){
  bloque(0,0,1024,128,'#327645')
  for(const y of [10,16,106,112])bloque(0,y,1024,3,'#b4d8a8')
  bloque(258,0,578,128,'#519466')
  rotular('TIENDA',130,63,47,'#f3f4e1','')
  rotular('MERKAKOSTA',552,74,79,'#24563b')
  rotular('MERKAKOSTA',548,69,79,'#f7ffe9')
  for(let k=0;k<4;k++)bloque(872,34+16*k,105,4,'#b1dba2')
 }else{
  bloque(0,0,1024,128,'#a31625')
  g.fillStyle='#22438b'
  g.beginPath();g.moveTo(621,128);g.lineTo(1024,-26);g.lineTo(1024,128);g.fill()
  g.fillStyle='#5e9ec5'
  g.beginPath();g.moveTo(611,128);g.lineTo(991,0);g.lineTo(1017,0);g.lineTo(653,128);g.fill()
  g.save();g.translate(492,0);g.scale(1.78,1)
  rotular('Autoservicio',-36,21,21,'#fff6ed')
  rotular('ALTOS DE',-10,59,46,'#fff6ed')
  rotular('RIOMAR',7,102,46,'#fff6ed')
  g.restore()
  for(const x of [45,838])bloque(x,87,126,9,'#e3c364')
 }
}

function baldosa(d,c,x,z,y,n,m,t,l,colores){
 c(x,y-.276,z,n*t,.512,m*l,0x8c8679)
 if(!d.detalle)return
 for(let i=0;i<n;i++)for(let j=0;j<m;j++)
  c(x+(i+.5-n*.5)*t,y-.013,z+(j+.5-m*.5)*l,t-.016,.037,l-.017,
   colores[(i*5+j*3+i*j)%colores.length])
}

// La profundidad de las estanterías se limita al primer plano de mercancía.
function estante(d,c,x,y,z,w,marco){
 c(x,y+1,z,w,2,.132,0x242a30)
 for(const i of [-1,1])c(x+i*w*.494,y+1,z+.127,.053,2.04,.193,marco)
 for(let k=0;k<6;k++)c(x,y+.025+k*.395,z+.126,w,.046,.222,marco)
 if(!d.detalle)return
 const tintes=[0xd2992e,0x36699c,0xeee9c4,0xc53522,0x7da149,0xdebb51,0x773829,0xa23224]
 const n=Math.floor(w/.149)
 for(let j=0;j<n;j++)for(let k=0;k<5;k++){
  const a=Math.floor(j*.5),b=a+3*k+k*a,h=.163+.033*(b%5),u=x+(j+.5-n*.5)*(w-.089)/n
  c(u,y+.049+k*.395+h*.5,z+.142,(w-.107)/n-.015,h,.122,tintes[b%8])
 }
}
function ventana(d,c,x,y,z,w,h,marco){
 c(x,y,z,w,h,.069,marco)
 c(x,y,z+.053,w-.123,h-.114,.058,oscuro)
 c(x,y,z+.09,.049,h-.092,.052,marco)
 c(x,y-h*.5,z+.051,w+.13,.097,.209,aluminio)
 d.perfiles(x,y,z+.118,w-.096,h-.061,.032,5,false,marco)
}

// Altos de Riomar. El croquis en el vacío de la 64 es propio. No borra
// el anexo de la derecha ni convierte esta planta en una huella de OSM.
const Xa=-2240.6,Za=-1957.5,Aa=2.7,pa=colocar(Xa,Za,Aa)
const huella=[pa(-5.8,-8.28),pa(5.8,-8.28),pa(5.8,8.32),pa(-5.8,8.32)].flat()
function autoservicio(d){
 d.orientar(Xa,Za,Aa)
 const c=caja(d),cal=0xf1efea,base=0xa19a90,rojo=0x9c1c2c
 c(0,2.91,-1.092,11.6,7.78,14.376,cal)
 c(0,4.746,7.192,11.6,3.932,2.256,cal)
 c(-2.638,.918,7.176,6.324,3.738,2.289,cal)
 c(2.348,1.085,7.185,.223,3.415,2.274,blanco)
 c(5.654,1.085,7.185,.292,3.415,2.274,blanco)
 c(0,6.722,-.014,11.726,.176,16.756,aluminio)
 c(0,4.47,8.342,11.627,.071,.173,base)
 for(const x of [-4.088,-.477,1.309,4.025])
  ventana(d,c,x,5.52,8.323,x< -2||x>2?1.841:1.272,1.531,acero)
 // Fachada blanca con afiches a la izquierda y entrada remetida enrejada.
 c(-2.638,.021,8.333,6.327,.102,.059,base)
 c(-1.806,3.323,8.44,5.576,1.028,.172,acero)
 d.panel(-1.806,3.323,8.536,0,5.525,.987,'autoservicio-riomar',letrero)
 c(1.363,2.681,7.393,1.776,.119,2.254,0xe2e1d4)
 c(1.356,2.589,7.702,.314,.09,.317,0xfffedf)
 c(1.347,2.504,8.023,1.784,.069,.131,acero)
 c(1.368,1.145,6.76,1.733,2.393,.115,0x302521)
 estante(d,c,1.37,.047,6.848,1.664,aluminio)
 c(2.056,.669,7.411,.382,1.597,.602,rojo)
 c(2.056,.738,7.738,.333,1.416,.086,0xe5d7bd)
 c(.614,1.107,7.893,.198,2.065,.446,0x2f608a)
 for(const y of [.111,1.872,2.426])c(1.357,y,7.993,1.788,.044,.053,acero)
 for(let i=0;i<10;i++)c(.53+i*.186,1.242,7.993,.023,2.385,.034,acero)
 // Solo se distingue un paño amarillo en el local contiguo.
 c(3.985,1.101,6.147,3.064,3.338,.174,acero)
 c(3.985,1.212,6.254,2.848,2.553,.081,0xc9b654)
 if(d.detalle){
  for(let j=0;j<12;j++)c(3.985,.071+.197*j,6.302,2.848,.021,.042,0xa39139)
  for(let j=0;j<7;j++){
   const x=-.118-j*.572,y=1.593-(j%3)*.119
   const t=[rojo,0x324e74,0x115190,0x961620,0x192f4f,0x235888][j%6]
   c(x,y,8.364,.49,1.161,.024,t)
   for(const k of [0,1,2,3])c(x,y+.424-.087*k,8.383,.38-k*.036,.044,.022,blanco)
   c(x,y-.254,8.384,.456,.302,.023,j%2?0xe09855:0x9dbc9e)
  }
  c(-1.121,2.357,8.388,.067,.315,.099,0x255581)
  c(.395,2.211,8.399,.068,.291,.112,0xc92841)
 }
 baldosa(d,c,0,10.473,-.075,27,19,.437,.473,[0x9c9081,0xa09382,0xa4967f,0xaea18c])
 c(0,-.182,15.265,11.792,.125,.612,base)
 d.orientar()
}

// Merkakosta, frente de la 91A. La parte alta conserva las dos plantas
// y la cota del mapa. La imagen nocturna confirma la tienda bajo la cubierta.
const Xm=-1787.2,Zm=-1992.5,Am=-2.041,pm=colocar(Xm,Zm,Am)
function merkakosta(d){
 d.orientar(Xm,Zm,Am)
 const c=caja(d),cal=0xede6d9,verde=0x42864c,teja=0xa35d49
 c(-.045,2.658,-1.392,7.871,7.164,11.536,cal)
 c(-.045,4.476,5.775,7.872,3.348,2.811,cal)
 c(-3.534,1.021,5.755,.89,3.611,2.853,cal)
 c(3.441,1.021,5.755,.899,3.611,2.853,cal)
 c(-.045,6.132,.023,7.961,.166,14.434,0xbeb6a7)
 for(const x of [-1.883,1.76])ventana(d,c,x,4.686,7.191,2.076,1.472,acero)
 // Estantes detrás del mostrador y neveras de marco azul a la derecha.
 c(-.045,1.539,4.438,6.089,2.452,.169,oscuro)
 estante(d,c,-1.453,.491,5.877,3.161,0x314e7c)
 for(let k=0;k<3;k++){
  const x=.642+k*.878
  estante(d,c,x,.429,4.548,.84,0x2266a9)
  c(x,2.537,4.587,.874,.147,.374,0x285983)
  c(x-.316,1.499,4.851,.039,.653,.057,0xf3edda)
 }
 for(const x of [-1.55,1.492])c(x,2.741,6.484,2.285,.074,.292,0xfffee9)
 // Dos paños independientes de reja blanca y un poste oscuro ante el rótulo.
 for(const [x,w] of [[-1.486,3.186],[2.415,1.112]]){
  for(const y of [.482,1.136,1.738,2.407])c(x,y,7.071,w,.035,.052,blanco)
  for(const u of [-1,1])c(x+u*w*.489,1.451,7.071,.054,1.985,.073,blanco)
  if(w>2)d.perfiles(x,1.451,7.082,w-.119,1.961,.048,22,false,blanco)
  else for(let k=0;k<6;k++)c(x-.406+k*.161,1.451,7.081,.028,1.966,.059,blanco)
 }
 c(.218,1.474,7.147,.108,2.223,.15,blanco)
 c(-.056,2.737,7.417,6.39,.631,.117,verde)
 d.panel(-.056,2.737,7.486,0,6.361,.612,'tienda-merkakosta',letrero)
 c(-.048,3.234,8.018,6.813,.116,2.173,0x73776b)
 for(let i=0;i<34;i++){
  const x=-3.271+i*.196
  c(x,3.182,8.033,.112,.101,2.192,0x68695e)
  if(d.detalle)c(x,3.136,8.045,.071,.066,2.214,0x8b8c78)
 }
 c(.457,1.366,8.796,.138,2.938,.146,0x24262d)
 c(.457,.593,8.796,.247,.323,.261,acero)
 c(.457,.428,8.796,.318,.108,.318,acero)
 // Losetas rojizas con junta ancha, umbral y peldaños.
 baldosa(d,c,-.048,7.726,.411,17,14,.446,.472,[teja,0xac6256,0x9a5b4e,0xb16952])
 for(const [z,y] of [[11.241,.313],[11.63,.213]])
  c(-.05,y-.227,z,7.566,.453,.389,0xa49c89)
 d.orientar()
}

const [xa,za]=pa(-.652,23.28),[ua,va]=pa(-.686,8.307)
const [xm,zm]=pm(-.891,20.46),[um,vm]=pm(-.123,7.128)
export const rio94Comercios=[
 {id:'riomar-autoservicio-64',n:'Autoservicio Altos de Riomar',dir:'Carrera 64 #94-167 · Altos de Riomar',
  x:xa,z:za,a:atan2(ua-xa,za-va),elevacion:-.116,radio:112,ocultar:[],huella,alto:6.81,dibujar:autoservicio,
  alcance:'Rótulo, reja, afiches y entrada vistos en foto. Planta, altura y posición aproximadas',
  edificio:{x:Xa,z:Za,h:6.8,ancho:11.6,encuadre:.657,nombre:'Autoservicio Altos de Riomar'},
  fuente:'https://cl.theinformationspot.com/c/barranquilla/mercadillo/autoservicio-altos-del-riomar'},
 {id:'riomar-merkakosta',n:'Tienda Merkakosta',dir:'Calle 91A hacia la carrera 65 · Altos de Riomar',
  x:xm,z:zm,a:atan2(um-xm,zm-vm),elevacion:-.086,radio:112,ocultar:[[Xm,Zm]],dibujar:merkakosta,
  pisosJuego:2,alturaJuego:6.24,
  alcance:'Aviso verde, mostrador, enrejado, alero y piso vistos en foto. Planta alta estimada',
  edificio:{x:Xm,z:Zm,h:6.24,ancho:7.87,encuadre:.635,nombre:'Tienda Merkakosta'},
  fuente:'https://cl.theinformationspot.com/c/barranquilla/tienda-general/tienda-merkakosta'}
]
