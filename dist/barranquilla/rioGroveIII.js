// Carrera 57 al norte de la calle 94. La única imagen atribuida a estas
// tres huellas muestra el costado de Grove III. Ver rioGroveIII.md.
const {sin,cos,atan2,hypot,PI}=Math
const grove=[-2354.8,-1706.4,-.36],parada=[-2371.8,-1714.7,-.39],olarte=[-2390.1,-1721.9,-.384]
const punto=([x,z,a],u,v)=>[x+u*cos(a)+v*sin(a),z-u*sin(a)+v*cos(a)]
const ocre=0xc2ab87,crema=0xe5d6bb,pasta=0xf4ecd7,filo=0xf6f1e3,hueco=0x38302b,humo=0x484247,
 sombra=0x6e6358,aluminio=0x8f8c86,marco=0x2c2928,blanco=0xf2f1ea
function cajas(d,o){
 d.orientar(...o)
 return (x,y,z,w,h,l,t,a=0)=>d.caja(x,y,z,w,h,l,a,t)
}
function ventana(d,c,x,y,z,w,h,t=0x495157){
 c(x,y,z,w+.107,h+.115,.095,marco)
 c(x,y,z+.069,w,h,.068,t)
 if(!d.detalle)return
 for(const s of [-1,1])c(x+s*w*.171,y,z+.118,.037,h,.041,marco)
 c(x,y-h*.5-.083,z+.027,w+.194,.066,.274,filo)
 d.cristalClaro(x,y,z+.154,w-.031,h-.036,.012,0x86919d)
}
function cara(d,c,x,y,z,w,h,t=humo){
 c(x,y,z,.121,h+.093,w+.118,marco)
 const s=Math.sign(x)
 c(x+.064*s,y,z,.057,h,w,t)
 if(d.detalle)for(const a of [-1,1])c(x+.101*s,y,z+w*.171*a,.04,h,.038,marco)
}

// A la derecha del edificio, una columna de ventanas con retorno curvo.
// Tres ventanas rectas próximas a las rejillas tienen paños calados bajos.
function lateral(d,c){
 const z=2.115,r=1.351,x=6.569
 for(let i=0;i<5;i++){
  const y=1.893+i*3.091
  c(7.361,y+.367,z,.491,3.093,2.731,crema)
  for(let k=0;k<9;k++){
   const a=PI*(k-4)/14,u=x+r*cos(a),v=z+r*sin(a)
   c(u,y+.311,v,.313,3.007,.324,crema,-a)
   c(u+.161*cos(a),y,v+.161*sin(a),.074,1.628,.336,humo,-a)
   if(d.detalle&&k%2===0)c(u+.217*cos(a),y,v+.217*sin(a),.049,1.651,.058,marco,-a)
  }
  if(i===0)continue
  c(7.458,y-.416,8.245,.106,.358,.798,hueco)
  if(i===4){
   c(7.432,y-.289,10.661,.121,.533,1.192,hueco)
   continue
  }
  cara(d,c,7.441,y-.047,5.964,3.406,1.541,0x453835)
  c(7.508,y-.608,5.834,.148,.521,3.304,crema)
  c(7.537,y-.487,6.893,.131,.796,1.335,d.detalle?0x826f56:blanco)
  if(!d.detalle)continue
  for(let j=0;j<4;j++)for(let q=0;q<2;q++){
   const v=6.402+j*.328,h=y-.664+q*.349
   for(const k of [-1,1]){
    c(7.63,h+.153*k,v,.071,.064,.326,blanco)
    c(7.637,h,v+.142*k,.06,.31,.059,blanco)
    d.viga(7.638,h-.14,v,7.638,h,v+k*.132,.034,blanco)
    d.viga(7.638,h,v+k*.132,7.638,h+.14,v,.034,blanco)
   }
  }
 }
 c(7.458,8.017,9.263,.171,15.293,.407,pasta)
 c(7.467,8.001,8.966,.134,15.218,.086,0xbbae92)
 c(7.498,2.464,10.733,.199,.828,1.531,hueco)
}

