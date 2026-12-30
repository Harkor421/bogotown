// Frente al parque de la Electrificadora. El eje local +z apunta a la calle.
// Atribución de plantas, fotos y alcance en norte/rioParque64.md.
const {sin,cos,atan2,PI}=Math
const loft=[-1474.8,-1432.6,2.691],torre=[-1467.4,-1419.8,2.574],gym=[-1506.9,-1433.1,2.667]
const negro=0x272a29,acero=0x909a9a,metal=0xd3d8d1,arena=0xd1b593,
 hueso=0xe9e3d6,roble=0x67483d,teca=0x452e22,gris=0x9e9c94,verde=0x416d32,
 agua=0x478f94,hoja=0x294820,azul=0x395866
function alzado(d,o){
 d.orientar(...o)
 return (x,y,z,w,h,f,c,a=0)=>d.caja(x,y,z,w,h,f,a,c)
}
function paño(d,b,x,y,z,w,h,c,n=2,marco=negro){
 b(x,y,z,w,h,.105,marco)
 b(x,y,z+.056,w-.109,h-.118,.058,c)
 if(d.detalle){
  for(let i=1;i<n;i++)b(x+w*(i/n-.5),y,z+.092,.041,h-.078,.048,marco)
  for(let s of [-1,1])b(x,y+s*(h/2-.027),z+.091,w+.014,.053,.058,marco)
 }
}
function macizo(d,x,y,z,w,h){
 d.esfera(x,y,z,w/2,h/2,.415,hoja)
 if(!d.detalle)return
 for(let i=0;i<w/.29;i++)d.esfera(x-w*.47+i*.29,y+.093*cos(i*19),z+.278,.246,h*(.32+.1*sin(i)),.213,i%3?verde:hoja)
}
// Hojas lanceoladas del antejardín. Cada pecíolo tiene una inflexión y una punta.
function mata(d,x,y,z,h,k){
 d.mata(x,y,z,h,k,k%2?0x548142:0x57792c)
}
function letras(d,b){
 // Nombre en relieve sobre el dintel. El símbolo vegetal usa cuatro hojas.
 d.panel(2.714,3.633,3.278,0,1.946,.527,'laureles-64',g=>{
  g.save();g.translate(512,0);g.scale(2.55,1);g.translate(-512,0)
  g.fillStyle='#23282b';g.textAlign='center';g.font='bold 64px sans-serif'
  g.fillText('Laureles',512,54,997)
  g.font='bold 39px sans-serif';g.fillText('del Parque',512,94,910)
  g.fillStyle='#00884a';g.font='bold 29px sans-serif';g.fillText('L   O   F   T',512,124,520);g.restore()
 })
 for(const s of [-1,1])for(const j of [0,1]){
  const a=2.715+s*(j?.118:.078)
  b(a,4.101-j*.103,3.249,.136,.197,.065,j?0x067c53:0x09a46e,.275*s)
 }
}
function laureles(d){
 const b=alzado(d,loft)
 // Semisótano y jardinera corrida delante de los dos pisos.
 b(0,-.431,-.158,7.383,1.898,6.727,0x777874)
 b(0,3.361,-.304,7.445,5.758,6.817,arena)
 b(-1.902,3.37,3.214,3.504,5.728,.83,0xd8ba99)
 b(.354,3.377,3.136,4.204,5.736,.114,arena)
 b(3.567,3.294,3.172,.32,5.697,.137,arena)
 b(2.755,4.742,3.162,1.678,2.952,.135,arena)
 b(.081,6.213,-.193,7.539,.228,7.098,0xdcc7af)
 for(const [u,w] of [[-1.843,3.072],[.951,1.813]]){
  paño(d,b,u,.229,3.255,w,.532,0x475559,3)
  paño(d,b,u,1.961,u<0?3.674:3.223,w,2.081,u<0?0x53888b:0x577879,3)
  paño(d,b,u,4.752,u<0?3.674:3.223,w-.248,u<0?2.241:1.548,0x4a7477,2)
 }
 // Ventana a vuelta de esquina y el único balcón del lado del parque.
 b(-.125,1.967,3.457,.093,2.076,.424,negro)
 b(-.071,1.967,3.457,.034,1.959,.352,azul)
 b(-1.915,3.433,3.928,3.556,.267,1.369,arena)
 b(-1.915,3.769,4.517,3.561,.557,.177,arena)
 b(-1.915,4.377,4.539,3.443,.787,.063,agua)
 for(let s of [-1,1]){
  b(-1.916+1.737*s,4.359,4.069,.067,.809,.927,agua)
  b(-1.916+1.737*s,4.807,4.072,.042,.048,.988,negro)
 }
 b(-1.915,4.805,4.546,3.537,.047,.049,negro)
 if(d.detalle){
  for(let i=0;i<=3;i++)b(-3.659+i*1.16,4.388,4.583,.025,.792,.024,acero)
  for(const h of [1.961,4.775])for(let j=0;j<10;j++){
   const t=j<5?-3.208+j*.091:-.967+(j-5)*.091
   b(t,h,3.765,.092,1.938,.026,j%2?0x6aafa0:0x51897d)
  }
  for(let k=0;k<12;k++)b(-1.911,3.576+k*.04,4.613,3.479,.011,.009,0xb9987b)
 }
 // Portón de listones, mirilla superior y lámpara.
 b(2.668,1.945,3.194,1.568,2.97,.122,teca)
 b(2.668,2.703,3.268,1.482,.452,.063,0x293636)
 b(2.668,2.939,3.313,1.5,.034,.051,negro)
 if(d.detalle)for(let i=0;i<23;i++)b(1.954+i*.065,1.518,3.276,.053,1.877,.075,i%3?roble:0x67443a)
 b(3.194,1.492,3.378,.044,.823,.076,negro)
 b(3.507,1.722,3.297,.104,.257,.068,hueso)
 b(3.089,5.732,3.259,.682,.281,.081,negro)
 if(d.detalle)d.perfiles(3.089,5.732,3.315,.638,.261,.034,8,true,acero)
 letras(d,b)
 for(let i=0;i<5;i++){
  const superficie=.551-i*.153
  b(2.725,(superficie-.594)/2,3.599+i*.359,1.912,superficie+.594,i?.363:.641,gris)
  b(2.725,superficie,3.599+i*.359,1.93,.053,i?.385:.689,0xc6c7c5)
 }
 for(let j=0;j<4;j++)d.adoquin(2.768,6.775+j*3.117,1.988,3.137,0xb9afa1)
 b(-.983,-.148,5.492,5.39,1.146,2.579,0xbda485)
 b(-.974,.448,5.491,5.409,.071,2.614,arena)
 b(-.974,.494,5.477,5.171,.041,2.381,0x493a2e)
 for(let j=0;j<9;j++)mata(d,-3.179+.55*j,.483,5.37+.65*sin(j*2.613),.753+.414*cos(j*1.49),j)
 mata(d,1.243,.472,4.834,1.557,3.3)
 if(d.detalle){
  for(const s of [-1,1]){
   for(const y of [1.911,4.897])for(const z of [-2.332,.24]){
    b(3.718*s,y,z,.083,1.258,1.644,negro)
    b(3.763*s,y,z,.051,1.158,1.52,0x475a67)
   }
  }
 }
 d.orientar()
}

