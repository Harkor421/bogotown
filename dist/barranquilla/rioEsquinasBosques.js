// Extremos de la manzana de Amaría. Las alturas se estiman sobre la
// panorámica del patinódromo. En rioEsquinasBosques.md constan los límites.
const {atan2,sin,cos,hypot,PI}=Math
const marfil=0xefece4,grano=0xb8aea1,crema=0xd2be9f,arcilla=0xa57a5f,
      grafito=0x413f3d,acero=0xaea89e,gris=0x867e74,papel=0xe6e6df
const edificios=[
 [[-2483.9,-1444],2.775,0xd6c4a9,4,[
  [5.79,3.51],[10.64,3.51],[10.64,-4.91],[5.60,-4.91],[5.60,-6.55],[.34,-6.55],
  [.34,-7.29],[-3.33,-7.29],[-3.33,-11.97],[-10.76,-11.97],[-10.76,11.9],[5.79,11.9]
 ]],
 [[-2515.8,-1410.8],-2.237,0xebe9df,4,[
  [-10.07,-1.54],[-8.67,-1.54],[-8.67,4.07],[-10.12,4.07],[-10.12,8.97],
  [10.1,8.97],[10.1,.195],[5.11,.195],[5.11,2.58],[-.55,2.58],[-.55,-3.51],
  [4.86,-3.51],[4.86,-8.98],[-10.07,-8.98]
 ]]
]
function dibujar(d,k){
 const [o,a,color,pisos,p]=edificios[k],h=3.12*pisos
 d.orientar(...o,a)
 const c=(x,y,z,w,b,f,t,g=0)=>d.caja(x,y,z,w,b,f,g,t)
 const volumen=(l,r,b,e)=>c((r+l)*.5,h*.5-.742,(e+b)*.5,r-l,h+1.484,e-b,color)
 // Las medianeras de ambas esquinas tienen retranqueos diferentes.
 if(!k){
  volumen(-10.76,-3.33,-11.97,11.9)
  volumen(-3.33,.34,-7.29,11.9)
  volumen(.34,5.6,-6.55,11.9)
  volumen(5.6,5.79,-4.91,11.9)
  volumen(5.79,10.64,-4.91,3.51)
 }else{
  volumen(-10.12,10.1,4.07,8.97)
  volumen(-8.67,-.55,-1.54,4.07)
  volumen(-10.07,-.55,-8.98,-1.54)
  volumen(-.55,5.11,2.58,4.07)
  volumen(5.11,10.1,.195,4.07)
  volumen(-.55,4.86,-8.98,-3.51)
 }
 for(let j=0;j<p.length;j++){
  const [x,z]=p[j],[u,v]=p[(j+1)%p.length],g=atan2(z-v,u-x)
  const w=hypot(u-x,v-z),s=(u+x)*.5,t=(z+v)*.5
  c(s,h+.117,t,w+.08,.376,.16,marfil,g)
  c(s,-.478,t,w+.018,1.664,.103,k?gris:grano,g)
  if(d.detalle){
   c(s,h+.337,t,w+.143,.068,.216,grano,g)
   c(s,.359,t,w+.113,.074,.132,k?grano:crema,g)
  }
 }
 function lado(x,z,g=0){
  const m=cos(g),s=sin(g)
  const b=(u,y,v,w,l,f,t)=>c(x+m*u+s*v,y,z-s*u+m*v,w,l,f,t,g)
  function ventana(u,y,w,l,i,partes=Math.ceil(w/1.24)){
   const vidrio=[0x3d4749,0x3b3d3e,0x585452,0x4b5758,0x515d60][i%5]
   b(u,y,.038,w+.109,l+.138,.106,grafito)
   b(u,y,.098,w,l,.042,vidrio)
   if(!d.detalle)return
   for(let j=1;j<partes;j++)b(u+(j/partes-.5)*w,y,.133,.041,l,.038,k?acero:grafito)
   if(w>1.96)b(u,y+l*.5-.273,.141,w,.041,.046,acero)
   if(w>1.38&&i%3===0)b(u+.32*w,y,.127,.321*w,l-.018,.014,0x969085)
   b(u,y-l*.5-.061,.113,w+.198,.085,.215,marfil)
   d.cristalClaro(x+m*u+s*.164,y,z-s*u+m*.164,w-.013,l-.014,.021,0x9eabad,g)
  }
  function serie(u,w,i,desde=0,al=1.404){
   for(let j=desde;j<pisos;j++)ventana(u,1.767+3.12*j,w,al,i+j)
  }
  function acceso(u,v){
   b(u,1.394,.074,3.096,2.834,.216,k?grano:arcilla)
   b(u,1.355,.214,2.536,2.425,.113,grafito)
   b(u,1.435,.288,2.298,2.19,.046,0x38454a)
   b(u,2.902,v*.5,3.815,.248,v,k?papel:crema)
   b(u,-.515,v*.5,3.245,1.543,v+.064,grano)
   for(let j=0;j<(k?4:7);j++)b(u,-.602-j*.081,v+.184+j*.331,3.218,1.388-j*.16,.332,marfil)
   for(const t of [-1,1]){
    b(u+t*1.638,1.109,v-.216,.191,3.42,.209,grafito)
    if(d.detalle){
     b(u+t*.087,1.366,.346,.032,.619,.051,acero)
     b(u+t*1.354,1.79,.197,.129,.367,.077,grafito)
     b(u+t*1.354,1.79,.247,.103,.284,.027,marfil)
     for(let j=0;j<4;j++)b(u+t*(.041+j*.329),1.437,.334,.029,2.252,.035,acero)
    }
   }
   b(u,2.487,.329,2.341,.046,.039,acero)
  }
  return {b,ventana,serie,acceso}
 }
 function jardin(u,v,w){
  c(u,-.276,v,w,1.487,1.028,gris)
  c(u,.465,v,w+.09,.136,1.12,marfil)
  c(u,.538,v,w-.092,.025,.86,0x54453b)
  const n=Math.round(w/.573)
  for(let j=0;j<n;j++)d.mata(u+w*((j+.5)/n-.5),.552,v+.084*cos(j),.64+.15*sin(3*u+j),u+j*2.413,[0x527346,0x6c873e,0x8e9c48][j%3])
 }
 if(!k){
  // Gaitana mira a la carrera 54. Del parque se distingue el ala lateral.
  const frente=lado(0,11.9),escalon=lado(5.79,0,PI*.5)
  frente.acceso(-3.082,4.972)
  frente.serie(-3.08,1.292,3,1,1.91)
  for(const t of [-1,1]){
   const u=-2.518+t*5.291
   frente.serie(u,3.684,t+2,1,1.659)
   frente.b(u,1.377,.093,3.962,2.594,.216,grafito)
   if(d.detalle)for(let j=0;j<16;j++)frente.b(u,.224+j*.152,.223,3.803,.036,.079,acero)
   for(let j=1;j<pisos;j++){
    frente.b(u,j*3.12+.199,.208,4.353,.346,.659,crema)
    frente.b(u,j*3.12+.639,.488,4.023,.562,.099,marfil)
   }
  }
  frente.b(-5.218,h*.5+.033,.173,.326,h+.328,.536,arcilla)
  frente.b(-.902,h*.5+.033,.173,.326,h+.328,.536,arcilla)
  for(const u of [-5.989,.201])jardin(u,13.52,1.684)
  escalon.serie(-7.904,2.051,2)
  const centro=lado(10.64,0,PI*.5)
  centro.serie(-1.566,1.632,3,1)
  centro.serie(2.809,1.715,6)
  for(const u of [-3.021,.314,1.458,4.583])centro.b(u,h*.5,.181,.378,h+.197,.521,crema)
  for(let j=0;j<pisos;j++){
   centro.b(.898,1.593+j*3.12,.052,.72,3.122,.159,0x806d59)
   centro.ventana(.898,1.511+j*3.12,.528,1.617,3+j,1)
   if(d.detalle)for(let m=0;m<4;m++)centro.b(.898,.208+j*3.12+.135*m,.162,.736,.047,.119,grano)
  }
  lado(-3.33,0,PI*.5).serie(9.607,2.358,1)
  lado(0,-11.97,PI).serie(6.773,3.14,2)
  lado(0,-6.55,PI).serie(-2.921,2.796,5)
  for(const u of [-9.069,-3.19,2.762,8.748])lado(-10.76,0,-PI*.5).serie(u,2.385,Math.round(u)+10)
 }else{
  // Mar del Plata. La entrada está junto al punto de la 94.
  const frente=lado(0,8.97)
  frente.acceso(-1.559,2.518)
  frente.serie(-1.571,1.516,1,1)
  frente.b(.094,h*.5,.168,.567,h+.222,.538,grano)
  frente.b(-3.049,h*.5,.116,.118,h+.087,.311,gris)
  for(let j=1;j<pisos;j++){
   const y=3.12*j
   frente.ventana(-6.731,y+1.65,3.957,1.061,j+2,3)
   frente.ventana(5.972,y+1.752,2.041,1.587,j+1)
   frente.b(-6.732,y+2.321,.167,4.536,.123,.37,marfil)
   frente.b(5.96,y+.788,.136,2.321,.145,.37,grano)
  }
  frente.ventana(-6.891,1.672,3.39,1.36,1)
  frente.ventana(5.762,1.731,2.148,1.619,4)
  for(const u of [-6.765,4.492])jardin(u,10.419,4.56)
  const ala=lado(10.1,0,PI*.5)
  ala.serie(-6.941,1.506,3)
  ala.serie(-2.206,1.97,2)
  for(const u of [-8.278,-4.477])ala.b(u,h*.5,.127,.527,h+.137,.421,marfil)
  lado(4.86,0,PI*.5).serie(6.131,1.498,2)
  lado(0,2.58,PI).serie(-2.168,1.875,5)
  lado(0,-3.51).serie(2.587,1.415,1)
  lado(-.55,0,PI*.5).serie(.424,1.669,3,0,1.027)
  lado(-10.12,0,-PI*.5).serie(6.451,2.117,2)
  lado(-8.67,0,-PI*.5).serie(1.324,1.331,4)
  lado(-10.07,0,-PI*.5).serie(-5.417,2.419,2)
  // Extremo del encuadre de SOHO 53. La banda ocre y dos órdenes
  // de vanos desiguales se reconocen tras la clínica. Los dos de
  // abajo prolongan la modulación en la parte tapada por la vegetación.
  const testero=lado(0,-8.98,PI)
  testero.serie(7.169,1.912,11)
  testero.b(-2.664,12.356,.166,4.434,.855,.382,0xae8362)
  testero.b(-2.711,12.79,.182,4.369,.088,.433,crema)
  testero.b(-.328,6.082,.105,.139,12.237,.241,grano)
  for(let j=0;j<4;j++){
   testero.ventana(-1.951,1.112+3.12*j,2.132,.609,4,2)
   testero.ventana(.911,1.085+3.12*j,1.391,1.236,2,2)
  }
  testero.b(-2.32,8.855,.097,4.477,.121,.303,grano)
 }
 d.orientar()
}

