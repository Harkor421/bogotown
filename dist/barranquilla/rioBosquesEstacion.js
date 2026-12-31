// Parque Bosques del Norte. Solo el exterior de la pieza hacia la calle 94.
// Origen en el extremo izquierdo de la fachada, frente al estacionamiento.
// Fuentes, mediciones de foto y límites en norte/rioBosquesEstacion.md.
const X=-2406.3,Z=-1579.1,A=.706024
const C=Math.cos(A),S=Math.sin(A),punto=(x,z)=>[X+C*x+S*z,Z-S*x+C*z]
const cal=0xf4f3ef,marfil=0xe1e0d9,piedra=0xc2b5a1,sombra=0x384442
const perfil=0x262b2b,vidrio=0x809799,acero=0xbac0be,franja=0xf6b629
const prisma=[[-2396.8,-1587.2],[-2406.2,-1592.3],[-2405.5,-1586.7],[-2409.7,-1583],[X,Z]]
 .map(([x,z])=>[C*(x-X)-S*(z-Z),S*(x-X)+C*(z-Z)])
function placa(g,t){
 g.textAlign='center';g.textBaseline='middle';g.font='700 99px Arial, sans-serif'
 g.fillStyle='#676054';g.fillText(t,515,70,987)
 g.fillStyle='#b59b61';g.fillText(t,512,64,987)
}
function dibujar(d){
 d.orientar(X,Z,A)
 const b=(x,y,z,w,h,l,t=cal,a=0,m)=>d.caja(x,y,z,w,h,l,a,t,m)
 // El contorno termina en un codo hacia el circuito peatonal.
 d.superficie(0,-1,0,'Riomar · estación hacia la calle 94',T=>{
  const s=new T.Shape()
  prisma.forEach(([x,z],i)=>i?s.lineTo(x,-z):s.moveTo(x,-z))
  s.closePath()
  return {geometria:new T.ExtrudeGeometry(s,{depth:5.73,bevelEnabled:false}).rotateX(-Math.PI/2)}
 },cal)
 const baranda=(x,y,z,X,Y,Z)=>{
  const n=Math.ceil(Math.hypot(X-x,Z-z)/1.66)
  for(let j=0;j<=n;j++){
   const r=j/n
   d.tronco(x+(X-x)*r,y+(Y-y)*r+.508,z+(Z-z)*r,.025,.025,1.04,acero)
  }
  for(const v of d.detalle?[.23,.445,.655,.864,1.03]:[.48,1.03])
   d.viga(x,y+v,z,X,Y+v,Z,v>1?.033:.015,acero)
 }
 function rampa(x,X,z,l,y,Y,frente){
  d.superficie(0,0,0,'Rampa exterior de Riomar',T=>{
   const s=new T.Shape()
   s.moveTo(x,-.31);s.lineTo(X,-.31);s.lineTo(X,Y);s.lineTo(x,y);s.closePath()
   return {geometria:new T.ExtrudeGeometry(s,{depth:l,bevelEnabled:false}).translate(0,0,z)}
  },piedra)
  baranda(x,y,z+l,X,Y,z+l)
  if(frente)baranda(x,y,z,X,Y,z)
 }
 // Plataforma, escalones y barandas visibles desde las dos aceras.
 b(-3.975,.313,-1.51,7.95,1.196,3.077,piedra)
 b(-4.724,.239,.09,6.401,1.325,.319,piedra)
 rampa(-7.786,-1.612,.211,1.124,.901,.046,true)
 rampa(1.37,6.54,.058,1.126,.058,.88,false)
 b(7.016,.304,.628,.952,1.15,1.171,piedra)
 baranda(6.54,.88,1.184,7.466,.88,1.184)
 for(let j=0;j<6;j++)b(-.773,.072*j+.014,1.186-j*.224,1.546,.144*j+.34,.226,0xd3c7b4)
 baranda(-1.511,.91,0,-1.511,.053,1.341)
 baranda(.011,.91,0,.011,.053,1.341)
 baranda(-7.789,.901,.11,-1.556,.901,.11)
 // Zócalo liso y vano gris de dos crujías. Las piezas verticales
 // sobre el cristal separan los reflejos del cielo y del arbolado.
 b(6.212,4.633,.014,12.48,.435,.329,marfil)
 for(const [x,w] of [[4.364,3.424],[8.176,2.58]]){
  b(x+w*.5,2.159,.016,w,4.487,.092,0x9c988b)
  b(x+w*.5,4.343,.076,w,.124,.158,0x817f79)
  const u=x+w*.277,v=x+w*.773
  b(u,3.108,.086,w*.414,1.598,.069,0x656e6b)
  b(u,3.108,.142,w*.393,1.514,.084,vidrio)
  b(v,1.94,.078,w*.282,2.211,.064,0x686b61)
  b(v,1.94,.127,w*.258,2.117,.052,0xb5ced2)
  if(x>8)b(x+w*.5,.354,.12,w,.962,.296,marfil)
  if(d.detalle){
   b(u,2.982,.197,w*.389,.038,.04,0x697270)
   b(u,3.341,.184,w*.389,.672,.022,0x658387)
   b(v,1.988,.166,.035,2.119,.032,acero)
  }
 }
 // Placa de revestimiento blanco detrás del texto con las dos juntas
 // que se aprecian en la foto oblicua del frente.
 b(2.18,2.236,.006,4.34,4.362,.026,cal)
 if(d.detalle)for(const x of [.465,3.907])b(x,2.236,.02,.012,4.354,.009,0xd2cec6)
 // Sobre la pared blanca las letras se generan en lienzo. Medallón
 // de formas simples que aproxima la mancha verde y dorada de la foto.
 for(const [t,y,w,h] of [['POLICÍA NACIONAL',4.183,2.55,.328],['ESTACIÓN DE POLICÍA',3.05,3.009,.296],
  ['RIOMAR',2.727,1.337,.315],['ALCALDÍA DE BARRANQUILLA',2.267,2.721,.215]])
  d.panel(2.21,y,.038,0,w,h,t,placa)
 d.esfera(2.21,3.59,.026,.342,.338,.041,0xb59b61)
 d.esfera(2.21,3.59,.062,.288,.292,.037,0x475c42)
 d.esfera(2.21,3.59,.094,.111,.144,.03,marfil)
 d.esfera(.572,2.288,.046,.141,.159,.04,0xb59b61)
 if(d.detalle){
  for(const x of [.71,3.664]){
   d.viga(x,4.509,.161,x,4.549,.386,.026,perfil)
   b(x,4.555,.397,.284,.09,.189,perfil)
   b(x,4.503,.4,.228,.018,.127,marfil)
  }
 }
 // Cubierta oscura calada de la entrada y ventanillas en el paño lateral.
 b(-1.614,2.294,-3.056,3.306,4.16,.156,cal)
 b(-.081,2.44,-1.55,.18,1.002,1.482,sombra)
 b(-2.06,2.394,-2.952,1.924,1.084,.096,sombra)
 for(const x of [-5.755,-3.475,-.002])b(x,4.439,-1.641,.124,.253,3.548,perfil)
 for(const z of [-3.34,.113])b(-2.858,4.48,z,5.942,.273,.158,perfil)
 b(-3.443,2.61,-.136,.177,3.677,.177,perfil)
 if(d.detalle){
  for(let j=0;j<32;j++)b(-2.837,4.44,-3.227+j*.102,5.786,.122,.073,perfil)
  for(const x of [-2.672,-2.039,-1.422])b(x,2.384,-2.888,.049,1.09,.04,perfil)
  b(-.19,2.381,-1.634,.036,.968,.058,perfil)
 }else b(-2.858,4.481,-1.601,5.796,.125,3.28,perfil)
 // Caseta blanca que aparece tras la rampa en la fotografía lateral.
 b(-6.664,.848,-1.399,2.11,2.24,2.065,marfil)
 b(-6.664,2.598,-1.399,2.055,1.294,2.011,sombra)
 b(-6.664,3.422,-1.399,2.291,.409,2.232,cal)
 b(-6.664,3.663,-1.399,2.39,.096,2.332,marfil)
 for(const x of [-7.624,-5.703])for(const z of [-2.33,-.46])b(x,2.59,z,.196,1.416,.167,cal)
 b(-6.664,1.914,-.37,2.179,.105,.231)
 b(-4.397,3.401,-2.811,2.51,.146,.139,perfil)
 b(-4.397,1.792,-2.811,2.51,.136,.102,perfil)
 if(d.detalle)for(let i=0;i<17;i++)b(-5.518+i*.144,2.137,-2.81,.054,2.524,.083,perfil)
 // Demarcación del paso peatonal, tramo táctil y jardinera baja.
 b(1.846,-.139,5.958,20.385,.307,11.917,0xcac4b8)
 for(let i=0;i<7;i++)b(-.045,.028,1.954+i*.794,3.012,.022,.398,cal)
 b(-1.917,.034,6.52,.699,.035,9.635,franja)
 for(let i=0;i<7;i++)b(-2.843-.756*i,.028,3.788,.071,.021,4.133,cal)
 b(4.952,.15,1.622,6.741,.336,.756,0xb8ae9d)
 b(4.952,.325,1.622,6.547,.058,.604,0x544735)
 for(let i=0;i<13;i++)d.esfera(1.981+i*.495,.44,1.624,.308,.187,.241,i%2?0x3c5d38:0x577649)
 d.arbol(-8.367,1.135,9.18,'palma')
 d.arbol(8.527,2.085,9.02)
 d.orientar()
}

