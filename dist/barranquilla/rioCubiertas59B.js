// La fila impar de la 59B. La forma de cada planta procede de OSM.
// La panorámica da una pauta de color del grupo. Las elevaciones a la
// calle, el número de faldones, los vanos y los jardines se interpretan.
const {sin,cos,atan2,hypot,PI}=Math
const plantas=[
 [-1559.3,-1357,2.695,[[-8.89,-10.93],[-9.11,7.14],[-3.21,7.19],[-3.15,3.84],[-1.18,3.78],[-1.21,10.89],[6.66,10.89],[6.82,-1.27],[9.06,-1.23],[9.22,-10.85]]], // 674911854
 [-1577.7,-1365.9,2.69093,[[5.56,5.98],[8.2,5.92],[8.24,-4.1],[3.23,-4.12],[3.21,-9.66],[-8.19,-9.59],[-8.26,9.55],[5.51,9.55]]], // 674911855
 [-1601.4,-1368,2.61652,[[8.38,-5.09],[1.35,-5.06],[1.34,-3.67],[-8.33,-3.61],[-8.38,5.09],[8.38,5.09]]], // 674911856
 [-1595.3,-1382.2,2.61351,[[-5.54,3.81],[5.58,3.81],[5.54,-3.81],[-5.53,-3.72]]], // 675002171
 [-1591,-1363.1,2.75472,[[-1.48,3.52],[1.43,3.52],[1.61,-3.46],[-1.4,-3.43]]], // 675002168
 [-1614.5,-1381.8,2.58231,[[7.78,-10.18],[-7.62,-10.1],[-7.7,10.13],[7.76,10.13]]], // 674911857
 [-1611.3,-1397.7,2.62538,[[2.24,-3.34],[-2.15,-3.38],[-2.19,3.43],[2.06,3.43]]], // 675002169
 [-1631.5,-1389.3,2.49172,[[-6.18,-15.4],[-6.44,15.32],[6.12,15.32],[6.3,-15.34]]] // 674911858
]
const cal=0xf2ead6,piedra=0xb8ac99,barro=0xb65c3b,bronce=0x534339
const humo=0x3f5865,marco=0x726759,cedro=0x9d6648,carbon=0x393b3d
const punto=([x,z,a],u,v)=>[x+u*cos(a)+v*sin(a),z-u*sin(a)+v*cos(a)]

function casa(d,indice,h,pared,color){
 const [X,Z,A,P]=plantas[indice]
 d.orientar(X,Z,A)
 d.superficie(0,-1.036,0,'Contorno de la 59B',T=>{
  const f=new T.Shape()
  P.forEach(([x,z],i)=>i?f.lineTo(x,-z):f.moveTo(x,-z))
  f.closePath()
  const geometria=new T.ExtrudeGeometry(f,{depth:h+1.035,bevelEnabled:false})
  geometria.rotateX(-PI/2)
  return {geometria}
 },pared)
 // Eje de fachada independiente para cada lado, incluidos los entrantes.
 function lado(i){
  const [x,z]=P[i],[u,v]=P[(i+1)%P.length],a=atan2(z-v,u-x),l=hypot(u-x,v-z)
  const c=(r,y,b,w,h,f,t,acabado)=>d.caja(x+r*cos(a)+b*sin(a),y,z-r*sin(a)+b*cos(a),w,h,f,a,t,acabado)
  function vano(r,y,w,h,t=humo,reja=false){
   c(r,y,.024,w+.153,h+.129,.115,marco)
   c(r,y,.103,w,h,.063,t)
   c(r,y-h/2-.117,.114,w+.289,.133,.276,cal)
   if(!d.detalle)return
   const n=Math.ceil(w/1.09)
   for(let j=1;j<n;j++)c(r+(j/n-.5)*w,y,.147,.042,h,.039,cal)
   c(r,y+h*.28,.147,w,.051,.041,marco)
   if(reja)for(let j=0;j<Math.floor(w/.173);j++)c(r-w/2+.12+j*.173,y,.207,.022,h+.118,.038,carbon)
  }
  function serie(n,w,y=1.648,h=1.219){
   for(let j=0;j<n;j++)vano((j+.5)*l/n,y,w,h)
  }
  function puerta(r,w,f,n,tono=cedro){
   c(r,1.234,.052,w+.35,2.616,.171,color,'lavado')
   c(r,1.163,.172,w,2.374,.127,bronce)
   c(r,1.17,.244,w-.107,2.224,.052,tono)
   c(r,2.587,f/2,w+.921,.204,f+.039,cal)
   c(r,2.481,f/2,w+.764,.051,f-.043,marco)
   for(let j=0;j<n;j++)c(r,-.58-j*.155,.276+j*.406,w+.331,1.16,.423,piedra)
   if(!d.detalle)return
   for(let j=0;j<9;j++)c(r,.194+j*.245,.277,w-.121,.021,.024,bronce)
   c(r+w*.34,1.202,.328,.053,.751,.083,cal)
   c(r,2.441,f*.63,.521,.044,.189,cal)
  }
  return {l,c,vano,serie,puerta}
 }
 for(let i=0;i<P.length;i++){
  const {l,c}=lado(i)
  c(l/2,h-.113,.038,l,.216,.285,cal)
  if(d.detalle)c(l/2,-.255,.034,l,1.089,.148,color,'lavado')
 }
 return lado
}

