// Contornos de © colaboradores de OpenStreetMap. Los accesos y materiales
// son provisionales. Referencias y distancias en norte/villaEsquina50.md.
import {destinoPlanta} from './plantasNorte.js'
const {atan2,sin,cos}=Math
const A=-.441,C=cos(A),S=sin(A)
const punto=(u,v)=>[-3568+C*u+S*v,-1241-S*u+C*v]
const claudia={x:-3550,z:-1265.9,t:0xe2d8c7,filas:4,h:12.48,ancho:16.1,frente:4,salida:.815,
 p:[[4.6,8.6],[9.7,-1.2],[-.3,-6.4],[-4.6,-8.6],[-9.7,1.2]]}
const casaL={x:-3562.7,z:-1277.9,t:0xe8e3d5,filas:2,h:6.24,ancho:8.913,
 p:[[7.1,-3.3],[2.3,-6.1],[-.6,-1.1],[-3.6,-2.8],[-7.2,3.3],[.5,7.8]]}
const esquina={x:-3573.1,z:-1284.4,t:0xddd6c8,filas:2,h:6.24,ancho:14.4,frente:4,salida:.61,
 p:[[-2.5,6.8],[.4,.9],[6.3,3.7],[9.7,-3.3],[-3.4,-9.6],[-9.6,3.4]]}
const retiro={x:-3599.3,z:-1221.7,t:0xe7dfd4,filas:2,h:6.24,ancho:9.1,
 p:[[2.4,6.2],[6.4,-2],[-2.4,-6.2],[-6.3,1.9]]}

function puerta(d,q,k){
 const [x,z]=q.p[k],[u,v]=q.p[k+1]
 const a=atan2(z-v,u-x)
 d.orientar(q.x,q.z)
 const b=(t,y,r,w,h,f,c)=>d.caja((x+u)/2+cos(a)*t+sin(a)*r,y,(z+v)/2-sin(a)*t+cos(a)*r,w,h,f,a,c)
 b(0,1.149,.167,2.016,3.316,.263,0xd4cebe)
 b(0,1.207,.318,1.701,2.917,.112,0x4b4943)
 b(0,2.865,.598,2.501,.167,1.246,0xefede6)
 if(d.detalle){
  b(.171,1.382,.398,1.176,2.528,.079,0x6e5950)
  b(-.597,1.622,.415,.298,1.898,.089,0x6f7979)
  b(-.239,1.356,.506,.061,.557,.079,0xa69987)
 }
 d.orientar()
}
function paso(d,u,v,w,f,jardin=false){
 d.orientar(...punto(u,v),A)
 if(jardin){
  d.caja(0,-.019,0,w,.64,f,0,0xbeb6a4)
  d.caja(0,.307,0,w+.044,.074,f+.037,0xe2e0d8)
  const n=Math.ceil(w/(d.detalle?.54:1.272))
  for(let j=0;j<n;j++)d.esfera(w*((j+.5)/n-.5),.391,0,w*.528/n,.286,.368,j%2?0x576f49:0x658857)
 }else d.adoquin(0,0,w,f,0xbcb1a0)
 d.orientar()
}
function acceso(d,q){
 if(q===claudia){
  paso(d,2.62,-22.489,5.124,4.51)
  paso(d,7.774,-22.421,2.635,4.504)
  paso(d,11.563,-21.674,3.834,.809,true)
 }else if(q===esquina){
  paso(d,-32.223,-34.381,3.778,4.674)
  paso(d,-32.223,-39.416,3.778,2.177)
  paso(d,-26.593,-26.271,5.967,.793,true)
 }else if(q===casaL){
  puerta(d,q,4)
  paso(d,-11.792,-24.982,2.241,8.781)
  paso(d,-8.805,-23.981,2.969,.737,true)
 }else{
  puerta(d,q,2)
  paso(d,-29.924,30.69,10.096,1.979)
  paso(d,-28.805,33.58,4.257,.837,true)
 }
}

// El codo de la casa de la carrera y la pared de la casa de la calle
// comparten parte del lindero. Se reservan ahí los paños sin huecos.
function sinVanos(d,q){
 const [k,l]=q===esquina?[0,1]:[2,3]
 const pared=i=>{
  const [x,z]=q.p[i],[u,v]=q.p[i+1]
  return atan2(z-v,u-x)
 }
 const a=pared(k),b=pared(l)
 return {...d,caja(x,y,z,w,h,f,angulo,c){
  if(angulo!==a&&angulo!==b)d.caja(x,y,z,w,h,f,angulo,c)
 }}
}
function ficha(q,id,n,dir,fuente,alcance,desde,hacia,alta){
 const [u,v]=punto(alta[0],alta[1])
 const base=destinoPlanta(q,id,n,dir,fuente,alcance,punto(...desde),punto(...hacia),[u,alta[2],v])
 return {...base,dibujar(d){
  base.dibujar(q===casaL||q===esquina?sinVanos(d,q):d)
  acceso(d,q)
 }}
}
const numeracion='https://miciudad.barranquilla.gov.co/server/rest/services/catastro/datosabiertos/MapServer/105'
export const villaEsquina50=[
 ficha(claudia,'villa-claudia-marcela','Edificio Claudia Marcela · probable','Carrera 50 con calle 100',
  'https://www.google.com/maps/search/?api=1&query=Edif%20Claudia%20Marcela&query_place_id=ChIJ07hXGFIs9I4RkpMe5OJG41Q',
  'Marcador en la planta de cuatro pisos · sin placa ni foto de fachada confirmadas',
  [14.412,-7.228],[6.656,-24.746],[17.442,-19.71,24.463]),
 ficha(casaL,'villa-50-100-36','Casa en L de la carrera 50','Carrera 50 #100-36 · probable',
  numeracion,'Dos niveles en el mapa · acceso y fachada estimados, sin foto',
  [-7.759,-7.709],[-11.467,-29.281],[-5.162,-21.853,22.786]),
 ficha(esquina,'villa-101-50-16','Esquina de la calle 101','Calle 101 #50-16 · probable',
  numeracion,'Patio en ángulo y dos niveles · acceso y alzados estimados, sin foto',
  [-45.384,-22.639],[-30.321,-35.482],[-33.146,-21.441,24.976]),
 ficha(retiro,'villa-101-49c','Casa retirada de la calle 101','Calle 101 junto al #49C-154',
  'https://www.openstreetmap.org/way/751585028',
  'Dos niveles en el mapa · placa individual ambigua, frente pendiente de foto',
  [-43.551,34.499],[-24.912,30.619],[-29.259,31.476,20.678])
]
