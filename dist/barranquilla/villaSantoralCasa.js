// Santoral, carrera 50 #107-110. Interior según las fotos 2–5 de
// Grupo Arenas 94691. Ubicación probable y medidas en villaSantoralCasa.md.
const {cos,sin,atan2,hypot,PI}=Math
const piedra=0xc7c2ba,marfil=0xf6f3ec,cal=0xfffcf7,ceniza=0xe4dfd6,marmol=0xd5c4ae,metal=0xb2b5b3,
 cristal=0xc6e3e2,madera=0x544f4d,hierro=0x303034,negro=0x251c1b,cobre=0xb57054
const xi=-3.54,zi=3.08,base=.18
const ancho=3.898,fondo=6.731,alto=2.765
const punto=([x,z,a],u,v)=>[x+u*cos(a)+v*sin(a),z-u*sin(a)+v*cos(a)]
const dos=[.348,1.389]

function piso(d,[x,z,a]){
 // En el material de mármol los reflejos proceden de las dos caras
 // negativas. El giro lleva los dos ventanales a esos ejes.
 if(!d.detalle)return
 d.orientar(x,z,a+PI*.5)
 d.superficie(fondo*.5-zi,base,xi+ancho*.5,'Sala de Santoral · mármol',T=>({
  geometria:new T.PlaneGeometry(fondo,ancho).rotateX(-PI*.5),
  vanosEsquina:[[fondo,ancho],[-1.601,.71,.044,1.97],[1.307,.71,2.326,1.97],'doble']
 }))
 d.orientar(x,z,a)
}
function abrirSala(d,b){
 // Marcos y antepechos en las dos fachadas vistas desde dentro.
 const ventana=(x,z,w,lateral)=>{
  const l=lateral?.122:w,f=lateral?w:.122
  b(x,.355,z,l,.71,f)
  b(x,2.367,z,l,.794,f)
  d.cristalClaro(x+xi,base+1.34,z+zi,w,1.26,.022,cristal,lateral?PI*.5:0)
  if(!d.detalle)return
  for(let i=0;i<=2;i++){
   const u=(i-1)*w*.5,r=i===1?.029:.039
   b(x+(lateral?0:u),1.34,z+(lateral?u:0),lateral?.079:r,1.28,lateral?r:.079,cal)
  }
  for(let i=0;i<=3;i++){
   const u=.71+i*.42
   b(x,u,z,lateral?.081:w,.033,lateral?w:.081,cal)
  }
  b(x-(lateral?.033:0),.678,z+(lateral?0:.033),lateral?.286:w+.071,.069,lateral?w+.071:.286,ceniza)
 }
 ventana(.647,.061,.598,false)
 ventana(1.691,.061,.604,false)
 ventana(-.059,-5.181,1.019,true)
 for(const [x,w] of [[.174,.348],[1.168,.443],[2.345,.704],[3.846,.104]])b(x,1.382,.061,w,alto,.122)
 b(3.246,2.541,.061,1.098,.45,.122)
 b(3.246,1.159,.035,1.097,2.318,.079,negro)
 b(-.059,1.382,-2.335,.122,alto,4.672)
 b(-.059,1.382,-6.211,.122,alto,1.041)
 if(!d.detalle)return
 b(1.17,2.158,-.094,2.031,.115,.113,ceniza)
 b(1.17,2.215,-.122,2.064,.04,.117,cal)
 for(const lado of [-1,1]){
  b(2.882,1.127,.036+lado*.1,.035,.634,.036,metal)
  for(const y of [.847,1.394])b(2.882,y,.035+lado*.07,.043,.03,.085,hierro)
  b(2.794,1.193,.036+lado*.046,.061,.074,.019,metal)
 }
 b(3.696,1.151,-.009,.025,.309,.016,hierro)
 b(2.44,1.058,-.011,.092,.126,.021,cal)
 b(2.44,1.069,-.027,.051,.067,.016,metal)
 b(1.34,.049,-.011,2.681,.1,.045,marmol)
 b(.014,.049,-3.339,.038,.1,6.678,marmol)
}
function fondoSala(d,b){
 // Puerta con vidrio vertical junto a la salida al patio y al estudio.
 b(.468,1.382,-6.803,.936,alto,.144)
 b(2.415,1.382,-6.803,.919,alto,.144)
 b(2.429,2.541,-6.803,3.034,.476,.144)
 b(3.934,1.208,-6.73,.095,2.421,.126,madera)
 b(1.446,1.159,-6.792,1.019,2.317,.083,madera)
 d.cristalClaro(xi+1.252,base+1.619,zi-6.741,.166,.496,.029,0xe4f1e7)
 b(1.252,1.627,-6.739,.168,.504,.029,cristal)
 b(1.191,.979,-6.682,.031,.318,.033,hierro)
 b(4.591,1.383,-8.423,4.291,alto,.194)
 b(1.221,1.383,-8.423,2.476,alto,.194)
 b(-.058,1.382,-7.57,.122,alto,1.701)
 b(2.674,1.388,-7.584,.125,alto,1.695)
 b(4.73,1.388,-7.623,.109,alto,1.664)
 b(3.601,1.294,-8.311,1.622,2.436,.036,0xe2e4d4)
 for(const x of [2.896,3.601,4.306])b(x,1.294,-8.277,.045,2.44,.069,cal)
 for(const y of [.391,1.414,2.396])b(3.601,y,-8.277,1.496,.041,.073,cal)
 b(.471,.053,-6.711,.94,.106,.046,marmol)
 b(2.409,.053,-6.711,.886,.106,.046,marmol)
 // Hueco de la escalera y puerta de paso en la pared interior derecha.
 b(3.957,1.378,-1.554,.118,alto,3.108)
 b(3.957,1.378,-4.545,.118,alto,1.092)
 b(3.957,2.593,-5.911,.118,.343,1.706)
 b(3.957,2.535,-3.556,.118,.457,.891)
 b(3.938,1.163,-3.554,.078,2.326,.891,madera)
 b(3.482,.006,-7.51,1.452,.077,1.68,marmol)
 if(!d.detalle)return
 for(const x of [.948,1.942,2.921,3.927])b(x,1.153,-6.733,.047,2.317,.093,madera)
 for(const x of [1.445,3.39])b(x,2.303,-6.733,1.031,.053,.093,madera)
 b(3.881,2.403,-4.634,.043,.359,.738,metal)
 d.planta('santoral-rejilla',xi+3.858,base+2.409,zi-4.951,0,1,t=>{
  for(let j=0;j<14;j++)t(0,0,.049*j,.037,.314,.02,hierro)
 })
 for(const z of [-4.328,-4.765])b(3.877,1.077,z,.028,.106,.093,cal)
 b(3.84,1.187,-3.815,.127,.031,.136,metal)
 b(3.867,.051,-1.554,.081,.106,3.101,marmol)
 b(3.867,.051,-4.565,.081,.106,1.074,marmol)
 b(3.874,2.211,-2.288,.047,.113,.206,piedra)
 b(3.864,2.217,-2.183,.054,.04,.041,hierro)
 for(const [x,z] of [[1.576,-2.101],[1.557,-4.921]]){
  d.tronco(xi+x,base+2.737,zi+z,.162,.16,.056,metal)
  d.tronco(xi+x,base+2.7,zi+z,.147,.146,.027,cal)
 }
}

