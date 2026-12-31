// Carreras 55 y 56, la esquina de la 94 y una pieza en la 53.
// Contornos de OpenStreetMap. Ver el estado de cada frente en rioCasas55.md.
import {destinoPlanta} from './plantasNorte.js'
import {cota} from './terreno.js'

const {atan2,hypot,sin,cos,round}=Math
const cal=0xf4eee3,arena=0xcabcaa,gris=0x686b66,azul=0x586c71
const alta=[[11.6,-6.6],[3.7,-10.8],[-1.3,-0.8],[1.6,0.6],[1.4,1],[4.6,2.6],[3.6,4.3],[3.8,4.4],[4.4,3.3],[5.8,4]]
// Huella, vía, placa cercana, nombre, centro, altura, pisos conocidos,
// color, lado hacia la vía, contorno relativo, cámara, objetivo y vista alta.
const casas=[
 [675029992,'Carrera 55','91-44','Casa de frente corto',-2297.8,-1486.8,6.24,2,0xece1d7,3,
  [[0.6,7.8],[7.8,-1.4],[-0.6,-7.8],[-7.8,1.3]],
  [-2307.15,-1472.15],[-2301.4,-1482.25],[-2310.687,25.375,-1474.603]],
 [675029993,'Carrera 56','91-123','Lindero de Montpellier',-2344.2,-1558.2,9.36,3,0xf1efe8,0,
  [[11.2,-3.6],[1.9,-11.5],[-11.2,3.6],[-1.8,11.6]],
  [-2327.54,-1577.9],[-2337.65,-1565.75],[-2332.292,25.375,-1581.019]],
 [675029994,'Carrera 56','91-107','Paño al final de la curva',-2331,-1547.4,6.24,2,0xe7d3bd,0,
  [[11.1,-5],[2.7,-11.8],[-11.1,4.9],[-2.7,11.7]],
  [-2312.586,-1569.238],[-2324.55,-1556.199],[-2317.927,25.375,-1572.431]],
 [675029995,'Carrera 56','91-91','Casa con antejardín profundo',-2319.7,-1540,6,0,0xdfd6c5,0,
  [[11.9,-5.2],[1.9,-12.8],[-11.9,5.1],[-1.8,12.7]],
  [-2306.394,-1565.536],[-2312.8,-1549],[-2306.608,25.375,-1565.664]],
 [675029996,'Carrera 55','91-60','Casa baja de la 55',-2309.6,-1501,3.12,1,0xeae5dc,3,
  [[-2.7,11.6],[10.5,-5.6],[2.6,-11.5],[-10.6,5.6]],
  [-2320.331,-1481.337],[-2316.25,-1492.4],[-2325.434,25.375,-1484.9]],
 [675029997,'Carrera 55','91-72','Volumen con entrante al fondo',-2323.8,-1506.9,9.36,3,0xe1c5ab,5,
  [[-0.7,11.3],[4.8,3.8],[0.2,0.5],[6,-7.5],[0.7,-11.4],[-10.6,4.1]],
  [-2337.295,-1493.182],[-2329.45,-1499.2],[-2337.499,25.375,-1493.325]],
 [675029998,'Carrera 55','91-86','Casa de dos orientaciones',-2335.5,-1517.8,6,0,0xf0e7da,3,
  [[0.1,14.3],[14,-7.2],[-1.5,-15.7],[-13.6,7.4]],
  [-2343.789,-1498.056],[-2342.25,-1506.95],[-2349.224,25.375,-1501.086]],
 [675029999,'Carrera 55','91-102','Frente junto al quiebre',-2351.2,-1524.8,6.24,2,0xded6ca,3,
  [[-0.3,14.2],[11.1,-8.9],[0.2,-14.2],[-11.2,8.9]],
  [-2362.9,-1508.711],[-2356.95,-1513.25],[-2363.118,25.375,-1508.833]],
 [675042883,'Carrera 56','91-120','Frente en la acera norte',-2315.9,-1594.3,6,0,0xdbd0bd,3,
  [[-0.6,14.1],[12.4,-6.9],[0.7,-14.1],[-12.4,6.9]],
  [-2323.666,-1575.862],[-2322.4,-1583.8],[-2329.007,25.375,-1579.055]],
 [675042891,'Calle 94','56-53','Esquina de la 94',-2342.4,-1649.6,6,0,0xeee3d1,0,
  [[1.8,14.2],[15.4,-7.2],[-3.2,-16.7],[-13,8.5]],
  [-2328.546,-1637.568],[-2333.944,-1646.009],[-2323.875,30.45,-1642.771]],
 [675179511,'Carrera 55','91-124','Casa de dos cuerpos',-2368.6,-1528.7,6.24,2,0xe6daca,4,
  [[0.1,-5.5],[-2.2,-6.7],[-7,2.3],[-8.8,1.3],[-11.4,6.15],[-6.5,8.75],[-4.4,4.7],[2,8.1],[4.5,3.5],[5.9,4.2],[11.8,-6.7],[3.2,-11.2]],
  [-2370.9,-1513.17],[-2369.8,-1522.3],[-2372.6,23.79,-1517.3]],
 [682931719,'Carrera 53','','Pieza baja junto a Soho 53',-2454.7,-1403.7,3.33,0,0xd1cbbd,0,
  [[-8.2,1.4],[4,7.2],[8.1,-1.4],[-4,-7.2]],
  [-2464.68,-1384.542],[-2457.828,-1399.901],[-2459.67,25.375,-1382.558]]
]

