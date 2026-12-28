// Barrio Abajo, secuencia de kaartcam de 2018. Cotas estimadas en DRENAJES.md.
// Las coordenadas s y t son las distancias transversal y longitudinal en metros.
// +s apunta al este de la calle y +t al sur, hacia la carrera 52.
function ancla(x,z,X,Z,estacion,lado){
 const L=Math.hypot(X-x,Z-z),u=(z-Z)/L,v=(X-x)/L
 if(estacion<0)estacion+=L
 return {x:x+v*estacion+u*lado,z:z-u*estacion+v*lado,u,v}
}
const reja=ancla(1684.3,693.9,1692.5,651.9,-5.72,0)
const calle47=ancla(1622.6,939.8,1657.1,812.6,8.80,-1.48)
const calle46=ancla(1759,953.8,1774.4,905.6,7.25,-1.48)
const pasoS=.26,pasoT=.32,radio=.066,hombro=.039,alto=.032,borde=.025
// En el fotograma 189328969 la fila más cercana al cruce se interrumpe
// tres tachas antes de la línea central. Las demás filas llegan hasta ella.
function existe(p,col,fila){
 return col>=-5&&col<=5&&fila>=0&&fila<=3&&!(p===calle46&&fila===3&&col>=3)
}
function altura(p,x,z){
 x-=p.x;z-=p.z
 if(Math.abs(x)>1.52||Math.abs(z)>1.04)return 0
 const s=x*p.u+z*p.v,t=z*p.u-x*p.v
 const col=Math.round(s/pasoS),fila=Math.round(t/pasoT+1.5)
 if(!existe(p,col,fila))return 0
 const a=Math.abs(s-col*pasoS),b=Math.abs(t-(fila-1.5)*pasoT)
 // Radio medido sobre las ocho caras del botón. Coincide con la malla.
 const r=Math.max(a,b)+(Math.SQRT2-1)*Math.min(a,b)
 if(r>=radio)return 0
 if(r<hombro)return alto-(alto-borde)*(r/hombro)
 return borde*(radio-r)/(radio-hombro)
}
// Relieve puntual sobre la calzada. La rejilla enrasada no levanta la rueda.
export function alturaDrenaje(x,z){
 if(z<929||z>948||x<1621||x>1762)return 0
 return altura(x<1700?calle47:calle46,x,z)
}
function marco(m,{x,z,u,v}){
 const P=(s,t,y)=>[x+s*u-t*v,y,z+s*v+t*u]
 function plano(s,t,w,d,y,c){
  const a=s-w*.5,b=s+w*.5,f=t-d*.5,g=t+d*.5
  m.cuadro(P(a,g,y),P(b,g,y),P(b,f,y),P(a,f,y),c)
 }
 function barra(s,t,w,d,y,h,c){
  m.caja(x+s*u-t*v,y,z+s*v+t*u,w,h,d,c,u,v)
 }
 return {P,plano,barra}
}
function sumidero(m){
 const {plano,barra}=marco(m,reja)
 // El fondo tapa la demarcación sintética a y=.009 sin abrir un agujero.
 plano(0,0,5.96,.646,.012,0x312923)
 plano(0,0,5.84,.590,.013,0x161618)
 const hierro=[0x795443,0x66493e,0x89604a,0x715649,0x765542]
 for(const k of [-1,1]){
  barra(0,k*.303,5.9,.034,.012,.009,0x876d59)
  barra(k*2.936,0,.037,.574,.012,.009,0x735345)
 }
 // Once huecos por paño en el extremo de 189328682. Largueros y travesaños
 // de hierro oxidado en el contraluz de 189328661.
 for(let j=1;j<=10;j++){
  const t=(j-5.5)*.052
  barra(0,t,5.832,.017,.013,.006,hierro[j%5])
  plano(0,t-.006,5.83,.004,.0196,0xad8a6f)
 }
 for(let n=-13;n<=13;n++){
  const w=n%5===0?.043:.028
  barra(n*.209,0,w,.574,.013,.008,hierro[(n+15)%5])
  plano(n*.209-.006,0,.006,.571,.0215,0xb29982)
 }
}
const anillo=Array.from({length:8},(_,j)=>[Math.cos(j*Math.PI/4),Math.sin(j*Math.PI/4)])
function bandas(m,p){
 const {P,plano}=marco(m,p)
 // Restos de pintura del PARE. El roce de las ruedas ha borrado dos franjas.
 for(let k=0;k<13;k++){
  const s=(k-6)*.207,roce=Math.abs(Math.abs(s)-.8)<.19
  const d=roce?.172:.345-.019*((k*7)%5)
  const c=p===calle47?0x918e84:0xb2ada1
  plano(s,.946+.01*(k%3),.197,d,.012,roce?0x827f79:c)
  if(!roce&&k%3)plano(s,.772,.173,.033,.012,0x9b968d)
 }
 const acero=[0x645e5c,0x7b7774,0x999898,0x8a8580,0x635e5b,0x686360,0x888682,0xa49e93]
 for(let fila=0;fila<4;fila++)for(let col=-5;col<=5;col++){
  if(!existe(p,col,fila))continue
  const s=col*pasoS,t=(fila-1.5)*pasoT,centro=P(s,t,alto)
  const pie=[],canto=[]
  for(const [a,b] of anillo){
   pie.push(P(s+a*radio,t+b*radio,0))
   canto.push(P(s+a*hombro,t+b*hombro,borde))
  }
  for(let j=0;j<8;j++){
   const k=(j+1)%8
   m.cuadro(pie[j],canto[j],canto[k],pie[k],acero[j])
   if(!(j%2))m.cuadro(centro,canto[(j+2)%8],canto[k],canto[j],
    j===4?0xe2ded1:(fila+col)%3?0xbab6ab:0xadaea9)
  }
 }
}
export function drenajes(m,i,j){
 if(i!==6)return
 if(j===2)sumidero(m)
 if(j===3){bandas(m,calle47);bandas(m,calle46)}
}
