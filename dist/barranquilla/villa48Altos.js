import {terraza48} from './villaCubiertas48.js'
import {cota} from './terreno.js'
import {accesoBoreal} from './accesoBoreal.js'
// Carrera 48 entre las calles 100 y 102. Ver norte/villa48Altos.md.
// Dos ángulos junto a Ónix. Sin matrícula, nombre ni portería atribuidos.
const crema=0xe7decb,marfil=0xf6f0df,arena=0xd9ceb8,cal=0xece9e1,
 zocalo=0xb4ac9a,piedra=0xa89b85,gris=0xa8aba6,marco=0x534c44,
 vano=0x3f4240,remate=0x68594a,sombra=0xb5a893
const vidrios=[0x586974,0x718286,0x899592,0x44565d,0x657374,0x929e9a]

// El origen de cada volumen fija la cota de todos sus huecos, incluso
// en la pendiente longitudinal de la carrera 48. El eje +v da a la calle.
function volumen(d,x,z,a){
 d.orientar(x,z,a)
 const b=(u,y,v,w,h,f,c)=>d.caja(u,y,v,w,h,f,0,c)
 function ventanas(u,v,dx,dz,n,pisos,paso,y0=1.64,w=1.72,h=1.4){
  // Huecos inferidos en caras sin registro fotográfico.
  const l=Math.hypot(dx,dz),c=dx/l,s=-dz/l,a=Math.atan2(s,c)
  for(let j=0;j<pisos;j++)for(let i=0;i<n;i++){
   const m=(i+.5)/n,y=y0+j*paso
   const paño=(r,t,b,f,g,color)=>d.caja(u+m*dx+r*s,y+t,v+m*dz+r*c,b,f,g,a,color)
   paño(.023,0,w+.17,h+.17,.08,cal)
   paño(.081,0,w,h,.047,vidrios[(2*i+3*j+n)%6])
   if(!d.detalle)continue
   paño(.094,-h/2-.061,w+.27,.103,.181,gris)
   paño(.111,0,.041,h,.041,cal)
   paño(.11,h*.243,w,.046,.039,cal)
   paño(.083,h/2+.033,w+.173,.059,.111,marco)
  }
 }
 return {b,ventanas}
}

