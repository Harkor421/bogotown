// Alzados estimados a partir de plantas de OpenStreetMap.
// Fuentes y límites de identificación en rioTramos53.md.
import {destinoPlanta} from './plantasNorte.js'
import {cota} from './terreno.js'

const {atan2,hypot,sin,cos,round}=Math
const cal=0xf6f1e7,arena=0xc3b7a6,gris=0x5b6564,vidrio=0x536976
const elevada=[[-5.5,-11.1],[-6.1,-3.1],[-1.5,-2.4],[-1.9,0.6],[-2.5,0.5],[-2.9,2.4],[3.4,3.4],[5.4,-10.6],[-0.3,-11],[-0.4,-10.4]]
// OSM, slug, nombre, vía, placa próxima, centro, altura, pisos, tono, lado visible,
// planta relativa, medianeras, punto de observación, objetivo y vista elevada.
const filas=[
 [674225215,'53-baja','Pieza baja del 91-94',53,'91-94',-2446.2,-1392.1,3.33,0,0xe3d6c1,0,
  [[-7.2,4.6],[0.1,8.5],[7.2,-4.5],[2.5,-7],[0.9,-4],[-1.8,-5.4]],
  [],[-2450.668,-1379.176],[-2449.75,-1385.55],[-2450.914,21.174,-1375.845]],
 [674225222,'53-entrante','Entrante de la 53',53,'92-59',-2482.2,-1363.8,6.24,2,0xecddc9,14,
  [[0.1,-2.1],[0.2,-6.7],[-5,-6.9],[-5.3,-1.8],[-4.5,-1.8],[-5.7,9],[-6.3,9.1],[-6.5,13.6],[-2.1,13.9],[5,6.8],[5.6,4.1],[8.4,2.7],[8.5,-1.1],[10.6,-1.7],[10.7,-5],[4.8,-15.2],[4.3,-2.5]],
  [],[-2467.986,-1385.682],[-2474.45,-1373.9],[-2466.187,32.052,-1388.394]],
 [674225223,'53-escalon','Casa de cubierta escalonada',53,'92-99',-2509,-1368.4,6.24,2,0xe5ceba,4,
  [[-7.3,10.6],[3.4,11.4],[4.3,0.5],[6.4,0.7],[7.3,-10.6],[-5.6,-11.6]],
  [],[-2507.963,-1395.492],[-2508.15,-1379.5],[-2501.881,25.375,-1394.269]],
 [674225227,'53-92-75','Casa junto al 92-75',53,'92-75',-2495.4,-1367.5,6,0,0xf3e8d8,10,
  [[-7,1.3],[-7.7,9.6],[6,10.7],[6.7,2.5],[7.5,-7],[5.1,-7.2],[5.2,-8.6],[1.2,-8.9],[1.3,-9.7],[-1.7,-10],[-1.7,-10.3],[-5.7,-10.7],[-6,-6.6],[-4.7,-6.5],[-5.4,1.4]],
  [],[-2493.257,-1392.536],[-2499.1,-1378],[-2491.309,28.264,-1389.993]],
 [674225228,'53-92-43','Frente retirado de la 53',53,'92-43',-2468.1,-1353.1,6,0,0xded6cd,6,
  [[-9.6,7.2],[2.5,11.7],[6.9,0],[0.4,-2.4],[1,-4.1],[2.2,-3.7],[4.3,-9.2],[-2.4,-11.7]],
  [1],[-2462.838,-1383.747],[-2467.15,-1363.55],[-2456.938,25.375,-1381.531]],
 [674225229,'53-92-25','Esquina junto a la 92',53,'92-25',-2453.2,-1352.3,6.24,2,0xeee8d5,1,
  [[1,12.9],[10.7,-7.4],[3.2,-10.9],[-1.4,-1.2],[-3.9,-2.4],[-4.6,-1],[-4.9,-1.2],[-8.4,6],[-9.8,5.3],[-10.8,7.3]],
  [8],[-2437.462,-1373.046],[-2446.25,-1361.45],[-2437.295,33.8,-1372.968]],
 [675028705,'53-91-78','Casa de tres fondos',53,'91-78',-2422.3,-1383.9,6.24,2,0xe6d8c9,7,
  [[0.2,12.2],[10.3,-6.6],[2,-11],[0.1,-7.6],[-2.1,-8.8],[-4.4,-4.6],[-2,-3.3],[-8,7.8]],
  [4,5,6],[-2430.743,-1369.76],[-2426.2,-1373.9],[-2427.186,24.433,-1367.083]],
 [675028706,'53-91-60','Un nivel en la 53',53,'91-60',-2407.5,-1380.7,3.12,1,0xf2eada,9,
  [[2,13.5],[12.1,-6.7],[5.1,-10.2],[3.2,-6.3],[-1.2,-8.4],[-2.7,-5.5],[-5.3,-6.8],[-8.3,-0.9],[-3,1.7],[-6.7,9.3]],
  [],[-2412.783,-1358.877],[-2409.85,-1369.3],[-2412.489,25.375,-1358.699]],
 [675028708,'92-larga','Frente largo de la 92',92,'',-2438.3,-1342.2,12.48,4,0xede5d4,3,
  [[10.5,-9.4],[4.5,-13.4],[-10.6,9.5],[-4.6,13.4]],
  [],[-2425.713,-1337.053],[-2435.35,-1340.2],[-2429.259,32.848,-1331.987]],
 [675179476,'54-fondo','Pieza de fondo de la 54',54,'',-2457.2,-1427,6,0,0xd7c8b5,1,
  [[10,9.4],[13.7,0.6],[-10,-9.4],[-13.7,-0.7]],
  [],[-2444.673,-1458.903],[-2455.35,-1431.4],[-2453.995,21.755,-1433.604]],
 [675179479,'54-costado','Casa al costado de Gaitana',54,'',-2458.9,-1444.2,6.24,2,0xf3eadf,1,
  [[3.3,6.9],[7.2,-2.3],[-3.4,-6.8],[-7.3,2.4]],
  [],[-2448.043,-1460.547],[-2457,-1448.75],[-2453.542,25.375,-1463.227]],
 [675179484,'54-estrecha','Casa estrecha de la 54',54,'91-95',-2412.2,-1417.9,6.24,2,0xddd2bd,3,
  [[0,-6.4],[-5.3,3.5],[-0.1,6.3],[5.2,-3.6]],
  [0,2],[-2399.091,-1435.552],[-2409.6,-1422.9],[-2404.472,25.375,-1438.585]],
 [675622460,'53-junto-arco','Costado del dúplex',53,'',-2430.2,-1385.4,6,0,0xdbc6b8,0,
  [[-7.7,5.7],[-0.5,9.5],[5.5,-1.8],[3.4,-3],[5.5,-6.9],[0.5,-9.5]],
  [1,2,3,5],[-2439.047,-1373.787],[-2434.3,-1377.8],[-2436.826,24.585,-1372.416]]
]

