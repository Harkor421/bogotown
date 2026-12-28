// Barrio Colombia. Los dos frentes siguen el borde de calle comprobado de OSM.
// Ver HOTELES_COLOMBIA.md sobre la escala y las partes sin fotografía.
import {textura,taller} from './buenavista.js'
const costa=732268600,barahona=778607867
export const alturaHotel=id=>id===costa?12.75:id===barahona?11.85:0
const marfil=0xfffdf2,aluminio=0xb6babc,antracita=0x273544,acero=0x858984,ocre=0xad4d30
function acabados(T){
 const mate=map=>new T.MeshLambertMaterial({map,side:T.DoubleSide,vertexColors:true})
 const ladrillo=mate(textura(T,512,512,g=>{
  g.fillStyle='#e2bd9b';g.fillRect(0,0,512,512)
  for(let j=0;j<44;j++)for(let i=-1;i<16;i++){
   g.fillStyle=['#bc5c42','#c26342','#c46953','#c25e43','#bf5b42'][Math.abs(3*i+j*j)%5]
   g.fillRect(i*32+(j%2)*16,j*512/44,31,10.8)
  }
 }))
 const letreros=mate(textura(T,1024,512,g=>{
  g.textAlign='center';g.textBaseline='middle'
  g.fillStyle='#fff6d3';g.font='bold 82px Georgia';g.fillText('BARAHONA 72',512,66,944)
  g.fillStyle='#195b47';g.font='bold 95px Georgia';g.fillText('COSTA LINDA',512,192,950)
  g.fillStyle='#a61e29';g.font='bold 109px Arial';g.fillText('HOTEL',512,320,945)
  g.fillStyle='#1d2333';g.font='bold 79px Arial';g.fillText('PARKING  →',512,448,923)
 }))
 letreros.alphaTest=.3
 return {base:mate(null),ladrillo,letreros}
}
function aviso(t,f,x,y,w,h,d,i){
 const {p}=f,a=x-w*.5,b=x+w*.5,v=.75-i*.25
 t.cara(0xffffff,[p(a,y,d),p(b,y,d),p(b,y+h,d),p(a,y+h,d)],'letreros',
  [.004,v+.003,.996,v+.003,.996,v+.247,.004,v+.247])
}
function ventana(f,a,b,h,k,d,n,detalle){
 const paso=(b-a)/n
 for(let j=0;j<n;j++){
  const u=a+j*paso
  f.panel(u,u+paso,h,k,d,[0x4e6670,0x587488,0x344457,0x708997][j%4])
  f.panel(u,u+.05,h,k,d+.02,antracita)
  if(detalle)f.panel(u+.065,u+.12,h,k,d+.028,0x97abb0)
 }
 for(const v of [h,k])f.panel(a,b,v-.02,v+.05,d+.04,aluminio)
}
function costaLinda(t,f,detalle){
 const {l,caja,panel}=f,c=l*.5
 panel(0,l,-.04,4.44,0,0x934334)
 for(const a of [2.2,c+.7]){
  ventana(f,a,a+3.52,.21,3.3,.03,3,detalle)
  caja(a,a+3.55,2.7,2.86,.04,.1,aluminio)
  caja(a-.1,a,.06,3.36,.03,.12,marfil)
 }
 for(const [a,b] of [[.15,8.96],[13.5,l-.14]]){
  for(const y of [.38,.72,1.06])caja(a,b,y,y+.034,.39,.46,aluminio)
  for(let x=a;x<b;x+=1.7)caja(x,x+.061,.04,1.11,.36,.44,acero)
 }
 caja(0,l,3.45,4.42,0,.12,marfil)
 caja(-.14,l+.14,4.55,4.68,0,1.96,0x99958d)
 for(let q=0;q<=11;q++){
  const x=l*q/11
  caja(x-.04,x+.04,4.43,4.65,0,2.06,antracita)
  if(detalle)caja(x-.025,x+.025,4.24,4.42,0,.45,acero)
 }
 for(let j=0;j<13;j++){
  const y=4.7+j*.555
  caja(0,l,y,y+.543,-.03,0,marfil)
 }
 for(let j=0;j<10;j++)ventana(f,c-4.56,c+4.56,4.79+j*.66,5.42+j*.66,.04,11,detalle)
 for(const x of [1.55,l-1.55])for(const y of [6.14,9.8]){
  caja(x-.62,x+.62,y,y+.91,0,.075,antracita)
  ventana(f,x-.51,x+.51,y+.1,y+.8,.088,2,detalle)
 }
 for(const x of [c-1.33,c+1.33])caja(x-.14,x+.14,4.62,12.75,0,.58,0xc4452b)
 for(let j=0;j<2;j++)caja(.3,l-.3,12.04+j*.27,12.08+j*.27,-.14,-.03,aluminio)
 for(let x=1;x<l;x+=1.28)caja(x,x+.04,11.88,12.41,-.14,-.065,acero)
 // El cartel se mantiene dentro de la línea de acceso, sin atravesar el andén.
 caja(.61,.77,0,3.72,.32,.47,antracita)
 caja(.09,2.23,1.93,3.64,.38,.51,marfil)
 aviso(t,f,1.16,3.11,2.04,.43,.54,1)
 aviso(t,f,1.16,2.43,1.71,.49,.54,2)
 aviso(t,f,1.16,2.02,1.71,.3,.54,3)
}
function barahona72(t,f,detalle){
 const {l,caja,panel}=f
 panel(0,l,-.1,11.85,0,0xe7ceb0,'ladrillo')
 // Paños de ladrillo separados por balcones blancos, acceso y galería oriental.
 for(const [a,b] of [[.13,1.32],[2.52,3.72],[5.27,6.5],[7.14,9.52],[10.38,11.82],[15.7,17.42],[19.08,l-.12]]){
  for(const y of [4.17,7.82]){
   ventana(f,a,b,y,y+2.96,.035,3,detalle)
   if(a>7&&a<11&&y<5)continue
   caja(a-.19,b+.18,y-.12,y+.1,0,.73,marfil)
   caja(a-.19,b+.18,y+.87,y+1.03,.65,.73,marfil)
   if(detalle){
    for(let x=a-.16;x<b+.17;x+=.147)caja(x,x+.062,y+.09,y+.94,.62,.72,marfil)
   }else panel(a-.17,b+.16,y,y+.92,.69,0xc7cacf)
   for(const x of [a-.19,b+.098])caja(x,x+.088,y,y+1,0,.71,marfil)
  }
  caja(a-.18,b+.18,10.82,11.69,0,.65,marfil)
 }
 for(const [a,b] of [[.13,1.32],[2.52,3.72],[5.27,6.5],[9.6,11.74],[12.08,20.99]])
  ventana(f,a,b,.19,3.5,.042,Math.ceil(b-a),detalle)
 caja(6.37,12.22,3.66,4.17,.04,1.02,marfil)
 caja(7.11,11.97,4.17,5.09,.93,1.02,marfil)
 panel(6.54,9.64,.1,3.47,.11,0xc5664c,'ladrillo')
 aviso(t,f,8.09,2.41,2.95,.48,.145,0)
 caja(11.91,l,.18,.59,.02,.4,marfil)
 for(let x=12;x<l;x+=1.63)caja(x,x+.13,.23,3.97,.03,.22,marfil)
 if(detalle)for(let x=12;x<l;x+=.147)caja(x,x+.062,3.06,3.95,.05,.21,marfil)
 caja(11.8,l,3.94,4.05,.01,.56,marfil)
}
export function crearHotelesColombia(T){
 let materiales
 return (b,detalle)=>{
  const g=new T.Group(),t=taller(T,g,materiales??=acabados(T)),p=[]
  for(let j=0;j<b.huella.length;j+=2)p.push([b.huella[j],b.huella[j+1]])
  const cl=b.osm===costa,h=cl?11.9:b.h
  g.name=b.ficha?.nombre||(cl?'Hotel Costa Linda':'Barahona 72')
  t.planta(p,h,0xb2aaa0)
  for(let j=0;j<p.length;j++){
   const f=t.fachada(p[j],p[(j+1)%p.length])
   if(j===b.frente)(cl?costaLinda:barahona72)(t,f,detalle)
   else{
    f.panel(0,f.l,-.1,h,0,cl?0xcac6bf:0xe9cbb5,cl?'base':'ladrillo')
    f.panel(0,f.l,h-.23,h,.02,marfil)
   }
  }
  t.cerrar()
  return g
 }
}