function balaustrada(d){
 const {b,ventanas}=volumen(d,-3806.2,-1047.9,0)
 // 751884086. Cuerpo junto a Ónix. Desde la derecha se ven los tres
 // pisos de balcones, los antepechos de la planta baja y el voladizo.
 const primero=4.535,paso=3.037,cornisa=primero+paso*3
 const loza=0xe8e3d6,jaspe=0xa59f91,vidrio=0x314343
 b(-7.87,6.032,-1.555,15.66,15.053,21.55,crema)
 b(-11.162,6.033,9.896,9.075,15.052,1.408,crema)
 b(-3.325,1.572,9.9,6.626,4.8,1.4,crema)
 b(-7.87,-.401,-.874,15.709,2.799,22.952,zocalo)
 b(-11.109,cornisa-.046,-.082,9.282,.249,24.522,marfil)
 b(-3.238,cornisa-.046,-.83,6.483,.249,23.026,marfil)
 b(-15.605,cornisa+.183,-.076,.163,.475,24.383,crema)
 b(-.147,cornisa+.183,-.846,.163,.475,22.946,crema)
 b(-6.532,cornisa+.192,11.36,.151,.429,1.527,crema)
 b(-.076,cornisa+.197,-12.231,31.26,.393,.161,arena)
 // El volumen retirado comparte niveles de forma provisional.
 b(7.8,6.021,-3.62,15.68,15.072,17.42,arena)
 b(7.8,-.085,-3.62,15.71,2.123,17.47,zocalo)
 b(7.81,cornisa-.032,-3.62,15.702,.186,17.545,gris)
 b(7.81,cornisa+.21,5.001,15.59,.396,.17,arena)
 b(15.506,cornisa+.21,-3.584,.171,.398,17.34,arena)
 b(.018,cornisa+.218,7.79,.112,.444,5.378,crema)
 b(-.084,6.172,9.747,.151,14.746,1.109,crema)
 // Cada banda recta se reutiliza con la misma separación de balaustres
 // en la cara frontal y en los retornos del balcón central.
 function antepecho(x,y,z,w,n,a=0){
  d.planta('48-antepecho-'+n,x,y,z,a,w,c=>{
   c(0,.13,0,1,.267,.193,crema)
   c(0,.989,0,1.021,.087,.203,marfil)
   c(0,.269,0,1,.062,.197,jaspe)
   if(!d.detalle){
    for(let j=0;j<n;j++)c((j+.5)/n-.5,.619,0,.47/n,.674,.104,loza)
    return
   }
   c(0,.926,0,1,.053,.144,jaspe)
  })
  if(d.detalle)for(let j=0;j<n;j++){
   const u=w*((j+.5)/n-.5)
   d.balaustre(x+u*Math.cos(a),y+.286,z-u*Math.sin(a),Math.min(.168,.572*w/n),.639,marfil)
  }
 }
 function vanoLargo(x,y,w,h,v=10.6){
  b(x,y,v+.048,w+.17,h+.176,.151,marco)
  b(x,y,v+.145,w,h,.066,vidrio)
  d.cristalClaro(x,y,v+.189,w,h,.047,0x688791)
  if(!d.detalle)return
  b(x,y+h*.492,v+.228,w,.076,.067,jaspe)
  for(const r of (w>2.86?[-.224,.224]:[0]))b(x+r*w,y,v+.234,.053,h,.053,marco)
 }
 for(const [u,w] of [[-14.172,3.036],[-10.194,.624],[-6.584,.193]]){
  b(u,7.047,10.38,w,13.488,u>-7?1.271:2.324,crema)
  b(u,.28,11.104,w,1.611,1.008,zocalo)
 }
 b(-1.803,7.282,9.744,3.46,12.713,1.101,crema)
 b(-1.636,1.432,10.95,3.116,5.177,.88,crema)
 b(-11.161,4.089,11.401,9.116,.266,1.664,crema)
 b(-3.315,4.043,10.327,6.561,.183,2.218,crema)
 b(-11.114,cornisa+.193,12.066,9.096,.429,.218,crema)
 b(-11.118,cornisa+.429,12.082,9.192,.074,.302,remate)
 b(-3.291,cornisa+.193,10.554,6.518,.429,.218,crema)
 b(-3.277,cornisa+.429,10.567,6.573,.074,.302,remate)
 for(const [x,w,n] of [[-11.623,2.068,7],[-7.957,2.413,8],[-4.925,3.032,12]]){
  vanoLargo(x,2.753,w-.165,2.384)
  const v=n===12?11.519:12.017
  b(x,.178,v-.652,w,2.57,1.537,zocalo)
  antepecho(x,1.415,v,w,n)
 }
 for(let j=0;j<3;j++){
  const y=primero+j*paso
  for(const [u,w,n,v] of [[-11.615,2.134,7,12.155],[-8.195,2.962,10,12.341]]){
   vanoLargo(u,y+1.356,w-.129,2.332)
   // Corte escalonado al pie de la losa y canto claro en el techo.
   b(u,y-.167,11.458,w,.364,v-10.462,crema)
   b(u,y-.408,11.448,w-.196,.13,v-10.617,jaspe)
   b(u,y-.504,11.44,w-.282,.085,v-10.805,marfil)
   antepecho(u,y,v-.111,w,n)
   const retorno=n===7?.651:1.364
   for(const s of [-1,1])antepecho(u+s*(w*.5-.103),y,v-.169-retorno*.5,retorno,n===7?2:5,Math.PI*.5)
   if(j===2){
    b(u,cornisa+.098,11.45,w+.11,.477,v-10.23,crema)
    b(u,cornisa+.398,v-.025,w+.18,.081,.316,remate)
    b(u,cornisa-.202,11.487,w+.032,.092,v-10.407,jaspe)
   }
  }
  // A la derecha, las barandas pasan de una arista viva a dos esquinas curvas.
  vanoLargo(-5.022,y+1.369,2.524,2.349,9.22)
  d.balcon(-5.021,y,9.246,2.728,1.228,loza)
  b(-5.021,y-.259,9.879,2.557,.174,1.222,jaspe)
  b(-5.021,y-.386,9.812,2.402,.082,1.122,marfil)
 }
 // Jardinera, reja oscura y matas que asoman desde la acera.
 b(-13.531,-.233,12.112,4.246,1.69,.57,arena)
 b(-13.53,.66,12.126,4.131,.108,.518,remate)
 d.verja(-13.53,1.269,12.471,4.073,1.33,.041,0,marco)
 for(const y of [1.434,1.865])b(-13.531,y,12.47,4.168,.041,.045,marco)
 for(let i=0;i<7;i++)d.mata(-15.026+.508*i,.69,12.093,1.276+.391*Math.cos(i*2.186),i*.853,i%2?0x4f792f:0x3d622e)
 if(d.detalle){
  for(const u of [-13.49,-7.316]){
   b(u,3.943,11.785,.155,.057,.155,marco)
   b(u,3.896,11.785,.044,.096,.044,marco)
   b(u,3.783,11.785,.093,.139,.093,0xe6d6a1)
   b(u,3.702,11.785,.132,.029,.132,marco)
  }
  for(const u of [-14.802,-10.247])b(u,3.952,11.89,.143,.021,.143,marfil)
 }
 ventanas(.09,5.09,15.47,0,4,4,paso,2.849)
 ventanas(15.64,5.09,0,-17.41,4,4,paso,2.849)
 ventanas(15.6,-12.33,-31.29,0,8,4,paso,2.849)
 ventanas(-15.7,-12.33,0,19.8,4,4,paso,2.849)
 ventanas(-.04,10.09,0,-4.898,1,4,paso,2.849)
 d.orientar()
}