// No hay cota publicada de las antenas. Solo la caja del edificio se usa
// en el horizonte. Las celosías de los mástiles se reservan para la vista próxima.
function antenas(d,c){
 const metal=0x737575,guia=0x414548
 c(4.491,16.788,4.356,5.56,2.377,5.024,crema)
 c(4.492,17.97,4.357,5.636,.153,5.115,pasta)
 for(let j=0;j<5;j++)c(7.288+j*.057,16.752,5.781-j*.078,.051,2.644,.064,j%2?guia:metal)
 for(const [x,z,h,k] of [[6.604,6.235,4.273,.12],[4.474,4.043,7.277,.31],[5.98,2.749,5.943,.217]]){
  const y=18.035
  if(!d.detalle)d.tronco(x,y+h*.5,z,.096,.088,h,metal)
  else for(let j=0;j<3;j++){
   const a=j*PI*2/3,b=(j+1)*PI*2/3,u=x+k*cos(a),v=z+k*sin(a),U=x+k*cos(b),V=z+k*sin(b)
   d.tronco(u,y+h*.5,v,.036,.035,h,metal)
   for(let q=0;q<7;q++){
    d.viga(u,y+q*h/7,v,U,y+(q+1)*h/7,V,.021,metal)
    d.viga(u,y+(q+1)*h/7,v,U,y+(q+1)*h/7,V,.025,metal)
   }
  }
  for(let j=0;j<3;j++){
   const a=j*2*PI/3+x,u=x+.518*cos(a),v=z+.518*sin(a),p=y+h-.941-.341*j
   d.viga(x,p,z,u,p,v,.042,guia)
   c(u,p,v,.168,1.235,.311,0xd0cfca,-a)
   if(d.detalle){
    d.viga(u,p-.616,v,x,p-1.074,z,.021,guia)
    d.viga(x,p-1.074,z,x,y,z,.018,guia)
   }
  }
 }
}

function grove3(d){
 const c=cajas(d,grove)
 c(-.024,7.393,-4.847,14.817,16.414,12.227,crema)
 c(-4.66,7.357,-11.552,5.511,16.409,1.281,crema)
 c(5.805,7.357,-11.566,3.117,16.409,1.346,crema)
 c(.482,7.395,6.735,13.839,16.302,10.973,crema)
 c(.472,15.571,6.718,13.987,.178,11.207,pasta)
 c(-.006,15.624,-4.74,14.839,.148,12.35,pasta)
 lateral(d,c)
 antenas(d,c)
 // Acceso y vanos de la carrera por estimación. La foto se corta en
 // el costado, antes de mostrar la fachada de la carrera completa.
 for(let j=0;j<5;j++){
  const y=1.938+3.103*j
  for(const v of [-9.517,-6.108,-2.561]){
   cara(d,c,7.398,y,v,1.823,1.314)
   cara(d,c,-7.414,y,v,1.813,1.337)
  }
  for(const v of [3.819,7.135,10.336])cara(d,c,-6.428,y,v,1.877,1.374)
  for(const u of [-5.412,-3.118,.997,5.766])c(u,y,u< -2||u>3?-12.253:-11,1.412,1.372,.167,humo)
  if(j===0)continue
  ventana(d,c,-3.978,y,12.248,2.197,1.687,humo)
  ventana(d,c,.274,y,12.254,3.331,2.325,0x463e3d)
  ventana(d,c,4.541,y,12.25,2.67,1.69,humo)
  c(.277,y-1.193,12.704,4.323,.207,1.142,pasta)
  c(.272,y-.673,13.179,4.121,.708,.171,crema)
  c(.272,y-.241,13.174,4.169,.128,.196,filo)
  for(const s of [-1,1])c(.276+s*2.021,y-.66,12.694,.159,.884,1.036,crema)
 }
 c(-3.921,1.963,12.322,3.433,2.472,.236,sombra)
 c(.464,1.972,12.316,2.468,2.302,.153,hueco)
 c(.492,1.945,12.414,2.032,2.081,.091,0x424344)
 c(.493,1.947,12.493,.064,2.119,.081,aluminio)
 c(.407,3.332,13.025,4.018,.21,1.902,pasta)
 ventana(d,c,4.751,2.048,12.293,2.185,1.378,humo)
 c(.403,.499,13.108,3.102,.944,2.334,ocre)
 c(4.219,.891,14.256,4.367,.462,.424,crema)
 if(d.detalle){
  for(let j=0;j<13;j++)c(-3.913,.922+j*.169,12.461,3.402,.026,.043,aluminio)
  for(let j=0;j<9;j++)d.esfera(2.293+j*.481,1.231,14.268,.318,.273,.277,j%2?0x5f743e:0x748c45)
 }
}

