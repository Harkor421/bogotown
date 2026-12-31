// Villa Santos, calle 106 entre carreras 50 y 51B. Ver norte/VILLA.md.
// Los ejes proceden de los vértices de las huellas, en metros del mundo.
// X local avanza hacia la derecha de la fachada vista desde la calle.
import {cota} from './terreno.js'
const {sin,cos,atan2,hypot,PI}=Math
const frente=(x,z,X,Z)=>({x,z,a:atan2(z-Z,X-x)})
const calle=frente(-3999.4,-1507,-3969.2,-1569.2)
const salon=frente(-3911.6,-1555,-3926.9,-1564.8)
const tienda=frente(-3952.4,-1516.5,-3932.9,-1507.2)
const blanco=0xfaf6eb,yeso=0xe9e7dd,gris=0xb9bfc1,piedra=0xb5a89c,cafe=0x645755,
 noche=0x263448,marco=0x354551,plata=0x9caeb1,negro=0x263034,verde=0x437536,
 oleo=0x214b4c,azul=0x2f5768,acero=0x607885,oro=0xdda443,coral=0xb74d42,
 teja=0xa2513b,arena=0xd49a57,crema=0xf0e3cd,humo=0x42555d
const cristales=[azul,0x507682,0x496a77,0x416074,0x234455,0x5b7179]
function punto(p,u,v){
 return [p.x+cos(p.a)*u+sin(p.a)*v,p.z-sin(p.a)*u+cos(p.a)*v]
}
function vista(id,n,dir,x,z,[X,Z],elevacion,dibujar,ocultar,huella){
 return {id,n,dir,x,z,a:atan2(X-x,z-Z),elevacion,ocultar,huella,alto:huella?14.22:undefined,dibujar(d){
  try{dibujar(d)}finally{d.orientar()}
 }}
}
// Un paño puede seguir un chaflán. Todos los paños de un cuerpo comparten
// una cota para evitar que los marcos y las ventanas se escalonen con la vía.
function taller(d,p,x0,z0){
 const base=cota(...punto(p,x0,z0))
 let y0=0
 function eje(x=0,z=0,a=0){
  const [u,v]=punto(p,x,z)
  d.orientar(u,v,p.a+a)
  y0=base-cota(u,v)
 }
 eje()
 function nivel(x,z){return cota(...punto(p,x,z))-base}
 function callejero(x,z,fn){
  const [u,v]=punto(p,x,z)
  d.orientar(u,v,p.a)
  fn()
  eje()
 }
 function caja(x,y,z,w,h,f,c,a=0){d.caja(x,y+y0,z,w,h,f,a,c)}
 function muro(l,r,b,t,z,Z,c){caja((l+r)/2,(b+t)/2,(z+Z)/2,r-l,t-b,Z-z,c)}
 function tubo(x,y,z,X,Y,Z,r,c){d.viga(x,y+y0,z,X,Y+y0,Z,r,c)}
 function poste(x,z,y,h,r,c){d.tronco(x,y+y0+h/2,z,r,r,h,c)}
 function letra(x,y,z,t,w){d.aviso(x,z,0,t,y+y0,w)}
 function ventana(l,r,b,t,z,n,tono=azul,perfil=plata){
  const a=(r-l)/n
  muro(l,r,b,t,z-.28,z,perfil)
  if(!d.detalle){muro(l+.09,r-.09,b+.09,t-.09,z,z+.06,tono);return}
  for(let j=0;j<n;j++){
   const i=l+j*a
   muro(i+.05,i+a-.05,b+.07,t-.07,z-.01,z+.058,j%3===1?acero:tono)
  }
  muro(l,r,t-(t-b)*.28-.046,t-(t-b)*.28+.046,z+.029,z+.096,perfil)
 }
 function puerta(x,z,y=0,w=3.4){
  ventana(x-w/2,x+w/2,y,y+2.69,z,2,oleo,gris)
  if(d.detalle)for(const s of [-1,1])tubo(x+s*.17,y+.66,z+.15,x+s*.17,y+1.52,z+.15,.035,gris)
 }
 function maceta(x,z,y,r,c,flor){
  if(!d.detalle)return
  poste(x,z,y,r*1.23,r*.76,c)
  poste(x,z,y+r*.95,r*.36,r,c)
  poste(x,z,y+r*1.31,.07,r*.87,0x3f352c)
  for(let k=0;k<6;k++){
   const a=2.4*k,u=x+sin(a)*r*.42,v=z+cos(a)*r*.42
   d.esfera(u,y+y0+r*(1.84+k%2*.26),v,r*.69,r*.76,r*.66,k%2?verde:0x69943e)
   if(flor&&k%2)d.esfera(u,y+y0+r*2.48,v+.11,r*.26,r*.24,r*.26,flor)
  }
 }
 function techo(l,r,b,t,z,Z){
  muro(l,r,b,t,z,Z,gris)
  muro(l,r,t,t+.48,z,z+.21,blanco)
  muro(l,r,t,t+.48,Z-.21,Z,blanco)
  for(const x of [l+.1,r-.1])caja(x,t+.24,(z+Z)/2,.2,.48,Z-z,blanco)
 }
 return {eje,caja,muro,tubo,poste,letra,ventana,puerta,maceta,techo,nivel,callejero}
}

// Letras corpóreas oscuras sobre el plano blanco en chaflán.
// Los puntos son pares de enteros de una retícula de 6 por 8.
const trazos={
 G:['67581807011050616434'],R:['00085867655404','3460'],
 A:['003860','1454'],N:['00086068'],B:['00085867655404','5463615000'],
 O:['105061675818070110'],U:['080110506168'],L:['080060'],
 E:['68080060','0454'],V:['083068'],D:['00084866624000']
}
function relieve(tubo,x,y,z,texto,h){
 const k=h/8
 for(let i=0;i<texto.length;i++){
  const l=x+(i*8-texto.length*4+1)*k
  for(const trazo of trazos[texto[i]])for(let j=2;j<trazo.length;j+=2){
   tubo(l+trazo[j-2]*k,y+trazo[j-1]*k,z,l+trazo[j]*k,y+trazo[j+1]*k,z,k*.61,negro)
  }
 }
}

