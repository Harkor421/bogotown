// Alameda 100-46. Las fotos 03 y 06 vinculan el vestíbulo a la
// marquesina del frente occidental. El orden de los vanos se conserva.
const {cos,sin,PI}=Math
const x=-3745.43,z=-948.28,a=-.49,suelo=1.544
const punto=(u,v)=>[x+u*cos(a)+v*sin(a),z-u*sin(a)+v*cos(a)]
function vista(vista,nombre,u,h,v,giro,inclinacion,f,mitad){
 const [x1,z1]=punto(u,v)
 return {vista,nombre,origen:[x,z],ojo:[x1,h,z1],rumbo:giro-a,inclinacion,
  campo:360/PI*Math.atan(mitad/f),encuadre:mitad*1.423/f}
}
export const vistasEntrada100=[
 vista('escalera','Escalinata por la 47',14.06075,1.34936,25.4525,-.366,-.16286,1108.22,333.5),
 vista('recepcion','Recepción y ventana al patio',-1.53486,suelo+1.31936,-2.18382,.98491,-.00078,488.735,256)
]
export const solidosEntrada100=[
 [...punto(-4.78,-1.287),...punto(15.946,-1.287),...punto(15.946,1.327),...punto(-4.78,1.327)],
 [...punto(-3.188,1.327),...punto(15.931,1.327),...punto(15.931,2.515),...punto(-3.188,2.515)],
 [...punto(7.138,2.515),...punto(13.267,2.515),...punto(13.267,3.172),...punto(7.138,3.172)]
]
const piedra=0xb6a491,gres=0xad5c41,blanco=0xf8f6f0,aluminio=0xb7bfc1,carbon=0x313338
// Hiladas alternadas sobre la fachada, con cantos y tono de junta
// compartidos por filas para evitar una instancia por ladrillo.
function hiladas(d,x,y,v,w,n){
 if(!d.detalle)return
 const k=Math.round(w/.259)
 for(let i=0;i<n;i++)d.planta('alameda100-juntas-'+w+'-'+i%2,x,y+i*.088,v,0,1,b=>{
  b(0,0,0,w,.007,.009,0xc79474)
  for(let j=0;j<k;j++){
   const p=(j+.2+.5*(i%2))/k-.5
   b(p*w,.044,0,.007,.083,.008,0xc59372)
  }
 })
}
function rotulo(g){
 g.save()
 g.scale(2.064,1)
 g.shadowColor='#493b36'
 g.shadowOffsetX=1.45;g.shadowOffsetY=1.94;g.shadowBlur=2
 g.fillStyle='#f5f1e8'
 g.font='300 40px sans-serif'
 g.fillText('ALAMEDA',18,36)
 g.font='300 103px sans-serif'
 g.fillText('100-46',12,117,368)
 g.restore()
}