// Las dos viviendas siguientes se presentan a nivel de planta. No se
// trasladan las antenas ni la celosía de la foto al otro costado.
function retiro72(d){
 const c=cajas(d,parada),muro=0xdcd1bc,borde=0xb2a38c
 c(-.057,5.897,-5.604,16.126,13.166,16.977,muro)
 c(-6.787,5.873,3.254,2.617,13.148,.844,muro)
 c(-.219,5.872,8.428,10.627,13.156,11.235,muro)
 c(-.059,12.529,-5.591,16.167,.151,17.111,borde)
 c(-.187,12.522,8.428,10.628,.128,11.162,borde)
 for(let j=0;j<4;j++){
  const y=1.972+j*3.053
  for(const s of [-1,1]){
   for(const v of [-11.833,-7.296,-2.26,1.004])cara(d,c,s*8.076-.032,y,v,1.712,1.285)
   for(const v of [5.282,8.649,11.984])cara(d,c,s*5.305-.211,y,v,1.448,1.627)
   for(const u of [1.809,5.707])c(s*u,y,-14.083,2.372,1.24,.131,humo)
   ventana(d,c,s*6.767-.109,y,s===1?2.941:3.719,1.28,1.46)
  }
  if(!j)continue
  ventana(d,c,-2.771,y,14.047,2.848,1.707)
  ventana(d,c,2.174,y,14.047,2.863,2.041)
  c(2.163,y-1.179,14.488,4.039,.164,1.024,borde)
  c(2.163,y-.913,14.889,3.953,.461,.148,muro)
  c(2.163,y-.36,14.915,3.957,.063,.059,marco)
  for(let k=0;k<6;k++)c(.253+.763*k,y-.529,14.912,.035,.384,.038,marco)
 }
 c(-.215,2.079,14.095,2.438,2.432,.206,marco)
 c(-.216,2.088,14.216,2.156,2.304,.047,humo)
 for(const s of [-1,1])ventana(d,c,s*3.276-.227,2.066,14.034,1.935,1.387)
 c(-.255,3.398,14.738,3.159,.173,1.477,borde)
 c(-.261,.475,14.889,3.657,.857,1.835,borde)
}

function curva92(d){
 const c=cajas(d,olarte),muro=0xe1d7c8,filete=0xc4b19a
 c(-.035,7.493,-3.858,15.886,16.214,12.983,muro)
 c(-4.861,7.455,-11.615,6.136,16.188,2.526,muro)
 c(4.419,7.466,-11.617,6.976,16.177,2.547,muro)
 c(-2.387,7.497,7.757,11.121,16.165,10.463,muro)
 c(-.006,15.616,-3.823,15.974,.146,13.038,filete)
 c(-2.385,15.638,7.844,11.146,.131,10.493,filete)
 // Semicírculo que sobresale en la planta. La división de los vidrios
 // y la repetición del saliente en altura son reconstrucciones tentativas.
 const r=2.889,v=6.842,u=3.613
 d.tronco(u,7.434,v,r,r,16.255,muro)
 c(3.395,7.451,v,.519,16.193,5.693,muro)
 for(let j=0;j<5;j++){
  const y=1.813+3.119*j
  for(const z of [-9.518,-5.413,-1.297]){
   cara(d,c,7.943,y,z,1.749,1.495)
   cara(d,c,-7.966,y,z,1.897,1.495)
  }
  for(const z of [3.49,7.152,10.427])cara(d,c,-7.959,y,z,2.071,1.465)
  for(const x of [-6.313,-3.558,2.641,6.237])c(x,y,-12.937,1.686,1.397,.165,humo)
  ventana(d,c,5.452,y,2.643,2.046,1.355)
  ventana(d,c,-5.581,y,12.994,2.403,1.526)
  if(j)ventana(d,c,-.101,y,12.986,3.303,1.778)
  for(let k=0;k<8;k++){
   const a=PI*(k+.5)/8,x=u+r*sin(a),z=v+r*cos(a)
   c(x,y,z,1.138,1.511,.168,k%3?0x525355:0x626262,a)
   c(x,y-.988,z,1.218,.182,.277,filete,a)
   if(d.detalle){
    const b=a-PI/16
    c(u+(r+.059)*sin(b),y,v+(r+.059)*cos(b),.081,1.585,.121,marco,b)
    d.cristalClaro(x+.093*sin(a),y,z+.093*cos(a),1.024,1.455,.011,0x747c82,a)
   }
  }
 }
 c(-.247,1.903,13.044,2.78,2.454,.21,0x594f48)
 c(-.261,1.896,13.166,2.314,2.308,.062,0x444345)
 c(-.252,1.924,13.219,.072,2.343,.069,aluminio)
 c(-.261,3.245,13.665,3.695,.196,1.552,muro)
 c(-.242,.371,13.784,3.628,.683,1.769,filete)
}