// Limatesas, hileras de tejas y canales paralelos sobre los cuatro planos.
// Las cumbreras de estas tres casas se orientan hacia la carrera.
function faldones(d,x,z,w,l,alero,cima,tono){
 const alto=cima-alero
 d.caja(x,alero-.091,z,w,.167,l,0,cal)
 d.tejado(x,alero-.013,z,w,alto,l,tono)
 d.viga(x,cima-.013,z-.17*l,x,cima-.013,z+.17*l,.082,barro)
 for(const s of [-1,1])for(const t of [-1,1])
  d.viga(x+s*w/2,alero-.011,z+t*l/2,x,cima-.011,z+t*.17*l,.054,barro)
 if(!d.detalle)return
 for(const s of [-1,1]){
  // Las longitudes varían con la distancia a cada extremo de la cumbrera.
  const N=Math.ceil(l/.292),M=Math.ceil(w/.288)
  for(let j=1;j<N;j++){
   const b=j/N-.5,f=Math.min(1,(.5-Math.abs(b))/.33)
   d.viga(x+s*w/2,alero-.004,z+b*l,x+s*w/2*(1-f),alero+alto*f-.004,z+b*l,.021,j%4?barro:0xd1875b)
  }
  for(let j=1;j<M;j++){
   const b=j/M-.5,f=1-2*Math.abs(b)
   d.viga(x+w*b,alero-.004,z+s*l/2,x+w*b,alero+alto*f-.004,z+s*l*(.5-.33*f),.024,j%3?barro:0xc97850)
  }
  for(let j=1;j<15;j++){
   const f=j/15,v=(.5-.33*f)*l,u=(1-f)*w*.5,y=alero+alto*f+.002
   d.viga(x+s*u,y,z-v,x+s*u,y,z+v,.011,0x974c37)
   d.viga(x-u,y,z+s*v,x+u,y,z+s*v,.011,0x974c37)
  }
 }
}

function jardin(d,x,z,w,y,flor){
 d.caja(x,y-.45,z,w,.914,.941,0,piedra,'lavado')
 d.caja(x,y+.032,z,w-.126,.077,.802,0,0x503c2f)
 const n=Math.ceil(w/.54)
 for(let j=0;j<n;j++){
  const u=x+w*((j+.5)/n-.5),h=.54+.23*sin(8.85*j+x)
  d.mata(u,y+.037,z,h,2.02*j,j%2?0x527541:0x698f3d)
  if(d.detalle){
   d.mata(u+.071,y+.042,z+.163,h*.86,2.1*j+1,0x426442)
   if(j%3)d.racimo(u,y+h*.77,z+.12,.258,j,flor)
  }
 }
}