// 751892511. En el frente de la 48 se ven cuatro pisos de balcones
// sobre el jardín. Los apartamentos se numeran del primero al quinto.
// Frente a las tejas de Santa Lucía. La foto de la terraza
// distingue las bandas superiores. Las filas bajas siguen ocultas.
function testeroBoreal(d,b,techo,paso){
 const yeso=0xf4f3ee,bruma=0xc7c7bf,perfil=0xb3b4b0
 for(let j=0;j<4;j++){
  const y=techo-(j+.572)*paso
  d.planta('boreal-fondo-'+(j),8.243,y,0,Math.PI/2,1,c=>{
   for(const [x,w,p] of [[-8.427,4.345,3],[-4.089,1.933,2],[-1.821,.669,1],[.736,1.448,1],[3.129,1.923,2],[6.732,3.339,4],[9.931,1.309,1]]){
    const r=j===0&&(x< -2||x===3.129)?.823:1
    const t=x>6&&j===2?0x526167:x===.736?0x2c343e:0x282828
    c(x,.015,.048,w+.151,1.375*r,.164,bruma)
    c(x,0,.116,w,1.237*r,.135,t)
    if(!d.detalle)continue
    c(x,-.68*r,.221,w+.151,.081,.265,yeso)
    for(let k=1;k<p;k++)c(x-w*.5+w*k/p,.037,.232,.056,1.306*r,.056,perfil)
    if(j===0&&x>6)c(x,.192,.232,w,.046,.065,perfil)
   }
  })
  // Cuatro grupos de vanos más estrechos en la cara posterior.
  d.planta('boreal-patio',0,y,-12.389,Math.PI,1,c=>{
   for(const [x,w,h] of [[-6.288,1.199,1.217],[-3.469,.844,1.316],[-.981,1.343,1.119],[2.991,1.181,1.071],[5.428,.664,1.144]]){
    c(x,0,.068,w,h,.151,0x565956)
    if(!d.detalle)continue
    c(x,0,.181,.048,h,.037,perfil)
    c(x,-h*.515,.151,w+.148,.094,.299,bruma)
   }
  })
 }
 b(8.264,1.488,-.084,.14,1.425,7.451,0x626465)
 for(const v of [-3.716,-1.301,1.268,3.684])b(8.376,1.518,v,.315,1.603,.258,yeso)
 b(8.273,techo-5.436,10.159,.287,10.772,.244,yeso)
 b(8.316,techo-5.431,6.026,.33,10.818,.219,yeso)
 // Peto, cuatro postes y plataforma clara con un cuerpo alto
 // y otro más bajo en el fondo. Se desconoce su uso.
 b(1.232,techo+.162,.414,7.937,.277,4.594,0x888980)
 for(const u of [-.343,4.309])for(const v of [-1.245,2.29])
  b(u,techo+1.513,v,.243,2.919,.264,yeso)
 b(1.982,techo+2.948,.521,5.224,.228,4.274,yeso)
 b(1.872,techo+3.949,.537,4.707,1.949,3.839,bruma)
 b(1.872,techo+4.981,.544,4.894,.164,4.011,yeso)
 b(1.72,techo+5.19,.593,2.493,.312,1.771,yeso)
 b(-2.33,techo+1.121,-3.738,4.476,2.064,2.783,0xd9d9d4)
 b(-2.331,techo+2.214,-3.742,4.636,.217,2.971,yeso)
 b(.986,techo+1.074,.383,.041,1.347,2.821,0x544f49)
}