// A la izquierda de Laureles se ve la cara larga de una torre blanca.
// El testero que da al parque queda detrás de los árboles en la foto.
const porcelana=0xe6e5da
function torreClara(d){
 const b=alzado(d,torre)
 b(0,13.408,0,15.072,29.344,27.441,porcelana)
 b(0,28.198,0,15.213,.241,27.606,0xf1efe7)
 b(-1.919,28.863,-1.809,5.227,1.212,6.671,0xd3d3c7)
 for(let i=0;i<9;i++){
  const h=1.756+i*3.12
  for(const s of [-1,1]){
   // Paños pequeños rezagados, sin balcones hacia el alojamiento.
   for(const [u,l] of [[-10.931,2.051],[-6.223,1.359],[-.982,1.749],[4.913,.812],[9.291,1.628]]){
    const y=h+(l<1?.427:0),alto=l<1?.501:1.23
    b(s*7.541,y,u,.084,alto+.103,l+.105,0xa5a59f)
    b(s*7.599,y,u,.063,alto,l,i%3===0?0x545c68:0x414b5a)
    if(d.detalle){
     b(s*7.664,y,u,.039,alto,.052,metal)
     b(s*7.611,y-alto/2,u,.252,.066,l+.168,porcelana)
    }
   }
   const z=s*13.747
   for(const x of [-5.131,-1.766,1.606,5.073]){
    b(x,h,z,2.039,1.388,.137,metal)
    b(x,h,z+.088*s,1.918,1.274,.076,0x495762)
    if(d.detalle)b(x,h,z+.132*s,.068,1.281,.031,metal)
   }
  }
  b(7.732,h-.169,-4.554,.521,3.14,.868,0xd7d8ce)
  b(7.964,h-.162,-7.359,.928,3.14,.576,porcelana)
 }
 d.orientar()
}

