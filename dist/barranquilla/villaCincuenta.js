// Dos frentes del entorno de la calle 98. Ver norte/villaCincuenta.md.
// Coordenadas en metros de la planta de OSM. +Z local apunta a la calle.
import {cota} from './terreno.js'
const {sin,cos,atan2,hypot,PI}=Math
const hueso=0xf6f3ed,hierro=0x323639,aluminio=0xbdbcb6,
 vidrio=0x496070,balcon=0x668081,carbon=0x242729,cemento=0xb7ab9c

function piezas(d,[x,z,a],escala=1,desplaza=0){
 const base=cota(x,z)
 const altura=(u,v)=>cota(x+u*escala*cos(a)+(v+desplaza)*sin(a),z-u*escala*sin(a)+(v+desplaza)*cos(a))-base
 const b=(u,y,v,w,h,f,c,r=0)=>d.caja(u,y,v,w,h,f,r,c)
 // Cada vidrio se retranquea dentro del marco. Un montante queda en primer
 // plano. Las contraventanas solo se dibujan en las ventanas que las tienen.
 function ventana(u,y,v,w,h,r=0,lamas=false){
  const t=cos(r),s=sin(r)
  const pieza=(X,Y,Z,W,H,F,C)=>b(u+t*X+s*Z,y+Y,v-s*X+t*Z,W,H,F,C,r)
  pieza(0,0,0,w+.12,h+.12,.103,aluminio)
  pieza(0,0,.067,w,h,.081,vidrio)
  if(!d.detalle)return
  pieza(0,-h*.5-.051,.057,w+.23,.08,.244,hueso)
  pieza(0,0,.113,.048,h,.054,hueso)
  if(lamas){
   for(let j=0;j<12;j++)pieza(0,-h*.5+.06+.064*j,.16,w,.033,.077,0xe4e5e9)
   pieza(0,-h*.5+.804,.16,w,.065,.096,aluminio)
  }
 }
 function jardin(u,v,w,f,y,arcilla){
  const bajo=altura(u,v)-.64
  b(u,(y+bajo)/2,v,w,y-bajo,f,arcilla)
  b(u,y+.06,v,w+.042,.12,f+.042,arcilla)
  b(u,y+.127,v,w-.19,.046,f-.18,0x43352a)
  const n=Math.max(3,Math.floor(w/.39))
  for(let i=0;i<n;i++){
   const xx=u+(i+.5-n*.5)*w/n
   d.esfera(xx,y+.237,v+sin(i)*.14,.338,.238+.092*cos(i),.352,i%2?0x487334:0x718c46)
  }
 }
 function escalera(u,v,w,y,n,s=.315){
  const bajo=altura(u,v+s*n)
  for(let j=0;j<n;j++){
   const alto=y+(bajo-y)*j/n
   b(u,(alto+bajo)/2-.42,v+s*(j+.5),w,.84+alto-bajo,s+.002,cemento)
   if(d.detalle)b(u,alto-.024,v+s*(j+1),w+.016,.051,.067,0xe6d7c6)
  }
 }
 return {b,altura,ventana,jardin,escalera}
}