function lado(p,j){
 const [x,z]=p[j],[u,v]=p[(j+1)%p.length]
 const w=hypot(u-x,v-z),a=atan2(z-v,u-x)
 return {x:(x+u)*.5,z:(z+v)*.5,w,a,c:cos(a),s:sin(a)}
}

// Se usan los mismos ejes de ventana que en plantasNorte. Las piezas
// adosadas conservan medianeras ciegas junto a la huella vecina.
function viseras(d,q,j,modo=0,alta=false){
 const {x,z,w,a,c,s}=lado(alta?elevada:q.p,j)
 const b=(u,y,v,l,h,f,t)=>d.caja(x+u*c+v*s,(alta?3.12:0)+y,z-u*s+v*c,l,h,f,a,t)
 if(alta)b(0,3.046,.011,w,.164,.191,cal)
 if(w<2.79)return
 const n=Math.max(1,round(w/4.33)),paso=w/n
 for(let k=0;k<(alta?1:q.filas);k++){
  const y=k*q.h/q.filas
  if(k||alta)b(0,y+.137,.046,w,.181,.183,arena)
  for(let i=0;i<n;i++){
   const u=paso*(i+.5)-w*.5,l=Math.min(2.022,paso*.468)
   if(alta){
    b(u,1.713,.029,l+.176,1.776,.112,arena)
    b(u,1.713,.112,l,1.573,.071,vidrio)
    if(d.detalle)b(u,1.713,.167,.052,1.573,.06,cal)
   }
   if(modo===3){
    // Calle 92. Los parasoles se orientan en parejas.
    const s=i%2?-1:1
    b(u-s*(l*.5+.212),y+1.633,.245,.134,2.206,.593,arena)
    b(u,y+2.702,.242,l+.824,.159,.647,cal)
    b(u,y+.793,.131,l+.685,.156,.31,cal)
    if(d.detalle)for(let f=0;f<4;f++)
     b(u-s*(l*.5+.082-f*.123),y+1.708,.451,.043,1.936,.169,gris)
   }else if(modo===2){
    b(u,y+.817,.154,l+.307,.133,.416,cal)
    b(u,y+2.658,.157,l+.307,.159,.429,arena)
    if(d.detalle)for(let g=0;g<4;g++)b(u,y+2.544-.099*g,.236,l+.088,.044,.117,cal)
   }else{
    b(u,y+2.706,.197,l+.717,.137,.521,modo?cal:arena)
    if(d.detalle&&modo&&k===0){
     const r1=x+c*u+s*.207,r2=z-s*u+c*.207
     d.verja(r1,y+1.716,r2,l,1.598,.044,a,gris)
    }
   }
  }
 }
}

