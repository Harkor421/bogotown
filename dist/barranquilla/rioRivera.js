// Calle 91A #64C-83. Huellas de OpenStreetMap en el sistema del juego.
// La terraza y los dos frentes opuestos se contrastan en rioRivera.md.
// +X mira a la 91A. El frente de la cocina da al costado +Z.
const {sin,cos,atan2,hypot,PI}=Math
const A=-.523126,rivera=[-1830.9,-2001.1,A],amarillo=[-1863.4,-1941.7,A],casa=[-1853.3,-1958.5,A]
const p=([x,z,a],u,v)=>[x+cos(a)*u+sin(a)*v,z-sin(a)*u+cos(a)*v]
const base=12.48,ocre=0xe4b575,cal=0xf5efe4,aluminio=0xacaeac,cristal=0x475c63,
      oscuro=0x2e2825,gris=0x867e74,tostado=0x825642,lino=0xdbc2a5,
      piel=0xeae5d8,bronce=0x4c3930,tabla=0x614232,azabache=0x1e2224
const huella=[[7.24,-9.26],[7.3,-8.36],[4.21,-8.31],[4.19,-6.34],[-.78,-6.36],
 [-.76,-3.72],[-4.65,-3.67],[-4.73,-1.2],[-10.87,-1.23],[-11,9.35],[10.82,9.35],[10.92,-9.3]]
const patio=[[-10.94,6.65],[10.79,6.7],[10.89,-6.74],[-10.84,-6.79]]
const grisP=[[-4.95,3.43],[-10.86,3.38],[-10.9,6.52],[10.83,6.57],[10.86,-6.38],[-4.86,-6.43]]

function cascaron(d,origen,P,h,t){
 d.orientar(...origen)
 d.superficie(0,-1.18,0,'Contorno de la 91A',T=>{
  const forma=new T.Shape()
  P.forEach(([x,z],i)=>i?forma.lineTo(x,-z):forma.moveTo(x,-z))
  forma.closePath()
  const geometria=new T.ExtrudeGeometry(forma,{depth:h+1.18,bevelEnabled:false})
  geometria.rotateX(-PI/2)
  return {geometria}
 },t)
 const c=(x,y,z,w,h,f,t,a=0)=>d.caja(x,y,z,w,h,f,a,t)
 function tramo(i){
  const [x,z]=P[i],[u,v]=P[(i+1)%P.length],l=hypot(u-x,v-z),a=atan2(z-v,u-x)
  const b=(r,y,o,w,h,f,t)=>c(x+r*cos(a)+o*sin(a),y,z-r*sin(a)+o*cos(a),w,h,f,t,a)
  function ventana(r,y,w,h,g=cristal,borde=bronce){
   b(r,y,.021,w+.082,h+.084,.088,borde)
   b(r,y,.074,w,h,.041,g)
   if(!d.detalle)return
   const n=w>2.33?3:2
   for(let j=1;j<n;j++)b(r+(j/n-.5)*w,y,.101,.049,h,.039,borde)
   b(r,y+h/2+.126,.136,w+.346,.129,.379,t)
  }
  function huecos(n,pisos,w,h,desde=0){
   for(let k=desde;k<pisos;k++)for(let j=0;j<n;j++)ventana(l*(j+.5)/n,1.747+3.12*k,w,h)
  }
  function entrada(r,y){
   b(r,y+1.194,.091,2.139,2.47,.224,bronce)
   b(r,y+1.179,.23,1.935,2.318,.117,cristal)
   b(r,y+1.237,.292,.073,2.413,.052,aluminio)
   b(r,y+2.561,.661,3.21,.159,1.467,t)
   for(const s of [-1,1])b(r+s*.117,y+1.226,.362,.029,.672,.064,aluminio)
   for(let j=0;j<4;j++)b(r,y-.536-j*.159,.386+j*.371,2.686,1.069,.406,gris)
  }
  return {b,l,ventana,huecos,entrada}
 }
 for(let i=0;i<P.length;i++){
  const {b,l}=tramo(i)
  b(l/2,h-.091,.025,l,.166,.116,t)
 }
 return {c,tramo}
}

