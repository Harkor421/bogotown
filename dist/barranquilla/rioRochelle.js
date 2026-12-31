// Carrera 59B, frente de Rochelle según la foto de Inurbanas 17093.
// Las dos vecinas se identifican por los extremos de la misma toma.
// El bloque del #91-69 se trata aparte, a nivel de planta.
const {sin,cos,PI,atan2}=Math
const torre=[-2066.5,-1778,2.49339],ala=[-2055,-1760.6,2.328],
 este=[-2081,-1793.8,2.49339],sur=[-2021.9,-1729,2.297]
const foto='https://images.ciencuadras.com/eyJidWNrZXQiOiJjaWVuY3VhZHJhcy1wcm9kLWltYWdlcy1jYyIsImtleSI6ImlubXVlYmxlcy9pbWFnZXMvMzI3NDUyMS9hZmJmMTc1NjMzNDUzMDMzX3BsYW5hLmpwZWciLCJlZGl0cyI6eyJyZXNpemUiOnsid2lkdGgiOjQwMCwiaGVpZ2h0IjoyMDAsImZpdCI6ImNvdmVyIn19fQ=='
const punto=([x,z,a],i,j)=>[x+i*cos(a)+j*sin(a),z-i*sin(a)+j*cos(a)]
const rojo=0xcd6750,terracota=0xb95643,teja=0xc7634e,arena=0xb7a28a,
 vidrio=0x3a526b,azul=0x43566f,opaco=0x2a333e,marfil=0xe9dfce,
 hierro=0x696660,plata=0xb8b4ae,negro=0x3d4140,cal=0xf0e8d9,cemento=0xa49b8f

function taller(d,p){
 d.orientar(...p)
 const b=(x,y,z,w,h,f,t)=>d.caja(x,y,z,w,h,f,0,t)
 function panel(x,y,z,w,h,n,c=vidrio,f=hierro){
  b(x,y,z,w+.136,h+.136,.101,f)
  b(x,y,z+.064,w,h,.051,c)
  if(d.detalle)for(let j=1;j<n;j++)b(x-w/2+j*w/n,y,z+.113,.041,h,.049,f)
 }
 function borde(x,y,z,w,h,c,n){
  for(const dh of [0,h])b(x,y+dh,z,w,.046,.051,c)
  if(!d.detalle)return
  for(let j=0;j<=n;j++)b(x-w/2+w*j/n,y+h/2,z,.043,h,.041,c)
  for(const k of [.32,.62])b(x,y+h*k,z,w,.025,.04,c)
 }
 return {b,panel,borde}
}

function jardin(d,b){
 // Dos paños bajos, ingreso jalonado por pilares y muro escalonado.
 for(const [u,v,h] of [[-10.078,-6.573,.476],[-4.354,.187,1.081],[.187,4.767,1.081],[4.767,9.11,1.081]]){
  const x=(u+v)/2,w=v-u,t=h-.699
  b(x,t-.742,15.784,w,1.478,.235,terracota)
  b(x,t,15.784,w+.022,.056,.291,cemento)
  d.verja(x,(1.204+t)/2,15.779,w,1.204-t,.039,0,negro)
  b(x,1.187,15.779,w,.044,.042,negro)
 }
 for(const x of [-12.98,-10.078,-6.573,-4.354,.187,4.767,9.11]){
  b(x,.259,15.792,.197,2.238,.235,cemento)
  b(x,1.389,15.792,.243,.084,.281,plata)
 }
 for(const [x,w,c] of [[-11.523,2.724,negro],[-5.464,2.024,hierro]]){
  b(x,.245,15.784,w+.092,.059,.091,c)
  for(const y of [-.574,1.229])b(x,y,15.784,w,.065,.095,c)
  for(let i=0;i<14;i++)b(x+w*(i/13-.5),.32,15.781,.039,1.812,.061,c)
 }
 d.adoquin(-5.464,16.512,2.305,4.008,0xac8577)
 d.adoquin(-11.535,16.516,2.863,3.945,0xad9386)
 d.adoquin(-11.542,10.984,2.834,6.946,0xae9b87)
 // Murete junto al acceso y jardinera bajo la copa del árbol.
 for(const [x,w] of [[-8.178,3.036],[-12.825,.262]]){
  b(x,-.36,14.214,w,.642,1.679,terracota)
  b(x,-.021,14.236,w+.04,.048,1.748,cemento)
 }
 d.adoquin(-5.466,10.769,1.871,7.31,0xb68770)
 b(-8.234,-.674,17.089,3.072,.102,2.09,0x718149)
 // Copa recortada sobre el andén, separada de las hojas más bajas del patio.
 d.tronco(-8.087,.506,17.157,.166,.095,2.762,0x47342a)
 for(const [u,v,t] of [[-8.354,17.038,0x395f37],[-7.256,17.097,0x244d2e],[-7.81,17.357,0x1d4428]]){
  d.viga(-8.087,.34,17.157,u,2.162,v,.079,0x4b352a)
  d.esfera(u,2.082,v,1.746,.856,1.017,t)
  if(d.detalle)for(let j=0;j<7;j++)d.esfera(u+1.63*cos(.897*j),1.866+.305*sin(j*4.021),v+.78*sin(.897*j),.588,.593,.493,j%2?t:0x355833)
 }
 for(let j=0;j<12;j++)d.mata(-9.63+.26*j,.04,13.917,.643+.115*cos(j*2.47),j*.533,0x497345)
 // Poste y luminaria en el margen derecho de la referencia.
 d.tronco(.169,2.312,16.509,.148,.113,6.665,0x79746c)
 b(.169,3.895,16.553,.393,.679,.32,0x383f44)
 b(.169,5.49,16.509,1.848,.097,.129,0x655d51)
 for(const x of [-.463,.169,.817])d.tronco(x,5.608,16.509,.069,.069,.243,negro)
 d.viga(.169,4.658,16.51,1.062,5.439,17.191,.041,hierro)
 b(1.178,5.437,17.19,.461,.096,.216,plata)
 d.orientar()
 for(const [u,v,h] of [[.733,14.918,6.937],[6.574,12.881,8.492],[8.224,10.881,6.792]])d.arbol(...punto(torre,u,v),h,'palma')
}

