// Viviendas entre la parte posterior de Marymount y el predio Wynwood.
// La vista sobre la 59B acredita las cubiertas. Los pórticos y el
// reparto de vanos son provisionales. Ver norte/rioPatios59B.md.
const {sin,cos,atan2,hypot,PI}=Math
const cal=0xefede3,hueso=0xdbd8cd,gris=0xa7a69e,carbon=0x424941,
 verde=0x506c38,cafe=0x7a4d35,cedro=0xa16a44,piedra=0xc5b69d
function solar(x,z,a){
 return {x,z,a,p:(u,v)=>[x+u*cos(a)+v*sin(a),z-u*sin(a)+v*cos(a)]}
}
const ala=solar(-1456.7,-1302,2.742),losa=solar(-1438.5,-1297.2,2.742),
 quiebre=solar(-1420.1,-1287,2.742)
// La última casa gira unos 26° respecto a la acera.
const giro=solar(quiebre.x,quiebre.z,3.2)

function taller(d,o){
 const c=(x,y,z,w,h,l,t,a=0)=>d.caja(x,y,z,w,h,l,a,t)
 const poner=plano=>{o=plano;d.orientar(o.x,o.z,o.a)}
 poner(o)
 function ventana(x,y,z,w,r=0){
  d.planta('rio-59b-ventana',x,y,z,r,w,b=>{
   b(0,0,0,1,1.516,.097,carbon)
   b(0,0,.058,.956,1.408,.039,0x4b6268)
   b(0,-.796,.056,1.063,.109,.223,hueso)
   if(!d.detalle)return
   for(let j=-1;j<=1;j++)b(j*.31,.006,.085,.294,1.376,.024,
    [0x546871,0x3d565f,0x617473][j+1])
   for(let j=0;j<=3;j++)b((j-1.5)*.318,0,.124,.019,1.431,.047,gris)
   for(const s of [-1,1])b(0,s*.711,.126,.977,.037,.054,gris)
   b(0,.34,.123,.955,.027,.047,gris)
  })
 }
 function puerta(x,y,z,w,t){
  c(x,y+1.178,z,w+.153,2.354,.102,carbon)
  c(x,y+1.144,z+.044,w,2.284,.087,t)
  if(d.detalle){
   for(let j=0;j<14;j++)c(x+w*((j+.5)/14-.5),y+1.145,z+.097,w/15,2.218,.035,j%3?t:0x8f5d40)
   for(const h of [.643,1.522])c(x+w*.321,y+h,z+.142,.027,.036,.101,gris)
   c(x+w*.321,y+1.084,z+.191,.034,.927,.044,cal)
   c(x,y+2.444,z+.117,.458,.072,.284,0xffedbc)
  }
 }
 // La pendiente longitudinal varía entre las tres entradas. Peldaños y
 // andenes bajan hacia la calle y quedan antes del borde de la calzada.
 function paso(x,z,h,u,v,b,w,n,t){
  for(let j=0;j<n;j++){
   const f=j/(n-1),y=h+(b-h)*f,r=x+(u-x)*f
   c(r,y-.367,z+(v-z)*f,w,.734,(v-z)/(n-1)+.021,t)
   if(d.detalle)c(r,y+.006,z+(v-z)*(j+.467)/(n-1),w+.042,.042,.105,hueso)
  }
 }
 function seto(x,y,z,w,l){
  const n=Math.ceil(w/.67)
  c(x,y-.319,z,w,.641,l,piedra)
  c(x,y,z,w+.084,.082,l+.078,hueso)
  c(x,y+.046,z,w-.099,.053,l-.116,0x49392c)
  for(let j=0;j<n;j++){
   const u=x+w*((j+.5)/n-.5),v=z+.126*sin(j*3.527)
   d.esfera(u,y+.334,v,.385,.39+.064*cos(j),.325,j%2?verde:0x3c6133)
   if(!d.detalle)continue
   for(let i=0;i<4;i++)d.mata(u,y+.144,v,.766+.173*sin(j*1.725+i),
    i*2.4+j*1.3,[0x62823e,0x7f9245,0x395727,0x4b7139][i])
  }
 }
 function cubierta(x,z,y,w,l,franja){
  c(x,y-.079,z,w,.158,l,gris)
  if(!d.detalle)return
  const n=Math.round(w/.98)
  for(let j=0;j<n;j++){
   const u=x+w*((j+.5)/n-.5)
   c(u,y+.011,z,w/n-.023,.032,l-.073,
    franja?[0x8e8f8e,0x999793,0x989999,0x8b8e8f][j%4]:[0x767573,0x84837f,0x787a79,0x798081][j%4])
   for(let i=-1;i<=1;i++)c(u,y+.027,z+l*(i*.324+.024*sin(j*6.731)),w/n-.065,.012,.038,gris)
  }
 }
 function fin(...arboles){
  d.orientar()
  // Cada alcorque sigue la cota del terreno, incluso al pie de la pendiente.
  for(const [x,z,h] of arboles){
   const [u,v]=o.p(x,z)
   d.arbol(u,v,h,'copa')
   d.esfera(u,.094,v,.926,.414,.926,verde)
   if(!d.detalle)continue
   for(let j=0;j<15;j++){
    const a=j*2.397+h,r=.665+.24*sin(j*2.061+h)
    d.mata(u+r*sin(a),.043,v+r*cos(a),.574+.278*sin(j*4.66+h),a,
     [0x4b6528,0x668344,0x5e7934,0x628754][j%4])
   }
  }
 }
 return {c,poner,ventana,puerta,paso,seto,cubierta,fin}
}

