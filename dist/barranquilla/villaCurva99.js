// Dos tramos de la 49D y la curva de la 99. Las ventanas de cada lindero
// y los pasos entre cuerpos se deciden sobre las plantas del barrio.
import {casa as levantar,marfil,nieve,alum,acero} from './villaCasas49C.js'
import {cota} from './terreno.js'
import {destinoPlanta} from './plantasNorte.js'
import {alero,vano} from './villaPatios50.js'
const {cos,sin,hypot,atan2}=Math
const barro=0x93503c,losa=0xb49b80,hierro=0x413d38

function casa(q,id,n,dir,fuente,nota,calle,arriba,l,s,arte,vistas){
 const i=q.frentePropio,[x,z]=q.p[i],[m,v]=q.p[(i+1)%q.p.length],a=atan2(z-v,m-x)
 function altura(u,w){return cota(q.x+x+cos(a)*u+sin(a)*w,q.z+z-sin(a)*u+cos(a)*w)-cota(q.x,q.z)}
 q.portada=true
 const det=k=>arte(k,q,l,s,altura)
 const t=levantar(q,id,n,dir,fuente,nota+' Alzado provisional sin verificación fotográfica.',calle,arriba,l,s,det,vistas)
 if(arte===doble){
  // El centro de cada toma queda en la puerta, fuera de la junta
  // entre la entrada y el garaje donde solo se veía el muro de fondo.
  const m=q.ancho*(.5+s*.074)
  t.a=atan2(q.x+x+m*cos(a)-t.x,t.z-q.z-z+m*sin(a))
 }
 const p=patios[id]
 if(!p)return t
 const anexo=destinoPlanta(p,'villa-'+id+'-fondo',n,dir,fuente,nota,calle,[p.x,p.z],arriba)
 t.ocultar.push([p.x,p.z])
 const dibujar=t.dibujar
 t.dibujar=d=>{dibujar(d);anexo.dibujar(d)}
 return t
}

// Un pórtico en cada extremo deja visibles los dos anchos de jardín.
export function doble(k,q,l,s,h){
 const {caja:b,d,u,v,barra}=k,w=q.ancho,x=w*.5
 const puerta=x+s*.074*w,r=x-s*.279*w,a=x+s*.284*w
 const y=h(puerta,.5)+.15,m=h(r,.2)
 b(x,3.094,.438,w+.173,.191,1.09,nieve)
 b(x,5.994,.501,w+.247,.201,1.165,marfil)
 b(puerta,y+1.137,.133,1.992,2.314,.346,losa)
 d.caja(puerta+u,y+1.127,v+.319,1.651,2.258,.068,0,0x854f38,'chapa')
 b(puerta-.531*s,y+1.181,.419,.044,.57,.076,acero)
 b(puerta,y+2.417,.652,2.592,.174,1.397,nieve)
 for(let i=0;i<2;i++)b(puerta,y-.38-i*.11,.568+i*.586,2.118+i*.319,.71,.642,0xd9cfbf)
 const luz=Math.min(w*.325,5.5)
 b(r,m+1.049,.073,luz+.3,2.375,.236,marfil)
 b(r,m+1.012,.218,luz,2.24,.103,0x494846)
 if(d.detalle)for(let j=0;j<16;j++)b(r,m+.051+j*.134,.286,luz,.093,.063,0xa8977c)
 vano(k,a,1.494+h(a,.25),w*.21,1.663,0x527077)
 for(const e of [r,a]){
  const an=e===r?w*.289:w*.235
  vano(k,e,4.531,an,2.173,0x435863)
  b(e,3.303,.745,an+.628,.186,1.546,marfil)
  b(e,4.249,1.462,an+.384,.073,.067,hierro)
  for(const lado of [-1,1]){
   const t=e+lado*(an/2+.173)
   b(t,3.787,1.462,.064,.958,.066,acero)
   b(t,4.257,.803,.051,.058,1.31,hierro)
  }
  if(d.detalle)for(let j=0;j<=14;j++)b(e+(j/14-.5)*an,3.796,1.452,.03,.881,.039,hierro)
 }
 for(let i=-2;i<=2;i++){
  const x=puerta+i*.227
  b(x,4.57,.16,.114,2.819,.485,q.t)
  b(x,4.57,.411,.091,2.722,.039,barro)
 }
 for(let i=0;i<4;i++){
  const e=puerta+s*(1.32+.319*i)
  b(e,1.517,.338,.195,3.014,.714,0xccbca6)
 }
 for(const e of [.144,w-.144,puerta-1.141,puerta+1.141]){
  const y=h(e,l)
  b(e,y+.689,l,.224,1.984,.241,marfil)
  b(e,y+1.701,l,.267,.084,.279,0xbca485)
 }
 for(const e of [a,r]){
  const z=h(e,l),an=Math.min(w*.333,5.75)
  for(let i=0;i<3;i++)b(e,z+.164+i*.585,l,an,.05,.055,alum)
  if(d.detalle)for(let i=0;i<23;i++)b(e+an*(i/22-.5),z+.671,l,.031,1.448,.044,alum)
 }
 for(const e of [-1.044,1.044])d.adoquin(u+r+e,v+l/2,.67,l-.044,0xb9aba0)
 if(d.detalle){
  const x=a-.73*s
  d.arbol(u+x,v+l*.618,3.973,'palma')
  for(let j=-1;j<2;j++)d.mata(u+a+j*.78,h(a,l*.73)+.096,v+l*.73,.731+.115*j,s*j,0x4d7938)
  for(let i=0;i<6;i++){
   const z=(i+.5)*l/6
   b(puerta,h(puerta,z)-.11,z,1.72,.319,.142*l,0xbda998)
  }
 }
}