// En la foto de la cocina se distinguen las dos alas amarillas, la
// secuencia de sombras en el centro y una ventana por piso a la derecha.
function dibujarAmarillo(d){
 const t=0xe5cc91,{tramo}=cascaron(d,amarillo,patio,base,t)
 const {b,l,ventana}=tramo(2)
 for(let j=0;j<4;j++){
  const h=j*3.12
  for(const r of [5.291,7.133,8.877,11.342,13.112,14.886]){
   const pequeño=r===8.877||r===11.342
   ventana(r,h+1.781,pequeño ? .895 : 1.331,pequeño ? .857 : 1.238,0x56483b,t)
  }
  ventana(19.417,h+1.721,1.784,1.264,0x665849,t)
  b(10.437,h+2.646,.309,12.445,.174,.747,0xb59566)
  b(10.434,h+2.777,.349,12.481,.174,.718,t)
  b(10.432,h+.733,.379,12.424,.245,.72,t)
  b(19.42,h+2.54,.218,2.531,.201,.596,t)
 }
 for(const r of [4.312,16.551])b(r,6.192,.344,.437,12.451,.783,t)
 b(l/2,12.384,.058,l+.104,.195,.234,0x968976)
 const f=tramo(0)
 f.huecos(5,4,2.117,1.267,1)
 for(const r of [2.172,6.516,15.205,19.551])f.ventana(r,1.734,2.119,1.181)
 f.entrada(10.865,.219)
 tramo(1).huecos(3,4,1.42,1.137)
 tramo(3).huecos(3,4,1.42,1.137)
 d.orientar()
}

function dibujarCasa(d){
 const {tramo,c}=cascaron(d,casa,grisP,6.24,0xe9e6d9)
 const f=tramo(3)
 for(const r of [2.167,6.413,10.67]){
  f.ventana(r,4.861,2.068,1.474)
  if(r!==6.413)f.ventana(r,1.756,1.727,1.211)
 }
 f.entrada(6.413,.298)
 tramo(2).huecos(5,2,1.612,1.284)
 tramo(4).huecos(4,2,1.66,1.182)
 tramo(5).huecos(2,2,1.345,1.221)
 // Cubierta de poca pendiente vista por encima del muro blanco.
 d.tejado(2.972,6.232,.048,15.552,.746,12.734,0x868583,true)
 c(-7.838,6.257,4.921,5.832,.088,2.929,0x969893)
 for(const r of [0,2,4]){
  const {l,b}=tramo(r)
  b(l/2,6.177,.103,l,.223,.295,cal)
 }
 if(d.detalle)for(let j=0;j<4;j++)c(-3.438+3.113*j,6.091,-6.462,.188,.359,.221,cal)
 d.orientar()
}

// Asientos de lamas y patas cruzadas en el peto de la terraza.
function asiento(d,c,x,z){
 const madera=0x594940
 c(x,.364,z,.617,.109,.514,madera)
 c(x,.732,z-.205,.617,.748,.069,madera)
 if(!d.detalle)return
 for(const s of [-1,1]){
  c(x+.329*s,.608,z,.063,.049,.555,madera)
  for(const k of [-1,1])d.viga(x+.315*s,base+.044,z+.279*k,x+.315*s,base+.582,z-.223*k,.021,bronce)
 }
 for(let j=0;j<9;j++)c(x,.479+.071*j,z-.157,.586,.051,.032,0x857368)
 for(let j=0;j<6;j++)c(x,.431,z-.176+.069*j,.597,.029,.051,0x786560)
}

