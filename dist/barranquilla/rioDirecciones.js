// Dos direcciones de Invías contrastadas con marcadores, OpenStreetMap
// y las placas del Distrito. La cubierta probable de Chiqui se ve en dos
// fotos históricas del solar de Argento. Véase norte/rioArgento.md.
const {sin,cos,atan2,hypot,PI}=Math
const marsella=[-1813.9,-1932.2,-2.06196],chiqui=[-2033.6,-1947,2.474066]
const cal=0xefe6d4,perfil=0xa09d90,humo=0x3b5462,tostado=0x83604b,te=0x515e58
const punto=([x,z,a],u,v)=>[x+u*cos(a)+v*sin(a),z-u*sin(a)+v*cos(a)]

function planta(d,p,P,tono,altura=6){
 d.orientar(...p)
 d.superficie(0,-1.164,0,'Contorno provisional',T=>{
  const forma=new T.Shape()
  P.forEach(([x,z],i)=>i?forma.lineTo(x,-z):forma.moveTo(x,-z))
  forma.closePath()
  const geometria=new T.ExtrudeGeometry(forma,{depth:altura+1.164,bevelEnabled:false})
  geometria.rotateX(-PI/2)
  return {geometria}
 },tono)
 function cara(i){
  const [x,z]=P[i],[u,v]=P[(i+1)%P.length],a=atan2(z-v,u-x),l=hypot(u-x,v-z)
  const c=(r,y,b,w,h,f,t,acabado)=>d.caja(x+r*cos(a)+b*sin(a),y,z-r*sin(a)+b*cos(a),w,h,f,a,t,acabado)
  function ventana(r,y,w,h,t=humo){
   c(r,y,.03,w+.155,h+.145,.097,perfil)
   c(r,y,.097,w,h,.061,t)
   if(!d.detalle)return
   const n=w>2.42?3:2
   for(let j=1;j<n;j++)c(r+(j/n-.5)*w,y,.127,.049,h,.039,perfil)
   c(r,y-h/2-.071,.079,w+.294,.118,.276,cal)
  }
  function grupo(n,w,h=1.451){
   for(const y of altura>6?[1.707,4.901,8.095]:[1.707,4.707])for(let j=0;j<n;j++)ventana((j+.5)*l/n,y,w,h)
  }
  function portal(r,y,w,n){
   c(r,y+1.149,.069,w+.219,2.404,.182,tostado)
   c(r,y+1.151,.199,w,2.236,.112,te)
   c(r,y+1.133,.286,.073,2.275,.062,perfil)
   c(r,y+2.452,.845,w+.866,.176,1.751,cal)
   for(const s of [-1,1])c(r+s*.127,y+1.174,.351,.04,.663,.04,cal)
   for(let j=0;j<n;j++)c(r,y-.646-j*.152,.248+j*.413,w+.461,1.294,.438,perfil)
  }
  return {l,c,ventana,grupo,portal}
 }
 P.forEach((_,i)=>{
  const {c,l}=cara(i)
  c(l/2,altura-.09,.021,l,.173,.24,cal)
  if(d.detalle)c(l/2,-.373,.029,l,1.417,.141,perfil)
 })
 return cara
}