const menta=0x4eb6aa,teal=0x328f89,crepusculo=0x305365
function cristalCurvo(d,b){
 // Proyección cilíndrica de la caja de escaleras. El zócalo acompaña el tramo.
 const n=d.detalle?12:6,R=1.641
 for(let i=0;i<n;i++){
  const a=((i+.5)/n-.5)*2.33,x=3.921+R*sin(a),z=13.616+R*cos(a)
  const l=2*R*Math.tan(1.165/n),h=.647+.81*(i+.5)/n
  b(x,(h+4.893)/2,z,l+.012,4.893-h,.087,crepusculo,a)
  b(x,h-.061,z,l+.014,.133,.146,metal,a)
  b(x,4.963,z,l+.024,.196,.411,metal,a)
  for(let j=0;j<4;j++)b(x+.065*sin(a),2.498+.64*j,z+.065*cos(a),l+.023,.052,.046,acero,a)
  if(i%2===0)b(x+.062*sin(a),2.961,z+.062*cos(a),.05,3.776,.07,metal,a)
 }
}
function gimnasio(d){
 const b=alzado(d,gym)
 // Dos niveles tras el vidrio, con un retiro a la derecha para la escalera.
 b(0,2.268,-1.831,16.824,7.511,24.787,menta)
 b(-7.444,2.482,11.829,1.933,7.223,2.569,teal)
 b(6.897,2.41,11.811,3.029,7.344,2.812,menta)
 b(-2.074,2.221,12.612,8.818,6.611,1.353,teal)
 b(1.951,2.195,12.329,1.768,6.231,1.844,menta)
 paño(d,b,-2.366,1.256,13.346,7.364,2.049,0x33505a,4,acero)
 for(const x of [-6.215,1.391,2.754])b(x,1.39,13.387,.181,3.772,.281,menta)
 // Puerta del centro, marco salmón y dos tiradores en arco.
 b(2.073,1.126,13.359,1.676,2.698,.163,0xb77862)
 paño(d,b,2.057,1.153,13.464,1.44,2.374,0x253e44,2,negro)
 if(d.detalle)for(const s of [-1,1])for(let i=0;i<8;i++){
  const t=i*.31-1.24,u=t+.31
  d.viga(2.057+s*(.028+.184*cos(t)),1.198+.37*sin(t),13.61,2.057+s*(.028+.184*cos(u)),1.198+.37*sin(u),13.61,.014,metal)
 }
 b(-1.977,2.812,13.956,9.113,.317,1.676,0xb1b2ab)
 paño(d,b,-1.945,3.881,13.374,8.894,2.278,azul,5,metal)
 for(let i=0;i<6;i++)b(-2.027,3.094+.189*i,14.714,8.968,.052,.089,metal)
 for(let x of [-6.463,-3.599,-.56,2.389])b(x,3.603,14.716,.076,1.329,.096,metal)
 cristalCurvo(d,b)
 // Frontón de vidrio con dos diagonales blancas y cubierta a dos aguas.
 const medio=-.728
 b(medio,5.028,13.571,11.488,.172,.513,hueso)
 for(const s of [-1,1]){
  const n=d.detalle?22:9,l=5.775/n
  for(let i=0;i<n;i++){
   const u=(i+.5)*l,h=2.281-.234*u
   b(medio+u*s,5.081+h*.5,13.437,l+.003,h,.118,azul)
   b(medio+u*s,5.119+h,12.199,l+.023,.13,3.338,hueso)
  }
  d.viga(medio,5.112,13.608,medio+2.112*s,6.916,13.608,.089,hueso)
  d.viga(medio,7.431,13.768,medio+7.733*s,5.603,13.768,.102,hueso)
  if(d.detalle)for(let i=1;i<6;i++){
   const u=i*.954,h=2.282-.234*u
   b(medio+u*s,5.087+h*.5,13.531,.048,h,.034,acero)
  }
 }
 b(5.4,5.449,13.105,.956,.935,.72,menta)
 b(medio,6.238,13.532,.046,2.267,.034,acero)
 b(6.829,3.353,13.911,2.377,1.602,1.463,menta)
 b(6.829,3.363,14.677,2.356,1.489,.12,hueso)
 d.panel(6.829,3.376,14.766,0,2.276,1.386,'body-soul-64',g=>{
  g.save();g.translate(512,0);g.scale(4.48,1);g.translate(-512,0)
  g.textAlign='center';g.font='900 60px sans-serif';g.lineWidth=2.6;g.strokeStyle='#2e4659';g.fillStyle='#d6e7e9'
  g.fillText('BODY',512,54,1001);g.strokeText('BODY',512,54,1001)
  g.font='900 55px sans-serif';g.fillStyle='#c19b44'
  g.fillText(' SOUL',520,103,984);g.strokeText(' SOUL',520,103,984)
  g.fillStyle='#b03643';g.font='bold 36px Georgia,serif';g.fillText('&',433,94)
  g.font='bold 17px sans-serif';g.fillStyle='#414341';g.fillText('FITNESS  BODY  CENTER',512,125,219);g.restore()
 })
 b(-2.663,-.412,14.819,7.928,.338,.778,teal)
 macizo(d,-2.632,.169,14.733,7.805,.904)
 b(5.647,-.348,15.624,5.478,.241,.43,teal)
 macizo(d,5.443,-.001,15.341,4.791,.753)
 for(const x of [6.192,6.674,7.38])mata(d,x,-.114,15.716,1.629+sin(x)*.571,x)
 // Pavimento escalonado en planos inclinados para conservar la rasante.
 for(let j=0;j<7;j++)d.adoquin(-.049,16.517+j*2.271,16.879,2.289,0x9e9d93)
 for(let j=0;j<4;j++)d.adoquin(2.046,13.714+.47*j,1.237,.524,0xa49d93,-.013-j*.151)
 d.arbol(-7.954,18.416,9.133,'arbol')
 d.orientar()
}

