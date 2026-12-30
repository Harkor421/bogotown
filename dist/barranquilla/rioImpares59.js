// Carrera 59, acera impar. La foto y el ajuste se documentan en
// source/barranquilla/norte/rioImpares59.md.
// Plantas © colaboradores de OpenStreetMap, ODbL.
import {taller,destino} from './rioDuville84.js'
const antares=[-1363.3,-1165,2.718],retranqueo=[-1382.4,-1170,2.718]
const franja=[-1398.5,-1176.6,2.689],techo=[-1501.8,-1220.6,2.685]
const esquina=[-1532.2,-1242.5,2.685]
const marfil=0xede8db,cal=0xe5e3dd,concreto=0xb6b1a7,pizarra=0x6c6c68,
 vidrio=0x405658,azul=0x486574,metal=0x4e5052,blanco=0xeeeae2,
 piedra=0xd2c9b4,ocre=0xcfad77
const lados=[-1,1]
function cajon(d,c,x,z,h,w,f){
 c(x,h+.391,z,w,.785,f,concreto)
 c(x,h+.791,z,w+.052,.081,f+.037,cal)
 if(!d.detalle)return
 c(x,h+.409,z+f*.5,w*.732,.513,.031,pizarra)
 d.perfiles(x,h+.408,z+f*.5+.024,w*.774,.489,.036,8,true,concreto)
}
function losAntares(d){
 const {c,cuerpo,cubierta,ventana,costado,acceso,arbusto}=taller(d,antares)
 cuerpo(0,-1.263,19.887,24.581,6,marfil)
 cubierta(0,0,19.992,27.156,6,concreto,marfil)
 for(const s of lados){
  cuerpo(9.513*s,12.266,.884,2.661,5.975,cal)
  for(const z of [-11.67,-8.67,-4.634,.685,4.412,8.698])
   for(const y of [1.86,4.56])costado(9.971*s,y,z,1.652,1.377,s)
 }
 // Alero continuo a la derecha de Plaza 59. La vegetación de la
 // panorámica interrumpe la lectura de la planta baja.
 d.cieloRaso(0,5.854,12.42,19.963,.29,2.389,marfil)
 c(0,5.423,13.554,19.948,.603,.126,cal)
 c(0,3.212,12.106,19.464,.297,2.251,concreto)
 for(let i=0;i<5;i++){
  const u=(i-2)*3.553
  ventana(u,4.447,11.062,3.283,1.781,i%2?azul:vidrio,3)
  if(i!==1)ventana(u,1.731,11.06,3.306,2.474,vidrio,5)
  if(d.detalle){
   c(u,3.728,13.185,3.419,.814,.114,marfil)
   c(u,4.173,13.19,3.513,.091,.195,concreto)
  }
 }
 for(const u of [-8.953,-5.293,-1.766,5.32,8.902])c(u,2.714,13.151,.224,5.819,.531,cal)
 acceso(-3.558,11.079,2.998,2.492)
 if(d.detalle){
  for(let j=0;j<5;j++)c(1.514+j*1.283,.099,13.92,1.231,.187,2.634,concreto)
  for(const x of [-7.683,8.11])arbusto(x,.522,14.867,2.656)
 }
 d.arbol(-6.553,16.476,7.473,'palma')
 d.orientar()
}
function balconera(d){
 const {c,cuerpo,cubierta,costado,ventana,acceso,arbusto}=taller(d,retranqueo)
 cuerpo(0,-1.507,18.787,10.693,12.48,cal)
 cuerpo(6.877,5.274,5.056,3.148,12.473,marfil)
 cuerpo(-8.593,5.257,1.612,3.162,12.475,marfil)
 cubierta(0,.019,18.839,13.704,12.48,0xcac2b7,cal)
 c(2.714,13.058,-1.868,4.4,1.322,4.124,marfil)
 cubierta(2.715,-1.867,4.479,4.195,13.719,concreto,marfil)
 cajon(d,c,-5.576,-3.74,12.52,1.416,1.266)
 for(let i=0;i<4;i++){
  const y=i*3.12
  c(-1.637,y+2.973,5.381,12.323,.266,3.053,blanco)
  c(-1.637,y+2.748,6.805,12.297,.169,.174,concreto)
  for(const u of [-5.597,-1.674,2.273]){
   if(i||u!==-1.674)ventana(u,y+1.491,3.869,3.737,2.571,i%2?vidrio:azul,3)
   if(i){
    c(u,y+.428,6.671,3.951,.856,.274,blanco)
    d.cristalClaro(u,y+.986,6.689,3.881,.312,.076,azul)
    c(u,y+1.161,6.694,3.957,.063,.078,metal)
   }
   if(d.detalle)c(u+1.935,y+1.307,4.631,.123,2.822,1.742,marfil)
  }
  ventana(6.929,y+1.678,6.873,3.51,1.648,azul,3)
  for(const s of lados){
   for(const z of [-4.87,-1.574,1.611])costado(9.411*s,y+1.658,z,1.436,1.297,s)
   ventana(5.673*s,y+1.789,-6.887,5.519,1.409,vidrio,5,-1)
  }
 }
 acceso(-1.676,3.921,3.12)
 for(const u of [-7.448,3.914])c(u,1.172,6.297,.438,3.676,.464,marfil)
 if(d.detalle)arbusto(6.931,.439,7.935,3.913)
 d.arbol(-4.871,12.007,9.118,'arbol')
 d.orientar()
}
function franjas(d){
 const {c,cuerpo,cubierta,ventana,costado,acceso,arbusto}=taller(d,franja)
 cuerpo(0,-1.394,12.729,22.021,12.48,0xeae5d9)
 cubierta(0,-.082,12.788,24.643,12.48,0xcac3b8,marfil)
 cajon(d,c,-3.654,-6.953,12.531,2.277,1.254)
 cajon(d,c,1.944,-8.342,12.532,1.263,1.761)
 cajon(d,c,.745,5.155,12.532,1.974,1.343)
 for(const s of lados){
  c(6.029*s,5.753,10.918,.619,13.426,2.714,marfil)
  for(const z of [-10.774,-7.4,-4.211,-.786,2.684,6.504])
   for(let i=0;i<4;i++)costado(6.396*s,1.693+3.12*i,z,2.142,1.552,s)
 }
 for(let i=0;i<4;i++){
  const y=3.12*i
  c(0,y+2.931,10.971,12.774,.378,2.687,blanco)
  c(0,y+2.701,12.26,12.624,.129,.078,pizarra)
  for(const s of lados){
   ventana(s*3.167,y+1.584,-12.433,4.631,1.537,azul,3,-1)
   if(i)ventana(2.814*s,y+1.416,9.636,5.58,2.618,vidrio,5)
   else ventana(3.865*s,1.576,9.636,3.629,2.612,azul,3)
  }
  if(i){
   c(0,y+.452,12.064,11.601,.91,.226,marfil)
   c(0,y+1.109,12.057,11.61,.078,.091,metal)
   if(d.detalle)for(let k=-7;k<=7;k++)c(.788*k,y+.975,12.057,.054,.291,.067,metal)
  }
 }
 acceso(0,9.657,3.592)
 for(const s of lados)arbusto(3.984*s,.48,13.063,2.858)
 d.orientar()
}
function casaTecho(d){
 const {c,cuerpo,cubierta,ventana,acceso,costado,arbusto}=taller(d,techo)
 cuerpo(0,-.042,31.226,21.415,8,marfil)
 cuerpo(8.931,-12.214,13.252,3.024,7.89,cal)
 cuerpo(8.933,12.13,13.291,3.161,7.768,marfil)
 cuerpo(-13.723,12.151,3.801,3.193,7.769,cal)
 cubierta(8.932,-12.163,13.346,3.135,7.883,concreto,cal)
 cubierta(0,1.473,31.344,24.602,7.994,ocre,marfil)
 c(-4.564,7.766,12.197,15.083,.224,3.051,cal)
 c(-4.541,4.156,12.245,15.036,.242,3.125,concreto)
 for(const s of lados)for(const z of [-8.484,-2.751,2.207,7.181]){
  costado(15.634*s,2.249,z,2.791,2.134,s)
  costado(15.634*s,5.893,z,2.842,2.317,s)
 }
 for(let i=0;i<2;i++){
  const y=2.145+i*3.711
  ventana(8.74,y,13.751,10.357,2.032,azul,5)
  ventana(-7.729,y,10.704,7.828,2.621,vidrio,5)
  if(i)ventana(-.609,y,10.704,5.642,2.512,vidrio,3)
 }
 acceso(-.544,10.786,4.416,3.079)
 for(const u of [-11.633,-4.108,2.015])c(u,3.529,13.29,.344,8.217,.472,blanco)
 c(8.814,3.891,13.956,13.217,.414,.777,cal)
 // En el extremo de la toma se distingue la cubierta más cálida.
 if(d.detalle){
  for(let i=0;i<23;i++)c(-14.38+i*1.299,8.056,1.473,.034,.023,24.217,0xbb9866)
  for(const u of [-8.31,8.426])arbusto(u,.512,14.973,5.813)
 }
 d.arbol(-12.66,16.073,9.378,'palma')
 d.orientar()
}
function cincoPisos(d){
 const {c,cuerpo,cubierta,ventana,acceso,costado}=taller(d,esquina)
 // El ala posterior llega solo hasta el quiebre de la planta.
 cuerpo(0,2.084,29.058,7.435,15.6,piedra)
 cuerpo(-6.303,-3.826,16.493,8.528,15.59,piedra)
 cubierta(-6.324,-4.835,16.52,6.326,15.61,concreto,marfil)
 cubierta(0,3.116,29.077,9.672,15.6,concreto,marfil)
 cajon(d,c,-8.552,-3.297,15.662,3.736,3.567)
 cajon(d,c,4.71,2.418,15.668,2.911,1.923)
 for(const x of [-13.604,-6.951,.116,7.002,13.747])
  c(x,7.44,6.808,1.534,16.362,2.131,piedra)
 for(let i=0;i<5;i++){
  const y=i*3.12
  for(const x of [-10.231,-3.41,3.56,10.403]){
   if(i||x!==-3.41)ventana(x,y+1.649,5.839,5.147,1.926,vidrio,5)
   if(i){
    c(x,y+.172,6.72,5.416,.27,2.533,cal)
    c(x,y+.542,7.823,5.375,.621,.202,piedra)
    if(d.detalle){
     c(x,y+1.097,7.855,5.38,.065,.072,metal)
     for(let j=-3;j<=3;j++)c(x+j*.746,y+.947,7.849,.052,.282,.064,metal)
    }
   }
  }
  for(const z of [-5.722,-1.236,3.354])costado(-14.588,y+1.812,z,1.829,1.361,-1)
  for(const z of [1.684,4.568])costado(14.568,y+1.75,z,1.312,1.49,1)
  c(0,y+2.976,6.886,29.076,.277,2.054,marfil)
  for(const u of [-10.127,-2.943])ventana(u,y+1.653,-8.132,4.982,1.403,azul,5,-1)
 }
 acceso(-3.427,5.885,4.486,2.48)
 d.orientar()
}

