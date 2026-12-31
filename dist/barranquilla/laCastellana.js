// La Castellana · fotografías de referencia del conjunto. Ver source/barranquilla/norte/laCastellana.md.
// ID OSM, x, z, normal de acceso al circuito privado (+Z), ancho, fondo,
// jardín posterior, retiro frontal y recortes izquierdo, derecho y de fondo.
const casas=[
 [677161632,-3191.2,-1382.2,1.22718,18.9,15.4,14.4,1.6,0,8.3,5.6],
 [677161633,-3198.4,-1361.7,1.1781,18.3,15.9,13.9,2.19,4.1,2.8,2.4],
 [677161634,-3204.1,-1342.1,1.20264,16.5,15,14,1.81,3.8,0,3.64],
 [677161635,-3211.1,-1322.8,1.19037,18.9,16.6,14,0.72],
 [677161654,-3271.8,-1343.2,1.54625,14.7,17.3,7.65,0.6,0,5.6,2.49],
 [677161655,-3274.4,-1327.2,1.53398,15.2,15.5,8.2,2.43],
 [677161656,-3275.7,-1310.7,1.52171,14.8,15.2,8.6,3.23],
 [677161657,-3277.4,-1295,1.53398,12.7,14.9,8.9,4.19],
 [677161658,-3249,-1293,3.03115,13.6,16.2,7.2,4.31,4.7,0,2],
 [677161659,-3232.8,-1290.5,3.0066,14.6,16,8,3.63,4.8,0,2.2],
 [677161660,-3216.9,-1287.6,2.95751,14.4,16.7,8,2.84,4.7,0,2.99],
 [677161661,-3201.8,-1282.5,2.8348,13.4,15.7,6.9,4.88],
 [683448795,-3165.2,-1300.5,-1.9635,15.1,15.4,11.3,3.2],
 [683448796,-3171.6,-1285.7,-1.97577,15.3,15.2,11.6,4.66],
 [683448798,-3158.8,-1314.8,-1.9635,15,15.3,10.9,3.48],
 [683448799,-3152.6,-1329.3,-1.97577,15.1,15.3,10.5,3.4],
 [683448800,-3139.9,-1354.8,-0.40497,15.1,15.9,7.5,5.13],
 [683448801,-3155.2,-1361.3,-0.3927,15.2,15.9,7.4,4.72],
 [683448802,-3170.9,-1367.7,-0.40497,15.1,16,7.4,3.99],
 [683448797,-3177.2,-1271,-1.98804,15.4,15.1,8.4,5.09]
]
const puerta=[-3176.6,-1388.3,2.750601125]
const crema=0xfff5de,moldura=0xf5e5c7,sombra=0x997d5e,teca=0x81523a
const muro=[0xf7df9a,0xf2d491,0xf8dc96,0xf4d591],baldosa=0xce9879
const teja=[0xb95837,0xbd613d,0xc36740,0xb95636]
const cristal=[0x58727a,0x527980,0x709299,0x446372,0x66878a,0x446572,0x78979b]
const pares=[-1,1]
const caja=d=>(x,y,z,w,h,f,c,a=0)=>d.caja(x,y,z,w,h,f,a,c)