function tramo(p,i){
 const [x,z]=p[i],[u,v]=p[(i+1)%p.length]
 const a=atan2(z-v,u-x)
 return {x:(x+u)*.5,z:(z+v)*.5,l:hypot(u-x,v-z),a,c:cos(a),s:sin(a)}
}

// Sin una puerta identificada, se dejan los huecos de plantasNorte.
// Los vuelos y la protección del sol se ajustan al ancho de cada tramo.
function perfil(d,p,i,motivo,h,n,subida=0){
 const {x,z,l,a,c,s}=tramo(p,i)
 const b=(u,y,v,w,g,f,t)=>d.caja(x+u*c+v*s,y+subida,z-u*s+v*c,w,g,f,a,t)
 const k=Math.max(1,round(l/4.33)),paso=l/k
 b(0,h-.111,.055,l,.178,.235,cal)
 if(l<2.79)return
 for(let j=0;j<n;j++){
  const y=h*j/n
  if(j||subida)b(0,y+.083,.049,l,.162,.166,arena)
  for(let t=0;t<k;t++){
   const u=paso*(t+.5)-l*.5,w=Math.min(paso*.468,2.022)
   if(subida){
    b(u,y+1.713,.032,w+.176,1.763,.114,arena)
    b(u,y+1.713,.117,w,1.573,.067,azul)
    if(d.detalle)b(u,y+1.713,.171,.046,1.573,.059,cal)
   }
   if(motivo===0||motivo===2){
    b(u,y+2.648,.192,w+.533,.126,.568,motivo===0?cal:arena)
    if(d.detalle&&motivo===2)for(const signo of [-1,1])
     b(u+signo*.424*w,y+2.53,.156,.061,.169,.286,gris)
   }
   if(motivo===1||motivo===3){
    const signo=t%2?-1:1
    b(u+signo*(w*.5+.142),y+1.736,.131,.134,2.043,.326,cal)
    b(u,y+.827,.141,w+.387,.119,.354,arena)
    if(d.detalle&&motivo===1)
     for(let m=0;m<5;m++)b(u,y+2.486-m*.101,.213,w+.123,.048,.174,cal)
   }
   if(d.detalle&&motivo===3&&!j&&!subida)
    d.verja(x+u*c+.227*s,1.715,z-u*s+.227*c,w,1.58,.043,a,gris)
  }
 }
}

function jardin(d,q,i,signo){
 const {x,z,l,a,c,s}=tramo(q.p,i)
 const u=x+c*l*.26*signo+s*.935,v=z-s*l*.26*signo+c*.935
 const y=cota(q.x+u,q.z+v)-cota(q.x,q.z)
 d.caja(u,y+.086,v,2.586,.472,.856,a,arena)
 d.caja(u,y+.326,v,2.625,.072,.914,a,cal)
 d.caja(u,y+.373,v,2.483,.044,.784,a,0x665443)
 for(let j=-2;j<=2;j++)
  d.mata(u+c*.465*j,y+.392,v-s*.465*j,.583+.116*cos(j*2.23),a+j,0x628046)
}

