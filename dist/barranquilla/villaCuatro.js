// Villa Santos. Contornos © colaboradores de OpenStreetMap. Cinco plantas
// documentadas en villaCuatro.md. El alzado de cada una sigue sin foto.
import {destinoPlanta} from './plantasNorte.js'
import {cota} from './terreno.js'
const {sin,cos,atan2,hypot,PI}=Math
const calle98=[-3190.3,-1197,-.433],calle100=[-3568,-1241,-.441]
const punto=([x,z,a],u,v)=>[x+cos(a)*u+sin(a)*v,z-sin(a)*u+cos(a)*v]
const cal=0xedece4,marco=0xb8b6ac,sombra=0x464e50,hierro=0x726b63,piso=0xb4ac9e

// Desplazamientos de los vértices originales en metros desde el centro
// del inventario, incluido el quiebre de 80 cm de la huella 751585038.
function planta(x,z,t,ancho,p){return {x,z,t,ancho,p,filas:4,h:12.48}}
const munich=planta(-3190.3,-1197,0xe4dacb,14.1,[
 [9.6,-3.9],[-3.2,-9.8],[-9.5,3.8],[3.2,9.7]
])
munich.frente=2
munich.salida=.776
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
function aproximacion(d){
 paso(d,calle98,-2.708,11.613,4.761,8.314)
 paso(d,calle98,2.338,11.627,2.697,8.246,0xc2a78e)
 jardin(d,calle98,5.529,10.53,3.061)
 jardin(d,calle98,-6.018,10.38,1.46)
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
export const villaCuatro=[
 destino([munich],'villa-munich','Edificio Munich','Calle 98 #51-11 · esquina de la carrera 51',
  'https://barranquilla.gov.co/espaciopublico/personeria-juridica-propiedad-horizontal',
  'Resolución 0576 de 2001 · cuatro niveles del mapa, alzado y acceso estimados sin foto',
  calle98,[11.679,28.384],[1.129,7.317],[11.563,14.732,30.236],aproximacion),
 destino([vecino],'villa-51-junto-munich','Bloque junto a Munich','Carrera 51 entre calles 98 y 98B',
  'https://www.openstreetmap.org/way/751607592',
  'Cuatro niveles y contorno escalonado · identificación y fotos pendientes',
  calle98,[-16.221,25.763],[-10.437,7.537],[-14.81,14.662,30.127],vecino51),
 grupo
]