// V10848 y 12930. Vistas de referencia en el codo junto a la nave
// comercial. El número de las viviendas no se distingue en los anuncios.
const esquina=casas.find(p=>p[0]===683448800),vecina=casas.find(p=>p[0]===683448799)
const rojo=0x9e443c,amarillo=0xf2d58e,hierro=0x3a3937,maceta=0xcbaa85
const hoja=0x4e7035,cesped=0x819650,gris=0x65635c
const punto=([,x,z,a],u,v)=>[x+Math.cos(a)*u+Math.sin(a)*v,z-Math.sin(a)*u+Math.cos(a)*v]
const rect=(p,x,z,w,f,alto)=>({
 poligono:[...punto(p,x,z),...punto(p,x+w,z),...punto(p,x+w,z+f),...punto(p,x,z+f)],alto
})
function matera(d,x,h,z,r,color=hoja){
 d.tronco(x,h+r*.592,z,r*.892,r*.677,r*1.24,maceta)
 d.tronco(x,h+r*1.234,z,r,r,.073,0xb6875d)
 d.mata(x,h+r*1.159,z,r*2.526,x-z,color)
}
function jarron(d,x,y,z){
 d.tronco(x,y+.064,z,.212,.212,.126,crema)
 d.tronco(x,y+.198,z,.143,.111,.166,moldura)
 d.esfera(x,y+.39,z,.257,.226,.257,0xc8b493)
 d.tronco(x,y+.557,z,.314,.284,.111,crema)
 d.mata(x,y+.548,z,.471,x+z,hoja)
}
function entradaEsquina(d,b,cx,f){
 // El arco del porche está por delante de la imposta rectangular.
 d.dintel(cx,4.788,f+.89,3.614,.728,1.557,0,0xe2c792)
 d.dintel(cx,4.837,f+1.682,3.644,.747,.166,0,crema)
 b(cx,5.264,f+1.622,3.884,.246,.474,crema)
 b(cx,5.427,f+.664,3.784,.092,2.309,amarillo)
 for(const s of pares){
  b(cx+1.658*s,2.297,f+1.451,.283,4.467,.54,amarillo)
  b(cx+1.658*s,4.489,f+1.453,.318,.154,.576,crema)
  b(cx+1.623*s,2.303,f+.841,.246,4.182,1.251,amarillo)
 }
 const piedra=0xdab99b
 b(cx,-.208,f+1.741,4.015,.652,3.554,piedra)
 b(cx,.065,f+1.336,3.282,.323,2.692,0xe4cbb0)
 b(cx,.218,f+.838,2.946,.214,1.727,0xefd7bd)
 // Césped elevado levemente sobre el carril y losetas de tres piezas.
 b(3.402,-.363,11.209,9.991,.612,7.785,cesped)
 b(8.662,-.302,7.472,2.668,.483,13.941,cesped)
 d.arbol(-1.517,14.126,6.51,'palma')
 d.arbol(5.775,9.894,5.442)
 d.arbol(8.639,8.146,5.639,'palma')
 if(!d.detalle)return
 // La carrocería gris ocupa la plaza izquierda. El coche de la foto
 // solo orienta el tamaño y la posición del modelo genérico del juego.
 d.adoquin(-4.424,12.322,5.633,9.154,0xb77863,.105)
 d.estacionado(-5.521,11.574,0,0x525668,.122,false,1.047)
 for(let j=0;j<3;j++)for(const k of [-1,0,1])
  b(cx+k*.467,-.024,11.943+j*.767,.45,.094,.421,0xd0a586)
 for(const s of pares){
  jarron(d,cx+1.709*s,.121,f+3.176)
  jarron(d,cx+1.434*s,.233,f+2.163)
  // Cuarterones de cada hoja de la puerta y sillas ligeras.
  for(const k of [-1,1]){
   b(cx+s*.542,.973+k*.509+.53,f+.322,.821,.941,.045,0xe4ddd0)
   b(cx+s*.542,.973+k*.509+.53,f+.352,.772,.886,.026,crema)
  }
  const x=cx+s*1.309
  b(x,.796,f+1.132,.363,.046,.388,hierro)
  for(const k of [-1,1]){
   d.viga(x+k*.163,.33,f+.972,x+k*.148,1.132,f+.936,.012,hierro)
   d.viga(x+k*.168,.33,f+1.327,x+k*.145,.789,f+1.264,.012,hierro)
  }
  b(x,1.108,f+.935,.327,.026,.024,hierro)
 }
 d.perfiles(5.149,1.738,f-1.071,2.794,2.378,.051,5,false,crema)
 d.perfiles(5.149,1.78,f-1.063,2.8,1.41,.048,3,true,crema)
 d.perfiles(5.149,4.738,f-1.067,2.527,1.592,.049,5,false,crema)
 for(let i=0;i<9;i++)b(7.168,.631+i*.58,f-1.21,.344+.142*(i%2),.548,.193,moldura)
 for(let i=0;i<6;i++)d.mata(3.662+i*.557,.03,f-.515,.626,.93*i,0x576333)
 d.tronco(6.901,.443,11.28,.033,.033,1.053,gris)
 d.tronco(6.901,.995,11.28,.069,.069,.179,0xf8e7c7)
}
// V10848, fotos 10 y 11. El carril termina frente a la malla y
// al costado sin ventanas altas de la vivienda perpendicular.
function giro(d,b){
 const piedra=0xc9beab,tierra=0x78583f
 // La parte que gira junto al seto tiene el mismo aparejo que el garaje.
 b(11.453,-.431,17.509,4.216,.569,4.967,cesped)
 b(-1.836,-.323,17.284,21.682,.502,4.298,0xd4a488)
 b(9.288,-.327,17.493,.608,.501,3.639,0xd4a488)
 b(.282,-.473,20.125,16.421,.591,1.385,tierra)
 b(3.658,-.078,15.167,10.479,.165,.155,piedra)
 b(-1.899,-.097,19.423,21.869,.175,.149,piedra)
 b(9.594,-.088,17.48,.164,.184,3.541,piedra)
 for(const [z,a] of [[15.432,-.728],[19.167,.728]])
  b(9.245,-.089,z,.921,.179,.155,piedra,a)
 for(let i=0;i<13;i++){
  const x=i*1.094-6.941
  d.tronco(x,.121,20.14,.061,.082,.653,0x58402d)
  b(x,.794,20.14,1.096,.889,.874,0x496735)
 }
 // Arbusto podado junto al césped y palma en el otro lado del carril.
 d.arbol(4.645,20.122,6.71,'palma')
 d.arbol(9.147,12.414,6.203)
 d.esfera(6.397,.429,14.489,.713,.694,.684,0x604634)
 d.esfera(6.407,1.069,14.473,.935,.611,.898,0x598041)
 if(!d.detalle)return
 d.adoquin(-1.836,17.288,21.681,4.296,0xd19a88,-.065)
 d.adoquin(9.287,17.489,.605,3.638,0xd19a88,-.068)
 // Ranura de evacuación, sendero y macetas junto al quiebre del bordillo.
 b(8.338,-.084,19.346,1.321,.118,.024,0x211f20)
 b(8.339,.006,19.413,1.342,.047,.22,gris)
 for(let i=0;i<5;i++)b(10.08+i*.429,-.127,18.461,.382,.073,1.192,0x8d816e)
 for(const [x,z,r,c] of [[6.481,19.922,.279,0xb94738],[7.128,19.941,.448,0x4c4d55],[8.691,19.947,.304,0x93a737]])
  matera(d,x,-.155,z,r,c)
 for(let i=0;i<25;i++){
  const x=i*.539-6.83
  d.esfera(x,1.117,19.916,.43,.172,.322,i%3?0x4d6c34:0x668441)
  d.mata(x,.508,19.796,.644,.29*i,i%4?0x486331:0x74894a)
 }
 // Curva de la jardinera y piedras blancas al pie del grupo de palmas.
 for(let i=0;i<13;i++){
  const a=i*.242+.055,x=6.521-1.61*Math.sin(a),z=12.812+1.912*Math.cos(a)
  d.tronco(x,-.046,z,.329,.325,.045,tierra)
  d.tronco(x+.328,-.051,z,.386,.371,.042,tierra)
 }
 for(let i=0;i<17;i++){
  const a=i*.192,r=.918-.133*(i%3)
  d.esfera(8.698+r*Math.cos(a),-.031,8.103+r*Math.sin(a),.17,.082,.14,i%2?0xc1b6a1:0xe3ddcc)
 }
 for(const [x,z,h,c] of [[8.428,8.13,2.274,0x517140],[8.946,8.416,1.663,0x31533a],
  [8.298,7.693,2.418,0x537951],[6.442,8.987,1.272,0x788c3b],[6.709,9.065,1.117,0x7d8a40],
  [12.763,14.701,.917,0x6b804a],[13.452,14.175,.984,0x909436],[13.271,15.084,.827,0x4b602a]])
  d.mata(x,-.078,z,h,x-z,c)
 for(let i=0;i<9;i++){
  const a=i*.741,x=6.409+Math.cos(a)*.65,z=14.478+Math.sin(a)*.636
  d.viga(6.424,.072,14.466,x,.967,z,.038,tierra)
  d.esfera(x,1.102,z,.298,.263,.313,i%2?0x4b7036:0x63854a)
 }
}
function costadoEsquina(d,b){
 giro(d,b)
 // La pantalla de malla verde se prolonga detrás del patio de la
 // casa perpendicular. Queda separada del muro de la nave comercial.
 b(15.914,1.277,6.157,.232,3.832,26.417,0xd7d4bd)
 b(15.908,3.116,6.157,.365,.136,26.478,0xaaa58b)
 b(11.59,1.27,-7.062,8.866,3.152,.222,rojo)
 b(7.538,1.462,.47,.232,3.246,15.066,rojo)
 b(16.558,1.144,20.213,.224,3.792,2.181,0xd7d4bd,.646)
 b(16.553,3.011,20.216,.287,.152,2.209,0xaaa58b,.646)
 if(d.detalle)d.verja(16.556,4.221,20.212,2.131,2.337,.021,-.925,0x59795e)
 for(let j=0;j<8;j++){
  const z=-5.411+j*3.297
  b(15.912,4.373,z-1.632,.083,2.591,.088,0x3c7153)
  if(d.detalle)d.verja(15.932,4.366,z,3.274,2.438,.019,Math.PI/2,0x59795e)
 }
 for(const y of [4.363,5.588])b(15.905,y,6.153,.079,.066,26.396,0x4a6a55)
 for(const [x,z,h] of [[12.122,4.363,6.04],[14.79,10.674,5.311],[13.172,14.592,5.914]])
  d.arbol(x,z,h,'palma')
 b(10.012,-.377,7.327,11.66,.57,14.99,cesped)
 b(12.701,-.423,15.899,6.149,.56,3.27,cesped)
 b(12.739,-.407,19.517,6.161,.51,2.267,cesped)
 for(let j=0;j<9;j++)d.esfera(14.931,.383,.729+j*1.632,.628,.7,1.137,0x456539)
 for(let j=0;j<8;j++)d.esfera(7.251+j*.943,.159,19.889,.702,.481,.583,0x486937)
 if(!d.detalle)return
 for(let j=0;j<8;j++){
  d.mata(14.105,-.104,1.54+j*1.612,1.011,j*.763,j%2?0x657c38:hoja)
  d.mata(8.114+j*.714,-.151,19.127,.52,j*.441,0x819138)
 }
}
function terrazaEsquina(d,b){
 // Jardín hacia la carrera 52. La losa y el césped quedan nivelados por
 // encima de la rasante más alta de este patio, a unos 19 cm del centro.
 b(0,-.153,-11.523,14.38,.733,7.564,0x7d973f)
 b(0,1.279,-15.34,14.633,3.31,.221,rojo)
 for(const s of pares)b(7.225*s,1.342,-11.579,.194,s<0?2.26:3.226,7.603,rojo)
 b(0,.169,-9.612,14.031,.222,3.682,0xd8b798)
 b(0,3.181,-9.595,14.119,.217,3.852,moldura)
 b(0,3.068,-11.477,14.201,.184,.242,crema)
 for(const x of [-6.697,-1.846,2.734,6.78])
  b(x,1.681,-11.211,.287,3.083,.294,amarillo)
 d.dintel(6.776,2.761,-9.533,3.472,.721,.279,Math.PI/2,amarillo)
 for(const x of [-5.963,-5.019,-4.263])d.arbol(x,-14.171,5.871+.114*x,'palma')
 if(!d.detalle)return
 // Corredera de cuatro paños, ventilador, lamas y juntas del pavimento.
 b(2.85,1.609,-7.997,6.906,2.647,.092,0x56635b)
 for(let i=0;i<=4;i++)b(-.609+i*1.733,1.609,-8.077,.053,2.651,.048,0xc9bfa8)
 for(let i=-13;i<=13;i++)b(i*.496,.283,-9.626,.009,.011,3.624,0xb0957e)
 for(let i=0;i<7;i++)b(0,.282,-8.141-i*.502,14.019,.012,.012,0xb0957e)
 for(let i=0;i<10;i++)b(0,3.036,-11.641-i*.147,14.056,.08,.136,0xe0d5bd)
 d.tronco(3.12,2.946,-9.697,.051,.051,.266,hierro)
 d.esfera(3.12,2.789,-9.697,.183,.1,.185,hierro)
 for(let i=0;i<3;i++)b(3.12,2.764,-9.697,1.472,.034,.132,hierro,i*Math.PI/3)
 const mimbre=0x9d6742
 for(const x of [.019,1.253]){
  b(x,.521,-10.264,.961,.461,.736,mimbre)
  b(x,.764,-10.255,.821,.142,.646,crema)
  b(x,.817,-10.614,.959,.572,.164,mimbre)
  b(x,.997,-10.491,.706,.328,.201,crema)
  for(const s of pares)b(x+s*.433,.76,-10.229,.089,.368,.759,mimbre)
 }
 b(5.341,.493,-9.512,.768,.392,2.43,mimbre)
 b(5.696,.821,-9.512,.177,.851,2.43,mimbre)
 for(let i=-1;i<=1;i++){
  b(5.299,.754,-9.512+i*.759,.661,.166,.736,crema)
  b(5.541,.977,-9.512+i*.759,.174,.467,.729,crema)
 }
 b(3.96,.463,-9.529,1.074,.322,1.687,mimbre)
 b(3.96,.658,-9.529,1.126,.074,1.731,0xc7ad89)
 matera(d,3.958,.695,-9.528,.141)
 // Franja curvada de grava bajo la luminaria, con arbustos y tiestos.
 for(let j=0;j<19;j++){
  const x=-6.686+j*.737,z=-14.651+.347*Math.sin(j*.741)
  d.esfera(x,.182,z,.69,.098,.672,0xc9b9a6)
  d.mata(x,.246,z-.049,.641+.141*(j%3),j*.39,j%2?hoja:0x6a872a)
 }
 for(const x of [-2.22,.062,2.496]){
  matera(d,x,.227,-13.871,.423)
  for(let j=0;j<6;j++)d.esfera(x+.191*Math.sin(j),1.054+.068*Math.cos(j),-13.842+.193*Math.cos(j),.093,.079,.112,0xe66e4f)
 }
 b(.138,2.121,-15.162,.207,.301,.163,gris)
 b(.138,2.113,-15.054,.173,.184,.078,crema)
}
function patioListones(d,b){
 // La comparación de dos ángulos sitúa los dos arcos, el bajante y la
 // pérgola en extremos opuestos de este jardín con cocina exterior.
 b(0,-.134,-13.115,14.768,.873,11.456,0x739736)
 b(0,.195,-8.941,14.521,.305,2.931,0xcda884)
 b(0,.336,-10.294,14.531,.058,.102,0xd7d3c4)
 b(0,1.823,-18.852,14.783,3.974,.193,0xb8b895)
 b(0,3.811,-18.843,14.815,.121,.304,0xd2caba)
 b(7.306,1.191,-13.116,.192,2.644,11.471,0x3f6734)
 // La foto lateral de V10848 muestra una viga amarilla, un paño
 // oscuro entre montantes y listones al otro lado del seto.
 b(-7.306,1.191,-17.178,.192,2.644,3.347,0x3f6734)
 b(-7.306,.654,-11.466,.192,1.644,8.162,0x507142)
 b(-7.332,2.266,-8.536,.12,1.749,2.239,0x61716d)
 b(-7.331,3.316,-8.546,.286,.498,2.476,amarillo)
 b(-7.326,2.967,-8.541,.279,.211,2.269,0x6c6353)
 for(const z of [-7.491,-9.593])b(-7.343,1.594,z,.208,3.101,.178,crema)
 if(d.detalle){
  b(-7.428,2.208,-8.443,.061,1.673,.066,hierro)
  for(const y of [3.369,3.85])b(-7.341,y,-.67,.022,.021,13.612,0xcdac7d)
  b(-7.621,6.216,-.691,.127,.113,14.473,gris)
  b(-7.347,5.92,-.66,.126,.075,13.672,crema)
  for(let i=0;i<6;i++)b(-7.55,6.132,-7.146+i*2.591,.249,.104,.058,gris)
 }
 const tecaClara=0xb47e59
 b(-3.026,1.857,-17.373,8.228,3.215,2.526,tecaClara)
 b(-3.025,3.562,-17.387,8.572,.293,2.971,0x61625e)
 for(const x of [-3.404,-1.188]){
  d.ventanaArco(x,1.906,-16.102,1.424,1.917,.176,0x77736c)
  d.ventanaArco(x,1.896,-15.979,1.149,1.625,.106,0x2c3432)
 }
 // Despacho cubierto, pérgola adosada y porche de la vivienda.
 b(-5.319,2.914,-12.353,4.021,.261,6.408,gris)
 b(-5.319,.16,-12.642,4.018,.396,6.831,0xb4967c)
 b(0,3.403,-8.478,14.714,.796,2.11,amarillo)
 for(const x of [-5.109,-.52,4.238]){
  d.dintel(x,2.704,-9.431,4.438,.76,.221,0,0xf0ebe1)
  b(x,1.61,-7.721,4.019,2.487,.086,0x586961)
  b(x,1.65,-7.787,.056,2.418,.092,crema)
  b(x,2.932,-7.787,4.07,.083,.109,crema)
  for(const s of pares)b(x+s*1.984,1.65,-7.787,.061,2.613,.114,crema)
 }
 for(const x of [-7.138,-2.869,1.836,6.588])b(x,1.654,-9.341,.246,2.832,.311,amarillo)
 if(!d.detalle)return
 for(let i=0;i<4;i++){
  const x=-5.448+i*3.632
  d.verja(x,4.757,-18.841,3.649,1.764,.022,0,0x446857)
  b(x-1.802,4.731,-18.866,.078,1.873,.079,0x396955)
  b(x,5.664,-18.87,3.661,.069,.064,0x396955)
 }
 for(let i=0;i<78;i++)b(i*.104-7.043,1.893,-16.079,.023,3.022,.069,0x7c4c36)
 for(let i=0;i<16;i++)b(-6.952+i*.223,3.083,-12.381,.097,.149,6.28,hierro)
 for(const z of [-15.434,-9.453])b(-7.073,1.608,z,.126,2.776,.124,hierro)
 for(let i=0;i<11;i++)b(-7.061,1.855+i*.16,-12.218,.11,.078,6.611,hierro)
 // Ventilador bajo el arco grande y bajante sobre la columna.
 d.tronco(4.049,2.861,-8.543,.041,.041,.346,hierro)
 d.esfera(4.049,2.668,-8.543,.153,.102,.148,hierro)
 for(let i=0;i<3;i++)b(4.049,2.63,-8.543,1.339,.029,.106,hierro,i*Math.PI/3)
 d.tronco(6.671,2.063,-9.53,.044,.045,3.493,crema)
 d.viga(6.671,3.749,-9.53,6.671,3.868,-7.737,.044,crema)
 d.tronco(6.671,5.04,-7.726,.045,.045,2.391,crema)
 for(const x of [-4.68,.012,4.68])d.perfiles(x,4.688,-7.71,2.29,1.344,.037,5,false,crema)
 b(-6.536,.787,-14.669,1.263,.899,2.301,gris)
 b(-6.53,1.247,-14.662,1.309,.057,2.363,hierro)
 b(-5.062,1.197,-12.62,1.211,.094,2.084,teca)
 for(const s of pares)for(const k of pares){
  b(-5.102+s*.461,.778,-12.62+k*.789,.06,.799,.059,hierro)
  b(-5.102+s*.881,.837,-12.62+k*.589,.484,.139,.537,0xbd6741)
  b(-5.102+s*1.09,1.023,-12.62+k*.589,.084,.415,.536,0xa95034)
  for(const i of pares)for(const j of pares)b(-5.102+s*.881+i*.194,.574,-12.62+k*.589+j*.214,.042,.482,.038,hierro)
 }
 for(let i=0;i<7;i++)b(5.026,.35,-8.511+i*.174,3.017,.021,.012,0x966749)
 for(const x of [-5.921,-4.111,-.113,.901])b(x,2.572,-16.037,.167,.213,.156,hierro)
 for(const [x,z,r] of [[4.14,-17.83,.779],[6.058,-17.708,.701],[-2.81,-10.011,.42],[-3.425,-15.412,.289]]){
  matera(d,x,.323,z,r)
  if(r>.5)d.mata(x,1.414,z,2.634,x,0x618339)
 }
 for(const x of [-1.612,.226,4.317]){
  d.tronco(x,.424,-15.479,.071,.071,.219,0x3d3836)
  d.tronco(x,.569,-15.479,.074,.074,.092,crema)
 }
}
// Puntos de vista independientes del emplazamiento de la portería.
function vista(p,vista,nombre,x,z,h,u,v,inclinacion,campo,encuadre){
 const [X,Z]=punto(p,x,z),[m,n]=punto(p,u,v)
 return {vista,nombre,origen:[p[1],p[2]],ojo:[X,h,Z],rumbo:Math.atan2(m-X,Z-n),inclinacion,campo,encuadre}
}
const limites=[
 // Coche, troncos del antejardín y tapia de malla.
 rect(esquina,-6.635,9.082,2.228,4.984,1.6),
 ...[[-1.517,14.126],[5.775,9.894],[8.639,8.146],[12.122,4.363],[14.79,10.674],[13.172,14.592]]
  .map(([x,z])=>rect(esquina,x-.211,z-.211,.422,.422,4)),
 rect(esquina,15.794,-7.07,.24,26.411,5.68),rect(esquina,7.143,-7.176,8.873,.239,2.9),
 {alto:5.55,poligono:[15.789,19.384,16.012,19.285,17.351,21.077,17.093,21.205]
  .flatMap((x,i,p)=>i%2?[]:punto(esquina,x,p[i+1]))},
 rect(esquina,7.422,-7.063,.232,15.066,3.1),
 rect(esquina,-7.491,19.699,14.232,.887,1.45),
 rect(esquina,5.719,13.796,1.367,1.343,1.57),
 rect(esquina,8.937,12.204,.42,.42,4),
 // Bordes y muebles de la terraza del muro rojo.
 ...[-5.963,-5.019,-4.263].map(x=>rect(esquina,x-.162,-14.33,.324,.321,3.81)),
 rect(esquina,-7.335,-15.459,14.67,.238,2.87),
 ...pares.map(s=>rect(esquina,s*7.225-.098,-15.354,.196,7.58,2.33)),
 ...[-6.697,-1.846,2.734,6.78].map(x=>rect(esquina,x-.144,-11.359,.288,.296,3.1)),
 rect(esquina,-.481,-10.704,2.236,.887,1.15),rect(esquina,4.936,-10.728,.864,2.439,1.21),
 rect(esquina,3.397,-10.395,1.126,1.731,0.736),
 // Caseta y porche del segundo patio.
 rect(vecina,-7.383,-18.964,14.766,.223,5.69),
 ...pares.map(s=>rect(vecina,s*7.306-.096,-18.84,.192,11.451,2.5)),
 rect(vecina,-7.171,-15.837,1.309,2.363,1.29),
 rect(vecina,-7.124,-18.716,8.231,2.689,3.702),rect(vecina,-6.269,-13.703,2.334,2.166,1.3),
 ...[-7.138,-2.869,1.836,6.588].map(x=>rect(vecina,x-.124,-9.501,.248,.319,2.94))
]