export const rioImpares59=[
 destino(antares,'antares-59','Los Antares','Carrera 59 #84-35',20.04,6,0,6.31,losAntares,
  [-2.287,24.921,.932,12.019,-.118],[
   ['alero','Alero junto a Plaza 59',-7.864,23.783,7.85,.034,11.19,.33,55],
   ['planta','Cubierta entre los árboles',-11.11,33.06,26.364,.2,2.86,.61,59]
  ],'Punto de lugar y placa de la carrera 59. Alero claro y contorno del techo. Altura provisional de 6 m, vanos y entrada estimados.'),
 destino(retranqueo,'retranqueo-59','Edificio de los balcones en sombra','Carrera 59 entre calles 84 y 85',18.91,12.48,4,12.806,balconera,
  [-3.793,28.183,.134,6.535,-.182],[
   ['terrazas','Retranqueo y cubierta alta',7.917,23.42,18.988,.342,3.788,.433,54]
  ],'Cuatro niveles según el mapa. El volumen superior y el entrante de la cara hacia la 59 se ven entre árboles. Sin placa ni portería confirmadas.'),
 destino(franja,'franja-59','Edificio de las franjas blancas','Carrera 59 entre calles 84 y 85',12.84,12.48,4,12.788,franjas,
  [-1.274,28.892,.119,11.378,-.264],[
   ['franjas','Bandas claras de la 59',8.371,29.119,12.268,-.312,10.877,.232,48],
   ['azotea','Largo de la azotea',-1.715,28.671,33.471,.418,-.794,.64,51]
  ],'Losa longitudinal y franjas claras. La copa de los árboles oculta la entrada. Se mantienen los cuatro pisos del mapa y quedan pendientes nombre y número.'),
 destino(techo,'cubierta-ocre-59','Casa de la cubierta ocre','Carrera 59 cerca de la calle 85',31.34,8,0,8.32,casaTecho,
  [-1.164,31.096,-.465,12.745,-.164],[
   ['cubierta','Borde y vuelo de cubierta',-13.38,34.79,27.771,.298,4.093,.584,53]
  ],'Cubierta de tono arena con borde claro junto a las palmas. Altura provisional del mapa. Puertas, fondo y función sin confirmar.'),
 destino(esquina,'cinco-pisos-59','Edificio de cinco plantas de la 59','Carrera 59 cerca de la calle 85',29.21,15.6,5,15.929,cincoPisos,
  [-7.145,24.694,.156,7.726,-.313],[
   ['testero','Costado hacia la calle 84',-20.222,17.726,14.509,-9.153,3.836,.286,52],
   ['planta','Quiebre del ala trasera',-11.105,35.412,31.944,-1.223,.721,.594,50]
  ],'Candidato para la carrera 59 #84-179 por distancias y número de plantas. Solo se ve parte del costado al borde de la foto. El nombre y el acceso requieren otra toma.')
]