function rochelle(d){
 const {b,panel,borde}=taller(d,torre)
 // Cuatro niveles. Un entrante en el lateral, otro más ancho en el extremo izquierdo.
 b(-.437,5.818,-1.135,13.074,13.324,12.547,teja)
 b(6.517,5.829,-4.267,.877,13.302,6.34,rojo)
 b(6.538,5.817,2.163,.869,13.326,2.145,rojo)
 b(2.126,5.832,5.318,9.489,13.296,2.845,rojo)
 b(-2.264,5.812,7.047,.786,13.336,.857,rojo)
 b(5.718,5.809,7.026,2.371,13.342,.863,rojo)
 b(-3.988,5.811,5.539,3.106,13.338,.82,rojo)
 b(2.124,1.192,7.023,7.243,3.689,.834,terracota)
 panel(-5.248,1.119,5.156,2.428,2.527,3,opaco,negro)
 panel(.572,1.242,7.481,2.261,2.348,3,vidrio,negro)
 panel(3.688,1.142,7.486,2.66,1.696,3,azul,negro)
 b(.552,2.583,7.858,2.875,.137,1.132,cemento)
 for(let k=0;k<3;k++){
  const y=3.033+3.304*k
  // Ventanal a la izquierda y lamas sobre la franja de vidrio.
  b(1.291,y,7.266,6.659,.203,1.386,arena)
  b(1.292,y+.058,7.982,6.634,.246,.091,cemento)
  b(-.911,y+1.343,6.804,1.824,2.537,.143,opaco)
  panel(2.32,y+1.477,6.842,4.331,2.271,3,k===1?azul:vidrio,negro)
  borde(-.937,y+.139,7.991,1.842,.887,plata,4)
  b(2.267,y+.645,7.912,4.569,1.094,.119,0x99948d)
  if(d.detalle)for(let j=0;j<7;j++)b(2.267,y+.193+j*.143,8.003,4.575,.059,.068,0xb2aca0)
  // Balcón más corto a la izquierda de la franja maciza.
  b(-6.137,y+.064,5.711,1.897,.217,1.294,terracota)
  panel(-6.097,y+1.491,5.19,1.592,2.18,2,vidrio,negro)
  borde(-6.081,y+.2,6.355,1.712,.847,plata,3)
  for(const x of [-6.959,-5.219])b(x,y+1.037,5.789,.045,.053,1.113,plata)
 }
 for(const x of [-5.36,-2.095,.722,3.625])for(let k=0;k<4;k++)b(x,1.478+3.022*k,-7.452,1.445,1.353,.099,vidrio)
 for(const x of [-6.998,6.978])for(let k=0;k<4;k++){
  for(const z of [-5.671,-2.974,2.132])b(x,1.436+3.045*k,z,.122,1.492,1.371,vidrio)
  if(x>0)b(6.142,1.807+3.016*k,.603,.167,.712,1.028,opaco)
 }
 b(-6.014,12.69,5.762,2.121,1.383,1.421,rojo)
 b(-4.231,12.847,5.571,3.452,.776,.937,rojo)
 b(2.118,12.897,6.421,9.561,.865,1.933,rojo)
 b(-3.831,12.408,6.247,3.93,1.592,1.231,rojo)
 b(-6.119,12.172,5.744,1.964,.362,1.295,arena)
 b(1.343,12.949,7.307,6.711,.465,1.563,arena)
 b(1.374,13.266,7.752,6.628,.318,.621,cemento)
 jardin(d,b)
}

