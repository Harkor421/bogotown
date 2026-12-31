// Plantas de © colaboradores de OpenStreetMap. Ver rioPatios52.md.
import {destinoPlanta} from './plantasNorte.js'
import {cota} from './terreno.js'

const alta=[[9.4,0.3],[7.4,0],[-0.7,-5.7],[-4.6,0.4],[-4,0.8],[-5,2.3],[-5.7,1.8],[-6.2,5.5],[-7.9,5.3],[-8,6.8],[-9.2,6.8],[-9.6,10.9],[-2.4,12],[-2.3,11.3],[3.4,12.2],[3.3,12.5],[4.6,12.6],[5.4,6.7],[8.9,6.8]]
// ID de mapa, sufijo, título, posición aproximada, centro, color, arista vista,
// polígono en metros, paredes próximas, cámara exterior, objetivo y vista aérea.
const patios=[
 [674225216,'52b-92-100','Casa del retiro a la 52B','Carrera 52B · cerca del 92-100',
  -2594.1,-1259.6,0xe8d8c4,0,[[-6.3,8.9],[4.6,9.8],[6.2,-8.9],[-4.7,-9.8]],
  [],[-2593.41,-1240.633],[-2594.95,-1250.25],[-2586.15,22.4,-1246.268]],
 [674225242,'92-patio-corto','Casa del patio estrecho','Interior de la calle 92 entre 52B y 52C',
  -2490.9,-1263.4,0xd4cabd,0,[[-5.7,4.2],[-0.3,7],[5.6,-4.2],[0.2,-7]],
  [3],[-2503.494,-1228.356],[-2492.442,-1257.044],[-2487.2,22.4,-1259.3]],
 [674225245,'92-fondo-52c','Casa interior junto a la 52C','Interior de la calle 92 entre 52B y 52C',
  -2492.3,-1279.4,0xdfc8ae,2,[[-5.3,4],[-0.3,6.7],[5.4,-4],[0.3,-6.6]],
  [],[-2468.091,-1295.099],[-2489.45,-1284.7],[-2488.6,22.4,-1275.3]],
 [674225246,'92-fondo-52b','Casa tras el retiro de la 92','Calle 92 · cerca del 52B-17',
  -2501.2,-1253,0xe6e0cc,2,[[-0.1,-6.9],[-5.7,3.7],[0.1,6.8],[5.8,-3.8]],
  [],[-2484.588,-1240.927],[-2498.25,-1251.5],[-2497.5,22.4,-1248.9]],
 [674225247,'92-patio-medio','Casa del patio intermedio','Interior de la calle 92 entre 52B y 52C',
  -2497.5,-1268.3,0xeedfcf,0,[[-6.7,2.5],[1.6,6.9],[6.6,-2.5],[-1.7,-6.8]],
  [1],[-2512.659,-1229.607],[-2503.287,-1265.316],[-2493.8,22.4,-1264.2]],
 [674225254,'52b-92-52','Casa del doble quiebre','Carrera 52B · cerca del 92-52',
  -2547.7,-1253.6,0xe9d9bf,3,[[-4.4,-9.2],[-4.7,0.2],[-7.2,0.1],[-7.5,8.8],[6.9,9.3],[7.3,-3.9],[1.1,-4.1],[1.3,-9]],
  [],[-2546.347,-1234.207],[-2548,-1244.55],[-2539.75,22.4,-1240.268]],
 [674225255,'52b-entre-muros','Casa contigua al doble quiebre','Carrera 52B entre calles 92 y 94',
  -2531.7,-1249.3,0xdcd2c2,0,[[-7.3,7.8],[5.5,9],[7.2,-7.8],[-5.6,-9]],
  [],[-2536.686,-1232.888],[-2532.6,-1240.9],[-2523.75,22.4,-1235.968]],
 [674225257,'52b-92-68','Casa del frente desplazado','Carrera 52B · cerca del 92-68',
  -2562.4,-1252.9,0xefe5d9,2,[[-6.6,6.8],[-3,6.9],[-3.1,9.6],[6,9.9],[6.6,-9.3],[-6,-9.8]],
  [],[-2558.979,-1235.932],[-2560.95,-1243.15],[-2554.45,22.4,-1239.568]],
 [683405104,'52b-esquina-94','Esquina de la 52B con la 94','Calle 94 y carrera 52B',
  -2611.6,-1265.2,0xe5ddce,3,[[-7.9,1.1],[-8.1,6.7],[-10.1,6.6],[-10.4,12],[4.7,12.7],[5.5,6.8],[9.1,7],[10.3,-10.3],[5.4,-10.6],[2.4,-12.5],[1.3,-10.9],[-1.7,-11.1],[-2.1,-5.7],[-6.5,1.1]],
  [],[-2618.676,-1244.083],[-2614.45,-1252.85],[-2612.496,25.375,-1243.239]]
]

const {sin,cos,atan2,hypot,round}=Math
const cal=0xf3eee4,ceniza=0xb4ab9b,bronce=0x60584b
function tramo(d,p,i){
 const [x,z]=p[i],[u,v]=p[(i+1)%p.length]
 const w=hypot(u-x,v-z),a=atan2(z-v,u-x),c=cos(a),s=sin(a)
 const caja=(t,y,k,l,h,f,color)=>
  d.caja((x+u)*.5+t*c+k*s,y,(z+v)*.5-t*s+k*c,l,h,f,a,color)
 return {w,caja}
}

