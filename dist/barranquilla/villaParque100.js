// Costado del patinódromo en Villa Santos. Las vistas se orientan hacia
// las partes visibles en las fotos, sin adjudicar el acceso por la 100.
// Huellas © colaboradores de OpenStreetMap. Véase norte/villaParque100.md.
const {PI,cos,sin,atan2}=Math
const park=[-3514.8,-1224.1,-.442],ladrillo=[-3531.3,-1199.2,-.454],
 cubierta=[-3541.9,-1176.5,-.454]
const crema=0xe5d7ad,marfil=0xf5e7c3,blanco=0xe9e9e1,piedra=0xb6b0a5,
 pardo=0x635955,losa=0x767675,vidrio=0x465c69,oscuro=0x37444e,
 arcilla=0xb06348,teja=0xa25740,ocre=0xca9770,azul=0x4488b9
const punto=([x,z,a],u,v)=>[x+u*cos(a)+v*sin(a),z-u*sin(a)+v*cos(a)]
function vista(lote,u,v,m,n,elevacion,alturaJuego,pisosJuego){
 const [x,z]=punto(lote,u,v),[X,Z]=punto(lote,m,n)
 return {x,z,a:atan2(X-x,z-Z),elevacion,alturaJuego,pisosJuego,
  radio:125,ocultar:[lote.slice(0,2)]}
}
function piezas(d,lote){
 d.orientar(...lote)
 const b=(x,y,z,w,h,l,c,a=0)=>d.caja(x,y,z,w,h,l,a,c)
 function vano(x,y,z,w,h,a=0,c=vidrio,marco=piedra){
  const u=sin(a),v=cos(a)
  b(x,y,z,w+.152,h+.154,.15,marco,a)
  b(x+.068*u,y,z+.068*v,w,h,.098,c,a)
  if(d.detalle){
   b(x+.118*u,y,z+.118*v,.054,h,.042,marco,a)
   b(x+.085*u,y-h/2-.089,z+.085*v,w+.244,.104,.326,marco,a)
  }
 }
 return {b,vano}
}

function park100(d){
 const {b,vano}=piezas(d,park)
 // Los dos patios de luz abiertos no se alinean entre sí.
 for(const [i,j,v,w] of [[-13.46,-.97,-9.23,9.28],[-.97,-.46,-4.81,9.28],
  [-.46,1.27,-4.81,4.75],[1.27,1.55,-9.23,4.75],[1.55,14.27,-9.23,9.28],
  [-14.31,-13.46,-5.09,4.29]]){
  const x=(i+j)/2,z=(v+w)/2
  b(x,8.079,z,j-i,19.494,w-v,crema)
  b(x,17.925,z,j-i,.198,w-v,losa)
  for(const t of [v,w])b(x,18.148,t,j-i,.431,.146,marfil)
 }
 for(const [x,i,j] of [[-13.46,-9.23,-5.09],[-13.46,4.29,9.28],[-14.31,-5.09,4.29],
  [14.27,-9.23,9.28],[-.46,4.75,9.28],[1.55,4.75,9.28],[-.97,-9.23,-4.81],[1.27,-9.23,-4.81]]){
  b(x,18.148,(i+j)/2,.14,.431,j-i,marfil)
 }
 // Ventanas pequeñas, separadas del quiebre por un paño ciego. En las
 // otras caras solo se conserva el ritmo y la planta de los entrantes.
 for(let j=0;j<6;j++){
  const y=1.634+2.94*j
  vano(14.282,y+.108,6.107,1.388,.993,PI/2,oscuro,marfil)
  vano(14.282,y+.138,1.972,1.464,1.024,PI/2,oscuro,marfil)
  for(const z of [-2.17,-6.401])vano(14.282,y,z,1.834,1.51,PI/2)
  for(const s of [-1,1]){
   for(const x of [-10.952,-6.259,-2.794,3.791,7.926,11.818]){
    const bajo=x===-2.794||x===11.818
    vano(x,y+(bajo?.216:0),s>0?9.281:-9.23,bajo?1.33:2.177,bajo?.945:1.562,s>0?0:PI,bajo?oscuro:vidrio)
   }
  }
  for(const s of [-1,1]){
   vano(-13.473,y,6.946*s,1.859,1.372,-PI/2)
   if(j)vano(-14.332,y,2.313*s,2.738,1.837,-PI/2)
  }
 }
 b(-14.393,1.333,-.409,.283,4.242,6.526,pardo)
 for(const z of [-2.506,-.404,1.698])b(-14.559,1.187,z,.096,3.623,1.992,oscuro)
 b(-14.896,3.555,-.411,1.689,.212,7.401,marfil)
 d.orientar()
}

