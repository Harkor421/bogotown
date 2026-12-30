// Calle 99 #48-19, Villa Santos. Planta © colaboradores de OpenStreetMap.
// Referencia de la parte posterior en norte/villaCastellana99.md.
// La entrada y el color de las caras ocultas son provisionales.
const {PI,cos,sin,atan2}=Math
const X=-3509.5,Z=-928.7,A=-2.02124,C=cos(A),S=sin(A)
const punto=(u,v)=>[X+u*C+v*S,Z-u*S+v*C]
const cal=0xebe9de,arena=0xdedace,crema=0xe7e3d4,piedra=0xaaa496,
 hierro=0x484d4e,gris=0x929799,vidrio=0x53626a,H=12.48

// Coordenadas locales de los quiebres del perímetro. +Z mira hacia
// Sunset, +X a la carrera 48 y -Z a la calle 99.
const tramos=[
 [-12.57,8.93,-13.5,-11.39],
 [-12.57,10.61,-11.39,-9.08],
 [-12.57,12.49,-9.08,-5.68],
 [-12.57,7.55,-5.68,-.34],
 [-12.57,12.03,-.34,3.96],
 [-12.57,9.2,3.96,9.05],
 [-12.57,12.52,9.05,9.71],
 [-12.57,-3.07,9.71,11.82],
 [2.68,12.52,9.71,11.94],
 [-12.57,-6.02,11.82,13.54],
 [2.68,10.85,11.94,13.62]
]
function dibujar(d){
 d.orientar(X,Z,A)
 const c=(x,y,z,w,h,l,t)=>d.caja(x,y,z,w,h,l,0,t)
 // El terreno de atrás queda casi dos metros por debajo del centro.
 for(const [i,j,a,b] of tramos){
  const u=(i+j)/2,v=(a+b)/2
  c(u,-.634,v,j-i,3.064,b-a,piedra)
  c(u,6.689,v,j-i,11.582,b-a,cal)
 }
 function hueco(x,y,z,a,w,alto=0){
  d.planta('villa-castellana99-'+alto,x,y,z,a,w,b=>{
   const h=[1.067,1.594,.728][alto]
   b(0,0,.01,1,h,.11,hierro)
   b(0,0,.078,.955,h-.094,.053,vidrio)
   b(0,-h/2,.089,1.052,.092,.232,crema)
   if(!d.detalle)return
   b(-.227,0,.117,.401,h-.158,.03,0x61737a)
   b(.032,0,.151,.021,h,.034,gris)
   if(alto===1)b(0,-.145,.14,1,.046,.043,gris)
   else for(const s of [-1,1])b(.276*s,0,.153,.018,h-.01,.038,gris)
  })
 }
 // La foto muestra fajas de vidrio interrumpidas por paños macizos en
 // el fondo y vanos verticales en el ala saliente, hacia la carrera.
 for(let i=0;i<4;i++){
  const y=2.31+2.82*i
  hueco(-9.256,y,13.546,0,4.072,i===3?2:0)
  hueco(-4.563,y+.203,11.825,0,1.775,2)
  hueco(-.187,y,9.719,0,4.297,i===3?2:0)
  if(i===3){
   hueco(4.26,y,13.625,0,2.786,2)
   hueco(8.819,y,13.625,0,3.15,2)
  }else{
   hueco(4.115,y,13.624,0,1.29,1)
   hueco(7.867,y,13.624,0,1.291,1)
  }
  for(const [x,z] of [[12.52,10.491],[12.03,1.817],[12.49,-7.41]]){
   hueco(x,y,z,PI/2,1.514,1)
  }
  for(const z of [-8.43,-1.247,6.146])hueco(-12.57,y,z,-PI/2,2.183)
  // Huecos estimados sobre la calle. Se reserva la planta de acceso.
  for(const x of [-9.58,5.733])hueco(x,y,-13.5,PI,3.197)
  if(i){
   hueco(-4.747,y,-13.5,PI,2.876)
   hueco(1.204,y,-13.5,PI,3.316)
  }
 }
 c(-5.964,6.214,12.736,.141,11.84,.168,0x5b5b51)
 c(-5.97,6.192,13.489,.18,11.918,.165,0x635e52)
 c(6.036,6.621,13.71,1.946,11.714,.172,cal)
 c(6.036,11.987,13.829,8.732,.123,.337,crema)
 c(-.18,11.982,10.256,5.796,.147,1.115,crema)
 c(-4.556,11.982,12.148,2.949,.147,.693,crema)
 // Silueta de los remates. El uso y el fondo no son legibles.
 for(const [x,z,w,l,h,t] of [[-5.25,5.095,3.693,3.332,1.387,arena],
  [-.426,4.747,6.031,3.98,2.281,crema],[8.036,4.21,2.227,2.942,1.13,arena]]){
  c(x,H+h/2,z,w,h,l,t)
  c(x,H+h+.052,z,w+.167,.124,l+.148,cal)
 }
 c(-2.41,2.22,-13.61,5.965,2.595,.224,hierro)
 c(-2.41,2.18,-13.744,5.638,2.413,.083,vidrio)
 for(const s of [-1,1]){
  c(-2.41+s*1.038,2.18,-13.819,.071,2.454,.078,gris)
  c(-2.41+s*3.237,2.213,-14.32,.362,2.691,1.664,crema)
 }
 c(-2.41,3.68,-14.475,7.352,.278,1.985,arena)
 c(-2.41,3.834,-14.48,7.446,.077,2.018,cal)
 if(d.detalle){
  for(let j=0;j<4;j++)d.adoquin(-2.41,-14.436-j*1.884,2.327,1.869,0xc2bbaa)
  for(const s of [-1,1]){
   c(-2.41+s*.137,2.24,-13.858,.038,.717,.077,cal)
   c(-2.41+s*2.432,1.264,-15.604,1.98,.585,.812,piedra)
   c(-2.41+s*2.432,1.564,-15.604,1.888,.031,.721,0x735137)
   for(const i of [-1,0,1])d.mata(-2.41+s*2.432+i*.56,1.572,-15.611,.643+.069*i,2.31*i,0x607a3e)
  }
 }
 d.orientar()
}
const [x,z]=punto(-3.39,-22.36),[u,v]=punto(-2.41,-13.5)
const [x1,z1]=punto(6.793,35.687),[u1,v1]=punto(.134,12.51)
export const villaCastellana99=[{
 id:'villa-castellana-99',n:'La Castellana · Villa Santos',dir:'Calle 99 #48-19 · Villa Santos',
 x,z,a:atan2(u-x,z-v),elevacion:-.227,radio:139,
 edificio:{x:X,z:Z,h:H,ancho:21.5,encuadre:.529,nombre:'La Castellana · Villa Santos'},
 alturaJuego:H,pisosJuego:4,ocultar:[[X,Z]],dibujar,
 fuente:'https://www.360agenciainmobiliaria.com/inmuebles/gal1_20210217200230.jpg',
 alcance:'Parte posterior probable desde Sunset 100. Nombre por confirmar, entrada y planta baja estimadas.',
 perspectivas:[{vista:'posterior',nombre:'Vista hacia la parte posterior',origen:[X,Z],
  ojo:[x1,17.69,z1],rumbo:atan2(u1-x1,z1-v1),inclinacion:.359,campo:54}]
}]