const vecino=[-1524.3,-1441.9,2.572]
function cochera(d){
 const b=alzado(d,vecino)
 const teja=0x954e36,piedra=0xb87b5b,marfil=0xeee7d9
 b(.072,1.027,-.447,10.583,4.398,23.369,marfil)
 b(.082,3.177,-.526,10.776,.172,23.861,gris)
 b(.074,3.589,-5.507,10.237,2.342,12.94,0xe2cfaf)
 d.tejado(.073,4.737,-5.416,10.864,1.656,13.795,teja)
 for(const x of [-3.191,0,3.225])paño(d,b,x,3.863,1.039,1.921,1.249,0x4a5556,2)
 b(-1.401,1.079,11.324,6.888,3.127,.179,0x3a3530)
 paño(d,b,3.027,1.204,11.363,1.902,2.38,0x485757,2)
 b(-.793,2.601,15.884,8.631,.201,9.626,0xaaa49a)
 for(const s of [-1,1])for(let j=0;j<13;j++){
  const x=-.781+s*(j+.5)*.338
  b(x,3.386-.062*j,15.799,.372,.154,9.837,0x656665)
 }
 // Frente de barras y paso con listones a la derecha. La reja del
 // costado sube desde el pilar del garaje hacia el antejardín.
 for(const x of [-5.096,2.385,5.159]){
  b(x,.624,20.868,.367,3.884,.424,piedra)
  b(x,2.593,20.868,.478,.109,.479,0xb28563)
 }
 b(.011,2.376,20.866,10.487,.357,.408,piedra)
 for(const [x,w,n] of [[-3.214,3.369,22],[.456,3.538,22]]){
  b(x,-.827,20.876,w,.563,.093,negro)
  for(const y of [-.559,1.483,2.141])b(x,y,20.878,w,.075,.073,negro)
  if(d.detalle)for(let j=0;j<=n;j++)b(x+(j/n-.5)*w,.793,20.897,.043,2.76,.054,negro)
  else for(let j=-2;j<=2;j++)b(x+j*w/4,.749,20.87,.071,2.768,.069,negro)
 }
 // Umbral gris, doble hoja, franja de ventilación y aplique de muro.
 b(3.771,.514,20.914,2.401,2.947,.115,0x41494b)
 b(3.771,.381,20.986,2.268,2.351,.059,0xa66942)
 for(let i=0;i<(d.detalle?16:4);i++){
  const w=2.199/(d.detalle?16:4)
  b(2.672+(i+.5)*w,.391,21.034,w-.013,2.299,.059,[0xb57a50,0xb98255,0xa46949,0x9d643d][i%4])
 }
 for(const x of [2.597,3.771,4.947])b(x,.461,21.069,.047,2.744,.054,0x3d3b37)
 for(let i=0;i<13;i++)b(2.661+i*.185,1.843,21.025,.059,.503,.065,0x75787a)
 for(const y of [-.914,1.612,2.085])b(3.768,y,21.026,2.389,.093,.114,0x424548)
 b(5.137,1.755,21.136,.189,.173,.141,0xddd8c9)
 for(let i=0;i<5;i++){
  const z=19.979-i*1.69
  b(5.133,-.899+.097*i,z,.238,.718,1.694,piedra)
  for(const y of [-.475,1.388])b(5.133,y+.096*i,z,.066,.059,1.698,metal)
  for(let j=0;j<5;j++)b(5.133,.551+.096*i,z-.681+.339*j,.049,2.162,.049,metal)
 }
 for(let i=0;i<6;i++)d.mata(4.966,-.377+i*.057,17.417-i*1.044,.861+cos(i)*.25,i,0x536b2d)
 d.adoquin(-1.263,18.574,7.444,14.17,0xa29e95)
 d.adoquin(3.792,19.062,2.503,14.025,0x978878)
 d.arbol(3.618,17.15,8.45,'arbol')
 d.orientar()
}

