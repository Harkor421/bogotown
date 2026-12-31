// Pabellones del lado de la carrera 53 y la calle 86.
// Las fotos permiten recrear el tipo de patio. La asignación exacta
// de las gradas y del pabellón de teja sigue abierta en rioBiffiSur.md.
import {cota} from './terreno.js'
const {sin,cos,hypot,abs,PI,atan2}=Math
const cal=0xf2ede2,crema=0xe4dbc8,tierra=0xa55744,rojo=0xad4e3c,loseta=0xb46c53,
      piedra=0xb6af9e,pardo=0x8c6e55,marco=0x67625a,sombra=0x384645,cristal=0x647c83
const enlace='https://losmejorescolegios.com/co/colegio/colegio-biffi-la-salle-school/'
const plantas=[
 [-1932,-1017.5,-.686,6,0,23.82,696672680],
 [-1877.3,-952.9,-.475,6,0,15.36,696672681],
 [-1884.9,-973.5,-.475,7.42,2,48,696672682],
 [-1900.6,-1073.9,-.434,6,0,9,696672683],
 [-1891.1,-1075.4,-.434,3.12,1,6.83,696672684],
 [-1938.3,-997.5,.6165,4.86,1,10.15,743457538],
 [-1928.4,-962.2,-.166,3.12,1,8.52,24486]
]
function mundo(i,u,v){
 const [x,z,A]=plantas[i]
 return [x+u*cos(A)+v*sin(A),z-u*sin(A)+v*cos(A)]
}
function local(i,x,z){
 const [a,b,A]=plantas[i]
 return [(x-a)*cos(A)-(z-b)*sin(A),(x-a)*sin(A)+(z-b)*cos(A)]
}
function corredor(x,z,r){
 const [u,v]=local(2,x,z)
 if(v+r>=-3.171||v+r< -5.69||abs(u)+r>=23.62)return false
 return abs(u-(Math.round(u/5.264-.5)+.5)*5.264)>r+.169||abs(v+4.896)>r+.17
}
function galeria(d,b){
 // Planta de 48 m. Se mantiene ciega la unión con el ala perpendicular.
 b(.004,2.941,1.151,47.906,8.119,8.028,cal)
 b(.004,3.636,-.041,47.906,.269,10.413,crema)
 b(.004,7.133,-.041,47.97,.391,10.436,crema)
 b(.004,7.371,-.041,47.99,.098,10.448,piedra)
 b(0,7.211,-5.322,47.976,.101,.213,tierra)
 b(0,3.814,-5.156,47.902,.136,.166,tierra)
 b(0,4.798,-5.173,47.902,.087,.144,tierra)
 for(let j=0;j<=9;j++){
  const x=(j-4.5)*5.264
  b(x,3.028,-4.896,.338,8.068,.334,cal)
  if(j===9)continue
  const m=x+2.632
  for(const y of [0,3.546]){
   b(m,y+.253,-2.937,5.26,.863,.129,crema)
   b(m,y+1.813,-2.933,5.26,.121,.111,tierra)
   b(m,y+2.917,-2.945,5.265,.511,.142,pardo)
   const puerta=j%2?m-1.628:m+1.628
   b(puerta,y+1.255,-3.026,1.284,2.851,.163,marco)
   b(puerta,y+1.194,-3.117,1.116,2.648,.043,0x4b382a)
   if(d.detalle){
    d.perfiles(m,y+2.923,-3.032,5.185,.531,.067,22,false,crema)
    b(puerta+.404,y+1.356,-3.175,.086,.131,.066,piedra)
    b(m,y+1.151,-2.997,3.452,1.179,.053,cal)
   }
   if(j<6){
    b(m,1.744+y,5.216,4.554,1.665,.128,cristal)
    b(m,.862+y,5.285,4.69,.12,.274,cal)
    d.perfiles(m,1.747+y,5.316,4.488,1.66,.039,5,false,crema)
   }
  }
  b(m,4.252,-5.114,5.12,.81,.131,cal)
  b(m,4.16,-5.201,5.154,.053,.113,rojo)
  if(d.detalle){
   d.perfiles(m,3.27,-5.307,5.23,.391,.092,22,false,crema)
   if(j%3===1)d.perfiles(m,4.373,-5.21,5.062,.372,.047,3,true,marco)
   b(x,4.314,-5.218,.085,.944,.073,rojo)
   b(m,3.464,-4.077,.823,.052,.229,0xfdf7e8)
  }
 }
 for(const s of [-1,1]){
  b(s*23.71,4.299,-4.076,.104,.98,2.297,crema)
  b(s*23.71,4.807,-4.076,.137,.094,2.316,tierra)
  for(const h of [1.68,5.289]){
   b(s*23.973,h,.44,.128,1.63,4.337,cristal)
   if(d.detalle)for(let j=-2;j<=2;j++)b(s*24.056,h,.44+j*1.031,.073,1.649,.074,cal)
  }
 }
}
function patio(d){
 const i=2,[X,Z,A]=plantas[i],b=(x,y,z,w,h,f,c)=>d.caja(x,y,z,w,h,f,0,c)
 // El patio escalonado se ajusta al vacío entre la 682 y la 034.
 // Se rebaja la primera fila hacia el suelo. Se dejan abiertos los extremos.
 d.orientar(X,Z,A)
 const cx=-5.292,cz=-7.54
 const suelo=cota(...mundo(2,cx,-21))-cota(X,Z)
 d.adoquin(cx,-14,25.76,17.07,loseta)
 for(let i=0;i<5;i++){
  const R=13.568+i*.52,H=suelo+.268+i*.209
  const n=d.detalle?27:17,da=1.861/n
  for(let j=0;j<n;j++){
   const a=-.9305+da*(j+.5)
   d.caja(cx+sin(a)*R,(H-1.192)*.5,cz-cos(a)*R,R*da+.069,H+1.192,.561,-a,0xb6a285,'lavado')
  }
 }
 // Jardineras de ladrillo y asta junto a la pared de la galería.
 for(const [u,v,l] of [[-11.42,-11.725,5.721],[1.075,-11.273,4.721]]){
  b(u,.116,v,l,1.287,2.074,tierra)
  b(u,.765,v,l+.161,.131,2.263,crema)
  b(u,.851,v,l-.246,.072,1.786,0x766548)
  if(d.detalle)for(let k=0;k<6;k++)b(u,.079+k*.109,v-1.051,l,.011,.028,0xd08b6d)
  d.arbol(u,v,7.671,'copa')
 }
 for(let j=-1;j<=1;j++){
  const u=cx+j*1.043
  d.tronco(u,2.514,-8.966,.039,.039,5.774,cal)
  b(u,.004,-8.966,.495,.763,.498,piedra)
  // Banderas del patio de las fotos. Paños verticales plegados.
  const colores=[[0xb22622,0xfdc039,0xc4332e],[0xf4c335,0x2e5798,0xbe3128],[0x304d96,0xeaeae7,0xc43936]][j+1]
  for(let k=0;k<3;k++){
   const h=3.816-k*.926
   const a=u-.104-k*.052
   d.caja(a,h+.936,-8.968,.258,.938,.114,.273,colores[k])
   if(d.detalle)d.caja(a-.131,h+.939,-9.036,.141,.953,.079,-.39,colores[k])
  }
 }
 d.orientar()
}