function toma(vista,nombre,u,y,v,a,inclinacion,campo){
 const [x,z]=punto(u,v)
 return {vista,nombre,origen:[X,Z],ojo:[x,y,z],rumbo:a-A,inclinacion,campo}
}
const [x,z]=punto(.806,12.83)
export const rioBosquesEstacion=[{
 id:'riomar-estacion-bosques',n:'Estación Riomar',dir:'Calle 94 con carrera 56 · Parque Bosques del Norte',
 x,z,a:.116-A,elevacion:-.08,radio:82,ocultar:[[-2404.3,-1584.6]],
 alturaJuego:4.85,pisosJuego:1,alto:4.85,
 edificio:{x:-2404.3,z:-1584.6,h:4.85,ancho:12.48,nombre:'Estación Riomar',encuadre:.452},
 solidos:[[-7.935,-2.991,-7.935,1.35,-1.5,1.35,-1.5,1.317,.05,1.317,.05,-3.001],[1.34,.017,1.34,2.01,8.33,2.01,8.33,.014]]
  .map(p=>p.flatMap((u,j)=>j%2?[]:punto(u,p[j+1]))),
 altosSolidos:[3.68,1.86],
 perspectivas:[toma('marquesina','Marquesina de la calle 94',-6.984,1.58,6.97,.72424,-.03297,53.87),
  toma('letras','Letras y escalones',3.097,1.5,5.57,-.70376,-.17036,81.27)],
 fuente:'https://www.barranquillaglobal.com/2026/09/26/con-nueva-estacion-en-riomar-alcalde-char-supera-inversion-de-112-000-millones-para-la-seguridad-de-barranquilla-y-su-area-metropolitana/',
 alcance:'Fachada pública, franja de vidrio, marquesina y rampas hacia la 94. Escala y extremos estimados. Solo el bloque que da a la calle.',
 dibujar
}]