function alaSuperior(d,q){
 d.superficie(0,3.12,0,'92-99 · planta alta',T=>{
  const s=new T.Shape()
  elevada.forEach(([x,z],j)=>j?s.lineTo(x,-z):s.moveTo(x,-z))
  s.closePath()
  return {geometria:new T.ExtrudeGeometry(s,{depth:3.12,bevelEnabled:false}).rotateX(-Math.PI/2)}
 },0xeedec7)
 for(let i=0;i<elevada.length;i++)viseras(d,q,i,0,true)
 // Solo el perímetro del ala posterior conserva cubierta a media altura.
 for(const i of [0,1,2]){
  const {x,z,w,a,c,s}=lado(q.p,i)
  d.caja(x-.093*s,3.313,z-.093*c,w,.409,.133,a,arena)
  d.caja(x-.093*s,3.542,z-.093*c,w+.012,.055,.177,a,cal)
 }
}

function parterre(d,q,j,signo){
 const {x,z,w,a,c,s}=lado(q.p,j)
 const u=x+.273*signo*w*c+1.282*s,v=z-.273*signo*w*s+1.282*c
 const y=cota(q.x+u,q.z+v)-cota(q.x,q.z)
 const largo=Math.min(4.397,.372*w)
 d.caja(u,y+.093,v,largo,.549,.873,a,arena)
 d.caja(u,y+.377,v,largo+.094,.074,.96,a,cal)
 d.caja(u,y+.431,v,largo-.069,.047,.81,a,0x5a4932)
 const n=Math.ceil(largo/.447)
 for(let k=0;k<n;k++){
  const b=largo*((k+.5)/n-.5)
  d.mata(u+c*b,y+.452,v-s*b,.569+.139*sin(2.83*k),a+k,0x5d8642)
 }
}

function pieza([osm,clave,nombre,via,placa,x,z,h,pisos,t,j,p,medianeras,calle,mira,arriba],k){
 const doble=osm===674225223,bloque=osm===675028708,fondo=osm===675179476
 const ladoVista=lado(p,j)
 const q={x,z,p,h:doble?3.12:h,filas:doble?1:pisos||round(h/3.12),ancho:ladoVista.w,medianeras,t}
 const dir=(bloque?'Calle 92 · cerca de la 53':'Carrera '+via+(placa?' · cerca del '+placa:''))+' · Altos de Riomar'
 const dato=pisos?pisos+' '+(pisos===1?'nivel':'niveles')+' en el mapa.':'Altura provisional sin conteo de pisos.'
 const diferencia=doble?' La planta alta ocupa solo el frente.':fondo?' Cuerpo posterior visto entre las casas.':''
 const alcance=dato+diferencia+' Alzado estimado. Fachadas y accesos pendientes de foto.'
 const f=destinoPlanta(q,'riomar-'+clave,nombre,dir,'https://www.openstreetmap.org/way/'+osm,alcance,calle,mira,arriba)
 // Dirigir el encuadre a la carpintería visible del primer nivel.
 const giro={'53-baja':-.0189,'53-92-25':.0725,'53-91-78':-.0032,'53-junto-arco':-.0977}
 f.a+=giro[clave]||0
 f.radio=97
 f.edificio.h=f.alturaJuego=h
 f.pisosJuego=pisos
 const dibujar=f.dibujar
 f.dibujar=d=>{
  dibujar(d)
  d.orientar(x,z,0)
  viseras(d,q,j,bloque?3:k%3)
  if(doble)alaSuperior(d,q)
  if(osm===674225222)viseras(d,q,1,2)
  if(osm===674225227)viseras(d,q,6,2)
  if(osm===674225229)viseras(d,q,0,0)
  if(bloque||[2,4,7,10].includes(k))parterre(d,q,j,1)
  if(bloque||[5,11].includes(k))parterre(d,q,j,-1)
  d.orientar()
 }
 if(doble){
  f.elevacion=-.071
  f.perspectivas.push({vista:'retiro',nombre:'Ala de una planta',
   origen:[x,z],ojo:[-2517.632,15.779,-1356.953],rumbo:.655,inclinacion:.78,campo:58})
 }
 if(bloque){
  f.perspectivas.push({vista:'calle',nombre:'Los cuatro niveles',
   origen:[x,z],ojo:[-2415.227,2.147,-1351.035],rumbo:-1.887,inclinacion:-.257,campo:68})
 }
 return f
}

export const rioTramos53=filas.map(pieza)