function visita(k,id,n,dir,alcance,cam,tomas){
 const [[X,Z],a,,pisosJuego]=edificios[k],h=3.12*pisosJuego
 const g=(u,v)=>[X+u*cos(a)+v*sin(a),Z-u*sin(a)+v*cos(a)]
 const [m,l,p,r,elevacion]=cam,[x,z]=g(m,l),[t,s]=g(p,r)
 const perspectivas=tomas.map(([vista,nombre,u,Y,v,o,j,inclinacion,campo])=>{
  const [i,b]=g(u,v)
  return {vista,nombre,origen:[X,Z],ojo:[i,Y,b],rumbo:atan2(o-u,v-j)-a,inclinacion,campo}
 })
 return {id,n,dir:dir+' · Altos de Riomar',x,z,a:atan2(t-x,z-s),elevacion,radio:133,
  // El centro medio de 721 está en el patio. Ocultar desde el interior del ala.
  ocultar:[k?g(-1.934,1.127):[X,Z]],alturaJuego:h,pisosJuego,alto:h+.371,
  edificio:{x:X,z:Z,h,ancho:k?20.22:16.55,nombre:n,encuadre:.421},perspectivas,dibujar:d=>dibujar(d,k),
  fuente:'https://www.elheraldo.co/barranquilla/2018/06/27/piden-cubierta-para-poder-entrenar-en-el-dia-511864/',alcance}
}
export const rioEsquinasBosques=[
 visita(0,'riomar-gaitana','Gaitana','Carrera 54 #91-167',
  'Planta escalonada de esquina y punto del edificio sobre la 54. La panorámica muestra una silueta parcial de costado. Los cuatro pisos, la puerta y los huecos son aproximaciones.',
  [-6.558,30.172,-3.873,11.882,-.282],[
   ['parque','Retranqueos hacia el parque',39.75,14.497,-4.86,5.991,-.144,.201,36],
   ['perfil','Perímetro de la cubierta',21.84,29.671,22.053,-2.739,.036,.518,60]
  ]),
 visita(1,'riomar-mar-plata','Mar del Plata','Calle 94 #53-08',
  'Planta en esquina con dos entrantes y punto sobre la calle 94. Se ven una banda ocre y dos filas de ventanas en el costado probable tras la clínica. Altura, plantas bajas y accesos estimados.',
  [6.394,19.03,-1.188,8.916,-.41],[
   ['cancha','Calle 94 desde el parque',6.616,14.821,39.98,.042,8.966,.231,39],
   ['patio','Entrantes hacia la carrera 53',21.453,22.216,-15.334,.861,-.162,.473,56],
   ['clinica','Banda ocre detrás de la clínica',-11.65,.938,-48.23,1.826,-9.092,-.208,30]
  ])
]
