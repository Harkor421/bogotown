// Pabellón junto al aparcamiento del Biffi. Uso probable por el acceso
// de la 56 y el vano libre de planta. Sin fotografía atribuida al alzado.
// La pendiente, las puertas y la modulación son provisionales.
const X=-1828,Z=-1131.6,A=-.3927,alto=8,C=Math.cos(A),S=Math.sin(A)
const cal=0xe8e3d5,marfil=0xf2efe6,salmon=0xb97e69,cubierta=0xe9dcd1,
      sombra=0x414e52,vidrio=0x62797f,aluminio=0xb1b9b5,cemento=0xbab8af
function punto(u,v){return [X+u*C+v*S,Z-u*S+v*C]}
function toma(vista,nombre,u,h,v,x,y,z,campo){
 const [a,b]=punto(u,v),[c,d]=punto(x,z)
 return {vista,nombre,origen:[X,Z],ojo:[a,h,b],rumbo:Math.atan2(c-a,b-d),
  inclinacion:Math.atan2(h-y,Math.hypot(a-c,b-d)),campo}
}
const [x,z]=punto(3.71,31.12)
const [px,pz]=punto(0,15.57)
function coliseo(d){
 d.orientar(X,Z,A)
 const b=(u,y,v,w,h,f,t)=>d.caja(u,y,v,w,h,f,0,t)
 // El extremo hacia la fila de parqueo queda a menos de un metro de la vía.
 // Sin vuelos laterales sobre ese borde.
 b(-.026,(alto-1.39)*.5,-.023,58.026,alto+1.39,31.199,cal)
 d.tejado(-.025,alto-.029,-.024,58.313,2.31,32.124,cubierta,true)
 b(-.025,10.262,-.024,58.35,.106,.298,marfil)
 const luz=5.728
 for(const s of [1,-1]){
  const lado=s*15.621-.023
  const p=(u,y,k,w,h,f,t)=>b(u,y,lado+s*k,w,h,f,t)
  p(0,.142,.063,57.971,2.716,.177,cemento)
  p(0,1.518,.077,57.931,.347,.172,salmon)
  p(0,4.041,.102,58.013,.234,.262,marfil)
  p(0,7.958,.169,58.202,.249,.648,marfil)
  for(let j=-5;j<=5;j++){
   const u=luz*j
   p(u,3.365,.127,.414,9.174,.318,marfil)
   if(j===5)continue
   const centro=u+luz*.5
   p(centro,5.967,.04,luz-.677,2.981,.139,sombra)
   p(centro,6.459,.131,luz-.842,1.793,.076,vidrio)
   p(centro,5.582,.181,luz-.538,.09,.286,marfil)
   if(d.detalle){
    d.perfiles(centro,6.459,lado+s*.182,luz-.881,1.793,.053,5,false,aluminio)
    d.perfiles(centro,5.007,lado+s*.144,luz-.791,.749,.096,8,true,aluminio)
   }
   if(s>0&&(j===-1||j===0)){
    p(centro,2.286,.154,4.724,2.978,.327,salmon)
    p(centro,2.193,.312,4.232,2.735,.103,sombra)
    for(const k of [-1,1]){
     p(centro+k*1.027,2.194,.381,1.975,2.612,.079,vidrio)
     if(d.detalle){
      p(centro+k*.182,2.038,.494,.059,.748,.072,aluminio)
      p(centro+k*1.045,3.136,.432,2.027,.044,.042,aluminio)
     }
    }
   }
  }
  // Testeros y ventilación transversal. No se abren accesos en la zona de giro.
  for(let j=-2;j<=2;j++){
   const v=j*5.963
   b(s*29.038-.026,5.944,v,.141,2.204,4.886,sombra)
   b(s*29.096-.026,4.806,v,.269,.139,5.016,cemento)
   if(d.detalle)for(let i=-4;i<=4;i++){
    b(s*29.141-.026,5.944+i*.239,v,.168,.091,4.782,aluminio)
   }
  }
  b(s*29.056-.026,.092,0,.17,2.728,31.208,cemento)
  b(s*29.062-.026,1.526,0,.186,.341,31.219,salmon)
  if(d.detalle){
   for(const t of [-1,1])d.viga(s*29.144-.026,8.004,t*16.013,s*29.144-.026,10.258,0,.067,marfil)
  }
 }
 // El porche se detiene seis metros antes del eje de circulación.
 b(0,3.938,17.171,12.851,.302,3.237,marfil)
 b(0,4.116,17.167,12.921,.081,3.297,cemento)
 b(0,.502,17.117,12.162,.7,3.683,cemento)
 for(const s of [-1,1])b(5.81*s,2.226,18.457,.397,3.274,.397,marfil)
 d.orientar()
}

export const rioBiffiCancha=[
 {id:'riomar-biffi-cubierto',n:'Biffi · posible coliseo',dir:'Calle 85 #53-71 · Sector de la carrera 56',
  x,z,a:Math.atan2(px-x,z-pz),elevacion:-.152,radio:142,ocultar:[[X,Z]],
  alturaJuego:alto,pisosJuego:1,dibujar:coliseo,
  edificio:{x:X,z:Z,h:alto,ancho:58.04,encuadre:.479,nombre:'Biffi · pabellón cubierto'},
  perspectivas:[toma('testero','Extremo de la calle 86',-47,2.671,17,-29,4,1,62),
   toma('planta','Planta y cubierta',44,43,42,0,4,0,57)],
  alcance:'Una planta junto al parqueadero. Posible coliseo por su tamaño y posición. Pendientes la imagen exterior, la altura y el acceso exacto.',
  fuente:'https://asobiffi.org/acerca-de-nosotros/donde-estamos/'}
]
