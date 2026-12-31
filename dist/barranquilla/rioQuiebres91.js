// Tres obras del Catastro Distrital de Barranquilla, capa 310.
// Contornos CC BY-SA 4.0. Identificación, límites y licencia en rioQuiebres91.md.
import {destinoPlanta} from './plantasNorte.js'
const {sin,cos,atan2,hypot}=Math
const fuente='https://miciudad.barranquilla.gov.co/server/rest/services/catastro/datosabiertos/MapServer/310'
const cal=0xeee8dc,reja=0xc2c5ba,vidrio=0x50666c,oscuro=0x404c52
const fichas=[
 {x:-1843.6,z:-1830.2,t:0xe1cdb5,ancho:12.29,
  p:[[2.8,-5.5],[-0.5,-8],[-3.9,-3.5],[-3.4,-3.1],[-6.9,1.6],[-4.4,3.9],[-4,3.5],[-2.7,4.7],[-3,5.2],[-1.3,6.8],[-0.9,6.3],
 [0.2,7.3],[2.6,4.2],[3.1,4.6],[6.2,0.6],[4.3,-1],[4.6,-1.4],[3.8,-2],[3,-1.1],[0.8,-2.8]],
  // Esquina a la 91, acceso y paño alto. Se respetan los dos retranqueos pequeños.
  galeria:8,ingreso:6,ventanal:4,corto:10,ciegos:[1,3],
  calle:[-1853.58,-1812.36],ojo:[-1847.92,24,-1808.74],
  id:'riomar-quiebre-40930',nombre:'Carrera 64B · cuerpo central'},
 {x:-1853.6,z:-1837.7,t:0xdec9b0,ancho:12.34,
  p:[[-5.2,-1.8],[-4.6,-1.4],[-7,1.8],[-5.7,2.6],[-6.1,3.1],[-4.1,4.3],[-3.7,3.8],[-2.1,4.8],[-2.5,5.2],[0.4,7],[4,2.4],
 [4.5,2.8],[7.9,-1.7],[4.6,-4.2],[2.6,-1.5],[0.3,-3.2],[1.1,-4.2],[0.2,-4.8],[-0.1,-4.4],[-2.1,-5.9]],
  galeria:4,ingreso:6,ventanal:8,corto:2,ciegos:[9,11],
  calle:[-1867.19,-1820.88],ojo:[-1871.07,24,-1822.77],
  id:'riomar-quiebre-40931',nombre:'Carrera 64B · cuerpo del fondo'},
 {x:-1829.9,z:-1821,t:0xdbc4ae,ancho:12.22,
  p:[[-0.8,5.5],[-0.7,5.4],[-0.1,5.7],[0.2,5.2],[3.1,6.6],[3.6,5.3],[3.7,5.4],[3.8,5.2],[4.2,5.4],[5,3.2],[4.7,3.1],[5.3,1.9],[5.1,1.8],[5.3,1.3],[5.6,1.5],[6,0.3],[7.3,-2.3],[2,-4.7],[2,-4.9],[-3.3,-7.3],[-5.1,-3.5],
 [-2.1,-2.1],[-3.2,0.3],[-4.6,-0.3],[-5,0.6],[-4.7,0.7],[-4.8,0.9],[-4.6,0.9],[-5.6,3.1],[-5.4,3.3]],
  galeria:8,ingreso:10,ventanal:15,corto:3,ciegos:[],
  calle:[-1813.48,-1809.99],ojo:[-1812.13,24,-1817.62],
  id:'riomar-quiebre-41028',nombre:'Calle 91 · cuerpo de esquina'}
]

