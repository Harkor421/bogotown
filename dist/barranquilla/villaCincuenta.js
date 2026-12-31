// Cuatro frentes del entorno de la calle 98. Ver norte/villaCincuenta.md.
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
 balcon98(d)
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
  for(const z of [-10.45,-6.47,-2.724])if(i!==7||z!==-6.47)ventana(-7.735,y+1.437,z,1.467,1.345,-PI/2)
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

// Foto desde el noveno nivel, Grupo Arenas 71038. La posición del
// vuelo se ajusta al encuadre sobre Forest Hills y la hilera de la 98.
const ojo98=[-3162.567,26.126,-1107.482],origen98=[-3158.4,-1100.6]
export function vistaCalle98(vista,nombre,x,z,h,encuadre,campo=30){
 // Se sale 1,21 m del balcón para dejar los tejados libres de la baranda.
 const ojo=[-3163.625,26.126,-1108.068],dx=x-ojo[0],dz=ojo[2]-z
 // El terreno se instala después de cargar los módulos de la ciudad.
 return {vista,nombre,origen:origen98,ojo,rumbo:atan2(dx,dz),campo,encuadre,
  get inclinacion(){return atan2(cota(...origen98)+ojo[1]-cota(x,z)-h,hypot(dx,dz))}}
}
function balcon98(d){
 const b=(x,y,z,w,h,f,c)=>d.caja(x,y,z,w,h,f,0,c)
 const gris=0xa3a49e,cafe=0x764d3b,marfil=0xe1decf
 // Las dos jardineras laterales, la hoja oscura y el pasamanos
 // se distinguen también desde el salón. Sólo se ve el piso superior.
 b(-7.274,24.675,-5.923,1.575,.164,4.967,marfil)
 b(-7.874,24.913,-5.926,.147,.427,4.934,marfil)
 b(-7.912,25.142,-5.952,.164,.059,4.944,gris)
 b(-6.628,25.985,-5.903,.119,2.524,4.476,0x35444a)
 for(const z of [-8.258,-3.574]){
  b(-7.193,26.167,z,1.343,3.024,.187,cafe)
  b(-7.897,25.51,z,.205,.448,.174,marfil)
 }
 b(-6.963,27.659,-5.928,.869,.163,4.938,marfil)
 b(-7.543,27.621,-8.16,.724,.175,.514,marfil)
 d.viga(-7.917,25.835,-8.293,-7.917,25.835,-3.612,.032,0xc4c5bc)
 if(!d.detalle)return
 d.cristalClaro(-7.894,25.482,-5.912,.021,.666,4.449,0x94adb3)
 for(const z of [-7.883,-6.331]){
  b(-7.917,25.478,z,.026,.723,.017,hierro)
  b(-6.729,26.003,z,.036,2.436,.064,gris)
 }
 d.planta('baskonia-98-ladrillo',-7.207,24.777,-8.154,0,1,t=>{
  for(let i=0;i<32;i++){
   t(0,i*.088,0,1.295,.009,.012,0xb3987f)
   for(let j=0;j<5;j++)t(-.581+j*.245+i%2*.123,i*.088+.044,0,.009,.078,.012,0xa1876d)
  }
 })
 for(const z of [-7.884,-3.913]){
  b(-7.558,25.293,z,.412,.034,.406,gris)
  for(const s of [-1,1]){
   b(-7.558+s*.188,25.038,z-.19,.016,.549,.016,gris)
   b(-7.558+s*.188,25.038,z+.19,.016,.549,.016,gris)
   d.viga(-7.558+s*.189,24.785,z+.191,-7.558-s*.189,25.258,z+.191,.006,gris)
  }
  d.tronco(-7.563,25.401,z,.123,.172,.205,0x635750)
  d.mata(-7.546,25.47,z,.234,0,0x536546)
 }
}

