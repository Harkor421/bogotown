// Las dos aceras de la carrera 54. Las placas orientan la búsqueda y
// las cámaras. Las ventanas son tentativas. Véase rioCasas54.md.
import {destinoPlanta} from './plantasNorte.js'
import {cota} from './terreno.js'

const {atan2,cos,sin,hypot,round,min}=Math
const nivelAlto=[[9.2,-5.1],[3.8,-7.6],[5.2,-10.6],[2.1,-12.1],[-1.4,-5.3],[0.4,-4.4],[-3.9,4],[-5.7,3.1],[-7.3,6.1],[-2.8,8.4],[-3,8.7],[-0.3,10.1],[2,5.2],[3.8,6.1]]
// OSM, placa cercana, descripción, centro, color, lados hacia vía,
// medianeras, planta local, punto de calle, objetivo y vista superior.
const casas=[
 [675030006,'91-67','Patio hacia la curva',-2390.8,-1398.3,0xe4dac9,[1],[],
  [[-0.1,12.1],[9.7,-7.4],[0.1,-12.2],[-9.7,7.3]],
  [-2375.784,-1422.411],[-2383.529,-1406.918],[-2372.137,25.172,-1420.355]],
 [675030007,'91-79','Entrante de tres paños',-2406.7,-1405.5,0xd8cec2,[1,3,5],[6],
  [[1.2,13.4],[11.9,-6.4],[5.8,-9.6],[4.7,-7.6],[0.8,-9.7],[1.9,-11.7],[-1.3,-13.4],[-11.9,6.5]],
  [-2390.092,-1430.477],[-2398.757,-1413.979],[-2386.449,25.172,-1428.422]],
 [675030008,'91-95','Cuerpo estrecho',-2422.9,-1414.9,0xf5eee0,[1],[0,2],
  [[-0.2,10.4],[8.5,-5.9],[0.1,-10.4],[-8.6,6]],
  [-2406.308,-1439.617],[-2415.943,-1421.622],[-2402.664,25.172,-1437.564]],
 [675030009,'91-113','Casa en L',-2432.9,-1422,0xe8d5b6,[1,3],[0],
  [[0.8,12.7],[10.6,-7.2],[4.7,-10],[1.8,-4.1],[-3.6,-6.8],[-10.5,7.3]],
  [-2419.314,-1446.537],[-2426.586,-1431.234],[-2415.556,25.172,-1444.703]],
 [675030012,'91-124','Casa después de los arcos',-2418.2,-1466.1,0xeadfc9,[3],[],
  [[0.2,10.1],[8.7,-5.2],[-0.1,-10],[-8.6,5.2]],
  [-2424.832,-1449.233],[-2420.341,-1457.3],[-2428.596,23.573,-1451.068]],
 [675030013,'91-108','Terraza y ala alta',-2402.5,-1460.9,0xede8dc,[7,1],[],
  [[-1.3,12.5],[2.1,5.4],[3.9,6.3],[9.4,-5.2],[4,-7.7],[5.4,-10.7],[-0.5,-13.5],[-10.9,8]],
  [-2410.861,-1442.189],[-2407.205,-1449.996],[-2414.514,23.573,-1444.247]],
 [675030014,'91-94','Planta con fondo recortado',-2390.8,-1451.6,0xe0cfbe,[5],[],
  [[2.2,10.1],[8.1,-1],[1.7,-4.4],[3.3,-7.3],[-2.1,-10.1],[-9.6,3.8]],
  [-2397.703,-1434.773],[-2392.89,-1443.795],[-2401.346,23.573,-1436.825]],
 [675030015,'91-76','Dos alineaciones',-2375.9,-1448.2,0xe9e7dc,[7,1],[5],
  [[-4,9.7],[-2.7,7],[2.8,9.8],[11.1,-6],[0.1,-11.6],[-7.4,2.8],[-9,2],[-11.1,6]],
  [-2385.111,-1427.675],[-2376.561,-1440.129],[-2388.756,23.573,-1429.728]],
 [675030016,'91-46','Casa oblicua de la curva',-2348.2,-1434.1,0xd8ceb6,[2,3],[0],
  [[9.7,8.3],[5.2,-11.7],[-9.7,-8.3],[-5.2,11.7]],
  [-2371.943,-1420.237],[-2354.355,-1426.664],[-2377.378,23.573,-1423.298]],
 [675030017,'91-28','Frente junto al giro',-2335,-1421.7,0xe2dac8,[2],[1],
  [[11.4,-5.1],[3.6,-11.9],[-11.4,5.2],[-3.7,12]],
  [-2346.569,-1402.982],[-2339.787,-1410.667],[-2349.949,23.573,-1405.47]],
 [675030018,'54-11','Casa del cruce',-2317.8,-1410.4,0xede6df,[0,3],[],
  [[-1.1,15.2],[14.5,-4.9],[0.9,-15.2],[-14.6,4.9]],
  [-2302.58,-1401.301],[-2309.812,-1406.911],[-2305.018,23.573,-1397.901]],
]