function mauray(d){
 const {b,vano}=piezas(d,ladrillo)
 // La pared hacia la grada conserva el entrante de algo más de 4 m.
 for(const [i,j,v] of [[-13.41,1.73,5.826],[1.73,5.81,2.824],[5.81,13.45,5.756]]){
  const x=(i+j)/2,z=(v-5.846)/2
  b(x,3.623,z,j-i,10.274,v+5.846,arcilla)
  b(x,8.843,z,j-i,.166,v+5.846,piedra)
  b(x,8.976,z,j-i,.104,v+5.846,0x5c5a5c)
  for(const u of [-5.846,v])b(x,9.079,u,j-i,.381,.146,ocre)
 }
 for(const x of [-13.41,13.45])b(x,9.079,-.041,.153,.381,11.602,ocre)
 for(const x of [1.73,5.81])b(x,9.056,4.291,.154,.385,3.084,ocre)
 for(let j=0;j<3;j++){
  const y=1.69+j*2.919
  for(const z of [-4.119,-.066,3.782]){
   vano(13.486,y,z,1.578,1.487,PI/2,oscuro,pardo)
   vano(-13.446,y,z,1.779,1.55,-PI/2,vidrio,ocre)
  }
  for(const x of [-10.685,-6.082,-1.578,2.975,7.09,11.311]){
   vano(x,y,-5.858,1.61,1.479,PI,oscuro,pardo)
   if(x===2.975)continue
   vano(x,y,x<0?5.836:5.777,1.794,1.392,0,vidrio,ocre)
  }
  vano(3.763,y,2.831,2.177,2.018,0,oscuro,pardo)
 }
 for(const z of [-5.563,-2.119,1.898,5.48]){
  b(13.535,3.859,z,.328,10.031,.369,teja)
 }
 // Casetón de cubierta con borde claro y una cara lateral en sombra.
 b(.134,11.035,1.048,4.485,4.177,5.42,ocre)
 b(.134,11.041,-1.681,4.567,4.193,.225,teja)
 b(.134,13.152,1.048,4.799,.19,5.684,piedra)
 b(.134,13.278,1.048,4.446,.072,5.352,pardo)
 for(const z of [-1.448,3.551])b(2.406,11.081,z,.193,4.096,.242,arcilla)
 if(d.detalle){
  for(const x of [-.85,1.175])b(x,11.147,-1.834,.856,1.421,.101,oscuro)
  b(2.384,9.405,1.078,.181,.638,4.769,0xd7bda5)
 }
 d.orientar()
}

