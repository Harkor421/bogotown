// Dos plantas independientes en la calle 91, entre carreras 59 y 59B.
// Referencias, proyección de las direcciones y margen de error en rioVentanales.md.
const {PI,sin,cos,atan2}=Math
const conjunto=[-1980.8,-1646.5,.600593],esquina=[-1994.4,-1635.4,.5642]
const punto=([x,z,a],u,v)=>[x+u*cos(a)+v*sin(a),z-u*sin(a)+v*cos(a)]
const ladrillo=0xb85e4e,rojo=0x994c41,coral=0xc6715d,zocalo=0x9b928a,
     marfil=0xf2e8cb,blanco=0xf5f2e9,ceniza=0xc3c0bb,plata=0xa6a6a2,
     aluminio=0x808786,sombra=0x3b3938,vidrio=0x435b62
const foto='https://s3-us-west-2.amazonaws.com/pictures.domus.la/inmobiliaria_59/91627_2_37870590.jpeg'
const altura=6.48
const via=(d,x,y,z,w,h,f,c)=>d.caja(x,y,z,w,h,f,0,c)

// El retorno de vidrio entre los dos frentes tiene una esquina transparente.
// El piso se orienta con las dos caras del vano para el reflejo del cielo.
function sala(d){
 const H=altura,u=-6.017,v=-12.12
 const b=(x,y,z,w,h,f,t)=>via(d,u+x,H+y,v+z,w,h,f,t)
 const c=(x,y,z,w,h,f,t)=>d.cristalClaro(u+x,H+y,v+z,w,h,f,t)
 const F=2.493,P=1.009,T=2.283,K=(P+T)/2,L=T-P
 // Tabiques, antepechos y viga. Abertura de 3,81 m y segunda línea a 1,95 m.
 b(-.064,F/2,5.945,.128,F,7.99,marfil)
 b(7.191,F/2,5.114,.102,F,6.324,marfil)
 b(4.101,F/2,1.888,.586,F,.421,marfil)
 b(.121,F/2,2.039,.242,F,.427,marfil)
 for(const [y,h] of [[P/2,P],[(T+F)/2,F-T]]){
  b(1.905,y,-.065,3.81,h,.13,marfil)
  b(-.064,y,.974,.128,h,2.079,marfil)
  b(3.875,y,.84,.13,h,1.81,marfil)
  b(5.767,y,1.881,2.748,h,.138,marfil)
 }
 c(1.905,K,-.039,3.81,L,.013,0xa4bac0)
 c(-.046,K,.914,.014,L,1.89,0x9ab0bd)
 c(3.861,K,.852,.014,L,1.796,0xa8bdc1)
 // La hoja izquierda del segundo ventanal deja una porción abierta.
 c(4.813,K,1.905,.836,L,.013,0xaabbbf)
 c(6.586,K,1.905,1.109,L,.013,0x94a3ac)
 for(const x of [0,.582,1.731,1.842,2.802,3.02,3.806])b(x,K,-.035,.035,L,.058,ceniza)
 for(const x of [4.407,4.948,5.235,6.024,6.404,6.951,7.113])b(x,K,1.901,.037,L,.066,aluminio)
 for(const z of [.02,.89,1.662])for(const x of [-.054,3.886])b(x,K,z,.052,L,.043,plata)
 for(const y of [P+.02,T-.02]){
  b(1.905,y,-.035,3.817,.043,.071,plata)
  b(5.767,y,1.901,2.748,.044,.083,aluminio)
  for(const x of [-.054,3.866])b(x,y,.878,.063,.047,1.817,plata)
 }
 for(const [x,z,w,l] of [[1.91,.012,3.82,.024],[.014,3.949,.028,7.89],[7.126,5.077,.028,6.27],[5.756,1.965,2.778,.03],[3.797,.846,.026,1.67],[4.101,2.114,.586,.032]]){
  b(x,.058,z,w,.116,l,zocalo)
 }
 for(const [x,z,a] of [[5.914,1.961,0],[.012,4.567,PI/2],[7.127,4.042,-PI/2]]){
  d.caja(u+x,H+.341,v+z,.139,.085,.018,a,0xe3dac6)
  for(const s of [-1,1])d.caja(u+x+.031*s*cos(a)+.011*sin(a),H+.341,v+z-.031*s*sin(a)+.011*cos(a),.029,.032,.009,a,0x857e70)
 }
 b(1.966,F+.065,.813,4.126,.13,1.981,blanco)
 b(3.568,F+.065,5.597,7.38,.13,7.588,blanco)
 // Aro circular y disco empotrado en cada punto de luz del encuadre.
 for(const [x,z] of [[1.923,1.79],[1.962,5.469],[5.506,4.821],[5.597,7.709]]){
  d.tronco(u+x,H+F-.013,v+z,.107,.107,.025,aluminio)
  d.tronco(u+x,H+F-.027,v+z,.082,.082,.009,0xfffefa)
 }
 // Corredera del estudio y bibliotecas color marfil encastradas en los laterales.
 b(.547,F/2,8.309,1.094,F,.151,marfil)
 b(3.112,F/2,8.309,.519,F,.151,marfil)
 b(3.866,F/2,8.309,.974,F,.151,marfil)
 b(7.156,F/2,8.745,.11,F,1.075,marfil)
 b(5.245,F/2,9.3,3.726,F,.13,marfil)
 b(5.442,1.132,9.22,.997,2.266,.036,0x503029)
 b(5.418,1.105,9.192,.874,2.163,.025,0x4c2821)
 b(5.751,1.085,9.141,.061,.05,.076,0xc5aa7c)
 for(const x of [1.127,1.994,2.848])b(x,F/2,8.233,.043,F,.058,aluminio)
 for(const y of [.018,F-.029])b(1.988,y,8.233,1.762,.04,.077,aluminio)
 c(2.417,F/2,8.213,.845,F-.041,.015,0xafbac1)
 // Estudio. La esquina de los gabinetes queda al lado opuesto de la biblioteca.
 const fondo=0xd5c2a0,tirador=0x63523f
 b(3.749,F/2,10.114,.103,F,3.481,marfil)
 b(3.378,F/2,10.972,.114,F,1.722,marfil)
 b(3.554,F/2,10.188,.425,F,.153,marfil)
 b(3.293,F+.068,10.557,1.045,.136,2.601,blanco)
 b(1.483,F+.068,10.557,2.994,.136,2.601,blanco)
 b(1.826,F/2,11.834,3.758,F,.142,marfil)
 b(-.066,F/2,10.893,.132,F,1.987,marfil)
 b(2.014,.065,11.743,2.823,.128,.045,zocalo)
 b(3.299,.065,10.941,.053,.128,1.695,zocalo)
 for(const [x,z,l] of [[.214,10.073,3.083],[3.479,9.429,1.292]]){
  for(const y of [.054,.71,1.216,2.135])b(x,y,z,.431,.035,l,fondo)
  for(const s of [-.5,0,.5])b(x,F/2,z+s*l,.452,F,.043,fondo)
  for(let j=0;j<(x<1?6:3);j++){
   const n=x<1?6:3,frente=x<1?.45:3.241,q=z-l/2+l*(j+.5)/n
   b(frente,.381,q,.046,.637,l/n-.023,marfil)
   b(frente+(x<1?.031:-.031),.621,q+.136,.045,.03,.031,tirador)
  }
 }
 for(const y of [.054,.464,.882,2.148])b(3.289,y,8.609,.82,.042,.443,fondo)
 for(const x of [3.078,3.455]){
  b(x,.252,8.839,.35,.383,.039,marfil)
  b(x+.097,.294,8.871,.038,.034,.03,tirador)
 }
 d.tronco(u+1.88,H+F-.012,v+10.094,.085,.085,.024,0xfff9e5)
 d.superficie(u+1.848,H+.004,v+10.567,'Sala del estudio',T=>{
  const geometria=new T.PlaneGeometry(3.696,2.406).rotateX(-PI/2)
  return {geometria,terrazo:true,vanosEsquina:[[3.696,2.406],[0,0,0,0],[-.72,.03,.991,2.44]]}
 },0xe6d6be)
 d.superficie(u+3.58,H+.004,v+4.682,'Sala de las dos ventanas',T=>{
  // Recortar la esquina evita una losa suspendida fuera del segundo vano.
  const planta=new T.Shape()
  planta.moveTo(-3.58,4.682)
  planta.lineTo(.27,4.682)
  planta.lineTo(.27,2.807)
  planta.lineTo(3.58,2.807)
  planta.lineTo(3.58,-4.682)
  planta.lineTo(-3.58,-4.682)
  planta.closePath()
  const geometria=new T.ShapeGeometry(planta).rotateX(-PI/2)
  return {geometria,terrazo:true,vanosEsquina:[[7.16,9.364],[-4.682,P,-2.732,2.283],[-3.58,P,.23,2.283]]}
 },0xe6d6be)
}