// A la izquierda de la fotografía. Dos columnas de balcones cortos,
// planta en escalera y antepechos oscuros en los ángulos.
function rosado(d){
 const {b,panel,borde}=taller(d,ala)
 const rosa=0xdac1c4,salmon=0xe2c7bf,basalto=0x465970
 // Seis prismas escalonan la medianera y los dos salientes.
 for(const [x,z,w,f,t] of [
  [-4.76,.012,7.523,24.024,rosa],[.483,2.613,2.984,18.845,rosa],
  [2.257,4.484,.639,15.089,rosa],[3.698,4.325,2.29,10.339,salmon],
  [6.651,3.079,3.671,7.872,rosa],[2.896,-1.947,1.859,2.204,salmon]
 ]){
  b(x,5.192,z,w,12.016,f,t)
  b(x,11.278,z,w+.085,.156,f+.073,salmon)
 }
 for(let k=0;k<4;k++){
  const y=.128+2.764*k
  for(const [x,z] of [[4.327,9.54],[7.54,7.045]]){
   panel(x-.445,y+1.327,z,1.719,2.147,2,vidrio,negro)
   if(k>0){
    b(x,y,z+.339,2.432,.289,.878,salmon)
    b(x,y+.563,z+.754,2.398,.771,.08,basalto)
    borde(x,y+.158,z+.799,2.442,.994,hierro,4)
    for(const g of [-1,1]){
     b(x+g*1.194,y+.616,z+.422,.059,.785,.782,basalto)
     b(x+g*1.194,y+1.123,z+.422,.053,.046,1.038,plata)
    }
   }
  }
  panel(-.285,y+1.434,12.07,2.294,1.524,3,vidrio)
  panel(-5.745,y+1.425,12.073,2.064,1.471,3,azul)
  for(const z of [2.823,5.124])b(8.494,y+1.664,z,.083,.705,.754,opaco)
  for(const z of [-8.491,-3.826,1.673,5.214,9.163])b(-8.572,y+1.451,z,.157,1.377,1.746,vidrio)
  b(4.881,y+1.39,8.457,.149,1.057,1.265,azul)
 }
 panel(-2.913,1.392,12.089,1.456,2.492,2,opaco,plata)
 d.orientar()
}

// A la derecha, las bandas claras retornan sobre el paño de ladrillo.
function bandas(d){
 const {b,panel,borde}=taller(d,este)
 b(-.016,5.918,0,10.296,13.124,8.729,0xb46a52)
 b(-5.139,5.952,.775,.179,13.056,2.153,0xbf765b)
 for(let j=0;j<4;j++){
  const y=j*3.068+.144
  for(const x of [-2.518,2.482]){
   b(x,y+1.439,4.393,4.855,2.822,.129,0xdad2bd)
   panel(x,y+1.518,4.514,3.937,1.856,3,0x707981,plata)
   if(j>0)borde(x,y+.186,5.141,4.936,.974,cemento,8)
  }
  b(.073,y,4.756,10.661,.394,1.181,cal)
  for(const z of [-3.013,3.161]){
   b(-5.199,y+1.546,z,.14,1.564,1.805,0x6e7479)
   b(-5.419,y+.012,z,.608,.378,2.604,cal)
  }
  for(const z of [-2.893,.463,2.843])b(5.173,y+1.463,z,.097,1.251,1.654,0x546674)
  for(const x of [-3.624,-1.539,1.436,3.754])b(x,y+1.552,-4.394,1.486,1.415,.086,vidrio)
 }
 b(-.077,12.451,.384,10.681,.303,9.644,cal)
 b(.143,12.982,4.741,10.41,.758,.133,0xd0c8b7)
 d.orientar()
}