function punto([X,Z,A],u,v){return [X+cos(A)*u+sin(A)*v,Z-sin(A)*u+cos(A)*v]}
function desde(o,u,v,r,s,h,pisos,ancho,elevacion,encuadre){
 const [x,z]=punto(o,u,v),[X,Z]=o,[a,b]=punto(o,r,s)
 return {x,z,a:atan2(a-x,z-b),radio:142,elevacion,alturaJuego:h,pisosJuego:pisos,
  ocultar:[[X,Z]],edificio:{x:X,z:Z,h,ancho,encuadre}}
}
const fotosLoft='https://en.planetofhotels.com/colombia/barranquilla/laureles-del-parque-loft'
const fotosGym='https://www.dailysweat.co/es/colombia/barranquilla/body-soul-gym-0c5955'
export const rioParque64=[
 {id:'riomar-laureles-64',n:'Laureles del Parque Loft',dir:'Carrera 64 #85-35 · Riomar',
  ...desde(loft,-.103,15.109,.098,3.774,6.327,2,7.54,-.128,.474),
  alcance:'Antejardín, rótulo, escalones, ventanal y balcón según fotografías · correspondencia de parcela y fondos estimados',
  fuente:fotosLoft,dibujar:laureles},
 {id:'riomar-torre-parque-64',n:'Torre junto a Laureles del Parque',dir:'Carrera 64 junto a la calle 85 · Riomar',
  ...desde(torre,12.122,29.899,5.26,7.448,28.08,9,15.207,-.428,.612),
  alcance:'Nueve niveles del mapa · muro blanco y ventanas del costado según foto. Nombre y fachada principal pendientes',
  fuente:fotosLoft,dibujar:torreClara},
 {id:'riomar-body-soul',n:'Body & Soul Gym',dir:'Carrera 64 #85-53 · Riomar',
  ...desde(gym,1.591,34.719,-.112,13.963,7.461,2,16.971,-.088,.552),
  alcance:'Frente turquesa, vidrio curvo y acceso según dos fotos · paredes traseras y fondo inferidos',
  fuente:fotosGym,dibujar:gimnasio},
 {id:'riomar-cochera-64',n:'Casa de la cochera junto al gimnasio',dir:'Carrera 64 al lado del 85-53 · Riomar',
  ...desde(vecino,-2.271,34.597,-.102,20.867,6.393,2,10.776,-.061,.496),
  alcance:'Cochera, portón de madera y reja según vistas desde el parque y la casa contigua · parte posterior, altura y reparto de ventanas estimados',
  fuente:fotosGym,dibujar:cochera}
]
for(const q of rioParque64)q.edificio.nombre=q.n
