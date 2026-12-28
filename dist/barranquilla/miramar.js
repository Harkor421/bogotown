// C. C. Miramar, Transversal 44 con calle 99B. Fuente catastral y límites en MIRAMAR.md.
// El primer paño mira hacia la glorieta. Cotas verticales estimadas en metros.
import {emblema} from './marcas.js'
import {taller,textura} from './buenavista.js'
export const miramar={
 x:-3854.6,z:-379.465,w:68,d:116,a:.2064,h:19.5,frente:0,tipo:'edificio',
 catastro:40638,pieza:1,pisos:3,semilla:406381,
 huella:[-3835,-342.6,-3830.7,-351.7,-3827.6,-359.8,-3824.8,-367.2,-3821,-380.8,
  -3825.6,-403.3,-3827.9,-417.4,-3835.3,-415.9,-3836.7,-422.8,-3829.4,-424.5,
  -3834.6,-435.3,-3838.3,-440.9,-3848,-437.5,-3853.6,-434.2,-3866,-424.9,
  -3874.9,-414.7,-3882,-397.9,-3886.2,-384.6,-3880.2,-382.5,-3880.8,-381.2,
  -3885.2,-381.8,-3887.2,-369.9,-3885.2,-364.9,-3874.9,-316.1,-3860.6,-319.1,-3844.7,-332.2]
}
const {min,max,ceil,sin,cos,PI}=Math
const porcelana=0xf5f3ec,borde=0xb4b5b4,sombra=0x282c32,aluminio=0xc6cdce,blanco=0xffffff
function acabados(T){
 const mate=(map=null)=>new T.MeshLambertMaterial({side:T.DoubleSide,vertexColors:true,map})
 // Cuatro anuncios pintados en un solo lienzo. Las dos primeras filas se recortan
 // sobre la pared para dejar que el revestimiento siga visible entre las letras.
 const signos=mate(textura(T,1024,1024,g=>{
  g.textAlign='center';g.shadowColor='#262d3880';g.shadowBlur=7;g.shadowOffsetX=5;g.shadowOffsetY=7
  g.fillStyle='#167ab2';g.font='italic bold 207px Georgia';g.fillText('m',512,126,244)
  g.fillStyle='#172332';g.font='600 180px system-ui';g.fillText('miramar',512,289,971)
  g.fillStyle='#2f88b1';g.fillRect(84,322,856,12)
  g.fillStyle='#233041';g.font='bold 84px system-ui';g.fillText('centro comercial',512,437,888)
  g.shadowBlur=0;g.shadowOffsetX=0;g.shadowOffsetY=0
  g.fillStyle='#cc2328';g.fillRect(0,512,1024,256)
  g.fillStyle='#fffefb';g.font='italic 900 156px Arial'
  if(!emblema(g,'olimpica',0,512,1024,256))g.fillText('OLÍMPICA',512,697,914)
  g.fillStyle='#084732';g.fillRect(0,768,1024,256)
  g.fillStyle='#ffdc32';g.font='900 169px Arial'
  if(!emblema(g,'dollarcity',0,768,1024,256))g.fillText('Dollarcity',512,952,909)
 }))
 signos.alphaTest=.35;signos.emissiveMap=signos.map;signos.emissive.setHex(0x535353)
 const luz=mate();luz.emissive.setHex(0xffedd0)
 const cristal=mate();cristal.emissive.setHex(0x0b1722)
 return {base:mate(),signos,luz,cristal}
}
function marca(t,f,u,y,w,d,k){
 const h=w*(k===0?.51:.241),a=u-w*.5,b=u+w*.5
 const P=f.p,V=[.998,.498,.248][k],v=[.502,.252,.002][k]
 if(k)f.caja(a-.065,b+.065,y-.05,y+h+.05,d-.16,d-.02,0x676763)
 t.cara(blanco,[P(a,y,d),P(b,y,d),P(b,y+h,d),P(a,y+h,d)],'signos',[.002,v,.998,v,.998,V,.002,V])
}
function paño(f,a,b,y,h,detalle){
 const {panel,caja}=f
 panel(a,b,y,h,0,porcelana)
 if(!detalle||b-a<.2)return
 const n=ceil((b-a)/5.4)
 for(let j=1;j<n;j++){
  const x=a+(b-a)*j/n
  panel(x-.014,x+.014,y,h,.012,borde)
 }
 for(let v=2.81;v<h-.1;v+=2.81)if(v>y)panel(a,b,v,v+.029,.012,borde)
 if(y<.1)caja(a,b,0,.27,0,.08,0xafb2b2)
}
function vidrios(f,a,b,y,h,d,n,claro,detalle){
 const {panel,caja}=f
 panel(a,b,y,h,d,0x394148)
 for(let j=0;j<n;j++){
  const u=a+(b-a)*j/n,v=u+(b-a)/n
  const c=claro?[0x186471,0x2f8592,0x25626a]:[0x8c949f,0x97a4ae,0x898e9c]
  panel(u+.026,v-.026,y+.044,h-.052,d+.024,c[j%3],'cristal')
  if(detalle){
   panel(u+.03,v-.03,h-(h-y)*.31,h-.053,d+.045,claro?0x4f9eae:0xb9bfca,'cristal')
   caja(u,u+.045,y,h,d,d+.075,aluminio)
  }
 }
 panel(a,b,y+(h-y)*.69,y+(h-y)*.69+.052,d+.084,aluminio)
}
function portal(t,f,garaje,detalle){
 const {p,l,caja,panel}=f,a=garaje?.59:.24,b=garaje?6.4:l-.24,h=garaje?3.58:4.66
 const z=garaje?-5.32:-3.55
 paño(f,0,a,0,5.64,detalle);paño(f,b,l,0,5.64,detalle);paño(f,a,b,h,5.64,detalle)
 for(const x of [a,b])t.cara(0xaeada8,[p(x,0,z),p(x,0,0),p(x,h,0),p(x,h,z)])
 for(const y of [0.025,h])t.cara(y===h?0x66676a:0x777272,[p(a,y,z),p(b,y,z),p(b,y,0),p(a,y,0)])
 if(garaje){
  panel(a,b,0,h,z,0x131b23)
  for(const x of [a+.24,b-.24])caja(x-.09,x+.09,.03,.19,z,0,0xe6b841)
  for(const x of [a+.06,b-.17])for(let j=0;j<8;j++)panel(x,x+.11,.29+j*.26,.55+j*.26,.02,j%2?0xf8b722:sombra)
 }else{
  vidrios(f,a,b,.04,h,z,8,true,detalle)
  const c=(a+b)/2
  for(const x of [c-.19,c+.19])caja(x-.029,x+.029,.84,1.87,z+.06,z+.15,aluminio)
  caja(a,b,3.12,3.32,z+.03,z+.38,0x37454b)
  for(let j=0;j<5;j++)caja(a+j*(b-a)/5+.01,a+j*(b-a)/5+.06,.035,.055,z+.21,0,0xeee0cc)
  if(detalle)for(let j=0;j<8;j++){
   const x=a+.46+j*(b-a-.86)/7
   caja(x-.1,x+.1,h-.054,h,z+.26,-.29,blanco,'luz')
  }
 }
}
function jardin(t,f,detalle){
 const {l,caja,p}=f
 caja(.1,l-.1,.01,.66,.01,1.02,0xbdb6ad)
 caja(.08,l-.08,.65,.72,0,1.07,porcelana)
 caja(.18,l-.18,.72,.78,.11,.93,0x41382e)
 if(!detalle)return
 for(let j=0;j<l-1;j++){
  const x=j+.51,h=.41+.21*sin(j*18)
  for(let k=0;k<9;k++){
   const q=k*2.4
   t.cara([0x779149,0x497232,0x678536][k%3],[p(x-.09,.74,.52),p(x+.09,.74,.52),p(x+.46*sin(q),.94+h*.61,.53+.42*cos(q)),p(x+.32*sin(q),.8+h,.49+.3*cos(q))])
  }
 }
}
function rejilla(f,detalle){
 const {l,caja,panel}=f,n=Math.round(l/7.5),w=l/n
 for(let i=0;i<n;i++){
  const x=w*i+.49,b=w*(i+1)-.49
  panel(x,b,11.34,17.12,.046,detalle?0x53595e:0xb7babc)
  if(detalle)for(let j=0;j<36;j++){
   const y=11.35+.159*j
   panel(x,b,y,y+.104,.083,0xd1d3d0)
  }
  for(let j=0;j<=5;j++){
   const u=x+(b-x)*j/5
   caja(u-.042,u+.042,11.34,17.17,.032,.15,0xe8e8e1)
  }
  caja(x,b,11.25,11.35,.01,.17,aluminio)
 }
}
function azotea(t,P,detalle){
 // Dos volúmenes laterales blancos, patio de instalaciones y cubierta bombeada del atrio.
 const y=16.46
 t.planta(P,y,0xaba7a4)
 for(const [indices,otras,h] of [
  [[22,23,24,25],[[-3863.3,-363.7]],18.62],
  [[3,4,5,6,7,8,9,10,11,12,13,14],[[-3846,-410],[-3844,-380]],19.5]
 ]){
  const pol=indices.map(i=>P[i]).concat(otras)
  t.planta(pol,h,porcelana)
  for(let k=indices.length-1;k<pol.length;k++){
   const f=t.fachada(pol[k],pol[(k+1)%pol.length])
   f.panel(0,f.l,y,h,0,0xd4d3ce)
  }
 }
 const ar=t.fachada([-3852,-350],[-3857.4,-378.9])
 const q=(v,u)=>ar.p(v,16.51+2.42*sin(PI*u),7.24*cos(PI*u))
 for(let i=0;i<20;i++){
  const a=i/20,b=a+.05
  t.cara(i%4?0xf5f5ef:0xe2e2de,[q(0,a),q(ar.l,a),q(ar.l,b),q(0,b)])
  for(const d of [0,ar.l])t.cara(0xb4c4ca,[ar.p(d,16.48,0),q(d,a),q(d,b)])
 }
 if(!detalle)return
 const f=t.fachada([-3877,-386],[-3851,-392])
 for(let j=0;j<5;j++){
  const x=1+j*4
  f.caja(x,x+2.7,y,17.83,-1.74,.93,0x737c82)
  f.caja(x,x+2.7,17.83,17.9,-1.74,.94,aluminio)
  for(let k=0;k<9;k++)f.panel(x+.15,x+2.55,y+.15+k*.126,y+.195+k*.126,.96,sombra)
 }
 for(const [x,z] of [[-3856,-342],[-3845,-349],[-3837,-357],[-3834,-367],[-3844,-366]]){
  const r=t.fachada([x,z],[x+1,z])
  r.caja(-.42,.42,y,16.89,-.42,.42,aluminio)
  r.caja(-.05,.05,16.87,22.81,-.05,.05,0x727980)
  for(const d of [-1,1])r.caja(.42*d-.16,.42*d+.16,20.34,22.38,-.11,.12,0xa6aab0)
  r.caja(-.5,.5,21.76,21.85,-.056,.056,0x676e73)
 }
}
export function crearMiramar(T){
 let mats
 return (lote,detalle=true)=>{
  const grupo=new T.Group(),P=[]
  grupo.name='Miramar · Transversal 44'
  const t=taller(T,grupo,mats??=acabados(T)),v=lote.huella
  for(let i=0;i<v.length;i+=2)P.push([v[i],v[i+1]])
  for(let i=0;i<P.length;i++){
   const f=t.fachada(P[i],P[(i+1)%P.length]),{panel,caja,l}=f
   const h=i>=3&&i<14?19.5:i>=22&&i<=24?18.62:16.94
   if(i===1||i===23){
    portal(t,f,i===23,detalle)
    paño(f,0,l,5.64,h,detalle)
   }else paño(f,0,l,0,h,detalle)
   caja(0,l,h-.16,h,.008,.17,0xd4d7d5)
   if(i===0)vidrios(f,.31,l-.25,.12,4.61,.052,5,true,detalle)
   if(i<3)vidrios(f,.24,l-.23,6.03,9.28,.049,5,false,detalle)
   if(i===2){
    for(let j=0;j<6;j++)caja(.19+j*.49,l-.8,0,.15*(j+1),.05,2.26-.29*j,0x97908a)
    for(const u of [.32,3.25,6.18]){
     for(let j=0;j<2;j++)caja(u+j*.45,u+j*.45+.06,0,1.81,.24+j*.73,.32+j*.73,aluminio)
    }
   }
   if(i>=3&&i<=5){rejilla(f,detalle);jardin(t,f,detalle)}
   if(i===3)marca(t,f,l*.5,4.02,11.8,.12,0)
   if(i===4)marca(t,f,l*.59,16.6,10.59,.24,1)
   if(i===7)vidrios(f,.06,l-.06,.1,4.01,.03,4,true,detalle)
   if(i===23)marca(t,f,l*.53,8.51,10.66,.09,0)
   if(i===24){
    marca(t,f,l*.54,15.52,10.86,.25,1)
    marca(t,f,l*.54,12.48,10.86,.25,2)
   }
   if(i===10||i===18||i===20){
    panel(.07,l-.07,.05,3.6,.03,sombra)
    if(detalle)for(let j=0;j<25;j++)panel(.1,l-.1,.21+.132*j,.29+.132*j,.06,0x70747b)
   }
   if([15,16,22].includes(i)){
    for(let y=2;y<13;y+=5.42)vidrios(f,1,l-1,y,y+1.45,.055,ceil(l/2.3),false,detalle)
   }
  }
  azotea(t,P,detalle);t.cerrar()
  return grupo
 }
}
