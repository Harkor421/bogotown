// Villa Santos. Contornos © colaboradores de OpenStreetMap. Cinco plantas
// documentadas en villaCuatro.md. Munich, según la vista de Fénix.
import {destinoPlanta} from './plantasNorte.js'
import {cota} from './terreno.js'
const {sin,cos,atan2,hypot,PI}=Math
const calle98=[-3190.3,-1197,-.433],calle100=[-3568,-1241,-.441]
const punto=([x,z,a],u,v)=>[x+cos(a)*u+sin(a)*v,z-sin(a)*u+cos(a)*v]
const cal=0xedece4,marco=0xb8b6ac,sombra=0x464e50,hierro=0x726b63,piso=0xb4ac9e

// Desplazamientos de los vértices originales en metros desde el centro
// del inventario, incluido el quiebre de 80 cm de la huella 751585038.
function planta(x,z,t,ancho,p){return {x,z,t,ancho,p,filas:4,h:12.48}}
const munich=planta(-3190.3,-1197,0xb45342,14.1,[
 [9.6,-3.9],[-3.2,-9.8],[-9.5,3.8],[3.2,9.7]
])
munich.frentePropio=2
munich.medianeras=[3]
const vecino=planta(-3201.6,-1200.5,0xdcdad1,7.6,[
 [-.8,-7.3],[-5.6,3.4],[-2.1,4.9],[-2.5,5.9],[.8,7.3],[5.9,-4.3]
])
const casas=[
 planta(-3568.2,-1240.7,0xebe7dc,24.4,[
  [8.9,9.5],[11.9,3.1],[9.8,2.1],[10.9,-.2],[4.5,-3.2],[3.5,-.8],
  [-1.1,-2.9],[0,-5.4],[-6.2,-8.3],[-7.4,-5.8],[-10.1,-7.1],[-13.1,-.7]
 ]),
 planta(-3564,-1227.8,0xe2ded2,11.1,[
  [-6.3,.4],[0,3.4],[1.2,.9],[4.9,2.6],[6.3,-.5],[-3.7,-5.2]
 ]),
 planta(-3577.8,-1233.7,0xe8e3d6,14.1,[
  [-8,.4],[-3.7,2.3],[-3.1,1],[-.2,2.3],[.9,.1],[6.5,2.7],
  [8,-.4],[2.5,-2.9],[2.1,-2.2],[-1,-3.7],[-.7,-4.4],[-4.8,-6.3]
 ])
]

function puerta(d,q,k,ancho,garaje=false){
 const [x,z]=q.p[k],[u,v]=q.p[(k+1)%q.p.length]
 const a=atan2(z-v,u-x),X=q.x+(x+u)/2,Z=q.z+(z+v)/2
 d.orientar(X,Z,a)
 // La ventana de la planta tipo se sustituye visualmente por un portal
 // superpuesto. Los linderos y las colisiones siguen la huella original.
 const dy=cota(q.x,q.z)-cota(X,Z)
 const b=(x,y,t,l,h,r,color)=>d.caja(x,y+dy,t,l,h,r,0,color)
 b(0,1.152,.185,ancho+.227,3.29,.224,marco)
 b(0,1.207,.336,ancho,2.912,.092,sombra)
 if(garaje){
  for(const lado of [-1,1]){
   const x=lado*ancho*.25
   b(x,1.234,.398,ancho*.5-.07,2.821,.052,hierro)
   if(d.detalle)d.perfiles(x,1.248,.451,ancho*.5-.123,2.657,.054,8,true,marco)
  }
 }else{
  b(.116,1.387,.418,ancho-.482,2.437,.083,0x56666b)
  b(0,2.882,.628,ancho+.499,.177,1.216,cal)
  if(d.detalle){
   b(.119,1.398,.498,.062,2.373,.064,hierro)
   b(.263,1.429,.552,.043,.589,.048,cal)
   b(0,2.772,.83,.282,.034,.141,0xfff1d1)
  }
 }
 d.orientar()
}

