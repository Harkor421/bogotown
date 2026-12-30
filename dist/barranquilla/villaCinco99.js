// Villa Santos. Contornos y alturas comprobadas por separado, sin foto de fachada.
// © colaboradores de OpenStreetMap. Ver norte/villaCinco99.md.
const {cos,sin,atan2}=Math
const alto=[-3534,-968.9,2.70659],loorissa=[-3480.8,-869.7,-2.0232],
 local=[-3491.9,-878.8,-2.014]
const cal=0xece9e2,arena=0xd5cbbc,piedra=0xbdb7ad,gris=0x948d84,
 aluminio=0xc9c8c4,humo=0x5c737b,oscuro=0x383d3f
const punto=([x,z,a],u,v)=>[x+u*cos(a)+v*sin(a),z-u*sin(a)+v*cos(a)]
const H=15.6

function torre(d,lote){
 d.orientar(...lote)
 const b=(x,y,z,w,h,f,t)=>d.caja(x,y,z,w,h,f,0,t)
 let tramo=0
 function volumen(i,j,p,q,t){
  const x=(i+j)/2,z=(p+q)/2,w=j-i,f=q-p,m=tramo++*.009
  b(x,.652,z,w,4.92,f,gris)
  b(x,9.32,z,w,12.56,f,t)
  b(x,3.095-m,z,w+.12,.202,f+.143,piedra)
  b(x,H-.036-m,z,w+.14,.168,f+.149,cal)
  b(x,H+.028,z,w-.155,.128,f-.155,0x98958d)
 }
 function ventana(x,z,w,s=1,lateral=false,y0=1,n=5){
  const cara=(u,y,v,a,h,f,t)=>lateral?
   b(x+s*v,y,z+u,f,h,a,t):b(x+u,y,z+s*v,a,h,f,t)
  const h=w<1.5?1.024:1.434
  for(let i=y0;i<n;i++){
   const y=3.12*i+(i===0?1.62:1.569)
   cara(0,y,.031,w,h,.106,(i+Math.round(x+z))%4?humo:0x71858a)
   if(!d.detalle)continue
   cara(0,y-h/2-.044,.096,w+.146,.091,.207,arena)
   if(w>1.5)cara(w*.106,y,.103,.053,h,.055,aluminio)
   cara(0,y+h/2+.044,.078,w+.105,.089,.174,cal)
  }
 }
 function acceso(x,z,y){
  b(x,y+1.115,z+.039,1.976,2.28,.137,oscuro)
  for(const s of [-1,1]){
   b(x+s*.433,y+1.234,z+.102,.789,1.83,.076,humo)
   b(x+s*1.057,y+1.085,z+.146,.189,2.605,.364,arena)
   if(d.detalle)b(x+s*.121,y+1.128,z+.192,.044,.401,.072,aluminio)
  }
  b(x,y+2.386,z+.382,2.698,.212,.965,cal)
  b(x,y-.237,z+.408,2.474,.474,.855,piedra)
 }
 return {b,volumen,ventana,acceso}
}

function retirada(d){
 const {b,volumen,ventana,acceso}=torre(d,alto)
 // Dos retranqueos opuestos. La fachada larga mira al bulevar.
 volumen(-9.895,-4.38,-1.368,6.902,arena)
 volumen(-4.38,5.989,-6.811,6.923,cal)
 volumen(5.989,9.899,-6.789,4.591,arena)
 for(const x of [-7.067,-2.227,3.923])ventana(x,6.923,2.719)
 ventana(7.919,4.591,2.591)
 for(const x of [-1.971,2.698,7.725])ventana(x,-6.811,2.296,-1)
 ventana(-7.045,-1.368,1.759,-1)
 for(const z of [.719,4.542])ventana(-9.895,z,1.627,-1,true)
 for(const z of [-4.511,-.17,2.672])ventana(9.899,z,1.548,1,true)
 ventana(-4.38,-4.22,1.183,-1,true)
 ventana(5.989,5.841,1.077,1,true)
 acceso(.872,6.923,.025)
 b(-6.712,1.954,6.935,2.676,1.067,.128,humo)
 b(-2.128,1.711,6.961,2.444,1.241,.14,humo)
 b(3.981,1.134,6.972,2.568,1.102,.138,humo)
 b(7.946,.627,4.629,2.346,1.181,.114,humo)
 // La pendiente cruza el frente. Los peldaños salvan la diferencia local
 // sin alterar el terreno en el espacio sin edificar de la 49C.
 for(let i=0;i<3;i++)b(.872,-.273-i*.155,7.94+i*.314,2.378,.274,.316,piedra)
 b(-1.953,H+.141,6.868,15.903,.25,.159,arena)
 b(7.945,H+.141,4.538,3.941,.25,.16,arena)
 b(2.764,H+.14,-6.743,14.273,.241,.174,piedra)
 d.orientar()
}