// Cara corta en la primera casa junto a Vizcaya. El paño claro y
// el vuelo del alero se ven parcialmente detrás de las palmas.
function casa51(d,b,l,f){
 b(-l+.121,4.657,-.542,.211,3.061,f-1.63,0xf3ecde)
 b(-l-.125,6.296,-.61,.482,.178,f-.563,crema)
 b(-l-.308,6.47,-.61,.164,.146,f-.566,0xc3774b)
 b(-l+.039,2.783,-f*.32,.182,.36,f*.25,0xd6c7b3)
 if(d.detalle)b(-l-.014,4.737,-f*.32,.137,2.899,.153,crema)
}
function muro51(d){
 d.orientar(-3297.4,-1282.8,-.11425)
 const b=caja(d)
 // Solo la coronación. El límite físico y el zócalo los aporta sectores.
 b(7.54,2.225,-.027,15.08,1.166,.255,0xe0cfb7)
 b(7.54,2.884,-.027,15.08,.153,.306,0xf0e9da)
 b(3.982,3.624,-.059,7.94,1.434,.158,0xeae8e1)
 b(3.982,4.391,-.059,7.94,.113,.241,crema)
 b(7.904,3.676,-.144,.286,1.845,.309,0xdfd2c0)
 d.orientar()
}
function casa(d,p){
 const [id,X,Z,a,w,f,patio,retiro,izq=0,der=0,corte=0]=p
 d.orientar(X,Z,a)
 const b=caja(d),alta=d.detalle,u=muro[id%4],t=teja[id%4]
 // El recorte del primer solar junto al ramal oeste deja libre
 // la curva de la vía. Se conserva el límite del patio trasero.
 const ajuste=id===677161654?1.23:0
 const lateral=w*.5,atras=.16-f*.5,frente=-atras-ajuste
 const diagonal=id===677161632
 // La primera casa deja libre el chaflán junto a la entrada. Las siguientes
 // conservan los retranqueos de la huella, incluidos los de un solo lado.
 const lado=id%2?1:-1
 const i=corte?izq:lado===1?w*.318:0
 const j=corte?der:lado===1?0:w*.318
 const x=(i-j)*.5,an=w-i-j-.37,r=corte||1.27,z=frente-r
 const alto=6.29,ala=6.44
 b(0,2.69,-(r+ajuste)*.5,w-.42,7.2,f-.32-r-ajuste,u)
 b(x,2.785,frente-r*.5-.18,an,7.31,r+.36,u)
 b(0,alto-.01,-(r+ajuste)*.5,w+.14,.224,f+.54-r-ajuste,crema)
 b(x,ala-.01,frente-r*.5-.62,an+.52,.223,r+2.11,crema)
 d.tejado(0,alto+.096,-(r+ajuste)*.5,w+.2,1.73,f+.67-r-ajuste,t)
 d.tejado(x,ala+.096,frente-r*.5-1.57,an+.63,1.06,r+4.08,t)
 // El chaflán se aproxima con tres gradas y una fascia sobre el borde real.
 if(diagonal){
  for(let n=0;n<3;n++){
   const h=(3-n)*r/4
   b(lateral-der+(n+.5)*der/4,2.73,z+h*.5,der/4,7.09,h,u)
  }
  const oblicua=Math.atan2(r,der),l=Math.hypot(r,der)
  b(lateral-der*.5-.09,2.7,frente-r*.5-.06,l,7.17,.21,u,oblicua)
  b(lateral-der*.5-.03,alto-.02,frente-r*.5,l+.1,.22,.67,crema,oblicua)
  for(let m=0;m<12;m++){
   const largo=der*(1-m/12)+.13
   b(lateral-der+largo*.5-.03,alto-.024,z+(m+.5)*r/12,largo,.197,r/12+.026,t)
  }
  const arco=(offset,y,w,h,c)=>d.ventanaArco(lateral-der*.5-.09+Math.sin(oblicua)*offset,y,
   frente-r*.5-.06+Math.cos(oblicua)*offset,w,h,.111,c,oblicua)
  for(const y of [1.731,4.83]){
   arco(.146,y,2.38,1.92,crema)
   arco(.218,y,2.154,1.714,cristal[1])
   if(alta)b(lateral-der*.5+.073,y,frente-r*.5+.174,.063,1.72,.057,crema,oblicua)
  }
 }
 // Ventanas con marco y cristal separados para recibir luz y reflejos.
 let v=id%7
 function ventana(cx,y,cz,l,h,normal=1,arco=true){
  const pieza=(yy,offset,ancho,altura,espesor,color)=>{
   if(arco)d.ventanaArco(cx,yy,cz+offset*normal,ancho,altura,espesor,color)
   else b(cx,yy,cz+offset*normal,ancho,altura,espesor,color)
  }
  pieza(y,.046,l+.24,h+.23,.156,crema)
  pieza(y,.127,l,h,.064,cristal[v++%7])
  if(!alta)return
  const z1=cz+.178*normal
  b(cx,y-h*.5-.089,cz+.133*normal,l+.38,.118,.355,moldura)
  b(cx,y,z1,.065,h+.013,.057,crema)
  b(cx,y+h*.29,z1,l+.014,.052,.064,crema)
  if(l>2.1)for(const s of pares)b(cx+s*l*.264,y-.043,z1,.052,h-.078,.045,crema)
 }
 for(const s of pares){
  if(p===vecina&&s<0)continue
  const ancho=s<0?i:j
  const cx=s*(lateral-ancho*.5)
  if(ancho>1&&!(diagonal&&s>0)){
   ventana(cx,4.82,z,ancho*.57,1.66)
   ventana(cx,1.7,z,ancho*.521,p===esquina?2.437:1.6,1,false)
   if(p!==esquina)b(cx,.535,z-.042,ancho-.44,.98,.167,0xd2a26c)
   if(p!==esquina)b(cx,1.06,z,ancho-.34,.105,.21,crema)
  }
  if(id===677161657&&s<0){casa51(d,b,lateral,f);continue}
  // Luz lateral alta. Se mantiene por dentro de los linderos de la hilera.
  b(s*(lateral-.184),4.69,-f*.154,.104,1.25,1.54,crema)
  b(s*(lateral-.12),4.69,-f*.154,.055,1.04,1.32,cristal[(v+1)%7])
  if(alta)b(s*(lateral-.08),4.69,-f*.154,.048,1.05,.051,crema)
 }
 // En la foto del estanque el garaje de la vivienda de enfrente está
 // a la derecha y el acceso tiene dos hojas claras con arco superior.
 const modelo=p===esquina,mano=modelo?1:lado
 const garage=x-mano*an*.217,acceso=x+mano*an*.283
 const porton=Math.min(5.34,an*.47),luz=Math.min(3.157,an*.282)
 ventana(garage,4.824,frente,Math.min(2.43,porton*.58),1.863)
 b(garage,1.302,frente+.049,porton+.33,2.757,.16,crema)
 b(garage,1.249,frente+.136,porton,2.503,.081,0xe8e4df)
 b(garage,2.971,frente+.214,porton+.574,.574,.729,u)
 b(garage,3.273,frente+.254,porton+.661,.133,.798,crema)
 d.tejado(garage,3.338,frente+.075,porton+.758,.403,1.521,t)
 for(let i=0;i<4;i++)b(garage+porton*(i-1.5)*.241,2.283,frente+.193,porton*.205,.184,.048,0x484940)
 // Vano alto con imposta, celosía de la sobrepuerta y jambas laterales.
 d.ventanaArco(acceso,2.681,frente+.078,luz+.478,4.88,.17,crema)
 d.ventanaArco(acceso,2.634,frente+.168,luz+.213,4.642,.068,0xcfad72)
 d.ventanaArco(acceso,3.655,frente+.222,luz*.807,1.758,.056,crema)
 d.ventanaArco(acceso,3.646,frente+.263,luz*.747,1.614,.058,0x3c4951)
 b(acceso,1.579,frente+.215,luz*.817,2.499,.184,0xf6f1ea)
 b(acceso,2.812,frente+.299,luz*.838,.141,.17,crema)
 b(acceso,3.643,frente+.309,.063,1.577,.071,crema)
 b(acceso,5.331,frente+.351,luz+.792,.214,.83,crema)
 d.tejado(acceso,5.446,frente-.128,luz+.981,.482,1.923,t)
 b(garage,-.159,frente+retiro*.5,porton+.407,.493,retiro+.25,baldosa)
 const fondo=Math.min(1.33,retiro*.814)
 if(modelo){entradaEsquina(d,b,acceso,frente);costadoEsquina(d,b)}
 else for(let j=0;j<3;j++){
  const l=fondo*(1-j*.229)
  b(acceso,.119*j-.075,frente+l*.5,luz+.214-j*.059,.385,l,0xe1c19d)
 }
 if(alta){
  for(let m=1;m<=6;m++)b(garage,m*.336,frente+.189,porton,.024,.03,0xb2a98f)
  b(garage,1.238,frente+.196,.044,2.48,.064,moldura)
  b(acceso,1.59,frente+.318,.022,2.426,.026,sombra)
  b(acceso,4.021,frente+.314,luz*.734,.053,.061,crema)
  b(acceso,5.082,frente+.198,.22,.228,.213,moldura)
  for(const s of pares){
   d.viga(acceso,4.031,frente+.329,acceso+s*luz*.242,4.292,frente+.329,.029,crema)
   b(acceso+s*.068,1.407,frente+.347,.046,.462,.078,0x735b42)
   b(acceso+s*luz*.201,3.59,frente+.31,.047,1.447,.059,crema)
   b(acceso+s*(luz*.5+.172),2.33,frente+.189,.226,4.443,.29,u)
   const u1=garage+s*(porton*.5+.184)
   b(u1,2.523,frente+.276,.149,.374,.158,0x4e4036)
   b(u1,2.541,frente+.371,.131,.159,.074,0xffedbf)
   if(modelo)continue
   const maceta=acceso+s*(luz*.5-.101),v=frente+fondo*.795
   d.tronco(maceta,.208,v,.188,.133,.171,crema)
   d.tronco(maceta,.422,v,.149,.094,.319,moldura)
   d.esfera(maceta,.609,v,.274,.187,.274,moldura)
   d.tronco(maceta,.726,v,.291,.273,.088,crema)
   d.esfera(maceta,.806,v,.212,.139,.231,0x6d8037)
  }
  // Juntas claras de las esquinas, visibles sobre el amarillo pálido.
  for(let i=0;i<10;i++)b(x+lado*(an*.5-.142),.53+.549*i,frente+.101,.284+.143*(i%2),.514,.171,0xf1e5ce)
  const n=modelo?0:Math.floor((retiro-fondo)/.566)
  for(let i=0;i<n;i++)b(acceso,.097,frente+fondo+.281+i*.567,1.164,.103,.348,0xd6b493)
 }
 // La terraza y los arcos del jardín quedan al opuesto de la calle interna.
 for(let k=-1;k<=1;k++){
  ventana(k*w*.31,4.792,atras,w*.172,1.75,-1)
  if(p!==vecina&&!modelo)ventana(k*w*.31,1.608,atras,w*.218,2.52,-1,k!==1)
 }
 if(modelo||p===vecina){
  if(modelo)terrazaEsquina(d,b)
  else patioListones(d,b)
  d.orientar()
  return
 }
 b(0,3.172,atras-.32,w-.6,.179,1.197,moldura)
 b(0,-.142,atras-.759,w-.7,.614,1.72,0xdab692)
 b(0,-.264,atras-patio*.5,w-.94,.68,patio,0x699141)
 b(0,.631,atras-patio,w-1.17,2.513,.348,0x993f38)
 const planta=.315*w*lado
 d.arbol(planta,atras-patio+1.69,4.7+id%5*.348,'palma')
 if(id===677161634){
  d.arbol(-5.482,frente+1.148,4.728,'palma')
  d.arbol(-7.383,frente-.417,6.67)
 }else if(retiro>2.21)d.arbol(x<0?w*.364:-w*.364,frente+retiro*.519,3.44+id%4*.37)
 if(alta){
  b(0,.17,atras-1.593,w-.76,.045,.105,crema)
  for(const s of pares){
   b(s*(lateral-.72),.509,atras-patio*.5,.27,2.12,patio,0x637b3d)
   b(s*w*.155,2.44,atras-.212,.161,.282,.17,0x403b35)
   d.tronco(s*w*.401,.445,atras-.6,.352,.31,.59,0x5b4d3d)
   d.esfera(s*w*.401,1.101,atras-.6,.416,.638,.423,0x557536)
  }
  if(retiro>2)for(const s of [-1,0,1])
   d.esfera((x<0?w*.365:-w*.365)+s*.671,.437,frente+.78,.543,.414,.476,s===0?0x873e35:0x6e8932)
 }
 d.orientar()
}