// Se proyecta cada vano en su tramo de planta. No se unen los zaguanes
// ni se atribuye una portería o un cerramiento común a las tres obras.
function tramo(d,q,i){
 const [x,z]=q.p[i],[u,v]=q.p[(i+1)%q.p.length]
 const a=atan2(z-v,u-x),L=hypot(u-x,v-z),C=cos(a),S=sin(a)
 const m=(x+u)*.5,n=(z+v)*.5
 const b=(dx,y,dz,w,h,f,t)=>d.caja(m+dx*C+dz*S,y,n-dx*S+dz*C,w,h,f,a,t)
 const marco=(y,z,w,h,r)=>{
  for(let k=0;k<r;k++)b((k/(r-1)-.5)*(w-.042),y,z,.041,h,.054,reja)
 }
 const fondo=q.ciegos.includes(i),acceso=i===q.ingreso,balcon=i===q.galeria
 const junta=0xbeaa92
 b(0,q.h+.012,.038,L+.017,.173,.127,cal)
 b(0,-.28,.032,L,1.229,.091,junta)
 if(fondo){
  // Se dejan libres los pasos angostos entre los dos cuerpos de la 64B.
  if(d.detalle)for(let j=1;j<4;j++)b(0,j*3.12,.023,L-.041,.069,.083,cal)
  return
 }
 if(acceso){
  const w=L-.254
  b(0,1.156,.08,w,2.347,.181,oscuro)
  b(0,2.482,.339,L-.034,.164,.75,cal)
  b(0,.021,.38,w+.082,.121,.822,junta)
  if(d.detalle){
   for(const s of [-1,1])b(s*w*.49,1.179,.177,.067,2.387,.091,reja)
   b(w*.276,1.137,.242,.043,.584,.059,cal)
   b(0,2.016,.184,w,.067,.077,reja)
  }
 }
 for(let j=acceso?1:0;j<4;j++){
  const y=3.12*j,r=acceso||i===q.corto
  const w=L-(r ? .315 : balcon ? .282 : .748),h=r ? .837 : balcon ? 2.184 : 1.721,bajo=r ? 1.454 : balcon ? .312 : .769
  const c=y+bajo+h*.5
  b(0,c,.052,w+.139,h+.14,.136,junta)
  b(0,c,.133,w,h,.082,(acceso||j===0)?oscuro:vidrio)
  b(0,y+bajo-.029,.152,w+.144,.106,.316,cal)
  if(d.detalle)marco(c,.186,w,h,w>1.9?3:2)
  if(balcon){
   // La reja sigue la línea saliente. No se prolonga el forjado hasta la acera.
   b(0,y+.168,.224,L-.08,.189,.538,cal)
   b(0,y+1.116,.414,L-.197,.073,.069,oscuro)
   if(d.detalle){
    marco(y+.663,.401,L-.256,.865,11)
    for(const s of [-1,1])b(s*(L*.5-.117),y+.66,.252,.063,.947,.461,reja)
   }
  }else if(i===q.ventanal&&d.detalle){
   b(0,y+2.62,.146,w+.284,.102,.354,cal)
   b(0,c+.457,.189,w,.056,.067,reja)
  }
 }
}

function porObra(q){
 q.h=12.48
 q.filas=4
 q.medianeras=[q.galeria,q.ingreso,q.ventanal,q.corto,...q.ciegos]
 const [x,z]=q.p[q.ingreso],[u,v]=q.p[q.ingreso+1]
 const mira=[q.x+(x+u)*.5,q.z+(z+v)*.5]
 const lugar=destinoPlanta(q,q.id,q.nombre,'Calle 91 con carrera 64B · Altos de Riomar',
  fuente,'Perímetro y cuatro niveles registrados. Sin foto propia. Portales, ventanas, materiales y altura en metros son estimaciones. Relación con las plantas vecinas pendiente.',
  q.calle,mira,q.ojo)
 const dibujar=lugar.dibujar
 lugar.dibujar=d=>{
  dibujar(d)
  d.orientar(q.x,q.z,0)
  for(const i of q.medianeras)tramo(d,q,i)
  d.orientar()
 }
 return lugar
}

export const rioQuiebres91=fichas.map(porObra)
