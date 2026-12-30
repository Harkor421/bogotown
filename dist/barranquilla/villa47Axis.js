// Carrera 47 #102-38. Dos polígonos superpuestos, un solo inmueble.
// Ver norte/villa47Axis.md. Plantas © colaboradores de OpenStreetMap.
const {cos,sin,atan2,PI}=Math,x=-3946.7,z=-1082.9,a=-.507
const punto=(u,v)=>[x+cos(a)*u+sin(a)*v,z-sin(a)*u+cos(a)*v]
const blanco=0xf7f6f1,cal=0xeaeaea,marfil=0xe2dfd5,arena=0xd2c8b3,
 humo=0x293436,oscuro=0x252c2f,plata=0x999da0,acero=0x555e66,
 inox=0xcbd1d4,gris=0x7f8585,amarillo=0xf6b822,verde=0x718539,
 cipres=0x416320,hojas=0x71952f,ligustro=0x526d27
const piso=.351,cara=8.961
function placa(g){
 g.fillStyle='#eaeced';g.fillRect(0,0,1024,128)
 g.save();g.translate(510,43);g.scale(4.65,1)
 g.strokeStyle='#a12a29';g.lineWidth=3;g.lineJoin='round'
 g.beginPath();g.moveTo(-97,-33);g.lineTo(97,-33);g.lineTo(97,33);g.lineTo(-97,33);g.closePath();g.stroke()
 g.fillStyle='#13171b';g.font='bold 81px Arial,sans-serif';g.textAlign='center'
 g.textBaseline='middle';g.fillText('axis',0,-2,181)
 g.fillStyle='#a42721';g.beginPath();g.arc(29,-26,5.1,0,2*PI);g.fill();g.restore()
 g.textAlign='center';g.textBaseline='middle';g.fillStyle='#1d232a'
 g.save();g.translate(268,99);g.scale(3.42,1);g.font='bold 28px Arial,sans-serif'
 g.fillText('SECURITY',0,0,131);g.restore()
 g.save();g.translate(735,97);g.scale(2.81,1);g.font='bold 15px Arial,sans-serif'
 g.fillText('CONSULTING',0,-6);g.fillText('SERVICES LTDA.',0,8);g.restore()
}
function numero(g){
 g.font='bold 98px Arial,sans-serif';g.textAlign='center';g.textBaseline='middle'
 g.fillStyle='#777676';g.fillText('CRA. 47 N. 102 - 38',516,72,989)
 g.fillStyle='#353b3d';g.fillText('CRA. 47 N. 102 - 38',511,65,989)
}
function dibujar(d){
 d.orientar(x,z,a)
 const b=(u,y,v,w,h,t,c)=>d.caja(u,y,v,w,h,t,0,c)
 // El cuerpo blanco ocupa el polígono en L. El contorno externo es el
 // lindero, por eso no se levanta otra caja del tamaño del predio.
 b(1.074,2.038,3.916,14.252,5.083,9.481,cal)
 b(4.374,2.029,-3.695,7.908,5.064,5.801,marfil)
 b(1.056,4.868,4.077,14.335,.745,9.834,blanco)
 b(4.375,4.849,-3.708,8.005,.777,5.906,cal)
 b(1.065,4.541,cara-.201,14.383,1.404,.456,blanco)
 b(1.064,3.872,cara+.034,14.399,.121,.205,blanco)
 b(1.052,3.786,cara+.013,14.261,.062,.193,gris)
 b(-1.726,2.104,cara-.151,2.289,3.683,.414,blanco)
 // Dos grandes vidrios con paños fijos y costura a la altura de puerta.
 function entrada(u,w){
  b(u,2.128,cara-.195,w,3.33,.091,humo)
  b(u,3.404,cara-.105,w,.952,.043,oscuro)
  if(!d.detalle)return
  d.cristalClaro(u,2.161,cara-.073,w,3.222,.023,0x729099)
  b(u,2.853,cara-.049,w,.037,.056,acero)
  b(u,.558,cara-.049,w,.065,.079,inox)
  for(const s of [-1,1]){
   b(u+s*(w/2-.026),2.164,cara-.036,.062,3.294,.072,acero)
   b(u+s*.042,1.68,cara+.015,.022,.501,.049,inox)
   for(const y of [.614,2.788])b(u+s*.457*w,y,cara-.013,.093,.062,.041,inox)
  }
  b(u,1.665,cara-.031,.021,2.314,.051,gris)
 }
 entrada(-4.044,2.365)
 entrada(.432,2.156)
 // Los listones finos se agrupan de a ocho en el mismo lote de dibujo.
 function celosia(u,w){
  b(u,2.126,cara-.083,w,3.354,.193,acero)
  if(d.detalle)for(let j=0;j<8;j++){
   d.perfiles(u,.72+.409*j,cara+.048,w,.398,.067,8,true,plata)
  }
 }
 celosia(-5.652,.891)
 for(const [u,w] of [[2.051,1.047],[3.115,.979],[4.808,2.303],[7.704,.964]])celosia(u,w)
 for(const u of [1.516,2.608,3.626,6.029,7.151,8.217])b(u,2.174,cara+.057,.077,3.328,.146,inox)
 b(6.612,2.148,cara-.163,1.076,3.332,.16,humo)
 b(-4.396,4.582,cara+.059,2.254,.983,.116,cal)
 d.panel(-4.396,4.582,cara+.121,0,2.241,.966,'axis-47',placa)
 d.panel(-1.454,4.223,cara+.066,0,2.776,.377,'placa-axis-47',numero)
 for(const u of [-6.067,8.226]){
  const s=u<0?-1:1
  b(u,2.146,7.638,.123,3.315,2.664,acero)
  if(d.detalle)for(let j=0;j<64;j++)b(u+.093*s,.564+.051*j,7.63,.081,.025,2.657,plata)
 }
 // Jardineras blancas de los extremos y dos bandas de flor pequeña.
 function cipresAlto(u,v,h){
  b(u,.587,v,1.082,.314,.899,blanco)
  b(u,.748,v,.964,.026,.771,0x69543f)
  d.tronco(u,1.112,v,.077,.05,.866,0x72513a)
  for(let i=0;i<5;i++){
   const t=i/4,w=.497-.348*t*t
   d.esfera(u,.778+h*(.245+.635*t),v,w,h*(.211-.084*t),w*.791,i%2?cipres:ligustro)
   if(d.detalle)for(let j=0;j<7;j++){
    const ang=j*2.61+i
    d.mata(u+cos(ang)*w*.642,.831+h*(.146+t*.641),v+sin(ang)*w*.486,.721-.323*t,ang,j%2?cipres:ligustro)
   }
  }
 }
 cipresAlto(-5.472,9.551,3.373)
 cipresAlto(7.695,9.626,2.986)
 for(const u of [2.647,5.103]){
  b(u,.616,9.451,1.741,.321,.681,blanco)
  for(let k=-2;k<=2;k++){
   const x=u+k*.289
   d.esfera(x,.838,9.457,.263,.193,.277,ligustro)
   if(d.detalle)d.racimo(x,.977,9.579,.225,k*.865,k%2?0xf1c03c:0xb94731)
  }
 }
 b(.972,.255,9.774,14.871,.521,1.788,blanco)
 b(-7.995,.09,9.386,3.145,.569,2.606,cal)
 b(-8.722,-.225,12.174,4.886,1.153,7.926,arena)
 b(-.331,-.261,13.151,12.002,1.219,5.942,arena)
 b(8.515,.028,12.293,5.571,.647,8.131,marfil)
 // Bordillo escalonado hacia el andén. La placa se mantiene nivelada.
 for(let i=0;i<11;i++){
  const u=-10.087+i*2.006,desnivel=.603-u*.038
  for(let j=0;j<5;j++){
   const h=piso-(j+1)*desnivel/5
   b(u,h-.265,16.308+j*.393,2.006,.53,.399,marfil)
  }
 }
 b(10.904,1.109,1.336,.215,3.347,28.174,cal)
 b(-10.976,1.031,.638,.253,3.554,31.067,marfil)
 b(0,1.061,-15.186,22.15,3.218,.167,cal)
 b(2.314,.281,12.772,6.695,.206,3.813,verde)
 // Sardinel y líneas amarillas en el espacio al aire libre.
 b(-1.037,.389,12.681,.121,.108,4.115,amarillo)
 b(2.317,.395,14.792,6.795,.112,.098,amarillo)
 for(const v of [10.78,13.264,15.769])b(-3.527,piso+.015,v,4.852,.017,.069,amarillo)
 for(let j=0;j<16;j++){
  const u=j<9?-.838:-.382+(j-9)*.795,v=j<9?10.969+.421*j:14.431
  d.esfera(u,.508,v,.249,.152,.215,j%2?verde:ligustro)
  if(d.detalle)d.mata(u,.405,v,.406,j,hojas)
 }
 // Cubierta plana al costado, en la foto se ve un carro blanco debajo.
 b(8.476,3.326,12.644,5.469,.137,6.649,cal)
 for(const u of [5.858,10.841])for(const v of [9.528,12.603,15.697])
  d.tronco(u,1.826,v,.074,.071,2.984,blanco)
 if(d.detalle){
  for(let j=0;j<8;j++)b(8.462,3.211,9.571+.88*j,5.43,.117,.077,inox)
  for(const x of [6.068,7.269,8.474,9.681,10.887])b(x,3.242,12.665,.064,.103,6.572,blanco)
  d.estacionado(8.586,12.53,0,0xf6f8fa,piso+.024,true,1.024)
  d.arbol(4.979,.388,14.096,2.395,'palma')
 }
 d.orientar()
}
const [X,Z]=punto(-.989,22.468)
const rect=(u,v,w,h)=>[...punto(u,v),...punto(w,v),...punto(w,h),...punto(u,h)]
const campana=[-8.698,15.508,1.662,.975,-.12359,56.92]
function toma(vista,nombre,[u,v,h,dir,t,campo]){
 const [x,z]=punto(u,v)
 return {vista,nombre,origen:[-3946.7,-1082.9],ojo:[x,h,z],rumbo:dir-a,inclinacion:t,campo,encuadre:.691}
}
export const villa47Axis=[{
 id:'villa-axis',n:'Axis Security',dir:'Carrera 47 #102-38',
 fuente:'https://axis-security.com/',alcance:'Placa, entrada y jardín según foto de la sede · costados estimados y ocupación actual pendiente de verificación',
 x:X,z:Z,a:-a,elevacion:-.178,radio:124,alturaJuego:5.24,pisosJuego:1,
 // El límite del predio no es una segunda fachada. Dejar accesible el
 // tramo entre el antejardín y las puertas sin atravesar los cristales.
 pasoCubierto(X,Z,r=0){
  const u=(X-x)*cos(a)-(Z-z)*sin(a),v=(X-x)*sin(a)+(Z-z)*cos(a)
  return v>9.046+r&&Math.abs(u)<10.511-r
 },
 alto:3.54,solidos:[rect(7.501,10.529,9.68,14.583),rect(5.765,9.5,5.967,15.78),
  rect(-5.975,9.093,-4.891,10.044),rect(7.081,9.11,8.301,10.189),
  rect(-11.126,-15.29,-10.831,15.987),rect(10.784,-15.22,11.034,15.483)],
 altosSolidos:[1.642,.363,3.487,3.257,2.843,2.793],
 ocultar:[punto(-9.431,5.3),punto(1.446,3.177)],dibujar,
 perspectivas:[
  toma('entrada','Las dos puertas',campana),
  toma('frente','Placa sobre el andén',[.559,20.977,1.662,.04,-.173,46]),
  toma('jardin','Jardín y cubierta',[-2.347,16.724,2.305,.875,-.041,58])]
}]
