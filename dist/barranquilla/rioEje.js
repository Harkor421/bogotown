// Calle 94, de la carrera 51B al frente del patinódromo.
// La comparación de fotos y de placas está en norte/rioEje.md.
const {sin,cos,PI}=Math
const cal=0xf5f3ed,nieve=0xf8f8f6,marfil=0xe8e5da,pizarra=0x444249,
      plata=0xb9bfbe,grafito=0x323136,vidrio=0x3e5259,arena=0xcabeaf

function detalle(d){
 const c=(x,y,z,w,h,f,t,a=0)=>d.caja(x,y,z,w,h,f,a,t)
 function ventana(x,y,z,w,h,n,tono=vidrio,perfil=plata){
  c(x,y,z,w,h,.082,tono)
  if(!d.detalle)return
  for(let k=0;k<=n;k++)c(x+w*(k/n-.5),y,z+.058,.046,h,.049,perfil)
  for(const s of [-1,1])c(x,y+s*h/2,z+.06,w+.056,.051,.053,perfil)
 }
 function seto(x,y,z,w,t){
  const n=Math.ceil(w*(d.detalle?4:1.22))
  for(let i=0;i<n;i++){
   d.esfera(x+w*((i+.5)/n-.5),y+.047*cos(i*2.17),z+.039*sin(i*4.06),.74*w/n,.153+.056*sin(i),.285,i%3?t:0x73893f)
  }
 }
 function arboles(x,z,a,lista){
  d.orientar()
  for(const [u,v,h,tipo='palma'] of lista)d.arbol(x+cos(a)*u+sin(a)*v,z-sin(a)*u+cos(a)*v,h,tipo)
 }
 return {c,ventana,seto,arboles}
}