function escuadra(d){
 const lado=casa(d,0,6,0xe6d9c4,0xb49575)
 for(const i of [0,6,8,9]){
  const f=lado(i),n=Math.round(f.l/4.354)
  f.serie(n,2.076)
  f.serie(n,1.741,4.48,.924)
 }
 // La calle ve dos caras y el fondo del hueco entre ellas.
 const corta=lado(1),larga=lado(5),fondo=lado(3)
 corta.vano(2.934,1.601,3.974,1.658,humo,true)
 corta.vano(2.937,4.496,3.116,1.254)
 corta.c(2.937,2.733,.704,5.938,.243,1.466,piedra,'lavado')
 fondo.puerta(.972,1.239,1.067,3)
 fondo.vano(.991,4.671,1.279,.691)
 larga.puerta(1.707,1.52,1.784,5)
 larga.vano(5.281,1.634,3.252,1.662)
 for(const r of [1.731,4.046,6.355])larga.vano(r,4.33,1.699,1.649)
 larga.c(3.91,2.818,.229,7.977,.354,.535,0xbc9c77,'lajas')
 for(const r of [.214,3.119,7.55])larga.c(r,2.894,.213,.275,5.757,.446,cal)
 d.caja(2.595,5.912,4.796,8.38,.163,12.579,0,0xf2ede1)
 d.adoquin(.518,15.977,2.021,6.624,0xc8c1b4)
 jardin(d,4.015,12.212,4.16,-.076,0xb54a51)
 jardin(d,-5.936,8.204,4.95,.122,0xdf8f4b)
 d.orientar()
}
function ala(d){
 const lado=casa(d,1,4.918,0xf0ddc7,0xb39278)
 const f=lado(6)
 f.puerta(9.97,1.641,2.387,5)
 for(const r of [2.16,5.57,12.506]){
  f.vano(r,1.51,r>12?1.352:2.653,1.841,humo,true)
  f.vano(r,3.712,r>12?1.252:2.519,.801)
 }
 f.c(6.81,2.743,.913,13.949,.211,1.89,cal)
 for(const r of [.361,3.891,7.419,11.284,13.5])f.c(r,1.136,1.576,.273,3.094,.266,0xb48160,'lavado')
 f.c(6.82,-.569,.819,13.831,1.12,1.693,cal)
 lado(1).serie(2,2.116)
 lado(4).serie(3,1.952)
 lado(5).serie(5,2.089)
 faldones(d,-2.487,0,12.068,19.808,4.902,6,0xc47051)
 faldones(d,5.242,.906,6.583,10.624,4.893,5.63,0xb35d3f)
 d.caja(4.472,4.84,7.617,2.42,.188,4.331,0,0xdbd1bf)
 d.adoquin(1.743,15.666,2.147,7.059,0xd0b89f)
 jardin(d,-4.35,12.396,6.342,.091,0xd56a4a)
 d.orientar()
}
function fondo(d){
 const lado=casa(d,2,6.24,0xdad9cb,0xacaca8),f=lado(4)
 f.puerta(2.422,1.453,1.323,3,0x7d6755)
 for(const r of [5.047,7.975,10.943,13.91])f.vano(r,1.566,2.154,1.46)
 for(const r of [2.421,5.357,8.292,11.235,14.183])f.vano(r,4.67,2.22,1.341)
 for(const y of [2.732,5.704])f.c(8.371,y,.291,16.842,.219,.748,cal)
 lado(0).serie(2,1.819)
 lado(2).serie(3,1.878,4.648,1.345)
 lado(3).serie(2,1.281,4.665,.873)
 lado(5).serie(3,1.646,4.57,1.135)
 d.caja(.019,6.159,.887,16.718,.138,8.397,0,0xeaeae2)
 d.adoquin(-5.921,9.616,1.897,6.729,0xa89c88)
 d.orientar()
}
function frente(d){
 const lado=casa(d,3,6.24,0xe8d8bb,0x9b7258),f=lado(0)
 f.puerta(1.493,1.296,1.517,3)
 for(const r of [4.363,6.914,9.441]){
  f.vano(r,1.581,1.754,1.326,humo,true)
  f.vano(r,4.549,1.709,1.724)
  f.c(r,4.582,.313,2.026,1.954,.064,0x4b5e5f)
  for(const s of [-1,1])f.c(r+s*.988,4.606,.219,.182,2.113,.521,cal)
  if(d.detalle)for(let j=-2;j<=2;j++)f.c(r+j*.346,4.586,.426,.083,1.939,.217,0xad8768)
 }
 f.c(1.606,3.839,.131,2.792,2.334,.379,0xb77953,'lajas')
 f.c(1.606,4.328,.369,1.023,1.823,.152,bronce)
 f.c(1.606,4.328,.457,.823,1.652,.052,humo)
 f.c(6.998,3.303,.297,7.867,.25,.788,cal)
 for(let i=1;i<4;i++)for(const y of [1.665,4.7])lado(i).serie(i===2?3:2,1.497,y,1.146)
 d.adoquin(-4.056,9.136,2.268,7.088,0xc1b6a9)
 jardin(d,1.327,5.176,6.802,.24,0xcc5068)
 d.orientar()
 d.arbol(...punto(plantas[3],4.195,8.546),8.113)
}
function estrecho(d){
 const lado=casa(d,4,10/3,0xdfd6c5,0x868887),f=lado(0)
 f.puerta(1.427,1.251,.841,2)
 f.vano(1.434,2.921,1.509,.289)
 lado(2).vano(1.482,1.986,1.581,.534)
 for(const i of [1,3])lado(i).serie(2,1.519,2.406,.517)
 d.adoquin(-.063,5.694,1.493,2.948,0xc8bdac)
 d.orientar()
}
function galeria(d){
 const lado=casa(d,5,4.8,0xdcc49f,0x84694c),f=lado(2)
 f.puerta(7.246,1.802,2.095,5,0x725b4a)
 for(const r of [1.869,4.547,10.215,13.557]){
  f.vano(r,1.564,2.057,1.413,humo,true)
  f.vano(r,3.699,2.205,.873)
  f.c(r,2.758,.54,2.573,.179,1.16,cal)
 }
 for(const r of [.393,5.757,8.745,15.132])f.c(r,2.001,.722,.314,4.945,.306,0xe9daba,'lavado')
 for(const i of [0,1,3]){
  lado(i).serie(4,1.986)
  lado(i).serie(4,1.979,3.685,.726)
 }
 faldones(d,.039,0,16.158,20.947,4.779,6,0xc97b56)
 jardin(d,-4.492,11.846,4.484,.034,0xc05d3a)
 d.adoquin(-.437,17.407,2.113,10.191,0xbaa38c)
 d.orientar()
}
function anexo(d){
 const lado=casa(d,6,10/3,0xd2ccbb,0x8b7966),f=lado(2)
 f.puerta(1.074,1.212,1.049,2,0x8b7d65)
 f.vano(3.029,1.769,1.299,.912,humo,true)
 lado(0).vano(2.17,1.942,1.295,.654)
 for(const i of [1,3])lado(i).serie(2,1.567,2.155,.647)
 d.adoquin(-1.1,5.779,1.609,2.85,0xbdb3a2)
 d.orientar()
 d.arbol(...punto(plantas[6],3.467,3.804),6.914)
}
function larga(d){
 const lado=casa(d,7,4.976,0xe6ccb7,0x815d4d),f=lado(1)
 f.puerta(3.024,1.772,1.51,6)
 for(const [r,w] of [[1.081,1.086],[5.584,1.927],[9.57,4.115]]){
  f.vano(r,1.578,w,1.769,0x415765,true)
  f.vano(r,3.794,w,.752)
 }
 f.c(3.519,2.81,.408,7.104,.215,.99,cal)
 f.c(9.671,2.763,.94,5.633,.31,2.023,cal)
 for(const r of [7.101,12.139])f.c(r,1.006,1.717,.286,3.415,.321,0xb68667,'lajas')
 for(const i of [0,2]){
  lado(i).serie(6,2.035)
  lado(i).serie(6,1.833,3.837,.711)
 }
 lado(3).serie(3,2.242)
 faldones(d,-.063,-.017,12.988,31.266,4.957,6,0xdb855e)
 jardin(d,3.193,17.712,4.069,.038,0xc55255)
 d.adoquin(-3.38,21.417,2.464,7.618,0xb2a086)
 d.orientar()
}
const foto='https://urbatichomes.com/wp-content/uploads/2022/02/Duville-T3-Pano1-A.jpg'
function sitio(i,id,n,lugar,pisos,h,w,dibujar,camara,techo,alcance,soloPlanta){
 const p=plantas[i],[X,Z,A]=p,[u,v,tx,tz,elevacion]=camara,[x,z]=punto(p,u,v)
 const [r,y,s,inclinacion,nombre]=techo,[a,b]=punto(p,r,s)
 const perspectivas=[{vista:'cubierta',nombre,origen:[X,Z],ojo:[a,y,b],rumbo:atan2(-r,s)-A,inclinacion,campo:56}]
 if(i===1){
  const dx=87,dz=12
  perspectivas.push({vista:'hilera',nombre:'Cubiertas desde el lado de Duville',
   origen:[X,Z],ojo:[X+dx,34,Z+dz],rumbo:atan2(-dx,dz),inclinacion:.312,campo:34})
 }
 return {id:'riomar-'+id,n,dir:'Carrera 59B · '+lugar+' · Riomar',x,z,a:atan2(tx-u,v-tz)-A,
  elevacion,radio:122,ocultar:[[X,Z]],dibujar,fuente:soloPlanta?'https://www.openstreetmap.org/way/'+soloPlanta:foto,
  alturaJuego:h,pisosJuego:pisos,alcance,edificio:{x:X,z:Z,h,ancho:w,nombre:n,encuadre:.516},perspectivas}
}
export const rioCubiertas59B=[
 sitio(0,'retiro-53','Casa de las dos alas','cerca de 85-53',0,6,18.33,escuadra,
  [-6.3,19.86,1.991,10.89,-.171],[-16.434,26.288,24.751,.634,'Escuadra y entrante al frente'],
  'Superficie clara probable en la panorámica del grupo. Dos cuerpos y entrante del mapa. Altura, fachada y materiales pendientes.'),
 sitio(1,'aleros-73','Casa del alero largo','cerca de 85-73',0,6,16.5,ala,
  [-5.711,19.814,-.493,9.55,-.164],[-14.937,23.534,20.48,.645,'Faldones y ala lateral'],
  'Paño terracota al lado de la cubierta clara. Foto de conjunto. Alero, fachada, pendiente y altura aproximados.'),
 sitio(2,'retiro-fondo','Cuerpo del fondo','entre 85-73 y 85-117',2,6.24,16.76,fondo,
  [-8.027,28.166,-4.814,5.09,-.096],[-12.829,22.182,14.818,.725,'Patio entre las dos plantas'],
  'Franja pálida probable en la vista de grupo. Dos pisos del mapa. Frente, uso y relación con el edificio delantero por verificar.'),
 sitio(3,'panos-103','Casa de los tres paños','cerca de 85-103',2,6.24,11.12,frente,
  [-5.841,13.301,.235,3.81,-.214],[14.126,17.3,10.445,.667,'Separación del cuerpo posterior'],
  'Dos pisos según el inventario. La vegetación oculta esta porción de la fotografía. Acabados, vanos y altura estimados.',675002171),
 sitio(4,'retiro-costado','Cuerpo estrecho','entre 85-73 y 85-117',0,10/3,2.91,estrecho,
  [.348,12.333,-.038,3.52,-.033],[.487,18.64,8.241,1.087,'Franja de tres metros'],
  'Planta estrecha independiente. Sin foto individual, uso ni número de pisos conocidos.',675002168),
 sitio(5,'galeria-117','Casa con galería','cerca de 85-117',0,6,15.46,galeria,
  [-8.507,23.502,-1.141,10.13,-.134],[-17.523,24.905,21.633,.653,'Tejado y patio delantero'],
  'Cubiertas naranjas en vista del grupo. No se ve la división precisa de los predios. Alturas y alzado interpretados.'),
 sitio(6,'retiro-patio','Cuerpo del antejardín','cerca de 85-117',0,10/3,4.25,anexo,
  [4.375,8.011,-.416,3.43,-.063],[-8.168,12.811,8.619,.761,'Planta aislada junto a la casa'],
  'Los árboles impiden comprobar su cubierta. Se conservan planta y altura provisional. Sin uso o acceso confirmados.',675002169),
 sitio(7,'cumbrera-121','Casa de la cumbrera larga','cerca de 85-121',0,6,12.56,larga,
  [-7.846,25.171,-1.03,15.32,-.195],[-16.514,28.27,27.036,.663,'Fondo de treinta metros'],
  'Cubiertas terracota en la panorámica del grupo. Forma alargada del mapa. Faldones, altura y alzado de calle interpretados.')
]
