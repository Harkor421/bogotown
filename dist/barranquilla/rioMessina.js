// Dos plantas distintas al final de la cuadra de Malbec y Lalique.
// Datos de © colaboradores de OpenStreetMap, ODbL. Ver norte/rioMessina.md.
const {atan2,cos,sin,PI}=Math
const A=-.431,C=cos(A),S=sin(A)
const messina=[-1451.9,-967],tesseract=[-1473.5,-977.9]
const lugar=([x,z],u,v)=>[x+u*C+v*S,z-u*S+v*C]
const marfil=0xede9df,cal=0xf6f5ef,perla=0xd0cdbe,arena=0xd8b395,gris=0x667882,
 bronce=0x524944,aluminio=0x9babae,acero=0x47515a,vidrio=0x516872,oscuro=0x39434e,
 vidrioClaro=0x99bcbf,piedra=0xb4a998,sombra=0x343a3c
const alturaSala=22.28
const caja=d=>(u,y,v,w,h,f,t)=>d.caja(u,y,v,w,h,f,0,t)
function vano(b,detalle){
 b(0,0,0,1,1.689,.143,perla)
 b(0,0,.078,.941,1.537,.092,vidrio)
 if(detalle){
  b(.211,.038,.131,.384,1.439,.017,gris)
  b(0,0,.166,.025,1.562,.041,aluminio)
  b(0,.388,.165,.951,.043,.04,aluminio)
  b(0,-.892,.065,1.065,.094,.269,marfil)
 }
}

// El origen de la sala está al nivel de la baldosa. Las aberturas se
// dejan libres en el cuerpo de la torre, en las dos calidades de dibujo.
function sala(d){
 const b=(x,y,z,w,h,f,c)=>d.caja(x,alturaSala+y,z,w,h,f,0,c)
 const pared=0xf2f0e9,puerta=0x676765,madera=0x503529
 b(-1.94,-.109,-10.942,6.052,.21,6.406,perla)
 b(-1.94,2.851,-10.942,6.062,.189,6.402,pared)
 // Mocheta, dintel, cortinero y guía inferior de la puerta doble.
 for(const [v,f] of [[-13.836,.614],[-9.397,3.293]])b(-4.824,1.4,v,.242,2.808,f,pared)
 b(-4.82,2.604,-12.141,.267,.384,2.894,pared)
 for(const v of [-13.521,-12.138,-10.755])b(-4.847,1.234,v,.119,2.417,.047,puerta)
 for(const h of [.032,2.408])b(-4.832,h,-12.138,.145,.066,2.821,puerta)
 for(const s of [-1,1]){
  d.cristalClaro(-4.837+s*.023,alturaSala+1.218,-12.138+s*.691,.026,2.331,1.34,vidrioClaro)
 }
 // Ventana lateral, parte inferior fija y dos paños verticales.
 b(-1.943,.396,-14.072,6.057,.797,.175,pared)
 b(-1.943,2.519,-14.072,6.057,.589,.175,pared)
 for(const [x,w] of [[-4.201,1.523],[-.537,3.245]])b(x,1.511,-14.072,w,1.436,.175,pared)
 for(const x of [-3.44,-2.8,-2.16])b(x,1.511,-14.074,.043,1.451,.107,puerta)
 for(const h of [.801,1.226,2.222])b(-2.8,h,-14.074,1.308,.048,.117,puerta)
 d.cristalClaro(-2.8,alturaSala+1.511,-14.086,1.26,1.411,.035,vidrioClaro)
 b(-2.8,.768,-13.997,1.412,.059,.301,perla)
 // Baranda fuera del marco, con cielo del balcón independiente.
 b(-5.376,-.107,-12.106,1.384,.186,4.105,cal)
 b(-5.376,2.729,-12.106,1.384,.171,4.105,cal)
 d.cristalClaro(-6.005,alturaSala+.517,-12.116,.042,1.03,3.72,vidrioClaro)
 b(-6.005,1.062,-12.116,.054,.058,3.855,aluminio)
 for(const s of [-1,1]){
  d.cristalClaro(-5.476,alturaSala+.517,-12.116+s*1.879,1.089,1.03,.042,vidrioClaro)
  b(-5.476,1.062,-12.116+s*1.879,1.101,.058,.044,aluminio)
 }
 // Nicho oscuro de madera visible a la derecha de la foto.
 b(-.696,1.381,-13.653,1.736,2.761,.748,madera)
 b(-.629,1.585,-13.263,1.521,1.306,.038,0x281e19)
 b(-.762,.889,-13.132,1.903,.092,.362,0x604331)
 for(const x of [-1.551,.107])b(x,1.401,-13.234,.088,2.759,.286,madera)
 if(!d.detalle)return
 b(-4.547,2.553,-12.161,.085,.116,3.551,cal)
 d.viga(-4.503,alturaSala+2.496,-13.983,-4.503,alturaSala+2.496,-10.283,.015,bronce)
 for(const v of [-13.837,-10.327])b(-4.609,2.519,v,.216,.071,.057,puerta)
 for(const z of [-9.617,-12.177]){
  b(-1.282,2.742,z,.117,.031,.117,acero)
  b(-1.282,2.719,z,.083,.016,.083,0xfff1cd)
 }
 for(let i=0;i<3;i++)b(-1.239+i*.514,.451,-13.244,.496,.823,.079,0x594033)
 for(const v of [-13.971,-12.119,-10.249])b(-6.004,.506,v,.04,1.064,.041,aluminio)
 b(-1.941,.061,-7.828,6.053,.118,.096,piedra)
 // Aberturas relativas al centro del piso. Se proyectan en el acabado
 // pulido según la posición del ojo, incluso al girar la cámara.
 d.superficie(-1.94,alturaSala+.004,-10.942,'Sala de Messina · piso',T=>({
  geometria:new T.PlaneGeometry(5.734,6.064).rotateX(-PI/2),
  vanosEsquina:[[5.734,6.064],[-2.579,.067,.187,2.374],[-1.5,.827,-.22,2.198]]
 }))
}