// Marquesina ventilada. La salida lateral queda libre de piezas en el piso.
function sombra(k,q,l,s,h){
 const {d,caja:b,u,v}=k,w=q.ancho,r=w*(s<0?.334:.666),x=w*(s<0?.817:.183)
 const y=h(x,.148)+.13,z=h(r,1.13),a=.496*w
 vano(k,x,4.588,w*.223,1.781)
 vano(k,r,4.538,w*.416,2.173,0x4e6468)
 b(x,y+1.19,.089,1.914,2.421,.192,marfil)
 d.caja(u+x,y+1.162,v+.218,1.583,2.295,.103,0,0x724328,'chapa')
 b(x+s*.516,y+1.137,.286,.057,.313,.068,acero)
 b(x,y-.256,.72,2.022,.524,1.47,0xcaae88)
 b(r,z+1.16,.104,a+.126,2.424,.282,0x554844)
 b(r,z+1.212,.294,a,2.231,.148,0x50666a)
 for(let i=0;i<5;i++)b(r+a*(i/4-.5),z+1.209,.389,.055,2.287,.075,nieve)
 b(w/2,3.061,.616,w+.209,.192,1.372,marfil)
 b(w/2,6.087,.242,w+.18,.219,.638,losa)
 b(r,3.278,.612,a+.379,.254,1.333,losa)
 b(r,4.233,1.174,a+.13,.059,.059,alum)
 for(let i=-1;i<2;i++)b(r+i*a*.49,3.792,1.177,.053,.901,.053,alum)
 if(d.detalle){
  for(let j=-1;j<=0;j++)d.cristalClaro(u+r+(j+.5)*a*.5,3.794,v+1.175,a*.481,.797,.022,0x91c4bf)
  for(let j=-3;j<=3;j++)b(x+j*.24,4.688,.306,.145,2.181,.501,0xb86846)
 }
 const fondo=Math.min(4.75,l-.43)
 for(const i of [-1,1]){
  const c=r+i*(a*.5+.039)
  b(c,2.734,fondo/2,.117,.169,fondo,hierro)
  b(c,1.288+h(c,fondo)/2,fondo,.118,2.895-h(c,fondo),.138,hierro)
  d.adoquin(u+r+i*.832,v+l*.5,.642,l,0xb7b4a6)
 }
 for(let i=0;i<13;i++)b(r,2.851,fondo*i/12,a+.53,.129,.174,0xa88c71)
 for(const i of [-1,1]){
  const c=x+i*(w<8?.854:1.01)
  b(c,h(c,l)+.732,l,.195,2.067,.231,marfil)
  d.mata(c+u,h(c,l-.763),v+l-.763,1.159,i,0x47672c)
 }
 const y1=h(r,l)
 for(let j=0;j<3;j++)b(r,y1+.216+j*.604,l,a+.56,.061,.071,hierro)
 if(d.detalle)for(let j=0;j<=25;j++)b(r+(a+.56)*(j/25-.5),y1+.814,l,.032,1.488,.049,hierro)
}

