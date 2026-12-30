// Pabellones del Biffi. El frente de la calle 85 sigue en riomarFotos.js.
// Registro de las fotos y de los paños estimados en norte/rioBiffi.md.
import {cota} from './terreno.js'
const {cos,sin,atan2,abs}=Math
const hueso=0xf1eee1,rojo=0xad715e,coral=0xbe8c77,cemento=0xb3b2a9,azul=0x577883
const acero=0xa6afae,piso=0xa66756,blanco=0xf7f6ee,vanos=[0x67818a,0x738993,0x384c50,0x63848e]

function pabellon(num,n,x,z,giro,ancho,fondo){
 const C=cos(giro),S=sin(giro),tope=ancho/2,frente=-fondo/2,entre=frente+2.82
 const mundo=(u,v)=>[x+C*u+S*v,z-S*u+C*v]
 const H=7.42,paso=(ancho-.644)/10,soporte=frente+.392
 const pilar=i=>(i-5)*paso
 const rasante=(u,v)=>cota(...mundo(u,v))-cota(x,z)
 const colorPiso=0xd0c8b9
 // Se abre únicamente el corredor de la planta baja. Cada columna
 // y los dos extremos de la franja de aulas siguen siendo sólidos.
 function pasoCubierto(X,Z,r){
  const dx=X-x,dz=Z-z,u=C*dx-S*dz,v=S*dx+C*dz
  if(v+r>=entre-.135||v+r<frente-.36||abs(u)>tope+r)return false
  const i=Math.max(0,Math.min(10,Math.round(u/paso)+5))
  if(abs(u-pilar(i))<.204+r&&abs(v-soporte)<.229+r)return false
  return true
 }
 function dibujar(d){
  d.orientar(x,z,giro)
  const b=(u,h,v,w,l,f,t)=>d.caja(u,h,v,w,l,f,0,t)
  // La línea inferior de las ventanas queda retirada tras la galería.
  const fondoAula=fondo-2.82,mitad=entre+fondoAula/2
  b(0,2.976,mitad,ancho,8.138,fondoAula,hueso)
  b(0,3.647,0,ancho+.106,.268,fondo+.192,colorPiso)
  b(0,7.176,0,ancho+.502,.338,fondo+.705,0xd5d1c5)
  b(0,7.368,0,ancho+.593,.104,fondo+.784,blanco)
  b(0,7.079,frente-.357,ancho+.492,.107,.07,cemento)
  // Paños de la baranda del segundo piso entre dos molduras salmón.
  b(0,3.808,frente+.105,ancho,.104,.15,rojo)
  b(0,4.844,frente+.105,ancho,.059,.093,coral)
  for(let j=0;j<=10;j++){
   const u=pilar(j)
   b(u,3.058,soporte,.315,7.98,.342,hueso)
   if(d.detalle){
    b(u,3.351,soporte,.331,.324,.362,0xddd5c7)
    if(j%3===0){
     d.tronco(u+.204,3.079,soporte,.049,.049,7.908,0xa8a7a2)
     for(let k=0;k<4;k++)b(u+.204,1.19+k*1.631,soporte,.119,.04,.128,acero)
    }
   }
   if(j===10)continue
   const m=u+paso/2
   if(j===0||j===9){
    b(m,4.304,frente+.106,paso-.082,.89,.114,blanco)
    if(d.detalle)for(let k=0;k<19;k++)b(u+.247+k*(paso-.494)/18,4.297,frente+.04,.039,.821,.027,0xdcd6c8)
   }else{
    b(m,4.215,frente+.108,paso-.04,.618,.119,hueso)
    for(let k=0;k<2;k++)b(m,4.596+k*.123,frente+.107,paso,.033,.061,0x747575)
   }
   const invertir=(j+num)%2===0
   for(let i=0;i<2;i++){
    const y=i?3.779:.213,signo=invertir?1:-1,puerta=m+(paso/2-.956)*signo
    const medio=m-.561*signo,T=vanos[(j*3+i+num)%4]
    // Puerta de madera con montante alto y ventanas de banda.
    b(puerta,y+1.021,entre-.047,1.095,2.644,.087,0x714735)
    b(medio,y+2.251,entre-.061,paso-1.811,.998,.084,T)
    b(m,y+1.918,-frente+.041,paso-.486,1.824,.107,T)
    b(m,y+.935,-frente+.118,paso-.361,.117,.328,blanco)
    if(!d.detalle)continue
    b(puerta,y+2.553,entre-.073,1.102,.314,.046,azul)
    b(puerta+.399*signo,y+1.16,entre-.12,.089,.179,.057,acero)
    b(m,y+.79,entre-.099,paso,.072,.06,coral)
    b(m,y+.162,entre-.084,paso,.291,.034,cemento)
    d.perfiles(medio,y+2.251,entre-.114,paso-1.824,1.017,.038,5,false,hueso)
    d.perfiles(m,y+1.91,-frente+.118,paso-.525,1.833,.042,5,false,blanco)
    b(m,y+2.383,-frente+.133,paso-.51,.06,.053,acero)
   }
   if(d.detalle){
    // La cota varía entre los extremos. La galería de abajo se
    // coloca sobre la rasante para que el personaje pueda recorrerla.
    const h=rasante(m,frente+1.43)
    b(m,h-.303,frente+1.428,paso+.013,.805,2.906,piso)
    b(m,h-.255,frente-.085,paso+.012,.675,.22,cemento)
    for(let k=0;k<2;k++){
     const t=3.468+k*3.502
     b(m,t,frente+1.411,1.314,.059,.221,cemento)
     b(m,t-.042,frente+1.41,1.173,.035,.129,blanco)
    }
    if(j===2||j===7){
     b(m,4.138,frente+.992,1.815,.451,.574,0xd2cfbf)
     d.perfiles(m,4.141,frente+.693,1.694,.427,.032,8,true,acero)
    }
   }
  }
  for(const k of [-1,1]){
   const u=(tope-.149)*k
   b(u,4.299,frente+1.48,.109,.924,2.606,hueso)
   b(u,4.807,frente+1.48,.13,.086,2.694,rojo)
   b(u,3.827,frente+1.48,.151,.102,2.693,coral)
   for(let i=0;i<2;i++){
    const v=2.38,y=2.26+i*3.52
    b(k*(tope+.044),y,v,.103,1.516,4.834,vanos[(i+num)%4])
    if(d.detalle){
     for(let j=-2;j<=2;j++)b(k*(tope+.104),y,v+.872*j,.081,1.548,.049,hueso)
     b(k*(tope+.121),y-.794,v,.353,.095,4.917,cemento)
    }
   }
  }
  if(d.detalle)for(let j=0;j<7;j++)b((j-3)*paso,7.423,0,.065,.028,fondo+.072,0xb6b9b8)
  d.orientar()
  // Andén de baldosas rojas, senderos, prado y árboles del patio.
  for(let i=0;i<10;i++){
   const m=pilar(i)+paso/2
   d.orientar(...mundo(m,frente-1.21),giro)
   d.adoquin(0,0,paso+.017,2.098,0xbc806a)
  }
  for(const j of [-3,-1,2,4]){
   d.orientar(...mundo(pilar(j+5),frente-5.912),giro)
   d.adoquin(0,0,1.45,7.192,0xd9cdbc)
  }
  d.orientar()
  for(const j of [-4.21,-1.84,.994,2.665]){
   d.arbol(...mundo(j*paso,frente-6.142+.78*cos(num+j)),6.92+.844*sin(1.58*j+num),'copa')
  }
 }
 const [X,Z]=mundo(-6.668,frente-12.844),[p,q]=mundo(-5.375,soporte)
 const ojo=(vista,nombre,u,v,h,U,V,inclinacion,campo)=>{
  const [x0,z0]=mundo(u,v),[x1,z1]=mundo(U,V)
  return {vista,nombre,origen:[x,z],ojo:[x0,h,z0],rumbo:atan2(x1-x0,z0-z1),inclinacion,campo}
 }
 return {id:'riomar-biffi-'+num,n:'Biffi · '+n,dir:'Calle 85 #53-71',ocultar:[[x,z]],
  radio:132,x:X,z:Z,a:atan2(p-X,Z-q),elevacion:-.149,pisosJuego:2,alturaJuego:H,
  dibujar,pasoCubierto,fuente:'https://ddes.co/fotos/casagrande-detalle.jpg',
  alcance:'Galerías del colegio según referencias compartidas. Vanos, árboles y detalles de cada bloque aproximados.',
  perspectivas:[
   ojo('galeria','Galería y patio',-tope-4.116,frente-6.78,2.12,-tope+5.23,frente-.885,-.144,68),
   ojo('corredor','Bajo la galería',-tope+1.118,frente+1.609,1.73+rasante(-tope+1.118,frente+1.609),-tope+17.246,frente+2.83,.015,73),
   ojo('aerea','Cubiertas del colegio',tope+11.72,frente-24.53,21.451,-2,1,.438,61)]}
}

export const rioBiffi=[
 pabellon(37,'Galería del norte',-1785.8,-1068,-.3863,57.325,12.462),
 pabellon(36,'Patio central',-1800,-1034.3,-.387,57.232,12.423),
 pabellon(32,'Galería noroccidental',-1849,-1079.8,-.385,54.056,12.423),
 pabellon(33,'Patio de occidente',-1862,-1046.1,-.385,54.056,11.662),
 pabellon(34,'Galería suroccidental',-1876.5,-1013.1,-.3867,54.094,12.462)
]
