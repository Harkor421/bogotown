// Entre carreras 49E y 50. Plantas de © colaboradores de OpenStreetMap.
// Los dos edificios de apartamentos tienen dirección y referencias de pisos.
// El alzado, los balcones y las circulaciones quedan como hipótesis.
import {casa} from './villaCasas49C.js'

const claro=0xede6d8,ceniza=0x9c9280,aluminio=0x939993,oscuro=0x313837
const celeste=[0x40565e,0x5e7678,0x809290,0x384f54,0x516571]
function paños({d,caja:b,barra,cristal},x,y,z,w,alto,n,i){
 const c=w/n
 b(x,y,z+.029,w+.185,alto+.167,.109,oscuro)
 if(!d.detalle){
  b(x,y,z+.102,w,alto,.062,celeste[i%5])
  return
 }
 const a=x-w*.5
 for(let j=0;j<n;j++){
  const m=a+c*(j+.5)
  b(m,y,z+.085,c-.049,alto,.056,celeste[(i+3*j)%5])
  if((i+j*2)%7<2){
   b(m-c*.214,y,z+.128,c*.482,alto-.059,.029,i%3?0xb5aaa0:0x9e927a)
   for(let k=-1;k<2;k++)b(m-c*.214+k*c*.118,y,z+.142,.037,alto-.061,.032,0x908478)
  }
 }
 for(let j=0;j<=n;j++)b(a+j*c,y,z+.164,.045,alto,.087,aluminio)
 for(const s of [-1,1]){
  b(x,y+s*alto*.5,z+.139,w+.071,.057,.108,aluminio)
  b(x+w*s*.5,y,z+.219,.103,alto+.219,.359,claro)
 }
 b(x,y-alto*.5-.063,z+.213,w+.177,.109,.448,claro)
 b(x,y+alto*.5+.087,z+.183,w+.157,.152,.329,claro)
}