// Planta alta del chaflán. Los 19 vértices pertenecen al segundo anillo
// cartográfico. Se evita prolongar los huecos sobre las zonas descubiertas.
function retranqueo(d){
 d.superficie(0,3.12,0,'52B y 94 · alta',T=>{
  const s=new T.Shape()
  alta.forEach(([x,z],i)=>i?s.lineTo(x,-z):s.moveTo(x,-z))
  s.closePath()
  return {geometria:new T.ExtrudeGeometry(s,{depth:3.12,bevelEnabled:false}).rotateX(-Math.PI/2)}
 },0xf1e2c9)
 for(let i=0;i<alta.length;i++){
  const {w,caja}=tramo(d,alta,i)
  caja(0,6.189,.017,w+.03,.178,.226,cal)
  if(w<3.15)continue
  const n=round(w/3.87),paso=w/n
  for(let j=0;j<n;j++){
   const t=paso*(j+.5)-w*.5,b=Math.min(paso*.531,2.194)
   caja(t,4.793,.055,b+.19,1.683,.136,ceniza)
   caja(t,4.793,.139,b,1.511,.054,0x536977)
   caja(t,5.797,.325,b+.493,.129,.799,cal)
   if(!d.detalle)continue
   caja(t,4.016,.168,b+.148,.08,.298,cal)
   for(const f of [-1,1])caja(t+b*f*.167,4.793,.172,.047,1.535,.054,bronce)
   caja(t,5.286,.17,b,.036,.057,bronce)
  }
 }
}

function visera(d,p,i,k){
 const {w,caja}=tramo(d,p,i)
 const n=Math.max(1,round(w/4.33)),m=w/n
 const ancho=Math.min(m-.33,3.296)
 const salida=k===2?.756:k===1?.46:.639
 for(let j=0;j<n;j++){
  const t=(j+.5)*m-w*.5
  for(const y of [2.71,5.83]){
   caja(t,y,salida*.5,ancho,.108,salida,cal)
   if(k===0||!d.detalle)continue
   for(const f of [-1,1]){
    const v=t+f*(ancho*.5-.091)
    if(k===1)caja(v,y-.962,.167,.106,1.868,.398,ceniza)
    else{
     caja(v,y-.19,.207,.095,.337,.48,ceniza)
     caja(v,y-.276,.373,.109,.074,.28,bronce)
    }
   }
  }
  if(k===2&&d.detalle){
   for(let l=0;l<3;l++)caja(t,3.189+.094*l,.09,m-.11,.051,.144,ceniza)
  }
 }
}

function jardin(d,q,i,signo){
 const [x,z]=q.p[i],[r,v]=q.p[(i+1)%q.p.length],a=atan2(z-v,r-x)
 const t=q.ancho*.272*signo,w=Math.min(q.ancho*.357,4.465)
 const u=(x+r)*.5+cos(a)*t+1.189*sin(a),b=(z+v)*.5-sin(a)*t+1.189*cos(a)
 const y=cota(q.x+u,q.z+b)-cota(q.x,q.z)
 d.caja(u,y+.042,b,w,.456,.841,a,ceniza)
 d.caja(u,y+.28,b,w-.134,.046,.705,a,0x5e4936)
 const n=Math.ceil(w/.653)
 for(let j=0;j<n;j++){
  const h=(w-.183)*((j+.5)/n-.5)
  d.mata(u+cos(a)*h,y+.302,b-sin(a)*h,.713+.165*sin(j*2.8),a+j,0x55833c)
 }
}

function modelo([osm,clave,n,dir,x,z,t,j,p,medianeras,calle,mira,arriba],k){
 const esquina=osm===683405104,interior=k>0&&k<5
 const [u,v]=p[j],[r,b]=p[(j+1)%p.length]
 const q={x,z,p,medianeras,h:esquina?3.12:6.24,filas:esquina?1:2,t,ancho:hypot(u-r,v-b)}
 const nota=esquina?'Dos contornos distintos, con menor superficie en la planta alta.':
  interior?'Dos niveles en la banda interior de la manzana. Acceso al patio sin confirmar.':
  'Dos niveles con el retiro y el perímetro del mapa. La dirección es orientativa.'
 const f=destinoPlanta(q,'riomar-'+clave,n,dir+' · Altos de Riomar','https://www.openstreetmap.org/way/'+osm,
  nota+' Alzado estimado, sin foto del frente.',calle,mira,arriba)
 f.pisosJuego=2
 f.radio=84
 f.alturaJuego=f.edificio.h=6.24
 const base=f.dibujar
 f.dibujar=d=>{
  base(d)
  d.orientar(x,z,0)
  if(esquina)retranqueo(d)
  else visera(d,p,j,interior?0:1+(k%2))
  if(!interior&&osm!==674225257)jardin(d,q,j,k%2?-1:1)
  d.orientar()
 }
 if(osm===674225247){
  f.a-=.016
  f.perspectivas.push({vista:'patio',nombre:'Entre los cuatro cuerpos',
   origen:[x,z],ojo:[-2506.47,2.17,-1261.762],rumbo:1.219,inclinacion:-.104,campo:68})
 }
 if(esquina){
  f.elevacion=-.146
  f.perspectivas.push({vista:'escalon',nombre:'Chaflán desde la calle 94',
   origen:[x,z],ojo:[-2632.567,16.738,-1270.697],rumbo:1.749,inclinacion:.624,campo:59})
 }
 return f
}
export const rioPatios52=patios.map(modelo)