function foto(o,vista,nombre,u,h,v,x,z,inclinacion,campo){
 const [a,b]=punto(o,u,v)
 return {vista,nombre,origen:o.slice(0,2),ojo:[a,h,b],rumbo:atan2(x-u,v-z)-o[2],inclinacion,campo}
}
function modelo(o,id,n,dir,calle,h,pisosJuego,alto,ancho,fuente,alcance,dibujar,perspectivas){
 const [u,v,i,j,elevacion]=calle,[x,z]=punto(o,u,v),[X,Z]=punto(o,i,j)
 return {id,n,dir,x,z,a:atan2(X-x,z-Z),radio:159,elevacion,ocultar:[o.slice(0,2)],
  alturaJuego:h,pisosJuego,alto,edificio:{x:o[0],z:o[1],h,ancho,nombre:n,encuadre:.463},
  fuente,alcance,dibujar,perspectivas}
}
export const rioGroveIII=[
 modelo(grove,'riomar-grove-iii','Edificio Grove III','Carrera 57 #94-52 · Altos de Riomar',
  [6.486,24.789,2.127,12.324,-.346],15.6,5,25.337,14.921,
  'https://cl.theinformationspot.com/c/barranquilla/edificio-de-apartamentos/edificio-valle-real',
  'Costado izquierdo de la foto de Valle Real. Se ven ventanas curvas, calados y antenas. La nomenclatura y la lista de sitios de Tigo respaldan la ubicación. Frente y altura de los mástiles estimados.',
  grove3,[
   foto(grove,'costado','Ventanas y calados',16.591,4.693,23.857,7.286,6.326,-.213,42),
   foto(grove,'antenas','Remate sobre el costado',17.657,12.39,22.174,5.948,4.886,-.211,49),
   foto(grove,'vecinos','Grove III y Valle Real',20.805,3.1,34.658,7.116,7.331,-.197,63.1)
  ]),
 modelo(parada,'riomar-retiro-72','Edificio de frente retranqueado','Carrera 57 cerca del #94-72 · Altos de Riomar',
  [-2.057,27.188,-.249,14.014,-.296],12.48,4,12.605,16.292,
  'https://www.openstreetmap.org/way/675043635',
  'Solo planta. La huella se estrecha hacia la vía. Los cuatro pisos corresponden al inventario. Sin foto propia, la entrada, balcones y acabados son aproximaciones.',
  retiro72,[foto(parada,'costado','Ensanchamiento posterior',-9.662,7.582,23.583,-4.462,8.336,.033,53)]),
 modelo(olarte,'riomar-olarte','Edificio Olarte','Carrera 57 #94-92 · Altos de Riomar',
  [3.057,27.677,-1.477,12.976,-.325],15.6,5,15.704,16.012,
  'https://valortotal.com.co/edificio/barranquilla/carrera-57-94-92',
  'Solo planta. El número y los cinco pisos proceden de los registros de la dirección. El saliente curvo figura en el mapa. Sin foto propia, los cristales, el acceso y la repetición en altura son estimaciones.',
  curva92,[foto(olarte,'curva','Retorno semicircular',10.021,8.631,23.279,3.62,6.85,.064,55)])
]