const postes=Array.from({length:8},(_,k)=>{
 const a=(k+.5)*PI/4
 return [4.361*sin(a),4.889*cos(a)]
})
function tejado(T,detalle){
 // Teja roja y faldones radiales. La cara inferior se ve desde el patio.
 const xyz=[],rgb=[],teja=new T.Color()
 function cara(a,b,c,t){
  xyz.push(...a,...b,...c)
  teja.setHex(t)
  for(let j=0;j<3;j++)rgb.push(teja.r,teja.g,teja.b)
 }
 for(let k=0;k<8;k++){
  const n=detalle?20:1
  const [u,v]=postes[k],[x,z]=postes[(k+1)%8]
  const p=j=>[1.196*(u+(x-u)*j/n),3.244+(detalle&&j%2?.043:0),1.195*(v+(z-v)*j/n)]
  const fin=[0,4.86,0]
  for(let j=0;j<n;j++){
   const a=p(j),b=p(j+1)
   cara(a,b,fin,[0xb95b37,0xc46c49,0xd37b53,0xbd6042][(j+k)%4])
   cara(b,a,fin,0x85533f)
  }
 }
 const geometria=new T.BufferGeometry()
 geometria.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
 geometria.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
 geometria.computeVertexNormals()
 return {geometria,coloresPropios:true}
}
function quiosco(d){
 d.tronco(0,-.188,0,4.94,4.94,.816,tierra)
 d.tronco(0,.226,0,4.856,4.856,.057,0xbe6748)
 d.tronco(0,3.169,0,.417,.417,.631,pardo)
 for(let i=0;i<8;i++){
  const [u,v]=postes[i],[x,z]=postes[(i+1)%8]
  const a=atan2(v-z,x-u),w=hypot(x-u,z-v),m=.5*(u+x),l=.5*(v+z)
  d.tronco(u,1.275,v,.153,.153,3.558,cal)
  d.caja(1.179*m,3.071,1.176*l,1.202*w,.39,.249,a,cal)
  d.viga(u*1.196,3.257,v*1.195,0,4.844,0,.084,tierra)
  d.caja(m,2.866,l,w+.015,.254,.166,a,0x784d37)
  if(i===0||i===2||i===4||i===6){
   d.caja(m,.279,l,w-.207,.552,.457,a,tierra,'lajas')
   d.caja(m,.591,l,w-.123,.134,.548,a,piedra)
  }
  if(d.detalle){
   d.tronco(u,.241,v,.211,.211,.112,piedra)
   d.tronco(u,2.789,v,.194,.194,.232,crema)
   d.viga(m*1.162,3.181,l*1.166,0,4.701,0,.053,pardo)
  }
 }
 d.superficie(0,0,0,'Teja roja del patio · 538',T=>tejado(T,d.detalle))
}
function abierto(x,z,r){
 const [u,v]=local(5,x,z)
 for(let i=0;i<8;i++){
  const [a,b]=postes[i]
  if(hypot(a-u,b-v)<.162+r)return false
  if(i%2===0){
   const [c,e]=postes[i+1]
   const t=Math.min(1,Math.max(0,((u-a)*(c-a)+(v-b)*(e-b))/((c-a)**2+(e-b)**2)))
   if(hypot(u-a-(c-a)*t,v-b-(e-b)*t)<.276+r)return false
  }
 }
 return true
}
function dibujar(d,i){
 const [x,z,A,h]=plantas[i]
 d.orientar(x,z,A)
 const b=(u,y,v,w,a,l,t,m)=>d.caja(u,y,v,w,a,l,0,t,m)
 function cuerpo(u,v,w,l,color){
  b(u,(h-1.344)*.5,v,w,h+.874,l,color)
  b(u,-.167,v,w+.043,1.422,l+.038,0xbeae9e,'lavado')
  b(u,h-.172,v,w+.068,.152,l+.068,cal)
  b(u,h-.048,v,w+.031,.096,l+.029,piedra)
 }
 function banda(x,y,z,w,s=1){
  b(x,y,z+.044*s,w,1.617,.12,marco)
  b(x,y,z+.119*s,w-.1,1.511,.041,cristal)
  b(x,y-.833,z+.128*s,w+.09,.116,.311,cal)
  if(d.detalle){
   d.perfiles(x,y,z+.169*s,w-.102,1.502,.051,5,false,cal)
   b(x,y+.218,z+.181*s,w-.047,.059,.079,crema)
   b(x,y+.934,z+.094*s,w+.241,.093,.252,tierra)
  }
 }
 function lado(x,y,z,a,s){
  b(x+.044*s,y,z,.128,1.641,a,marco)
  b(x+.12*s,y,z,.061,1.51,a-.14,cristal)
  if(d.detalle){
   for(let j=-1;j<=1;j++)b(x+.167*s,y,z+j*a*.243,.073,1.558,.06,cal)
   b(x+.114*s,y-.848,z,.331,.121,a+.026,crema)
  }
 }
 function puerta(x,z,w,s=1){
  b(x,1.269,z+.078*s,w,3.099,.182,marco)
  for(const k of [-1,1]){
   const u=x+w*k/4
   b(u,1.225,z+.186*s,w*.5-.093,2.927,.094,0x69503d)
   b(u,2.088,z+.239*s,w*.5-.318,.863,.039,sombra)
   if(d.detalle)b(x+k*.094,1.354,z+.31*s,.056,.486,.051,piedra)
  }
 }
 if(i===0){
  cuerpo(-.031,.056,23.704,17.994,crema)
  puerta(4.241,9.053,2.27)
  b(4.237,3.127,9.687,4.19,.207,1.546,cal)
  for(const u of [-9.303,-4.826,-.393,4.231,8.931]){
   if(u!==4.231)banda(u,1.801,9.053,3.265)
   banda(u,4.523,9.053,3.244)
   for(const y of [1.861,4.572])banda(u,y,-8.941,3.422,-1)
  }
  for(const s of [-1,1]){
   const x=-.031+s*11.852
   b(x,3.084,.087,.219,.211,17.928,tierra)
   for(const z of [-6.578,-2.145,2.307,6.508])for(const y of [1.891,4.521])lado(x,y,z,2.992,s)
  }
  b(-.031,3.052,9.143,23.719,.178,.226,tierra)
 }else if(i===1){
  cuerpo(.027,.051,15.274,19.124,cal)
  puerta(-.074,9.613,2.072)
  for(const s of [-1,1]){
   for(const u of [2.659,5.827])for(const y of [1.811,4.47])banda(u*s,y,9.613,2.393)
   const x=.027+s*7.637
   for(const z of [-6.912,-2.114,2.582,7.124])for(const y of [1.803,4.483])lado(x,y,z,3.387,s)
   b(x+s*.066,3.01,.055,.166,.125,19.073,tierra)
  }
  b(-.05,3.134,10.108,4.821,.309,1.211,cal)
  b(-.051,3.258,10.665,4.897,.064,.173,tierra)
  banda(-.059,4.551,9.613,1.773)
 }else if(i===2){
  galeria(d,b)
  d.orientar()
  patio(d)
  return
 }else if(i===3){
  cuerpo(-.051,-.045,8.846,15.006,0xe6dacb)
  puerta(-1.513,7.458,1.821)
  banda(2.039,1.947,7.458,2.911)
  for(const u of [-2.134,2.116]){
   banda(u,4.52,7.458,3.218)
   for(const y of [1.902,4.464])banda(u,y,-7.548,3.174,-1)
  }
  for(const v of [-5.314,-.822,4.328]){
   for(const y of [1.52,4.327])lado(-4.474,y,v,3.132,-1)
  }
  b(-.054,3.175,7.523,8.946,.218,.233,tierra)
 }else if(i===4){
  cuerpo(.052,-.024,6.734,25.601,0xe7e2d7)
  puerta(.035,12.776,2.193)
  for(const k of [-1,1])banda(1.584*k,1.478,-12.824,2.311,-1)
  for(let j=-3;j<=3;j++){
   const z=j*3.613
   b(3.493,1.952,z,.154,1.124,2.827,marco)
   if(d.detalle)for(let k=-3;k<=3;k++)b(3.572,1.965+k*.142,z,.143,.073,2.682,cal)
  }
  b(3.472,2.958,-.027,.146,.126,25.525,rojo)
  if(d.detalle)for(let j=-12;j<=12;j++)b(.056,3.134,j*1.016,6.742,.047,.042,0xa79c86)
 }else if(i===5){
  quiosco(d)
 }else{
  cuerpo(-.026,-1.322,8.465,8.991,cal)
  cuerpo(-2.574,4.442,3.364,2.537,cal)
  puerta(1.49,3.173,1.788)
  b(1.618,2.843,3.577,4.804,.164,.871,crema)
  banda(-2.562,1.672,5.711,2.43)
  for(const u of [-1.935,1.944])banda(u,1.634,-5.818,2.974,-1)
  for(const z of [-3.778,.569])lado(4.206,1.771,z,2.836,1)
  for(const z of [-3.953,.123,3.792])lado(-4.258,1.726,z,2.443,-1)
 }
 d.orientar()
}

