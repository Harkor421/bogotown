// Carrera 53 #91-150. Contornos de OpenStreetMap y comparación con la
// foto de la clínica en rioClinica53.md. El vestíbulo se ve desde fuera.
const X=-2493.6,Z=-1408.3,A=-.100781,C=Math.cos(A),S=Math.sin(A)
const punto=(u,v)=>[X+C*u+S*v,Z-S*u+C*v]
const gris=0x303032,negro=0x28272a,marfil=0xeee7dd,ocre=0xb37443,
 arena=0xcebda3,pared=0xdfcba8,metal=0xa3a4a3,ambar=0xffeacc,vidrio=0x343236
const baja=[[-6.6,-3.65],[-11.36,5.97],[.526,5.97],[.526,1.746],
 [2.132,1.746],[2.132,5.97],[6.53,5.97],[9.99,-6.54],[.67,-10.32]]
const alta=[[.69,-10.12],[-.23,-9.22],[1.28,-7.27],[-2.27,-3.59],
 [-2.55,1.66],[.99,1.81],[.59,5.87],[6.41,5.78],[9.8,-6.42]]
function volumen(d,nombre,p,y,h,t){
 d.superficie(0,y,0,nombre,T=>{
  const s=new T.Shape()
  p.forEach(([u,v],i)=>i?s.lineTo(u,-v):s.moveTo(u,-v))
  s.closePath()
  return {geometria:new T.ExtrudeGeometry(s,{depth:h,bevelEnabled:false}).rotateX(-Math.PI/2)}
 },t)
}
function letrero(g){
 g.textAlign='center';g.fillStyle='#fffef9'
 g.shadowColor='#ccdfff';g.shadowBlur=7
 g.font='italic 98px Georgia,serif';g.fillText('G',81,104)
 g.font='italic 110px Georgia,serif';g.fillText('A',104,96)
 g.shadowBlur=4;g.font='bold 64px Arial,sans-serif'
 g.fillText('DRA. ANGÉLICA GNECCO',588,75,813)
 g.fillStyle='#ece8df';g.font='25px Arial,sans-serif'
 g.fillText('CENTRO DE MEDICINA ESTÉTICA, DERMATOLOGÍA Y LÁSER',588,108,817)
}
function clinica(d){
 d.orientar(X,Z,A)
 const c=(x,y,z,w,h,f,t=marfil,a=0)=>d.caja(x,y,z,w,h,f,a,t)
 volumen(d,'Clínica · base',baja,-.73,4.139,pared)
 volumen(d,'Clínica · planta alta',alta,3.409,2.831,arena)
 // Ala baja con garaje y ventana retirada sobre la cochera.
 c(-4.544,3.087,6.557,13.25,.769,1.283,gris)
 c(-4.541,2.695,7.122,13.223,.058,.113,ambar)
 c(-5.283,1.749,6.029,7.94,2.193,.181,0x9c8d80)
 c(-5.285,1.816,6.149,7.817,1.911,.102,arena)
 for(let i=0;i<4;i++)c(-5.284,.927+.46*i,6.207,7.777,.017,.033,0x837566)
 c(-.857,5.774,1.839,4.419,.954,1.217,gris)
 c(-.795,5.267,2.36,4.229,.059,.089,ambar)
 c(-1.231,4.396,1.8,1.943,1.128,.178,vidrio,-.042)
 c(-1.257,4.389,1.889,.077,1.134,.11,gris)
 // Bastidor principal y lamas verticales de madera.
 c(2.878,5.989,6.082,7.331,1.154,1.386,negro)
 c(2.797,5.405,6.548,7.089,.047,.158,ambar)
 d.panel(2.666,5.984,6.811,0,5.865,.879,'dermatologia-53',letrero)
 c(5.536,2.996,5.903,1.843,5.327,.445,gris)
 c(3.672,4.66,5.924,1.909,1.042,.147,vidrio)
 c(3.668,4.652,6.021,.047,1.043,.041,gris)
 c(3.674,3.434,5.987,1.897,1.418,.085,0xe1b97a)
 c(3.647,1.686,6.051,1.965,2.15,.152,0xefd3a4)
 c(2.298,2.99,5.965,.848,4.974,.251,arena)
 c(-.425,4.375,4.254,.561,2.12,3.514,arena)
 c(.941,4.409,5.896,1.957,2.079,.213,0x97582e)
 c(-.21,1.725,6.035,1.389,2.262,.153,0x98542b)
 c(-1.167,1.69,6.058,.548,2.242,.128,gris)
 if(d.detalle){
  for(let j=0;j<43;j++)c(.008+.045*j,4.399,6.026,.025,1.989,.063,j%3?0xba7f4c:0x97613a)
  for(let j=0;j<29;j++)c(-.855+.047*j,1.721,6.138,.029,2.19,.054,ocre)
  for(const [x,y,z,w,h] of [[3.674,4.659,6.048,1.835,.98],[-1.219,4.406,1.963,1.866,1.092]])
   d.cristalClaro(x,y,z,w,h,.031,0x8c969c)
  // Rombo metálico en la ventana del jardín.
  for(const signo of [-1,1])for(let j=-3;j<=3;j++){
   const k=.484*j,a=Math.max(-.948,-.602-k),b=Math.min(.948,.602-k)
   if(b>a)d.viga(3.65+a,1.679+signo*1.695*(a+k),6.179,3.65+b,1.679+signo*1.695*(b+k),6.179,.011,0x675749)
  }
  d.cieloRaso(.962,5.337,6.263,2.026,.071,.846,0,0xf8dfb6)
  d.tronco(.893,5.288,6.335,.104,.104,.054,ambar)
 }
 // Hueco del acceso. Su fondo se limita a la porción visible de la foto.
 c(1.329,1.727,1.831,1.603,2.238,.131,0x87736b)
 c(1.328,2.966,3.874,1.636,.445,4.294,marfil)
 c(1.331,.349,4.55,1.758,.727,5.677,marfil)
 c(1.327,.719,4.534,1.652,.019,5.673,0xe4dac7)
 for(const x of [.613,2.032])c(x,1.714,5.946,.103,2.092,.147,marfil)
 c(1.327,2.729,5.965,1.622,.147,.161)
 if(d.detalle){
  c(1.948,1.151,2.819,.327,.887,.941,0x716057)
  c(1.388,1.57,1.936,.653,1.673,.113,0x4c443e)
  for(let j=0;j<5;j++){
   c(.576,1.707,2.531+j*.554,.093,2.016,.061,j===4?ambar:ocre)
   c(2.099,1.697,2.42+j*.646,.09,1.979,.041,j===2?ambar:0x987a5e)
   c(1.337,.734,2.5+j*.93,1.571,.011,.014,arena)
  }
  for(let j=0;j<4;j++)c(1.315,2.725,2.283+j*.942,.137,.038,.131,ambar)
  c(.94,1.726,5.8,.032,2.022,.057,metal)
  d.cristalClaro(.789,1.713,5.82,.277,1.914,.028,0xd1cabc)
 }
 // Jardín y cerramiento de vidrio independiente del portón de barrotes.
 c(-.849,.261,7.784,13.782,.738,3.549,0xd0bfac)
 c(3.942,.608,7.722,4.832,.297,2.863,0x97886f)
 c(3.939,.778,7.728,4.686,.063,2.714,0x587142)
 for(const x of [2.388,3.495,4.542]){
  d.tronco(x,1.228,6.909,.054,.039,1.077,0x6b4c32)
  d.esfera(x,1.931,6.909,.179,.933,.179,0x496338)
 }
 for(let j=0;j<9;j++)d.mata(1.934+j*.474,.812,7.694+.15*Math.cos(j),.59+j%3*.11,j*1.63,0x698345)
 c(-.318,2.704,9.544,2.258,.139,.296,arena)
 for(const x of [-1.383,.702])c(x,1.579,9.548,.193,2.128,.339,arena)
 c(3.933,.497,9.526,6.512,.338,.173,arena)
 c(-4.637,2.448,9.458,6.394,.115,.133,negro)
 c(-4.637,.709,9.463,6.394,.117,.124,negro)
 c(-4.642,2.682,9,6.494,.433,1.186,gris)
 c(-4.648,2.457,9.491,6.431,.05,.074,ambar)
 if(d.detalle){
  for(let i=0;i<71;i++)c(-7.716+i*.089,1.579,9.469,.044,1.733,.083,negro)
  for(let j=0;j<4;j++){
   d.cristalClaro(1.53+j*1.614,1.733,9.511,1.608,2.174,.023,0xb0c2bd)
   c(2.339+j*1.614,1.727,9.53,.023,2.178,.037,metal)
  }
  d.cristalClaro(-.334,1.626,9.54,1.897,2.009,.022,0xbbc9c7)
  c(-.334,1.627,9.574,.019,2.002,.025,metal)
  for(const x of [-.422,-.246])c(x,1.682,9.647,.033,.622,.062,metal)
  for(let j=0;j<2;j++)c(-.361,.669+j*1.909,9.574,.25,.062,.061,metal)
  d.adoquin(-.326,9.987,2.065,.437,0xd9caba)
 }else for(let i=0;i<19;i++)c(-7.703+i*.344,1.59,9.458,.086,1.697,.082,negro)
 d.orientar()
}

