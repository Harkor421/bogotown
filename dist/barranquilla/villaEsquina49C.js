// Esquina de la carrera 49C con la calle 99. La referencia es una
// miniatura de la calle, sin placa legible. Ver norte/villaEsquina49C.md.
const {sin,cos,PI,atan2}=Math
const X=-3450.8,Z=-932.2,A=4.25833,C=cos(A),S=sin(A)
const punto=(u,v)=>[X+C*u+S*v,Z-S*u+C*v]
const cerco=(x,u,z,r)=>[...punto(x,z-r),...punto(u,z-r),...punto(u,z+r),...punto(x,z+r)]
const arena=0xd3c5ab,estuco=0xf0e8d6,cal=0xe4decc,crema=0xe2d4bb,
 sombra=0x343a3d,tierra=0x7d594a,hierro=0x505559,metal=0x747878,
 vidrio=0x425355,cemento=0xb6b4a9,teja=0x915746

function dibujar(d){
 d.orientar(X,Z,A)
 const c=(x,y,z,w,h,l,t,a=0)=>d.caja(x,y,z,w,h,l,a,t)
 // El frente con retranqueos da a la 99. Los dos primeros tramos
 // siguen la cota baja de la esquina y el ala posterior sube con el lote.
 for(const [x,z,w,f,h,t] of [
  [-8.568,-1.094,6.835,10.76,5.928,crema],
  [-3.816,-.626,2.706,11.748,5.947,arena],
  [-2.822,-7.111,4.066,1.377,5.943,crema],
  [2.472,.614,10.052,14.282,6.44,cal],
  [9.733,.102,4.559,13.098,6.426,arena]
 ]){
  c(x,h*.5-.753,z,w,h+1.506,f,t)
  c(x,h+.075,z,w+.139,.154,f+.165,estuco)
 }
 c(-8.577,4.093,4.788,6.804,3.657,1.119,arena)
 c(-8.585,2.276,4.867,6.951,.238,1.431,cal)
 c(-8.589,6.017,4.971,7.043,.21,1.489,estuco)
 c(-8.589,6.133,5.591,7.078,.124,.332,teja)
 c(-8.604,.629,5.163,.359,3.44,.343,estuco)
 c(-5.346,.67,5.137,.315,3.439,.34,estuco)
 // Retorno oblicuo entre el ala de la esquina y el cuerpo saliente.
 c(-3.876,2.507,5.423,3.016,6.905,1.311,arena,-.497)
 c(-3.915,6.035,5.477,3.289,.201,1.456,estuco,-.497)
 c(-3.957,6.14,6.136,3.124,.105,.285,teja,-.497)
 c(2.465,3.383,7.83,10.09,.201,.324,estuco)
 c(2.465,6.372,7.657,10.258,.278,.521,crema)
 function vano(x,y,z,a,w,h,n,oscuro=false){
  const key='villa-49c-99-'+n+'-'+h+(oscuro?'-persiana':'')
  d.planta(key,x,y,z,a,w,b=>{
   b(0,0,.013,1,h,.118,hierro)
   b(0,0,.072,.96,h-.097,.042,oscuro?sombra:vidrio)
   b(0,-h*.5-.057,.053,1.101,.111,.256,cal)
   if(!d.detalle)return
   for(let j=0;j<=n;j++)b(j/n-.5,0,.119,.021,h,.063,metal)
   b(0,h*.301,.12,.985,.045,.046,hierro)
   if(oscuro)for(let j=-5;j<=5;j++)b(.006,j*.079,.091,.884,.029,.035,tierra)
  })
 }
 // Dos huecos altos y dos vanos más anchos bajo el vuelo.
 vano(-10.374,4.372,5.356,0,1.762,1.232,2)
 vano(-6.861,4.341,5.359,0,2.152,1.273,3)
 vano(-10.162,1.308,4.302,0,2.48,1.392,3,true)
 vano(-6.906,1.328,4.314,0,2.71,1.416,4,true)
 c(-3.739,.831,6.089,1.429,2.452,.11,sombra,-.497)
 c(-3.822,.831,6.158,1.25,2.332,.099,tierra,-.497)
 c(-3.924,-.546,6.435,1.943,.445,.724,cemento,-.497)
 c(-4.235,-.774,6.974,2.153,.473,.596,cemento,-.497)
 // Repetición estimada fuera del margen de la fotografía.
 for(let [x,z] of [[-.291,7.77],[4.92,7.77],[9.817,6.687]]){
  vano(x,4.875,z,0,2.214,1.326,3)
  vano(x,1.883,z,0,2.318,1.395,3)
 }
 for(let y of [1.747,4.617]){
  for(let z of [-4.355,.583])vano(-12.013,y-.233,z,-PI/2,1.972,1.288,3)
  for(let z of [-4.026,1.978])vano(12.033,y+.14,z,PI/2,2.146,1.338,3)
  for(let x of [-9.162,.32,4.976,9.213])vano(x,y,-6.546,PI,1.795,1.197,2)
 }
 // El paso peatonal se deja libre junto a la columna de la reja.
 c(-6.205,.418,10.148,.323,2.529,.346,cal)
 c(-7.867,-.728,10.204,3.135,.547,.257,arena)
 c(-7.866,1.477,10.241,3.123,.081,.084,metal)
 for(let j=0;j<(d.detalle?17:7);j++)c(-9.35+j*(d.detalle ? .184 : .485),.44,10.213,.037,2.048,.068,hierro)
 const ancho=6.94
 c(-.563,-.585,10.335,ancho,.423,.21,tierra)
 for(let y of [-.292,1.269,1.658])c(-.563,y,10.391,ancho,.077,.082,hierro)
 for(let j=0;j<=6;j++)c(-4.033+j*ancho/6,.614,10.392,.061,2.257,.088,hierro)
 if(d.detalle){
  for(let j=1;j<42;j++)if(j%7)c(-4.033+j*ancho/42,.624,10.402,.029,2.174,.037,metal)
  for(let i=0;i<10;i++)for(let k=0;k<6;k++)
   d.adoquin(-5.673+i*.948,10.89+k*.947,.946,.945,(i+k)%3?0xb99780:0xab846e)
 }
 // Poste y remates en el lindero de la esquina. Los cables se
 // limitan al lote. No se prolonga una red fuera de la toma.
 d.viga(-6.735,-1.018,11.092,-6.624,8.61,11.047,.132,cemento)
 if(d.detalle){
  for(const y of [5.47,6.32,7.55])c(-6.642,y,11.071,.298,.126,.307,hierro)
  d.viga(2.037,6.546,7.53,2.037,7.364,7.53,.047,metal)
  for(const k of [0,1]){
   d.viga(-6.684,7.474-k*.275,11.069,-2.304,6.844-k*.226,9.298,.017,hierro)
   d.viga(-2.304,6.844-k*.226,9.298,2.037,7.223-k*.183,7.524,.017,hierro)
  }
 }
 d.orientar(...punto(-10.944,12.92),A)
 d.arbol(0,0,6.947,'arbol')
 d.orientar()
}
const [x,z]=punto(1.172,19.062),[u,v]=punto(-6.824,5.299)
export const villaEsquina49C=[{
 id:'villa-esquina-49c-99',n:'Esquina de Villa Santos · 49C y 99',dir:'Carrera 49C #98-127',
 x,z,a:atan2(u-x,z-v),elevacion:-.109,radio:109,
 alturaJuego:6.592,pisosJuego:2,ocultar:[[X,Z]],dibujar,
 solidos:[cerco(-9.439,-6.049,10.209,.138),cerco(-4.041,2.923,10.366,.107),
  cerco(-6.845,-6.541,11.063,.129)],alto:9.35,altosSolidos:[2.321,2.271,9.35],
 edificio:{x:X,z:Z,h:6.592,ancho:24.019,encuadre:.53,nombre:'Esquina de Villa Santos'},
 fuente:'https://www.nexdu.com/co/barranquilla-atl/empresa/blossom-kids-78428',
 alcance:'Posible sede anterior de Blossom Kids. Costado de la calle 99 por posición. Esquina y usos actuales sin confirmar.'
}]