function codo(k,q,l,s,h){
 sombra(k,q,l,s,h)
 const {caja:b,d,u,v}=k,w=q.ancho
 for(let j=0;j<4;j++){
  const z=-2.821-j*4.377
  const m=1.685+h(w,z)
  for(const y of [m,4.617]){
   b(w+.014,y,z,.159,1.606,2.39,0xf4e7ce)
   b(w+.115,y,z,.072,1.418,2.241,0x4b666d)
   b(w+.163,y,z,.051,1.476,.058,nieve)
   b(w+.164,y-.752,z,.335,.075,2.524,nieve)
  }
  if(d.detalle){
   const x=w+2.156
   d.mata(u+x,h(x,z),v+z,1.303+j*.216,j,0x427533)
   b(x,h(x,z)-.068,z,1.444,.506,3.41,losa)
  }
 }
 b(w+.237,3.044,-9.769,.764,.196,19.623,nieve)
}

const patios={
 '49d-98a-101':{x:-3455.2,z:-1013.9,h:3.33,filas:1,t:0xe8dbca,medianeras:[0,1,3],p:[[-3.1,2.1],[0,3.7],[3.1,-2.2],[-0.1,-3.8]]},
 '49d-98a-95':{x:-3442.1,z:-1014.9,h:3.33,filas:1,t:0xe8dbca,medianeras:[0,1,3],p:[[-5.8,0.9],[2.6,5.2],[5.7,-0.9],[-2.7,-5.2]]},
}

