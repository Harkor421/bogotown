import {emblema} from './marcas.js'
// Único de Barranquilla, vía OSM 1089191676. Las cotas verticales son proporciones
// de las fotografías. El pórtico conserva la esquina curva de la huella. Ver UNICO.md.
import {taller,textura} from './buenavista.js'
const marfil=0xede9df,blanco=0xfff9f2,gris=0x938e87,arena=0xc5a57f,roca=0xa48665
const roble=0xb45023,bronce=0x67321c,sombra=0x292c32,acero=0xb2babe,vidrio=0x394653
const {sin,cos,PI,hypot}=Math
function materiales(T){
 const mate=(map=null)=>new T.MeshLambertMaterial({side:T.DoubleSide,vertexColors:true,map})
 const anuncio=mate(textura(T,1024,256,g=>{
  if(emblema(g,'unico',0,0,1024,256))return
  g.fillStyle='#ede9df';g.fillRect(0,0,1024,256)
  g.textAlign='center';g.textBaseline='middle';g.shadowColor='#41352699';g.shadowBlur=5;g.shadowOffsetX=4;g.shadowOffsetY=9
  g.font='italic 900 164px system-ui';g.fillStyle='#1163ae';g.fillText('ÚNICO',326,136,555)
  g.font='italic 800 75px system-ui';g.fillStyle='#be262d';g.fillText('C.C. OUTLET',786,148,375)
 }))
 const puerta=mate(textura(T,512,128,g=>{
  g.fillStyle='#10518d';g.fillRect(0,0,512,128)
  g.textAlign='center';g.fillStyle='#fff';g.font='700 53px system-ui';g.fillText('BIENVENIDO',256,75,456)
  g.font='500 22px system-ui';g.fillText('BARRANQUILLA',256,108)
 }))
 const piedra=mate(textura(T,512,256,g=>{
  g.fillStyle='#816e58';g.fillRect(0,0,512,256)
  for(let j=0;j<8;j++)for(let i=-1;i<6;i++){
   const x=i*96+j%2*48
   g.fillStyle=['#d4b695','#cbaa84','#cca984','#e1c6a7'][(j*3+i+4)%4];g.fillRect(x,j*32,95,31)
   g.fillStyle='#fff8cc7a';g.fillRect(x,j*32,94,2)
  }
  for(let i=0;i<6200;i++){g.fillStyle=i%2?'#ffffff27':'#62432828';g.fillRect(i*127.18%512,i*i*33.054%256,3,2)}
 }))
 anuncio.alphaTest=.26
 for(const m of [anuncio,puerta]){m.emissiveMap=m.map;m.emissive.setHex(0x494949)}
 const luz=mate();luz.emissive.setHex(0xffe7b3)
 return {base:mate(),anuncio,puerta,piedra,luz}
}
function palmera(t,x,z,h){
 const p=(i,y,r)=>[x+r*cos(PI*i/4)+.16*y/h,y,z+r*sin(PI*i/4)]
 for(let j=0;j<10;j++)for(let i=0;i<8;i++){
  const u=h*j/10,v=u+.1*h,r=.21-.007*j
  t.cara(j>7?0x687f33:j%2?0xa08c74:0x90806c,[p(i,u,r),p(i+1,u,r),p(i+1,v,r-.007),p(i,v,r-.007)])
 }
 for(let j=0;j<15;j++){
  const a=2.4*j,d=cos(a),s=sin(a),l=2.52+.49*cos(15*j),b=.55+1.23*cos(j*31)
  const q=(v,w)=>[x+.16+l*v*d-w*s,h+b*v+1.1*sin(v*PI)-.27*v*v,z+l*v*s+w*d]
  const color=[0x416d2e,0x788f34,0x305527,0x507b2e][j%4]
  for(let i=0;i<7;i++){
   const v=i/7,V=(i+1)/7,r=.33*sin(PI*V)
   for(const k of [-1,1])t.cara(color,[q(v,0),q(V,0),q(V+.03,k*r),q(v+.025,k*.33*sin(PI*v))])
  }
 }
}
function acceso(t,arco,detalle){
 // u crece hacia la derecha del visitante, d hacia la calle.
 const f=t.fachada([-1243.6,1105.3],[-1243.6,1104.3]),{p,caja,panel}=f
 const cara=t.cara,angulo=[-1257,10.2,1105.3]
 for(let i=0;i<arco.length-1;i++){
  const [x,z]=arco[i],[X,Z]=arco[i+1]
  cara(sombra,[angulo,[x,10.2,z],[X,10.2,Z]])
  const b=t.fachada(arco[i+1],arco[i])
  b.panel(0,b.l,10.2,13.4,0,marfil)
  b.panel(0,b.l,10.2,10.31,.015,0xb19859)
  // El nombre recorre varios segmentos consecutivos de la marquesina.
  const a=Math.max(z,1099.1),e=Math.min(Z,1111.5)
  if(e<=a)continue
  const punto=(v,y)=>[x+(X-x)*(v-z)/(Z-z)+.04,y,v],u=v=>(1111.5-v)/12.4
  cara(0xffffff,[punto(e,10.36),punto(a,10.36),punto(a,13.38),punto(e,13.38)],'anuncio',[u(e),0,u(a),0,u(a),1,u(e),1])
 }
 // Dos alas cierran el pórtico a los lados de la escalinata.
 const costados=[[-13.4,-7.4],[12.1,-5.9]]
 for(const [u,d] of costados){
  const extremo=[u<0?-6.15:5.55, -13.4]
  const [v,b]=extremo
  cara(marfil,[p(u,0,d),p(v,0,b),p(v,10.2,b),p(u,10.2,d)])
  cara(sombra,[p(u,10.2,d),p(v,10.2,b),angulo])
 }
 panel(-6.15,5.55,0,10.2,-13.4,0x89776c)
 panel(-4.6,4.6,3.42,8.85,-13.36,0x1e2834)
 cara(sombra,[p(-6.15,10.2,-13.4),p(5.55,10.2,-13.4),angulo])
 cara(nieve,[p(-4.6,7.1,-13.33),p(4.6,7.1,-13.33),p(4.6,8.86,-13.33),p(-4.6,8.86,-13.33)],'puerta',[0,0,1,0,1,1,0,1])
 for(let i=-4;i<=4;i++)panel(i*1.13-.037,i*1.13+.037,3.42,7.12,-13.3,acero)
 // Huellas y contrahuellas retranqueadas dentro del contorno del centro.
 const n=detalle?19:6
 for(let i=0;i<n;i++){
  const d=-1.86-10.65*i/n,y=3.42*(i+1)/n
  panel(-5.6,5.6,y-3.42/n,y,d,0xb37046)
  const b=i===n-1?-13.42:d-10.65/n
  cara(i%2?0xda955f:0xd9a271,[p(-5.6,y,d),p(5.6,y,d),p(5.6,y,b),p(-5.6,y,b)])
  if(detalle)panel(-5.6,5.6,y-.026,y,d+.005,0xedc59b)
 }
 // Pretil de piedra a la derecha y celosías de madera anaranjada a la izquierda.
 caja(5.58,9.27,0,3.42,-12.87,-3.8,roca)
 for(const [a,b,c,d] of [[5.58,9.27,-3.78,-3.78],[5.57,5.57,-3.8,-12.9],[9.27,12.1,-3.82,-5.88]]){
  cara(nieve,[p(a,0,c),p(b,0,d),p(b,3.42,d),p(a,3.42,c)],'piedra',[0,0,1.6,0,1.6,2.3,0,2.3])
 }
 for(let i=0;i<3;i++){
  const u=-10.56+1.91*i,d=-5.61-2.65*i
  caja(u-1.02,u+1,0,6.11+i*.69,d-3.53,d,blanco)
  panel(u-.88,u+.87,.4,5.95+i*.69,d+.018,vidrio)
  const lado=t.fachada([p(u+1,0,d)[0],1105.3-u-1],[p(u+1,0,d-3.53)[0],1105.3-u-1])
  lado.panel(0,3.53,.35,6.1+i*.69,0,bronce)
  if(detalle)for(let k=0;k<18;k++)lado.caja(k*.195,k*.195+.11,.36,6.1+i*.69,0,.114,k%2?roble:0xdc7231)
 }
 if(!detalle)return
 for(let i=0;i<2;i++){
  const a=5.98+i*3.5
  const q=(u,y)=>p(u,y,-13.36+(u-5.55)*1.145)
  cara(bronce,[q(a,4.1),q(a+1.85,4.1),q(a+1.85,9.4),q(a,9.4)])
  for(let j=0;j<15;j++){
   const x=a+j*.122
   cara(roble,[q(x,4.1),q(x+.066,4.1),q(x+.066,9.4),q(x,9.4)])
  }
 }
 for(let j=0;j<=9;j++){
  const d=-1.86-10.65*j/9,y=.18+3.24*j/9
  caja(-.043,.043,y-.14,y+1.01,d-.043,d+.043,acero)
 }
 for(const u of [-.047,.047])cara(acero,[p(u,1.15,-1.86),p(u,1.24,-1.86),p(u,4.48,-12.51),p(u,4.39,-12.51)])
 for(let i=0;i<7;i++)caja(5.6+i*.56,5.65+i*.56,3.42,4.4,-3.98,-3.9,acero)
 caja(5.6,9.05,4.36,4.42,-3.98,-3.9,acero)
 for(let i=-42;i<=42;i++){
  const u=i*.22,b=-.3-.044*u*u,d=-12.8+.45*Math.abs(u)
  cara(0x534843,[p(u,10.182,b),p(u+.11,10.182,b),p(u+.11,10.182,d),p(u,10.182,d)])
  if(i%12===0)cara(nieve,[p(u,10.14,b-.8),p(u+.08,10.14,b-.8),p(u+.08,10.14,b-3.5),p(u,10.14,b-3.5)],'luz')
 }
 for(const [u,d,h] of [[-9.35,-2.9,8.5],[8.3,-3.05,7.8]]){
  const [x,,z]=p(u,0,d)
  caja(u-.56,u+.56,0,.35,d-.59,d+.59,0x41623a)
  palmera(t,x,z,h)
 }
}
const nieve=0xffffff
export function crearUnico(T){
 let mats
 return (lote,detalle=true)=>{
  const grupo=new T.Group(),pol=[]
  grupo.name='Único · calle 74'
  for(let i=0;i<lote.huella.length;i+=2)pol.push([lote.huella[i],lote.huella[i+1]])
  const t=taller(T,grupo,mats??=materiales(T))
  t.planta(pol,13.4,0xb8b5ae)
  // El compilador entrega el anillo en sentido negativo. Se usan los vértices
  // del arco en orden creciente de z para el desarrollo del paño de letras.
  const arco=pol.filter(([x,z])=>x> -1251.2&&z>1093&&z<1119).sort((a,b)=>a[1]-b[1])
  const esquinas=new Set(arco)
  const puertas=[[-1445.9,1112.7],[-1283.3,1174.5],[-1272.1,1158]]
  const rampas=[[-1278.2,1166.3],[-1315.7,1069.6],[-1376,1135.3],[-1362.8,1220.7]]
  for(let i=0;i<pol.length;i++){
   const a=pol[i],b=pol[(i+1)%pol.length]
   if(esquinas.has(a)&&esquinas.has(b))continue
   const f=t.fachada(a,b),{l,panel}=f
   if(l<.02)continue
   const vidriera=a[0]>-1298&&a[1]>1117&&a[1]<1194
   panel(0,l,-.16,13.4,0,marfil);panel(0,l,0,2.8,.018,arena)
   panel(0,l,8.22,8.68,.041,gris);panel(0,l,12.99,13.38,.043,gris)
   if(vidriera){
    panel(0,l,3.21,8.09,.048,vidrio)
    for(let j=0;j<l;j+=2.44)panel(j,Math.min(l,j+.11),3.21,8.1,.066,acero)
   }
   if(detalle){
    for(let j=0;j<l;j+=5.5){
     panel(j,Math.min(l,j+.04),2.88,13.02,.069,gris)
     if(l>17&&j+4.6<=l&&!vidriera){
      panel(j+.3,j+4.5,4.2,7.93,.08,bronce)
      for(let r=0;r<18;r++)panel(j+.31+r*.232,j+.45+r*.232,4.2,7.93,.11,r%2?roble:0xc57036)
     }
    }
    for(const y of [.7,1.4,2.1])panel(0,l,y,y+.031,.052,roca)
   }
   const incluye=lista=>lista.some(([x,z])=>hypot(a[0]-x,a[1]-z)<.22)
   const entrada=incluye(puertas)
   if(entrada||incluye(rampas)){
    // Accesos sobre vértices, con el frente repartido entre los dos segmentos.
    const antes=pol[(i+pol.length-1)%pol.length],anterior=t.fachada(antes,a)
    for(const c of [anterior,f]){
     const w=Math.min(c.l,entrada?2.4:3.15),u=c===f?0:c.l-w
     c.panel(u,u+w,0,4.7,.18,entrada?vidrio:sombra)
     c.caja(u,u+w,4.7,5.3,.1,.49,entrada?0x2763a1:0x43515b)
     if(entrada)for(let j=0;j<3;j++)c.panel(u+j*w/3,u+j*w/3+.05,0,4.7,.192,acero)
    }
   }
  }
  acceso(t,arco,detalle)
  if(detalle){
   // Bandas de chapa sobre la cubierta horizontal. No se conocen los equipos de azotea.
   const f=t.fachada([-1460,1169],[-1344,1230])
   for(let i=0;i<35;i++)f.caja(i*3.2,i*3.2+.085,13.404,13.45,-20,10,0x918e88)
  }
  t.cerrar()
  return grupo
 }
}