function acceso(d){
 d.orientar(...puerta)
 const b=caja(d),metal=0x60574b
 // 7,40 m libres entre pilas. La caseta de escala peatonal y los acabados
 // se han estimado. No hay un rótulo verificado de esta entrada.
 for(const s of pares){
  b(3.912*s,1.351,-.389,.424,4.37,.832,muro[1])
  b(3.912*s,.372,-.389,.455,1.456,.905,0xbc9368)
  b(3.912*s,1.138,-.389,.515,.119,.991,crema)
  b(1.85*s,.209,-.332,3.691,.474,.162,metal)
  b(1.85*s,2.291,-.332,3.691,.124,.159,metal)
  b(1.85*s,.654,-.332,3.691,.097,.131,metal)
  b(.049*s,1.28,-.332,.094,2.165,.155,metal)
  const n=d.detalle?22:10
  for(let i=0;i<n;i++)b(3.7*(i+.5)*s/n,1.326,-.348,.078,1.942,.076,metal)
 }
 b(-5.416,.975,-1.608,2.662,4.312,3.224,muro[1])
 b(-5.416,1.921,.019,2.25,1.42,.123,cristal[3])
 b(-4.09,1.921,-1.674,.087,1.42,2.409,cristal[3])
 b(-5.416,1.131,.063,2.518,.119,.548,moldura)
 b(-5.416,3.213,-1.55,3.18,.229,3.922,crema)
 b(-5.416,3.387,-1.55,3.199,.111,3.935,sombra)
 b(0,3.45,-.542,8.42,.211,1.83,moldura)
 b(0,3.614,-.542,8.52,.135,1.931,crema)
 if(d.detalle){
  for(const x of [-6.414,-5.41,-4.426])b(x,1.921,.104,.061,1.426,.066,metal)
  b(-5.403,1.921,.111,2.201,.061,.073,metal)
  b(-5.41,.744,.044,1.138,.383,.104,0x403d37)
  d.panel(-5.41,.744,.119,0,1.018,.275,'castellana-placa',g=>{
   g.textAlign='center';g.textBaseline='middle'
   g.fillStyle='#f8f3df';g.font='bold 99px Arial'
   g.fillText('98 - 105',512,68,983)
  })
 }
 d.orientar()
}