// Carrera 59B, sector del #91-69. Dos extremos adelantados y un
// entrante largo entre ellos. El alzado se mantiene a nivel de planta.
function bloqueSur(d){
 const {b,panel}=taller(d,sur)
 b(0,5.864,-.47,18.217,13.232,22.408,0xdac5a8)
 b(-6.731,5.849,11.145,4.729,13.262,.995,0xd5b19a)
 b(6.952,5.849,11.167,4.271,13.262,1.053,0xd5b19a)
 for(let k=0;k<4;k++){
  const y=.291+k*2.964
  for(const x of [-6.649,-2.377,2.396,6.893]){
   const z=x< -4?11.671:x>4?11.732:10.776
   panel(x,y+1.624,z,2.175,1.418,3,0x546674)
   b(x,y+2.414,z+.117,2.694,.147,.372,marfil)
   b(x,y+1.531,-11.712,1.921,1.288,.117,vidrio)
  }
  for(const x of [-9.141,9.141])for(const z of [-8.718,-4.261,.113,4.998,8.207]){
   b(x,y+1.456,z,.12,1.553,1.721,azul)
   if(d.detalle)b(x+Math.sign(x)*.083,y+1.456,z,.076,1.593,.065,plata)
  }
  b(.153,y+2.79,10.814,9.027,.154,.313,marfil)
 }
 panel(.135,1.624,10.801,1.944,2.381,2,opaco,plata)
 b(.172,2.919,11.692,2.367,.159,1.901,marfil)
 d.orientar()
}

function edificio(id,n,dir,p,ancho,dibujar,desde,alcance,fuente=foto){
 const [X,Z,A]=p,[u,v,i,j,elevacion]=desde,[x,z]=punto(p,u,v)
 return {id:'riomar-'+id,n,dir:dir+' · Altos de Riomar',x,z,a:atan2(i-u,v-j)-A,elevacion,radio:147,
  ocultar:[[X,Z]],dibujar,fuente,alturaJuego:12.48,pisosJuego:4,alcance,
  edificio:{x:X,z:Z,h:12.48,ancho,nombre:n,encuadre:.457}}
}
const central=edificio('rochelle','Edificio Rochelle','Carrera 59B #91-151',torre,14.046,rochelle,
 [2.413,22.489,.862,7.614,-.358],
 'Foto frontal desde la 59B. Cuatro niveles. Árbol, valla, ventanas y balcones por imagen. Costados y fondos estimados.')
const rosa=edificio('rosa-59b','Bloque rosado junto a Rochelle','Carrera 59B hacia la calle 91',ala,17.12,rosado,
 [6.648,28.112,2.049,9.532,-.241],
 'Borde izquierdo de la foto de Rochelle. Proyección compatible con cuatro niveles, frente a dos en el mapa. Accesos y fondo sin confirmar.')
rosa.alturaJuego=rosa.edificio.h=11.2
const franjas=edificio('bandas-59b','Edificio de las bandas claras','Carrera 59B hacia la calle 94',este,10.397,bandas,
 [-3.41,18.555,-.176,4.782,-.338],
 'Borde derecho de la foto de Rochelle. Cuatro niveles estimados. Los laterales y la distribución de las aberturas son aproximados.')
const planta=edificio('frente-59b-69','Bloque del entrante central','Carrera 59B cerca del #91-69',sur,18.29,bloqueSur,
 [2.214,26.937,-.249,10.898,-.303],
 'Planta y cuatro niveles del mapa. El punto de dirección cae en la huella. Falta una foto para verificar el frente.',
 'https://www.openstreetmap.org/way/674608773')
const [x,z]=punto(torre,-10.2076,23.7454)
central.perspectivas=[{vista:'tres-frentes',nombre:'Tres fachadas sobre la 59B',origen:torre.slice(0,2),
 ojo:[x,.84878,z],rumbo:.469186-torre[2],inclinacion:-.189746,campo:360/PI*Math.atan(192/383.8),encuadre:200/199.896}]
const rect=(a,b,c,e)=>[...punto(torre,a,c),...punto(torre,b,c),...punto(torre,b,e),...punto(torre,a,e)]
central.solidos=[rect(-13.072,9.212,15.655,15.927)]
central.altosSolidos=[2.052]
export const rioRochelle=[central,rosa,franjas,planta]