function tejadoPosterior(d){
 const {c,ventana,puerta,paso,seto,cubierta,fin}=taller(d,ala)
 // Planta en T con faldón gris y el testero blanco que asoma a través
 // de las copas. El plano más claro por delante enlaza las dos alas.
 c(-.034,2.074,1.336,13.801,5.809,15.242,0xe4dece)
 c(-.18,2.032,-8.861,9.692,5.681,5.489,cal)
 c(-.178,4.901,-3.923,9.844,.318,15.843,cal)
 d.tejado(-.178,5.056,-3.923,9.894,.931,15.872,0x767778)
 for(const s of [-1,1]){
  const x=-.052+s*5.932
  cubierta(x,-1.019,4.982,2.181,10.623,false)
  c(-.045+s*6.888,5.066,-1.041,.137,.231,10.619,hueso)
  for(const z of [-3.892,.137,4.866])ventana(-.034+s*6.924,2.209,z,2.176,s*PI/2)
 }
 cubierta(-.034,5.743,5.076,13.943,3.287,true)
 for(const x of [-3.376,-.167,3.181])ventana(x,2.431,-11.634,2.038,PI)
 // Los aleros quedan por delante de la crujía central.
 c(-.039,4.783,9.426,13.849,.306,4.662,hueso)
 c(-.039,4.917,11.701,13.881,.514,.192,cal)
 cubierta(-.041,9.429,4.961,13.568,4.429,true)
 c(-.042,.009,10.297,13.843,.727,2.79,piedra)
 c(-.042,.376,10.321,13.88,.055,2.814,cal)
 for(const x of [-6.712,-2.031,2.117,6.622]){
  c(x,2.484,11.374,.387,4.337,.517,cal)
  c(x,.587,11.374,.526,.493,.638,piedra)
 }
 for(const x of [-4.156,4.232]){
  ventana(x,1.968,9.003,3.181)
  seto(x,.389,12.215,3.871,.873)
 }
 puerta(-.075,.411,9.017,1.779,cafe)
 for(let i=-1;i<=1;i++)ventana(i*4.158,3.783,9.019,2.82)
 paso(-.013,12.063,.281,-.008,15.813,-.592,3.784,7,piedra)
 paso(-.008,16.769,-.618,-.008,25.112,-.992,2.721,7,0xacaaa2)
 seto(2.109,-.377,19.184,.809,1.607)
 fin([-5.321,18.88,8.765],[5.677,15.866,7.388],[-4.746,23.327,8.266])
}

