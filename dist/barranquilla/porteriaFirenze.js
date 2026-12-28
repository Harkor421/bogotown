// Firenze, portería y terraza comunal. Planta MultiHomes, pág. 6.
// El local u crece al este. El exterior de Carrera 42F queda en +d.
import {cota} from './terreno.js'
const X=-3880.3,Z=84.2,C=.99765337,S=.06846718
const punto=(u,d)=>[X+C*u-S*d,Z+S*u+C*d]
const abscisa=(x,z)=>(x-X)*C+(z-Z)*S
const altura=(u,d)=>cota(...punto(u,d))
const {min,max,hypot}=Math
const leche=0xfffbeb,oliva=0x918f62,crema=0xe9e3cf,aluminio=0x718083,
 hierro=0x353e40,teca=0xa55d32,caoba=0x683920,oro=0xe2a437
// Recorte transversal del anillo sin desplazar el contorno original.
function banda(p,a,b){
 let q=p
 for(const [t,s] of [[a,1],[b,-1]]){
  const r=[]
  for(let i=0;i<q.length;i+=2){
   const j=(i+2)%q.length,x=q[i],z=q[i+1],u=q[j],v=q[j+1]
   const h=(abscisa(x,z)-t)*s,k=(abscisa(u,v)-t)*s
   if(h>=0)r.push(x,z)
   if(h*k<0){const f=h/(h-k);r.push(x+(u-x)*f,z+(v-z)*f)}
  }
  q=r
 }
 return Float32Array.from(q)
}
export function prepararPorteria(b,silueta){
 if(b.osm!==1463463004)return
 const y=altura(0,0)-.24
 const H=altura(36.2,-12.8)+3.51-y
 b.h=H;b.y=y-cota(b.x,b.z);b.pisos=1;b.tipo='edificio'
 b.ficha={...b.ficha,nombre:'Firenze · Portería y salón comunal'}
 if(silueta||!b.huella)return
 const p=b.huella
 // Dejar el portón vehicular y el peatonal abiertos hasta la cara
 // inferior del dintel. El nivel de colisión del motor empieza en cero.
 const base=[banda(p,-1,11.08),banda(p,16.75,19.32),banda(p,21.56,38)]
 const naves=[banda(p,-1,10.67),banda(p,10.67,24.87),banda(p,24.87,38)]
 const cubiertas=[altura(10.2,-10)+3.33-y,altura(24.8,-10)+3.71-y,H]
 const dintel=cubiertas[1]-1.24
 b.porteria={base,naves,cubiertas,dintel}
 b.retranqueos=[{desde:1,y:-.001,h:dintel,anillos:base},
  {desde:1,y:dintel,h:cubiertas[1],anillos:[naves[1],naves[2]]},
  {desde:1,y:cubiertas[1],h:H,anillos:[naves[2]]}]
}
export function alzadoPorteria(b,detalle,marco,plano,caja,techo,cy,avisos){
 const {base,naves,cubiertas:h,dintel}=b.porteria
 const suelo=(u,d)=>altura(u,d)-cy
 const cara=(u,y,d,w,H,c,o=.89)=>plano(u,y,d,w,0,0,0,H,0,0,1,1,c,o)
 function panel(u,d,w,y,h,c=0x8eadb3,n=3){
  cara(u,y,d,w,h,aluminio)
  plano(u+.084,y+.094,d+.016,w-.168,0,0,0,h-.188,0,30,n*.164,.848,c,.83,.018,.123)
  if(detalle){
   cara(u,y+h*.78,d+.043,w,.048,aluminio)
   for(let i=1;i<n;i++)cara(u+w*i/n-.026,y,d+.038,.052,h,plata)
   caja(u+w*.5,y-.072,d,w+.12,.098,.23,leche)
  }
 }
 const plata=0xbfcaca
 function bordes(p,f){
  for(let j=0;j<p.length;j+=2){
   const k=(j+2)%p.length,x=p[j],z=p[j+1],a=p[k]-x,c=p[k+1]-z,l=hypot(a,c)
   if(l<.01)continue
   marco(x,z,a/l,c/l)
   f(l,j/2,abscisa(x,z),abscisa(p[k],p[k+1]),cota(x,z)-cy,cota(x+a,z+c)-cy)
  }
 }
 // Revestimientos del zócalo y las dos caras interiores de cada paso.
 for(const p of base)bordes(p,(L,i,u,v,a,d)=>{
  const t=max(u,v),m=min(u,v),y=min(a,d)-.22
  const H=t<10.68?h[0]:m>24.86?h[2]:dintel+.022
  cara(0,y,0,L,H-y,crema)
  plano(0,a-.14,.019,L,d-a,0,0,.49,0,0,1,1,0x848777,.75)
  if(Math.abs(t-m)<.01&&L>9){
   const cabina=m>16.7&&m<19.4
   if(cabina){
    panel(1.13,.041,3.7,max(a,d)+.69,1.52,0x91b4be,4)
    panel(L-4.74,.041,3.2,max(a,d)+.69,1.52,0x91b4be,3)
   }
   if(detalle)for(const x of [.19,L-.37])caja(x,y,.04,.183,H-y,.127,oliva)
  }
 })
 // Tres losas a distinto nivel y parapetos de la terraza.
 for(let i=0;i<3;i++){
  const H=h[i],p=naves[i]
  techo({...b,huella:p,h:H},2,0xf0e9d3)
  bordes(p,(L,j,u,v,a,d)=>{
   const bajo=i===1?dintel:min(a,d)-.17
   if(i===1)cara(0,dintel,0,L,H-dintel,leche)
   if(i!==1&&Math.abs(u-v)<.01)cara(0,bajo,.006,L,H-bajo,crema)
   // Los saltos interiores de cota cierran la cara vista de cada terraza.
   if(Math.abs(u-v)<.01&&u>10.6&&u<24.93)return
   caja(L/2,H-.18,.012,L,.25,.27,leche)
   caja(L/2,H+.058,-.096,L,.77,.16,crema)
   caja(L/2,H+.818,-.09,L,.055,.225,leche)
  })
 }
 marco(X,Z,C,S)
 // Plafón continuo sobre ambos accesos, con luminarias enrasadas.
 plano(10.7,dintel,-10.38,13.92,0,0,0,0,10.86,0,1,1,0xb2a58f)
 plano(10.7,dintel,.48,11.02,0,0,0,0,1.80,0,1,1,0xb2a58f)
 for(const u of [13.9,20.42])for(const d of [-8.2,-3.9,.44])
  plano(u-.39,dintel-.028,d,.78,0,0,0,0,.21,0,1,1,0xfff7da)
 // Portón de servicio al oeste. Láminas oscuras frente al cuarto de residuos.
 const y1=suelo(4,0)
 caja(4.12,y1-.34,.047,4.52,3.31,.105,oliva)
 cara(2.06,y1-.31,.133,4.11,3.08,hierro)
 for(let j=0;j<(detalle?19:7);j++)cara(2.09,y1-.24+j*(detalle?.15:.4),.163,4.05,.066,aluminio)
 caja(4.12,y1+2.74,.31,4.56,.15,.71,leche,0,true)
 panel(7.01,.102,2.62,suelo(9,0)+.95,1.47)
 cara(.2,y1-.68,.09,1.15,h[0]-y1+.48,oliva)
 // La madera del vestíbulo y los colores de la recepción se ven desde la reja.
 const y=suelo(17.9,2.22)
 caja(18.04,y-.4,2.33,2.55,dintel-y+.39,.17,teca)
 panel(17.04,2.456,1.97,y+.89,1.52,0x89b2bc,2)
 if(detalle){
  for(let j=0;j<5;j++)cara(16.82,y+j*.168,2.458,2.43,.016,caoba)
  caja(19.06,y+.89,2.536,.157,.34,.094,hierro)
  cara(18.999,y+1.06,2.59,.122,.08,plata)
 }
 // Portón y paso peatonal abiertos. La reja queda recogida en las jambas.
 for(const u of [10.85,16.91,19.18,21.73]){
  const y=suelo(u,2.35)-.24
  caja(u,y,2.32,.236,dintel-y,.37,hierro)
  if(detalle)for(let i=0;i<4;i++)caja(u+.15*(u<11||u>19&&u<20?-1:1),y,2.08-i*.172,.043,2.7,.047,aluminio)
 }
 caja(16.21,dintel+.05,2.38,10.9,1.06,.18,caoba)
 if(detalle)for(let i=0;i<7;i++)cara(10.8,dintel+.09+i*.141,2.49,10.82,.116,teca)
 if(detalle){
  // Apliques y paños de ventilación orientados a la 42F.
  for(const [u,d,v] of [[1.61,.16,2.05],[6.69,.16,2.14],[22.13,.73,2.16],[25.78,.7,2.15]]){
   const q=suelo(u,d)+v
   caja(u,q,d,.136,.326,.153,hierro)
   cara(u-.058,q+.069,d+.078,.116,.183,0xffdb94)
  }
  const q=suelo(24.6,.53)
  cara(22.54,q+.46,.581,2.85,2.25,oliva)
  for(let k=0;k<16;k++)caja(22.6+k*.181,q+.46,.658,.087,2.25,.139,teca)
 }
 const [ax,az]=punto(16.35,2.55)
 avisos.push({x:ax,z:az,y:dintel-.02,dx:C,dz:S,w:5.7,h:1.24,nombre:'FIRENZE',tipografia:'600',expandir:true,colores:[null,0,'#fff7df']})
 for(const s of [-1,1])plano(12.8,dintel+.217,2.532,.09,s*.11,0,-s*.57,.44,0,0,1,1,oro)
 caja(16.25,dintel+1.115,2.53,11.15,.137,1.38,leche,0,true)
 // Sala situada al este y vista interior hacia la cancha.
 const Y=suelo(31.1,2.23)
 panel(26.64,2.37,3.94,Y+.46,2.23,0x9ebdc9,4)
 panel(31.01,2.37,4.44,Y+.86,2.18,0x9ebdc9,4)
 caja(30.9,h[2]-.35,2.42,10.41,.21,.92,leche,0,true)
 for(const u of [26.24,30.8,35.76]){
  const y=suelo(u,2.23)-.13
  caja(u,y,2.34,.24,h[2]-y-.29,.276,oliva)
 }
 for(const j of [7,8,10,11]){
  const p=b.huella,k=(2*j+2)%p.length,x=p[2*j],z=p[2*j+1],a=p[k]-x,c=p[k+1]-z,L=hypot(a,c)
  marco(x,z,a/L,c/L)
  const nivel=t=>cota(x+a*t,z+c*t)-cy
  const vanos=j===10?5:j===7?3:2
  for(let i=0;i<vanos;i++){
   const w=L/vanos,v=nivel((i+.5)/vanos)
   panel(w*i+.37,.054,w-.72,v+.83,j===11?1.39:1.95,0x9bb9c2,4)
  }
 }
 marco(X,Z,C,S)
 // Terraza comunal con área BBQ, pérgola de madera y dos mesas.
 const r=h[2]
 caja(30.91,r+.016,-5.19,8.6,.082,11.74,teca)
 if(detalle)for(let j=0;j<32;j++)plano(26.72+j*.265,r+.103,.53,.023,0,0,0,0,-11.43,0,1,1,caoba)
 for(const u of [28.04,33.78])for(const d of [-2.11,-8.55])caja(u,r+.095,d,.193,2.39,.193,teca)
 for(const u of [28.04,33.78])caja(u,r+2.43,-5.33,.201,.203,7.1,caoba,0,true)
 for(let j=0;j<=14;j++)caja(30.91,r+2.602,-8.93+j*.512,6.34,.149,.116,teca,0,true)
 if(detalle){
  for(const u of [29.46,32.38]){
   caja(u,r+.12,-5.47,.44,.71,.49,aluminio)
   caja(u,r+.82,-5.47,1.18,.097,2.15,leche)
   for(const d of [-6.89,-4.05])caja(u,r+.12,d,.86,.42,.41,crema)
  }
  caja(30.9,r+.1,-10.43,3.12,.85,.69,crema)
  caja(30.9,r+.96,-10.43,3.22,.1,.76,aluminio)
 }
 // Enlace de las terrazas a distinta altura y macizos en los bordes.
 if(detalle){
  for(const [a,v,anterior,nuevo,n] of [[10.67,-7.65,h[0],h[1],15],[24.87,-6.3,h[1],h[2],10]]){
   for(let j=0;j<n;j++){
    const t=(j+1)*(nuevo-anterior)/n
    caja(a-.28*(n-j-.5),anterior+.015,v,.279,t,1.39,0xccc2ad)
   }
   for(const s of [-1,1])caja(a-.14*n,anterior,v+s*.71,.28*n,.93,.107,crema)
  }
  for(const [a,n,v,q] of [[.65,9,-.56,h[0]],[11.6,10,-9.8,h[1]],[26.85,9,1.53,h[2]],[26.88,9,-11.97,h[2]]]){
   caja(a+n*.476,q,v,n*.95,.375,.62,leche)
   for(let j=0;j<n;j++)caja(a+.48+j*.95,q+.375,v,.884,.25+Math.sin(j)*.1,.52,j%2?0x65843a:0x75944b)
  }
 }
 // Acabado del piso, ajustado a la malla del terreno. Sin barreras en el paso.
 for(const [u,w,d0,d1,c] of [[11.11,5.61,-10.57,7.54,0x9d9c98],[19.35,2.19,-10.52,7.22,0xd9cdb9],[2.18,3.92,.01,7.64,0xb4aba0]]){
  const n=Math.ceil((d1-d0)/2.4)
  for(let i=0;i<n;i++){
   const d=d1-(d1-d0)*i/n,h=(d1-d0)/n,y=suelo(u,d)
   plano(u,y+.038,d,w,suelo(u+w,d)-y,0,0,suelo(u,d-h)-y,-h,0,1,1,c)
  }
 }
}