export const villaCurva99=[
 casa({x:-3443.6,z:-1060.4,h:6.24,filas:2,pisos:2,t:0xe8d0bb,ancho:7.65,frentePropio:3,medianeras:[0,2],
  p:[[-10.4,-1.3],[6.8,8.1],[10.5,1.4],[-6.7,-8]]},
  '99-49d-12','Esquina angosta de la 99','Calle 99 #49D-12 · junto a la carrera 49D',
  'https://www.openstreetmap.org/way/751625245',
  'El punto del 12 está junto a la cara corta. Queda por confirmar hacia qué calle abre.',
  [-3460.615,-1069.725],[-3457.073,22.979,-1075.765],5.34,-1,codo,[
   ["cruce","El giro hacia la 49D",16.12,3.5,10.74,7.88,-5.42,0.023,56]
  ]),
 casa({x:-3438.3,z:-1069.7,h:6.24,filas:2,pisos:2,t:0xf1e6d6,ancho:11.1,frentePropio:2,medianeras:[1,3],
  p:[[4,8.5],[9.4,-1.2],[-4.1,-8.5],[-9.5,1.2]]},
  '99-49d-media','Entre la esquina y los arcos','Calle 99 entre el #49D-12 y el #49D-36',
  'https://www.openstreetmap.org/way/751625246',
  'Dos niveles y parte del lindero a ras de la casa de los arcos. Sin placa individual verificada.',
  [-3455.157,-1078.949],[-3456.797,22.979,-1071.85],6.26,1,sombra,[
   ["andante","Acera de los arcos",-7.361,1.961,9.06,4,0,-0.063,62]
  ]),
 casa({x:-3473.8,z:-1006.3,h:6.24,filas:2,pisos:2,t:0xe6d7c1,ancho:19.01,frentePropio:6,medianeras:[2,3,4],
  p:[[-6.7,5.9],[-7.8,8.1],[-3.5,10.2],[2.9,-2.2],[7.5,0.1],[10.9,-6.6],[-1,-12.6],[-9.7,4.3]]},
  '99-49c-10','Casa en L sobre la 99','Calle 99 cerca del #49C-10',
  'https://www.openstreetmap.org/way/751625232',
  'El extremo corto tiene la placa del 10 en la acera. Se conserva el corte entre sus alas.',
  [-3485.881,-1013.915],[-3484.384,22.979,-1021.017],2.36,-1,doble,[
   ["nudo","De Monte Cassino al giro de la 49C",-6.531,2.983,6.182,12,0,0,65]
  ]),
 casa({x:-3448.4,z:-1026.8,h:6.24,filas:2,pisos:2,t:0xf3e8d4,ancho:4.25,frentePropio:2,medianeras:[1,3],
  p:[[-4,3.1],[-0.2,5],[3.9,-3.1],[0.1,-5]]},
  '49d-98a-101','Casa angosta junto al 101','Carrera 49D #98A-101 · Villa Santos',
  'https://www.openstreetmap.org/way/751625226',
  'Cuerpo de dos pisos y posible anexo separado por unos 5 m. Sin división predial verificada.',
  [-3441.44,-1040.769],[-3448.417,22.979,-1042.469],6.34,1,alero,[
   ["corte","Fondo separado junto a la esquina",9.17,25.873,-9.794,1.55,-10,1.238,61]
  ]),
 casa({x:-3438.2,z:-1023,h:3.33,filas:1,pisos:0,t:0xf0eddf,ancho:5.46,frentePropio:6,medianeras:[1,2,3,4,7],
  p:[[-5.6,0.6],[-0.5,3.2],[-1.1,4.4],[2.1,6],[4.6,1.2],[1.1,-0.5],[2.7,-3.6],[-2.2,-6]]},
  '49d-98a-95','Casa con retiro en dos tramos','Carrera 49D #98A-95 · Villa Santos',
  'https://www.openstreetmap.org/way/751625227',
  'La planta quiebra en los dos costados. El frente y el volumen posterior podrían corresponder a lotes distintos. Alturas aproximadas.',
  [-3432.79,-1038.334],[-3427.489,20.069,-1033.244],6.17,-1,alero,[
   ["fondo","Del segundo volumen a la 49D",7.53,20.44,-18.41,2.39,-6.41,0.985,60]
  ]),
 casa({x:-3432.7,z:-1014.1,h:6.24,filas:2,pisos:2,t:0xefd6be,ancho:7.38,frentePropio:1,medianeras:[0,2,3,4,5,6],
  p:[[0.6,8.3],[7.1,-4.3],[0.5,-7.6],[-0.2,-6.2],[-1.3,-6.8],[-2.4,-4.6],[-1.3,-4],[-5.9,4.9]]},
  '49d-98-81','Retiro cerca del 81','Carrera 49D junto al #98-81',
  'https://www.openstreetmap.org/way/751625229',
  'El punto del 81 cae en la planta de dos pisos. Falta verificar la numeración vigente.',
  [-3422.957,-1031.937],[-3430.917,22.979,-1031.669],8.25,1,sombra,[
   ["hilera","Las dos casas de frente corto",10.41,2.667,10.64,1.14,0,-0.056,56]
  ]),
 casa({x:-3424.5,z:-1009.6,h:6.24,filas:2,pisos:2,t:0xe4e4dc,ancho:8.41,frentePropio:1,medianeras:[0,2],
  p:[[0.9,7.4],[6.6,-3.7],[-0.9,-7.5],[-6.6,3.6]]},
  '49d-98a-pareja','Fachada de ocho metros','Carrera 49D entre 98A y 99',
  'https://www.openstreetmap.org/way/751625230',
  'Dos pisos y un paso lateral. No se asigna el 81 a las dos viviendas.',
  [-3414.504,-1029.303],[-3411.117,22.979,-1020.502],9.13,-1,sombra,[
   ["vecina","Hacia el jardín de la casa vecina",-3.71,1.837,11.47,7.911,0.5,-0.068,60]
  ]),
 casa({x:-3413.7,z:-1005.1,h:6.24,filas:2,pisos:2,t:0xe7ded0,ancho:3.86,frentePropio:5,medianeras:[0,1,2,6],
  p:[[-3,7.4],[-2.1,5.1],[1.7,6.5],[5.6,-3.4],[1.8,-4.9],[2.8,-7.6],[-0.8,-9],[-6.7,6]]},
  '49d-98a-retiro','Casa con dos retranqueos','Carrera 49D entre 98A y 99',
  'https://www.openstreetmap.org/way/751625224',
  'Retranqueos en ambos extremos del ala de la izquierda. Dos alturas del mapa.',
  [-3407.807,-1025.982],[-3415.784,22.979,-1024.782],7.78,-1,alero,[
   ["ala","Frente estrecho y ala lateral",-6.889,3.862,7.642,1.34,-1.24,0.105,53]
  ]),
 casa({x:-3401.6,z:-998.9,h:6.24,filas:2,pisos:2,t:0xf1dfce,ancho:17.92,frentePropio:1,medianeras:[0,2],
  p:[[6.3,8.3],[10.3,-1.8],[-6.4,-8.3],[-10.4,1.8]]},
  '49d-98a-ancha','Casa de frente ancho','Carrera 49D al costado de la calle 98B',
  'https://www.openstreetmap.org/way/751625223',
  'Frente de 17,9 m y fondo de 10,9 m. Las divisiones de fachada son tentativas.',
  [-3393.974,-1018.534],[-3389.685,22.979,-1010.255],8.64,-1,doble,[
   ["andén","El jardín longitudinal",20.73,2.12,9.64,7.87,0.5,-0.073,61]
  ]),
 casa({x:-3388.5,z:-995.7,h:6.24,filas:2,pisos:2,t:0xe8d7c9,ancho:7.85,frentePropio:1,medianeras:[0,2],
  p:[[0.8,8.9],[6.6,-5.9],[-0.7,-8.8],[-6.6,6]]},
  '49d-gala-costado','Casa contigua a la torre','Carrera 49D cerca del #98A-25',
  'https://www.openstreetmap.org/way/751625222',
  'Dos pisos. La placa 25 corresponde al predio del edificio vecino.',
  [-3381.943,-1012.13],[-3388.552,22.979,-1014.454],5.53,1,alero,[
   ["encuentro","Casa baja junto a la torre",11.35,2.517,6.74,4.116,-1.16,-0.094,56]
  ]),
 casa({x:-3378.4,z:-966.1,h:3.33,filas:1,pisos:0,t:0xedd9c0,ancho:5.04,frentePropio:0,medianeras:[1,3],
  p:[[-4.4,7.3],[0.5,8.5],[4.5,-7.2],[-0.3,-8.4]]},
  '49c-junto-fundanat','Frente bajo junto al albergue','Carrera 49C al lado del #98-86',
  'https://www.openstreetmap.org/way/751625239',
  'Hay un muro compartido aparente en el lindero del lado del albergue. Se evita dibujar ventanas en las medianeras. Un nivel estimado.',
  [-3384.32,-941.989],[-3389.406,20.069,-950.647],7.71,1,alero,[
   ["albergue","El lindero hacia Fundanat",6.871,1.99,14.316,-1.43,0.503,-0.137,48]
  ]),
 casa({x:-3480.3,z:-952.9,h:3.33,filas:1,pisos:0,t:0xe3d5c7,ancho:7.78,frentePropio:0,
  p:[[0.6,4.7],[4.2,-2.2],[-0.7,-4.6],[-4.2,2.2]]},
  '99-49c-baja','Volumen bajo hacia la 99','Calle 99 antes de la carrera 49C',
  'https://www.openstreetmap.org/way/751625221',
  'Un nivel estimado. Acceso, materiales y posición de las ventanas sin confirmar.',
  [-3470.548,-947.814],[-3466.248,20.069,-953.466],3.57,-1,alero,[
   ["costado","Junto a la esquina",10.72,2.744,6.296,4.31,-1.62,0.09,49]
  ]),
 casa({x:-3418.6,z:-1105.3,h:6.24,filas:2,pisos:2,t:0xf3eee2,ancho:15.18,frentePropio:2,medianeras:[1,3],
  p:[[2.2,11.9],[10.5,2.9],[-2.5,-12.2],[-11.8,-0.2]]},
  '99-49d-60','Casa de la curva del 60','Calle 99 #49D-60 · Villa Santos',
  'https://www.openstreetmap.org/way/751602062',
  'Dos niveles. La planta se cierra ligeramente de la acera al fondo. El 54 queda muy cerca del lindero con la casa de los arcos.',
  [-3433.449,-1117.466],[-3428.963,22.979,-1122.846],4.04,1,doble,[
   ["plazoleta","De los arcos a la curva de la 99",-5.438,2.691,7.369,8.91,-0.064,-0.029,62]
  ]),
 casa({x:-3403.2,z:-1118.6,h:6.24,filas:2,pisos:2,t:0xe0d6c4,ancho:17.51,frentePropio:1,medianeras:[0,2,3,4],
  p:[[12,4.4],[1.3,-15],[-13,-4.9],[-6.4,3.2],[-8.4,4.8],[-0.5,14.4]]},
  '99-49d-90','Quiebre de la calle 99','Calle 99 #49D-90 · Villa Santos',
  'https://www.openstreetmap.org/way/751602068',
  'Dos pisos. Tanto la placa 78 como la 90 se proyectan hacia este tramo de la curva. No consta una división en dos lotes.',
  [-3414.49,-1136.253],[-3420.243,22.979,-1132.263],3.81,-1,doble,[
   ["ochava","Calzada en la parte alta",21.475,2.72,7.456,6.641,0.21,0.063,58]
  ]),
 casa({x:-3391.6,z:-1127.2,h:6.24,filas:2,pisos:2,t:0xe4d8c6,ancho:10.42,frentePropio:1,medianeras:[0,2],
  p:[[9.1,6],[0,-10.9],[-9.2,-6],[-0.1,10.9]]},
  '99-49d-108','Última casa antes del cruce','Calle 99 #49D-108 · Villa Santos',
  'https://www.openstreetmap.org/way/751602067',
  'El eje de la placa 108 cae frente al volumen. La casa siguiente gira hacia la 50.',
  [-3400.6,-1143.911],[-3394.483,22.979,-1147.317],4.21,1,sombra,[
   ["esquina","Hacia la 50",12.179,2.178,7.394,2.021,0.53,-0.079,58]
  ]),
]