function boreal(d){
 const {b}=volumen(d,-3714.1,-1026.6,-.442)
 const blanco=0xf0ede5,ladrillo=0xc77552,acero=0x9a9588,negro=0x363330,
  oscuro=0x3f302b,cristal=0x5b4c47,verde=0x5f8833,losa=3.534,paso=2.763,
  techo=losa+4*paso,ancho=16.438
 b(0,(techo+losa)*.5,-.674,ancho,techo-losa,23.38,blanco)
 b(0,1.003,-.697,ancho,5.052,23.344,blanco)
 // Franjas verticales de ladrillo, torre central blanca y balcones
 // cortos abiertos a dos lados. El piso alto da a la azotea cercada.
 const paños=[[-4.013,3.108],[6.105,2.359]]
 for(const [x,w] of paños){
  b(x,(techo+losa)*.5-.041,11.664,w,techo-losa+.082,1.496,ladrillo)
  if(d.detalle)for(let i=0;i<4;i++)d.planta('boreal-hiladas',x,losa+i*paso,12.417,0,w,c=>{
   for(let k=1;k<18;k++)c(0,paso*k/18,0,1,.009,.009,0xb36a50)
  })
  baranda(x,techo+.418,12.323,w)
  b(x,techo+.18,12.31,w,.486,.227,ladrillo)
 }
 b(.808,(techo+losa)*.5-.041,11.662,2.064,techo-losa+.082,1.536,blanco)
 b(.808,techo+.176,12.338,2.064,.482,.187,blanco)
 baranda(.808,techo+.418,12.323,2.064)
 function hueco(x,y,z,w,h,osc=cristal){
  b(x,y,z,w+.102,h+.117,.091,oscuro)
  b(x,y,z+.056,w,h,.065,osc)
  d.cristalClaro(x,y,z+.098,w,h,.036,0x937968)
  if(!d.detalle)return
  b(x,y,z+.124,.041,h,.051,acero)
  b(x,y-h*.5-.051,z+.047,w+.192,.063,.278,gris)
 }
 function baranda(x,y,z,w,a=0){
  d.planta('boreal-baranda',x,y,z,a,w,c=>{
   for(const t of [.014,.554])c(0,t,0,1,.044,.054,acero)
   for(const j of [-.477,0,.477])c(j,.284,0,.018,.563,.048,acero)
   if(d.detalle)for(let j=0;j<10;j++)c((j+.5)/10-.5,.284,0,.008,.523,.021,acero)
  })
 }
 const miradores=[[-6.904,2.626],[-1.366,2.148],[3.388,3.034],[7.748,.962]]
 for(let i=0;i<4;i++){
  const y=losa+paso*i
  for(const [x,w] of paños)hueco(x,y+1.509,12.436,w*.756,1.27)
  hueco(.773,y+1.515,12.446,1.083,1.301)
  for(const [u,w] of miradores){
   hueco(u,y+1.213,11.045,w*.817,2.267,i%2?cristal:0x55413d)
   b(u,y-.091,11.687,w,.237,1.601,blanco)
   b(u,y+.273,12.359,w,.576,.219,blanco)
   baranda(u,y+.56,12.381,w-.084)
   if(d.detalle&&w>1.2){
    // Roseta geométrica en el centro de la baranda y foco bajo la losa.
    for(const k of [-1,1])for(const j of [-1,1])
     d.viga(u+k*.162,y+.846,12.421,u,y+.846+j*.223,12.421,.019,negro)
    b(u,y-.233,11.629,.204,.062,.203,0xe2d5b8)
   }
   if(i===3){
    b(u,techo-.112,11.69,w,.208,1.604,blanco)
    b(u,techo+.204,12.355,w,.519,.221,blanco)
    baranda(u,techo+.46,12.356,w-.079)
   }
   const s=u<-5?-1:u>7?1:0
   if(s){
    b(u+s*(w*.5-.088),y+.256,11.653,.174,.609,1.421,blanco)
    baranda(u+s*(w*.5-.084),y+.56,11.666,1.425,Math.PI/2)
   }
  }
  // Costado de la rampa. Alterna vanos de estancia, puertas de
  // servicio y ranuras cortas a la altura del dintel.
  for(const [z,w,h] of [[7.724,.82,.537],[5.718,2.271,1.198],[1.521,1.377,1.226],[-.966,2.624,1.227],[-4.204,.722,.549],[-6.644,1.214,1.216],[-9.747,1.669,1.181]]){
   const v=y+2.138-h*.5
   b(-8.237,v,z,.082,h+.145,w+.126,arena)
   b(-8.297,v,z,.047,h,w,cristal)
   if(d.detalle){
    b(-8.301,v-h*.5-.021,z,.101,.067,w+.177,gris)
    b(-8.324,v,z,.025,h,.047,acero)
   }
  }
 }
 // Entrada retranqueada y ventanilla hacia el antejardín.
 b(.019,losa-.151,11.715,16.397,.148,1.301,cal)
 for(const [u,w] of [[-6.996,1.18],[-2.418,.628],[1.35,.702],[6.971,.638]])
  b(u,1.651,11.556,w,3.623,1.282,blanco)
 b(-3.441,1.634,11.163,6.252,3.606,.362,0x9b513d)
 hueco(-.996,2.339,11.391,1.061,.945,oscuro)
 hueco(1.896,2.045,11.078,1.601,2.112,0x342c2a)
 b(1.879,3.18,11.876,2.277,.127,1.789,cal)
 b(.018,.404,11.521,16.281,1.179,1.221,0x9d5c4a)
 for(let i=0;i<3;i++)b(2.066,.598-.084*i,12.428+i*.393,2.221,.763-.177*i,.401,cal)
 // Cerramiento y pasos peatonales a distintas cotas del terreno.
 for(const [u,w,t] of [[-6.736,2.957,.382],[-3.637,3.152,.563],[-.541,2.988,.788],[4.704,2.723,.965],[7.21,2.216,1.083]]){
  b(u,t-.626,15.41,w,1.247,.218,0xab5841)
  b(u,t-.014,15.411,w+.013,.089,.273,0xc06b57)
  for(const h of [.133,1.432])b(u,t+h,15.425,w,.058,.079,negro)
  b(u-w*.5,t+.789,15.43,.101,1.686,.101,negro)
  if(d.detalle)d.planta('boreal-puntas',u,t,15.427,0,w,c=>{
   for(let i=0;i<14;i++){
    const x=(i+.5)/14-.5
    c(x,.812,0,.011,1.622,.035,negro)
    c(x,1.541,0,.023,.044,.071,acero)
    c(x,1.575,0,.016,.089,.052,acero)
   }
  })
  if(!d.detalle)for(let k=-4;k<=4;k++)b(u+k*w/9,t+.784,15.417,.044,1.554,.038,negro)
 }
 for(const s of [-1,1]){
  const u=2.15+.585*s
  for(const h of [.622,2.252,2.423])b(u,h,15.431,1.166,.067,.083,negro)
  for(const k of [-.533,.533])b(u+k,1.493,15.426,.073,1.853,.084,negro)
  for(let i=-3;i<=3;i++)b(u+i*.142,1.457,15.421,.024,1.604,.033,negro)
  if(d.detalle)for(const e of [-1,1]){
   const x=u+.196*e
   d.viga(x,2.333,15.438,u,2.532,15.438,.021,negro)
   d.viga(x,2.333,15.438,u,2.13,15.438,.021,negro)
  }
  const lado=s<0?-.528:0
  b(s*8.162,.299+lado,13.726,.192,1.258,3.38,0xac5942)
  for(const h of [1.049,2.412])b(s*8.173,h+lado,13.703,.061,.064,3.376,negro)
  d.verja(s*8.174,1.772+lado,13.711,3.427,1.642,.032,Math.PI/2,negro)
 }
 for(const [u,w,t] of [[-6.63,2.974,.325],[-3.622,3.021,.512],[-.556,3.093,.716],[5.665,4.768,.851]]){
  b(u,t-.533,13.671,w,1.066,3.226,0xa7553b)
  b(u,t,13.676,w,.039,3.208,verde)
  if(d.detalle)for(let i=0;i<Math.floor(w);i++)d.mata(u-w*.5+i+.417,t,12.557,.308+.26*Math.sin(i*1.84)**2,.84*i,0x618139)
 }
 d.adoquin(2.164,14.516,2.206,3.427,0xbc7163,.555)
 d.adoquin(-3.586,16.285,9.174,1.197,0xb66351)
 d.adoquin(4.745,16.291,7.296,1.239,0xb66351)
 // Pavimento estriado. Se apoya en el terreno a ambos lados y
 // conserva el encuentro con la acera a lo ancho de la rampa.
 const c=Math.cos(-.442),s=Math.sin(-.442),base=cota(-3714.1,-1026.6)
 const nivel=(x,z)=>cota(-3714.1+x*c+z*s,-1026.6-x*s+z*c)-base
 if(d.detalle){
  d.superficie(0,0,0,'Boreal · rampa estriada',T=>accesoBoreal(T,nivel))
  for(const x of [-13.158,-8.438]){
   const y=(z)=>nivel(x,z)+.077+.314*Math.max(0,1-(z-9.872)/7.018)**1.25
   for(let j=0;j<8;j++){
    const a=9.872+7.018*j/8,t=9.872+7.018*(j+1)/8
    d.viga(x,y(a),a,x,y(t),t,.132,arena)
   }
  }
 }
 b(-10.815,.822,9.734,4.885,3.624,.235,0xd4c4ac)
 if(d.detalle)for(let j=0;j<11;j++)b(-10.803,-.498+j*.281,9.877,4.429,.036,.057,arena)
 for(const u of [-13.13,-8.464])b(u,.842,9.792,.277,3.673,.331,ladrillo)
 b(-10.787,2.695,9.754,4.964,.263,.449,ladrillo)
 b(-13.395,.887,11.076,.319,3.678,2.991,ladrillo)
 testeroBoreal(d,b,techo,paso)
 b(0,techo-.025,-.688,ancho,.172,23.456,cal)
 b(0,techo+.08,-.653,16.17,.058,23.169,0xb9b5ac)
 for(const s of [-1,1]){
  b(8.106*s,techo+.241,-.57,.159,.346,23.502,cal)
  b(8.11*s,techo+.605,-.554,.069,.049,23.515,acero)
  b(8.11*s,techo+.428,-.554,.046,.051,23.515,acero)
 }
 b(0,techo+.228,-12.32,16.32,.333,.116,cal)
 b(0,techo+.236,11.02,16.34,.32,.153,cal)
 d.arbol(7.322,16.397,5.65,'copa')
 d.orientar()
}

