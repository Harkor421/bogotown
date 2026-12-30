// K-58. La vista hacia el costado de la calle 82 se contrasta en rioK58.md.
// La muesca en el lado de Gaia y el frente se trazan según la planta 200604.
const {sin,cos,atan2,PI}=Math
const X=-1305.7,Z=-1036.8,A=2.716
const punto=(u,v)=>[X+u*cos(A)+v*sin(A),Z-u*sin(A)+v*cos(A)]
const yeso=0xe2c5ad,losa=0xe9d5bd,marfil=0xeee5d6,cemento=0x99948c,
 piedra=0x76818a,pizarra=0x56616c,metal=0x3e4950,noche=0x2c3b47,laton=0xb99e7f,
 cristal=0x567080,vidrio=0x93abb3,cortina=0xb6b4ad,ambar=0xcf9e6e,bronce=0x84634a

function k58(d){
 d.orientar(X,Z,A)
 const c=(u,y,v,w,h,f,t,a=0)=>d.caja(u,y,v,w,h,f,a,t)
 const perfil=(u,y,v,w,h,s,t)=>{
  c(u,y,v,w+.132,h+.131,.077,pizarra)
  c(u,y,v+s*.069,w,h,.078,t)
  if(!d.detalle)return
  d.cristalClaro(u,y,v+s*.115,w-.068,h-.046,.04,vidrio)
  c(u,y-.5*h-.059,v+s*.082,w+.117,.087,.227,marfil)
  if(w>1.1)d.perfiles(u,y,v+s*.156,w-.082,h-.061,.035,w>2.5?3:2,false,marfil)
 }
 // El lado de la calle 82 es continuo. La cara de Gaia deja un patio entre dos cuerpos.
 function planta(base,fin,tono){
  const y=(base+fin)*.5,h=fin-base
  c(-3.122,y,-.027,5.289,h,28.493,tono)
  c(2.629,y,-9.496,6.234,h,9.459,tono)
  c(2.635,y,8.799,6.235,h,10.816,tono)
  c(3.747,y,2.58,3.988,h,1.629,tono)
  c(-.246,y,2.916,.474,h,.935,tono)
 }
 planta(-1.472,1.479,pizarra)
 planta(1.479,5.19,losa)
 planta(5.19,34.32,yeso)
 planta(34.32,34.472,marfil)

 // Ranura de ventilación vertical vista a la derecha del muro claro.
 c(-3.642,18.51,14.362,4.273,34.176,.514,pizarra)
 c(-3.337,18.565,14.642,1.592,32.358,.162,noche)
 for(const s of [-1,1])c(-3.349+s*.871,18.519,14.732,.121,32.425,.285,piedra)
 c(-3.646,35.606,14.372,4.365,.128,.581,piedra)
 for(let i=0;i<10;i++){
  const y=1.62+i*3.28
  c(-3.328,y+1.79,14.751,1.505,2.037,.085,i%3?0x5b696b:bronce)
  if(d.detalle)for(let j=0;j<8;j++)
   c(-3.34,y+.857+j*.267,14.854,1.544,.099,.184,j%4?cemento:piedra)
 }
 // Ocho plantas corrientes. Paños de tamaño desigual y pares de huecos bajos.
 for(let i=0;i<8;i++){
  const b=5.19+i*3.143,y=b+1.65
  for(const [k,[z,w,h]] of [
   [-11.902,3.043,1.564],[-8.583,1.257,1.516],[-5.804,1.674,1.655],[-2.832,1.302,1.678],
   [.241,.98,1.605],[3.186,1.267,1.667],[6.551,1.574,1.612]
  ].entries()){
   const t=sin(k*.862+i*2.011)>.334?cortina:cristal
   c(-5.788,y,z,.095,h+.149,w+.127,metal)
   c(-5.842,y,z,.067,h,w,t)
   if(!d.detalle)continue
   d.cristalClaro(-5.893,y,z,.044,h-.054,w-.043,vidrio)
   const n=w>2.6?3:2
   for(let j=0;j<=n;j++)c(-5.931,y,z+w*(j/n-.5),.046,h,.042,marfil)
   c(-5.933,y+.292,z,.046,.044,w,marfil)
   c(-5.886,y-.5*h-.043,z,.245,.082,w+.213,marfil)
  }
  for(const z of [9.714,11.435])c(-5.826,y-.064,z,.134,.623,.882,metal)
  // Los huecos del frente hacia la 58 se completan por ritmo.
  perfil(-.084,y+.197,14.214,.739,.762,1,metal)
  perfil(2.343,y,14.213,2.651,1.772,1,i%4?cristal:cortina)
  perfil(4.856,y,14.209,1.048,1.743,1,cristal)
  perfil(-3.371,y,-14.29,2.622,1.677,-1,cristal)
  perfil(-.263,y,-14.29,1.312,1.613,-1,metal)
  perfil(3.371,y,-14.29,2.955,1.722,-1,i%3?cristal:cortina)
  for(const z of [-11.771,-7.623,5.703,9.775,12.635]){
   const ancho=z>11?1.34:2.158
   c(5.773,y,z,.078,1.656,ancho+.105,metal)
   if(d.detalle){
    d.cristalClaro(5.834,y,z,.047,1.539,ancho,vidrio)
    c(5.87,y,z,.053,1.563,.066,marfil)
    c(5.828,y-.82,z,.235,.093,ancho+.227,losa)
   }
  }
  for(const z of [-2.847,-.708]){
   c(-.422,y,z,.117,1.316,1.211,cristal)
   if(d.detalle)c(-.336,y-.669,z,.229,.126,1.361,losa)
  }
  if(d.detalle){
   c(2.647,b,-4.776,6.123,.152,.114,losa)
   c(-5.822,b,-.051,.086,.048,28.282,losa)
   c(2.064,b,14.229,7.034,.05,.09,losa)
  }
 }
 // Ático. Los huecos grandes bajo la cornisa y el paño estrecho continúan sobre la calle.
 for(const z of [-11.524,-7.265,-2.662,2.211,9.548]){
  const w=z>4?1.654:3.328
  c(-5.83,32.576,z,.161,1.208,w,bronce)
  c(-5.929,32.788,z,.043,.703,w-.19,noche)
  c(-5.984,31.952,z,.347,.187,w+.238,losa)
 }
 c(-5.86,34.263,-.036,.239,.231,28.421,losa)
 perfil(2.142,32.385,14.209,4.236,2.267,1,cristal)
 perfil(1.462,32.376,-14.29,4.296,2.071,-1,cristal)
 c(-2.413,35.243,-1.342,3.739,1.616,5.947,losa)
 c(-2.412,36.058,-1.344,3.928,.178,6.152,cemento)
 c(-2.486,35.2,1.719,2.036,.86,.134,pizarra)
 if(d.detalle){
  for(let j=0;j<5;j++)c(-2.482,34.883+j*.158,1.78,2.083,.059,.161,piedra)
  for(const x of [.777,3.165]){
   c(x,34.693,-8.591,1.904,.433,3.601,cemento)
   for(const z of [-9.457,-7.731])d.tronco(x,34.973,z,.611,.611,.134,pizarra)
  }
 }

 // Semisótano y vestíbulo, interpretados en el retiro frontal. La portería
 // y la posición de la rampa no se identifican en las fotos desde la 82.
 c(1.964,3.356,14.258,6.862,3.619,.273,metal)
 for(let j=0;j<5;j++){
  const x=-.829+j*1.392
  c(x,3.311,14.453,1.332,3.193,.088,j===2?cristal:noche)
  d.cristalClaro(x,3.313,14.513,1.291,3.123,.049,vidrio)
  if(d.detalle)c(x-.672,3.31,14.545,.049,3.199,.085,laton)
 }
 for(const s of [-1,1])c(1.942+s*.087,3.032,14.618,.055,1.056,.071,laton)
 c(1.958,4.833,15.541,7.544,.316,2.683,metal)
 c(1.971,4.66,15.611,7.427,.079,2.573,ambar)
 c(1.969,1.389,15.588,7.29,.446,2.757,marfil)
 for(const x of [-1.407,5.263]){
  c(x,3.059,16.545,.228,3.324,.235,pizarra)
  if(d.detalle)c(x,3.043,16.674,.101,2.907,.049,laton)
 }
 for(let j=0;j<12;j++){
  const y=1.473-j*.182,v=17.12+j*.339
  c(1.965,(y-.847)*.5,v,4.89,y+.847,.394,cemento)
  c(1.965,y+.058,v,4.953,.116,.395,marfil)
  for(const s of [-1,1]){
   const x=1.965+s*2.217
   if(d.detalle&&j%3===1)c(x,y+.545,v,.052,.894,.052,piedra)
   if(j===0)d.viga(x,2.512,v,x,.512,v+3.731,.044,metal)
  }
 }
 c(-3.675,.535,14.473,3.653,2.491,.29,noche)
 for(let j=0;j<10;j++)c(-3.685,.007+j*.191,14.635,3.47,.083,.121,piedra)
 d.adoquin(-3.65,18.076,3.864,7.271,cemento)
 d.adoquin(1.851,21.289,5.287,1.378,cemento)
 for(const x of [-1.041,5.016]){
  c(x,.201,18.47,.769,1.886,3.083,pizarra)
  c(x,1.17,18.481,.804,.118,3.19,marfil)
  for(let i=0;i<5;i++){
   const z=17.294+.588*i
   d.esfera(x,1.418,z,.384,.298,.386,0x58743f)
   if(d.detalle)d.mata(x,1.431,z,.733+.152*cos(i),i,0x587b46)
  }
 }
 if(d.detalle){
  for(let k=0;k<3;k++)c(-.043+k*2.041,4.617,15.806,.282,.038,.282,0xffeac5)
  for(const x of [-10.97,-6.47,-1.98,2.44,7.13,11.729]){
   for(let k=0;k<3;k++)c(-5.842,.617+.209*k,x,.189,.089,2.675,piedra)
   c(-5.81,3.284,x,.108,1.539,2.513,cristal)
  }
 }
 d.orientar()
}