// Las zonas de paso quedan abiertas. Se evita convertir la separación entre
// los tres cuerpos del predio de la 50 en una calzada o un acceso rotulado.
function jardin(d,calle,u,v,w){
 const [x,z]=punto(calle,u,v)
 d.orientar(x,z,calle[2])
 d.caja(0,-.072,0,w,.829,.904,0,piso)
 d.caja(0,.353,0,w+.06,.106,.968,0,cal)
 d.caja(0,.398,0,w-.215,.029,.786,0,0x5b4734)
 const n=Math.ceil(w/(d.detalle?.573:1.328))
 for(let j=0;j<n;j++)d.esfera(w*((j+.5)/n-.5),.533,0,w*.539/n,.283+.046*sin(j+u),.351,j%2?0x506b41:0x617a4a)
 d.orientar()
}
function paso(d,calle,u,v,w,f,color=piso){
 d.orientar(...punto(calle,u,v),calle[2])
 d.adoquin(0,0,w,f,color)
 d.orientar()
}
// Foto 3 de la galería 08827502 desde Fénix. U aumenta hacia la 98,
// V hacia la 51. Se conservan los cuatro pisos y la planta del visor.
function aproximacion(d){
 const rojo=0xb4513e,teja=0xbd614c,gris=0x817769,blanco=0xe6e3d7,
  perfil=0xc2bfb3,oscuro=0x302e2d,oxido=0x86413a,concreto=0x87837a
 d.orientar(...calle98)
 const b=(x,y,z,w,h,f,color)=>d.caja(x,y,z,w,h,f,0,color)
 // Las dos bandas grises de la cara de la calle 98 sobresalen del ladrillo.
 for(const z of [5.842,-4.997])b(7.394,6.045,z,.949,13.226,2.703,gris)
 for(const z of [2.557,-1.827]){
  b(7.244,6.119,z,.566,12.601,3.912,rojo)
  b(7.488,6.211,z-1.799,.417,12.518,.334,teja)
  b(7.488,6.211,z+1.799,.417,12.518,.334,teja)
 }
 b(7.394,6.088,.361,.737,12.581,.999,teja)
 for(let i=0;i<4;i++){
  const y=i*3.12
  for(const z of [5.842,-4.997]){
   // Aro claro y hueco interior. Los de abajo quedan tras los árboles.
   d.viga(7.853,y+1.768,z,7.941,y+1.768,z,.429,blanco)
   d.viga(7.94,y+1.768,z,7.971,y+1.768,z,.261,concreto)
   if(d.detalle){
    d.viga(7.969,y+1.768,z,7.995,y+1.768,z,.193,perfil)
    b(8.008,y+1.767,z,.022,.447,.027,hierro)
   }
  }
  for(const z of [2.561,-1.829]){
   b(7.54,y+1.654,z,.068,1.488,3.069,i%2?oscuro:0x423c37)
   b(7.648,y+.517,z,.334,1.035,3.331,teja)
   b(7.658,y+2.837,z,.361,.655,3.363,rojo)
   if(d.detalle){
    b(7.814,y+1.063,z,.134,.073,3.282,oxido)
    b(7.58,y+1.713,z,.068,1.346,.063,perfil)
    for(let k=-2;k<=2;k++)b(7.828,y+1.219,z+k*.663,.033,.337,.032,sombra)
    b(7.821,y+1.391,z,.045,.045,3.16,sombra)
   }
  }
  // Cara corta sobre la carrera 51.
  for(const x of [-5.126,-1.134,3.843]){
   if(i===0&&x<0)continue
   b(x,y+1.662,7.514,2.772,1.846,.114,oscuro)
   b(x,y+.486,7.661,3.208,.977,.517,rojo)
   b(x,y+2.934,7.628,3.194,.427,.394,teja)
   b(x-1.532,y+1.84,7.691,.34,2.012,.444,teja)
   b(x+1.534,y+1.84,7.683,.32,2.023,.424,rojo)
   if(!d.detalle)continue
   b(x,y+1.807,7.574,.068,1.747,.082,perfil)
   b(x,y+1.047,7.681,3.137,.135,.533,oxido)
   b(x,y+1.414,7.882,3.094,.045,.062,hierro)
   for(let k=-3;k<=3;k++)b(x+.441*k,y+1.247,7.887,.039,.344,.043,hierro)
  }
 }
 // Acceso y garaje aproximados detrás del cerramiento de ladrillo.
 b(.781,1.263,7.498,2.088,2.963,.156,oscuro)
 b(.767,1.267,7.618,1.715,2.414,.088,0x5b534a)
 b(-3.596,1.275,7.534,5.151,2.832,.191,hierro)
 if(d.detalle){
  d.perfiles(-3.596,1.319,7.66,5.034,2.547,.062,8,true,perfil)
  b(.021,1.334,7.724,.067,.514,.076,perfil)
 }
 b(-1.93,2.975,8.155,8.93,.239,1.712,teja)
 b(5.997,6.021,7.571,1.637,12.947,.316,teja)
 b(0,12.486,-.019,14.399,.179,15.31,blanco)
 b(.066,12.597,-.077,14.04,.051,14.99,concreto)
 for(const k of [-1,1]){
  b(k*7.123,12.84,0,.148,.669,15.115,teja)
  b(0,12.84,k*7.491,14.28,.671,.181,teja)
 }
 b(-1.89,13.806,-.618,4.028,2.602,3.87,rojo)
 b(-1.888,15.163,-.613,4.184,.154,4.038,0xc67a58)
 b(1.72,13.389,-1.386,3.263,1.681,2.08,0x575663)
 b(1.63,14.279,-1.359,3.439,.164,2.365,0x536b82)
 // Mástiles y equipos del remate. Su número y altura son aproximados.
 for(const [x,z,h] of [[4.466,5.719,6.139],[-4.592,5.817,4.053],[5.26,-2.018,4.746],[-.868,-.965,5.008]]){
  const y=x===-.868?15.247:12.581
  d.viga(x,y,z,x,y+h,z,.053,perfil)
  b(x,y+h-.597,z,.202,.84,.222,blanco)
  if(!d.detalle)continue
  for(let k=0;k<3;k++){
   const a=k*2*PI/3,l=1.19
   d.viga(x,y+h*.711,z,x+l*cos(a),y,z+l*sin(a),.024,marco)
  }
  d.viga(x-.643,y+h*.761,z,x+.613,y+h*.761,z,.046,hierro)
  b(x+.557,y+h*.776,z,.159,.834,.137,perfil)
 }
 d.orientar()
 paso(d,calle98,-3.55,11.942,5.3,8.995)
 paso(d,calle98,.899,11.942,1.993,8.995,0xb48a71)
 paso(d,calle98,5.804,11.922,7.649,8.945,0x9f5a49)
 // Tramos a cota local, chaflán en la esquina y reja de lamas claras.
 function cierre(x,z,a,w){
  d.orientar(...punto(calle98,x,z),calle98[2]+a)
  b(0,.037,0,w,1.512,.358,rojo)
  b(0,.791,0,w+.058,.104,.418,blanco)
  b(0,1.353,0,w,1.026,.108,0xd3cec0)
  b(0,1.867,0,w+.037,.118,.207,perfil)
  for(const k of [-1,1])b(k*(w-.113)/2,1.331,0,.168,1.109,.294,rojo)
  if(d.detalle)d.perfiles(0,1.386,0,w-.209,.91,.151,8,true,blanco)
 }
 cierre(3.735,15.032,0,3.63)
 cierre(7.166,15.032,0,3.23)
 cierre(9.907,13.898,PI*.25,3.24)
 for(let i=0;i<5;i++)cierre(11.023,10.853-3.815*i,PI*.5,3.817)
 jardin(d,calle98,7.064,11.399,3.23)
 jardin(d,calle98,-6.584,12.421,1.056)
 for(const [u,v,h] of [[9.175,1.539,8.427],[9.269,-4.876,6.264]]){
  d.arbol(...punto(calle98,u,v),h,'arbol')
 }
 d.orientar()
}
function vecino51(d){
 puerta(d,vecino,3,1.899)
 paso(d,calle98,-9.729,11.858,2.268,7.818)
 jardin(d,calle98,-13.429,9.213,3.719)
}
function retiros(d){
 const [principal,este,oeste]=casas
 puerta(d,principal,5,2.529)
 puerta(d,principal,3,5.444,true)
 puerta(d,principal,7,5.39,true)
 puerta(d,este,3,1.979)
 puerta(d,oeste,11,1.984)
 paso(d,calle100,.217,-6.32,3.289,8.544,0xb69880)
 for(const u of [-5.762,6.182])paso(d,calle100,u,-7.623,5.671,6.166)
 paso(d,calle100,16.832,8.819,4.103,2.181)
 paso(d,calle100,-13.58,10.85,1.637,2.388)
 jardin(d,calle100,-10.756,-6.252,3.196)
 jardin(d,calle100,10.863,-6.252,2.923)
 jardin(d,calle100,15.974,2.959,4.73)
}