// Gran Boulevard. La fachada mide 69,14 m hasta el entrante previo al
// chaflán. El volumen del banco gira hacia la carrera en dos tramos.
const contornoGran=new Float32Array([
 -3956.5,-1584.7,-3962.4,-1587.3,-3965.1,-1594.2,-3970.3,-1597.2,
 -3977.2,-1599.3,-3975.4,-1602.4,-3987.4,-1608.1,-4028.9,-1519.8,
 -4014.3,-1512.8,-3999.4,-1507,-3969.2,-1569.2,-3968.7,-1573.8,-3960.2,-1576.7
])
function gran(d){
 const t=taller(d,calle,43,0)
 const {eje,muro,ventana,letra,techo,caja,poste,tubo,puerta,maceta,nivel,callejero}=t
 // Zócalo, dos alas con vitrinas y salón retranqueado.
 muro(-.63,69,-3.1,8.63,-32.34,-.59,yeso)
 techo(-.76,69.1,8.58,8.88,-32.45,-.48)
 muro(4,64.3,8.8,12.7,-30,-9.62,blanco)
 techo(3.8,64.55,12.64,12.94,-30.2,-9.45)
 for(const [l,r] of [[0,18.5],[43.4,69.1]]){
  const n=l===0?4:6
  muro(l,r,-1.6,8.72,-.66,-.35,blanco)
  ventana(l+.21,r-.21,.16,3.46,-.25,n*2,oleo)
  ventana(l+.16,r-.16,4.97,7.16,-.21,n*2,azul,marco)
  muro(l-.18,r+.15,3.46,4.88,-.44,.14,blanco)
  muro(l-.18,r+.15,7.17,8.93,-.46,.13,blanco)
  for(let j=0;j<=n;j++){
   const x=l+(r-l)*j/n
   caja(x,1.76,-.014,.34,4.06,.48,blanco)
   if(d.detalle&&j<n){
    const a=x+(r-l)/n*.5
    caja(a,3.12,.16,(r-l)/n-.31,.34,.26,j%3===1?coral:0x3e7363)
    caja(a,1.1,-.106,(r-l)/n-.64,.18,.12,gris)
   }
  }
 }
 // Pórtico alto central con bandas horizontales de piedra.
 muro(18.45,43.5,-2,13.06,-9.74,-.73,yeso)
 for(const x of [18.95,43.02])caja(x,6.2,-.25,1.04,14.26,1.48,blanco)
 ventana(19.42,42.53,8.64,11.33,-.6,8,humo,marco)
 muro(19.33,42.58,11.37,13.35,-.78,.41,blanco)
 muro(19.33,42.58,7.57,8.68,-.78,.41,blanco)
 ventana(19.42,42.53,.25,7.55,-.56,11,oleo,marco)
 for(const x of [23.1,38.9]){
  caja(x,3.71,-.085,6.92,7.7,.95,0x5a5552)
  if(d.detalle)for(let j=1;j<11;j++)caja(x,j*.68,.4,6.89,.042,.035,0x827873)
 }
 puerta(28.56,-.31,.22,3.9);puerta(33.41,-.31,.22,3.9)
 muro(30.55,31.45,0,5.99,-.5,.45,crema)
 muro(26.21,35.72,3.07,3.29,-.24,2.38,gris)
 for(const x of [26.45,35.45])poste(x,2.22,-.82,4.03,.092,marco)
 letra(31,8.1,.43,'GRAN BOULEVARD',6.05)
 // La galería continúa por detrás de la esquina achaflanada.
 muro(68.85,92.78,-2.35,9.68,-32.96,-7.01,blanco)
 muro(92.52,95.9,-2.35,8.71,-33.15,-20.29,yeso)
 muro(68.9,88.31,-2.35,9.68,-9.86,-1.99,blanco)
 muro(69,73.6,-2.35,9.62,-2.24,-1.57,yeso)
 muro(79.6,88.46,-2.38,10.2,-2.21,4.55,blanco)
 muro(71.05,86.33,9.6,13.56,-18.82,.46,blanco)
 techo(70.92,86.52,13.48,13.75,-19,.53)
 // Panel de esquina en el tramo (73.5,-1.6) → (79.8,4.8).
 const largo=hypot(6.3,6.4)
 eje(73.5,-1.6,-atan2(6.4,6.3))
 muro(0,largo,-2.2,10.27,-4.82,.04,blanco)
 ventana(.45,largo-.42,7.51,9.93,.08,3,humo,gris)
 if(d.detalle){
  relieve(tubo,4.48,4.81,.123,'GRAN',.77)
  relieve(tubo,4.48,3.78,.123,'BOULEVARD',.74)
 }
 for(let j=0;j<4;j++){
  const a=j*PI/2+.27,u=4.5+.47*cos(a),v=6.59+.47*sin(a)
  tubo(u,v,.046,u,v,.145,.515,[0x638d45,0x95bc47,0x359e84,0x27767d][j])
  maceta(1.11+2.15*j,1.12,.698,.705,oro)
 }
 muro(-.03,largo+.08,.19,.69,-.12,2.24,0xddd6c8)
 eje()
 ventana(79.88,88.42,7.57,9.95,4.62,3,humo,gris)
 ventana(79.88,88.42,4.51,6.4,4.62,3,acero,gris)
 ventana(79.88,88.42,.57,3.41,4.63,4,azul,marco)
 puerta(83.97,4.78,.55,2.71)
 muro(79.82,88.5,3.35,4.08,4.55,4.91,noche)
 letra(84.05,3.73,4.96,'BBVA',2.44)
 ventana(73.38,85.98,10.68,13.06,.52,4,acero)
 // Cara hacia 51B y cierre lateral del bloque del banco.
 eje(88.54,4.72,PI/2)
 for(const y of [.52,4.39,7.54])ventana(.17,6.55,y,y+2.05,.032,3,azul)
 eje(88.4,-1.8,atan2(5.4,5))
 muro(0,7.38,-2,9.62,-4.83,.04,blanco)
 for(const y of [.5,4.28,7.31])ventana(.33,6.84,y,y+1.94,.1,3,acero)
 eje(92.84,-7.17,PI/2)
 for(const y of [.5,4.28,7.31])ventana(.38,11.9,y,y+1.94,.16,5,acero)
 eje()
 // Vitrinas visibles desde la calle 107 y testero del hotel.
 eje(91.8,-33.04,PI)
 for(let i=0;i<4;i++)ventana(1+i*21,19+i*21,4.15,6.16,.18,6,humo)
 eje(-.66,-31.72,-PI/2)
 for(const y of [.23,4.32])ventana(.42,30.87,y,y+2.73,.06,10,azul)
 eje()
 if(!d.detalle)return
 // Bancas y pequeñas matas del atrio. El andén OSM queda en z≈11,6.
 for(const x of [12,22,40,58]){
  callejero(x,2.9,()=>d.arbol(0,0,5.3+(x%3)*.61,'palma'))
  maceta(x-1.4,2.7,nivel(x-1.4,2.7),.49,piedra,0xe35671)
 }
 for(const x of [20,41])callejero(x,2.51,()=>d.banca(0,0,0))
 // Escalones y acceso entre las dos puertas.
 for(let j=0;j<3;j++)muro(25.46,36.49,-.33,.246-.126*j,.02+j*.65,.67+j*.65,crema)
 for(let j=0;j<6;j++)muro(25.46-.49*j,25.95-.49*j,-.39,.237-.082*j,.03,1.92,piedra)
 peatona(d,t,33.22,2.73,nivel(33.22,2.73),0x2f8676,0x854a32,0x282122,0x925530)
 peatona(d,t,53.03,3.57,nivel(53.03,3.57),0xb15440,0xb46b49,negro,0x72553b)
 // Un par de conos de tránsito junto a las vitrinas de la esquina.
 for(let j=0;j<2;j++){
  const u=71.12+j*1.26,z=2.23,y=nivel(u,z)
  caja(u,y+.039,z,.42,.083,.42,negro)
  for(let k=0;k<5;k++)poste(u,z,y+.078+k*.139,.14,.18-k*.031,k%2?blanco:0xe1662d)
 }
 for(const x of [25.67,36.27]){
  poste(x,1.05,-.3,2.95,.046,marco)
  tubo(x,2.5,1.04,x,3.17,.03,.04,plata)
 }
 for(let j=0;j<3;j++){
  const x=46.71+j*2.44
  for(const a of [-1,1]){
   poste(x+a*.41,2.3,-.11,1.02,.038,plata)
   tubo(x+a*.41,.89,2.3,x+a*.28,1.02,2.3,.038,plata)
  }
  tubo(x-.28,1.02,2.3,x+.28,1.02,2.3,.038,plata)
 }
 // Demarcación de las bahías en el antejardín. El aparcamiento termina
 // antes de la franja peatonal, que cruza en z local 11,6.
 for(const [u,n] of [[1.61,5],[44.68,11]]){
  for(let j=0;j<=n;j++){
   const x=u+2.61*j
   for(let k=0;k<4;k++){
    const z=5.26+1.23*k
    caja(x,nivel(x,z)+.04,z,.097,.084,1.24,blanco)
   }
   if(j<n){
    const a=x+1.305
    caja(a,nivel(a,4.61)+.074,4.61,1.45,.168,.192,negro)
    for(const f of [-1,1])caja(a+.39*f,nivel(a,4.61)+.081,4.61,.216,.178,.196,oro)
   }
  }
 }
 for(const x of [7,54,58])caja(x,13.52,-16.8,3.21,1.17,2.02,gris)
}