function cinco(d){
 const {b,volumen,ventana,acceso}=torre(d,loorissa)
 volumen(-8.55,8.55,-7.358,7.358,arena)
 // 483847231 ocupa casi todo el frente de la 99. La entrada se aproxima
 // en el extremo libre, sin añadir una puerta en la planta de al lado.
 acceso(5.471,7.358,-.031)
 for(const x of [-6.16,-2.82,2.82,6.16]){
  ventana(x,7.358,2.358)
  ventana(x,-7.358,2.465,-1,false,0)
 }
 for(const z of [-5.197,-1.741,1.741,5.197])ventana(-8.55,z,1.681,-1,true,0)
 for(const z of [-4.093,3.914])ventana(8.55,z,1.244,1,true)
 // Huecos de iluminación de una escalera supuesta. La ficha de arriendo
 // refiere un quinto piso sin ascensor, sin dar la posición de la escalera.
 b(0,9.313,7.384,2.771,12.364,.132,cal)
 for(let i=1;i<5;i++){
  const y=3.12*i+.733
  b(0,y,7.462,1.248,1.147,.112,humo)
  if(d.detalle)d.perfiles(0,y,7.549,1.224,1.128,.048,3,true,aluminio)
 }
 for(const x of [-6.16,-2.82,.658])b(x,1.617,7.389,2.013,1.156,.164,humo)
 for(const s of [-1,1]){
  b(0,H+.116,s*7.275,17.093,.234,.164,cal)
  b(s*8.482,H+.115,0,.16,.232,14.325,cal)
 }
 d.orientar()
}

function suukala(d){
 d.orientar(...local)
 const b=(x,y,z,w,h,f,t)=>d.caja(x,y,z,w,h,f,0,t)
 b(0,1.672,.03,11.517,4.466,8.491,arena)
 b(0,3.9,.04,11.72,.234,8.726,cal)
 b(0,4.024,.04,11.426,.055,8.439,gris)
 b(0,4.079,4.246,11.578,.236,.155,piedra)
 // El uso comercial procede del registro cartográfico. Acristalamiento
 // y proporciones del acceso estimados, sin reproducir marca ni rótulo.
 for(const s of [-1,1]){
  b(s*3.213,1.429,4.303,3.898,1.937,.156,humo)
  b(s*3.213,.401,4.382,4.047,.142,.221,piedra)
  b(s*3.213,1.429,4.416,.072,1.947,.074,aluminio)
  b(s*.509,1.112,4.31,.984,2.62,.146,oscuro)
  b(s*.509,1.124,4.399,.87,2.311,.074,humo)
  if(d.detalle){
   b(s*.111,.983,4.491,.057,.477,.06,aluminio)
   for(const j of [-1,1])b(s*3.213+j*1.907,1.429,4.414,.072,1.95,.074,aluminio)
  }
  for(const z of [-2.032,1.582])b(s*5.795,1.626,z,.115,1.179,1.955,humo)
 }
 b(0,2.706,4.531,10.933,.235,.924,piedra)
 b(0,-.396,4.658,2.323,.491,.807,piedra)
 d.orientar()
}

function visita(lote,u,v,objetivo,frente,elevacion,nombre){
 const [x,z]=punto(lote,u,v),[X,Z]=punto(lote,objetivo,frente)
 const [i,j]=punto(lote,6.41,22.835),[a,b]=lote
 return {x,z,a:atan2(X-x,z-Z),elevacion,radio:114,ocultar:[[a,b]],
  perspectivas:[{vista:'planta',nombre,origen:[a,b],
   ojo:[i,lote===local?20:32,j],rumbo:atan2(a-i,j-b),inclinacion:lote===local ? .601 : .683,campo:58}]}
}
export const villaCinco99=[{
 id:'villa-49c-cinco',n:'Edificio retirado de la 49C',dir:'Carrera 49C entre calles 99 y 100',
 ...visita(alto,-2.634,26.277,-.563,6.923,-.279,'Los dos retranqueos'),
 pisosJuego:5,alturaJuego:H,dibujar:retirada,fuente:'https://www.openstreetmap.org/way/751540761',
 alcance:'Contorno y cinco pisos por Catastro. Nombre, número de puerta y fachada sin confirmar.'
},{
 id:'villa-loorissa',n:'Edificio Loorissa',dir:'Calle 99 #47-38',
 ...visita(loorissa,6.426,20.291,5.471,7.358,-.42,'La planta detrás del local'),
 pisosJuego:5,alturaJuego:H,dibujar:cinco,
 fuente:'https://www.barranquilla.gov.co/wp-content/uploads/dlm_uploads/2024/11/res-0204-2009.pdf#page=2',
 alcance:'Dirección documentada. Planta probable de cinco pisos detrás del local. Acceso y alzados pendientes de foto.'
},{
 id:'villa-suukala',n:'Local registrado como SUUKALA',dir:'Calle 99 entre carreras 47 y 48',
 ...visita(local,.055,14.807,0,4.275,-.067,'El local frente al edificio'),
 pisosJuego:1,alturaJuego:4,dibujar:suukala,fuente:'https://mapcarta.com/es/W483847231',
 alcance:'Local de una planta según el mapa. Actividad actual, cristales y entrada sin confirmar.'
}]