function cubiertaBaja(d){
 const {b,vano}=piezas(d,cubierta)
 // En la foto del balcón solo asoman estas cubiertas. Bajo ellas se usa
 // un volumen neutro. El ala que da a la 49D termina en diagonal.
 for(const [i,j,v,w,h] of [[-13.91,13.892,-16.442,-6.197,3.173],
  [-13.91,3.966,-6.197,3.402,3.212],[-13.91,1.859,3.402,9.969,3.346],
  [-13.91,-10.018,9.969,16.42,3.39]]){
  const x=(i+j)/2,z=(v+w)/2
  b(x,h/2-.75,z,j-i,h+1.5,w-v,blanco)
  b(x,h+.069,z,j-i,.138,w-v,losa)
 }
 // La pieza oblicua cubre el triángulo sin escalonar el borde.
 b(-5.619,.935,10.382,13.513,4.884,6.371,blanco,.499)
 b(-5.619,3.469,10.382,13.513,.187,6.371,losa,.499)
 b(-4.08,3.591,13.185,13.526,.29,.175,blanco,.499)
 b(-4.016,3.227,13.302,13.497,.166,.658,blanco,.499)
 b(-3.105,3.563,7.573,10.049,.15,4.922,azul)
 b(-2.011,3.503,2.016,7.685,.16,6.251,0xb28f75)
 b(1.814,3.703,2.012,.209,.776,6.243,blanco)
 b(-2.009,3.581,-1.172,7.801,.541,.182,blanco)
 b(-3.766,3.396,-3.715,15.127,.158,4.822,0x666964)
 for(const z of [-14.162,-10.595,-7.851])vano(13.915,2.119,z,1.743,1.168,PI/2)
 for(const z of [-13.295,-8.194,-3.027,2.123,7.21,12.254])vano(-13.938,1.398,z,2.748,1.325,-PI/2)
 for(const x of [-11.156,-6.995,-2.864])vano(x,1.951,-16.447,2.528,1.249,PI)
 for(const x of [-4.216,-.672,2.883,6.264,9.554,12.449])vano(x,1.907,-6.164,2.393,1.182)
 for(const t of [-4.311,0,4.311])vano(-4.08+t*cos(.499),1.945,13.185-t*sin(.499),2.441,1.273,.499)
 vano(1.897,2.031,7.532,2.817,1.243,PI/2)
 vano(3.979,1.815,-1.195,3.452,1.412,PI/2)
 if(d.detalle){
  for(let j=0;j<7;j++)b(1.816-1.608*j,3.644,7.573,.094,.054,4.91,0x9dcee5)
  for(let j=0;j<23;j++)b(-3.794,3.498,-5.969+.202*j,15.121,.052,.048,0x90928f)
 }
 d.orientar()
}

const pista='https://www.elheraldo.co/barranquilla/2019/08/05/luminarias-en-el-patinodromo-alex-cujavante-fueron-reparadas-655208/'
export const villaParque100=[{
 id:'villa-park-curva',n:'Park 100 · Ángulo hacia la curva',dir:'Calle 100 con carrera 51',
 fuente:pista,alcance:'Esquina crema y vanos hacia la tribuna · atribución probable, otras caras estimadas',
 ...vista(park,30,16,10,3,-.241,18.364,6),dibujar:park100
},{
 id:'villa-mauray-ladrillo',n:'Mauray · Costado de ladrillo',dir:'Calle 100 entre las carreras 49D y 51',
 fuente:pista,alcance:'Paño rojizo y remate de cubierta · posición aproximada, alturas estimadas',
 ...vista(ladrillo,34,-20,4,-2,-.087,13.314,3),dibujar:mauray
},{
 id:'villa-mauray-cubierta',n:'Mauray · Cubierta baja',dir:'Calle 100 a la altura de la carrera 49D',
 fuente:'https://cdn2.infocasas.com.uy/repo/img/682de8e278eb4_infocdn__ysp6dwcbdxvwdnvupykh6xekmixgqth20jdamihnjpg.jpg',
 alcance:'Cubierta gris y azul en primer plano · atribución probable, fachada y uso por confirmar',
 ...vista(cubierta,10,16,0,3,.008,4.091,1),dibujar:cubiertaBaja,
 perspectivas:[{vista:'cubierta',nombre:'Cubiertas hacia la 49D',origen:cubierta.slice(0,2),
  ojo:[-3573.81,22.606,-1199.16],rumbo:2.237,inclinacion:.464,campo:42,encuadre:.532}]
}]
