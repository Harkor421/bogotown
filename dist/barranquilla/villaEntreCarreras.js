import {abrirSala,dibujarSala,garaje} from './salaTeresita.js'
// Villa Santos. Plantas y alturas de © colaboradores de OpenStreetMap.
// Fotos desde Sunset 100 en villaTejas101.md. El resto se registra en villaEntreCarreras.md.
import {fila101} from './villaTejas101.js'
import {destinoPlanta} from './plantasNorte.js'
import {entrada} from './villaCalle102.js'
import {cota} from './terreno.js'

const {cos,sin,atan2,hypot}=Math
const numero='https://miciudad.barranquilla.gov.co/server/rest/services/catastro/datosabiertos/MapServer/105'
const ubicacion='https://www.google.com/maps/search/?api=1&query='
const altafulla=ubicacion+'Casa+Altafulla&query_place_id=ChIJW3msEAAt9I4R9eq6YTaQRGQ'
const teresita=ubicacion+'Villa+Teresita&query_place_id=ChIJz1ILHAAt9I4RGBiyCv6SXyg'
const systemed='https://www.invima.gov.co/biblioteca/download/145728#page=89'

// El paso del interior de la 49D se reduce a algo más de dos metros.
// En los dos lados se omiten balcones y portones vehiculares.
function peatonal(d,q,l){
 const i=q.frentePropio,[x,z]=q.p[i],[m,n]=q.p[(i+1)%q.p.length]
 const w=hypot(m-x,n-z),a=atan2(z-n,m-x),C=cos(a),S=sin(a)
 const u=(x+m)*.5*C-(z+n)*.5*S,v=(x+m)*.5*S+(z+n)*.5*C
 const b=(t,y,k,an,h,f,c)=>d.caja(u+t,y,v+k,an,h,f,0,c)
 const cal=0xf0ede5,metal=0x4f5454,azul=0x536e76
 d.orientar(q.x,q.z,a)
 const umbral=cota(q.x+u*C+v*S,q.z-u*S+v*C)-cota(q.x,q.z)+.093
 if(q.garaje)b(2.69,-.305,.022,w-5.38,1.45,.111,0xb8ab9e)
 else b(0,-.305,.022,w,1.45,.111,0xb8ab9e)
 b(0,umbral+1.169,.058,1.558,2.409,.136,metal)
 b(0,umbral+1.177,.131,1.314,2.248,.043,azul)
 b(0,umbral+2.451,.097,1.914,.139,.255,cal)
 b(0,q.h-.032,.04,w,.244,.167,cal)
 if(d.detalle){
  b(0,umbral+1.139,.16,.043,2.233,.036,cal)
  b(.121,umbral+1.123,.181,.033,.432,.045,cal)
  if(l>1.2)d.adoquin(u,v+l*.5,1.453,l,0xd1c5ad)
 }
 const vano=(x,y,an)=>{
  b(x,y,.051,an+.133,1.542,.144,cal)
  b(x,y,.122,an,1.395,.063,azul)
  if(d.detalle){
   b(x,y,.161,.04,1.447,.04,cal)
   b(x,y-.74,.112,an+.194,.072,.193,cal)
   b(x,y+.348,.17,an,.052,.039,cal)
  }
 }
 const cuenta=w>14?5:w>7?3:1
 for(let j=0;j<cuenta;j++){
  const x=w*((j+.5)/cuenta-.5),an=w>7?1.84:1.491
  if(j!==(cuenta-1)/2&&!(q.garaje&&j===0))vano(x,1.684,an)
  if(q.filas>1)vano(x,4.56,an)
 }
 d.orientar()
}

function frente(id,n,dir,fuente,nota,q,calle,mira,alta,l,s){
 const base=destinoPlanta(q,'villa-'+id,n,dir,fuente,nota+(q.garaje?'. Garaje provisional según una vista desde la sala.':'. Acceso y vanos estimados, sin foto exterior.'),calle,mira,alta)
 return {...base,pisosJuego:q.sinConteo?0:q.filas,dibujar(d){
  base.dibujar(d)
  if(q.sala)dibujarSala(d,q)
  if(q.garaje)garaje(d,q)
  if(!s)peatonal(d,q,l)
  else entrada(d,q,l,s)
  if(q.ala!=null)entrada(d,{...q,frentePropio:q.ala},5.962,-s)
 }}
}