// Frente de 13,5 m. Las barandas y el andén conservan su espesor. El
// ensanche de la planta hacia el fondo no estira las puertas ni los letreros.
function ajustarBaskonia(d,p){
 const escala=.854,desplaza=1.82
 const local={
  detalle:d.detalle,
  caja(x,y,z,w,h,f,a,c){
   const lateral=Math.abs(sin(a))>.5
   d.caja(x*escala,y,z+desplaza,lateral?w:w*escala,h,lateral?f*escala:f,a,c)
  },
  esfera(x,y,z,...args){d.esfera(x*escala,y,z+desplaza,...args)},
  arbol(x,z,...args){d.arbol(x*escala,z+desplaza,...args)},
  panel(x,y,z,a,w,...args){d.panel(x*escala,y,z+desplaza,a,w*escala,...args)},
  adoquin(x,z,w,...args){d.adoquin(x*escala,z+desplaza,w*escala,...args)}
 }
 baskonia(local,piezas(local,p,escala,desplaza))
}
function baskonia(d,{b,altura,ventana,jardin,escalera}){
 const ladrillo=0xa76c50,frente=0x906047
 // Cuerpo central y núcleo. El porche a la derecha de la rampa es más bajo.
 b(0,15.155,-3.14,15.41,32.09,18.364,ladrillo)
 b(.194,1.315,6.799,14.81,4.43,1.65,frente)
 b(.246,3.448,7.652,15.09,.267,1.994,hueso)
 b(-2.185,17.218,7.089,3.888,27.576,2.147,ladrillo)
 b(6.894,17.218,7.089,1.927,27.576,2.147,ladrillo)
 b(2.867,27.878,7.161,6.31,6.292,2.067,0xb67d5f)
 b(2.867,24.765,7.382,6.59,.17,2.267,0x9e907f)
 b(1.498,31.22,-3.093,6.9,.64,6.06,0xe8dfca)
 for(let i=0;i<9;i++){
  const y=3.58+3.02*i
  // Las losas del extremo izquierdo doblan la esquina, con banda blanca
  // continua delante de una baranda de vidrio y un retorno de distinto fondo.
  b(-6.141,y,7.16,4.112,.273,2.325,hueso)
  b(-7.94,y,3.542,.511,.273,5.13,hueso)
  b(-6.141,y+.213,8.263,4.112,.462,.14,hueso)
  b(-8.13,y+.213,4.602,.14,.462,7.235,hueso)
  b(-6.14,y+.789,8.175,3.902,.703,.053,balcon)
  b(-8.032,y+.789,4.632,.053,.703,7.071,balcon)
  ventana(-5.965,y+1.391,6.08,2.603,2.416)
  for(const z of [-10.45,-6.47,-2.724])ventana(-7.735,y+1.437,z,1.467,1.345,-PI/2)
  for(const z of [-9.831,-4.251,.411,4.38])ventana(7.726,y+1.548,z,1.227,1.568,PI/2)
  if(i<7){
   for(let j=0;j<2;j++){
    const u=1.227+3.052*j
    b(u,y,7.142,3.113,.204,2.197,hueso)
    b(u,y+.518,8.045,2.93,.911,.077,0xc6c6bf)
    ventana(u,y+1.372,6.08,2.426,2.45,0)
    if(d.detalle){
     for(let t=0;t<13;t++)b(u,y+.174+t*.069,8.11,2.952,.035,.097,hueso)
     b(u,y+1.068,8.112,2.997,.07,.12,hueso)
    }
   }
   b(2.75,y+1.51,7.121,.161,3.02,2.015,ladrillo)
  }else ventana(2.871,y+1.543,8.22,3.91,1.81,0,true)
  if(d.detalle){
   b(-6.132,y+1.163,8.176,3.934,.052,.079,aluminio)
   b(-8.031,y+1.163,4.623,.071,.052,7.09,aluminio)
   for(let j=0;j<=3;j++)b(-8.044+j*1.271,y+.79,8.176,.042,.74,.062,aluminio)
   for(let j=0;j<=5;j++)b(-8.033,y+.79,1.1+j*1.412,.058,.74,.047,aluminio)
   b(-5.966,y+2.833,7.34,.47,.044,.382,0xfff6e8)
   for(const u of [-5.115,-1.79,2.143,5.384])ventana(u,y+1.5,-12.359,1.807,1.372,PI)
  }
 }
 b(-6.12,30.95,7.205,4.15,.252,2.397,hueso)
 b(-7.969,30.95,3.631,.456,.252,5.33,hueso)
 // La placa metálica cerca de la entrada y la numeración ocupan tres
 // líneas independientes. La placa se apoya en el muro de ladrillo.
 const letras=(y,w,h,key,label,tipo)=>{
  d.panel(1.14,y,7.669,0,w,h,'baskonia-'+key,g=>{
   g.textBaseline='middle';g.textAlign='center'
   g.font=tipo+' 102px system-ui'
   g.fillStyle='#473125';g.fillText(label,516,71,992)
   g.fillStyle='#f3f4f4';g.fillText(label,512,65,992)
  })
 }
 letras(2.587,3.965,.479,'torre','BASKONIA','900')
 letras(2.207,1.988,.198,'lofts','L   O   F   T   S','600')
 letras(1.978,1.112,.192,'placa','96A-92','500')
 ventana(5.694,2.134,7.668,1.853,2.172)
 b(5.694,.313,8.219,2.372,1.412,1.294,cemento)
 escalera(5.694,8.867,2.372,1.04,4,.387)
 jardin(3.735,9.161,1.625,2.935,1.411,frente)
 d.arbol(3.805,9.24,4.14,'palma')
 b(-3.711,1.27,7.707,5.842,2.41,.131,carbon)
 b(-3.711,2.639,7.778,5.982,.346,.287,frente)
 for(let i=0;i<28&&d.detalle;i++)b(-6.523+i*.209,1.303,7.798,.043,2.392,.064,hierro)
 for(let n=0;n<12;n++){
  const v=8.005+n*.562
  // Seguir la pendiente transversal al garaje para que el césped
  // no atraviese el pavimento cerca de la puerta.
  if(d.detalle)d.adoquin(-3.72,v,5.968,.564,0xb4a596)
  else b(-3.72,altura(-3.72,v)-.063,v,5.872,.266,.565,0x847e78)
  for(const x of [-6.867,-.57])b(x,altura(x,v)+.199,v,.358,.876,.566,frente)
 }
 if(d.detalle){
  for(let j=0;j<12;j++){
   const x=-6.352+.468*j
   b(x,altura(x,14.21)+.115,14.21,.468,.138,.251,j%2?0xf4c03f:0x37383a)
  }
  for(let j=0;j<4;j++)d.adoquin(5.73,10.934+j*1.008,2.43,1.011,0xc6b7ad)
  b(1.172,.19,8.71,3.014,1.44,2.184,frente)
  for(let j=0;j<20;j++)b(-.264+.151*j,1.021,9.75,.136,.208,.17,frente)
 }
}