function toma(vista,nombre,u,y,v,r,inclinacion,campo){
 const [x,z]=punto(u,v)
 return {vista,nombre,origen:[X,Z],ojo:[x,y,z],rumbo:r-A,inclinacion,campo}
}
const [x,z]=punto(-.137,15.45)
export const rioClinica53=[{
 id:'riomar-clinica-53',n:'Clínica Angélica Gnecco',dir:'Carrera 53 #91-150 · Altos de Riomar',
 x,z,a:.113-A,elevacion:-.132,radio:115,alto:6.567,alturaJuego:6.24,pisosJuego:2,
 ocultar:[[X,Z]],edificio:{x:X,z:Z,h:6.24,ancho:17.89,nombre:'Clínica de la 53',encuadre:.473},
 fuente:'https://draangelicagnecco.co/laclinica/',
 alcance:'Frente documentado por la clínica. Retiro superior del mapa, cierre de vidrio, rótulo y jardín. El vestíbulo se aproxima hasta donde es visible.',
 perspectivas:[
  toma('fachada','Fachada desde la acera',2.526,2.33,18.8,-.141,-.128,36.48),
  toma('acceso','Acceso bajo la marquesina',-.31,2.142,12.612,.22,.061,50),
  toma('rotulo','Madera y rótulo',5.051,4.817,13.611,-.349,-.132,37),
  toma('retranqueo','Ala sobre el garaje',-12.727,15.21,12.837,.749,.579,52)
 ],
 solidos:[[-7.877,9.321,7.148,9.321,7.148,9.726,-1.706,9.726,-1.706,9.591,-7.877,9.591].flatMap((x,i,p)=>i%2?[]:punto(x,p[i+1]))],
 altosSolidos:[2.934],dibujar:clinica
}]