// Se reutiliza la extrusión del visor para las dos manzanas. Cada una de
// las cinco piezas se apoya en su propia cota y mantiene su cubierta.
function destino(lista,id,n,dir,fuente,alcance,manzana,calle,mira,alta,patio){
 const [x,z]=punto(manzana,...calle),[a,b]=punto(manzana,...mira),[u,v]=punto(manzana,alta[0],alta[1])
 const piezas=lista.map((p,i)=>destinoPlanta(p,i?id+'-'+i:id,n,dir,fuente,alcance,[x,z],[a,b],[u,alta[2],v]))
 const principal=piezas[0]
 return {...principal,ocultar:piezas.flatMap(q=>q.ocultar),dibujar(d){
  for(const pieza of piezas)pieza.dibujar(d)
  patio(d)
 }}
}
const grupo=destino(casas,'villa-50-100-23','Casas de la 50 con calle 100','Carrera 50 #100-23 · agrupación probable',
 'https://www.realtor.com/international/co/avenue-50-100-23-unit-casa-2-barranquilla-atlantico-310108951438/',
 'Tres contornos del mapa junto a la placa · ingresos y fachadas estimados, sin foto exterior',
 calle100,[11.489,-20.824],[2.994,-2.495],[-8.172,-10.827,37.732],retiros)
