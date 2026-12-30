// Lateral sobre la calle 82, comparado con dos tomas de American Golf.
// Ver rioBlanca58.md. El alzado alto solo ocupa parte de la planta 697240950.
const {sin,cos,tan,atan2,PI}=Math
const X=-1301.3,Z=-1094.3,A=1.128
const punto=(u,v)=>[X+u*cos(A)+v*sin(A),Z-u*sin(A)+v*cos(A)]
const crema=0xede9df,blanco=0xf4f2ea,estuco=0xd9d5cc,perfil=0xecece7,
 junta=0xc9c4bc,gris=0x858a88,piedra=0x606b6c,metal=0x3b4b51,puerta=0x304656,
 agua=0x3895aa,cielo=0x89c5cf,humo=0x407382,oscuro=0x384a52,persiana=0xc6c4b9

function torre(d){
 d.orientar(X,Z,A)
 const c=(u,y,v,w,h,f,t,a=0)=>d.caja(u,y,v,w,h,f,a,t)
 const H=46.8,paso=3.34,h0=H-13*paso
 // La fachada más larga de las fotos mira al hotel. El lado corto mira a la 58.
 c(-.241,(H-.65)*.5,-1.105,19.798,H+.65,11.51,crema)
 c(.995,(H-.784)*.5,5.733,17.374,H+.784,2.196,crema)
 function arco(u,v,s,r,y,h,f,t,cristal=false){
  const n=d.detalle?5:3,k=PI/(2*n)
  for(let j=0;j<n;j++){
   const a=s*k*(j+.5),x=u+r*sin(a),z=v+r*cos(a),w=2*(r+.5*f)*tan(k*.5)+.014
   if(cristal)d.cristalClaro(x,y,z,w,h,f,t,a)
   else c(x,y,z,w,h,f,t,a)
  }
 }
 // Sector curvo acristalado de la izquierda y losas con balcón a la derecha.
 const ui=-7.692,vi=4.637,ud=9.567,vd=4.412
 arco(ui,vi,-1,1.231,(H-.25)*.5,H+.25,1.884,crema)
 c(-9.071,(H-.352)*.5,4.093,2.417,H+.352,1.077,crema)
 c(9.931,(H-.43)*.5,-2.083,.804,H+.43,9.508,estuco)
 function vano(u,y,w,h,t,n=2){
  c(u,y,6.865,w+.15,h+.158,.096,perfil)
  c(u,y,6.932,w,h,.072,t)
  if(d.detalle){
   d.cristalClaro(u,y,6.991,w-.036,h-.04,.038,cielo)
   d.perfiles(u,y,7.045,w-.051,h-.032,.04,n,false,perfil)
   c(u,y-h*.5-.051,6.988,w+.182,.087,.217,blanco)
  }
 }
 for(let j=0;j<13;j++){
  const base=h0+j*paso,centro=base+1.751
  c(.965,base,6.879,17.417,.083,.101,junta)
  c(.958,base+.093,6.882,17.398,.095,.105,blanco)
  c(-10.183,base,-1.08,.113,.086,11.542,junta)
  arco(ui,vi,-1,2.179,base,.097,.119,junta)
  arco(ui,vi,-1,2.193,centro,1.772,.125,perfil)
  arco(ui,vi,-1,2.273,centro,1.596,.084,j%5?agua:humo)
  if(d.detalle){
   c(.997,base+.623,6.861,17.327,.044,.079,junta)
   arco(ui,vi,-1,2.194,base+.624,.046,.087,junta)
   arco(ui,vi,-1,2.346,centro,1.556,.039,cielo,true)
   for(let k=0;k<4;k++){
    const a=-k*PI/6
    c(ui+2.391*sin(a),centro,vi+2.391*cos(a),.078,1.664,.076,perfil,a)
   }
   arco(ui,vi,-1,2.277,centro-.881,.102,.326,blanco)
  }
  vano(-4.499,centro,2.551,1.677,j===8?humo:agua,3)
  vano(-.572,centro+.079,1.894,1.316,j===11?persiana:agua)
  for(const i of [1.989,3.561])vano(i,centro+.473,1.004,.551,j%4?oscuro:humo)
  vano(6.481,centro+.091,1.919,1.343,j===11?persiana:agua)
  if(d.detalle){
   c(-4.486,centro-.48,7.077,2.536,.054,.044,perfil)
   if(j===11)for(let i=0;i<8;i++)c(6.481,centro-.41+i*.148,7.025,1.876,.022,.026,gris)
  }
  // Un antepecho bajo y el canto se curvan con el balcón.
  c(9.736,base+1.307,4.601,.178,2.593,3.213,puerta)
  c(10.624,base-.094,3.506,2.164,.239,1.99,blanco)
  arco(ud,vd,1,1.147,base-.101,.236,1.986,blanco)
  c(10.495,base+1.466,3.979,1.519,2.751,.143,0x726c66)
  c(10.187,base+1.291,4.079,.917,2.365,.119,oscuro)
  arco(ud,vd,1,1.148,base-.253,.076,1.781,0xb2a79a)
  arco(ud,vd,1,2.099,base+.376,.759,.174,crema)
  c(11.681,base+.377,3.503,.163,.762,1.963,crema)
  if(d.detalle){
   arco(ud,vd,1,2.109,base+.783,.078,.204,perfil)
   arco(ud,vd,1,2.118,base+.953,.052,.068,metal)
   c(11.691,base+.954,3.454,.072,.049,2.003,metal)
   for(const a of [.075,.81,1.543])c(ud+2.117*sin(a),base+.848,vd+2.117*cos(a),.036,.226,.036,metal)
   c(10.615,base+1.337,4.153,.066,2.429,.068,gris)
   c(10.436,base+1.241,4.171,.032,.674,.052,perfil)
   c(9.844,base+1.404,4.429,.065,2.163,.073,perfil)
   d.cristalClaro(9.863,base+1.461,4.493,.037,2.234,2.77,cielo)
  }
  // Repeticiones simplificadas en las caras no visibles desde el hotel.
  for(let k=0;k<4;k++){
   const v=-5.123+2.532*k
   c(-10.208,centro,v,.164,1.584,k===3?2.363:1.282,k>1?agua:humo)
   if(d.detalle){
    c(-10.297,centro,v,.05,1.568,.044,perfil)
    c(-10.231,centro-.837,v,.284,.116,k===3?2.5:1.433,blanco)
    d.cristalClaro(-10.3,centro,v,.032,1.523,k===3?2.337:1.229,cielo)
   }
  }
  for(const u of [-7.734,-4.401,.12]){
   c(u,centro,-6.911,2.023,1.561,.156,humo)
   if(d.detalle)d.perfiles(u,centro,-7.012,1.881,1.512,.049,2,false,perfil)
  }
  // Hacia la carrera 59. La vista desde L’Angolo muestra un vano
  // turquesa ancho junto a la curva y el muro liso a su derecha.
  const v=.027,tono=j<2?humo:agua
  c(10.347,base+.031,-2.066,.128,.071,9.397,junta)
  c(10.382,base+.125,-2.053,.146,.106,9.427,blanco)
  c(10.445,centro,v,.389,1.812,3.142,perfil)
  c(10.666,centro,v,.095,1.678,3.039,tono)
  c(10.585,centro-.924,v,.402,.104,3.231,blanco)
  if(d.detalle){
   d.cristalClaro(10.743,centro,v,.039,1.617,2.998,j===7?humo:cielo)
   c(10.781,centro-.232,v,.059,.051,3.017,perfil)
   for(const t of [-1,0,1])c(10.782,centro,v+t*.755,.054,1.677,.055,perfil)
  }
  // Huecos pequeños vistos al volver la esquina. La repetición
  // exacta se estima en las franjas que quedan fuera del encuadre.
  for(const u of [6.458,8.773]){
   c(u,centro+.146,-6.911,1.061,1.137,.153,humo)
   if(d.detalle)c(u,centro+.145,-7.013,.047,1.114,.046,perfil)
  }
 }
 // Remates. La foto recorta la última fila, no permite ubicar cuartos de máquinas.
 c(-.173,H+.071,-1.073,20.122,.141,11.74,blanco)
 c(.954,H+.076,5.753,17.591,.153,2.301,blanco)
 arco(ui,vi,-1,1.221,H+.074,.15,2.109,blanco)
 c(10.532,H+.07,3.506,2.266,.154,2.029,blanco)
 arco(ud,vd,1,1.164,H+.075,.148,2.008,blanco)
 c(-.287,H+.152,-1.097,18.773,.052,10.904,junta)

 // Dos extremos bajos para no prolongar arriba el lateral que muestran las fotos.
 c(13.923,2.974,-.074,6.964,7.673,13.591,estuco)
 c(13.921,6.922,-.074,7.105,.242,13.715,crema)
 c(10.029,3.301,4.719,.798,6.517,3.651,estuco)
 for(const s of [-1,1])for(let k=0;k<3;k++){
  c(11.945+1.87*k,4.657,s*6.831-.074,1.276,.765,.155,oscuro)
 }
 c(-13.797,3.121,-.024,7.372,7.174,13.581,estuco)
 c(-13.829,6.742,-.025,7.533,.235,13.735,blanco)
 for(const s of [-1,1])for(let i=0;i<8;i++){
  c(-13.774+(i-3.5)*.86,4.81,-.028+s*6.785,.464,1.226,.108,piedra)
 }
 c(-17.545,4.635,.145,.216,2.099,12.875,piedra)
 for(let j=0;j<15;j++)c(-17.72,4.605,-5.77+j*.847,.325,2.303,.171,crema)
 c(-17.495,2.228,-3.166,.219,2.735,5.341,metal)
 c(-17.548,2.243,3.121,.209,2.704,5.35,puerta)
 c(-18.324,3.774,-.051,2.078,.258,13.472,crema)
 for(const v of [-6.158,-.099,6.148])c(-17.829,2.286,v,.737,3.126,.408,gris)
 for(const v of [1.289,2.423,4.097,5.193])c(-17.669,2.281,v,.093,2.506,.086,perfil)
 if(d.detalle){
  d.cristalClaro(-17.707,2.247,3.119,.051,2.614,5.325,cielo)
  for(let j=0;j<13;j++)c(-17.656,1.018+j*.201,-3.168,.129,.076,5.102,gris)
  for(const v of [3.036,3.416])c(-17.79,2.052,v,.072,.948,.047,perfil)
  for(const v of [2.134,4.674])c(-18.703,3.593,v,.313,.044,.31,0xffe7ba)
 }
 c(-20.615,.65,-3.121,6.335,.522,5.734,junta)
 c(-20.614,.671,3.168,6.324,.532,5.473,estuco)
 for(const v of [.098,6.151]){
  c(-20.147,1.202,v,4.109,.723,.714,crema)
  for(let j=0;j<5;j++){
   const u=-21.695+j*.781
   d.esfera(u,1.557,v,.429,.343,.321,0x497147)
   if(d.detalle)d.mata(u,1.504,v,.856+.068*cos(j),j,0x547949)
  }
 }
 d.orientar()
}