function escalera(d,b){
 const piedra=0xbe9878
 for(let j=0;j<7;j++){
  const h=.179*(j+1),x=4.168+j*.251
  b(x,h*.5,-6.039,.257,h,1.079,piedra)
  if(d.detalle)b(x,h,-6.039,.286,.016,1.092,0xd9b798)
 }
 b(6.359,.627,-6.01,1.128,1.254,1.203,piedra)
 for(let j=0;j<5;j++){
  const h=1.253+(j+1)*.179,z=-5.273+.25*j
  b(6.367,h-.089,z,1.128,.179,.255,piedra)
  b(6.367,h-.213,z,1.122,.101,.262,marfil)
 }
 b(6.343,2.047,-3.496,1.135,.229,1.237)
 b(5.134,1.23,-5.019,.842,2.46,.142,madera)
 b(6.351,1.367,-6.685,1.432,2.734,.121)
 b(6.946,1.381,-4.97,.156,alto,3.525)
 b(5.18,1.382,-2.844,2.315,alto,.119)
 if(!d.detalle)return
 b(5.435,1.093,-5.146,.117,.035,.153,metal)
 for(const z of [-6.546,-5.508]){
  const bar=(x,y,z,u,h,v,r=.027)=>d.viga(x+xi,y+base,z+zi,u+xi,h+base,v+zi,r,metal)
  bar(4.123,1.113,z,5.779,2.302,z)
  if(z>-6){
   for(const [x,h] of [[4.167,.18],[5.538,1.092],[5.812,1.258]])bar(x,h,z,x,h+.967,z,.018)
   for(const y of [1.714,1.989,2.236])bar(5.812,y,z,5.812,y+.833,-4.343,.011)
   for(const n of [0,1])bar(5.788+n*.08,1.66+.22*n,-5.005,5.788+n*.08,2.402+.21*n,-5.005,.019)
  }
 }
}