// Ventanas de las dos torres. En las vistas lejanas cada vano queda
// reducido a un vidrio. Los marcos y las cortinas se dibujan de cerca.
function habitaciones(d,t,xs,b,n,paso,z,an=1.19){
 const {caja}=t
 for(let k=0;k<n;k++)for(let j=0;j<xs.length;j++){
  const u=xs[j],x=Array.isArray(u)?u[0]:u,w=Array.isArray(u)?u[1]:an
  const h=b+paso*(k+.5),s=(j*23+k*47)%37
  caja(x,h,z,w,1.96,.139,s%11===1?0xb29569:cristales[s%6])
  if(!d.detalle)continue
  caja(x,h-.44,z+.085,w,.058,.05,marco)
  if(w>1.68)caja(x,h,z+.083,.067,1.96,.049,marco)
  if(s%7===2)caja(x-.32*w,h+.28,z+.077,w*.34,1.28,.03,0xb7c4bb)
 }
}
function hotel106(d){
 const t=taller(d,calle,-20,8)
 const {eje,muro,caja,poste,puerta,ventana,techo,letra,maceta}=t
 // Carrera 50. El vidrio volado se sostiene en un fuste cilíndrico
 // de acabado metálico. El volumen naranja sube por el extremo opuesto.
 muro(-31.17,-9.27,-2.6,9.82,-31.12,7.52,yeso)
 muro(-29.34,-9.34,-2.45,7.34,7.39,9.49,blanco)
 ventana(-29.16,-12.65,.22,6.93,9.55,6,noche,gris)
 puerta(-20.81,9.73,.13,3.77)
 muro(-31.48,-9.14,7.01,7.43,-31.26,10.13,marco)
 muro(-31.42,-9.17,7.42,10.84,-31.16,10.05,acero)
 ventana(-31.42,-13.35,7.59,10.51,10.08,7,noche,marco)
 poste(-30.72,9.35,-.93,8.07,.51,plata)
 muro(-31.36,-9.21,10.84,42.48,-31.19,9.94,blanco)
 muro(-13.02,-9.01,4.81,43.65,6.14,10.18,0x9a5a3e)
 muro(-13.22,-9.03,2.51,4.88,7.1,9.82,cafe)
 ventana(-12.84,-9.36,.14,2.96,9.91,2,noche)
 for(let i=0;i<13;i++)caja(-11.05,5.4+i*3.12,10.28,4.04,.45,.27,gris)
 habitaciones(d,t,[-29.81,-27.64,-25.53,-23.4,-19.96,-16.04],10.98,10,3.12,9.984,1.13)
 for(const x of [-30.95,-21.53,-13.82])caja(x,26.66,9.99,.31,31.63,.26,yeso)
 // Testero largo a Carrera 50.
 eje(-31.36,-31.19,-PI/2)
 ventana(1.9,31.44,.81,5.51,-.12,11,humo,gris)
 ventana(.45,41.16,7.56,10.54,.14,15,noche,marco)
 const filas=[2.09,4.31,6.53,9.65,14.77,17.1,21.38,23.68,29.75,32.11,36.63,38.92]
 habitaciones(d,t,filas,10.98,10,3.12,.044,.97)
 muro(10.48,13.71,2.73,43.13,-.11,.39,teja)
 for(let i=0;i<12;i++)caja(12.09,6.3+3.12*i,.43,3.28,.33,.18,gris)
 muro(24.82,28.64,10.73,42.67,-.11,.12,crema)
 letra(26.71,8.91,.29,'GHL HOTEL',5.04)
 eje(-9.2,9.95,PI/2)
 habitaciones(d,t,[4.14,6.6,10.77,13.49,17.18,21.75,24.23,27.91,32.09,34.65,38.14],10.98,10,3.12,.247)
 for(let k=0;k<8;k++)caja(20.37,13.64+3.12*k,.19,38.52,.17,.15,gris)
 ventana(1,38.52,7.52,10.34,.28,14,humo)
 eje(-9.29,-31.19,PI)
 habitaciones(d,t,[2.58,5.21,8.71,12.73,16.96,19.83],10.98,10,3.12,.036)
 ventana(.46,21.64,7.53,10.17,.13,8,azul)
 eje()
 techo(-31.43,-9.21,42.41,42.78,-31.39,10.03)
 muro(-29.34,-11.44,42.71,45.75,-23.34,6.78,yeso)
 ventana(-28.13,-13.42,42.93,45.42,6.86,7,0x8e8464)
 muro(-24.27,-15.11,45.73,48.52,-20.24,-5.87,piedra)
 letra(-20.35,47.12,-5.83,'GHL',3.41)
 if(!d.detalle)return
 for(let i=0;i<5;i++)poste(-30.88,2.29+i*1.66,6.93,.09,.107,0xffe7a5)
 for(const x of [-28.26,-14.45])maceta(x,10.19,.088,.56,cafe,0xd77585)
 // Hilera de palmeras en el costado de la carrera.
 for(const z of [-25,-16,-7,1.1,8.18])t.callejero(-32.18,z,()=>d.arbol(0,0,6.89+.44*sin(z),'palma'))
}
function rotuloSky(d,dy){
 function nombre(g){
  g.fillStyle='#fffaf1'
  g.textBaseline='middle'
  g.textAlign='center'
  g.font='italic 800 85px system-ui'
  g.fillText('✳ SKY COLLECTION',512,45,992)
  g.font='600 29px system-ui'
  g.fillText('L I F E S T Y L E   H O T E L   &   S U I T E S',534,104,923)
 }
 for(const k of [-1,1])d.panel(32.665+5.694*k,49.412+dy,-75.12,k*PI/2,9.68,1.854,'sky-107',nombre)
}

