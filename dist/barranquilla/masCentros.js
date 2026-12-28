// Metrocentro (Murillo) y Gran Centro (carrera 53). Ver MAS_CENTROS.md.
// La posición de cada alzado se obtiene de la planta del lote en OSM.
import {taller,textura} from './buenavista.js'
const metro=205720094,gran=813548350
export const alturaOtro=id=>id===metro?14.6:id===gran?11.25:0
const blanco=0xffffff,arena=0xece2c9,metal=0xbec4c1,grafito=0x29343d,
 ladrillo=0xb65335,teja=0xb04630,marron=0x71301b,oscuro=0x1d2834,azul=0x133e76

function acabados(T){
 const mate=map=>new T.MeshLambertMaterial({map,vertexColors:true,side:T.DoubleSide})
 const muro=mate(textura(T,256,256,g=>{
  g.fillStyle='#c48767';g.fillRect(0,0,256,256)
  for(let j=0;j<32;j++)for(let i=-1;i<12;i++){
   g.fillStyle=['#ae4c31','#bf5b38','#b45336','#bf633d','#b55534'][Math.abs(7*i+j*i+j)%5]
   g.fillRect((i+(j%2)*.5)*256/12,j*8,20.7,7.5)
  }
 }))
 const mosaico=mate(textura(T,512,512,g=>{
  for(let i=0;i<64;i++)for(let j=0;j<48;j++){
   const bajo=j>24
   g.fillStyle=(i+j*7)%23===0?'#e8be73':bajo?((i+j)%2?'#2d80aa':'#60c0ce'):((i+j)%2?'#b9c5cf':'#e1e2df')
   g.fillRect(i*8,j*512/48,8,11.2)
  }
 }))
 const nombres=['METROCENTRO','GRAN CENTRO','BBVA','Moda Nova','OKEY','Banco W']
 const cartel=mate(textura(T,1024,768,g=>{
  g.textAlign='center';g.textBaseline='middle'
  nombres.forEach((nombre,i)=>{
   g.font=i===3?'bold 94px Georgia, serif':'bold 109px Arial, sans-serif'
   g.shadowColor=i===0?'#662c25':'#191c24';g.shadowBlur=3
   g.shadowOffsetX=2;g.shadowOffsetY=4
   g.fillStyle=i===0?'#ba2416':'#ffffff'
   g.fillText(nombre,512,i*128+65,963)
  })
 }))
 cartel.alphaTest=.3;cartel.emissiveMap=cartel.map;cartel.emissive.setHex(0x484848)
 return {base:mate(null),ladrillo:muro,mosaico,cartel}
}
function nombre(t,f,k,u,y,w,h,d){
 const v=1-k/6
 t.cara(blanco,[f.p(u-w/2,y,d),f.p(u+w/2,y,d),f.p(u+w/2,y+h,d),f.p(u-w/2,y+h,d)],
  'cartel',[.002,v-1/6+.002,.998,v-1/6+.002,.998,v-.002,.002,v-.002])
}
function cristal(f,a,b,h,k,d,n,detalle){
 const l=(b-a)/n
 f.panel(a,b,h,k,d,0x26303a)
 for(let i=0;i<n;i++){
  const u=a+i*l
  f.panel(u+.04,u+l-.04,h+.06,k-.06,d+.021,[0x42545b,0x4a5960,0x314149,0x40515a][i%4])
  if(!detalle)continue
  f.panel(u+.045,u+l-.045,h+(k-h)*.52,h+(k-h)*.82,d+.033,i%3===0?0x697b7f:0x8a9190)
  f.caja(u,u+.065,h,k,d+.027,d+.099,metal)
 }
}
function acceso(t,f,a,b,h,k,d,detalle){
 cristal(f,a,b,h,k,d,6,detalle)
 if(detalle){
  const u=(a+b)/2
  f.panel(a,b,h+2.45,h+2.51,d+.126,metal)
  f.panel(u-.035,u+.035,h,h+2.46,d+.128,metal)
  for(const v of [u-.14,u+.14])f.caja(v-.023,v+.023,h+.87,h+1.48,d+.118,d+.192,arena)
 }
}
function portal(t,f,u,detalle){
 const {p,caja,panel}=f,r=4.74,h=7.27,w=9.25,H=14.6,d=1.12
 // Arco de medio punto con intradós, tres roscas y teselas. La entrada
 // permanece cerrada en el límite de colisión de la planta cartográfica.
 function azulejos(coords){
  t.cara(blanco,coords.map(([x,y])=>p(u+x,y,d)),'mosaico',coords.flatMap(([x,y])=>[(x+w)/(2*w),y/H]))
 }
 panel(u-w,u+w,-.06,H-.06,-.025,0x64554b)
 cristal(f,u-r,u+r,4.66,11.95,.06,5,detalle)
 acceso(t,f,u-r+.15,u+r-.15,.03,3.75,.06,detalle)
 caja(u-r,u+r,3.76,4.66,.05,.37,marron)
 for(const signo of [-1,1]){
  const a=signo<0?-w:r,b=signo<0?-r:w
  azulejos([[a,0],[b,0],[b,H],[a,H]])
  const v=u+signo*w
  t.cara(arena,[p(v,0,d),p(v,0,-6.3),p(v,H,-6.3),p(v,H,d)])
  t.cara(ladrillo,[p(u+signo*r,0,0),p(u+signo*r,h,0),p(u+signo*r,h,d),p(u+signo*r,0,d)])
  const c=u+signo*(r+w)/2
  cristal(f,c-1.61,c+1.61,.06,3.44,d+.02,3,detalle)
  caja(c-1.67,c+1.67,3.29,3.95,d+.04,d+.22,signo<0?grafito:0x283e60)
  nombre(t,f,signo<0?3:4,c,3.3,signo<0?5.22:6.34,.61,d+.242)
 }
 const n=detalle?44:16
 for(let i=0;i<n;i++){
  const punto=(j,r)=>[Math.cos(Math.PI*j/n)*r,h+Math.sin(Math.PI*j/n)*r]
  const a=punto(i,r),b=punto(i+1,r)
  azulejos([b,a,[a[0],H],[b[0],H]])
  const v=(q,e)=>p(u+q[0],q[1],e)
  t.cara(i%2?0x9b472d:0xa8502d,[v(a,d),v(b,d),v(b,.02),v(a,.02)])
  for(let j=0;j<(detalle?3:1);j++){
   const radio=r+j*.155,e=d+.11-.028*j
   const A=punto(i,radio),B=punto(i+1,radio)
   t.cara(j===1?marron:ladrillo,[v(A,e),v(B,e),v(punto(i+1,radio+.145),e),v(punto(i,radio+.145),e)])
   t.cara(marron,[v(A,e),v(B,e),v(B,d),v(A,d)])
  }
 }
 panel(u-w,u+w,9.55,H,-6.3,arena)
 caja(u-w-.07,u+w+.07,H-.14,H,-6.36,d+.1,teja)
 nombre(t,f,0,u,12.44,16.57,1.83,d+.19)
}
function ala(t,f,a,b,detalle){
 const {p,panel,caja}=f,n=Math.round((b-a)/5.74),paso=(b-a)/n
 panel(a,b,-.1,4.77,.075,blanco,'ladrillo')
 panel(a,b,4.76,9.52,.073,0x352a26)
 caja(a,b,4.46,4.98,.05,1.23,ladrillo)
 panel(a,b,4.99,5.98,1.155,0x6c919c)
 caja(a,b,5.96,6.035,1.11,1.24,metal)
 for(let i=0;i<n;i++){
  const u=a+i*paso,c=u+paso*.5
  if(detalle){
   for(let j=0;j<4;j++)panel(u+j*paso/4,u+j*paso/4+.045,4.97,5.99,1.171,metal)
   caja(u+.03,u+.29,4.97,9.12,.09,.92,i%2?ladrillo:0x67869b)
   cristal(f,c-paso*.42,c+paso*.42,5.09,8.32,.093,3,true)
  }
  const cerrado=i%3!==0
  panel(c-1.87,c+1.87,.04,3.24,.12,oscuro)
  if(cerrado){
   panel(c-1.7,c+1.7,.06,3.11,.151,0xb2afa9)
   if(detalle)for(let j=1;j<17;j++)panel(c-1.7,c+1.7,j*.18,j*.18+.025,.17,0x777872)
  }else cristal(f,c-1.76,c+1.76,.08,3.16,.16,3,detalle)
  caja(c-1.84,c+1.84,3.12,3.69,.12,.27,i%2?grafito:0x455976)
  if(Math.abs(c-f.l/2)<19)nombre(t,f,c<f.l/2?3:4,c,3.14,c<f.l/2?5.53:6.85,.52,.288)
 }
 // Cubierta inclinada de teja con perfilería vista bajo el alero.
 t.cara(teja,[p(a,8.85,1.74),p(b,8.85,1.74),p(b,10.05,-4.95),p(a,10.05,-4.95)])
 caja(a,b,8.71,8.87,1.52,1.78,0x773a2b)
 if(detalle)for(let j=a;j<b-.037;j+=.33)
  t.cara(0xde7756,[p(j,8.89,1.74),p(j+.04,8.89,1.74),p(j+.04,10.09,-4.95),p(j,10.09,-4.95)])
}
function metrocentro(t,poly,detalle){
 const f=t.fachada(poly[2],poly[4]),u=f.l*.5
 ala(t,f,0,u-9.25,detalle);ala(t,f,u+9.25,f.l,detalle)
 portal(t,f,u,detalle)
 for(let i=0;i<poly.length;i++){
  if(i===2||i===3)continue
  const q=t.fachada(poly[i],poly[(i+1)%poly.length])
  q.panel(0,q.l,-.12,9.51,0,blanco,'ladrillo')
  q.caja(0,q.l,9.34,9.61,-.06,.32,teja)
  for(let a=1;a<q.l-4;a+=6){
   q.panel(a,a+3.9,5.53,7.93,.031,0x445156)
   if(detalle)q.caja(a-.13,a+4.03,7.94,8.11,0,.76,arena)
  }
  if(i===6)acceso(t,q,q.l*.5-4,q.l*.5+4,.03,4,.022,detalle)
 }
 t.planta(poly,9.49,0xc7b4a7)
}