function destino(i,id,titulo,base,mira,vuelo,nota,compartida=false){
 const [X,Z,A,h,p,ancho,osm]=plantas[i],[x,z]=mundo(i,...base),[a,r]=mundo(i,...mira)
 function toma(vista,nombre,[u,y,v],s,t,H,campo=59){
  const [x,z]=mundo(i,u,v),[j,k]=mundo(i,s,t)
  return {vista,nombre,origen:[X,Z],ojo:[x,y,z],rumbo:atan2(j-x,z-k),
   inclinacion:atan2(y-H,hypot(j-x,z-k)),campo}
 }
 const n='Biffi · '+titulo
 const perspectivas=[toma('planta','Cubierta y linderos',vuelo,0,0,h-.41)]
 if(i===2){
  perspectivas.push(toma('gradas','Galería desde las gradas',[-13.2,2.021,-18.515],-1.32,-3.009,2.41,75))
  perspectivas.push(toma('galeria','Corredor cubierto',[19.344,1.711,-3.817],-6.85,-2.86,1.716,67))
 }
 if(i===5)perspectivas.push(toma('bajo','Debajo de la teja',[1.08,1.61,2.46],-1.263,-1.42,3.004,67))
 return {id:'riomar-biffi-'+id,n,dir:'Patios del colegio · Calle 85 #53-71 · Riomar',
  x,z,a:atan2(a-x,z-r),elevacion:i===5?-.236:-.106,radio:144,
  ocultar:[[X,Z]],alturaJuego:h,pisosJuego:p,edificio:{x:X,z:Z,h,ancho,encuadre:.56,nombre:n},
  fuente:compartida?enlace:i===6?'https://miciudad.barranquilla.gov.co/server/rest/services/catastro/datosabiertos/MapServer/310':'https://www.openstreetmap.org/way/'+osm,
  alcance:nota+(compartida?' Referencia del colegio sin confirmar la ubicación exacta.':' Planta sin foto individual. Altura y alzado provisionales.'),
  perspectivas,dibujar(d){dibujar(d,i)},
  ...(i===2?{pasoCubierto:corredor}:i===5?{pasoCubierto:abierto}:{})}
}
export const rioBiffiSur=[
 destino(0,'oblicuo','Bloque diagonal de la 86',[-.992,14.66],[4.214,9.041],[-15.132,23.518,10.288],
  'Rectángulo del lado de la 86. Sin identificar su uso.'),
 destino(1,'retorno','Ala perpendicular junto al jardín',[-3.07,17.318],[0,9.596],[-12.671,19.682,10.64],
  'Paños de ventanas según referencias del recinto. Encuentro con la galería sin vanos.',true),
 destino(2,'gradas','Galería del patio escalonado',[-1.819,-15.588],[6.75,-4.986],[7.713,35.146,-23.087],
  'Galería de dos niveles, cinco gradas curvas, bandera y jardineras según vistas del patio.',true),
 destino(3,'oeste','Cuerpo corto sobre la 86',[-3.109,14.861],[-1.516,7.467],[-8.278,19.226,12.179],
  'Hay un lindero compartido con la nave baja.'),
 destino(4,'este','Nave baja sobre la 86',[.12,18.667],[0,12.772],[7.466,23.771,13.22],
  'Huella de un piso contigua al cuerpo corto.'),
 destino(5,'rojo','Pabellón abierto del patio',[1.113,10.036],[.049,.054],[9.099,14.672,6.982],
  'Pabellón abierto de teja y soportes claros junto al parque. Identificación tentativa por dimensiones.',true),
 destino(6,'anexo','Anexo del patio de la 53',[1.269,8.209],[1.948,3.173],[7.425,14.732,6.062],
  'Una planta con retorno y retranqueo cerca del parque. Uso por comprobar.')
]
