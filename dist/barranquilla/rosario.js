// Iglesia Nuestra Señora del Rosario. Ver ROSARIO.md para plantas y referencias.
import {taller} from './buenavista.js'
import {ocupa} from './huellas.js'

const templo=793541297,torre=793541296
export function alturaRosario(id){return id===templo?14.52:id===torre?22.6:0}

// Ambos lotes comparten la arista de la nave y el campanario. Origen en
// el centro de la caja OSM del templo. +z local mira hacia la calle 41.
const X=1951.3,Z=1516.9,A=113*Math.PI/256
const {sin,cos,PI,hypot,abs,min,max}=Math,C=cos(A),S=sin(A)
const xy=(u,v)=>[X+u*C+v*S,Z-u*S+v*C]
const pos=(u,y,v)=>[X+u*C+v*S,y,Z-u*S+v*C]
const U=(x,z)=>C*(x-X)-S*(z-Z),V=(x,z)=>S*(x-X)+C*(z-Z)
const frente=21.19,izq=-6.54,union=8.01,der=12.39
const portadas=[-3.89,.74,5.37]
const pilas=[izq,-1.88,3.36,union]
const pasos=[]
// Primer tramo ancho, segundo tramo central, tres umbrales y acceso lateral.
for(let k=0;k<4;k++)pasos.push([-14.75+k*.28,14.22-k*.28,21.15,29.1-k*.375,.19+k*.15])
for(let k=0;k<5;k++)pasos.push([-8.59+k*.31,10.14-k*.31,21.15,26.61-k*.39,.78+k*.14])
for(const x of portadas)for(let k=0;k<3;k++)
 pasos.push([x-1.37,x+1.37,21.15,22.33-k*.34,1.46+k*.12])
for(let k=0;k<3;k++)pasos.push([17.03,18.28-k*.34,-15.64,-11.92,.15+k*.135])
export function atrioRosario(x,z){
 if(abs(x-X)>33||abs(z-Z)>25)return 0
 const u=U(x,z),v=V(x,z)
 for(let i=pasos.length-1;i>=0;i--){
  const [a,b,c,d,h]=pasos[i]
  if(u>=a&&u<=b&&v>=c&&v<=d)return h
 }
 return 0
}
const tramos=[[-6.68,4.09],[5.88,19.18]]
export function ocupaRosario(b,x,z,r=0,y=0){
 if(y>alturaRosario(b.osm)||b.osm!==templo&&b.osm!==torre)return false
 if(b.osm===torre)return ocupa(b.huella,x,z,r)
 const u=U(x,z),v=V(x,z)
 const caja=(a,b,c,d)=>u>=a-r&&u<=b+r&&v>=c-r&&v<=d+r
 if(y<3){
  for(const [a,b] of tramos)if(caja(16.84,17.17,a,b))return true
  if(caja(12.34,17.14,19.01,19.29))return true
 }
 if(y<6.54&&caja(-15.36,izq,17.42,21.19))return true
 if(v>20.8&&y<=12.28)for(const a of pilas)if(caja(a-.23,a+.23,20.97,21.62))return true
 if(y>12.28)return v>20.71-r&&v<21.67+r&&pilas.some(a=>abs(a-u)<.31+r&&abs(a-.74)<3)
 if(y>10.23)return caja(-1.94,3.41,-21.06,21.25)||
   y<=10.59&&caja(-17.03,17.08,-16,-11)||
   v>20.82-r&&v<21.65+r&&pilas.some(a=>abs(a-u)<.31+r)
 return ocupa(b.huella,x,z,r)
}

const crema=0xffedbf,sillar=0xf4e1b2,sol=0xfff1ca,blanco=0xfff9e1,
 gris=0xb8b3aa,piedra=0xd0c9bb,oscuro=0x797062,hierro=0x393633,
 ocre=0xc9ac7c,hueco=0x302b28,azul=0x243340,teja=0xa87059,
 madera=0x663526,bronce=0xb88f55,chapa=0x978c7c,rojo=0x95432b