export const villaEntreCarreras=[
 frente('49c-101-64','Tres pisos sobre la 49C','Carrera 49C #101-64 · probable',numero,
  'Tres plantas sobre un frente de 14,41 m',
  {x:-3757.8,z:-1132.8,h:9.36,filas:3,ancho:14.406,t:0xe1d6c2,frentePropio:0,
   p:[[-6.9,9.7],[7.5,9.3],[6.9,-9.8],[-7.5,-9.3]]},
  [-3755.038,-1109.983],[-3758.321,-1123.277],[-3759.222,24.717,-1108.502],8.168,1),
 frente('49d-101-87','Tres pisos junto a la celosía','Carrera 49D #101-87 · probable',numero,
  'La placa se alinea con este lado de tres niveles',
  {x:-3753.8,z:-1160,h:9.36,filas:3,ancho:13.9,t:0xe9dacc,frentePropio:2,
   p:[[-6.9,8.1],[7,8.1],[6.9,-8.2],[-7,-8.1]]},
  [-3750.213,-1181.475],[-3754.642,-1168.144],[-3754.376,24.68,-1182.809],8.051,-1),
 frente('102-49c-25','Tres niveles frente a Pravia','Calle 102 #49C-25 · probable',numero,
  'Frente de 15,61 m y tres plantas junto a la 49C',
  {x:-3883.8,z:-1154.7,h:9.36,filas:3,ancho:15.608,t:0xe8e3da,frentePropio:0,
   p:[[5.9,11.7],[13,-2.2],[-5.9,-11.7],[-13,2.3]]},
  [-3863.615,-1149.968],[-3873.945,-1150.742],[-3864.322,24.808,-1145.586],4.618,-1),
 fila101(486,'49c-cruce-101','Dos alas junto a la 49C','Carrera 49C con calle 101',
  'Tejas y paños blancos a la izquierda de la hilera. Tres niveles en el mapa. Volumen alto retirado, puertas y ventanas estimados.',
  {x:-3691.9,z:-1108.9,h:9.36,filas:3,ancho:12.524,t:0xedece7,frentePropio:8,
   p:[[1.9,10.4],[4.3,5.4],[-0.4,3.1],[2.6,-2.9],[7.3,-0.7],[9.3,-5],[8.3,-5.5],[-2,-10.4],[-9.4,5]]},
  [-3703.421,-1091.934],[-3696.294,-1101.508],[-3700.262,24.576,-1088.913],6.545,1),
 frente('49c-lote-24535','Cuerpo de seis esquinas de la 49C','Carrera 49C entre 101 y 102','https://www.openstreetmap.org/way/751924493',
  'Se conserva el recorte del Distrito en el fondo. Altura sin medir',
  {x:-3737.8,z:-1127.7,h:6,filas:2,sinConteo:true,ancho:15.508,t:0xe9e2d8,frentePropio:4,
   p:[[8.916,-2.924],[3.103,-5.086],[3.556,-6.298],[-5.4,-8.9],[-9.4,4.6],[5.5,8.9]]},
  [-3747.249,-1108.74],[-3738.901,-1120.705],[-3751.686,21.68,-1108.601],8.722,-1),
 frente('49c-frente-14','Retiro junto al #101-64','Carrera 49C entre 101 y 102','https://www.openstreetmap.org/way/751924495',
  'Catorce metros de frente y fondo menor que el de sus vecinos. Altura sin medir',
  {x:-3773.9,z:-1131,h:6,filas:2,sinConteo:true,ancho:13.806,t:0xe2d6cf,frentePropio:0,
   p:[[-6.7,7.8],[7.1,7.4],[6.7,-7.9],[-7.2,-7.5]]},
  [-3770.245,-1110.609],[-3772.913,-1123.423],[-3766.054,21.552,-1109.366],8.268,-1),
 frente('49c-angosto','Fachada angosta de la 49C','Carrera 49C hacia la calle 102','https://www.openstreetmap.org/way/751924496',
  'Frente de 9,20 m. Altura sin medir',
  {x:-3791.4,z:-1130.8,h:6,filas:2,sinConteo:true,ancho:9.205,t:0xddd5c4,frentePropio:0,
   p:[[-4.3,9.4],[4.9,9.1],[4.4,-9.4],[-4.9,-9.1]]},
  [-3793.206,-1107.488],[-3791.624,-1121.533],[-3797.383,21.207,-1105.987],8.776,1),
 frente('49c-curva','Frente en curva','Carrera 49C hacia la 102','https://www.openstreetmap.org/way/751918070',
  'Volumen girado de 13,31 m de frente. Altura sin medir',
  {x:-3805.3,z:-1127.5,h:6,filas:2,sinConteo:true,ancho:13.309,t:0xe9e3d9,frentePropio:3,
   p:[[7.5,5.6],[5.8,-7.3],[-7.4,-5.6],[-5.7,7.3]]},
  [-3799.701,-1106.794],[-3803.648,-1121.147],[-3795.408,21.515,-1105.972],9.658,-1),
 frente('49c-frente-86','Dos pisos en la curva','Carrera 49C antes de la 102','https://www.openstreetmap.org/way/751918071',
  'Dos plantas y 8,60 m de frente',
  {x:-3817.6,z:-1125.6,h:6.24,filas:2,ancho:8.601,t:0xe7d7c3,frentePropio:0,
   p:[[-4.3,7.9],[4.3,7.8],[4.2,-7.8],[-4.3,-7.8]]},
  [-3820.654,-1104.606],[-3819.707,-1117.725],[-3824.862,21.162,-1103.193],7.797,1),
 frente('49c-rasante','Casa baja de la 49C','Carrera 49C junto a la calle 102','https://www.openstreetmap.org/way/751918069',
  'Planta de 7,40 m de frente con una pared compartida. Altura sin medir',
  {x:-3826.6,z:-1126.3,h:3.33,filas:1,sinConteo:true,ancho:7.401,t:0xefdfd2,frentePropio:3,medianeras:[2],
   p:[[3.7,7.8],[3.7,-7.9],[-3.761,-7.9],[-3.661,7.9]]},
  [-3823.848,-1104.278],[-3824.787,-1118.475],[-3819.677,17.952,-1102.97],9.415,-1),
 frente('49c-altafulla','Lindero de la 49C y la 102','Carrera 49C con calle 102',altafulla,
  'Marcador de Casa Altafulla sobre esta planta. La dirección indica la calle 102. Identidad y altura sin confirmar',
  {x:-3837.9,z:-1132.3,h:6,filas:2,sinConteo:true,ancho:18.1,t:0xe6e3dd,frentePropio:7,medianeras:[0],
   p:[[7.561,13.9],[7.461,-1.9],[4.1,-1.8],[3.9,-8.3],[-2.4,-8],[-2.3,-4.1],[-7.7,-3.9],[-10.5,14]]},
  [-3841.75,-1103.409],[-3840.382,-1118.344],[-3845.966,21.875,-1102.022],10.205,1),
 frente('102-intermedia','Casa entre dos frentes de la 102','Calle 102 entre 49C y 49D','https://www.openstreetmap.org/way/751918065',
  'Dos pisos junto al #49C-25',
  {x:-3876.6,z:-1168.5,h:6.24,filas:2,ancho:13.418,t:0xdfcdb1,frentePropio:0,
   p:[[5.1,10.2],[11.3,-1.7],[-5,-10.1],[-11.2,1.8]]},
  [-3858.099,-1161.25],[-3868.753,-1163.572],[-3854.97,21.523,-1164.303],5.555,1),
 frente('49d-102-15','Systemed · ubicación probable','Carrera 49D #102-15',systemed,
  'El registro oficial y el marcador coinciden en esta esquina de dos pisos. Ingreso sin confirmar',
  {x:-3871.1,z:-1184.2,h:6.24,filas:2,ancho:5.771,t:0xe7e8e6,frentePropio:14,
   p:[[-11.5,-0.5],[-7.4,1.7],[-8.2,3.2],[0.8,8],[0.3,8.7],[6.2,11.9],[11.4,2.2],[5.7,-0.9],[6.6,-2.6],[3.8,-4.1],[1.6,-0.2],[-0.2,-1.2],[2,-5.3],[-1.3,-7.1],[-2.4,-5.2],[-7.5,-7.9]]},
  [-3868.167,-1197.647],[-3876.05,-1190.75],[-3863.796,20.95,-1196.876],4.753,0),
 frente('102-esquina-49d','Casa larga de la 102','Calle 102 con carrera 49D','https://www.openstreetmap.org/way/751918073',
  'Dos niveles y costado largo hacia la calle',
  {x:-3838.7,z:-1160.1,h:6.24,filas:2,ancho:28.817,t:0xe3d2c7,frentePropio:5,
   p:[[-14,14.4],[-3.3,19.3],[7.9,-6.2],[5.6,-7.2],[6.1,-8.5],[-2,-11.8]]},
  [-3859.144,-1159.112],[-3847.384,-1157.307],[-3862.113,22.678,-1155.904],6.301,-1),
 frente('49d-entrantes','Volumen escalonado de la 49D','Carrera 49D junto a la 102','https://www.openstreetmap.org/way/751918066',
  'Dos pisos sobre una planta con dieciséis quiebres',
  {x:-3825,z:-1155.6,h:6.24,filas:2,ancho:6.103,t:0xd9cdbd,frentePropio:14,
   p:[[-7.6,-0.4],[-4.2,0.7],[-5.7,5.3],[-7.7,4.6],[-9.2,9.2],[-1.1,11.8],[0,8.5],[2,9.1],[3.8,3.4],[7.1,4.4],[10.6,-6.5],[5.7,-8.1],[6.3,-10],[2.4,-11.2],[1.8,-9.4],[-4,-11.3]]},
  [-3819.321,-1176.943],[-3826.1,-1165.95],[-3814.882,20.975,-1176.924],7.569,0),
 frente('49d-escalon','Casa estrecha de la 49D','Carrera 49D entre 101 y 102','https://www.openstreetmap.org/way/751918068',
  'Dos niveles y frente de 3,50 m que se ensancha al fondo',
  {x:-3808.3,z:-1155.8,h:6.24,filas:2,ancho:3.501,t:0xe1dad0,frentePropio:0,
   p:[[3.3,-6.8],[-0.2,-6.7],[-0.1,-1],[-3.1,-0.9],[-3.1,7.8],[3.4,7.8]]},
  [-3803.369,-1177.856],[-3806.75,-1162.55],[-3807.559,20.78,-1179.101],10.033,0),
 frente('49d-contigua','Casa de nueve metros de frente','Carrera 49D entre 101 y 102','https://www.openstreetmap.org/way/751918067',
  'Dos plantas y 21 m de fondo',
  {x:-3799.2,z:-1155.5,h:6.24,filas:2,ancho:9.001,t:0xe9dece,frentePropio:1,
   p:[[4.6,10.5],[4.5,-10.5],[-4.5,-10.4],[-4.4,10.6]]},
  [-3802.437,-1177.92],[-3799.713,-1165.944],[-3798.228,21.192,-1179.331],7.161,-1),
 frente('49d-retranqueo','Retranqueo sobre la 49D','Carrera 49D junto a la casa de la celosía','https://www.openstreetmap.org/way/751924499',
  'Dos tramos de fachada separados por un retiro de 2,50 m. Altura sin medir',
  {x:-3785.9,z:-1159.9,h:6,filas:2,sinConteo:true,ancho:10,t:0xe6d9c4,frentePropio:2,
   p:[[-5.9,14.4],[8,14.4],[7.9,-8.5],[-2.1,-8.5],[-2,-6],[-6,-6]]},
  [-3780.436,-1179.417],[-3782.43,-1168.4],[-3784.589,21.267,-1180.781],5.823,1),
 frente('49d-patio-u','Patio abierto de la 49D','Carrera 49D hacia la calle 101','https://www.openstreetmap.org/way/751924489',
  'Dos pisos alrededor de un patio que se estrecha hacia el fondo. Subdivisiones por comprobar',
  {x:-3721.9,z:-1160.4,h:6.24,filas:2,ancho:11.044,t:0xece1cd,frentePropio:7,medianeras:[3],ala:3,
   p:[[-1.9,-9],[-6.5,7.2],[-9.5,6.4],[-8,-8.7],[-19.1,-9.7],[-21.2,11.7],[2,17.5],[8.7,-5.9]]},
  [-3717.76,-1180.39],[-3719.104,-1168.027],[-3713.323,21.345,-1180.514],6.812,-1),
 frente('49c-101-giro','Frente girado de la 49C','Carrera 49C entre 101 y 102','https://www.openstreetmap.org/way/751924492',
  'Planta de 12,15 m de frente en el quiebre de la carrera. Altura sin medir',
  {x:-3721.4,z:-1123.4,h:6,filas:2,sinConteo:true,ancho:12.146,t:0xe0d2c9,frentePropio:0,
   p:[[-8.4,6.4],[3.2,10],[8.4,-6.4],[-3.3,-10]]},
  [-3730.986,-1103.502],[-3724.661,-1115.405],[-3727.424,21.428,-1100.968],8.533,1),
 fila101(491,'49c-101-larga','Torre blanca de la 49C','Carrera 49C junto a la 101',
  'Costado blanco, hileras de ventanas y equipos desde la calle 100. Estimación de ocho niveles equivalentes. Acceso y cara opuesta sin foto.',
  {x:-3707.2,z:-1117.7,h:24.96,filas:8,ancho:8.144,t:0xebecec,frentePropio:5,
   p:[[3.5,-14.1],[-2.4,-1.9],[-0.5,-1],[-2.7,3.7],[-3.8,3.2],[-6.4,8.5],[1,11.9],[11.6,-10.2]]},
  [-3712.479,-1095.735],[-3708.087,-1106.667],[-3716.887,39.913,-1096.259],6.833,-1),
 fila101(484,'101-giro-49d','Último alero junto a la 49D','Calle 101 con carrera 49D',
  'Extremo de la hilera junto al árbol. Cubierta y giro del frente contrastados. Portón y retorno estimados.',
  {x:-3674.3,z:-1145.6,h:7.621,filas:2,ancho:5.993,t:0xedece7,frentePropio:1,
   p:[[-8.9,1.961],[1.9,7.061],[4.5,1.7],[2.4,0.7],[4.5,-3.7],[-4.1,-7.9]]},
  [-3662.635,-1134.349],[-3671.1,-1141.2],[-3659.604,20.966,-1137.499],5.6,0),
 fila101(483,'101-pareada','Tejas junto al parque','Calle 101 entre 49C y 49D',
  'Dos pisos, ventana bajo teja y árbol delante del lindero. Puerta y paños del fondo estimados.',
  {x:-3678.1,z:-1136.3,h:7.585,filas:2,ancho:9.124,t:0xedece7,frentePropio:3,
   p:[[-7.8,-1.7],[0.2,2.2],[-1,4.8],[1.9,6.1],[5.9,-2.061],[5.7,-2.161],[-5.1,-7.261]]},
  [-3663.965,-1131.644],[-3674.428,-1133.833],[-3664.591,21.201,-1127.25],5.337,1),
 fila101(485,'101-patio','Casa del patio estrecho','Calle 101 entre 49C y 49D',
  'Faldón de teja y frente claro en la hilera. Dos pisos probables. Jardín, paso y ventanas estimados.',
  {x:-3683.45,z:-1127.92,h:7.362,filas:2,ancho:7.558,t:0xedece7,frentePropio:0,
   p:[[4.75,6.02],[8.05,-0.78],[5.15,-2.18],[4.05,0.22],[0.15,-1.58],[1.25,-3.98],[-2.45,-5.78],[-3.25,-4.08],[-4.15,-4.48],[-6.65,0.62]]},
  [-3670.654,-1118.039],[-3676.242,-1126.966],[-3667.614,21.084,-1121.18],3.923,-1),
 fila101(482,'101-retiro','Casa de la entrada retirada','Calle 101 antes de la 49C',
  'Alero de teja y ventana superior en la hilera. Dos pisos probables. Entrada y cerramiento estimados.',
  {x:-3686.8,z:-1120.7,h:7.354,filas:2,ancho:4.428,t:0xedece7,frentePropio:2,
   p:[[-0.7,3.9],[0.8,0.8],[4.1,2.3],[6,-1.7],[-3.5,-6.2],[-6.9,0.9]]},
  [-3669.652,-1120.078],[-3681.75,-1120.4],[-3670.232,20.849,-1115.677],5.98,0),
 frente('49d-teresita','Villa Teresita · frente probable','Carrera 49D #101-53',teresita,
  'Dos niveles con marcador de Villa Teresita. Linderos del conjunto por verificar',
  {x:-3703.3,z:-1157.7,h:6.24,filas:2,ancho:9.047,t:0xe9e2d4,frentePropio:4,sala:true,corte:3,medianeras:[3],
   p:[[-7.1,3.4],[-1.1,5.9],[0.9,1.4],[3.2,2.4],[6.3,-4.8],[-2,-8.4]]},
  [-3695.338,-1170.112],[-3700.677,-1164.095],[-3698.605,21.196,-1173.016],2.687,1),
 frente('49d-teresita-fondo','Patio interior junto a Villa Teresita','Carrera 49D cerca del #101-53','https://www.openstreetmap.org/way/751924487',
  'Dos plantas al fondo del paso. Relación con Villa Teresita por confirmar',
  {x:-3707.6,z:-1145.4,h:6.24,filas:2,ancho:9.585,t:0xefe0c9,frentePropio:1,
   p:[[-6.1,2.6],[2.3,6.2],[6.1,-2.6],[-2.2,-6.2]]},
  [-3690.754,-1168.011],[-3703.4,-1143.6],[-3684.713,23.135,-1165.402],1.07,0),
 frente('49d-teresita-lado','Costado largo junto al patio','Carrera 49D cerca del #101-53','https://www.openstreetmap.org/way/751924490',
  'Dos plantas en un cuerpo escalonado. Relación con Villa Teresita por confirmar',
  {x:-3691.6,z:-1149.3,h:6.24,filas:2,ancho:20.62,t:0xead9c9,frentePropio:4,garaje:true,corte:4,
   p:[[5.2,-6.2],[4.6,-4.9],[-0.1,-7.1],[0.5,-8.5],[-2,-9.7],[-10.9,8.9],[-4.4,12],[-2.9,8.9],[1.4,10.9],[8.8,-4.5]]},
  [-3692.244,-1168.694],[-3698.05,-1149.7],[-3698.18,23.135,-1171.534],1.07,0)
]

abrirSala(villaEntreCarreras.find(q=>q.id==='villa-49d-teresita'))

function hilera(id,nombre,x,z,rumbo,inclinacion,campo){
 villaEntreCarreras.find(q=>q.id===id).perspectivas.push({
  vista:'hilera',nombre,origen:[x,z],ojo:[x,1.686,z],rumbo,inclinacion,campo,encuadre:.93
 })
}
hilera('villa-49c-101-64','La curva de la 49C',-3730.986,-1103.502,-0.94452,-0.068,55)
hilera('villa-49d-101-87','Desde el patio abierto',-3717.76,-1180.39,-1.89138,-0.044,57)
hilera('villa-102-49c-25','Acera de la 102 frente a Pravia',-3859.144,-1159.112,-2.08546,-0.102,55)
hilera('villa-49c-cruce-101','Desde los retiros de la 49C',-3720.4,-1099.05,1.46918,-0.089,58)
hilera('villa-101-pareada','Hilera frente al parque',-3669.652,-1120.078,-0.3342,-0.055,57)
hilera('villa-49d-patio-u','El quiebre de la 49D',-3706.63,-1175.288,-2.09794,-0.095,57)