// El testero de Forest Hills aparece casi completo desde Baskonia.
// Dos ejes de ventanucos, el bajante y la banda calada se distinguen
// mejor arriba. Las plantas ocultas prolongan la modulación visible.
function contrafrenteForest(d,b){
 const crema=0xeee0c2,oscuro=0x303739,claro=0xb1cec8,cal=0xe7e0d1
 b(0,14.163,-6.47,20.906,30.572,.263,crema)
 b(-10.406,14.517,-1.335,.284,29.88,10.384,0xdfcfae)
 b(-10.412,28.692,-1.041,.319,1.572,10.636,crema)
 b(10.297,14.175,-6.57,.429,30.471,.239,0xb8654e)
 b(1.918,14.132,-6.717,.078,28.221,.081,0x5d5644)
 b(2.091,14.234,-6.705,.038,27.741,.042,0x988874)
 for(let j=0;j<8;j++){
  const superior=j===7,alto=j>=6,luz=j%2===0
  const id='forest-98-'+(superior?'corona':alto?'sexto':luz?'par':'impar')
  d.planta(id,0,4.696+3.119*j,-6.628,0,1,t=>{
   function ventana(x,w,h,c,y=0){
    t(x,y,-.023,w+.125,h+.128,.083,aluminio)
    t(x,y,-.085,w,h,.061,c)
    if(!d.detalle)return
    if(w>1.14)t(x,y,-.122,.042,h,.046,hueso)
    t(x,y-h*.5-.063,-.094,w+.152,.073,.195,cal)
   }
   const tinta=luz?0x47534d:0x303537
   ventana(7.594,1.126,.389,oscuro,.35)
   ventana(5.716,1.073,1.174,tinta)
   ventana(3.238,.887,1.149,alto?oscuro:tinta)
   ventana(1.124,1.063,.344,tinta,.498)
   ventana(-.491,.767,.359,oscuro,.506)
   ventana(-2.145,1.015,1.427,alto?oscuro:0x6b7068)
   ventana(-3.942,1.361,1.285,superior?claro:tinta)
   ventana(-7.597,1.419,1.233,superior?claro:tinta)
   if(alto)ventana(-9.684,.706,.369,oscuro,.321)
   else if(d.detalle){
    for(let k=0;k<8;k++)t(-2.145,-.61+.17*k,-.146,1.059,.065,.064,cal)
    t(-2.145,.064,-.181,.058,1.274,.044,aluminio)
   }
   t(-10.565,0,3.545,.153,1.351,1.476,tinta)
   for(const y of [-1.569,-1.365])t(-10.578,y,5.137,.092,.071,10.252,cal)
  })
 }
 // Caseta escalonada por encima de la cubierta y ventilación oscura.
 b(-2.803,30.529,-3.523,6.241,5.141,4.824,crema)
 b(-4.781,30.462,-1.283,3.138,4.903,5.659,0xcabc99)
 b(-1.774,31.997,-5.979,2.513,2.275,.236,0x6c7474)
 b(-1.716,32.024,-6.131,.053,2.303,.093,aluminio)
 b(-3.651,30.035,-5.977,.687,.354,.137,oscuro)
 b(-.098,30.074,-5.979,.761,.557,.171,vidrio)
 b(-4.304,30.682,-6.083,1.419,5.392,.393,0xdfcfae)
 if(d.detalle){
  for(let i=0;i<5;i++)b(-6.394,31.304,-2.223+i*.571,.308,2.179,.146,0xab7659)
  for(const u of [4.219,6.992])b(u,29.197,-3.122,.069,1.786,.083,hierro)
  b(5.602,30.044,-3.146,2.856,.075,.082,hierro)
 }
}