function terraza(d,c){
 // El retranqueo deja unos veinte metros cuadrados de solado rojo.
 c(-6.752,.013,.164,7.984,.031,2.578,0xb42022)
 c(-6.769,.48,-1.062,7.995,.964,.147,ocre)
 c(-10.678,.476,.252,.148,.957,2.558,ocre)
 c(-2.842,.469,.163,.148,.938,2.516,ocre)
 if(d.detalle){
  for(let i=1;i<18;i++)c(-10.743+.444*i,.03,.162,.009,.004,2.424,0x8f2626)
  for(let i=1;i<6;i++)c(-6.762,.03,-1.12+.431*i,7.901,.004,.009,0x8f2626)
  for(const x of [-9.798,-7.896,-3.222])c(x,.498,-.921,.312,.976,.207,ocre)
 }
 for(const x of [-7.749,-6.931])asiento(d,c,x,-.611)
 for(const x of [-9.19,-4.302]){
  c(x,.409,-.591,.566,.061,.481,0x767173)
  c(x,.668,-.794,.571,.473,.044,0x767173)
  for(const s of [-1,1]){
   c(x+s*.259,.631,-.547,.058,.056,.512,0x746e6b)
   c(x+s*.256,.335,-.343,.054,.6,.066,0x767173)
   c(x+s*.256,.22,-.805,.051,.377,.067,0x767173)
  }
 }
 c(-3.427,.401,-.442,.771,.723,.742,0x312d2e)
 d.cojin(-3.427,base+.776,-.442,.372,.177,.339,0x332e2f)
 for(const [x,z,h] of [[-10.266,-.688,.73],[-10.392,.859,.867],[-9.726,1.032,.635],
  [-9.284,1.115,1.104],[-8.674,1.089,.951],[-7.825,1.139,1.21],[-7.337,1.054,.64],[-6.821,1.109,.681]]){
  d.tronco(x,base+.191,z,.198,.139,.346,0x9c5336)
  d.tronco(x,base+.348,z,.216,.216,.079,0xb16b4c)
  d.esfera(x,base+h*.714,z,.17,.282,.186,0x668244)
  if(d.detalle)for(let j=0;j<9;j++)d.mata(x,base+.319+.298*h,z,h*(.587+.185*sin(j*3.78)),x+j*2.37,j%3?0x607945:0x9a9c49)
 }
 // Corredera de la sala y ventana del comedor. El dintel es continuo.
 c(-6.77,2.69,1.285,7.968,.262,.651,ocre)
 c(-7.905,.42,1.488,5.58,.821,.187,ocre)
 c(-9.783,1.66,1.501,1.714,1.745,.182,ocre)
 c(-5.493,1.626,1.49,1.167,1.908,.182,ocre)
 c(-3.002,1.256,1.493,.473,2.493,.188,ocre)
 c(-9.244,1.987,1.288,.776,.416,.433,aluminio)
 for(const [x,l,y,h] of [[-7.52,2.818,1.682,1.789],[-4.076,1.708,1.279,2.493]]){
  for(const s of [-1,1])c(x,y+s*h/2,1.475,l,.059,.114,bronce)
  for(const s of [-1,0,1])c(x+s*l/2,y,1.474,.055,h,.129,bronce)
  if(d.detalle)d.cristalClaro(x,base+y,1.507,l,h,.021,0xb9bdad)
 }
 if(d.detalle)for(let j=0;j<13;j++)c(-9.555+j*.049,1.976,1.056,.025,.283,.046,gris)
}
function comedor(d,c){
 c(-6.768,.006,3.55,7.961,.039,4.116,0xd3c6af)
 c(-6.693,2.829,3.485,8.167,.448,4.141,piel)
 c(-6.692,2.475,5.269,8.033,.281,.591,cal)
 c(-6.138,2.461,3.448,.313,.27,3.689,cal)
 c(-6.726,1.29,5.599,8.046,2.58,.148,piel)
 c(-4.355,1.131,5.501,.877,2.226,.085,tabla)
 c(-4.355,1.528,5.451,.287,.618,.034,cristal)
 c(-3.711,1.383,5.509,.059,1.044,.043,bronce)
 c(-2.787,1.322,3.491,.117,2.702,4.09,piel)
 c(-8.797,1.307,3.492,.135,2.669,4.053,cal)
 c(-8.647,2.167,3.511,.246,.297,.916,piel)
 c(-8.526,2.101,3.511,.049,.051,.881,gris)
 // Sofá en L, mesa baja, mueble de televisión y el tabique a media sala.
 c(-3.351,.194,3.528,.867,.257,2.917,0x928475)
 for(let j=0;j<3;j++){
  d.cojin(-3.358,base+.378,2.609+j*.922,.434,.143,.456,piel)
  d.cojin(-3.035,base+.684,2.609+j*.922,.169,.271,.468,piel)
 }
 d.cojin(-4.077,base+.353,2.547,.411,.169,.406,piel)
 d.tronco(-4.475,base+.471,3.704,.387,.387,.054,cal)
 d.tronco(-4.475,base+.25,3.704,.052,.052,.439,gris)
 d.tronco(-4.475,base+.624,3.704,.086,.071,.253,aluminio)
 c(-6.133,1.31,3.923,.139,2.566,1.701,piel)
 c(-5.856,.321,3.921,.436,.612,1.473,0xa08c77)
 c(-5.93,1.083,3.921,.082,.774,1.237,oscuro)
 c(-5.878,1.083,3.921,.041,.731,1.183,azabache)
 if(d.detalle)d.superficie(-7.422,base+.764,3.283,'Sala de la 91A',T=>({geometria:new T.CylinderGeometry(.609,.609,.061,36)}),tabla)
 else d.tronco(-7.422,base+.764,3.283,.609,.609,.061,tabla)
 d.tronco(-7.422,base+.38,3.283,.149,.119,.745,tostado)
 for(let j=0;j<4;j++){
  const a=PI*j/2,x=-7.422+.751*sin(a),z=3.283+.751*cos(a)
  c(x,.452,z,.449,.082,.462,tabla,a)
  for(const s of [-1,1]){
   const u=x+s*.192*cos(a),v=z-s*.192*sin(a)
   c(u-.166*sin(a),.256,v-.166*cos(a),.037,.479,.035,tabla,a)
   c(u+.195*sin(a),.497,v+.195*cos(a),.033,.975,.031,tabla,a)
  }
  if(d.detalle)c(x+.197*sin(a),.746,z+.197*cos(a),.083,.376,.045,tabla,a)
  c(x+.197*sin(a),.947,z+.197*cos(a),.454,.076,.054,tostado,a)
 }
 d.tronco(-4.255,base+2.54,3.761,.174,.174,.118,0xfdf6e1)
}

