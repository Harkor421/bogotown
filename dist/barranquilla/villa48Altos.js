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

// 751892511. Lado C de la manzana 8. Seis niveles documentados.
// Se usan paños neutros y solo vanos orientativos. Quedan pendientes
// el frente real, la portería y los acabados de este Boreal residencial.
function boreal(d){
 const {b,ventanas}=volumen(d,-3714.1,-1026.6,-.442)
 const paso=3.12,H=paso*6
 b(0,H/2-.65,0,16.18,H+1.3,24.56,0xe0dcd1)
 b(0,-.299,0,16.24,1.79,24.63,gris)
 b(0,H-.076,0,16.27,.19,24.65,cal)
 b(0,H+.041,0,16,.061,24.42,0xa2a5a1)
 for(const s of [-1,1]){
  b(0,H+.16,s*12.233,16.21,.34,.126,cal)
  b(s*8.025,H+.16,0,.126,.34,24.43,cal)
  b(0,H+.363,s*12.234,16.28,.066,.183,gris)
  b(s*8.026,H+.363,0,.183,.066,24.36,gris)
  ventanas(-s*8.075,s*12.28,s*16.15,0,4,6,paso,1.835,2.39,1.64)
  ventanas(s*8.09,s*12.26,0,-s*24.52,6,6,paso,1.835,1.76,1.47)
 }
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
  fuente:'https://www.barranquilla.gov.co/wp-content/uploads/dlm_uploads/2021/04/resolucion-n-17215-de-estrato-galindo-polo-asociados.pdf',
  alcance:'Dirección y seis pisos documentados · planta probable, sin fotografía de fachada',
  x:-3739.07,z:-1009.15,a:Math.atan2(18.93,7.03),elevacion:-.418,radio:96,
  alturaJuego:18.72,pisosJuego:6,ocultar:[[-3714.1,-1026.6]],dibujar:boreal}
]