// Dos referencias fotográficas del hotel de la 107, punto de vista
// reconstruido. El visitante sigue a pie en la entrada de la 107.
function camaraSky(vista,nombre,x,v,h,u,z,inclinacion,campo){
 const [X,Z]=punto(calle,x,v),[U,V]=punto(calle,u,z)
 return {vista,nombre,origen:punto(calle,39.63,-55.58),ojo:[X,h,Z],rumbo:atan2(U-X,Z-V),inclinacion,campo,encuadre:.367}
}
// Hotel de la 107. El vaso ocupa la esquina de la 51B y la hilera de
// Villa Castelo. El último piso cubierto forma una L alrededor del agua.
// Baldosa ondulada en el perímetro de la piscina de la 107.
// El período coincide con los extremos para que no se vean cortes.
function pisoOndas(T){
 const w=256,h=256,tex=new Uint8Array(w*h*4)
 let semilla=670036435
 const rand=()=>{
  semilla=(Math.imul(semilla,1664525)+1013904223)>>>0
  return (semilla>>>24)/255
 }
 for(let j=0;j<h;j++)for(let i=0;i<w;i++){
  const u=i/w,v=j/h,k=4*(i+w*j)
  const canto=sin(2*PI*(4*v+.245*sin(4*PI*u)))
  const verde=Math.max(0,Math.min(1,canto*7+.5))
  const junta=(j%64===0||i%64===0)?12:0
  const q=rand(),grano=(rand()-.5)*19+(q<.07?-32:q>.88?18:0)-junta
  const nube=4.2*cos(6*PI*u)*sin(2*PI*v)
  tex[k]=213-78*verde+grano+nube
  tex[k+1]=211-46*verde+grano+nube
  tex[k+2]=197-44*verde+grano+nube
  tex[k+3]=255
 }
 const map=new T.DataTexture(tex,w,h)
 map.colorSpace=T.SRGBColorSpace;map.needsUpdate=true
 map.wrapS=T.RepeatWrapping;map.wrapT=T.RepeatWrapping
 map.repeat.set(12.59/2.86,28.49/2.86)
 map.anisotropy=4;map.generateMipmaps=true
 map.magFilter=T.LinearFilter;map.minFilter=T.LinearMipmapLinearFilter
 const geometria=new T.PlaneGeometry(12.59,28.49).rotateX(-PI/2)
 return {geometria,map}
}
function terraza107(d,t){
 const {muro,caja,tubo,poste,ventana,techo,eje,maceta,nivel}=t
 const azulNoche=0x192c52,porcelana=0xf6e8ce,plomo=0x4b4f59
 const rosa=0xa9867e,grafito=0x25232a
 const piso=43.71
 muro(22.65,51.96,43.53,piso,-94.15,-55.34,blanco)
 muro(22.65,39.1,piso,47.14,-94.13,-55.3,blanco)
 muro(39.08,51.94,piso,47.14,-65.34,-55.3,yeso)
 techo(22.54,39.21,47.1,47.28,-94.24,-55.19)
 techo(39.19,52.03,47.1,47.28,-65.45,-55.19)
 ventana(26.66,36.17,44.04,46.58,-55.26,5,oleo)
 ventana(38.23,47.21,44.08,46.59,-55.24,5,humo)
 // Cuarto técnico, remate azul, pantalla oscura y tres depósitos.
 muro(27.08,38.25,47.24,50.61,-80.92,-69.29,rosa)
 muro(27.01,27.26,47.22,51.11,-80.99,-69.24,grafito)
 muro(38.09,38.32,47.22,51.11,-80.99,-69.24,grafito)
 muro(27.16,38.17,47.22,51.11,-69.48,-69.23,grafito)
 muro(27.16,38.17,47.22,51.11,-81.07,-80.85,gris)
 muro(24.23,26.66,45.69,48.58,-89.11,-84.02,0x7896a9)
 for(const [x,v] of [[29.61,-72.2],[32.811,-75.89],[35.61,-72.2]]){
  poste(x,v,50.45,1.23,1.036,blanco)
  poste(x,v,51.65,.115,1.044,gris)
  poste(x,v,51.75,.135,.321,negro)
 }
 // Bordes claros y canal exterior en el lado de la baranda.
 muro(41.64,51.78,piso-.016,piso+.172,-93.46,-72.22,azulNoche)
 muro(41.91,50.52,piso+.166,piso+.224,-93.16,-72.47,0x249cbe)
 for(const u of [41.825,50.603])caja(u,piso+.234,-82.792,.367,.152,21.32,porcelana)
 for(const v of [-93.312,-72.366])caja(46.214,piso+.234,v,8.59,.153,.315,porcelana)
 caja(51.21,piso+.168,-82.814,.766,.057,20.828,0x24638a)
 // Laterales del salón y ventanales retranqueados junto a las mesas.
 eje(39.1,-65.31,PI/2)
 ventana(.15,27.61,43.85,46.48,.033,13,0x64858b)
 eje(22.66,-94.11,-PI/2)
 ventana(1.61,9.8,44.05,46.33,.04,4,azul)
 ventana(13.02,21.98,44.05,46.33,.041,4,azul)
 ventana(24.34,35.81,44.05,46.33,.041,5,azul)
 eje(51.94,-55.27,PI/2)
 ventana(1.32,8.19,44.05,46.48,.041,4,azul)
 eje()
 muro(39.16,41.21,46.07,46.182,-88.74,-66.33,0xb65b38)
 muro(39.31,41.19,43.72,44.74,-75.28,-68.33,blanco)
 muro(39.28,41.31,44.7,44.845,-75.43,-68.19,negro)
 if(!d.detalle)return
 const dy=-nivel(0,0)
 d.losa(46.177,piso+.235+dy,-82.836,8.443,20.56,(g,w,h)=>{
  // Mosaico azul del vaso y peldaños en el extremo de las mesas.
  const tonos=['#0a8cab','#1eb3ce','#2abdd2','#238abf','#289cbf','#156897']
  const palidos=['#67d6e0','#52beda','#9fe4ed','#d5eff2','#bce0eb','#61c2db']
  for(let i=0;i<66;i++)for(let j=0;j<148;j++){
   const n=(7*i+3*j+i*j+Math.floor(i*j*.47))%6
   const escalon=j>98&&j<131&&i>15&&i<53
   g.fillStyle=(j>87&&!escalon||j>108&&j<121&&i>24&&i<45?palidos:tonos)[n]
   g.fillRect(i*w/66,j*h/148,w/66+1,h/148+1)
  }
 },true)
 // Un paño de vidrio continuo sobre postes finos, sin reborde opaco.
 d.cristalClaro(51.833,44.291+dy,-79.685,.072,1.14,28.497,0x648790)
 d.cristalClaro(45.5,44.292+dy,-94.002,12.71,1.14,.073,0x648790)
 for(let i=0;i<=14;i++)poste(51.84,-65.44-i*2.038,piso,1.157,.046,plomo)
 for(let i=0;i<6;i++)poste(39.375+i*2.068,-94,piso,1.159,.046,plomo)
 caja(51.835,44.887,-79.687,.073,.058,28.491,plomo)
 caja(45.513,44.887,-94.002,12.725,.058,.073,plomo)
 // Toldos naranjas en el salón abierto. Los tensores no invaden la piscina.
 for(let j=0;j<135;j++)caja(40.207,46.192,-66.36-j*.166,2.071,.065,.048,0xdd7949)
 for(let j=0;j<9;j++){
  const v=-66.35-j*2.79
  tubo(39.09,46.993,v,41.277,46.184,v,.046,plomo)
  caja(41.185,45.968,v,.112,.369,.099,plomo)
 }
 for(let j=0;j<5;j++){
  const v=-77.17-3.04*j
  caja(40.29,44.467,v,.644,.09,.706,0x887568)
  poste(40.29,v,43.71,.729,.057,plomo)
  for(const k of [-1,1]){
   caja(40.254,44.117,v+.706*k,.55,.101,.514,0x776257)
   caja(40.254,44.401,v+.928*k,.558,.61,.072,0x816b5f)
   for(const s of [-1,1])caja(40.253+.18*s,43.917,v+.707*k,.046,.414,.077,plomo)
  }
 }
 for(let j=0;j<16;j++){
  const v=-68.543-j*.422
  for(let k=0;k<3;k++)caja(41.207,43.928+k*.265,v,.019,.154,.279,0x87969d)
 }
 maceta(40.18,-92.01,piso,.474,0x95bfc2)
 maceta(48.24,-66.65,piso,.493,crema)
 for(let i=0;i<3;i++){
  const x=42.932+i*1.512
  caja(x,44.123,-69.41,1.019,.238,2.431,0x87786a)
  caja(x,44.297,-69.41,.943,.153,2.39,porcelana)
  caja(x,44.436,-68.579,.893,.208,.539,blanco)
 }
 // Pérgola pequeña del extremo de las mesas, visible desde arriba.
 // El canal azul continúa por fuera del borde de piedra.
 d.superficie(45.493,piso+.025+dy,-79.708,'Sky · piso de ondas',pisoOndas)
 const teca=0xbb8960,maderaOscura=0x754d33
 for(const x of [42.762,45.722]){
  for(const v of [-71.529,-67.876])caja(x,44.906,v,.121,2.36,.116,teca)
  caja(x,46.087,-69.72,.129,.163,4.146,maderaOscura)
 }
 for(let j=0;j<8;j++)caja(44.217,46.179,-67.823-.536*j,3.378,.126,.111,teca)
 for(const x of [48.873,51.389])for(const v of [-67.072,-69.474])
  caja(x,44.984,v,.137,2.523,.13,plomo)
 caja(50.099,46.255,-68.278,2.799,.176,2.821,blanco)
 for(let j=0;j<7;j++)caja(51.389,44.211+j*.258,-68.276,.105,.147,2.361,0x868682)
 caja(50.116,44.201,-68.189,2.496,.956,1.686,0xc3c3b7)
 for(let i=0;i<6;i++)maceta(51.247,-69.825-i*.409,piso,.179+i*.018,i%2?0xb4ad99:0x9f8469)
 // Hojas de los toldos plegadas bajo las varillas. Entre dos soportes
 // se conserva la caída de la lona que se aprecia desde la piscina.
 for(let j=0;j<40;j++){
  const z=-66.611-j*.558
  tubo(41.126,46.086,z+.274,41.126,45.936,z,.064,0xdc8649)
  tubo(41.126,45.936,z,41.126,46.086,z-.274,.064,0xef9655)
 }
 rotuloSky(d,dy)
}
function hotel107(d){
 const t=taller(d,calle,39.63,-55.58)
 const {eje,muro,caja,puerta,ventana,techo,letra,maceta}=t
 // Plataforma a ras de la calle 107 y volumen retranqueado del hotel.
 muro(20.75,58.04,-2.25,6.72,-100.77,-57.21,cafe)
 muro(22.17,52.46,6.69,8.44,-96.27,-55.68,cafe)
 techo(20.66,58.09,6.66,6.91,-100.94,-57.08)
 muro(22.21,51.47,-1.12,6.77,-57.42,-55.56,cafe)
 ventana(25.73,36.88,.17,5.49,-55.45,4,oleo,plata)
 puerta(31.28,-55.25,.06,4.62)
 ventana(38.01,49.87,.17,5.48,-55.45,4,oleo,plata)
 ventana(27.93,41.72,6.31,8.24,-55.52,6,0x397977)
 for(const x of [23.78,37.42,50.64])caja(x,2.5,-55.44,1.18,6.22,.46,cafe)
 // Marquesina blanca de canto muy marcado, franja luminosa retranqueada.
 muro(22.39,51.64,5.5,6.13,-55.99,-51.02,blanco)
 muro(22.39,51.64,5.68,6.77,-51.31,-50.92,blanco)
 muro(22.85,51.15,6.01,6.32,-50.96,-50.89,0xffd386)
 muro(51.15,51.66,3.96,6.77,-55.71,-50.92,blanco)
 muro(21.9,52.66,8.29,8.72,-61.03,-54.57,blanco)
 muro(22.66,51.94,8.72,43.59,-94.11,-55.27,yeso)
 muro(28.24,36.27,8.78,34.02,-55.48,-55.03,0x403b3c)
 ventana(45.73,47.43,8.82,42.98,-55.16,1,oleo,marco)
 for(let i=0;i<12;i++){
  const y=8.77+i*3.12
  for(const [l,r] of [[22.64,28.16],[36.34,51.95]])muro(l,r,y,y+.16,-55.38,-55.11,0x746d69)
  if(i<8&&d.detalle)for(let j=0;j<14;j++)caja(32.24,y+j*.223,-54.96,7.97,.066,.168,0x897e75)
  if(i>=8&&i<11){
   ventana(28.18,36.35,y+.502,y+2.639,-55.13,4,0x504d4f)
   ventana(38.13,45.39,y+.502,y+2.639,-55.13,3,0x525157)
  }
 }
 if(d.detalle)for(let j=1;j<8;j++)caja(28.27+j,21.31,-54.91,.039,25.19,.056,piedra)
 // Fachadas largas con dos baterías de cuatro habitaciones y núcleo liso.
 for(const [x,z,a] of [[51.94,-55.27,PI/2],[22.66,-94.11,-PI/2]]){
  eje(x,z,a)
  habitaciones(d,t,[3.05,6.89,10.71,14.42,24.43,28.14,31.98,35.84],8.89,11,3.12,.045,1.55)
  // La piscina sustituye el ventanal largo de la esquina oriental.
  for(let i=0;i<12;i++)caja(19.4,8.87+i*3.12,.12,38.86,.16,.15,0x908783)
  if(a<0){
   muro(17.21,21.64,8.74,43.58,-.14,.34,crema)
   if(d.detalle)for(let j=0;j<86;j++)caja(19.41,9.08+.399*j,.364,4.128,.087,.121,0xb9b6b2)
  }else{
   muro(17.77,20.87,8.74,43.58,-.14,.114,yeso)
   for(let i=0;i<11;i++)ventana(17.94,20.57,9.468+i*3.12,11.489+i*3.12,.143,2,humo)
  }
  const vuelo=a>0?6.21:1.99
  for(const y of [1.38,4.44])ventana(2.69,36.57,y,y+1.93,vuelo,13,humo,marco)
  for(let i=0;i<6;i++)caja(3.02+6.59*i,3.27,vuelo+.1,.36,7.15,.24,cafe)
 }
 // Testero hacia Villa Castelo. La ranura y los vanos altos se ven
 // en sentido inverso desde la calle 107.
 eje(51.94,-94.11,PI)
 for(let i=0;i<12;i++){
  const y=8.891+i*3.12
  caja(14.604,y,.053,29.261,.17,.138,0x887c76)
  if(i<8)continue
  ventana(3.118,9.677,y+.493,y+2.614,.051,3,humo)
  ventana(15.242,24.623,y+.493,y+2.614,.054,4,azul)
 }
 muro(11.41,14.29,8.76,44.36,-.057,.248,0x42535d)
 eje()
 terraza107(d,t)
 if(!d.detalle)return
 for(const x of [24,38.14,44.39,48.78]){
  maceta(x,-54.47,t.nivel(x,-54.47),.58,piedra,0xf0a275)
  caja(x,5.49,-52.01,.42,.06,.18,0xffe5ab)
 }
 for(const x of [24.27,46.18,54.93])d.arbol(x,-48.71,6.67+.4*cos(x),'palma')
}