// Reja recortada a rombos. Las barras no atraviesan el antepecho.
function rombos(d,x,y,z){
 if(!d.detalle)return
 for(const s of [-1,1])for(let k=-5;k<=5;k++){
  const m=k*.318,l=Math.max(-.896,m-.608),r=Math.min(.896,m+.608)
  if(r>l)d.viga(x+l,y+s*(l-m),z,x+r,y+s*(r-m),z,.012,ceniza)
 }
}
function dibujarConjunto(d){
 d.orientar(...conjunto)
 const c=(...a)=>via(d,...a)
 const alzado=(x,y,z,w,h,t,vertical=false)=>{
  const panel=(v,l,k,color)=>vertical?c(x+v,y,z,k,l,w,color):c(x,y,z+v,w,l,k,color)
  panel(0,h+.118,.096,t)
  panel(vertical ? .072 : -.072,h,.064,0x425a65)
  if(!d.detalle)return
  if(vertical)c(x+.115,y,z,.045,h,.048,plata)
  else c(x,y,z-.115,.048,h,.045,plata)
 }
 // Cuerpo del fondo y tres dientes. El tramo frontal del nivel 3 queda hueco.
 c(-1.455,5.956,6.061,9.452,13.048,12.604,ladrillo)
 c(-1.455,2.952,-1.517,9.452,7.056,2.553,ladrillo)
 c(-1.455,10.782,-1.517,9.452,3.396,2.553,ladrillo)
 c(.484,7.783,-1.517,5.591,2.61,2.553,ladrillo)
 c(-6.149,7.783,-1.517,.073,2.61,2.553,ladrillo)
 c(4.722,5.955,7.931,2.878,13.05,8.859,coral)
 c(4.712,5.958,-1.89,2.839,13.044,2.679,rojo)
 c(2.258,5.949,-3.006,2.053,13.062,.433,ladrillo)
 c(-2.48,2.952,-6.563,7.385,7.056,7.542,ladrillo)
 c(-4.108,2.952,-11.327,4.129,7.056,1.985,ladrillo)
 c(-2.481,10.782,-6.56,7.388,3.396,7.541,coral)
 c(-4.108,10.782,-11.326,4.133,3.396,1.982,coral)
 c(3.696,5.968,-9.944,4.91,13.024,4.808,ladrillo)
 // Cornisas y juntas de ladrillo sobre los vanos.
 for(const [x,w,z] of [[-4.1,4.171,-12.343],[-.407,3.213,-10.369],[3.704,4.924,-12.382]]){
  c(x,12.541,z,w,.159,.22,rojo)
  for(let k=0;k<4;k++){
   const y=.52+2.98*k
   c(x,y+.873,z,w,.074,.241,rojo)
   c(x,y+2.399,z,w,.104,.267,rojo)
  }
 }
 for(let k=0;k<4;k++){
  const y=.52+2.98*k
  if(k!==2){
   alzado(-4.108,y+1.644,-12.33,3.692,1.296,ceniza)
   alzado(-.216,y+1.644,-10.349,2.644,1.269,ceniza)
   alzado(-2.027,y+1.644,-11.302,1.764,1.27,plata,true)
   for(const x of [-5.155,-3.127,-.922,.466])c(x,y+1.644,x<-2.04?-12.445:-10.467,.043,1.317,.045,plata)
  }
  if(k){
   alzado(3.414,y+1.581,-12.36,1.818,1.249,plata)
   rombos(d,3.414,y+1.581,-12.48)
  }
  for(const z of [9.573,5.476,-1.872,-9.669])alzado(6.152,y+1.583,z,1.51,1.139,ceniza,true)
  for(const x of [-4.494,-1.662,1.323,4.521]){
   c(x,y+1.623,12.385,1.689,1.328,.093,plata)
   c(x,y+1.623,12.441,1.588,1.222,.046,vidrio)
   c(x,y+1.623,12.473,.059,1.224,.063,plata)
  }
  for(const z of [9.246,5.816,2.817,-.243]){
   c(-6.211,y+1.618,z,.129,1.284,1.72,plata)
   c(-6.293,y+1.618,z,.047,1.182,1.611,vidrio)
  }
 }
 // Umbral estimado. No hay constancia de placa ni de una portería común.
 c(3.412,1.634,-12.399,2.186,2.365,.124,sombra)
 c(3.412,1.643,-12.483,1.811,2.153,.07,0x50636b)
 c(3.412,1.643,-12.54,.058,2.173,.06,plata)
 c(3.401,2.966,-13.028,2.823,.143,1.5,ceniza)
 for(let k=0;k<3;k++)c(3.409,.429-k*.142,-12.62-k*.343,2.502,.177,.353,zocalo)
 d.adoquin(3.421,-18.375,2.207,9.401,0xb2907c)
 d.arbol(-4.865,-19.16,10.36,'palma')
 d.arbol(-.567,-20.077,11.674,'arbol')
 for(let j=0;j<9;j++)d.mata(-5.538+.836*j,.371-j*.029,-14.23+.373*sin(.773*j),.726+.157*cos(2.031*j),j*1.77,0x40613e)
 sala(d)
 for(const [x,z,w] of [[-4.106,-12.301,4.139],[-.399,-10.345,3.187]]){
  c(x,6.923,z,w,.978,.085,ladrillo)
  c(x,8.86,z,w,.185,.109,coral)
 }
 d.orientar()
}

