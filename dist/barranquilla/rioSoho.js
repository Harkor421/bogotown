// SOHO 53 · Altos de Riomar. Ver source/barranquilla/norte/rioSoho.md.
// La entrada da a la carrera 53. El costado hacia la calle 94 es el
// más largo del trapecio. El semisótano queda bajo el nivel de recepción.
const X=-2470.6,Z=-1408.1,A=-.427
const {sin,cos,atan2}=Math
const cal=0xf9f8f1,blanco=0xededea,aluminio=0xbdc4c4,
      antracita=0x383a42,acero=0x646e78,azul=0x385e80,humo=0x334a5d,
      marfil=0xd8c8b1,arena=0xc9b9a6
function edificio(d){
 d.orientar(X,Z,A)
 const b=(x,y,z,w,h,f,c)=>d.caja(x,y,z,w,h,f,0,c)
 function vidrio(x,y,z,w,h,n,c){
  b(x,y,z,w,h,.081,c)
  if(!d.detalle)return
  for(let j=0;j<=n;j++)b(x+w*(j/n-.5),y,z+.054,.046,h,.053,aluminio)
  for(const s of [-1,1])b(x,y+s*(h*.5-.011),z+.064,w+.023,.051,.062,aluminio)
 }
 // En la foto de la torre entera se ven cinco niveles de galerías
 // dobles. La línea de balcón sobresale del paño quebrado de la derecha.
 // Mantener el perímetro libre entre la carrera 53 y el semisótano.
 b(-.404,11.872,-1.743,12.144,16.416,19.699,blanco)
 b(-.381,1.428,-1.089,11.817,5.058,20.214,blanco)
 b(5.618,1.205,-1.199,.175,5.306,20.211,blanco)
 b(-.331,4.09,-.727,12.316,.267,19.791,cal)
 // Jambas de grafito y bandas de pared hasta la terraza.
 b(-6.366,13.281,9.734,.354,18.549,3.876,antracita)
 b(5.683,12.99,7.893,.174,19.116,2.693,acero)
 b(-4.466,12.01,9.366,1.888,16.213,2.849,cal)
 b(3.414,12.095,8.848,1.45,16.389,1.988,cal)
 const ejes=[[-5.817,.698,10.696],[-2.017,2.953,11.072],[1.106,2.959,10.854],[4.863,1.339,9.212]]
 for(let j=0;j<5;j++){
  const y=4.077+3.146*j
  for(const [u,w,z] of ejes){
   vidrio(u,y+1.419,8.162,w-.047,2.452,w>2?3:1,j%2?humo:azul)
   b(u,y+.114,(z+7.89)*.5,w+.164,.373,z-7.89,cal)
   b(u,y+.333,z-.074,w+.123,.335,.152,cal)
   b(u,y+.884,z-.067,w+.048,.785,.06,0x335777)
   b(u,y+1.296,z-.069,w+.093,.045,.067,aluminio)
   if(w>2){
    const s=u>0?1:-1,x=u+s*(w*.5+.021),f=z-(s===1?9.835:10.784)
    b(x,y+.891,z-f*.5,.068,.773,f,0x375772)
    b(x,y+1.295,z-f*.5,.069,.045,f,aluminio)
    b(x,y+.394,z-f*.5,.099,.21,f,cal)
   }
   if(!d.detalle)continue
   d.cristalClaro(u,y+.887,z-.023,w+.044,.755,.023,0x98bcca)
   const n=w>2?4:2
   for(let i=1;i<n;i++)b(u+w*(i/n-.5),y+.887,z-.023,.025,.782,.037,acero)
   if(w>2){
    d.tronco(u,y+2.982,9.31,.099,.104,.062,acero)
    d.tronco(u,y+2.941,9.31,.084,.084,.025,0xfff1ce)
    b(u-.91,y+2.471,8.217,.281,.281,.051,acero)
    d.perfiles(u-.91,y+2.471,8.248,.261,.236,.026,8,true,antracita)
   }
  }
  b(-.457,y+1.534,9.516,.166,3.154,2.984,cal)
  b(-.449,y+2.679,8.197,6.271,.421,.16,cal)
  if(d.detalle){
   // Ranuras horizontales en el machón derecho. Pequeños apliques negros
   // en la mocheta que da al balcón lateral.
   b(3.417,y+.173,9.855,1.453,.039,.029,0xc8c6be)
   b(-4.466,y+.173,10.805,1.888,.039,.029,0xd1cfc7)
   b(4.155,y+2.356,9.661,.085,.143,.141,antracita)
  }
  for(const u of [-4.708,-1.886,.942,3.84]){
   b(u,y+1.481,-11.629,1.915,1.713,.114,humo)
   if(d.detalle)b(u,y+1.464,-11.693,.059,1.721,.038,aluminio)
  }
  for(const s of [-1,1])for(const v of [-8.336,-4.592,.583,4.784]){
   const x=s===1?5.674:-6.533
   b(x,y+1.536,v,.114,1.633,2.106,azul)
   if(d.detalle){
    b(x+s*.058,y+1.547,v,.048,1.633,.065,aluminio)
    b(x,y+.687,v,.266,.086,2.297,cal)
   }
  }
 }
 // Terraza de la ficha de Hábitat. La galería superior queda abierta
 // a la carrera, sobre las cinco plantas inferiores.
 b(-.361,20.081,-1.183,12.397,.197,20.755,blanco)
 b(-1.544,21.182,-6.543,6.033,2.348,5.869,cal)
 for(const x of [-4.884,.147,4.368])for(const z of [-2.832,3.768])b(x,21.303,z,.142,2.35,.141,acero)
 b(-.212,22.497,.438,10.152,.198,7.192,blanco)
 b(2.731,20.505,-6.504,2.114,.816,3.341,arena)
 b(2.731,20.927,-6.504,1.753,.068,2.966,0x468c9a)
 b(-.335,20.58,-11.321,12.304,.943,.136,blanco)
 for(const x of [-6.398,5.671])b(x,20.58,-1.221,.147,.943,20.318,blanco)
 b(-.356,22.492,6.581,12.331,.221,5.367,antracita)
 b(-1.946,22.495,10.146,9.318,.226,1.852,antracita)
 b(-5.053,22.495,11.431,3.151,.226,.713,antracita)
 b(3.413,22.499,9.613,1.74,.222,.759,blanco)
 b(2.913,22.211,10.004,.713,.719,.452,blanco)
 b(3.422,21.268,8.977,1.447,2.482,1.729,cal)
 b(3.436,22.15,9.871,1.315,.174,.124,marfil)
 b(-.459,21.263,9.508,.137,2.458,2.911,cal)
 for(const [u,w,z] of ejes){
  b(u,19.974,(z+8.008)*.5,w+.171,.296,z-8.008,blanco)
  b(u,20.55,z-.049,w+.123,.899,.068,0x34526a)
  b(u,21.023,z-.051,w+.154,.065,.073,aluminio)
  if(d.detalle){
   d.cristalClaro(u,20.554,z-.006,w+.121,.878,.021,0x96bfcd)
   for(let i=1;i<4;i++)b(u+w*(i*.25-.5),20.544,z-.01,.04,.901,.035,acero)
  }
 }
 b(-4.471,20.405,9.918,1.921,.799,1.803,blanco)
 b(-4.451,20.903,10.838,1.892,.349,.063,0x375778)
 b(-4.446,21.116,10.841,1.925,.058,.077,aluminio)
 // Escalera central, rampa lateral y el zócalo negro con la placa.
 b(-.315,3.819,9.185,12.391,.394,.404,antracita)
 b(-6.297,1.949,9.191,.341,3.918,.441,antracita)
 b(-6.181,3.829,10.052,.492,.327,1.784,antracita)
 b(5.577,3.823,6.763,.337,.391,5.248,antracita)
 b(4.791,2.378,9.136,1.703,2.99,.434,blanco)
 b(-2.242,2.658,9.205,3.655,2.842,.331,antracita)
 b(-5.184,2.192,9.166,2.257,2.919,.373,cal)
 b(4.276,2.555,9.143,2.334,3.215,.346,cal)
 vidrio(1.362,2.771,9.121,3.517,2.318,2,humo)
 b(1.382,4.049,9.561,3.836,.136,.721,acero)
 b(-5.229,2.741,9.374,1.37,1.492,.049,acero)
 for(const y of [2.047,2.489,2.918,3.357])b(-5.228,y,9.417,1.413,.122,.047,cal)
 if(d.detalle)for(let i=0;i<17;i++)b(-5.895+.083*i,2.718,9.408,.017,1.478,.021,aluminio)
 b(-2.741,.804,9.132,3.719,.884,.239,0x20252e)
 b(-2.736,1.309,9.231,4.251,.182,.511,cal)
 for(let j=0;j<16;j++)b(-4.529+j*.24,.801,9.282,.061,.904,.073,cal)
 b(1.531,.955,10.381,3.546,1.37,2.534,marfil)
 for(let j=0;j<7;j++){
  const y=1.592-j*.148,z=11.729+j*.366
  b(.825,y-.531,z,2.211,1.037,.366,arena)
  b(.825,y,z,2.224,.041,.379,0xe9dbc4)
 }
 for(const u of [-.305,1.95]){
  b(u,1.41,10.419,.146,.942,2.309,antracita)
  d.viga(u,2.346,10.076,u,2.343,11.647,.043,aluminio)
  d.viga(u,2.343,11.647,u,1.382,14.068,.043,aluminio)
  for(let j=0;j<4;j++)b(u,1.947-j*.313,11.688+j*.782,.067,.808,.069,acero)
 }
 // Pasarela inclinada paralela a la escalera.
 for(let j=0;j<23;j++)b(2.47,1.309-j*.048,11.676+j*.17,.889,.619,.185,marfil)
 for(const [x,w] of [[-5.615,1.723],[4.59,3.048]]){
  b(x,.587,11.113,w,.986,1.417,antracita)
  for(let j=0;j<9;j++){
   const u=x+w*((j+.5)/9-.5)
   d.esfera(u,1.213,11.074,w*.103,.288,.536,j%2?0x558248:0x759336)
   if(d.detalle)d.esfera(u,1.448,11.279,.061,.083,.067,0xd2413c)
  }
 }
 d.panel(-2.349,2.944,9.385,0,1.886,.471,'soho-53-placa',g=>{
  g.scale(1.88,1);g.fillStyle='#eae7de';g.textAlign='center';g.font='86px sans-serif'
  g.fillText('SOHO 53',272,97,981)
 })
 d.panel(-1.776,2.439,9.385,0,1.035,.23,'soho-53-numero',g=>{
  g.scale(1.88,1);g.fillStyle='#eae7de';g.textAlign='center';g.font='86px sans-serif'
  g.fillText('91 - 132',272,101,985)
 })
 d.orientar()
}
function vista(vista,nombre,u,h,v,a,inclinacion,campo){
 return {vista,nombre,origen:[X,Z],ojo:[X+cos(A)*u+sin(A)*v,h,Z-sin(A)*u+cos(A)*v],
  rumbo:a-A,inclinacion,campo}
}
const x=-2478.142,z=-1388.63
export const rioSoho=[{
 id:'riomar-soho-53',n:'SOHO 53',dir:'Carrera 53 #91-132 · Altos de Riomar',
 x,z,a:atan2(X-x,z-Z),elevacion:-.216,radio:132,
 ocultar:[[X,Z]],pisosJuego:6,dibujar:edificio,
 edificio:{x:X,z:Z,h:20.08,ancho:12.48,encuadre:.538,nombre:'SOHO 53'},
 perspectivas:[
  vista('frente','SOHO 53 y la fachada de la clínica',7.359,1.74,16.37,-.811,-.696,88.585),
  vista('galeria','Galería y visera de la terraza',4.522,18.275,19.743,-.414,-.139,58),
  vista('placa','Letrero y acceso',-.907,2.027,15.542,-.201,-.125,56)
 ],
 alcance:'Se confirman el acceso, cinco bandas de balcones dobles y la galería superior. Desconocemos la distribución de la terraza cubierta y la trasera.',
 fuente:'https://www.habitatpci.com/inmueble/soho-53/'
}]