const [X,Z,a]=puerta
const entradaX=X+12*Math.sin(a)+4*Math.cos(a),entradaZ=Z+12*Math.cos(a)-4*Math.sin(a)
export const laCastellana=[{
 id:'buena-la-castellana',n:'Conjunto Residencial La Castellana',dir:'Carrera 52 #98-105',
 alcance:'Casas, garaje y patios de referencia. Ubicación de las dos viviendas estimada dentro del conjunto',fuente:'https://img.fazwaz.com/eyJidWNrZXQiOiJwcmQtbGlmdWxsY29ubmVjdC1iYWNrZW5kLWIyYi1pbWFnZXMiLCJrZXkiOiJpbmdlc3RlclwvMGI3MmEzODktY2QxMi00MmVkLWIxMmQtZGY5M2YxZmYxNWRkXC83ZWUyMWUxZTQyYWE1ZDUxYTE1Y2I5OWZlNmY3OGEwZTQ5NWZlMmE4NjZiNjVkNTk1Y2NhOTQzMTA5OTJkMjlkLmpwZWciLCJlZGl0cyI6eyJyb3RhdGUiOm51bGx9fQ==',
 residenciaPropia:697896845,x:entradaX,z:entradaZ,
 a:-a-.474,elevacion:-.089,radio:231,
 solidos:limites.map(s=>s.poligono),altosSolidos:limites.map(s=>s.alto),alto:5.71,
 perspectivas:[
  {vista:'entrada',nombre:'Portería',origen:[entradaX,entradaZ],
   ojo:[entradaX,1.65,entradaZ],
   rumbo:-a-.474,inclinacion:-.089,campo:44,encuadre:.61},
  vista(esquina,'porche','Garaje y porche',2.573,18.911,1.464,-1.346,7.345,-.083,51,.767),
  vista(esquina,'costado','Final del carril privado',-2.671,16.946,1.438,13.48,16.871,-.079,56,.818),
  vista(esquina,'antejardin','Porche y antejardín',-.369,17.514,1.47,6.706,7.685,-.109,58,.812),
  vista(esquina,'terraza','Terraza del jardín',-2.547,-10.043,1.831,4.931,-8.938,.039,53,.693),
  vista(esquina,'jardin','Jardín del muro rojo',5.906,-11.799,1.893,-2.879,-13.982,.053,51,.725),
  vista(vecina,'arcos','Galería de dos arcos',-5.851,-10.333,2.081,2.268,-14.838,.109,54,.782),
  vista(vecina,'pergola','Patio y pérgola',6.141,-14.619,1.946,-.777,-10.072,-.056,57,.705)
 ],
 ocultar:casas.map(([,x,z])=>[x,z]),
 dibujar(d){
  for(const p of casas)casa(d,p)
  muro51(d)
  acceso(d)
 }
}]