// La segunda planta presenta una hendidura de unos 3 × 6 m hacia la 59.
// Se resuelve su propia volumetría, sin asignarle la placa o las fotos de al lado.
function dibujarEsquina(d){
 d.orientar(...esquina)
 const b=(...a)=>via(d,...a),yeso=0xdccfbb,arena=0xdbb99b
 b(2.95,5.941,.067,10.159,13.078,28.57,yeso)
 b(-5.058,5.94,-7.302,6.113,13.08,13.911,arena)
 b(-5.021,5.933,8.554,6.055,13.094,11.62,0xd3b194)
 for(const [x,z,w,f] of [[3.047,.08,10.12,28.729],[-5.091,-7.31,6.242,14.052],[-5.025,8.551,6.224,11.743]]){
  b(x,12.536,z,w,.122,f,ceniza)
 }
 for(let i=0;i<4;i++){
  const y=2.06+2.952*i
  for(const [x,z] of [[-8.132,-11.771],[-8.132,-7.651],[-8.132,-3.571],[-8.097,5.538],[-8.097,11.293],[-1.954,1.176]]){
   b(x,y,z,.113,1.354,2.123,sombra)
   b(x-.074,y,z,.046,1.239,2.012,vidrio)
   if(d.detalle)b(x-.108,y,z,.038,1.239,.057,ceniza)
   b(x-.057,y-.698,z,.301,.101,2.269,yeso)
  }
  for(const s of [-1,1])for(const x of [-5.42,-1.78,1.792,5.412]){
   const z=s<0?-14.258:14.391
   b(x,y,z,2.014,1.318,.131,zocalo)
   b(x,y,z+s*.089,1.914,1.217,.072,vidrio)
   if(d.detalle)b(x,y,z+s*.139,.038,1.241,.047,ceniza)
  }
  for(const z of [-10.873,-5.221,-1.491,2.253,5.699,10.819])b(8.074,y,z,.132,1.211,1.65,vidrio)
 }
 for(const z of [-7.299,8.565]){
  const f=z<0?13.967:11.698
  b(-8.131,.514,z,.132,.447,f,zocalo)
  for(let k=0;k<4;k++)b(-8.165,3.417+k*2.952,z,.206,.16,f,yeso)
 }
 // Sin cerrar el andén ni los dos metros de fondo del entrante.
 b(-2.198,1.648,1.23,.137,2.441,1.766,sombra)
 b(-2.279,1.648,1.23,.044,2.24,1.61,vidrio)
 b(-2.32,1.648,1.23,.035,2.24,.045,plata)
 b(-5.185,.455,1.21,6.179,.123,2.937,zocalo)
 d.adoquin(-10.655,1.211,4.616,1.805,0xae8e7f)
 for(const z of [-11.03,-7.631,8.96]){
  for(const s of [-1,1])d.mata(-9.28,.302,z+s*.365,.861,1.382*z+s,0x587645)
 }
 d.orientar()
}