function modelar(t,b,detalle){
 const {cara}=t
 const f=(u,v,du=1,dv=0)=>t.fachada(xy(u,v),xy(u+du,v+dv))
 const F=f(0,frente)
 function caja(a,b,c,d,e,h,r){
  F.caja(a,b,c,d,e-frente,h-frente,r)
  F.panel(a,b,c,d,e-frente,r)
 }
 function perfil(q,p,d,color){cara(color,p.map(([u,v])=>q.p(u,v,d)))}
 function barra(q,x,y,X,Y,d,w,col){
  const k=w*.5/(hypot(X-x,Y-y)||1),a=(Y-y)*k,h=(x-X)*k
  perfil(q,[[x+a,y+h],[X+a,Y+h],[X-a,Y-h],[x-a,y-h]],d,col)
 }
 function arco(x,y,r,h,n=detalle?9:4){
  const a=[]
  // Dos ramas de ojiva. El arranque de cada mitad queda vertical.
  for(let i=-n;i<=n;i++){
   const w=1-abs(i)/n
   a[i+n]=[x+Math.sign(i)*r*(1-.79*w*w-.21*w*w*w),y+h*w]
  }
  return a
 }
 function moldura(q,a,b,d,e,col){
  for(let j=1;j<a.length;j++){
   cara(col,[q.p(...a[j-1],d),q.p(...a[j],d),q.p(...b[j],e),q.p(...b[j-1],e)])
  }
 }
 function anillo(q,x,y,r,k,d,col,n=detalle?36:12){
  const vuelta=R=>Array.from({length:n+1},(_,i)=>[x+R*sin(i*2*PI/n),y+R*cos(i*2*PI/n)])
  moldura(q,vuelta(r),vuelta(k),d,d,col)
 }
 function disco(q,x,y,r,d,col,n=detalle?32:12){
  perfil(q,Array.from({length:n},(_,i)=>[x+r*cos(i*2*PI/n),y+r*sin(i*2*PI/n)]),d,col)
 }
 function rosa(q,x,y,r,d=0,n=16){
  disco(q,x,y,r,d+.036,oscuro)
  disco(q,x,y,r*.9,d+.047,hueco)
  anillo(q,x,y,r*.91,r*.82,d+.059,blanco)
  anillo(q,x,y,r*.33,r*.24,d+.066,piedra)
  disco(q,x,y,r*.21,d+.069,azul)
  for(let i=0;i<n;i++){
   const a=i*2*PI/n
   const p=(u,v)=>[x+r*(u*cos(a)-v*sin(a)),y+r*(u*sin(a)+v*cos(a))]
   const pts=detalle?[[.29,0],[.5,.095],[.69,.13],[.84,0],[.69,-.13],[.5,-.095],[.29,0]]:[[.3,0],[.82,0]]
   for(let k=1;k<pts.length;k++)barra(q,...p(...pts[k-1]),...p(...pts[k]),d+.077,r*.042,sol)
  }
 }
 function balaustre(q,a,b,y,d,n){
  q.caja(a,b,y-.11,y+.06,d-.16,d+.08,blanco)
  q.caja(a,b,y+.46,y+.56,d-.16,d+.06,piedra)
  const w=(b-a)/n
  for(let j=0;j<n;j++){
   const x=a+j*w
   barra(q,x,y+.02,x+w,y+.5,d,.11,sol)
   barra(q,x,y+.5,x+w,y+.02,d+.012,.11,sol)
   if(detalle)disco(q,x+w*.5,y+.26,.08,d+.023,blanco,6)
  }
 }
 function cornisa(q,a,b,y,d=0,cruces=true){
  q.caja(a,b,y-.19,y-.04,d-.09,d+.14,gris)
  q.caja(a,b,y-.07,y+.09,d-.07,d+.21,sol)
  q.caja(a,b,y+.08,y+.18,d-.13,d+.17,blanco)
  if(detalle){
   q.panel(a,b,y-.35,y-.19,d+.016,oscuro)
   for(let i=a+.11;i<b-.1;i+=.31){
    perfil(q,[[i-.12,y-.19],[i,y-.49],[i+.12,y-.19]],d+.094,piedra)
    q.panel(i-.066,i+.066,y-.43,y-.25,d+.102,blanco)
   }
  }
  if(cruces)balaustre(q,a,b,y+.18,d+.048,Math.round((b-a)/.49))
 }
 function aguja(x,z,y,h,w){
  const aro=(H,r)=>[[-r,-r],[r,-r],[r,r],[-r,r]].map(([u,v])=>pos(x+u,H,z+v))
  function punta(a,b,r,R,col){
   const i=aro(y+a*h,w*r),j=aro(y+b*h,w*R)
   for(let k=0;k<4;k++)cara(col,[i[k],i[(k+1)%4],j[(k+1)%4],j[k]])
  }
  punta(0,.22,.52,.42,sol)
  punta(.22,.26,.54,.54,gris)
  punta(.26,.86,.48,.075,piedra)
  if(detalle)for(let k=0;k<3;k++)punta(.34+k*.16,.43+k*.16,.4-.09*k,.55-.10*k,gris)
  punta(.8,.91,.07,.22,oscuro)
  punta(.91,1,.22,.015,gris)
 }
 function vano(q,x,y,w,Y,h,d=0,rejilla=false){
  const r=w*.5
  for(const [u,z,col] of [[.102,.022,ocre],[.06,.035,sol],[0,.05,hueco]]){
   q.panel(x-r-u,x+r+u,y-u,Y,d+z,col)
   perfil(q,arco(x,Y,r+u,h+u),d+z,col)
  }
  q.caja(x-r-.13,x+r+.13,y-.14,y-.022,d,d+.138,piedra)
  if(!detalle)return
  if(rejilla){
   const segmentos=arco(x,Y,r,h)
   for(let j=y+.081;j<Y+h-.08;j+=.158){
    const k=j<=Y?r:max(.025,...segmentos.filter(p=>p[1]>=j).map(p=>abs(p[0]-x)))
    q.caja(x-k,x+k,j,j+.049,d+.052,d+.109,gris)
   }
   if(w>1.1)q.panel(x-.042,x+.042,y,Y+h-.047,d+.12,blanco)
  }else{
   q.panel(x-.038,x+.038,y,Y+h-.036,d+.072,piedra)
   for(let j=y+.22;j<Y;j+=.57)q.panel(x-r,x+r,j,j+.032,d+.06,bronce)
  }
 }
 function porton(q,x,y,w,Y,d){
  const r=w*.5
  q.panel(x-r,x+r,y,Y,d,hueco)
  for(const s of [-1,1]){
   const a=x+(s<0?-r:0)+.024,b=a+r-.047
   q.panel(a,b,y+.026,Y-.033,d+.012,madera)
   if(!detalle)continue
   const inc=(b-a)/7
   for(let j=0;j<7;j++)q.panel(a+j*inc+.011,a+(j+1)*inc,y+.038,Y-.048,d+.019,
    [0x652f22,0x713629,0x6f3020,0x752e1f,0x683126][j%5])
   for(const k of [a+.12,b-.12])for(const v of [y+.19,Y-.17])disco(q,k,v,.023,d+.03,bronce,6)
   q.caja(x+s*.087-.017,x+s*.087+.017,y+1.04,y+1.34,d+.019,d+.073,bronce)
  }
 }
 function portal(x,central){
  const eje=4.42,r=central?1.04:.99,h=central?1.86:1.73
  const g=a=>arco(x,eje,r+a,h+a)
  const placa=(a,d,c)=>perfil(F,g(a),d,c)
  placa(.41,.022,ocre)
  moldura(F,g(.389),g(.024),.164,.057,0xe2cda0)
  if(central){
   placa(.08,.064,hueco)
   placa(-.15,.078,0x765547)
   for(const [a,b,d,c] of [[.025,.12,.19,blanco],[.16,.22,.204,oscuro],[.24,.33,.24,piedra]])
    moldura(F,g(a),g(b),d,d+.025,c)
   // Un motivo de mosaico ocupa el tímpano sobre la puerta principal.
   if(detalle){
    for(let k=0;k<12;k++){
     const a=k*PI/6
     barra(F,x+.23*cos(a),5.11+.23*sin(a),x+.47*cos(a),5.11+.47*sin(a),.087,.047,bronce)
    }
    disco(F,x,5.14,.215,.092,ocre)
    perfil(F,[[x-.43,4.55],[x,5.17],[x+.43,4.55]],.116,0x454b62)
    anillo(F,x,5.18,.198,.177,.13,sol,18)
   }
  }else{
   placa(.014,.064,sillar)
   if(detalle)for(let i=1;i<9;i++){
    const a=r*(1-i*i/84)
    F.panel(x-a,x+a,eje+i*.144,eje+i*.144+.015,.071,0xdcc397)
   }
  }
  porton(F,x,1.695,r*2,4.35,.058)
  F.caja(x-r-.054,x+r+.054,4.35,4.46,.041,.143,blanco)
  for(const s of [-1,1]){
   const k=x+s*(r+.39)
   cara(s<0?0xd9bf94:0xe5cfa9,[F.p(k,1.33,.162),F.p(k,eje,.162),
    F.p(x+s*r,eje,.049),F.p(x+s*r,1.33,.049)])
   if(!central)continue
   const a=x+s*1.51
   F.caja(a-.203,a+.203,1.31,2.12,.025,.35,piedra)
   F.caja(a-.16,a+.16,2.11,5.96,.021,.27,gris)
   F.caja(a-.074,a+.074,2.12,6.56,.23,.343,blanco)
   for(const y of [2.16,3,4.44,5.89])F.caja(a-.184,a+.184,y,y+.107,.17,.382,piedra)
   aguja(a,frente+.232,5.96,2.85,.32)
   // Dos escudos lobulados entre la arquivolta y el rosetón.
   const u=x+s*.77
   perfil(F,[[u-.348,8],[u+.348,8],[u+.234,7.52],[u,7.25],[u-.234,7.52]],.112,gris)
   barra(F,u-.21,7.92,u+.19,7.51,.124,.082,piedra)
   for(let j=-1;j<=1;j++)disco(F,u+j*.169,8.08,.085,.114,piedra,6)
  }
  if(central){
   F.caja(x-.058,x+.058,6.48,8.34,.065,.29,gris)
   F.caja(x-.199,x+.199,7.98,8.081,.109,.32,piedra)
   for(const y of [6.59,6.82,7.44,7.71,8.31])disco(F,x,y,.121,.321,gris,7)
  }
 }
 function muro(q,a,b,Y,zocalo=1.09){
  q.panel(a,b,0,Y,0,crema)
  q.caja(a,b,0,zocalo,-.04,.055,gris)
  if(detalle){
   for(let y=zocalo+.36,i=0;y<Y-.09;y+=.352,i++){
    q.panel(a,b,y,y+.012,.008,0xe4d0a7)
    if(q===F)for(let x=a+.833-(i%2)*.415;x<b-.02;x+=.833)
     q.panel(x,x+.01,y-.335,y,.009,0xe4d0a7)
   }
  }
 }
 function campanario(){
  const a=union,b=der,c=17.33,d=frente
  const fachadas=[[F,a,b],[f(b,d,0,-1),0,d-c],[f(b,c,-1,0),0,b-a],[f(a,c,0,1),0,d-c]]
  for(const [q,i,j] of fachadas){
   const x=(i+j)*.5
   muro(q,i,j,21.64,1.46)
   if(q===F||q===fachadas[1][0])vano(q,x,3.89,.72,5.4,.747,0,true)
   cornisa(q,i,j,9.49,0,false)
   for(const y of [9.8,14.69]){
    q.caja(i-.044,j+.044,y-.238,y-.112,-.048,.138,gris)
    q.caja(i-.061,j+.061,y-.16,y+.014,-.04,.195,blanco)
    vano(q,x,y+.37,1.54,y+2.74,1.312,0,true)
    balaustre(q,x-.8,x+.8,y+.098,.125,3)
   }
   q.caja(i,j,18.93,19.07,-.04,.137,piedra)
   rosa(q,x,19.96,.398,0,10)
   for(const s of [-1,1]){
    const u=x+s*.71
    barra(q,x,20.97,u,20.41,.09,.135,piedra)
    q.caja(min(u,s<0?i:j),max(u,s<0?i:j),20.34,20.46,.022,.137,gris)
    q.caja((s<0?i:j)-.07,(s<0?i:j)+.066,19.1,21.78,-.057,.091,piedra)
   }
   cornisa(q,i,j,21.5,0,false)
   const [u,,v]=q.p(x,0,.072)
   aguja(U(u,v),V(u,v),20.95,.932,.244)
  }
  t.planta([xy(a,c),xy(b,c),xy(b,d),xy(a,d)],21.612,chapa)
  for(const u of [a,b])for(const v of [c,d])aguja(u,v,21.49,1.11,.32)
  for(const v of [c,d]){
   const u=b
   caja(u-.16,u+.16,0,10.3,v-.16,v+.16,piedra)
   aguja(u,v,10.24,3.23,.342)
  }
 }
 function lateral(q,len,portal){
  muro(q,0,len,9.22)
  cornisa(q,0,len,9.14,0,false)
  const x=len*.5
  if(portal){
   const Y=3.66
   perfil(q,arco(x,Y,2.57,4.47),.061,gris)
   perfil(q,arco(x,Y,2.38,4.28),.093,sillar)
   for(const s of [-1,1]){
    const a=x+s*2.442
    q.caja(a-.111,a+.111,.13,Y,.011,.273,piedra)
    q.caja(a-.19,a+.19,.061,.91,.04,.293,gris)
    q.caja(a-.181,a+.181,Y-.15,Y+.061,.025,.31,piedra)
   }
   porton(q,x,.41,3.999,Y,.11)
   rosa(q,x,5.27,1.19,.08)
   for(const s of [-1,1])vano(q,x+4.88*s,2.62,1.09,5.77,1.19)
  }else{
   const n=Math.ceil(len/4.4)
   for(let k=0;k<n;k++)vano(q,len*(k+.5)/n,2.45,1.05,5.29,1.36)
  }
 }
 function cubierta(){
  // El crucero se eleva a ambos lados y la cumbrera de la nave pasa por encima.
  const faldon=(a,b,c,d)=>cara(chapa,[a,b,c,d].map(p=>pos(...p)))

  for(const s of [-1,1]){
   const x=s<0?izq:union,a=s<0?-1.88:3.36
   const z=s<0?-21.06:-6.68
   faldon([x,9.158,-6.74],[x,9.158,21.14],[a,10.35,21.14],[a,10.35,-6.74])
   faldon([a,11.17,-21.06],[a,11.17,21.07],[.74,11.99,21.07],[.74,11.99,-21.06])
   for(const [i,j] of [[-17.03,-1.88],[3.36,17.072]])
    faldon([i,9.22,z],[j,9.22,z],[j,10.583,-13.81],[i,10.583,-13.81])
   if(detalle){
    for(let k=-6.66;k<21.12;k+=.65)
     cara(0xb3aa98,[[x,9.17,k],[x,9.17,k+.039],[a,10.37,k+.039],[a,10.37,k]].map(p=>pos(...p)))
    for(let k=-21.04;k<21.02;k+=.72)
     cara(0xb9ac9e,[[a,11.19,k],[a,11.19,k+.032],[.74,12.01,k+.032],[.74,12.01,k]].map(p=>pos(...p)))
   }
   const q=f(a,0,0,-s)
   q.panel(-21.06,21.182,9.06,11.17,0,crema)
   for(let k=-18;k<21;k+=4.13)q.panel(k-.48,k+.48,10.42,10.96,.028,0x756b5d)
   const l=f(s<0?-17.03:17.072,-13.81,0,-s)
   perfil(l,[[-7.24,9.18],[0,10.583],[7.24,9.18]],0,crema)
  }
  const q=f(.74,-21.06,-1,0)
  q.panel(-2.62,2.62,9.194,11.17,0,crema)
  perfil(q,[[-2.62,11.17],[0,11.99],[2.62,11.17]],0,crema)
  caja(.692,.788,11.96,12.04,-21.058,21.042,piedra)
 }
 function nave(){
  muro(F,izq,union,9.43,1.93)
  F.panel(-1.88,3.36,9.43,11.56,0,sol)
  cornisa(F,izq,-1.88,9.43)
  cornisa(F,-1.88,3.36,11.54)
  cornisa(F,3.36,union,9.43)
  for(const x of portadas)portal(x,x===portadas[1])
  rosa(F,.74,9.785,.974)
  for(const x of pilas){
   const centro=x===-1.88||x===3.36
   const y=centro?12.314:10.214
   F.caja(x-.199,x+.199,1.32,y,-.29,.379,piedra)
   F.caja(x-.124,x+.124,1.36,y,-.056,.397,crema)
   F.caja(x-.278,x+.278,1.26,1.976,-.087,.481,gris)
   for(const s of [-1,1]){
    F.caja(x+s*.178-.022,x+s*.178+.022,1.913,y-.28,.298,.414,blanco)
    barra(F,x+s*.235,y-.29,x,y+.103,.426,.07,oscuro)
   }
   aguja(x,frente+.173,y,centro?2.206:1.96,.444)
  }
  lateral(f(union,17.332,0,-1),24.012,false)
  lateral(f(izq,-6.68,0,1),27.87,false)
  lateral(f(17.072,-6.68,0,-1),14.39,true)
  lateral(f(-17.03,-21.06,0,1),14.39,false)
  lateral(f(17.072,-21.06,-1,0),34.102,false)
  lateral(f(-17.03,-6.68),10.49,false)
  lateral(f(union,-6.68),9.062,false)
  cubierta()
  // Ala de tres ventanas geminadas, visible en la fotografía frontal.
  caja(-15.36,izq,0,5.73,17.42,21.168,sillar)
  F.caja(-15.36,izq,.02,1.16,-.028,.04,gris)
  cornisa(F,-15.36,izq,5.8)
  for(const x of [-13.78,-10.97,-8.22]){
   F.panel(x-.51,x+.51,3.592,4.934,.037,gris)
   for(const s of [-1,1]){
    const u=x+s*.223
    F.panel(u-.193,u+.193,3.64,4.558,.049,crema)
    perfil(F,arco(u,4.55,.193,.322),.05,sillar)
   }
   F.caja(x-.55,x+.55,3.54,3.625,0,.082,blanco)
  }
 }
 function verja(q,a,b){
  q.caja(a,b,0,.636,-.144,.136,piedra)
  q.panel(a,b,0,.636,-.144,piedra)
  for(const y of [.69,2.23,2.365])q.caja(a,b,y,y+.044,-.037,.032,hierro)
  const n=Math.ceil((b-a)/4.2)
  for(let i=0;i<=n;i++){
   const k=a+(b-a)*i/n
   q.caja(k-.087,k+.087,0,2.79,-.15,.15,gris)
   q.caja(k-.11,k+.11,2.79,2.86,-.172,.17,sol)
  }
  for(let j=a+.108;j<b;j+=detalle?.151:.31){
   q.panel(j-.019,j+.019,.622,2.553,.06,hierro)
   if(detalle)perfil(q,[[j-.05,2.53],[j,2.676],[j+.05,2.53]],.063,hierro)
  }
 }
 function atrio(){
  for(let i=0;i<pasos.length;i++){
   const [a,b,c,d,h]=pasos[i],umbral=i>=9&&i<18
   const col=umbral?rojo:0xb09783
   caja(a,b,i===0||i===18?0:h-.16,h,c,d,col)
   F.panel(a,b,h-.025,h,d-frente+.005,umbral?teja:0xd9c7af)
   if(detalle&&umbral)for(let u=a+.17;u<b;u+=.178)
    F.panel(u,u+.01,h-.124,h,d-frente+.009,0xbc9d7e)
  }
  // Laterales de los tres descansos, sin escalones flotantes.
  caja(-8.57,10.12,.011,.698,21.16,26.57,0x9d8673)
  for(const x of portadas)caja(x-1.34,x+1.34,.16,1.34,21.15,22.27,teja)
  for(const [a,b] of tramos)verja(f(17.01,0,0,-1),-b,-a)
  verja(f(0,19.13),12.39,17.01)
 }
 if(b.osm===torre)campanario()
 else {nave();atrio()}
}
export function crearRosario(T){
 const material=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
 return (b,detalle)=>{
  const g=new T.Group()
  if(!alturaRosario(b.osm))return g
  g.name=b.osm===torre?'El Rosario · Campanario':'El Rosario · Nave y atrio'
  const t=taller(T,g,{base:material})
  modelar(t,b,detalle)
  t.cerrar()
  return g
 }
}
