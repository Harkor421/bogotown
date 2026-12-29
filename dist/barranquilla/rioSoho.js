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
 // Volumen alto sobre el acceso. Los balcones se alojan delante del
 // vidrio de las habitaciones, dejando visible el intradós desde la calle.
 b(-.404,11.872,-1.743,12.144,16.416,19.699,blanco)
 b(-.381,1.428,-1.089,11.817,5.058,20.214,blanco)
 b(-.33,4.065,-.358,12.303,.296,21.965,cal)
 b(-6.348,11.953,-.526,.355,16.186,22.006,antracita)
 b(-4.055,12.042,9.222,1.728,16.038,2.677,cal)
 b(3.962,12.042,9.005,1.498,16.038,2.342,cal)
 for(let j=0;j<5;j++){
  const y=4.181+3.146*j
  for(const [u,w,z] of [[-5.516,1.207,10.353],[-1.594,3.021,10.141],[1.602,3.021,10.141],[5.117,.813,9.702]]){
   vidrio(u,y+1.428,8.162,w-.043,2.41,w>2?3:1,j%2?humo:azul)
   b(u,y+.106,(z+7.896)*.5,w+.17,.247,z-7.896,cal)
   b(u,y+.331,z-.074,w+.088,.363,.152,cal)
   b(u,y+.811,z-.069,w-.054,.737,.075,0x37678d)
   b(u,y+1.197,z-.069,w+.024,.048,.067,aluminio)
   b(u,y+2.956,(z+7.946)*.5,w+.168,.28,z-7.927,blanco)
   if(!d.detalle)continue
   b(u,y+.846,z-.023,.03,.679,.036,acero)
   if(w>2){
    d.tronco(u,y+2.841,9.31,.099,.104,.062,acero)
    d.tronco(u, y+2.798,9.31,.084,.084,.025,0xfff1ce)
    b(u-.91,y+2.471,8.217,.281,.281,.051,acero)
    d.perfiles(u-.91,y+2.471,8.248,.261,.236,.026,8,true,antracita)
   }
  }
  b(0,y+1.532,9.155,.139,3.156,2.167,cal)
  b(0,y+2.582,8.197,6.281,.382,.16,cal)
  for(const u of [-6.144,-4.939,-3.153,3.167,4.755,5.603])b(u,y+1.482,u>3.5?8.984:9.121,.137,3.188,u>3.5?1.492:2.247,cal)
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
 b(-.361,20.081,-.679,12.397,.197,21.762,blanco)
 // Área común cubierta según la ficha. Orientación y proporciones estimadas.
 b(-1.544,21.182,-6.543,6.033,2.348,5.869,cal)
 for(const x of [-4.884,.147,4.368])for(const z of [-2.832,3.768])b(x,21.303,z,.142,2.35,.141,acero)
 b(-.212,22.497,.438,10.152,.198,7.192,blanco)
 b(2.731,20.505,-6.504,2.114,.816,3.341,arena)
 b(2.731,20.927,-6.504,1.753,.068,2.966,0x468c9a)
 for(const z of [-11.321,9.953])b(-.335,20.58,z,12.304,.943,.136,blanco)
 for(const x of [-6.398,5.671])b(x,20.58,-.741,.147,.943,21.279,blanco)
 // Escalera central, rampa lateral y el zócalo negro con la placa.
 b(-2.242,2.658,9.205,3.655,2.842,.331,antracita)
 b(-5.184,2.504,9.166,2.257,3.14,.373,cal)
 b(4.276,2.555,9.143,2.334,3.215,.346,cal)
 vidrio(1.362,2.771,9.121,3.517,2.318,2,humo)
 b(1.382,4.049,9.561,3.836,.136,.721,acero)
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
const x=-2478.142,z=-1388.63
export const rioSoho=[{
 id:'riomar-soho-53',n:'SOHO 53',dir:'Carrera 53 #91-132 · Altos de Riomar',
 x,z,a:atan2(X-x,z-Z),elevacion:-.216,radio:132,
 ocultar:[[X,Z]],pisosJuego:6,dibujar:edificio,
 edificio:{x:X,z:Z,h:20.08,ancho:12.48,encuadre:.538,nombre:'SOHO 53'},
 alcance:'Entrada y balcones bajos según Hábitat PCI. Pisos superiores y terraza estimados',
 fuente:'https://www.habitatpci.com/inmueble/soho-53/'
}]
