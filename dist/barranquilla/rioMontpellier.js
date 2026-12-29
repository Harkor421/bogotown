// Montpellier · la placa de la portería y el frente desde la carrera 56
// se ven juntos en la fotografía enlazada en norte/rioMontpellier.md.
const X=-2358.6,Z=-1570.9,A=2.554
const {sin,cos,PI}=Math
const vino=0x953e3e,rojo=0xbf6360,grana=0xad514e,marfil=0xf7f2e5,
      reja=0x26252a,hoja=0x5b7851,piso=0xafa495

function dibujar(d){
 d.orientar(X,Z,A)
 const c=(x,y,z,w,h,f,t,a=0)=>d.caja(x,y,z,w,h,f,a,t)
 // La planta de garajes queda bajo tres plantas residenciales.
 c(-.07,7.72,-.778,14.46,9.52,16.656,0xb65653)
 c(-.07,2.936,-.162,14.523,.302,17.825,0xb4a391)
 c(-.029,1.201,-3.676,9.67,3.282,10.54,0x523635)
 c(-.06,-.051,-.674,14.624,.28,17.089,piso)
 for(const x of [-6.92,-3.62,.178,3.689,6.878]){
  c(x,1.122,6.637,.414,3.416,.572,vino)
  c(x,1.158,-1.297,.407,3.372,.467,grana)
 }
 c(-.06,12.396,-.718,14.582,.154,16.894,0xeadcca)
 // El paño liso de la izquierda sobresale más que los ventanales.
 c(-5.729,7.701,7.896,3.134,9.531,1.223,rojo)
 c(-4.247,7.694,8.723,.356,9.484,.763,0xbf5758)
 c(5.593,7.68,7.995,3.084,9.473,1.385,grana)
 c(.025,7.704,7.994,1.213,9.44,.993,rojo)
 function curvo(s,y,h,w,t){
  // Los cantos blancos del balcón giran alrededor del extremo de mampostería.
  const n=d.detalle?10:4,r=.632
  for(let j=0;j<n;j++){
   const a=-PI/2+(j+.5)*PI/n
   c(s*(3.423+r*cos(a)),y,8.827+r*sin(a),2*r*sin(PI/(2*n))+.027,h,w,t,-s*a-PI/2)
  }
 }
 for(let j=0;j<3;j++){
  const y=3.054+3.124*j
  for(const s of [-1,1]){
   const x=s*2.087
   c(x,y+1.762,7.625,2.824,2.351,.219,j===1?0x424147:0x38363b)
   c(x,y+2.851,7.902,2.898,.291,.767,0x904442)
   c(s*3.493,y+.173,8.457,1.195,.292,1.724,rojo)
   curvo(s,y+.174,.291,.185,grana)
   for(const k of [0,1]){
    const h=y+.526+k*.265
    curvo(s,h,.136,.158,marfil)
    c(s*3.199,h,9.477,.551,.133,.171,marfil)
   }
   if(!d.detalle)continue
   for(let k=-2;k<=2;k++)c(x+k*.685,y+1.759,7.761,.056,2.303,.072,reja)
   c(x,y+2.902,7.775,2.863,.057,.089,reja)
   c(x+s*.732,y+1.905,7.739,.605,1.897,.007,j===2?0x989083:0x787471)
   for(const i of [-1,1])c(s*(3.467+i*.373),y+.527,9.347,.049,.537,.057,0x9c9a8d)
  }
  c(0,y+.469,9.357,5.981,.944,.287,marfil)
  c(0,y+.962,9.376,6.058,.071,.329,0xe4dbc8)
  c(0,y+.021,8.293,5.958,.173,2.231,0xe9dfcd)
  if(d.detalle){
   c(-5.698,y+.106,8.516,2.778,.023,.018,0x8e3d40)
   c(-7.306,y+.102,-.233,.026,.022,16.854,0x8c4240)
  }
 }
 // Cerramiento delantero, puerta del garaje y tres cajas de contadores.
 if(!d.detalle)for(let k=0;k<11;k++)c(-11.456+.421*k,1.103,11.645,.083,2.411,.068,reja)
 if(d.detalle)d.perfiles(-9.349,1.061,11.711,4.268,2.516,.062,22,false,reja)
 for(const x of [-11.513,-7.192])c(x,1.037,11.705,.138,2.751,.164,reja)
 for(const y of [.079,2.299])c(-9.344,y,11.729,4.359,.092,.126,reja)
 d.adoquin(-9.427,8.61,4.477,18.709,0xa8a098)
 c(-4.192,.368,11.638,6.134,1.706,.305,vino)
 c(-6.313,1.712,11.641,1.889,1.771,.317,grana)
 c(-1.934,1.664,11.637,1.616,1.872,.299,vino)
 c(-4.033,1.825,11.49,2.737,1.212,.178,0x563635)
 c(-4.163,2.673,11.565,6.527,.285,1.297,grana)
 for(let j=-1;j<=1;j++){
  const x=-4.049+j*.633
  c(x,2.047,11.613,.41,.427,.129,0xe6dac7)
  c(x,2.047,11.691,.301,.331,.056,0x3c3635)
  if(d.detalle){
   c(x,2.151,11.724,.188,.085,.021,0x6b7473)
   c(x,1.954,11.726,.078,.071,.022,0x595247)
  }
 }
 // Portón peatonal oscuro, muro con nombre y placa escalonada.
 c(-.852,1.153,11.537,.756,3.003,.625,0x9f4743)
 c(.185,1.228,11.305,1.383,2.726,.139,reja)
 c(2.359,1.212,11.585,3.106,2.956,.793,0x883c3b)
 c(1.023,1.215,12.006,.382,2.952,.185,vino)
 c(1.028,2.845,10.796,6.491,.418,3.619,marfil)
 c(1.03,3.139,10.799,6.429,.263,3.515,0xe5e0d6)
 if(d.detalle){
  d.perfiles(.186,1.27,11.429,1.326,2.613,.082,5,false,0x414049)
  for(const h of [.168,.787,1.509,2.389])c(.19,h,11.452,1.357,.054,.082,0x171921)
 }
 d.panel(2.525,1.893,12.006,0,2.493,.343,'montpellier',g=>{
  g.textAlign='center';g.font='bold 111px serif';g.fillStyle='#f1e5ce'
  g.fillText('MONTPELLIER',512,105,1001)
 })
 d.panel(-.867,1.918,11.881,0,.547,.672,'montpellier-placa',g=>{
  g.textAlign='center';g.fillStyle='#fff2d2';g.scale(6,1);g.font='bold 31px serif'
  for(const [i,t] of [...'91-141'].entries())g.fillText(t,23+i*24,27+19*i,29)
 })
 c(5.524,.304,11.38,3.376,1.551,.252,vino)
 c(6.944,1.112,11.378,.525,2.92,.254,grana)
 d.adoquin(.159,14.429,2.488,5.983,piso)
 for(let j=0;j<(d.detalle?21:4);j++){
  const x=3.13+j*(d.detalle ? .177 : 1.038)
  d.esfera(x,.762+.336*sin(4*j),12.644+.155*cos(5*j),d.detalle ? .326 : .731,.731+.212*sin(j),.458,[hoja,0x486749,0x758762][j%3])
 }
 d.orientar()
 for(const [x,z,h] of [[-5.468,15.126,9.158],[6.219,15.359,8.849]])
  d.arbol(X+x*cos(A)+z*sin(A),Z-x*sin(A)+z*cos(A),h,'arbol')
}

export const rioMontpellier=[
 {id:'riomar-montpellier',pisosJuego:4,n:'Edificio Montpellier',dir:'Carrera 56 #91-141 · Altos de Riomar',
  x:-2344.093,z:-1588.079,a:-2.293,elevacion:-.181,radio:126,
  alto:2.77,solidos:[[-2342.745,-1573.851,-2358.308,-1584.218,-2357.964,-1584.734,-2342.401,-1574.367]],
  ocultar:[[X,Z]],dibujar,alcance:'Portal, fachada roja y bandas curvas según fotografías. Extremo derecho y fondo estimados',
  edificio:{x:X,z:Z,h:12.48,ancho:14.56,encuadre:.547,nombre:'Edificio Montpellier'},
  fuente:'https://activosporcolombia.com/es/unidad-inmobiliaria/55/apartamento-y-garaje-en-venta-barranquilla-atlantico'}
]