export function santoralMuestra(d,q){
 const [x,z,a,w,f]=q
 d.orientar(x,z,a)
 const b=(u,y,v,l,h,k,c=marfil,g=0)=>{
  d.bajoMarquesina(xi+u,y+base,zi+v,l,h,k,c,g)
 }
 jardinLateral(d,q)
 const e=(u,y,v,l,h,k,c=marfil)=>d.caja(u,y,v,l,h,k,0,c)
 e(0,-.913,0,w,2.166,f,marmol)
 e(0,4.576,0,w,2.977,f)
 e(-1.71,3.008,0,3.919,.126,f,cal)
 e(1.984,3.008,1.476,3.361,.126,7.887,cal)
 // La cubierta común y el alero se colocan con las casas vecinas en villasPatios.js.
 e(3.574,1.601,-1.818,.152,2.938,7.266)
 e(-3.575,2.741,4.387,.162,.272,2.127)
 e(-3.535,1.575,5.302,.139,2.836,.164)
 // El extremo del techo mantiene el ancho y el fondo de la planta.
 e(-1.533,4.463,5.401,4.087,2.943,.951,0xe4ceae)
 d.ventanaArco(-1.53,4.623,5.91,2.063,1.651,.136,0x577682)
 e(1.9,4.591,5.45,1.396,1.589,.137,0x607e88)
 e(1.982,2.911,5.401,3.239,.274,.982)
 e(3.475,1.542,5.274,.243,2.784,.23)
 e(.962,1.535,.389,.269,2.808,2.719)
 e(2.068,1.438,-.979,2.967,2.509,.142,madera)
 e(1.927,.154,3.178,3.065,.051,4.572,0xc7937b)
 for(const v of [-1.44,3.004]){
  e(-3.643,4.403,v,.098,1.349,1.499,0x567378)
  e(-3.744,3.709,v,.266,.083,1.647,marfil)
  e(-3.719,4.357,v,.043,.042,1.473,cal)
  e(-3.718,4.367,v,.037,1.328,.047,cal)
 }
 e(-3.681,3.051,0,.218,.147,f,0xdfcca8)
 e(-3.698,.318,0,.151,.414,f,marmol)
 e(-1.405,.159,4.263,2.789,.148,1.72,0x84935d)
 e(-.314,.16,4.203,1.631,.074,2.072,piedra)
 e(-.314,.07,5.372,1.668,.114,.295,marmol)
 e(-.314,.113,5.244,1.655,.087,.152,piedra)
 b(1.867,2.828,-3.36,4.078,.128,6.773)
 b(3.539,-.078,-2.994,7.18,.144,11.008,marmol)
 piso(d,q)
 abrirSala(d,b)
 fondoSala(d,b)
 escalera(d,b)
 if(!d.detalle)return
 for(const i of [-1,0,1])e(-1.53+i*.584,4.528,5.998,.044,1.361,.038,cal)
 e(-1.53,4.532,5.997,2.029,.053,.052,cal)
 e(1.9,4.581,5.527,.042,1.564,.039,cal)
 e(1.9,4.58,5.529,1.378,.041,.042,cal)
 for(let i=0;i<12;i++)d.mata(-2.789+.139*i,.218,4.109,.522,.653*i,0x50703b)
 for(let i=0;i<8;i++)e(1.939,.185,1.326+i*.521,3.041,.012,.014,0x9f6656)
}

// La foto 4 mira hacia el costado de la garita. Al estar dentro del
// cristal, la cara que da al portal conserva la geometría anterior.
export function reversoGarita(d,pared){
 // El retranqueo deja el peldaño dentro de la caja inicial.
 const b=(x,...resto)=>pared(x+.36,...resto)
 b(-1.678,1.309,.058,.128,2.594,3.513,marfil)
 b(-1.75,.271,.023,.084,.41,3.546,ceniza)
 b(-1.756,1.434,.336,.131,2.077,.687,negro)
 b(-1.753,1.644,1.164,.11,1.194,.637,0x485566)
 b(-1.792,1.414,.341,.041,1.974,.554,0x363b41)
 b(-1.814,.324,.341,.259,.092,.743,piedra)
 b(-1.839,.169,.341,.238,.226,.822,piedra)
 if(!d.detalle)return
 b(-1.826,1.668,1.16,.073,.041,.667)
 b(-1.827,1.634,1.16,.071,1.229,.045)
 b(-1.827,1.211,.569,.064,.183,.032,metal)
 b(-1.806,1.697,-1.268,.112,.772,.49,0x445464)
 b(-1.815,.459,-1.212,.116,.417,.951,cobre)
}