// Motocicletas estacionadas en el retranqueo de Aqualina. El eje de
// cada rueda atraviesa la llanta en la dirección local Z.
function moto(d,t,x,z,y,color){
 const {caja,poste,tubo}=t
 for(const u of [x-.63,x+.64]){
  for(let j=0;j<10;j++){
   const a=j*PI/5,b=a+PI/5
   tubo(u+.26*cos(a),y+.3+.26*sin(a),z,u+.26*cos(b),y+.3+.26*sin(b),z,.056,negro)
   if(!(j%2))tubo(u,y+.3,z,u+.23*cos(a),y+.3+.23*sin(a),z,.015,gris)
  }
  tubo(u,y+.3,z-.11,u,y+.3,z+.11,.073,plata)
 }
 tubo(x-.63,y+.31,z,x+.19,y+.47,z,.075,marco)
 caja(x-.036,y+.49,z,.41,.38,.35,humo)
 caja(x-.43,y+.78,z,.91,.14,.4,negro)
 caja(x+.16,y+.77,z,.43,.36,.41,color)
 caja(x-.47,y+.39,z+.18,.66,.09,.14,gris)
 caja(x-.78,y+.66,z,.14,.117,.316,coral)
 for(const v of [-.11,.11])tubo(x+.64,y+.31,z+v,x+.36,y+1.05,z+v,.031,gris)
 tubo(x+.358,y+1.05,z-.38,x+.358,y+1.05,z+.38,.029,negro)
 tubo(x+.38,y+.9,z,x+.57,y+.95,z,.133,0xffebbe)
 poste(x+.34,z+.35,y+1.04,.24,.016,gris)
 caja(x+.34,y+1.28,z+.35,.052,.102,.16,negro)
}
// Figuras incidentales a escala. Cada postura comparte un punto de apoyo.
function peatona(d,t,x,z,y,camisa,piel,pelo,bolso){
 const {caja,tubo}=t
 for(const s of [-1,1]){
  const u=x+s*.102
  tubo(u,y+.87,z,u+s*.073,y+.085,z+s*.14,.081,marco)
  caja(u+s*.073,y+.062,z+s*.14+.059,.155,.12,.253,piedra)
  tubo(x+s*.208,y+1.33,z,x+s*.274,y+1.082,z,.069,camisa)
  tubo(x+s*.274,y+1.082,z,x+s*.281,y+.893,z-s*.132,.052,piel)
 }
 tubo(x,y+.879,z,x,y+1.273,z,.228,camisa)
 tubo(x,y+1.337,z,x,y+1.627,z,.092,piel)
 tubo(x,y+1.49,z,x,y+1.633,z,.142,piel)
 tubo(x,y+1.619,z-.013,x,y+1.714,z-.013,.157,pelo)
 tubo(x-.184,y+1.395,z+.054,x+.288,y+.859,z+.148,.021,bolso)
 caja(x+.268,y+.852,z+.164,.24,.293,.14,bolso)
}
function marcaPlaza(g){
 g.fillStyle='#f4efe4';g.fillRect(0,0,1024,128)
 g.strokeStyle='#56555b';g.lineWidth=7
 for(const y of [42,91]){
  g.beginPath();g.moveTo(32,y)
  g.bezierCurveTo(127,y-61,183,y+62,279,y)
  g.bezierCurveTo(375,y-61,430,y+62,501,y);g.stroke()
 }
 g.fillStyle='#41424b';g.textAlign='end';g.textBaseline='middle'
 g.font='bold 78px Georgia';g.fillText('AQUALINA',992,39,471)
 g.font='bold 55px Georgia';g.fillText('PLAZA',992,98,276)
}
function continental(g){
 g.fillStyle='#213963';g.fillRect(0,0,1024,128)
 g.fillStyle='#f3f4ec';g.textAlign='center';g.textBaseline='middle'
 g.font='bold 68px Arial';g.fillText('CONTINENTAL',520,69,915)
}
function aqualina(d){
 const t=taller(d,salon,9.1,.1)
 const {eje,muro,caja,ventana,puerta,letra,poste,techo,maceta}=t
 // Dos cuerpos a distinto fondo. Los escaparates altos quedan en sombra
 // bajo el dintel. Se conserva el entrante entre las dos plantas OSM.
 muro(-12.62,1.5,-2.31,7.94,-20.31,-6.42,crema)
 techo(-12.69,1.58,7.92,8.21,-20.39,-6.37)
 for(let i=0;i<3;i++){
  const l=-12.38+i*4.56
  ventana(l,l+4.32,.19,3.32,-6.26,3,azul)
  ventana(l,l+4.32,4.36,7.29,-6.26,3,azul)
 }
 muro(-12.74,1.64,3.36,4.18,-6.41,-5.83,blanco)
 muro(-12.74,1.64,7.29,8.31,-6.43,-5.91,blanco)
 muro(3.61,15.87,-2.29,8.51,-21.88,-2.73,yeso)
 muro(.038,4.02,-2.29,8.51,-4.83,-2.71,yeso)
 muro(.04,18.12,-1,.22,-3.42,-.09,piedra)
 muro(-.12,11.85,3.61,4.11,-3.44,.11,blanco)
 muro(11.83,18.22,3.61,4.11,-3.44,-2.18,blanco)
 muro(11.82,18.22,3.61,4.11,-.23,.11,blanco)
 muro(16.64,18.22,3.61,4.11,-2.22,-.207,blanco)
 muro(-.12,18.22,7.46,8.97,-3.78,.092,crema)
 techo(-.12,18.24,8.96,9.11,-5.16,.13)
 techo(3.56,18.18,8.51,8.71,-21.96,-5)
 // Galería abierta, pilares blancos, antepechos de vidrio y pasamanos.
 for(const u of [.24,6.18,12.08])caja(u,3.92,-.41,.46,7.87,.77,blanco)
 for(let j=0;j<3;j++){
  const l=.43+j*5.89
  const w=j===2?3.72:5.81
  ventana(l,l+w,.26,3.29,-2.62,4,oleo)
  if(j<2)puerta(l+w/2,-2.48,.22,2.15)
  ventana(l,l+w,4.12,7.14,-2.62,4,cristales[(j+2)%6])
  caja(l+w/2,3.32,-2.18,w,.46,1.15,[verde,0x277576,coral][j])
  caja(l+w/2,7.09,-2.13,w,.49,1.23,0x213963)
  for(let k=0;k<4;k++)caja(l+(k+.5)*1.43,4.54,-.147,1.386,.82,.069,0x879e9f)
  caja(l+2.87,5,-.143,5.74,.071,.094,gris)
 }
 function placa(u,y,v,w,h,n,fn,origen=0){
  d.panel(u,y-t.nivel(origen,0),v,0,w,h,n,fn)
 }
 placa(14.32,8.216,.123,6.805,1.167,'olas-plaza',marcaPlaza)
 placa(13.84,7.093,-1.493,3.933,.417,'continental-plaza',continental)
 if(d.detalle){
  // Bajada lateral y jardinera del acceso.
  for(let j=0;j<6;j++)caja(-1.65,.13*j-.32,-1.16-j*.4,3.25,.86,.44,piedra)
  for(let j=0;j<=3;j++)poste(-3.21,-1.02-j*.77,.16*j,1.08,.036,plata)
  t.tubo(-3.21,1.1,-1.02,-3.21,1.58,-3.33,.043,plata)
  maceta(1.27,-.77,.24,.42,gris,coral)
  maceta(10.73,-.93,.24,.42,gris,coral)
  peatona(d,t,12.94,.49,t.nivel(12.94,.49),0xe4a943,0xb36d48,negro,cafe)
  peatona(d,t,14.11,.65,t.nivel(14.11,.65),0x467e94,0x97583a,0x543828,arena)
 }
 eje(18.12,0,PI/2)
 // El vuelo continúa por la 106. Se ve el vidrio retrocedido detrás
 // del antepecho y la banda azul da la vuelta a la esquina.
 muro(2.73,21.9,-1.08,8.44,-2.57,-2.182,yeso)
 muro(18.686,21.89,-1.09,8.73,-2.341,.083,blanco)
 for(let i=0;i<3;i++){
  const l=2.668+i*5.329
  ventana(l,l+5.275,.22,3.41,-2.122,4,oleo)
  ventana(l,l+5.275,4.12,7.24,-2.122,4,azul)
  puerta(l+3.59,-1.939,.22,2.52)
  caja(l+2.627,3.32,-1.982,5.292,.47,.593,i===2?coral:0x2c664a)
  caja(l+2.627,7.09,-1.952,5.312,.49,.884,0x213963)
  if(i!==2)placa(l+2.665,7.094,-1.473,4.126,.409,'continental-plaza',continental,18.12)
  for(let k=0;k<4;k++)caja(i*6.13+(k+.5)*1.527,4.54,-.059,1.482,.841,.068,0x879e9f)
 }
 for(const x of [3.64,9.087,14.407])caja(x,1.796,-1.711,.53,3.66,.712,blanco)
 caja(9.167,5.013,-.064,18.303,.067,.108,plata)
 muro(2.18,21.95,3.61,4.11,-2.871,.117,blanco)
 muro(.12,2.19,3.61,4.11,-1.479,.117,blanco)
 muro(.088,21.95,7.457,8.97,-3.353,.095,crema)
 placa(3.581,8.212,.125,6.724,1.167,'olas-plaza',marcaPlaza,18.12)
 if(d.detalle){
  // Tramo de escalera que se ve detrás de la placa. Salva la altura de
  // la primera losa, con la parte superior y la barandilla aproximadas.
  for(let i=0;i<20;i++)caja(1.17,.26+i*.196,-.697-i*.282,1.786,.246,.297,piedra)
  for(const x of [.272,2.066]){
   t.tubo(x,1.278,-.675,x,5.02,-6.027,.042,plata)
   for(let j=0;j<5;j++)poste(x,-.692-1.395*j,.276+.956*j,1.084,.041,plata)
  }
  for(const [u,v,color] of [[2.362,1.031,0x84322c],[5.352,.994,humo],[8.381,1.136,coral]])
   moto(d,t,u,v,t.nivel(18.12+v,-u),color)
  letra(2.09,3.872,.154,'50-102',1.533)
  letra(5.893,3.327,-1.652,'Heel',2.048)
  letra(11.969,3.33,-1.648,'Cruz Verde',2.789)
 }
 eje(-12.63,-20.31,-PI/2)
 for(const y of [.18,4.27])ventana(.36,13.46,y,y+2.74,.01,8,humo)
 // El hastial a la calle 106 aparece sobre el cerramiento en dos tomas.
 // El escaparate hacia la 50 sigue siendo una interpretación de la planta.
 const a=taller(d,tienda,9,.1),y=-a.nivel(0,0)
 a.muro(.48,20.97,-1.57,4.69,-29.76,-.19,yeso)
 a.ventana(.79,20.66,.19,3.76,-.15,11,humo,marco)
 a.puerta(12.62,-.013,.18,3.22)
 a.muro(.47,21.13,3.54,4.72,-.36,.24,0xe86427)
 a.muro(.48,21.12,3.47,3.72,-.26,.32,0xf7ae21)
 a.letra(5.21,4.23,.27,'ara',2.51)
 d.tejado(10.692,4.637+y,-14.95,21.14,2.031,30.16,0x777d88,true)
 d.tejado(.221,4.616+y,-14.95,.369,1.876,29.714,0xbc6146,true)
 for(const s of [-1,1]){
  const v=-14.95+s*14.93
  a.tubo(-.01,6.646,-14.95,-.01,4.621,v,.246,0xafb0b7)
  a.tubo(.237,6.71,-14.95,.237,4.66,v,.094,0xcbd3d8)
  a.caja(10.762,4.681,v,21.177,.252,.23,plata)
 }
 a.eje(.48,-29.74,-PI/2)
 const ladrillo=0xb95f42
 a.muro(.035,29.61,-.84,4.651,.003,.459,ladrillo)
 // Rejillas altas a ambos lados de un paño central color terracota.
 for(const s of [-1,1])for(let i=0;i<6;i++){
  const x=14.794+s*(3.604+i*1.828),alto=2.21-i*.226
  a.caja(x,3.654+alto/2,.527,1.742,alto,.139,0x47505a)
  if(d.detalle)for(let k=0;k<8;k++)
   a.caja(x,3.663+(k+.5)*alto/8,.611,1.746,.045,.077,0x83868b)
 }
 for(let i=0;i<6;i++){
  const x=2.618+i*4.885
  a.caja(x,1.172,.544,4.533,2.813,.188,0x5c5152)
  for(let k=0;k<5;k++)a.caja(x,.21+k*.567,.685,4.566,.118,.162,yeso)
  for(let k=-4;k<=4;k++)a.caja(x+.502*k,1.26,.708,.123,2.617,.152,yeso)
 }
 for(let i=0;i<7;i++)a.caja(.153+i*4.886,1.03,.536,.434,3.764,.667,blanco)
 a.caja(14.795,2.882,.63,29.73,.296,.467,ladrillo)
}
function desdeAcera([x,z],h){return {origen:[x,z],ojo:[x,h,z]}}
export const villaSantos=[
 vista('gran-boulevard','Gran Boulevard','Calle 106 con carrera 51B',...punto(calle,52.3,31.66),punto(calle,73,1),-.18,gran,[],contornoGran),
 vista('ghl-barranquilla','GHL Hotel Barranquilla','Calle 106 #50-11',...punto(calle,-43.7,32.84),punto(calle,-19,8),-.459,hotel106,[[-4017.7,-1493.7]]),
 {...vista('ghl-collection','Sky Collection · antes GHL Collection','Calle 107 #50-69',...punto(calle,11.91,-34.82),punto(calle,37,-55.57),-.455,hotel107,[[-4052.5,-1576.6]]),
  radio:220,perspectivas:[camaraSky('terraza','Piscina de Sky Collection',48.62,-70.843,45.357,45.006,-84.49,.14,68),
   camaraSky('azotea','Desde la carrera 50',-8.61,-118.38,69.417,37.34,-75.766,.457,49),
   camaraSky('piscina','Piscina y pérgola',74.72,-49.34,63.01,44.51,-80.99,.399,32)]},
 {...vista('aqualina-plaza','Aqualina Plaza','Carrera 51B con calle 106',...punto(salon,-5.66,9.73),punto(salon,9.73,0),-.175,aqualina,[[-3925.4,-1550.3],[-3914.2,-1540.9],[-3935.9,-1525.4]]),
  radio:143,perspectivas:[
   {vista:'cruce',nombre:'La 106 y Torres de Galicia',origen:punto(salon,9.1,.1),
    ojo:[-3931.224,5.104,-1596.352],rumbo:2.884805,inclinacion:-.114,campo:47.9083,encuadre:.567},
   {vista:'galeria',nombre:'Los locales de la 106',...desdeAcera(punto(salon,24.825,-1.59),1.68),
    rumbo:2.68,inclinacion:-.275,campo:83,encuadre:.563},
   {vista:'hastial',nombre:'El hastial de la 106',...desdeAcera(punto(tienda,-18.44,-21.77),1.75),
    rumbo:PI/2-tienda.a+atan2(6.82,18.44),inclinacion:-.114,campo:43,encuadre:.486}
  ]}
]