// Chaflán acristalado en el encuentro entre la calle 70 y la carrera 53.
// El rótulo se prolonga en el paño lateral, como en la fotografía exterior.
function banco(t,f,principal,detalle){
 const {panel,caja,l}=f,n=principal?18:Math.round(l/1.25),u=l*.5
 const paso=l/n
 panel(0,l,0,10.2,0,oscuro)
 for(let j=0;j<n;j++){
  const v=j*paso
  panel(v+.03,v+paso-.03,.04,10.16,.017,j%3===0?0x47555d:0x354453)
  panel(v+.04,v+paso-.04,5.71,7.88,.025,j%4===0?0xc2b9a8:0xa19f99)
  if(detalle){
   panel(v+.045,v+paso-.045,7.91,10.13,.023,j%3===0?0x718397:0x657785)
   caja(v,v+.08,0,10.23,0,.19,metal)
  }else panel(v,v+.08,0,10.22,.087,metal)
 }
 for(const y of [2.37,4.03,5.68,7.24,8.76,10.12])panel(0,l,y,y+.055,.065,metal)
 if(principal)acceso(t,f,u-paso*3,u,.02,2.36,.2,detalle)
 caja(0,l,10.19,11.25,-.06,.21,0xfffbed)
 const w=principal?l*.405:l*.82
 caja(u-w/2,u+w/2,4.24,5.35,.146,.51,metal)
 panel(u-w/2+.045,u+w/2-.045,4.28,5.31,.533,0x17478f)
 nombre(t,f,2,u,4.34,Math.min(8,w*1.19),.92,.584)
}
function galeria(t,f,principal,detalle){
 const {l,caja,panel}=f,n=principal?14:7,paso=l/n
 panel(0,l,-.1,10.64,0,0xebe6da)
 caja(0,l,3.76,4.14,0,1.27,0xfaf4e4)
 panel(0,l,3.84,3.905,1.29,azul)
 caja(0,l,4.12,10.66,.03,.84,0xf3eddd)
 for(const y of [4.87,9.94])panel(0,l,y,y+.065,.88,azul)
 for(let i=0;i<n;i++){
  const a=i*paso,b=a+paso,c=a+paso*.5
  if(detalle){
   panel(a,a+.035,4.17,10.65,.855,0x706658)
   caja(a,a+.27,-.1,3.76,.03,.94,arena)
  }
  if(principal&&(i===9||i===10)){
   acceso(t,f,a+.33,b-.08,.06,3.73,.07,detalle)
  }else{
   cristal(f,a+.33,b-.08,.16,3.28,.051,4,detalle)
   caja(a+.31,b-.055,3.0,3.65,.055,.47,i%3?0x475064:0x835241)
  }
  for(const h of [5.37,7.98]){
   cristal(f,a+.3,b-.27,h,h+1.37,.899,5,detalle)
   caja(a+.29,b-.26,h+1.36,h+1.44,.845,1.1,arena)
  }
  if(principal&&i===11){
   caja(a+.28,b-.024,2.91,3.74,.46,.58,0x24517a)
   nombre(t,f,5,c,2.95,8.2,.73,.607)
  }
 }
 const u=paso*(principal?10:3.5),w=principal?paso:paso*.82
 caja(u-w,u+w,3.71,4.01,1.22,2.32,0xe0d9c5)
 caja(u-w,u+w,4.01,5.58,.823,1.72,azul)
 nombre(t,f,1,u,4.09,w*2.12,1.41,1.78)
}
function granCentro(t,poly,detalle){
 for(let i=0;i<poly.length;i++){
  const f=t.fachada(poly[i],poly[(i+1)%poly.length])
  if(i===13||i===12||i===0)banco(t,f,i===13,detalle)
  else if(i===10||i===2)galeria(t,f,i===10,detalle)
  else{
   f.panel(0,f.l,-.12,10.66,0,0xe7e2d5)
   for(const y of [4.87,9.94])f.panel(0,f.l,y,y+.065,.02,azul)
   for(let u=1;u<f.l-3.5;u+=5.15)cristal(f,u,u+3.2,6.45,7.89,.05,3,detalle)
   if(i===9)acceso(t,f,8.55,15.9,.05,3.86,.057,detalle)
  }
  f.caja(0,f.l,10.48,10.66,-.37,.015,arena)
  f.panel(0,f.l,10.24,10.66,-.37,arena)
 }
 t.planta(poly,10.27,0xbebcb4)
}
export function crearOtros(T){
 let mats
 return (lote,detalle=true)=>{
  const grupo=new T.Group(),p=lote.huella
  if(!alturaOtro(lote.osm)||p?.length!==(lote.osm===metro?14:28))return grupo
  grupo.name=lote.osm===metro?'Metrocentro':'Gran Centro'
  const t=taller(T,grupo,mats??=acabados(T)),poly=[]
  for(let i=0;i<p.length;i+=2)poly.push([p[i],p[i+1]])
  if(lote.osm===metro)metrocentro(t,poly,detalle)
  else granCentro(t,poly,detalle)
  t.cerrar()
  for(const m of grupo.children)if(!detalle)m.castShadow=false
  return grupo
 }
}