function forest(d,p){
 const {b,ventana,jardin,escalera}=piezas(d,p)
 const terracota=0xbd6344,manteca=0xe6cfac,marfil=0xfff8ea
 // Dos pilas de terrazas tienen un chaflán exterior y parapeto de vidrio
 // ahumado. En el centro sobresale una caja vertical de ladrillo.
 b(0,13.65,-1.346,20.84,28.86,10.084,manteca)
 b(0,14.77,5.015,2.717,26.54,3.715,terracota)
 for(const lado of [-1,1]){
  b(9.67*lado,15.094,4.113,1.961,26.912,4.51,terracota)
  b(10.06*lado,14.52,-5.748,1.126,26.572,1.333,terracota)
  b(1.022*lado,15.875,6.564,.57,26.36,1.022,terracota)
  b(8.485*lado,14.819,4.206,.585,26.347,1.37,manteca)
  for(let i=0;i<8;i++){
   const y=3.354+i*3.06
   const x=4.243*lado
   ventana(x,y+1.362,3.718,4.515,2.493)
   ventana(7.662*lado,y+1.551,3.718,.799,1.327)
   ventana(10.466*lado,y+1.573,-3.741,1.864,1.474,lado*PI/2)
   ventana(10.466*lado,y+1.573,.031,.799,1.162,lado*PI/2)
   // Frente recto y tramo oblicuo en continuidad con el saliente.
   b(x,y,5.236,5.643,.222,3.059,marfil)
   b(x,y+.18,6.663,5.63,.405,.213,marfil)
   b(x,y+.776,6.557,5.573,.803,.078,0x4b656b)
   const r=.577*lado
   b(7.432*lado,y,5.165,1.25,.211,2.117,marfil)
   b(7.747*lado,y+.18,6.237,1.824,.401,.192,marfil,r)
   b(7.703*lado,y+.776,6.152,1.787,.801,.064,0x4b656b,r)
   if(!d.detalle)continue
   b(x,y+1.196,6.562,5.665,.068,.082,aluminio)
   b(7.705*lado,y+1.196,6.157,1.825,.068,.082,aluminio,r)
   for(let j=-2;j<=2;j++)b(x+j*1.373,y+.794,6.56,.038,.813,.086,aluminio)
   b(8.467*lado,y+.774,5.678,.076,.812,.079,aluminio)
   b(4.641*lado,y+2.902,5.305,.423,.039,.339,0xfff6db)
   b(10.448*lado,y+1.973,-1.844,.079,.424,.466,0x806c59)
   for(const u of [2.75,7.12])ventana(u*lado,y+1.435,-6.424,2.251,1.641,PI)
  }
  b(5.09*lado,27.876,4.31,7.558,.61,1.172,terracota)
  if(lado<0){
   for(let i=0;i<13;i++)b(-1.655-i*.568,27.945,5.278,.162,.206,3.07,marfil)
  }else b(5.126,27.794,5.179,7.504,.249,2.951,marfil)
  b(5.165*lado,1.175,4.986,7.579,4.141,2.56,hueso)
  ventana(5.224*lado,1.768,6.305,5.276,2.667)
  if(d.detalle)for(let j=-2;j<=2;j++)b(5.224*lado+j*.946,1.747,6.421,.067,2.744,.072,aluminio)
 }
 for(let j=0;j<8;j++)ventana(0,4.713+3.06*j,6.89,1.298,1.891)
 b(0,1.293,5.93,2.516,4.118,.62,manteca)
 ventana(0,1.855,6.292,2.253,2.614)
 b(0,.028,7.29,2.844,.998,2.112,cemento)
 escalera(0,8.347,2.844,.537,5)
 for(const lado of [-1,1]){
  jardin(lado*5.461,8.034,6.711,1.775,.705,hueso)
  d.arbol(lado*5.273,8.064,3.722,'palma')
  b(lado*1.563,-.05,8.765,.214,1.69,3.74,hueso)
  if(d.detalle){
   for(let i=0;i<4;i++)b(lado*1.566,.842,7.332+i*.847,.044,.825,.044,aluminio)
   b(lado*1.566,1.25,8.574,.051,.066,2.925,aluminio)
  }
 }
}