function balcon(t,x,y,z,w,vuelo,i,color,cristalino){
 const {d,caja:b,cristal}=t
 const fin=z+vuelo
 b(x,y,z+.5*vuelo,w+.182,.201,vuelo+.042,claro)
 b(x,y-.147,fin-.347,w+.145,.107,.226,color)
 b(x,y+.266,fin,w+.152,.358,.116,color)
 b(x,y+1.107,fin,w+.175,.071,.097,oscuro)
 for(let j=-2;j<=2;j++)b(x+j*w*.25,y+.731,fin,.05,.714,.074,oscuro)
 for(const s of [-1,1]){
  b(x+s*w*.5,y+.269,z+vuelo*.5,.121,.371,vuelo,color)
  b(x+s*w*.5,y+1.107,z+vuelo*.5,.066,.07,vuelo,oscuro)
 }
 if(!d.detalle)return
 if(cristalino){
  cristal(x,y+.718,fin-.048,w,.731,.029,0x83acb5)
  for(const s of [-1,1])cristal(x+s*w*.498,y+.718,z+vuelo*.5,.026,.721,vuelo,0x83acb5)
 }else for(let k=0;k<4;k++)b(x,y+.541+k*.141,fin,w,.032,.044,aluminio)
 if((i%4)===1){
  const a=x+.31*w
  b(a,y+.293,fin-.376,.553,.411,.506,0x926242)
  b(a,y+.494,fin-.376,.579,.063,.543,0xc59070)
  d.mata(t.u+a,y+.51,t.v+fin-.376,.756,i,0x668239)
 }
}
function acceso(t,x,z,w,k){
 const {d,caja:b}=t
 paños(t,x,1.256,z,w,2.729,4,7)
 for(const s of [-1,1]){
  b(x+s*(w*.5+.199),1.201,z+.213,.345,3.901,.488,k)
  if(d.detalle)b(x+s*.137,1.125,z+.276,.032,.638,.057,aluminio)
 }
 b(x,2.872,z+.981,w+1.155,.242,2.268,claro)
 b(x,2.741,z+1.054,w+.894,.072,1.953,k)
 for(let i=0;i<3;i++){
  b(x,-.16-.124*i,z+.487+.412*i,w+.646,.586,.715,ceniza)
  b(x,.136-.124*i,z+.487+.412*i,w+.678,.076,.761,claro)
 }
}
function rossini(t){
 const {d,caja:b,u,v}=t
 const w=13.28,T=28.08,barro=0xae7057
 acceso(t,8.569,0,3.844,barro)
 b(3.362,1.031,.129,5.351,3.346,.269,oscuro)
 if(d.detalle)for(let j=0;j<21;j++)b(3.362,-.417+j*.146,.316,5.249,.062,.092,0x616460)
 for(const x of [.321,6.336,12.981])b(x,1.101,.271,.501,4.004,.523,ceniza)
 for(let j=1;j<9;j++){
  const y=3.12*j
  paños(t,2.368,y+1.362,0,3.314,2.328,4,j)
  balcon(t,2.375,y,.018,3.86,j%2?1.256:1.097,j,barro,true)
  paños(t,6.512,y+1.613,0,2.304,1.241,3,j+3)
  paños(t,10.801,y+1.362,0,3.639,2.328,4,7+j)
  balcon(t,10.778,y,.018,3.927,1.256,5+j,barro,true)
  b(6.51,y+.318,.471,3.146,.527,.968,claro)
  b(6.514,y+2.397,.267,3.074,.188,.642,barro)
  if(d.detalle)for(const x of [5.136,7.881])b(x,y+1.421,.536,.141,1.822,.127,barro)
 }
 for(const x of [4.69,8.326])b(x,15.684,.54,.55,25.41,1.116,barro)
 b(w/2,T,.574,w+.177,.372,1.348,claro)
 // Remate de la terraza, casetón de escalera y cuarto de instalaciones.
 b(7.51,T+1.102,-13.72,5.084,2.4,4.981,ceniza)
 b(7.51,T+2.36,-13.72,5.483,.247,5.29,claro)
 b(7.519,T+1.081,-11.169,1.23,2.13,.131,oscuro)
 b(w/2,T+.401,-.118,w,.853,.154,claro)
 for(const x of [.22,12.987])b(x,T+.397,-10.281,.192,.838,20.44,claro)
 b(w/2,T+.393,-20.15,w,.847,.166,claro)
 for(const a of [2,6.12,10.24])for(const r of [-7.62,-2.87])b(a,T+1.281,r,.152,2.639,.177,oscuro)
 for(let i=0;i<14;i++)b(1.84+.66*i,T+2.658,-5.234,.142,.189,5.293,0x896852)
 for(const m of [1.589,11.384]){
  b(m,-.131,2.402,1.996,1.056,1.399,barro)
  d.mata(u+m,.404,v+2.38,1.381,m,0x4c7736)
 }
}
function conchy(t){
 const {d,caja:b,u,v}=t
 const piedra=0xbb8c6e,T=15.6
 acceso(t,3.801,0,3.142,piedra)
 for(let j=0;j<5;j++){
  const y=3.12*j
  for(const [x,z,an] of [[-5.679,1.662,3.347],[-1.741,1.662,2.589],[9.219,-4.28,2.695],[14.058,-4.28,3.657]]){
   paños(t,x,y+1.489,z,an,2.089,3,j+Math.floor(x+6))
   if(j&&an>3)balcon(t,x,y+.281,z,an+.263,1.04,j+(x<0?0:2),piedra,false)
  }
  if(j){
   paños(t,2.01,y+1.693,0,1.944,1.491,2,j+2)
   paños(t,5.202,y+1.487,0,2.328,2.009,3,j+4)
   b(3.561,y+.261,.258,6.907,.272,.588,claro)
  }
 }
 b(-3.753,T,2.128,8.642,.22,1.241,claro)
 b(11.952,T,-3.839,9.561,.22,1.173,claro)
 b(4.146,T+.869,-10.673,4.41,1.789,4.101,piedra)
 b(4.146,T+1.804,-10.673,4.656,.176,4.442,claro)
 for(const [x,z,w] of [[-3.832,1.52,8.051],[3.57,-.101,7.291],[11.93,-4.376,9.273]]){
  b(x,T+.329,z,w,.679,.169,ceniza)
  b(x,T+.692,z,w+.064,.083,.258,claro)
 }
 for(const m of [-5.562,-1.539,6.351]){
  const z=m<0?3.54:1.353
  b(m,-.153,z,2.771,1.12,1.251,claro)
  for(const i of [-1,0,1])d.mata(u+m+i*.72,.393,v+z,1.051,m,.5<m?0x749246:0x56713a)
 }
}