function med(d){
 d.orientar(-2699.5,-1118.1,-2.12405)
 const {c,ventana,seto,arboles}=detalle(d)
 const blanco=0xf0f2ef,granito=0x999e9e,negro=0x272529
 // La segunda planta escala sobre una terraza baja en el extremo derecho.
 c(-.976,2.637,-.64,9.649,7.206,14.441,blanco)
 c(4.795,1.647,-.394,2.031,4.932,14.738,cal)
 c(-.963,6.237,-.636,9.728,.102,14.56,nieve)
 c(1.992,5.231,6.788,3.699,2.006,.58,blanco)
 c(-4.463,5.067,6.901,2.514,2.324,.847,blanco)
 ventana(2.954,5.339,7.107,1.596,.575,2,grafito,pizarra)
 ventana(-4.475,5.348,7.366,2.292,.576,2,grafito,pizarra)
 // El vano de la puerta deja ver el interior desde la calle.
 c(-4.627,1.066,7.151,2.189,3.549,1.269,cal)
 c(-1.074,1.177,7.233,.333,3.525,1.321,cal)
 c(-2.306,2.801,7.53,2.641,.286,1.895,nieve)
 c(-2.322,.139,7.34,2.424,.281,1.581,marfil)
 ventana(-2.694,1.52,6.641,1.552,2.219,2,0x5b6d70,grafito)
 c(-1.858,1.327,7.026,.076,2.449,.956,vidrio)
 for(const x of [-3.483,-1.278])c(x,1.543,7.714,.108,2.331,.119,grafito)
 c(-2.391,2.643,7.716,2.245,.093,.122,grafito)
 // El paño oscuro de la foto de Carnaval tiene después un cierre blanco.
 c(2.431,1.18,7.177,6.701,3.496,1.192,nieve)
 c(4.853,1.376,7.824,1.157,2.152,.132,marfil)
 c(2.438,2.878,7.847,6.764,.358,.291,pizarra)
 for(const x of [-.864,5.722])c(x,1.529,7.876,.234,2.831,.27,granito)
 if(d.detalle){
  for(let k=0;k<23;k++)c(4.849,.369+.091*k,7.897,1.132,.012,.014,0xc1c4c0)
  for(const y of [.738,1.286,1.832,2.389]){
   c(-.863,y,8.018,.227,.013,.015,0x757975)
   c(5.724,y,8.018,.227,.013,.015,0x757975)
  }
  // Vestíbulo blanco, consola, panel de recepción y asiento de esquina.
  c(-1.523,1.453,6.644,.564,2.314,.083,marfil)
  c(-1.429,2.098,6.713,.376,.237,.075,grafito)
  c(-1.513,.756,6.909,.572,.877,.422,nieve)
  c(-1.528,1.227,6.916,.627,.076,.503,negro)
  d.esfera(-1.787,.784,6.924,.198,.397,.209,nieve)
  c(-3.114,.565,7.07,.652,.481,.62,marfil)
  c(-3.119,.894,6.805,.639,.628,.131,arena)
  for(const x of [-2.868,-2.727])c(x,1.419,6.751,.022,.402,.039,plata)
  for(const y of [4.465,5.035,5.705])c(1.981,y,7.086,3.667,.015,.018,0xb9bcba)
  for(const y of [4.465,5.035,5.705])c(-4.489,y,7.336,2.471,.015,.018,0xb9bcba)
 }
 // Tambor convexo sobre el acceso con una banda clara y otra de granito.
 function curva(y,h,r,t){
  const n=d.detalle?21:9
  for(let k=0;k<n;k++){
   const a=PI*((k+.5)/n-.5)
   c(-2.251+sin(a)*r,y,7.249+cos(a)*r,2*r*Math.tan(PI/(2*n))+.02,h,.137,t,a)
  }
 }
 c(-2.216,4.472,7.034,2.256,3.489,.961,blanco)
 curva(4.525,3.342,1.174,blanco)
 curva(3.087,.442,1.196,granito)
 curva(6.186,.126,1.216,nieve)
 d.tronco(-2.251,6.151,7.249,1.182,1.182,.156,marfil)
 c(-.491,4.493,7.478,1.416,3.416,1.819,granito)
 c(-1.133,4.53,7.455,.423,3.354,1.224,granito)
 if(d.detalle){
  for(let j=0;j<6;j++)for(let k=0;k<3;k++){
   c(-.956+k*.463,3.102+j*.549,8.404,.452,.533,.036,[0xb4b6b3,0xaeb1ac,0xa6a9a6][(k+2*j)%3])
  }
 }
 c(2.919,3.353,7.603,5.813,.675,1.301,negro)
 c(2.908,3.991,7.593,5.827,.606,1.319,cal)
 c(2.947,4.295,7.56,5.807,.077,1.484,nieve)
 function marca(g){
  g.fillStyle='#272529';g.fillRect(0,0,1024,128)
  g.fillStyle='#f8f7ee';g.textAlign='left';g.font='bold 104px sans-serif';g.fillText('MED',29,102,244)
  g.font='bold 105px serif';g.fillText('SUITES 94',302,103,694)
 }
 d.panel(2.884,3.352,8.269,0,5.214,.607,'med-suites-94',marca)
 d.panel(2.88,3.994,8.271,0,4.833,.54,'med-calle-94',g=>{
  g.fillStyle='#444347';g.font='bold 105px sans-serif';g.textAlign='center';g.fillText('Calle 94 # 51b-76',512,103,972)
 })
 // El muro vegetal forma un lateral perpendicular al letrero de la fachada.
 c(-5.856,1.193,11.191,.279,3.526,6.651,0x34552f)
 c(-5.806,2.728,11.211,.407,.722,6.721,negro)
 c(-5.767,.267,11.149,.361,.459,6.724,arena)
 d.panel(-5.583,2.748,11.277,PI/2,5.829,.654,'med-suites-94',marca)
 if(d.detalle){
  for(let j=0;j<8;j++)for(let k=0;k<27;k++){
   const z=8.106+.235*k
   d.esfera(-5.667+.023*sin(k+2*j),.591+j*.237,z,.104,.172,.198,
    [0x537f31,0x62923d,0x3d672c,0x78943f][(j*7+k*23+Math.floor(sin(3.6*j+1.93*k)*2)+8)%4])
  }
  d.adoquin(.139,12.643,11.148,8.475,0x909da3)
  for(let j=0;j<5;j++)d.adoquin(-5.306+j*2.704,12.633,.078,8.331,0xe2c774)
  d.adoquin(2.361,8.097,6.727,.673,0x5b5450)
  d.adoquin(-2.428,8.378,2.622,.544,arena)
 }
 seto(5.288,.525,9.102,1.159,0x689241)
 arboles(-2699.5,-1118.1,-2.12405,[[-6.802,15.333,8.519,'arbol'],[5.005,9.161,2.166]])
}