function torreMessina(d){
 d.orientar(...messina,A)
 const b=caja(d),H=62.4
 // El nivel abierto se recorta únicamente en la esquina de la sala.
 b(0,10.092,0,11.182,23.994,28.348,marfil)
 b(0,43.748,0,11.182,37.304,28.348,marfil)
 b(3.337,23.632,-10.967,4.503,3.169,6.414,marfil)
 b(0,23.628,3.192,11.182,3.167,21.963,marfil)
 sala(d)
 for(let i=0;i<19;i++){
  const y=4.16+i*3.02
  for(const s of [-1,1]){
   for(const u of [-3.478,-.591,3.197]){
    if(i===6&&s===-1&&u<1)continue
    d.planta('messina-ventana',u,y+1.478,14.17*s,s>0?0:PI,u===-.591?1.246:2.363,c=>vano(c,d.detalle))
   }
   for(const v of [-6.524,-2.397,2.181,6.913,11.734])
    d.planta('messina-ventana',s*5.6,y+1.472,v,s*PI/2,v===2.181?1.394:2.594,c=>vano(c,d.detalle))
   if(i===6&&s<0)continue
   b(s*5.629,y+1.337,-11.705,.186,2.504,3.659,vidrio)
   b(s*5.978,y+.018,-11.685,1.263,.196,4.043,marfil)
   b(s*6.538,y+1.087,-11.666,.064,.061,3.945,aluminio)
   d.cristalClaro(s*6.538,y+.568,-11.666,.047,.969,3.913,vidrioClaro)
   if(d.detalle)for(const k of [-1,0,1])b(s*5.79,y+1.33,-11.682+k*1.661,.091,2.455,.087,aluminio)
  }
  b(.897,y,14.221,3.068,.179,.475,perla)
 }
 for(const s of [-1,1]){
  b(s*5.418,33.189,14.201,.334,58.363,.388,perla)
  b(s*3.119,2.624,14.18,4.791,3.005,.247,vidrio)
  if(d.detalle)for(let j=-1;j<=1;j++)b(3.119*s+j*1.114,2.68,14.366,.065,2.959,.095,aluminio)
 }
 b(.138,2.581,14.231,2.849,2.871,.266,oscuro)
 b(0,4.076,15.228,6.071,.26,2.403,marfil)
 d.cieloRaso(0,3.876,15.402,5.759,.161,2.214,perla)
 b(0,.118,15.38,7.829,2.002,2.504,piedra)
 d.adoquin(0,19.061,6.256,4.866,perla)
 b(0,H+.167,.245,11.384,.334,28.221,cal)
 b(-1.093,H+1.336,-3.198,5.605,2.426,7.26,marfil)
 b(2.653,H+.821,-3.439,2.963,1.212,6.993,gris)
 d.orientar()
}