function dibujarMarsella(d){
 const cara=planta(d,marsella,[[12.35,11.43],[12.31,2.03],[9.45,1.98],[9.38,-.48],[12.25,-.43],
  [12.21,-11.52],[1.43,-11.54],[1.41,-7.33],[-3.11,-7.3],[-3.12,-10.92],[-12.29,-10.89],
  [-12.13,-1.68],[-9.26,-1.62],[-9.17,3.21],[-12.13,3.2],[-12.03,11.43]],0xe4d2b8)
 // Trazado de las tres muescas de ventilación, sin cerrar los patios.
 for(const [i,n,w] of [[0,2,2.871],[4,3,1.972],[5,3,1.961],[9,2,2.704],[10,2,2.149],[14,2,2.192]])
  cara(i).grupo(n,w)
 for(const i of [2,7,12])cara(i).grupo(1,i===2?1.266:2.155,.736)
 const f=cara(15)
 f.portal(12.183,.296,1.966,5)
 f.ventana(12.183,4.456,1.922,1.746,te)
 for(const s of [-1,1]){
  f.c(12.183+s*1.559,2.934,.129,.343,5.967,.403,tostado,'lavado')
  for(const r of [3.782,6.564,9.737]){
   const w=r===9.737?2.595:1.885
   for(const y of [1.695,4.695])f.ventana(12.183+s*r,y,w,1.516,r===6.564?te:humo)
   f.c(12.183+s*r,2.699,.19,w+.31,.137,.457,cal)
  }
 }
 d.adoquin(.153,17.011,2.411,6.881,0xbdb2a4)
 d.orientar()
}
function dibujarChiqui(d){
 const cara=planta(d,chiqui,[[-10.67,-8.53],[-10.84,8.54],[10.81,8.54],[10.98,-8.53]],0xdec1a4,10.47)
 cara(0).grupo(4,2.157)
 cara(2).grupo(4,2.157)
 cara(3).grupo(5,2.258)
 // Eje provisional alineado con el punto distrital en la carrera 64B.
 const f=cara(1)
 f.portal(16.817,.229,1.884,5)
 for(const y of [4.514,7.708])f.ventana(16.817,y,1.685,1.033,te)
 f.c(16.817,3.184,.019,2.782,.441,.208,cal)
 for(const r of [1.922,5.832,9.661,13.377,19.968]){
  const ancho=r>18?2.066:2.814
  for(const y of [1.716,4.91,8.104])f.ventana(r,y,ancho,1.455)
  for(const y of [2.981,6.175])f.c(r,y,.176,ancho+.344,.238,.479,cal,'lavado')
 }
 for(const r of [15.326,18.281])f.c(r,4.697,.149,.276,9.626,.422,cal)
 // La intersección de las visuales desde la 64 queda en el área
 // central de la terraza. La función del volumen elevado no se conoce.
 d.caja(-1.353,11.103,.102,3.721,1.342,3.077,0,0xdedccc)
 d.caja(-1.353,12.158,.102,3.798,1.024,3.227,0,0x3b5c48)
 d.caja(-1.353,12.612,.102,3.97,.112,3.396,0,0x294234)
 for(const i of [0,1,2,3]){
  const q=cara(i)
  q.c(q.l*.5,9.534,.035,q.l,.107,.218,perfil)
 }

 d.adoquin(5.974,12.458,2.537,3.429,0xb4ada3)
 d.orientar()
}
function sitio(id,n,dir,p,ancho,dibujar,camara,vista,fuente,alcance,h=6,pisosJuego=0){
 const [X,Z,A]=p,[u,v,i,j,elevacion]=camara,[x,z]=punto(p,u,v)
 const [nombre,r,y,s,inclinacion]=vista,[a,b]=punto(p,r,s)
 return {id:'riomar-'+id,n,dir:dir+' · Altos de Riomar',x,z,a:atan2(i-u,v-j)-A,elevacion,radio:108,
  ocultar:[[X,Z]],dibujar,fuente,alturaJuego:h,pisosJuego,alcance,
  edificio:{x:X,z:Z,h,ancho,nombre:n,encuadre:.527},
  perspectivas:[{vista:'planta',nombre,origen:[X,Z],ojo:[a,y,b],rumbo:atan2(-r,s)-A,inclinacion,campo:56}]}
}
export const rioDirecciones=[
 sitio('marsella-91a','Edificio Marsella','Calle 91A #64C-38',marsella,24.38,dibujarMarsella,
  [10.862,25.201,.136,11.428,-.147],['Tres entrantes de la planta',-17.542,28.123,20.46,.747],
  'https://www.aptologia.com/edificio/barranquilla/marsella',
  'Nombre y dirección contrastados con el inventario de garajes. Planta con tres entrantes. Altura y aspecto de los frentes provisionales.'),
 sitio('chiqui-64b','Edificio Chiqui','Carrera 64B #91-243',chiqui,21.65,dibujarChiqui,
  [-12.98,18.152,-1.171,8.54,-.211],['Esquina con la calle 94',18.036,18.897,18.234,.535],
  'https://valorizacion.invias.gov.co/pdf/barranquilla_exentos.pdf#page=120',
  'Cubierta verde probable por dos ángulos de 2016. Tres pisos, altura y alzados estimados. Falta foto de la entrada.',10.47,3)
]