// El cerramiento ya existe en sectores.js. Solo se añaden el machón
// interior y el jardín que aparecen por la ventana lateral en la foto 5.
function ruedas(T){
 const posiciones=[],colores=[],caras=[]
 // Los dos neumáticos, llantas y radios se agrupan en una sola malla.
 function sumar(g,c){
  const p=g.attributes.position,idx=posiciones.length/3,color=new T.Color(c)
  for(let j=0;j<p.count;j++){
   posiciones.push(p.getX(j),p.getY(j),p.getZ(j))
   colores.push(color.r,color.g,color.b)
  }
  for(const n of g.index.array)caras.push(idx+n)
  g.dispose()
 }
 for(const z of [-.643,.643]){
  for(const [r,l,c] of [[.282,.049,negro],[.227,.023,metal]]){
   sumar(new T.TorusGeometry(r,l,7,24).rotateY(PI/2).translate(0,0,z),c)
  }
  for(let j=0;j<5;j++)sumar(new T.BoxGeometry(.03,.451,.016).rotateX(j*PI/5).translate(0,0,z),metal)
 }
 const geometria=new T.BufferGeometry()
 geometria.setAttribute('position',new T.Float32BufferAttribute(posiciones,3))
 geometria.setAttribute('color',new T.Float32BufferAttribute(colores,3))
 geometria.setIndex(caras)
 geometria.computeVertexNormals()
 return {geometria,coloresPropios:true}
}

function jardinLateral(d,q){
 if(!d.detalle)return
 const b=(x,y,z,w,h,f,c,g=0)=>d.caja(x,y,z,w,h,f,g,c)
 const x=-11.729,z=.014
 b(x,1.032,z,.296,2.611,.436,0xe7d8bd)
 b(x,2.317,z,.392,.089,.504,piedra)
 b(x,2.415,z,.448,.124,.549,marfil)
 b(-11.43,-.152,1.032,.745,.383,4.661,0xb2ba93)
 for(let i=0;i<12;i++)d.mata(-11.402,.011,-1.151+i*.382,.419+i%3*.047,i*.861,0x527330)
 // Una palma delgada y un árbol de sombra, separados de los carriles.
 for(const [u,v,h,t] of [[-11.021,1.864,4.516,'palma'],[-8.136,23.489,5.798,'almendro']]){
  const [m,n]=punto(q,u,v)
  d.orientar()
  d.arbol(m,n,h,t)
 }
 d.orientar(q[0],q[1],q[2])
 // Motocicleta junto al muro. El tono y la posición son aproximados.
 const m=-10.022,n=.927
 const tubo=(z,y,Z,Y,r,c=hierro)=>d.viga(m,y,n+z,m,Y,n+Z,r,c)
 d.superficie(m,.219,n,'Santoral · ruedas junto al muro',ruedas)
 for(const v of [-.643,.643]){
  b(m,.218,n+v,.186,.103,.119,hierro)
  tubo(v,.217,v*.707,.76,.042,metal)
  tubo(v,.217,0,.288,.031)
 }
 b(m,.348,n,.309,.227,.424,hierro)
 d.redondo(m,.616,n+.102,.382,.255,.623,0x494847)
 b(m,.704,n-.356,.282,.095,.47,negro)
 b(m,.751,n-.564,.207,.087,.104,cobre)
 tubo(.368,.61,.349,.979,.031)
 b(m,.951,n+.359,.539,.037,.064,negro)
 d.redondo(m,.805,n+.473,.192,.206,.152,0xc3c0b5)
 b(m+.162,.237,n-.344,.11,.101,.479,metal)
}
export function vistasSantoral(q){
 const [x,z,a]=q,origen=[x,z]
 const [p,r]=punto(q,.862,10.615),[u,v]=punto(q,-1.199,zi)
 return [
  {vista:'esquina-50',nombre:'Entrada de la casa de esquina · ubicación estimada',
   origen,ojo:[p,1.765,r],rumbo:atan2(u-p,r-v),inclinacion:-.142,campo:58},
  ...[
  ['salon-fondo','Fondo de la sala · casa de ejemplo',3.719004,1.378688,-0.326107,-0.792564,0.005373,84.109536],
  ['salon-puerta','Puerta del patio · casa de ejemplo',0.399204,1.430752,-0.337294,0.807928,0.037961,84.208468],
  ['salon-escalera','Escalera y acceso · casa de ejemplo',0.352603,1.193868,-6.385484,2.322151,-0.015856,87.49341],
  ['salon-jardin','Ventana lateral · casa de ejemplo',3.591098,1.219212,-6.306661,3.929015,-0.012974,88.819174]
  ].map(([vista,nombre,l,h,f,g,inclinacion,campo])=>{
   const [m,n]=punto(q,xi+l,zi+f)
   return {vista,nombre,origen,ojo:[m,base+h,n],rumbo:g-a,inclinacion,campo}
  })
 ]
}