function cubiertaClara(d){
 const {c,ventana,puerta,paso,seto,cubierta,fin}=taller(d,losa)
 // Apéndice rectangular del costado y banda blanca transversal del
 // borde de la cubierta. El lado de la 59B queda detrás de los árboles.
 c(-1.231,2.26,-1.231,15.793,6.22,17.281,hueso)
 c(7.887,1.596,2.702,2.46,4.471,5.94,cal)
 cubierta(7.917,2.701,3.897,2.477,5.964,true)
 c(-1.235,5.332,.004,15.812,.292,19.825,cal)
 cubierta(-1.234,-.018,5.519,15.736,19.714,true)
 c(-8.398,5.653,.023,1.477,.247,19.891,cal)
 for(const z of [-9.832,9.829])c(-1.247,5.692,z,15.852,.394,.179,hueso)
 c(6.558,5.717,0,.147,.421,19.701,hueso)
 for(const [x,z] of [[-4.976,-4.975],[.534,3.829],[4.834,-6.093]]){
  c(x,5.689,z,.82,.316,.971,gris)
  c(x,5.891,z,.91,.166,1.081,0xbbbbb3)
 }
 for(const x of [-6.823,-2.382,2.553])ventana(x,2.333,-9.905,2.063,PI)
 for(const z of [-6.791,-2.961,3.669]){
  ventana(-9.156,2.64,z,2.287,-PI/2)
  if(z<0)ventana(6.691,2.349,z,1.916,PI/2)
 }
 c(-4.479,2.221,8.587,9.238,6.048,2.534,cal)
 ventana(-6.711,1.941,9.899,3.078)
 ventana(-2.958,1.941,9.899,3.109)
 if(d.detalle)for(let j=0;j<16;j++){
  const x=-8.494+j*.489
  c(x,4.24,9.923,.264,.829,.207,0x807c6e)
  c(x,4.24,10.043,.337,.869,.112,0x9c8061,.408)
 }
 c(4.712,1.147,8.63,3.751,3.916,2.563,0xc3b59a)
 c(4.713,3.229,8.916,3.893,.254,3.151,cal)
 ventana(4.682,1.717,9.949,2.567)
 c(6.323,4.264,9.214,.557,1.907,.701,hueso)
 puerta(1.437,.365,7.449,1.734,cedro)
 ventana(3.277,4.197,7.461,4.366)
 c(1.464,-.056,8.675,2.811,.817,2.684,piedra)
 paso(1.437,10.262,.261,1.438,13.952,-.386,2.829,8,piedra)
 paso(1.438,14.749,-.418,1.438,22.91,-.739,2.473,8,0xb8aea0)
 seto(-4.617,.029,10.378,8.381,.895)
 seto(4.829,.021,10.716,3.583,1.133)
 fin([-6.653,16.211,9.243],[5.525,20.985,8.255],[-4.596,20.171,7.923])
}

// Quiebros del lote 84-157 en un marco local orientado a su pórtico.
// El chaflán trasero y la punta hacia la calle precisan lados oblicuos.
// Cada tramo se remata por separado para preservar la silueta desde arriba.
const paredes=[[8.23,1.38],[8.29,-1.32],[10.89,-1.17],[11.1,-6.56],[8.6,-6.61],
 [3.22,-13.94],[-5.41,-13.74],[-10.03,-8.3],[-11.01,3.26],[-3.39,3.21],
 [-2.62,13.97],[3.6,13.83]]
