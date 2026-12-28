// Plaza del Río Grande de la Magdalena, tramo de la Intendencia.
// El borde sigue el lado seco de OSM 404984603 y la conexión de las sendas
// 1263576827, 945262473 y 1469368163. Véase PLAZA_INTENDENCIA.md.
import {crearIntendencia} from './intendencia.js'
import {taller,textura} from './buenavista.js'
const borde=[
 [2666.4,1560.74],[2658.4,1559.6],[2631.7,1552.7],[2623.1,1574.8],
 [2620.08,1580.11],[2621.47,1581.62],[2622.87,1583.56],[2627.7,1586.7],
 [2630.33,1587.71],[2642.02,1590.57],[2654.93,1593.13],[2655.22,1589.39]
]
// Se conserva la hierba bajo las franjas ajardinadas. Los recortes de la
// vegetación son aproximaciones a las fotos, no límites prediales.
const jardines=[
 [[2628.69,1580.69],[2630.95,1574.53],[2627.91,1573.24],[2625.54,1579.24]],
 [[2632.98,1569.56],[2635.72,1562.75],[2632.56,1561.41],[2629.85,1568.23]],
 [[2637.76,1562.09],[2640.05,1556.72],[2645.36,1558.98],[2643.07,1564.35]],
 [[2646.3,1565.73],[2648.59,1560.35],[2654.71,1562.96],[2652.42,1568.33]]
]
const claro=0xe2d6bd,gris=0xc5b9a0,hierro=0x535852,aluminio=0xabaeab
function materiales(T){
 const mate=(map=null)=>new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide,map})
 // Adoquín amarillo trabado. Cada bloque del mosaico mide 30 × 15 cm.
 const adoquin=mate(textura(T,512,512,g=>{
  g.fillStyle='#967657';g.fillRect(0,0,512,512)
  let semilla=404984603
  const r=()=>((semilla=Math.imul(1664525,semilla)+1013904223|0)>>>0)/4294967296
  for(let j=0;j<32;j++)for(let i=-1;i<16;i++){
   const x=(i+(j%2)*.5)*32,y=16*j
   g.fillStyle=['#cbac7c','#dfbf89','#d0ad79','#d6b880','#c7ac85','#dcb882','#d4b586'][Math.floor(r()*7)]
   g.fillRect(x+.5,y+.5,31,15)
   g.fillStyle='#ffefbd44';g.fillRect(x+.7,y+.7,30.5,1.2)
   g.fillStyle='#84694747';g.fillRect(x+1,y+14.5,30,1)
   for(let k=0;k<15;k++)g.fillRect(x+1+r()*29,y+1+r()*13,.91,.87)
  }
 }))
 return {base:mate(),adoquin}
}
function suelo(T,t,v,detalle){
 const cuerpo=[0,5,6,11].map(i=>[v[2*i],v[2*i+1]])
 const huecos=[cuerpo,...jardines]
 const convertir=anillo=>anillo.map(([x,z])=>new T.Vector2(x,z))
 const plano=[borde,...huecos].flat(),y=.023
 const uvs=([x,z])=>[((x-2644.12)*.392-(z-1588.35)*.92)/4.8,((x-2644.12)*.92+(z-1588.35)*.392)/4.8]
 for(const ids of T.ShapeUtils.triangulateShape(convertir(borde),huecos.map(convertir))){
  const vertices=ids.map(n=>plano[n])
  t.cara(0xffffff,vertices.map(([x,z])=>[x,y,z]),'adoquin',vertices.flatMap(uvs))
 }
 // Bordillos a ras de suelo y losas de remate en el acceso desde la 46.
 for(const jardin of jardines)for(let i=0;i<4;i++){
  const {caja,l}=t.fachada(jardin[i],jardin[(i+1)%4])
  caja(-.06,l+.06,.005,.056,-.066,.066,claro)
 }
 if(!detalle)return
 for(let i=6;i<10;i++){
  const {l,p}=t.fachada(borde[i],borde[i+1]),n=Math.ceil(l/.51)
  for(let j=0;j<n;j++){
   const a=l*j/n+.007,b=l*(j+1)/n-.007
   t.cara([0xc48a67,0xcfa66e,0xb99c78,0xb4a391][j%4],
    [p(a,.032,-.44),p(b,.032,-.44),p(b,.032,0),p(a,.032,0)])
  }
 }
}
function ribera(t,detalle){
 // El paseo termina en el pretil y dos tubos metálicos del costado del caño.
 const {l,caja,panel,p}=t.fachada(borde[11],borde[0])
 caja(0,l,.003,.104,-.37,0,gris)
 caja(0,l,.104,.135,-.38,0,claro)
 for(const h of [.62,1.125]){
  caja(.06,l-.06,h,h+.056,-.215,-.155,hierro)
  panel(.06,l-.06,h,h+.056,-.215,hierro)
  caja(.06,l-.06,h+.056,h+.067,-.216,-.154,aluminio)
 }
 const n=Math.round(l/1.52)
 for(let i=0;i<=n;i++){
  const u=.085+(l-.17)*i/n
  caja(u-.031,u+.031,.135,1.126,-.217,-.153,hierro)
  panel(u-.031,u+.031,.135,1.126,-.217,hierro)
  if(detalle)caja(u-.075,u+.075,.135,.174,-.265,-.106,aluminio)
 }
 if(!detalle)return
 // Franja de hormigón que separa los adoquines del pretil.
 for(let i=0;i<n;i++){
  const a=l*i/n+.01,b=l*(i+1)/n-.01
  t.cara(i%2?0xb6a58b:0xc4b097,[[a,.03,-.85],[b,.03,-.85],[b,.03,-.38],[a,.03,-.38]].map(q=>p(...q)))
 }
}
function equipar(t){
 const banco=(a,b)=>{
  const {l,caja,panel}=t.fachada(a,b)
  for(const u of [.31,l-.31]){
   caja(u-.095,u+.095,.021,.4,-.24,.24,gris)
   panel(u-.095,u+.095,.021,.4,-.24,gris)
  }
  caja(0,l,.39,.5,-.31,.31,claro)
  panel(0,l,.39,.5,-.31,claro)
 }
 banco([2624.93,1578.38],[2625.82,1576.29])
 banco([2629.7,1566.37],[2630.59,1564.28])
 // Luminarias de dos brazos en la plaza. Las posiciones son aproximadas.
 for(const [x,z] of [[2635.51,1556.1],[2625.84,1572.14],[2657.92,1564.31]]){
  const {caja,panel,p}=t.fachada([x,z],[x+.393,z-.92])
  caja(-.135,.135,.02,.43,-.135,.135,gris)
  panel(-.135,.135,.02,.43,-.135,gris)
  caja(-.056,.056,.42,4.21,-.056,.056,aluminio)
  panel(-.056,.056,.42,4.21,-.056,aluminio)
  for(const s of [-1,1]){
   let A=p(0,4.14)
   for(let j=1;j<=6;j++){
    const v=j/6,B=p(s*v*(.58+.82*v),4.14+1.64*v)
    for(const q of [-.032,.032])t.cara(aluminio,[A,B,[B[0]+q,B[1]+.061,B[2]+q],[A[0]+q,A[1]+.061,A[2]+q]])
    A=B
   }
   const u=1.4*s
   caja(u-.19,u+.19,5.745,5.854,-.122,.122,hierro)
   panel(u-.19,u+.19,5.745,5.854,-.122,hierro)
   caja(u-.154,u+.154,5.708,5.744,-.11,.11,0xffefc8)
  }
 }
}
export function crearPlazaIntendencia(T){
 const crear=crearIntendencia(T)
 let mats
 return(lote,detalle=true)=>{
  const edificio=crear(lote,detalle)
  const grupo=new T.Group()
  grupo.name='Plaza del Río Grande de la Magdalena'
  const t=taller(T,grupo,mats??=materiales(T))
  suelo(T,t,lote.huella,detalle);ribera(t,detalle)
  if(detalle)equipar(t)
  t.cerrar();edificio.add(grupo)
  return edificio
 }
}