// Planta en L. El retranqueo evita completar una esquina que no existe.
function torreTesseract(d){
 d.orientar(...tesseract,A)
 const b=caja(d),H=43.68,humo=0x535e65
 b(3.831,20.84,-.073,13.886,45.68,26.998,arena)
 b(-6.903,20.84,8.022,7.621,45.68,10.981,arena)
 for(let k=0;k<13;k++){
  const y=4.36+k*3.018
  for(const u of [-7.163,2.77,7.378]){
   b(u,y+1.337,13.548,3.56,2.411,.182,humo)
   b(u,y+.02,13.766,3.938,.188,.863,marfil)
   if(d.detalle)for(let j=-1;j<=1;j++)b(u+j*1.747,y+1.322,13.69,.053,2.429,.066,aluminio)
  }
  for(const x of [-1.554,3.102,8.017])d.planta('tesseract-ventana',x,y+1.453,-13.624,PI,x<0?1.637:2.793,c=>vano(c,d.detalle))
  for(const v of [-11.051,-6.76,-1.551,3.053,7.752,11.438]){
   d.planta('tesseract-ventana',10.802,y+1.464,v,PI/2,2.371,c=>vano(c,d.detalle))
   if(v>1&&v<5)continue
   d.planta('tesseract-ventana',v<1?-3.157:-10.793,y+1.404,v,-PI/2,2.556,c=>vano(c,d.detalle))
  }
  b(-2.021,y+1.447,13.543,3.966,1.684,.173,humo)
  b(-2.031,y+.563,13.582,4.011,.099,.356,perla)
  b(-6.747,y+1.234,2.531,5.762,2.26,.19,humo)
  b(-6.748,y+.017,2.382,6.697,.212,.847,cal)
 }
 b(-4.599,23.546,13.677,.473,39.634,.443,marfil)
 b(5.151,23.546,13.654,.282,39.644,.372,perla)
 b(.101,4.24,14.243,10.63,.308,1.929,marfil)
 b(0,2.608,13.642,11.428,3.137,.148,humo)
 for(const s of [-1,1]){
  b(7.96*s,2.571,13.578,3.913,2.928,.177,sombra)
  b(5.162*s,2.547,14.239,.375,3.311,.732,marfil)
 }
 if(d.detalle)for(let j=-4;j<=4;j++)b(j*1.332,2.61,13.771,.071,3.139,.107,aluminio)
 d.cieloRaso(0,4.071,14.465,9.487,.125,1.36,perla)
 b(0,-.389,15.598,12.633,3.037,4.097,piedra)
 d.adoquin(0,20.454,5.689,5.687,perla)
 b(3.823,H+.148,-.062,13.993,.301,27.135,perla)
 b(-6.929,H+.148,8.017,7.61,.29,11.118,marfil)
 b(1.453,H+1.125,-4.215,5.886,2.135,6.074,arena)
 d.orientar()
}
function camara(o,vista,nombre,u,h,v,m,n,inclinacion,campo,interior=false){
 const [x,z]=lugar(o,u,v),[dx,dz]=lugar(o,m,n)
 return {vista,nombre,origen:interior?o:[x,z],ojo:[x,h,z],rumbo:atan2(dx-x,z-dz),inclinacion,campo}
}
const frenteM=camara(messina,'frente','Volumen desde la carrera 56',-1.88,1.65,26.063,.022,14.15,-.451,71)
const frenteT=camara(tesseract,'frente','Frente estimado de la 56',2.381,1.65,27.088,.21,13.486,-.445,76)
function destino(o,id,n,placa,pisosJuego,alturaJuego,ancho,dibujar,perspectivas,fuente,alcance){
 const [p]=perspectivas
 return {id,n,dir:'Carrera 56 #82-'+placa+' · Riomar',pisosJuego,alturaJuego,dibujar,fuente,alcance,
  x:p.ojo[0],z:p.ojo[2],a:p.rumbo,elevacion:p.inclinacion,radio:192,ocultar:[o],perspectivas,
  edificio:{x:o[0],z:o[1],h:alturaJuego,ancho,nombre:n,encuadre:.551}}
}
export const rioMessina=[
 destino(messina,'riomar-messina','Messina',146,20,62.4,11.18,torreMessina,[
  frenteM,
  camara(messina,'sala','Sala y balcón · orientación estimada',.1087,alturaSala+1.4744,-9.6493,-4.22932,-13.79431,.0816,48.1355,true),
  camara(messina,'balcon','Puerta corrediza',-1.148,alturaSala+1.445,-11.252,-4.857,-12.014,.113,57,true)
 ],'https://www.ciencuadras.com/inmueble/apartamento-en-arriendo-o-venta-en-riomar-barranquilla-3711470',
 'Sala de la placa 82-146 según foto. Piso, orientación y exterior estimados. Altura según el inventario.'),
 destino(tesseract,'riomar-tesseract','Tesseract',174,14,43.68,21.49,torreTesseract,[
  frenteT,
  camara(tesseract,'planta','Entrada en la planta hacia la calle 84',-30.311,49.056,-17.71,-3.422,1.103,.518,66)
 ],'https://www.vidrioandino.com/proyectos/edificio-de-apartamentos-tesseract',
 'Catorce niveles según la ficha de la dirección y vidrio gris según el fabricante. Entrante según la planta. Alzado y altura en metros estimados.')
]