const arena=0xcec3ad,claro=0xf3eee2,vidrio=0x4a636a,metal=0x777a71
function lado(d,q,p,i,base,alto,filas,variante){
 const [a,b]=p[i],[m,n]=p[(i+1)%p.length]
 const l=hypot(m-a,n-b),r=atan2(b-n,m-a)
 const u=(a+m)*.5*cos(r)-(b+n)*.5*sin(r)
 const v=(a+m)*.5*sin(r)+(b+n)*.5*cos(r)
 const nivel=x=>cota(q.x+(u+x)*cos(r)+v*sin(r),q.z-(u+x)*sin(r)+v*cos(r))-cota(q.x,q.z)
 const c=(x,y,z,w,h,f,t=claro)=>d.caja(u+x,y,v+z,w,h,f,0,t)
 d.orientar(q.x,q.z,r)
 c(0,alto-.067,.025,l,.167,.117)
 if(!base)c(0,-.276,.019,l,1.528,.095,arena)
 if(l<2.6){d.orientar();return}
 const ritmo=q.ritmo,modulos=Math.max(1,round(l/[4.295,3.177,3.888,3.519][ritmo]))
 const ancho=l/modulos,paso=(alto-base)/filas
 for(let k=0;k<filas;k++){
  if(k)c(0,base+k*paso+.071,.086,l,.149,.194)
  for(let j=0;j<modulos;j++){
   const x=ancho*(j+.5)-l*.5
   const altura=base+k*paso+1.688+(base||k?0:nivel(x)*.477)
   const w=min(ancho*[.551,.65,.494,.579][ritmo],variante?2.267:1.824)
   const h=[1.244,1.498,1.622,1.448][ritmo]
   c(x,altura,.048,w+.161,h+.157,.154,variante?metal:arena)
   c(x,altura,.127,w,h,.075,[vidrio,0x576667,0x435058,0x596e74][ritmo])
   c(x,altura-h*.5-.045,.163,w+.212,.113,.348)
   if(d.detalle){
    c(x,altura,.173,.047,h,.052)
    if(ritmo!==2)c(x,altura+h*.227,.178,w,.038,.054)
    if(ritmo===2||ritmo===0)for(const e of [-.5,.5])c(x+w*e,altura,.173,.091,h+.262,.148)
    if(ritmo===3&&k)for(let e=0;e<4;e++)c(x,altura+h*.5-e*.082,.196,w,.051,.084,arena)
    if(variante)c(x,altura+h*.5+.114,.201,w+.317,.12,.598)
    else if(k===0&&!base)d.verja(u+x,altura,v+.225,w-.073,h-.046,.038,0,metal)
   }
  }
 }
 // Los jardines quedan al lado de los paños y no invaden las esquinas.
 if(!base&&l>=4.99&&ritmo!==3){
  const x=variante?-l*.269:l*.269,y=nivel(x)+.427
  c(x,y-.295,.561,1.958,.537,.824,arena)
  c(x,y,.56,2.029,.09,.911)
  c(x,y+.045,.561,1.865,.036,.799,0x634b3c)
  for(let j=-1;j<=1;j++)d.mata(u+x+j*.562,y+.063,v+.561,.551+.063*j,1.437*j,0x577743)
 }
 d.orientar()
}
function retranqueo(d,q){
 // El contorno de catorce vértices solo ocupa parte de la planta baja.
 d.orientar(q.x,q.z,0)
 d.superficie(0,3.12,0,'91-108 · segundo nivel',T=>{
  const p=new T.Shape()
  nivelAlto.forEach(([x,z],i)=>i?p.lineTo(x,-z):p.moveTo(x,-z))
  p.closePath()
  return {geometria:new T.ExtrudeGeometry(p,{depth:3.12,bevelEnabled:false}).rotateX(-Math.PI/2)}
 },0xf3eddf)
 const [x,z]=q.p[7],[m,n]=q.p[0]
 const w=hypot(m-x,n-z),a=atan2(z-n,m-x)
 d.caja((x+m)*.5,3.299,(z+n)*.5,w,.363,.153,a,claro)
 d.caja((x+m)*.5,4.134,(z+n)*.5,w,.042,.053,a,metal)
 if(d.detalle){
  for(let k=0;k<=10;k++)d.caja(x+(m-x)*k/10,3.795,z+(n-z)*k/10,.047,.68,.044,a,metal)
  d.verja((x+m)*.5,3.796,(z+n)*.5,w,.649,.043,a,metal)
 }else d.caja((x+m)*.5,3.788,(z+n)*.5,w,.657,.037,a,arena)
 d.orientar()
 for(let j=0;j<nivelAlto.length;j++)lado(d,q,nivelAlto,j,3.12,6.24,1,0)
}
function casa([osm,placa,texto,x,z,t,frentes,medianeras,p,calle,mira,arriba]){
 const k=osm-675030000
 const sinPisos=k===6||k===7||k===18,h=sinPisos?6:6.24
 const nombre=texto+' · '+placa
 const dir=(k===18?'Calle 91':'Carrera 54')+' · cerca del '+placa+' · Altos de Riomar'
 const fuente='https://www.openstreetmap.org/way/'+osm
 const datos=k===13?'Dos niveles con contornos distintos.':sinPisos?
  'Altura provisional de seis metros, sin conteo de pisos.':'Dos pisos según el mapa.'
 const alcance=datos+' Planta y placa cercana. Alzado estimado y acceso sin identificar.'
 const [i]=frentes,[a,b]=p[i],[m,n]=p[(i+1)%p.length]
 const q={x,z,p,ritmo:k%4,h:k===13?3.12:h,filas:k===13?1:2,ancho:hypot(m-a,n-b),t,
  medianeras:[...frentes,...medianeras]}
 const ficha=destinoPlanta(q,'riomar-54-planta-'+placa,nombre,dir,fuente,alcance,calle,mira,arriba)
 const dibujar=ficha.dibujar
 ficha.dibujar=d=>{
  dibujar(d)
  for(const j of frentes)lado(d,q,p,j,0,q.h,q.filas,k%2)
  if(k===13)retranqueo(d,q)
 }
 ficha.radio=101
 ficha.alturaJuego=h
 ficha.pisosJuego=sinPisos?0:2
 ficha.edificio.h=h
 if(k===13){
  ficha.elevacion=-.123
  ficha.perspectivas[0].inclinacion=atan2(arriba[1]-.657*h,hypot(arriba[0]-x,arriba[2]-z))
  ficha.perspectivas.push({vista:'retiro',nombre:'Quiebre de la segunda planta',origen:[x,z],
   ojo:[-2415.152,10.834,-1446.064],rumbo:atan2(8.072,5.999),inclinacion:.586,campo:44})
 }
 // Las vistas rasantes muestran ambos lados de la curva.
 if(k===7||k===13||k===17){
  const [u,y,v]=k===7?[-2412.447,8.747,-1443.087]:k===13?[-2383.744,9.272,-1426.904]:[-2352.215,9.796,-1407.125]
  ficha.perspectivas.push({vista:'acera',nombre:'Alineación de la cuadra',origen:[u,v],ojo:[u,y,v],
   rumbo:atan2(mira[0]-u,v-mira[1]),inclinacion:atan2(y-2.43,hypot(mira[0]-u,v-mira[1])),campo:54})
 }
 return ficha
}
export const rioCasas54=casas.map(casa)