function patinodromo(d){
 d.orientar(-2371.3,-1552.2,-2.297876)
 const {c,ventana,seto,arboles}=detalle(d)
 const blanco=0xf0efea,bronce=0x897d67,madera=0x705249
 // Una sola huella recoge dos frentes. Se reserva el más ancho al 55-40.
 c(-3.472,2.75,-.786,9.427,7.38,10.742,blanco)
 c(-3.459,6.432,-.791,9.562,.108,10.881,nieve)
 c(-4.941,1.191,5.056,6.383,3.548,.948,cal)
 c(-.273,1.204,4.927,2.994,3.506,.716,cal)
 c(-4.944,1.417,5.576,5.881,2.475,.124,nieve)
 c(-4.94,.981,5.655,5.779,1.561,.054,madera)
 c(-1.14,1.493,5.358,1.048,2.511,.171,0x4d3330)
 ventana(.301,1.594,5.338,1.548,2.193,3)
 if(d.detalle){
  for(let k=0;k<6;k++){
   const x=-7.346+k*.958
   c(x,2.174,5.664,.872,.512,.053,0xd8d7d1)
   c(x,2.174,5.698,.774,.433,.043,nieve)
   c(x,.978,5.696,.904,1.389,.037,k%2?0x72544a:0x795a4f)
  }
  for(let k=0;k<16;k++)c(-4.938,.278+k*.093,5.722,5.749,.014,.021,0x5c4338)
  c(-1.407,1.548,5.461,.039,.582,.052,plata)
  for(const y of [1.333,2.183])c(.308,y,5.393,1.558,.049,.041,marfil)
 }
 // Placa centrada sobre la jamba derecha, baranda de cuatro travesaños.
 c(-4.754,2.955,5.417,6.784,.514,1.703,cal)
 c(-2.828,2.88,6.28,.564,.173,.021,cal)
 d.panel(-2.828,2.88,6.297,0,.535,.147,'placa-94-55-40',g=>{
  g.fillStyle='#3c3b36';g.font='bold 119px sans-serif';g.textAlign='center';g.fillText('55 40',512,104,936)
 })
 ventana(-4.431,4.33,4.666,3.825,2.316,3,vidrio)
 c(-7.52,4.411,4.624,1.211,2.524,.128,0x513d36)
 c(-8.046,4.64,5.01,.166,3.443,1.212,nieve)
 c(-4.34,3.122,5.906,5.083,.317,2.47,nieve)
 c(-4.345,6.008,5.953,5.159,.531,2.763,nieve)
 for(const x of [-6.788,-5.201,-3.606,-1.965])d.tronco(x,3.743,7.038,.034,.034,1.013,plata)
 for(const y of [3.421,3.664,3.91,4.203]){
  const r=y===4.203?.04:.017
  d.viga(-6.789,y,7.059,-1.914,y,7.059,r,plata)
  d.viga(-6.789,y,7.059,-6.789,y,4.659,r,plata)
 }
 // Módulo gris de placas cuadradas y paño estrecho con persianas de vidrio.
 c(-1.214,4.774,5.53,2.477,3.697,1.851,pizarra)
 c(.761,4.575,5.123,.908,3.225,1.131,cal)
 ventana(.757,4.638,5.734,.789,2.333,1)
 if(d.detalle){
  for(let j=0;j<6;j++)for(let k=0;k<4;k++){
   c(-2.141+k*.617,3.242+j*.612,6.472,.604,.599,.049,[0x55545c,0x51515b,0x575861][(k+2*j)%3])
  }
  for(let j=0;j<7;j++)c(.762,3.681+j*.319,5.818,.773,.043,.151,plata)
  c(-1.205,6.426,6.554,.302,.197,.136,grafito)
  c(-1.207,6.426,6.641,.251,.139,.056,0xdfdcc8)
  for(const x of [-5.948,-3.771])d.tronco(x,5.731,6.743,.083,.083,.035,marfil)
 }
 // Patio en damero y zócalo blanco de la jardinera del acceso a pie.
 for(let j=0;j<3;j++)for(let k=0;k<3;k++){
  const x=-6.941+k*2.034,z=7.228+j*2.482
  d.adoquin(x,z,1.901,2.346,0xb1aba1)
  d.adoquin(x+.999,z,.127,2.471,0xe2d7c6)
  d.adoquin(x,z+1.222,1.905,.116,0xe6dcc9)
 }
 d.adoquin(-1.046,10.019,1.492,8.639,arena)
 c(.542,.175,8.234,1.51,.715,4.068,nieve)
 c(.528,.536,8.233,1.39,.057,3.92,0x625048)
 seto(.457,.692,9.691,1.22,0x873c4c)
 seto(.449,.815,8.211,1.293,0x4e7035)
 // Reja corrediza color bronce, vano peatonal y paño fijo más estrecho.
 function reja(x,w,n){
  for(const y of [.273,2.197])c(x,y,14.297,w,.094,.094,bronce)
  for(let k=0;k<=n;k++){
   const u=x+w*(k/n-.5)
   c(u,1.239,14.289,k===0||k===n?.087:.044,2.014,.069,bronce)
   if(d.detalle)d.tronco(u,2.336,14.29,.037,.007,.197,bronce)
  }
 }
 reja(-4.936,6.196,21)
 reja(-1.079,1.284,5)
 reja(.469,1.603,6)
 c(-1.058,1.162,14.334,1.188,.108,.067,bronce)
 c(-4.931,2.381,14.308,6.347,.168,.139,bronce)
 c(-8.211,.605,10.042,.155,1.912,8.678,0x975347)
 // La vivienda contigua sólo aparece en el lateral de la vista general.
 // Los huecos no identificables quedan en sombra tras el antepecho calado.
 const vecino=0xe6e6d9
 c(4.963,2.553,-.354,7.349,6.646,11.151,vecino)
 c(4.977,4.519,5.261,7.236,1.834,.162,0x31383b)
 c(4.957,3.301,5.814,7.275,.649,1.369,cal)
 c(4.957,5.927,5.319,7.474,.145,2.46,0x728476)
 for(const x of [1.415,4.974,8.547])c(x,4.758,6.264,.196,2.227,.222,nieve)
 for(const x of [3.227,6.722]){
  ventana(x,4.596,5.393,2.82,1.606,3,0x43524c,cal)
  ventana(x,1.691,5.267,2.883,2.341,3,0x404740,cal)
 }
 c(5.026,.14,14.181,7.432,1.031,.243,marfil)
 c(5.021,1.742,14.174,7.396,.191,.289,cal)
 if(d.detalle){
  for(let j=0;j<3;j++){
   c(5.025,.856+j*.348,14.195,7.348,.074,.231,nieve)
   for(let k=0;k<14;k++)d.esfera(1.536+k*.531,.707+j*.348,14.198,.125,.183,.115,cal)
  }
  for(let j=0;j<28;j++)c(1.464+j*.26,6.029,5.329,.056,.074,2.442,0x596759)
 }
 arboles(-2371.3,-1552.2,-2.297876,[[-7.591,15.266,7.939],[.55,7.523,4.93],[1.562,15.972,5.561],[2.283,15.499,4.892]])
}