export const villa48Altos=[
 {id:'villa-48-balaustres',n:'Balcones junto a Ónix 48',dir:'Carrera 48 · contiguo al 100-174',
  fuente:'https://cdn2.infocasas.com.uy/repo/img/68f933157719c_infocdn__gr-arriendo-apartamento-villa-san-1761161513-2382-5795jpeg.jpeg',
  alcance:'Tres filas de balcones y planta baja · segunda foto probable, ala retirada estimada',
  x:-3819.4,z:-1022.16,a:Math.atan2(4.3,13.69),elevacion:-.246,radio:97,
  alturaJuego:14.112,pisosJuego:4,ocultar:[[-3806.2,-1047.9]],dibujar:balaustrada,
  perspectivas:[{vista:'esquina',nombre:'Balcones de la 48',origen:[-3806.2,-1047.9],
   ojo:[-3810.53,2.1,-1032.857],rumbo:-.998,inclinacion:-.602,campo:81.25,encuadre:.647}]},
 {id:'villa-boreal',n:'Edificio Boreal',dir:'Carrera 48 #100-56',
  fuente:'https://cdn2.infocasas.com.uy/repo/img/698cdc5a4c832_infocdn__79a62732-1582-4994-a8da-d46c5801e25e-c2b0de3053687d574c41e9184967840b.jpeg',
  alcance:'Frente y costados. Terraza técnica y ventanas del fondo desde Sunset. Pisos bajos parcialmente ocultos.',
  x:-3739.07,z:-1009.15,a:Math.atan2(18.93,7.03),elevacion:-.317,radio:127,
  alturaJuego:15.622,pisosJuego:5,ocultar:[[-3714.1,-1026.6]],dibujar:boreal,
  perspectivas:[terraza48(-3714.1,-1026.6,12.412,'Azotea del Boreal'),{vista:'costado',nombre:'Rampa y costado del Boreal',origen:[-3714.1,-1026.6],
   ojo:[-3739.41,0.674,-1010.154],rumbo:1.079,inclinacion:-0.134,campo:46.21,encuadre:.762},
   {vista:'verja',nombre:'Entrada del Boreal',origen:[-3714.1,-1026.6],
   ojo:[-3730.141,1.503,-1006.595],rumbo:.8116,inclinacion:-.2753,campo:61.54,encuadre:.744}]}
]