function sitio(id,n,dir,p,ancho,dibujar,desde,alcance,fuente){
 const [X,Z,A]=p,[u,v,r,elevacion]=desde,[x,z]=punto(p,u,v)
 return {id:'riomar-'+id,n,dir:dir+' · Altos de Riomar',x,z,a:r-A,elevacion,radio:114,
  ocultar:[[X,Z]],dibujar,fuente,alturaJuego:12.48,pisosJuego:4,alcance,
  edificio:{x:X,z:Z,h:12.48,ancho,nombre:n,encuadre:.44},perspectivas:[]}
}
const ventanas=sitio('ventanales-91','Ventanales de la 91','Probable calle 91 #59-36',conjunto,12.38,
 dibujarConjunto,[3.4,-27.581,PI+.21,-.295],
 'Ubicación probable. Ventanal, sala y rejas según la galería de Grupo Arenas. Ritmo de las otras tres plantas y entrada estimados.',foto)
const vecina=sitio('esquina-59-91','La esquina de la 59 y la 91','Carrera 59 con calle 91',esquina,28.68,
 dibujarEsquina,[-17.583,-17.461,2.505,-.267],
 'Planta y cuatro niveles del mapa. Vanos y tonos aproximados. Sin foto propia ni confirmación de acceso común.',
 'https://www.openstreetmap.org/way/674643109')
for(const [vista,nombre,u,y,v,g,inclinacion,focal] of [
 ['sala','La esquina acristalada',1.095,1.47,8.071,.49213,.15727,335.23],
 ['retorno','Salón desde el costado',6.962,1.363,8.885,-.736,.1928,308.68],
 ['estudio','Puertas del estudio',2.97,1.434,.762,PI-.28,.198,330.1],
 ['biblioteca','Desde la biblioteca',1.06,1.45,11.504,.556,.25,295.7]
]){
 const [x,z]=punto(conjunto,u-6.017,v-12.12)
 ventanas.perspectivas.push({vista,nombre,origen:conjunto.slice(0,2),ojo:[x,altura+y,z],
  rumbo:g-conjunto[2],inclinacion,campo:360/PI*Math.atan(288/focal)})
}
{
 const [x,z]=punto(esquina,-13.972,-29.832)
 vecina.perspectivas.push({vista:'dos-calles',nombre:'Desde el cruce',origen:esquina.slice(0,2),
  ojo:[x,8.374,z],rumbo:atan2(16.118,-22.351)-esquina[2],inclinacion:.093,campo:57})
}
export const rioVentanales=[ventanas,vecina]