// Frente, plataforma y acceso inclinado. Las dos jardineras no comparten
// la misma cota. La calle gana algo más de un metro a lo largo del frente.
function calle(d,c){
 const viga=(x,y,z,u,h,v,r=.022)=>d.viga(x,y,z,u,h,v,r,aluminio)
 c(3.449,4.962,.121,16.809,.841,3.299,0x867264)
 c(3.447,4.533,.112,16.783,.055,3.285,blanco)
 // Jamba ataludada al costado izquierdo.
 for(let i=0;i<14;i++)c(-4.264-i*.046,1.201+.239*i,.113,.283,.257,3.312,0x866f5f)
 for(const u of [1.816,7.657])c(u,2.294,-1.211,.801,4.501,.673,gres)
 for(const [m,n]of [[-4.117,1.405],[2.228,7.252],[8.072,11.103]]){
  for(const h of [1.627,4.018,4.466])c((m+n)/2,h,-1.28,n-m,.07,.082,aluminio)
  for(const t of [m,n])c(t,3.033,-1.283,.063,2.901,.097,aluminio)
  d.cristalClaro((m+n)/2,4.226,-1.287,n-m,.388,.043,0x7d9394)
 }
 for(const u of [-2.761,-1.369,-.022,3.849,5.43,9.574])c(u,3.031,-1.281,.063,2.912,.077,aluminio)
 d.cristalClaro(-1.348,2.797,-1.299,5.401,2.346,.039,0xa3b7b3)
 d.cristalClaro(9.58,2.805,-1.299,2.935,2.357,.048,0x92afad)
 for(const u of [3.019,4.626,6.351])d.cristalClaro(u,2.804,-1.297,u===6.351?1.719:1.515,2.364,.032,0x87abaa)
 for(const u of [4.556,4.821]){
  c(u,2.475,-1.188,.045,.581,.067,blanco)
  for(const h of [2.236,2.677])c(u,h,-1.233,.04,.048,.114,aluminio)
 }
 c(4.61,.641,-.635,6.398,1.784,1.391,0x756e63)
 // El pasamanos separa los dos tramos junto al descanso cuadrado.
 for(let i=0;i<10;i++){
  const h=suelo-.156*i
  c(4.357,h/2-.384,.164+i*.247,5.48,h+.742,.249,0x706a60)
  if(d.detalle)c(4.363,h-.031,.286+i*.247,5.492,.044,.024,0xa69c87)
 }
 for(const t of [0,1])c(4.088,1.142-.731*t,.005+2.374*t,.039,2.571-1.432*t,.042,aluminio)
 viga(4.088,2.426,-.16,4.088,.961,2.494)
 c(7.014,.719,.659,1.262,1.681,1.6,0x645d55)
 for(const h of [1.751,2.036,2.344])c(7.836,h,1.467,2.854,.045,.042,aluminio)
 for(const u of [6.417,7.356,8.303,9.247])c(u,1.877,1.465,.041,.973,.038,aluminio)
 for(let i=0;i<28;i++){
  const u=9.311+i*.237,h=1.535-.022*i
  c(u,h/2,1.769,.243,h,1.063,0x857665)
  if(i%5===0)c(u,h+.382,2.286,.043,.788,.054,aluminio)
 }
 for(const h of [2.323,2.058])viga(9.212,h,2.286,15.827,h-.622,2.286)
 // Muro, letras y las dos rejas sobre los paños de ladrillo.
 c(13.649,1.316,.88,4.471,3.889,.604,gres)
 hiladas(d,13.649,1.091,1.184,4.448,24)
 for(const u of [1.816,7.657])hiladas(d,u,1.572,-.872,.793,33)
 d.panel(13.375,2.594,1.198,0,3.454,.889,'alameda-100-46-letras',rotulo)
 for(const [u,h,w,z] of [[13.642,4.016,4.416,.993],[-6.632,1.322,4.631,.477]]){
  c(u,h+.741,z,w,.045,.124,blanco)
  if(u<0)c(u,-.157,z,w,1.462,.457,gres)
  for(let k=0;k<32;k++)c(u+w*((k+.5)/32-.5),h,z,.057,1.508,.138,blanco)
 }
 // Los alcorques tienen antepecho bajo y crecen hacia la escalera.
 for(let j=0;j<2;j++){
  const m=j?7.138:-2.819,n=j?13.266:1.607,h=j?.963:.508
  for(let k=0;k<4;k++){
   const v=j?3.084-.186*k:2.283-.455*k,y=h+(j?.062:.211)*k,l=n-m-(j?0:k*.291)
   const u=j?m+l/2:n-l/2
   c(u,y/2-.681,v,l,y+1.363,j?.189:.46,gres)
   c(u,y+.016,v,l-.195,.044,j?.165:.313,0x614628)
   if(!d.detalle)c(u,y+.18,v,l-.249,.344,.41,0x446337)
   else for(let i=0;i<9;i++){
    const t=u+(i-4)*l*.098
    d.esfera(t,y+.167,v,.317,.239,.231,(i+k)%2?0x49693a:0x537d3e)
    if(k===2&&(i===1||i===7))d.mata(t,y+.176,v,.672,t,0x517241)
    if((i+3*k)%5===1)d.esfera(t,y+.383,v,.069,.071,.072,0xcc7540)
   }
  }
 }
}