export const villaDosAlturas=[
 casa({x:-3698.1,z:-1299.3,h:28.08,filas:9,pisos:9,portada:true,t:0xd2b8a1,ancho:13.28,frentePropio:0,medianeras:[1],
  p:[[-6.5,-10.4],[-12.2,1.6],[6.4,10.4],[11.9,-1.8]]},
  'rossini','Edificio Rossini · probable','Calle 101C #49E-74',
  'https://es.scribd.com/doc/92711447/ESPECIFICACIONES-TECNICAS-EDIFICIO-ROSSINI',
  'La dirección y el marcador de la esquina coinciden con la planta. Nueve pisos en el anuncio, diez en la memoria inicial. Frente, terraza y acabados pendientes de fotografía.',
  [-3716.889,-1308.184],[-3713.019,46.819,-1314.095],5.73,-1,rossini,[
   ["esquina","Esquina hacia la 50",-6.3,1.178,10.43,3.15,-1.18,-0.659,74],
   ["terraza","Volumen de la cubierta",12.4,35.7,-3.55,7.25,-10.92,0.712,66]
  ]),
 casa({x:-3672.2,z:-1255.5,h:15.6,filas:5,pisos:5,portada:true,medianeras:[3,9],t:0xe6d3bc,ancho:7.21,frentePropio:1,
  p:[[-9.2,9.9],[-8.5,8.4],[-1.9,11.3],[-0.1,7.4],[8.5,11.2],[11.9,3.6],[3.2,-0.2],[7.8,-10.5],[-6.2,-16.6],[-16.5,6.7]]},
  'bahia-conchy','Bahía Conchy · probable','Carrera 49E #101-44',
  'https://valortotal.com.co/edificio/barranquilla/carrera-49e-101-44',
  'Cinco niveles según las fichas. Asociación por el acceso de la 49E. Planta escalonada, balcones y acceso en posiciones estimadas, sin fotografía verificada del exterior.',
  [-3680.699,-1238.143],[-3674.809,32.339,-1234.146],4.07,1,conchy,[
   ["alas","Entrante del costado",9.017,6.921,6.41,1.959,0.171,-0.064,73]
  ]),
 casa({x:-3694.9,z:-1262.3,h:6.24,filas:2,pisos:2,t:0xd6b996,ancho:8.19,frentePropio:3,medianeras:[0],
  p:[[-2.2,13.9],[9.6,-10.4],[2.2,-13.9],[-9.6,10.4]]},
  '49e-profunda','Casa junto a Bahía Conchy','Carrera 49E al norte de la 101',
  'https://www.openstreetmap.org/way/751924503',
  'Frente estrecho. Cuerpo de unos 27 metros de fondo. Uso, acceso y medianeras por confirmar.',
  [-3707.098,-1236.834],[-3711.185,22.979,-1244.564],7.22,-1),
 casa({x:-3706.3,z:-1283.3,h:9.36,filas:3,pisos:3,t:0xd9ac87,ancho:16.02,frentePropio:0,medianeras:[1,3],
  p:[[-5.8,-11.5],[-12.6,3],[5.7,11.8],[12.8,-3]]},
  '101c-38','Cuerpo de tres pisos en la 101C','Calle 101C entre la 49E y la 50',
  'https://www.openstreetmap.org/way/846588725',
  'Tres pisos cartografiados y dos frentes de parcela contiguos. Los vanos y el acceso son estimaciones.',
  [-3724.844,-1291.932],[-3727.064,26.099,-1285.242],4.26,1),
 casa({x:-3712.8,z:-1266.8,h:6.24,filas:2,pisos:2,t:0xe8e0cc,ancho:14.85,frentePropio:3,medianeras:[2],
  p:[[-12,2.5],[5,11.1],[11.6,-2.7],[-5.2,-10.7]]},
  '101c-49e-patio','Retranqueo de la 101C','Calle 101C junto a la 49E',
  'https://www.openstreetmap.org/way/846588726',
  'Planta situada entre el volumen de tres niveles y la casa de esquina. Alzado y jardín estimados.',
  [-3732.085,-1276.405],[-3726.631,22.979,-1281.469],6.36,-1),
 casa({x:-3742.1,z:-1302.4,h:6.24,filas:2,pisos:2,t:0xe2c4af,ancho:20.4,frentePropio:0,medianeras:[3],
  p:[[5,13.7],[13.8,-4.7],[-5.2,-13.2],[-13.6,4.5]]},
  '101c-85','Casa del lado de la 102','Calle 101C hacia el #49E-85',
  'https://www.openstreetmap.org/way/846588719',
  'Planta de unos veinte metros de frente. La placa queda cerca del extremo de la parcela. No se sabe si corresponde a una administración compartida.',
  [-3723.975,-1293.727],[-3721.119,22.979,-1300.12],4.892,-1),
 casa({x:-3750.9,z:-1283.9,h:6.24,filas:2,pisos:2,t:0xd1b693,ancho:18.79,frentePropio:2,medianeras:[3],
  p:[[-4.7,-12.9],[-12.8,4.7],[4.6,12.9],[12.4,-4.2]]},
  '101c-45','Casa hacia el #49E-45','Calle 101C entre la 49E y la 50',
  'https://www.openstreetmap.org/way/846588721',
  'La guía comercial da esa dirección en la 101C. Las dos plantas, el retiro y el ancho orientan el modelo. Fachada y uso actual pendientes.',
  [-3733.093,-1275.304],[-3736.671,22.979,-1269.243],4.86,1),
 casa({x:-3725.4,z:-1252.8,h:6.24,filas:2,pisos:2,t:0xcac3b3,ancho:17.71,frentePropio:3,medianeras:[1],
  p:[[-7.7,6.2],[0.2,9.9],[7.8,-6.1],[-0.1,-9.8]]},
  '101c-esquina-49e','Esquina occidental de la 101C','Calle 101C y carrera 49E',
  'https://www.openstreetmap.org/way/1244655610',
  'Cuerpo en la curva de la 49E. Dos niveles de referencia, puertas y alzados estimados.',
  [-3739.941,-1259.654],[-3740.876,22.979,-1252.349],5.46,1),
 casa({x:-3715.3,z:-1251.9,h:6.24,filas:2,pisos:2,t:0xe4c4a5,ancho:8.33,frentePropio:0,medianeras:[3],
  p:[[-5.6,2.4],[2,5.8],[5.6,-2.5],[-2,-5.8]]},
  '49e-medianera','Casa corta de la 49E','Carrera 49E junto a la 101C',
  'https://www.openstreetmap.org/way/1244655611',
  'Planta de 8,3 por 9 metros. Medianera, acceso y frente provisionales.',
  [-3722.519,-1235.687],[-3727.365,22.979,-1241.996],6.33,-1),
 casa({x:-3727.6,z:-1356.4,h:6.24,filas:2,pisos:2,t:0xd8c4aa,ancho:13.83,frentePropio:1,
  p:[[-4.7,-6.8],[-10,4.4],[2.6,10.1],[9.9,-4.5],[4.3,-6.7],[2.7,-3.4]]},
  '50-101c-24','Frente de la 50','Carrera 50 #101C-24 · probable',
  'https://www.openstreetmap.org/way/846588728',
  'Retorno con saliente hacia la 102. Fachada pendiente de imagen identificable.',
  [-3736.089,-1338.563],[-3728.834,22.979,-1337.618],6.1,1),
 casa({x:-3716,z:-1345.6,h:6.24,filas:2,pisos:2,t:0xe7d6be,ancho:11.95,frentePropio:0,
  p:[[2.4,7.8],[7.3,-3.1],[-2.4,-7.8],[-7.6,2.8]]},
  '101c-50-7','Casa junto a la carrera 50','Calle 101C #50-7 · probable',
  'https://www.openstreetmap.org/way/846588729',
  'Esquina próxima a dos plantas más altas. Puerta, acabado y lado de la entrada estimados.',
  [-3702.732,-1339.466],[-3705.364,22.979,-1332.974],4.012,1),
 casa({x:-3683.1,z:-1286.7,h:6.24,filas:2,pisos:2,t:0xcfaf95,ancho:11.32,frentePropio:4,
  p:[[-9.6,6.8],[-4.1,9.4],[-1.3,3.8],[3.3,6],[9.6,-6.9],[-0.6,-11.8]]},
  '50-101-75','Casa del recorte trasero','Carrera 50 #101-75 · probable',
  'https://www.openstreetmap.org/way/751928677',
  'Once metros de ancho con un ajuste de más de seis en la parte posterior. Frente por verificar.',
  [-3672.845,-1308.029],[-3680.8,22.979,-1307.635],6.44,1),
 casa({x:-3668.3,z:-1281.7,h:6.24,filas:2,pisos:2,t:0xe6d1b9,ancho:7.87,frentePropio:6,
  p:[[-9.7,5.9],[0.7,10.9],[4.4,3.2],[5.2,3.6],[8.2,-2.7],[4.2,-4.7],[5.7,-7.8],[-1.4,-11.2]]},
  '50-101-59','Casa de frente escalonado','Carrera 50 #101-59 · probable',
  'https://www.openstreetmap.org/way/751928676',
  'Tres paños dan forma al frente irregular. Número de calle, vanos y accesos estimados.',
  [-3660.976,-1302.005],[-3655.738,22.979,-1296.736],5.931,-1),
 casa({x:-3647.4,z:-1246.7,h:6.24,filas:2,pisos:2,t:0xd4c7ab,ancho:14.98,frentePropio:2,
  p:[[10.2,-3.8],[-3.3,-10.3],[-10.2,3.8],[3.3,10.3]]},
  '49e-central','Casa sobre la carrera 49E','Carrera 49E entre 101 y 101C',
  'https://www.openstreetmap.org/way/677170738',
  'Cuerpo cuadrangular con dos niveles según el mapa. El acceso y los materiales se estiman.',
  [-3656.624,-1227.658],[-3648.66,22.979,-1228.063],6.1,1),
 casa({x:-3628.7,z:-1244.9,h:6.24,filas:2,pisos:2,t:0xd3aa8a,ancho:8.05,frentePropio:4,medianeras:[3],
  p:[[-3.7,-6.3],[-5.9,-1.8],[-4.7,-1.2],[-5.9,1.5],[3.7,6.2],[7.3,-1]]},
  '101-49e-21','Casa de la 101 junto al parque','Calle 101 #49E-21 · probable',
  'https://www.openstreetmap.org/way/751585041',
  'Planta con un entrante lateral. El punto de dirección se acerca a la esquina del cuerpo cartografiado.',
  [-3613.03,-1237.215],[-3617.842,22.979,-1231.795],5.32,1),
 casa({x:-3633.5,z:-1236.1,h:6.24,filas:2,pisos:2,t:0xe9dace,ancho:12.3,frentePropio:3,medianeras:[1],
  p:[[3.8,6.2],[7.2,-0.9],[-3.8,-6.3],[-7.3,0.9]]},
  '49e-101-8','Casa entre el parque y la 101','Carrera 49E #101-8 · probable',
  'https://www.openstreetmap.org/way/751585040',
  'Planta rectangular perpendicular a la carrera. Sin imagen del frente.',
  [-3641.166,-1220.16],[-3633.022,22.979,-1220.97],7.24,1),
 casa({x:-3617.6,z:-1260.4,h:6,filas:2,pisos:0,t:0xf1e3c7,ancho:15.89,frentePropio:0,
  p:[[1.1,12.9],[8.8,-1],[2.3,-4.5],[5.1,-9.5],[-1,-12.9],[-11.5,5.9]]},
  '50-l-101','Edificio en L junto a la 101','Carrera 50 con calle 101',
  'https://www.openstreetmap.org/way/677170747',
  'Planta en L con dos frentes de distinta longitud. Número de pisos, entradas y ventanas estimados.',
  [-3606.4,-1250.988],[-3607.741,22.739,-1243.728],2.476,1),
]