const [px,pz]=punto(calle100,31.319,.402),[ax,az]=punto(calle100,11.984,7.069)
grupo.perspectivas.push({
 vista:'costado',nombre:'Entrante hacia la calle 100',origen:[px,pz],ojo:[px,2.079,pz],
 rumbo:atan2(ax-px,pz-az),inclinacion:-atan2(3.196,hypot(ax-px,pz-az)),campo:48,encuadre:.723
})
const esquina=destino([munich],'villa-munich','Edificio Munich','Calle 98 #51-11 · esquina de la carrera 51',
  'https://barranquilla.gov.co/espaciopublico/personeria-juridica-propiedad-horizontal',
  'Dos caras y remate por posición en la foto 3 de Fénix. Acceso, altura y linderos aproximados.',
  calle98,[26.639,17.119],[4.82,3.13],[11.563,14.732,30.236],aproximacion)
esquina.elevacion=-.181
esquina.perspectivas.push({
 vista:'munich-fenix',nombre:'Óculos y terraza desde Fénix',origen:[-3136.4,-1124.9],
 ojo:[-3138.744,17.41,-1135.134],rumbo:-.6918,inclinacion:.182,campo:32,encuadre:.424
})
export const villaCuatro=[
 esquina,
 destino([vecino],'villa-51-junto-munich','Bloque junto a Munich','Carrera 51 entre calles 98 y 98B',
  'https://www.openstreetmap.org/way/751607592',
  'Cuatro niveles y contorno escalonado · identificación y fotos pendientes',
  calle98,[-16.221,25.763],[-10.437,7.537],[-14.81,14.662,30.127],vecino51),
 grupo
]