function cocina(d,c){
 c(-3.067,.009,7.493,2.818,.052,3.713,piel)
 c(-3.07,2.799,7.417,2.823,.503,3.91,cal)
 c(-4.495,1.291,7.449,.147,2.638,3.616,piel)
 c(-1.653,1.286,7.454,.12,2.654,3.648,piel)
 // Ventanal hacia la 64C con una banda móvil entre dos paños menores.
 c(-3.071,.52,9.261,2.825,1.069,.152,ocre)
 c(-4.359,1.784,9.26,.278,1.572,.148,ocre)
 c(-1.749,1.784,9.26,.166,1.572,.148,ocre)
 for(const x of [-4.212,-3.595,-2.458,-1.806])c(x,1.798,9.24,.036,1.48,.098,bronce)
 for(const y of [1.069,2.522])c(-3.02,y,9.24,2.448,.045,.096,bronce)
 // El cristal transparente deja ver la manzana desde el lavaplatos.
 const acero=0x969792,topo=0x888176,pizarra=0x323d45
 if(d.detalle)d.cristalClaro(-3.02,base+1.798,9.268,2.448,1.414,.014,0xb2c6d7)
 c(-3.024,.453,8.929,2.705,.786,.537,topo)
 c(-3.029,.87,9.128,2.744,.061,.142,pizarra)
 c(-3.029,.87,8.63,2.744,.061,.073,pizarra)
 c(-2.059,.87,8.859,.804,.063,.422,pizarra)
 c(-3.757,.87,8.859,1.286,.063,.422,pizarra)
 c(-2.785,.84,8.858,.642,.039,.386,acero)
 c(-2.785,.861,8.858,.587,.012,.332,cristal)
 c(-3.035,.979,9.163,2.747,.163,.042,pizarra)
 c(-2.785,1.058,9.104,.033,.318,.035,aluminio)
 c(-2.785,1.203,8.986,.037,.036,.255,aluminio)
 c(-2.785,1.151,8.877,.037,.121,.037,aluminio)
 for(const y of [.302,.572,.812])c(-2.813,y,8.647,2.098,.024,.044,aluminio)
 for(const x of [-2.37,-3.14])c(x,.44,8.651,.014,.754,.012,gris)
 c(-1.822,.475,6.407,.178,.831,1.48,topo)
 c(-1.822,.904,6.407,.244,.059,1.505,pizarra)
 d.tronco(-3.055,base+2.511,7.372,.087,.081,.117,cal)
 c(-4.148,.468,7.987,.564,.776,1.375,topo)
 c(-4.1,.877,7.995,.648,.062,1.414,pizarra)
 c(-4.11,.921,7.928,.563,.037,.652,aluminio)
 c(-3.814,.457,7.93,.137,.673,.645,acero)
 c(-3.723,.43,7.93,.059,.509,.591,azabache)
 c(-3.664,.627,7.928,.063,.027,.588,aluminio)
 c(-4.224,2.045,7.928,.449,1.046,.64,acero)
 c(-4.201,1.536,7.928,.553,.083,.72,aluminio)
 c(-4.174,1.804,6.861,.482,1.267,.883,acero)
 c(-4.053,.942,6.824,.729,1.792,.921,acero)
 c(-3.674,1.197,6.824,.042,.043,.914,oscuro)
 if(!d.detalle)return
 for(const s of [-1,1])for(const t of [-1,1]){
  d.tronco(-4.094+s*.136,base+.956,7.918+t*.142,.096,.096,.027,azabache)
  d.tronco(-4.094+s*.136,base+.988,7.918+t*.142,.064,.064,.036,gris)
 }
}
function dibujarRivera(d){
 const {tramo,c:b}=cascaron(d,rivera,huella,base,ocre)
 const c=(x,y,z,w,h,f,t,a=0)=>b(x,base+y,z,w,h,f,t,a)
 // El nivel de la terraza retrocede respecto de la planta de cuatro pisos.
 c(5.044,.876,1.496,11.398,4.488,15.531,ocre)
 c(-1.103,1.56,2.813,.911,3.12,12.871,ocre)
 c(7.556,1.542,-7.025,6.444,3.084,2.476,ocre)
 c(-9.711,1.552,3.511,1.911,3.104,4.229,ocre)
 c(-7.572,1.551,7.485,6.211,3.102,3.676,ocre)
 c(-2.135,1.556,3.59,1.114,3.112,4.144,ocre)
 c(-6.677,3.078,5.294,8.103,.079,8.057,ocre)
 c(-6.684,1.556,9.281,4.41,3.119,.131,ocre)
 c(-5.492,1.518,9.384,1.697,1.277,.095,cristal)
 c(-8.875,1.518,9.384,1.692,1.277,.095,cristal)
 // Cocina y paso central huecos. El ala opuesta se apoya al otro lado.
 const f=tramo(10)
 f.huecos(5,5,2.014,1.41,1)
 for(const r of [1.865,5.595,13.052,16.782])f.ventana(r,1.667,1.791,1.288)
 f.entrada(9.322,.261)
 tramo(9).huecos(6,4,2.034,1.367)
 for(const r of [11.89,15.298,19.041])tramo(9).ventana(r,14.165,2.081,1.325)
 for(const i of [1,3,5,7,11])tramo(i).huecos(i===7?2:1,4,i===7?1.288:1.624,1.161)
 tramo(8).huecos(3,4,1.734,1.283)
 terraza(d,c)
 comedor(d,c)
 cocina(d,c)
 d.orientar()
}