function estancia(d,c){
 const b=(x,y,v,w,h,f,t)=>c(x,suelo+y,v,w,h,f,t)
 const crema=0xcdb79d,marron=0x8b725a
 // El fondo de la sala se ve sobre el mostrador. La escalera del
 // costado queda a la derecha, al lado de la ventana hacia el patio.
 b(3.407,-.076,-5.721,15.01,.144,8.741,carbon)
 b(3.448,3.206,-5.681,15.247,.182,8.839,blanco)
 b(-4.065,1.547,-5.577,.116,3.129,8.476,crema)
 b(3.295,1.497,-9.947,15.674,3.319,.177,gres)
 for(const z of [-5.788,-2.006])b(11.136,1.586,z,.395,3.181,.722,gres)
 b(11.136,.416,-3.763,.401,.997,3.367,gres)
 b(11.136,3.113,-3.861,.404,.209,4.717,gres)
 b(11.136,1.322,-8.918,.4,3.69,1.981,gres)
 for(const z of [-2.154,-3.902,-5.392])b(10.944,1.955,z,.051,2.087,.053,aluminio)
 for(const h of [.928,2.993])b(10.944,h,-3.776,.056,.053,3.301,blanco)
 d.cristalClaro(10.979,suelo+1.971,-3.766,.043,2.097,3.22,0x8ebec5)
 for(let k=0;k<4;k++){
  const h=.148*(k+1)
  b(10.179+.287*k,h*.5,-7.069,.293,h,1.83,carbon)
  b(10.044+.287*k,h,-7.069,.036,.04,1.83,aluminio)
 }
 // Encaje de cuatro paños imitación madera, pilares y frente de piedra.
 b(1.743,1.467,-7.301,6.926,3.083,.237,marron)
 for(let j=0;j<4;j++)b(1.734,.502+.702*j,-7.178,6.922,.687,.031,crema)
 d.panel(2.45,suelo+1.863,-7.152,0,2.031,.514,'alameda-100-46-letras',rotulo)
 b(5.729,1.569,-5.793,.775,3.136,.771,0xe4d3b8)
 for(const h of [.717,1.427,2.137,2.847])b(5.728,h,-5.793,.781,.014,.781,piedra)
 b(2.306,.496,-5.824,3.854,.981,.642,0xd9c6ad)
 for(const x of [.469,4.191])b(x,.561,-5.81,.207,1.12,.694,0x1b2022)
 b(2.317,1.067,-5.806,3.941,.108,.689,0x1a1e1f)
 b(2.318,.532,-5.501,3.528,.917,.041,0xede1cd)
 b(2.309,.084,-5.493,3.704,.123,.046,0xa7a6a5)
 // Jardinera junto al frente y sofá parcialmente visible desde fuera.
 b(10.095,.103,-2.259,1.771,.192,1.167,carbon)
 b(10.087,.201,-2.258,1.653,.083,1.03,0xc9b8a2)
 d.mata(10.102,suelo+.267,-2.116,.926,1.452,0x436148)
 b(-3.575,.219,-3.693,.771,.393,3.455,0xece2d0)
 d.cojin(-3.897,suelo+.521,-3.668,.275,.573,3.445,0xe6d7c3)
 if(!d.detalle)return
 d.superficie(3.42,suelo+.009,-5.641,'Piso de galería',T=>({
  geometria:new T.PlaneGeometry(14.911,8.388).rotateX(-PI/2),
  vanosEsquina:[[14.911,8.388],[.34,.92,1.87,3.244],[1.319,.13,2.534,2.406]]
 }))
 for(let i=0;i<6;i++)d.cojin(-3.546,suelo+.377,-5.108+i*.563,.584,.151,.558,0xebe5df)
 for(const s of [-1,1]){
  b(2.335+s*2.708,3.016,-4.123,.253,.212,3.826,blanco)
  b(2.335,3.016,-4.123+s*1.834,5.561,.212,.266,blanco)
  b(2.335+s*2.534,3.072,-4.121,.123,.088,3.636,0xffd69b)
  b(2.335,3.072,-4.123+s*1.637,5.051,.088,.123,0xffd69b)
  for(let j=0;j<6;j++)d.tronco(.166+.844*j,suelo+2.897,-4.123+s*1.833,.042,.042,.038,0xfff5df)
 }
 b(2.335,3.106,-4.122,4.914,.031,3.115,0x85684e)
}

export function entrada100(d,c,H){
 // Mantiene las quince plantas y los balcones. El zócalo opaco se
 // corta exclusivamente en el volumen de la sala que da a la 47.
 c(0,(H+4.861)/2,-8.75,22.73,H-4.861,14.7,0xb26243)
 c(0,H+.16,-8.75,22.81,.32,14.78,blanco)
 c(0,-.88,-8.75,22.73,4.54,14.7,gres)
 c(0,3.111,-13.027,22.73,3.512,6.146,gres)
 c(-7.708,3.132,-5.666,7.313,3.507,8.523,gres)
 calle(d,c)
 estancia(d,c)
}