function escalon(d){
 d.superficie(0,3.12,0,'91-124 · planta alta',T=>{
  const p=new T.Shape()
  alta.forEach(([x,z],i)=>i?p.lineTo(x,-z):p.moveTo(x,-z))
  p.closePath()
  return {geometria:new T.ExtrudeGeometry(p,{depth:3.12,bevelEnabled:false}).rotateX(-Math.PI/2)}
 },0xf0e7d9)
 for(let i=0;i<alta.length;i++)perfil(d,alta,i,2,3.12,1,3.12)
}

// Únicamente la tapia visible a la izquierda del portón del 91-141.
// Se corta antes de la jamba de Montpellier, que tiene su propio módulo.
const lindero=[[-2342.411,-1574.176],[-2348.962,-1564.341]]
function muro(d,q){
 // La parte baja que mira al paso de autos se mantiene ciega.
 perfil(d,q.p,1,0,6.24,2,3.12)
 const lado=tramo(q.p,1)
 d.caja(lado.x,3.109,lado.z,lado.l,.087,.156,lado.a,cal)
 const {x,z,l,a,c,s}=tramo(lindero,0)
 for(const [u,w,h] of [[-.366,.268,2.214],[.134,.732,2.638]]){
  d.caja(x-q.x+u*l*c,h*.5-.212,z-q.z-u*l*s,w*l,h+.424,.136,a,0xf4f1e9)
  d.caja(x-q.x+u*l*c,h+.007,z-q.z-u*l*s,w*l,.081,.205,a,arena)
 }
}

function casa([osm,via,placa,nombre,x,z,h,pisos,t,i,p,calle,mira,arriba],j){
 const dos=osm===675179511,junto=osm===675029993,esquina=osm===675042891
 const dir=via+(placa?' · cerca del '+placa:' · entre 91 y 94')+' · Altos de Riomar'
 const viaId=via.split(' ')[1]
 const id='riomar-'+viaId+'-tramo-'+(placa||'bajo')
 const niveles=pisos?pisos+' '+(pisos===1?'nivel':'niveles')+' en el mapa.':'Altura provisional sin conteo de pisos.'
 const nota=dos?' Dos plantas distintas. El ala baja se retira 62 cm del borde cartográfico.':
  junto?' Solo se distingue la tapia junto al portón de Montpellier.':
  esquina?' Margui es una pista de ubicación, pendiente de foto.':''
 const alcance=niveles+nota+' Alzado estimado. Acceso sin verificar.'
 const q={x,z,p,t,h:dos?3.12:h,filas:dos?1:pisos||round(h/3.12),ancho:tramo(p,i).l}
 if(junto)q.medianeras=[1]
 const ficha=destinoPlanta(q,id,nombre,dir,'https://www.openstreetmap.org/way/'+osm,alcance,calle,mira,arriba)
 ficha.alturaJuego=h
 ficha.edificio.h=h
 ficha.pisosJuego=pisos
 ficha.radio=102
 const dibujar=ficha.dibujar
 ficha.dibujar=d=>{
  dibujar(d)
  d.orientar(x,z,0)
  perfil(d,p,i,j%4,q.h,q.filas)
  if(esquina)perfil(d,p,1,1,q.h,q.filas)
  if(dos){
   perfil(d,p,6,1,q.h,q.filas)
   escalon(d)
  }
  if(junto)muro(d,q)
  if([0,2,4,5,7,9].includes(j))jardin(d,q,i,j%2?1:-1)
  d.orientar()
 }
 if(dos){
  ficha.elevacion=-.104
  ficha.perspectivas[0].inclinacion=atan2(arriba[1]-4.1,hypot(arriba[0]-x,arriba[2]-z))
  ficha.perspectivas.push({vista:'retiro',nombre:'Dos contornos superpuestos',
   origen:[x,z],ojo:[-2377.239,13.5,-1515.931],rumbo:.586,inclinacion:.517,campo:48})
 }
 if(junto){
  const {x:u,z:v,l,a,c,s}=tramo(lindero,0)
  ficha.solidos=[[[1,1],[1,-1],[-1,-1],[-1,1]].flatMap(([r,k])=>[
   u+r*.5*l*c+k*.074*s,v-r*.5*l*s+k*.074*c])]
  ficha.altosSolidos=[2.68]
  ficha.perspectivas.push({vista:'lindero',nombre:'Tapia junto a Montpellier',
   origen:[x,z],ojo:[-2334.71,2.061,-1577.696],rumbo:atan2(-10.476,-7.686),inclinacion:.042,campo:41})
 }
 return ficha
}

export const rioCasas55=casas.map(casa)