function vista(q,vista,nombre,u,h,v,a,e,campo,encuadre){
 const [x,z]=p(q,u,v)
 return {vista,nombre,origen:q.slice(0,2),ojo:[x,h,z],rumbo:a-q[2],inclinacion:e,campo,encuadre}
}
function sitio(id,n,dir,origen,h,ancho,pisosJuego,camara,dibujar,perspectivas,alcance){
 const [X,Z]=origen,[u,v,i,j,elevacion]=camara,[x,z]=p(origen,u,v)
 return {id:'riomar-'+id,n,dir:dir+' · Altos de Riomar',x,z,a:atan2(i-u,v-j)-A,elevacion,
  radio:141,ocultar:[[X,Z]],dibujar,alturaJuego:h,pisosJuego,alcance,perspectivas,
  edificio:{x:X,z:Z,h,ancho,nombre:n,encuadre:.474},fuente:'https://deslumbra.com/inmuebles/riomar/'}
}

export const rioRivera=[
 sitio('rivera-91a','Edificio Rivera','Calle 91A #64C-83',rivera,15.6,21.82,5,
 [23.816,6.371,10.852,.023,-.267],dibujarRivera,[
  vista(rivera,'terraza','Terraza roja',-3.302,14.017,.356,-1.51,.157,61,.564),
  vista(rivera,'sala','Sala junto a la terraza',-4.509,13.799,1.92,2.974,.099,66,.619),
  vista(rivera,'cocina','Cocina en L',-2.558,13.919,5.815,3.151,.116,65,.607),
  vista(rivera,'ventana','La 64C desde el lavaplatos',-2.938,13.82,7.608,3.04,.135,67,.581),
  vista(rivera,'retiro','Planta y retiro de la terraza',-16.216,26.306,-19.362,2.447,.581,53,.625),
  vista(rivera,'comedor','Mesa circular y ventana',-5.189,13.833,2.143,-2.045,.096,59,.561)],
 'Terraza, sala y cocina vistas en la oferta del quinto piso. Cuatro pisos en el mapa más el retiro estimado. Faltan el acceso y el resto de la fachada.'),
 sitio('amarillo-64c','Edificio amarillo de la 64C','Carrera 64C #91A-12',amarillo,12.48,21.72,4,
 [4.491,18.144,-.113,6.71,-.283],dibujarAmarillo,[
  vista(amarillo,'costado','Paños vistos desde Rivera',-9.996,14.913,-29.066,2.807,.216,45,.472)],
 'Dos niveles superiores del lado posterior visibles en una foto de la 91A. Dirección por Catastro. Frente, puerta y acabados provisionales.'),
 sitio('cubierta-91a','Casa de la cubierta gris','Calle 91A entre las carreras 64C y 65',casa,6.24,21.73,2,
 [22.185,5.83,10.835,.074,-.12],dibujarCasa,[
  vista(casa,'cubierta','Techo y entrante',-12.858,14.644,-16.725,2.53,.449,59,.704)],
 'Tono de la cubierta probable por su posición bajo el edificio amarillo. Dos pisos y entrante en planta. Placa, vanos y fachada por confirmar.')
]