function casaOblicua(d){
 const {c,poner,ventana,puerta,paso,seto,fin}=taller(d,giro)
 // Una sola geometría reúne la losa y el fondo de la cubierta irregular.
 // Los últimos dos metros quedan sobre los pilares del portal.
 d.planta('rio-59b-oblicua',0,0,0,0,1,b=>{
  const n=80,dz=(13.97+13.94)/n
  for(let i=0;i<n;i++){
   const z=-13.94+dz*(i+.5),cruces=[]
   for(let j=0;j<paredes.length;j++){
    const [x,v]=paredes[j],[u,w]=paredes[(j+1)%paredes.length]
    if((v<=z)!==(w<=z))cruces.push(x+(u-x)*(z-v)/(w-v))
   }
   cruces.sort((x,y)=>x-y)
   for(let j=0;j<cruces.length;j+=2){
    const x=(cruces[j]+cruces[j+1])*.5,w=cruces[j+1]-cruces[j]
    b(x,5.971,z,w,.211,dz+.002,0x868789)
    b(x,-.249,z,w,.818,dz+.002,0xb0a592)
   }
  }
 })
 for(let i=0;i<paredes.length;i++){
  const [x,z]=paredes[i],[u,v]=paredes[(i+1)%paredes.length]
  const a=atan2(z-v,u-x),w=hypot(u-x,v-z),m=(x+u)*.5,l=(z+v)*.5
  const tramo=(y,h,f,t)=>c(m,y,l,w+.135,h,f,t,a)
  tramo(6.057,.363,.261,cal)
  if(i===10)continue
  tramo(2.642,6.658,.29,i===5||i===9?hueso:0xe7e5df)
  if(![2,4,5,6,7,8,9,11].includes(i))continue
  const n=Math.max(1,Math.floor(w/3.611))
  for(let j=0;j<n;j++){
   const k=(j+.5)/n-.5
   for(let t=0;t<2;t++){
    if(i===9&&j===n-1&&!t)continue
    ventana(m+k*(u-x)+sin(a)*.193,1.817+2.759*t,l+k*(v-z)+cos(a)*.193,
      Math.min(2.144,w/n-.864),a)
   }
  }
 }
 // Cerramiento alto retranqueado y corredor inferior abierto.
 c(.424,4.496,12.953,6.913,2.966,.338,cal)
 c(.555,3.109,12.466,6.703,.242,2.997,hueso)
 ventana(.463,4.612,13.148,4.416)
 c(.445,1.507,10.841,6.941,3.209,.278,piedra)
 puerta(.688,.182,11.029,1.707,cafe)
 for(const x of [-2.253,3.199]){
  c(x,1.558,13.546,.374,3.016,.526,cal)
  c(x,1.801,11.024,.743,2.267,.097,carbon)
 }
 c(-.82,6.101,-5.012,4.961,.143,5.592,0x727573)
 c(4.155,6.11,-1.513,1.636,.134,1.684,hueso)
 seto(-6.879,.206,3.777,5.489,.947)
 paso(.663,14.031,.087,1.019,16.92,-.267,3.842,5,piedra)
 poner(quiebre)
 c(8.217,-.646,14.878,2.786,.724,1.651,piedra)
 paso(8.196,15.278,-.302,5.642,24.226,-.463,2.581,13,0xb1a899)
 seto(-2.295,-.074,11.983,4.426,1.186)
 fin([-8.714,12.348,7.951],[-4.556,19.316,8.443],[.134,22.776,7.763],[-11.243,-11.896,6.427])
}

function visita(o,id,n,placa,pisos,h,w,dibujar,camara,alcance){
 const [u,v,i,j]=camara,[x,z]=o.p(u,v),[m,l]=o.p(i,j)
 const [a,b]=o.p(18.74,21.13)
 return {id,n,dir:'Carrera 59B, cerca del #84-'+placa+' · Riomar',x,z,a:atan2(m-x,z-l),elevacion:-.135,radio:129,
  edificio:{x:o.x,z:o.z,h,ancho:w,encuadre:.547,nombre:n},
  pisosJuego:pisos,alturaJuego:h,ocultar:[[o.x,o.z]],dibujar,
  fuente:'https://arquitecturayconcreto.com/proyectos/caribe/lunique-apartamentos/',alcance,
  perspectivas:[{vista:'cubierta',nombre:'Vista de la cubierta',origen:[o.x,o.z],ojo:[a,27.014,b],
   rumbo:atan2(o.x-a,b-o.z),inclinacion:.681,campo:51}]}
}

export const rioPatios59B=[
 visita(ala,'riomar-59b-201','Casa del tejado posterior',201,0,6,14.028,tejadoPosterior,
  [-1.153,26.99,-.162,9.023],'Ala gris al fondo y borde claro en foto aérea. Dirección por proximidad. Frente y altura pendientes.'),
 visita(losa,'riomar-59b-185','Casa de la cubierta clara',185,0,6,18.351,cubiertaClara,
  [.818,24.057,1.429,7.463],'Azotea gris, franja blanca y saliente lateral. Dirección cercana. Sin foto frontal ni altura confirmada.'),
 visita(quiebre,'riomar-59b-157','Casa de la planta en ángulo',157,2,6.24,22.071,casaOblicua,
  [5.527,25.76,5.328,10.118],'Costado claro, parte del techo y quiebros de planta. Dos pisos de mapa. Placa, frente y acabados pendientes.')
]

// El centro de la segunda azotea permite encuadrar las tres casas
// en el mismo orden de la foto, sobre el ala posterior de Marymount.
rioPatios59B[1].perspectivas.push({
 vista:'manzana',nombre:'Entre Marymount y Wynwood',origen:[losa.x,losa.z],
 ojo:[-1497.68,32.44,-1314.44],rumbo:atan2(losa.x+1497.68,-1314.44-losa.z),inclinacion:.414,campo:34
})