export const rioEje=[
 {id:'riomar-med-94',alturaJuego:6.24,pisosJuego:2,n:'Hotel Med Suites 94',dir:'Calle 94 #51B-76 · Altos de Riomar',
  x:-2717.729,z:-1129.358,a:2.12405,elevacion:-.134,radio:109,
  ocultar:[[-2699.5,-1118.1]],dibujar:med,alcance:'Entrada curva, letras de la calle 94, paramento blanco y muro vegetal',
  edificio:{x:-2699.5,z:-1118.1,h:6.24,ancho:11.877,encuadre:.524,nombre:'Hotel Med Suites 94'},
  fuente:'https://hotelesmed.com/hote_med_suites_94'},
 {id:'riomar-casa-55-40',alturaJuego:6.44,pisosJuego:2,n:'Casa del patinódromo',dir:'Calle 94 #55-40 · Altos de Riomar',
  x:-2389.412,z:-1568.314,a:2.297876,elevacion:-.088,radio:111,
  ocultar:[[-2371.3,-1552.2]],dibujar:patinodromo,alcance:'Balcón, placa 55-40, reja, patio y parte del frente contiguo',
  edificio:{x:-2371.3,z:-1552.2,h:6.44,ancho:17.217,encuadre:.527,nombre:'Casa del patinódromo'},
  fuente:'https://co.inmuebles.eu.org/propiedad/1738038-casa-en-venta-en-riomar-barranquilla'}
]