function vista(vista,nombre,u,h,v,a,b,inclinacion,campo){
 const [x,z]=punto(u,v),[i,j]=punto(a,b)
 return {vista,nombre,origen:vista==='calle82'?[x,z]:[X,Z],ojo:[x,h,z],rumbo:atan2(i-x,z-j),inclinacion,campo}
}
// El centro de inventario cae en el entrante. La marca para ocultar queda en el ala continua.
const ancla=punto(-1.25,-.572)
const [x,z]=punto(-4.112,25.858),[a,b]=punto(-1.585,14.256)
export const rioK58=[{
 id:'riomar-k58',n:'K-58',dir:'Carrera 58 #82-41 · Riomar',x,z,a:atan2(a-x,z-b),
 radio:193,elevacion:-.549,ocultar:[ancla],alturaJuego:34.32,pisosJuego:11,alto:36.19,
 edificio:{x:ancla[0],z:ancla[1],h:34.32,nombre:'K-58',ancho:11.64,encuadre:.515},dibujar:k58,
 fuente:'https://y.cdrst.com/foto/hotel-sf/1445c756/granderesp/foto-hotel-1445bcac.jpg',
 alcance:'Costado probable sobre la calle 82 y franja de rejillas según dos fotos. La placa, los bajos y la distribución de la terraza están pendientes de contraste en sitio.',
 perspectivas:[
  vista('costado','Costado desde la calle 82',-36.757,19.816,26.333,-5.71,.112,-.153,51),
  vista('ranura','Banda de rejillas',-18.457,26.346,27.534,-3.311,14.399,-.093,54),
  vista('calle82','Desde la calle 82',-45.789,2.508,92.349,-5.789,7.313,-.338,30),
  vista('entrante','Retiro en la planta',15.821,45.571,7.916,2.25,-2.411,.778,60)
 ]
}]