function vista(vista,nombre,u,h,v,a,b,inclinacion,campo){
 const [x,z]=punto(u,v),[i,j]=punto(a,b)
 return {vista,nombre,origen:[X,Z],ojo:[x,h,z],rumbo:atan2(i-x,z-j),inclinacion,campo}
}
const [x,z]=punto(-29.038,1.285),[a,b]=punto(-17.683,.583)
export const rioBlanca58=[{
 id:'riomar-blanca-58',n:'Torre blanca de la carrera 58',dir:'Carrera 58 entre calles 82 y 84 · Riomar',
 x,z,a:atan2(a-x,z-b),radio:198,elevacion:-.463,ocultar:[[X,Z]],
 dibujar:torre,alturaJuego:46.8,pisosJuego:14,alto:46.978,
 edificio:{x:X,z:Z,h:46.8,nombre:'Torre blanca de la carrera 58',ancho:14.47,encuadre:.47},
 fuente:'https://www.hotelamericangolf.com/templates/cadenas/smartnew/images/fotos_hotels/SYN1379/photos/slide.jpg',
 alcance:'Lateral alto probable detrás de American Golf, con dos ángulos de la calle 82 y una vista desde L’Angolo. Niveles, parte baja, ingreso y cubierta por verificar. Placa y nombre reales desconocidos.',
 perspectivas:[
  vista('calle82','Esquinas sobre el hotel',14.208,1.239,66.15,2.741,6.894,-.582,30),
  vista('balcones','Balcones de la derecha',8.704,1.276,65.88,8.192,6.512,-.592,30),
  vista('curva','Ventana curva y paños turquesa',-15.773,36.162,20.721,-5.321,6.921,-.084,44),
  vista('patio82','Ventanal hacia L’Angolo',45.973,9.631,-0.867,10.781,.027,-.06,36),
  vista('lateral','Bandas de ventanas altas',-.544,35.215,25.173,1.143,6.912,-.063,53)
 ]
}]