function vista(id,n,dir,p,pisosJuego,desde,objetivo,elevacion,alcance,imagen,dibujar){
 const [X,Z,a]=p
 const posicion=([u,v])=>[X+u*cos(a)+v*sin(a),Z-u*sin(a)+v*cos(a)]
 const [x,z]=posicion(desde),[u,v]=posicion(objetivo)
 return {id,n,dir,pisosJuego,x,z,a:atan2(u-x,z-v),elevacion,alcance,radio:108,
  fuente:'https://leconstruccion.com/wp-content/uploads/'+imagen,
  ocultar:[[X,Z]],
  edificio:{x:X,z:Z,h:pisosJuego*3.12,ancho:id==='villa-baskonia'?13.5:21.4,encuadre:.57,nombre:n},
  dibujar(d){d.orientar(...p);dibujar(d,p);d.orientar()}}
}
export const villaCincuenta=[
 vista('villa-baskonia','Baskonia Lofts','Carrera 50 #96A-92',[-3158.4,-1100.6,-.506],10,
  [-6.18,25.41],[.38,9.4],-.249,'Foto del acceso y frente de la torre · altura estimada',
  '2021/10/Edificio-Baskonia-Lofts-1-560x385.jpg',ajustarBaskonia),
 vista('villa-forest-hills','Edificio Forest Hills','Calle 98 #50-50',[-3164.3,-1142.5,2.634],9,
  [21.56,18.51],[1.59,5.328],-.359,'Balcones y costado · acceso estimado',
  '2016/05/7-ed-forest-hills-560x385.png',forest)
]
