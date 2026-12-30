// Interior de manzana entre las carreras 48 y 49C.
// Planta 751642951 © colaboradores de OpenStreetMap, ODbL.
// No se le asigna el nombre ni la placa del hotel vecino.
const {sin,cos,PI,atan2}=Math
const o=[-3249.4,-882.1,2.677945],h=9.36
const punto=(u,v)=>[o[0]+u*cos(o[2])+v*sin(o[2]),o[1]-u*sin(o[2])+v*cos(o[2])]
const cal=0xe8e5dc,marco=0x636567
function dibujar(d){
 const girar=k=>d.orientar(o[0],o[1],o[2]+k*PI/2)
 const b=(u,y,v,w,l,f,c)=>d.caja(u,y,v,w,l,f,0,c)
 function bloque(a,c,g,f,color=cal){
  const u=(a+c)/2,v=(g+f)/2,w=c-a,l=f-g
  b(u,4,v,w,10.24,l,color)
  b(u,9.211,v,w,.182,l,0xd4cdc2)
  b(u,9.331,v,w-.06,.058,l-.06,0xb8b2a7)
 }
 function vanos(u,v,w,inicio=0){
  for(let j=inicio;j<3;j++){
   const y=1.902+j*3.03
   b(u,y,v+.023,w,1.465,.091,marco)
   b(u,y,v+.09,w-.091,1.367,.058,j===1?0x4b565b:0x465059)
   if(!d.detalle)continue
   d.perfiles(u,y,v+.128,w-.062,1.399,.048,w>2.1?3:2,false,0xc3c3bd)
   if(j)d.cristalClaro(u,y,v+.169,w-.104,1.356,.032,0x77818c)
   else d.cuadricula(u,y,v+.173,w-.054,1.382,0x4b4c4b)
   b(u,y-.765,v+.133,w+.124,.081,.293,0xe3ded9)
  }
 }
 girar(0)
 // Dos entrantes laterales y el saliente corto del extremo hacia la 49C.
 bloque(-7.96,2.525,-7.05,-.065)
 bloque(-7.22,2.525,-.065,4.52,0xd2cec6)
 bloque(-7.92,2.525,4.52,8.83)
 bloque(-7.92,-.516,8.83,9.88)
 bloque(2.525,7.85,-2.195,8.83,0xdad2c6)
 // El remate del testero que da a la azotea de Casa Elixir es una
 // aproximación de contexto a partir de la foto oblicua de esa terraza.
 b(-2.7175,3.392,-8.465,10.485,9.024,2.83,cal)
 d.tejado(-2.7175,7.892,-7.073,10.515,.741,5.73,0x64633e)
 b(-2.7175,7.869,-9.934,10.534,.127,.087,0xbbb7ab)
 for(const u of [-5.764,-2.378])vanos(u,9.88,1.916)
 vanos(1.211,8.83,1.463,1)
 vanos(5.293,8.83,2.559)
 for(const y of [3.109,6.139])b(-4.229,y,9.963,7.377,.105,.211,cal)
 // Acceso orientado al espacio libre, sin atribuirle un número de puerta.
 b(1.211,1.138,8.905,1.464,2.432,.161,marco)
 b(1.211,1.141,9.013,1.263,2.259,.082,0x333536)
 b(1.211,2.504,9.279,2.023,.154,.943,cal)
 b(1.211,-.217,9.431,2.117,.635,1.227,0xac9c8d)
 girar(1)
 for(const u of [-6.205,-3.012,.356])vanos(u,7.85,1.875)
 girar(-1)
 vanos(2.19,7.22,1.299)
 vanos(7.139,7.92,1.681)
 vanos(-3.153,7.96,2.044)
 girar(2)
 vanos(-5.173,2.195,1.688)
 // Rombo calado y nervaduras. La anchura y la profundidad son estimadas.
 for(const x of [2.334,3.556]){
  const y=8.871
  for(let j=-4;j<=4;j++){
   const w=.126*(4.9-Math.abs(j))
   b(x,y+j*.072,7.079,w,.073,.046,0x333238)
   if(d.detalle)b(x,y+j*.072,7.108,w,.013,.026,0x767570)
  }
 }
 if(d.detalle)for(let j=0;j<58;j++){
  const u=-2.344+j*.177,k=Math.min(1,(u+2.54)/3.47,(7.975-u)/3.47)
  d.viga(u,7.911,9.938,u,7.911+.741*k,9.938-2.865*k,.022,0x82815a)
 }
 d.orientar()
}
function toma(vista,nombre,u,v,y,a,b,alto,campo){
 const [x,z]=punto(u,v),[X,Z]=punto(a,b)
 return {vista,nombre,origen:o.slice(0,2),ojo:[x,y,z],rumbo:atan2(X-x,z-Z),
  inclinacion:atan2(y-alto,Math.hypot(x-X,z-Z)),campo}
}
const [x,z]=punto(1.12,14.892)
export const villaTrasElixir=[{
 id:'villa-interior-96a',n:'Patio interior de la 96A',dir:'Entre carreras 48 y 49C · Villa Santos',
 x,z,a:-o[2],elevacion:-.316,radio:146,alturaJuego:h,pisosJuego:3,ocultar:[punto(0,0)],
 edificio:{x:o[0],z:o[1],h,ancho:15.835,nombre:'Interior de manzana',encuadre:.5},
 perspectivas:[
  toma('planta','Dos entrantes laterales',.38,14.67,31.167,0,0,h-.07,58),
  toma('cubierta','Vista desde la terraza vecina',9.815,-15.826,14.47,-2.374,-7.06,8.843,43)
 ],
 fuente:'https://www.openstreetmap.org/way/751642951',
 alcance:'Tres niveles según el inventario. Remate aproximado según el entorno de Casa Elixir. Fachadas, uso y acceso sin verificar.',
 dibujar
}]