function forest(d,p){
 const {b,ventana,jardin,escalera}=piezas(d,p)
 const terracota=0xbd6344,manteca=0xe6cfac,marfil=0xfff8ea
 // Dos pilas de terrazas tienen un chaflán exterior y parapeto de vidrio
 // ahumado. En el centro sobresale una caja vertical de ladrillo.
 b(0,13.65,-1.346,20.84,28.86,10.084,manteca)
 b(0,14.77,5.015,2.717,26.54,3.715,terracota)
 contrafrenteForest(d,b)
 for(const lado of [-1,1]){
  b(9.67*lado,15.094,4.113,1.961,26.912,4.51,terracota)
  if(lado>0)b(10.06,14.52,-5.748,1.126,26.572,1.333,terracota)
  b(1.022*lado,15.875,6.564,.57,26.36,1.022,terracota)
  b(8.485*lado,14.819,4.206,.585,26.347,1.37,manteca)
  for(let i=0;i<8;i++){
   const y=3.354+i*3.06
   const x=4.243*lado
   ventana(x,y+1.362,3.718,4.515,2.493)
   ventana(7.662*lado,y+1.551,3.718,.799,1.327)
   if(lado>0)ventana(10.466*lado,y+1.573,-3.741,1.864,1.474,lado*PI/2)
   if(lado>0)ventana(10.466*lado,y+1.573,.031,.799,1.162,lado*PI/2)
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

// Dos rombos en los ventanales de la planta alta, tres en la sala baja.
// Los brazos de la cruz pequeña se ven desde ambas caras de la reja.
function reja74(d,b,u,y,v,w,h,n,arco=true){
 const cal=0xf4f4ef
 const z=v+.036,div=n*8,dx=w/div
 for(let j=0;j<=div;j++){
  const x=dx*(j-div*.5),alto=h-(arco?.195*(2*x/w)**2:0)
  b(u+x,y+(alto-h)/2,v,.023,alto,.024,cal)
 }
 const cy=y+.052
 for(const Y of [cy-.195,cy+.195])b(u,Y,v+.012,w,.022,.021,cal)
 if(!d.detalle)return
 for(let j=0;j<n;j++){
  const x=u+(j+.5-n/2)*8*dx
  for(const s of [-1,1])for(const k of [-1,1]){
   d.viga(x,cy+k*.286,z,x+s*2.035*dx,cy,z,.022,cal)
   d.viga(x+s*dx,cy,z,x,cy+k*.127,z,.021,cal)
  }
 }
}

// El armario, la ventana lateral y la posición de los focos se ajustan a
// la quinta imagen de la serie. El rincón tras la cámara se cierra por estima.
function alcoba74(d,b,cal,tiza,marco){
 const frente=7.18,gris=0xada99e
 // Caja de la casa, recortada para dejar la habitación libre.
 b(0,1.247,-1.23,15.47,4.174,13.34,cal)
 b(0,4.762,-3.75,15.47,2.864,8.3,cal)
 b(-2.565,4.762,2.919,10.34,2.864,5.042,cal)
 b(-.747,4.926,6.37,6.705,3.184,3.328,tiza)
 b(3.73,4.939,7.581,.788,3.158,.906,tiza)
 b(5.814,1.152,6.161,3.888,4.372,2.129,cal)
 b(5.087,3.239,3.745,4.949,.201,6.694,0xe2ded4)
 b(5.087,6.111,3.745,4.949,.154,6.694,cal)
 b(3.357,6.276,5.931,1.536,.48,2.482,tiza)
 b(2.991,4.865,7.577,.778,3.097,.911,tiza)
 // Hueco con arco rebajado hacia la carrera 50.
 const u=5.45,y=4.88,w=2.14,h=1.45
 b(7.136,4.765,frente,1.232,2.83,.18,cal)
 b(3.498,4.765,frente,1.764,2.83,.18,cal)
 b(u,3.737,frente,w,.836,.18,cal)
 b(u,5.925,frente,w,.517,.18,cal)
 d.dintel(u,5.542,frente,w,.275,.214,0,cal)
 d.cristalClaro(u,4.806,7.171,2.135,1.296,.013,0x8ca4a5)
 b(u,4.782,7.144,.068,1.285,.042,tiza)
 b(u,5.4,7.147,w,.053,.092,tiza)
 for(const s of [-1,1])b(u+s*1.144,4.778,7.293,.149,1.501,.222,tiza)
 reja74(d,b,u,y,7.295,w,h,2)
 for(let j=0;j<14;j++){
  const a=(j/14-.5)*w,c=a+w/14,H=x=>5.615-.202*(2*x/w)**2
  d.viga(u+a,H(a),7.331,u+c,H(c),7.331,.095,tiza)
 }
 // Ventana de costado. El armario deja libre el hueco sobre el gabinete.
 b(7.65,4.754,1.664,.2,2.866,2.53,cal)
 b(7.65,4.754,5.859,.2,2.866,2.47,cal)
 b(7.65,3.8,3.777,.2,.934,1.698,cal)
 b(7.65,5.828,3.777,.2,.721,1.698,cal)
 d.cristalClaro(7.65,4.864,3.777,.016,1.206,1.7,0xbac3c7)
 b(7.65,4.864,3.777,.102,1.21,.068,tiza)
 b(7.665,4.239,3.777,.328,.083,1.84,tiza)
 for(let j=0;j<10;j++)b(7.781,4.865,3.015+.168*j,.029,1.209,.026,tiza)
 for(const Y of [4.708,5.021])b(7.781,Y,3.777,.029,.024,1.696,tiza)
 if(!d.detalle)return
 for(const z of [3.354,4.202])for(const s of [-1,1])for(const l of [-1,1])
  d.viga(7.794,4.865+l*.252,z,7.794,4.865,z+s*.258,.022,tiza)
 b(5.093,3.412,7.074,4.94,.143,.043,gris)
 b(7.528,3.412,3.75,.044,.143,6.692,gris)
 b(5.093,6.001,7.038,4.94,.087,.117,tiza)
 b(5.093,5.935,7.065,4.94,.05,.067,marco)
 for(const x of [4.98,6.75])for(const z of [3.95,5.743]){
  d.tronco(x,6.032,z,.092,.103,.022,gris)
  d.tronco(x,6.019,z,.068,.068,.016,0x777268)
 }
 // Una matriz común por tablilla conserva la separación de cada persiana.
 function guardarropa(v,w,alto,repisas){
  const altoY=3.36+alto/2
  b(7.505,altoY,v,.077,alto,w,0x8e897f)
  for(const s of [-1,1])b(7.248,altoY,v+s*(w/2-.02),.516,alto,.045,cal)
  for(const Y of repisas)b(7.241,3.36+Y,v,.548,.046,w,marco)
  for(const s of [-1,1]){
   const angulo=s>0?.21:-.174
   const z=v+s*(w*.5-.094)
   const l=Math.min(.472,w*.49)
   b(6.986-l*.5,altoY,z,l,alto-.04,.051,cal,angulo)
   if(alto>1.5)d.planta('villa-74-lamas-'+s,6.986-l*.5,altoY,z,angulo,1,tabla=>{
    for(let j=0;j<33;j++)tabla(0,.042+j*.037,s*.033,.401,.024,.024,0xd3d0c9)
   })
  }
 }
 guardarropa(3.777,1.631,.753,[.063,.39,.75])
 guardarropa(5.441,1.349,2.583,[.069,.583,.858,1.357,1.892,2.57])
 guardarropa(6.603,.968,2.583,[.069,2.017,2.57])
 b(7.202,4.075,5.442,.511,.182,1.243,0xdad5cb)
 for(const z of [5.133,5.75])b(6.931,4.075,z,.061,.181,.605,cal)
 d.adoquin(5.084,3.731,4.925,6.641,0xd9d6cd,3.351,true)
}

// Frente de la casa de la 50. Ver villaCincuenta.md para la atribución.
function vecina74(d,p){
 const {b,altura,ventana,escalera}=piezas(d,p)
 const cal=0xeeeae4,tiza=0xfffefa,marco=0xe1ded7,oscuro=0x384251
 const forja=0xf5f5f4,gris=0xc2b8ac
 const piso=.77
 // El frente ocupa parte del lote de 18 m. El remate se escalona en el
 // costado visible desde la escalera. La cornisa se interrumpe en el vano.
 // Garaje al lado de Baskonia, vano central y sala a la derecha.
 alcoba74(d,b,cal,tiza,marco)
 b(-4.66,2.49,5.929,6.153,7.28,2.436,cal)
 function cornisa(u,y,v,w,l){
  b(u,y-.03,v,w+.08,.095,l+.08,marco)
  b(u,y+.067,v,w+.19,.098,l+.19,cal)
  b(u,y+.166,v,w+.3,.101,l+.3,tiza)
 }
 cornisa(0,6.2,-1.2,15.5,13.39)
 cornisa(-4.66,6.125,5.9,6.12,2.57)
 cornisa(.012,6.52,6.48,8.221,3.13)
 cornisa(5.82,6.18,6.06,3.876,2.38)
 for(const [z,h] of [[-4.87,6.58],[-1.52,6.94],[1.84,6.72]]){
  b(-7.58,h-.48,z,.361,.97,3.37,cal)
  b(-7.58,h+.033,z,.49,.091,3.379,tiza)
 }
 function arco(u,y,v,w,h){
  d.ventanaArco(u,y,v,w+.316,h+.26,.236,marco)
  d.ventanaArco(u,y,v+.071,w+.209,h+.17,.249,tiza)
  d.ventanaArco(u,y,v+.194,w,h,.076,oscuro)
  b(u,y-h*.5-.065,v+.196,w+.38,.146,.37,tiza)
  b(u,y,v+.253,.072,h,.057,forja)
  reja74(d,b,u,y,v+.231,w,h,2)
  if(!d.detalle)return
  const borde=x=>y+h*(.5-.159*(2*x/w)**2)
  for(let j=0;j<14;j++){
   const a=(j/14-.5)*w,c=a+w/14
   d.viga(u+a,borde(a),v+.231,u+c,borde(c),v+.231,.049,tiza)
  }
 }
 arco(-2.749,4.796,8.045,2.253,1.393)
 for(const s of [-1,1])for(const z of [-5.675,-2.42,1.46])for(const y of [2.08,4.78])
  if(y<3||s<0||z<0)ventana(s*7.749,y,z,1.42,1.35,s*PI/2)
 for(const u of [-5.88,-2.45,1.876,5.28])for(const y of [2.09,4.75])ventana(u,y,-7.926,2.31,1.54,PI)
 // Balcón curvo con balaústres torneados, puerta de dos hojas y cubierta
 // cilíndrica. Se proyecta desde la franja central, frente al jardín.
 const centro=.098,vano=8.094
 d.ventanaArco(centro,4.467,vano,1.506,2.143,.122,oscuro)
 b(centro,4.478,8.169,.097,2.154,.077,tiza)
 for(const s of [-1,1])b(centro+s*.668,4.49,8.167,.092,2.067,.075,tiza)
 const n=d.detalle?24:10
 for(let j=0;j<n;j++){
  const a=((j+.5)/n-.5)*PI,ta=PI/(2*n)
  const trozo=(r,y,h,t,c)=>{
   const R=r-t*.5
   b(centro+sin(a)*R,y,vano+cos(a)*R,2*r*Math.tan(ta)+.004,h,t,c,a)
  }
  trozo(1.546,6.033,1.233,.464,cal)
  trozo(1.586,6.683,.152,.547,tiza)
  trozo(1.526,5.481,.077,1.526,marco)
  trozo(1.566,3.309,.231,1.566,tiza)
  trozo(1.306,3.096,.211,1.306,cal)
  if(d.detalle)for(let k=0;k<3;k++)trozo(1.345+.069*k,3.046+.062*k,.042,.139,marco)
  trozo(1.571,3.421,.12,.172,marco)
  trozo(1.573,4.004,.111,.198,tiza)
  if(j%2===0||!d.detalle){
   const x=centro+1.474*sin(a),v=vano+1.474*cos(a)
   d.tronco(x,3.743,v,.067,.066,.569,tiza)
   d.esfera(x,3.634,v,.094,.118,.094,forja)
   d.esfera(x,3.853,v,.079,.062,.079,forja)
  }
 }
 // Óculo con estrella en el muro derecho.
 const ox=2.535,oy=4.911
 b(ox,oy,8.057,.409,.405,.083,oscuro)
 for(let j=0;j<10;j++){
  const a=j*PI/5,l=a+PI/5
  d.viga(ox+.269*cos(a),oy+.269*sin(a),8.117,ox+.269*cos(l),oy+.269*sin(l),8.117,.053,forja)
  d.viga(ox,oy,8.125,ox+.246*cos(a),oy+.246*sin(a),8.125,.025,forja)
 }
 // Toma frontal del 74. En esta fecha el alero amarillo termina antes
 // del balcón y la puerta queda en el eje del voladizo.
 b(-4.623,1.107,7.613,6.182,3.991,1.029,cal)
 b(-2.714,1.107,7.227,2.818,4.46,1.649,tiza)
 b(-4.497,3.089,8.914,6.37,.135,1.846,0xe5b424)
 b(-4.497,2.996,9.846,6.37,.14,.078,0xf5c331)
 for(let j=0;j<3;j++)b(-4.497,3.056-j*.046,9.46+.187*j,6.374,.055,.21,j===1?0xe3a92b:0xf9d154)
 b(-3.622,2.02,8.149,2.299,1.079,.052,0xc7a03b)
 b(-2.016,1.675,8.172,.701,1.824,.115,0x4a3635)
 b(-2.016,2.105,8.234,.677,.908,.041,0xd3ac33)
 b(-2.016,1.246,8.233,.673,.717,.041,0x7b3d36)
 escalera(-2.02,8.271,1.121,piso,2,.27)
 d.panel(-3.622,2.02,8.182,0,2.29,1.068,'villa-74-comercio',g=>{
  g.fillStyle='#b69133';g.fillRect(0,0,1024,128)
  g.fillStyle='#342428';g.beginPath();g.moveTo(0,0);g.lineTo(1024,0);g.lineTo(632,64);g.lineTo(0,88);g.fill()
  g.fillStyle='#dbb647';g.font='italic 800 62px sans-serif';g.fillText('R',292,62)
  g.font='600 29px sans-serif';g.fillText('MARKET',384,58)
  g.fillStyle='#9a3022';g.fillRect(367,88,352,24)
 })
 // El vestíbulo se retranquea entre las hojas giradas hacia dentro.
 b(.061,.132,6.758,3.84,1.273,2.786,gris)
 b(.086,1.833,5.476,2.438,2.328,.089,0x544e4c)
 b(.075,3.167,6.794,2.832,.399,2.493,tiza)
 b(1.606,1.448,6.378,.875,3.777,3.311,cal)
 const negro=0x25262d
 for(const k of [-1,1]){
  b(.095+1.142*k,1.866,8.061,.206,2.206,.156,negro)
  const a=-k*(k<0?.214:1.048)
  const x=.095+k*(1.018-.512*cos(a)),v=8.05+k*.512*sin(a)
  b(x,1.806,v,1.014,2.123,.091,negro,a)
  for(const s of [-1,1]){
   const u=x+s*.207*cos(a)+.048*sin(a),z=v-s*.207*sin(a)+.048*cos(a)
   b(u,1.826,z,.373,1.888,.022,0x9f6e46,a)
   b(u-.066*k*cos(a)+.015*sin(a),2.336,z+.066*k*sin(a)+.015*cos(a),.067,.833,.016,negro,a)
  }
 }
 d.dintel(.095,2.902,8.036,2.167,.216,.18,0,negro)
 b(-1.345,2.663,8.153,.505,.2,.041,0x353238)
 d.panel(-1.345,2.663,8.182,0,.488,.178,'villa-74-placa',g=>{
  g.fillStyle='#eee9dc';g.fillRect(0,0,1024,128)
  g.fillStyle='#262124';g.font='bold 100px serif';g.textAlign='center'
  g.fillText('96A-74',512,101)
 })
 // El ventanal bajo queda al pie del óculo, al otro lado de la puerta.
 b(3.066,1.341,6.379,2.085,4.038,3.311,tiza)
 b(5.914,1.339,7.627,3.868,4.028,.822,cal)
 d.ventanaArco(3.974,2.037,8.081,3.024,1.431,.134,0x3f5d62)
 b(3.974,1.256,8.159,3.329,.143,.378,tiza)
 reja74(d,b,3.974,2.037,8.191,3.024,1.431,3)
 b(4.776,3.145,8.397,5.917,.571,.814,tiza)
 for(const [x,z,h] of [[.102,9.035,2.991],[2.749,8.486,2.851],[5.438,8.486,2.851],[-2.381,9.029,2.996],[-5.438,9.029,2.996]]){
  d.tronco(x,h,z,.079,.122,.052,0x90877a)
  d.esfera(x,h-.019,z,.08,.063,.08,0xffedd6)
 }
 for(let j=0;j<3;j++){
  const v=8.674+j*.976,y=piso-j*.167,w=2.521+j*.097
  b(.114,y-.437,v,w,.874,.976,0xe7e1d7)
  b(.114,y-.016,v,w-.281,.048,.763,0xa39f99)
  d.adoquin(.114,v,w-.371,.68,0xd4cac1,y+.013,true)
 }
 // Murete claro de la jardinera y pavimento del parqueadero.
 b(4.681,.241,9.831,6.173,.761,3.15,0x998562)
 for(const z of [8.311,11.29])b(4.682,.479,z,6.092,.893,.151,tiza)
 for(const x of [1.583,7.693])b(x,.477,9.825,.179,.893,3.148,tiza)
 d.adoquin(.114,12.764,2.72,3.291,0xd2b6a2)
 d.adoquin(-4.634,11.103,6.911,5.939,0xb68368,undefined,true)
 d.adoquin(-3.781,14.657,6.248,1.635,0xc78d74)
 b(-8.126,.97,9.273,.229,3.472,7.42,cal)
 for(const [u,v,h] of [[-7.619,11.893,5.448],[-6.673,11.245,4.267],[5.133,11.168,5.175],[7.381,11.229,4.732]])d.arbol(u,v,h,'palma')
 // Travesaños y puertas de la verja, en el mismo orden de la foto.
 function verja(u,w,acceso=false){
  const v=12.892,base=altura(u,v)+(acceso?.191:.441)
  if(!acceso)b(u,base-.492,v,w,1.027,.222,tiza)
  else b(u,base+.159,v,w,.315,.079,forja)
  for(const y of [.026,.405,1.84,2.14])b(u,base+y,v,w,.052,.074,forja)
  const n=Math.ceil(w/(d.detalle?.136:.248))
  for(let j=0;j<n;j++){
   const x=u+w*((j+.5)/n-.5)
   b(x,base+1.107,v,d.detalle?.026:.047,2.248,.033,forja)
   if(d.detalle){
    d.tronco(x,base+2.261,v,.036,.004,.139,forja)
    if(j%2===1)d.viga(x-w/n,base+1.848,v,x,base+2.128,v,.017,forja)
   }
  }
  b(u-w*.5,base+1.027,v,.097,2.526,.106,forja)
 }
 for(const [x,w] of [[-7.539,1.173],[-5.546,2.793],[-2.722,2.816]])verja(x,w,true)
 for(const x of [2.958,6.142])verja(x,3.172)
 for(const x of [-1.302,1.382,7.708]){
  const h=altura(x,12.87)
  b(x,h+.976,12.877,.234,3.348,.321,tiza)
  for(let j=0;j<3;j++)b(x,h+2.625+j*.081,12.877,.267+j*.054,.091,.355+j*.047,marco)
 }
 for(let j=0;j<8;j++){
  const x=-1.287+j*.38
  const h=2.915+.411*(1-((j-3.5)/3.5)**2)
  d.viga(x,h,12.648,x,h,12.928,.022,forja)
  if(j){
   const antes=2.915+.411*(1-((j-4.5)/3.5)**2)
   for(const v of [12.648,12.928])d.viga(x-.38,antes,v,x,h,v,.033,forja)
  }
 }
}

// Carrera 51. Dos alas flanquean un retiro central. El extremo a la derecha
// de quien mira la casa es el que se distingue junto a la portería de Fénix.
function vecinaFenix(d,{b,altura,ventana,escalera,jardin}){
 const yeso=0xf5f3ed,muro=0xe6e3dd,gris=0xb8b9af,cristal=0x476969
 b(0,2.536,-1.931,18.047,7.162,14.157,muro)
 for(const s of [-1,1]){
  const u=s*5.893
  b(u,1.214,6.846,6.246,4.325,4.136,yeso)
  b(u,4.753,6.329,6.231,2.782,3.114,yeso)
  b(u,5.953,8.42,6.287,.557,1.188,yeso)
  b(u,3.298,8.611,6.3,.502,1.128,yeso)
  // En el segundo piso se alcanza a ver el marco grueso, el balcón
  // retraído con pasamanos finos y la división de los vidrios.
  b(u,4.585,7.933,5.022,2.18,.155,carbon)
  for(let i=0;i<4;i++){
   const x=u+(i-1.5)*1.217
   b(x,4.594,8.036,1.193,2.057,.063,i===1?0x4a6c6e:i===2?0x61978e:cristal)
   if(d.detalle){
    b(x-.59,4.597,8.099,.041,2.101,.074,gris)
    b(x,5.153,8.085,1.201,.024,.051,gris)
   }
  }
  for(const i of [-1,1]){
   b(u+2.786*i,4.576,8.237,.637,2.407,1.271,yeso)
   b(u+2.673*i,4.57,8.932,.117,2.252,.091,muro)
  }
  b(u,3.767,9.049,5.928,.484,.189,yeso)
  for(let i=0;i<3;i++)b(u,4.052+i*.219,9.083,5.683,.036,.043,gris)
  for(const x of [-2.817,-1.372,0,1.372,2.817])b(u+x,4.221,9.083,.054,.543,.056,gris)
  ventana(u,1.973,8.952,4.516,1.631)
  if(d.detalle)for(let i=0;i<20;i++)b(u+(i-9.5)*.226,1.986,9.115,.036,1.661,.045,hueso)
  for(const y of [2.012,4.574])for(const v of [-6.1,-1.529,2.13])
   ventana(s*9.022,y,v,1.642,1.455,s*PI/2)
  for(const y of [2.031,4.581])for(const x of [2.891,6.743])ventana(s*x,y,-9.021,2.423,1.507,PI)
 }
 ventana(0,4.544,5.189,3.824,1.653)
 b(.503,1.665,5.241,2.273,2.518,.106,0x624a38)
 b(.503,1.681,5.318,1.731,2.275,.069,vidrio)
 b(.503,1.709,5.389,.073,2.348,.092,gris)
 b(0,3.26,6.36,5.779,.222,2.478,yeso)
 b(.452,.105,7.181,3.459,.926,4.116,cemento)
 escalera(.452,9.211,3.476,.568,4)
 d.adoquin(.469,12.521,3.439,4.11,0xb6aba2)
 for(const x of [-5.98,5.73])jardin(x,9.954,5.664,.913,altura(x,9.954)+.592,cemento)
 // Paños de barrotes blancos con puntas y machones sobre el desnivel real.
 for(const [x,w,puerta] of [[-7.044,3.782],[-3.251,3.786],[.451,3.602,true],[3.935,3.361],[7.29,3.343]]){
  const z=12.037,y=altura(x,z)
  if(!puerta)b(x,y-.057,z,w+.004,1.026,.236,yeso)
  b(x-w*.5,y+.973,z,.137,2.837,.183,hueso)
  for(const a of [.48,2.119])b(x,y+a,z,w+.013,.066,.085,hueso)
  if(d.detalle)for(let j=0;j<18;j++){
   const u=x+(j-8.5)*w/18
   b(u,y+(puerta?1.108:1.326),z,.026,puerta?2.195:1.785,.046,hueso)
   d.viga(u,y+2.191,z,u,y+2.319,z+.062,.018,gris)
  }
 }
 b(8.966,altura(8.966,12.032)+.896,12.032,.201,2.998,.247,muro)
}
function vista(id,n,dir,p,pisosJuego,desde,objetivo,elevacion,alcance,imagen,dibujar){
 const [X,Z,a]=p
 const posicion=([u,v])=>[X+u*cos(a)+v*sin(a),Z-u*sin(a)+v*cos(a)]
 const [x,z]=posicion(desde),[u,v]=posicion(objetivo)
 return {id,n,dir,pisosJuego,x,z,a:atan2(u-x,z-v),elevacion,alcance,radio:108,
  fuente:imagen.startsWith('https://')?imagen:'https://leconstruccion.com/wp-content/uploads/'+imagen,
  ocultar:[[X,Z]],
  edificio:{x:X,z:Z,h:pisosJuego*3.12,ancho:id==='villa-vecina-fenix'?18.1:id==='villa-baskonia'?13.5:id==='villa-vecina-74'?15.65:21.4,encuadre:.57,nombre:n},
  dibujar(d){d.orientar(...p);dibujar(d,p);d.orientar()}}
}
export const villaCincuenta=[
 {...vista('villa-vecina-fenix','Casa junto a Fénix','Carrera 51 · junto al 96A-79',[-3113.8,-1114.3,atan2(8.4,-15.8)],2,
  [4.27,21.69],[2.71,8.15],-.061,'Balcón derecho y cerramiento · ala opuesta y acceso estimados',
  'https://cdn2.infocasas.com.uy/repo/img/69cbdcc60839e_infocdn__107560-1-1774642665-17jpg.jpg',(d,p)=>vecinaFenix(d,piezas(d,p))),alturaJuego:6.24},
 {...vista('villa-vecina-74','Casa junto a Baskonia','Carrera 50 #96A-74',[-3145.1,-1093,-.491],2,
  [1.08,24.96],[.109,9.341],-.073,'Frente con placa del 74 · alcoba de esquina de ubicación probable',
  'https://cdn2.infocasas.com.uy/repo/img/6a67e8e9cd9a9_infocdn__qnwxk224bkrdg58uhpfqwkb1ebx050lkmuedrwcmjpg.jpg',vecina74),alturaJuego:6.72,
  perspectivas:[{vista:'archivo',nombre:'Desde la acera de la carrera 50',origen:[-3145.1,-1093],
   ojo:[-3160.098,3.24445,-1070.537],rumbo:.652269,inclinacion:-.005061,campo:45.127,encuadre:.736},
   {vista:'placa-74',nombre:'Puerta central y local del 74',origen:[-3145.1,-1093],
    ojo:[-3151.207,1.98,-1082.023],rumbo:.515,inclinacion:-.277,campo:91.32,encuadre:1.265},
   {vista:'alcoba-74',nombre:'Alcoba de la esquina · ubicación probable',origen:[-3145.1,-1093],
    ojo:[-3143.557,5.053,-1088.824],rumbo:2.632,inclinacion:.085,campo:84.738,encuadre:1.199}]},
 {...vista('villa-baskonia','Baskonia Lofts','Carrera 50 #96A-92',[-3158.4,-1100.6,-.506],10,
  [-6.18,25.41],[.38,9.4],-.249,'Foto del acceso y frente de la torre · altura estimada',
  '2021/10/Edificio-Baskonia-Lofts-1-560x385.jpg',ajustarBaskonia),
  perspectivas:[{vista:'panorama-98',nombre:'La 98 desde el balcón',origen:origen98,
   ojo:ojo98,rumbo:-.491,inclinacion:-.051,campo:85.932,encuadre:1.205}]},
 {...vista('villa-forest-hills','Edificio Forest Hills','Calle 98 #50-50',[-3164.3,-1142.5,2.634],9,
  [21.56,18.51],[1.59,5.328],-.359,'Balcones y contrafrente desde Baskonia. Acceso, base y cotas aproximados.',
  '2016/05/7-ed-forest-hills-560x385.png',forest),
  perspectivas:[vistaCalle98('desde-baskonia','Contrafrente y remate',-3166.433,-1136.195,21.315,.6,43)]}
]
