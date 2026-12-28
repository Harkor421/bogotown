// Makro Villa Santos, Cra. 51B. Detalle del exterior tras la reforma de 2021.
// El contorno y la base siguen siendo los de lotes(). Ver MAKRO.md.
import {cota} from './terreno.js'
import {proporcionMarca} from './marcas.js'

const {hypot,min,max,sin,cos,PI}=Math
const nieve=0xfdfcf5,plata=0xc4cbcd,blanco=0xfafaf8,acero=0x708088,rojo=0xed1329
export function alzadoMakro(b,detalle,marco,plano,caja,techo,cy,avisos){
 const p=b.huella,N=p.length/2,alto=b.h
 let x,z,dx,dz,L
 function lado(i){
  const j=i*2,k=(j+2)%p.length
  x=p[j];z=p[j+1];dx=p[k]-x;dz=p[k+1]-z;L=hypot(dx,dz)
  dx/=L;dz/=L;marco(x,z,dx,dz)
 }
 const suelo=(u,d)=>cota(x+u*dx-d*dz,z+u*dz+d*dx)-cy
 const cara=(u,y,d,w,h,c,oc=.91)=>plano(u,y,d,w,0,0,0,h,0,0,1,1,c,oc)
 function lamina(u,y,d,w,h,c,oc=.88){
  // Recorte de la parte acanalada de la lámina, sin ventana industrial.
  plano(u,y,d,w,0,0,0,h,0,6,w/12,.181,c,oc,.002,.433)
 }
 // Cerramiento y cubierta siguen cada entrante, sin rectangularizar la planta.
 for(let j=0;j<N;j++){
  lado(j)
  lamina(0,-.11,0,L,alto+.11,blanco)
  lamina(0,min(suelo(0,0),suelo(L,0),0)-.45,.044,L,
   alto+.37-min(suelo(0,0),suelo(L,0),0),j===0||j===N-1?0xd3d7da:blanco,.79)
  cara(0,alto-.14,.056,L,.14,plata)
  if(detalle&&L>15){
   const n=Math.ceil(L/11.6)
   for(let k=1;k<n;k++){
    const u=k*L/n,y=suelo(u,.11)-.13
    caja(u,y,.085,.109,alto-y-.05,.086,plata)
   }
  }
 }
 techo(b,4,0xe5e7e8)
 lado(b.frente)
 // Imposta alta retirada detrás de la marquesina. El acceso coincide con
 // el extremo del andén del predio, a 27,4 m del vértice occidental.
 const w=L/92.58,A=27.4*w
 caja(35.2*w,alto-.09,-1.8,48.8*w,9.77-alto+.09,3.9,blanco)
 caja(35.2*w,4.85,.77,48.8*w,4.92,1.31,blanco,0,true)
 lamina(10.8*w,4.88,1.45,48.8*w,4.87,nieve,.99)
 caja(35.2*w,9.745,1.38,48.92*w,.09,.23,plata)
 const r=1.6,emblema=proporcionMarca('makro')>0
 avisos.push({nombre:'makro',expandir:emblema,tipografia:'900',colores:[null,0,'#df1524'],
  x:x+dx*A-dz*r,z:z+dz*A+dx*r,y:emblema?6.27:5.39,w:emblema?13.8:30,h:emblema?3.32:5.11,dx,dz})
 // Vidrios y travesaños de la sala. Las hojas corredizas parten a cota del andén.
 function acceso(u,grupos,portal){
  const ancho=6.56
  for(let k=0;k<grupos;k++){
   const a=u+k*ancho,y=suelo(a+ancho*.5,.2)-.19,h=1.86-y
   const paso=k===portal
   cara(a,y,.147,ancho,h+.13,0x273541)
   plano(a+.043,y+.06,.176,ancho-.086,0,0,0,h-.13,0,30,.984,.851,
    paso?0x9bbdc7:0x94a6b3,.67,.009,.12)
   cara(a,y,.211,.108,h+.155,plata)
   cara(a-.008,1.88,.198,ancho,.119,acero)
   if(detalle){
    const trav=y+h*.662
    cara(a,trav,.208,ancho,.069,plata)
    cara(a,y+.108,.21,ancho,.095,acero)
    if(paso){
     caja(a+ancho*.5,trav-.117,.29,ancho,.206,.28,0x354452,0,true)
     for(const f of [.18,.5,.82])caja(a+ancho*f,y,.26,.108,trav-y,.16,0xc6cfd0)
     for(const f of [.36,.64])cara(a+ancho*f-.054,y+.85,.29,.108,.67,plata)
     cara(a,y+1.19,.306,ancho,.068,rojo)
    }
   }
  }
 }
 acceso(A-2.5*6.56,5,2)
 // Dos paños de jardín, con bandas de follaje de distintos colores.
 function jardin(a,W,h,d){
  const y=2.29
  caja(a+W*.5,alto-.06,-1.5,W,h-alto+.06,3.03,0x324230)
  caja(a+W*.5,y,d*.5,W,h-y,d,0x293e2a,0,true)
  const m=Math.ceil(W/(detalle?.38:.7)),n=Math.ceil((h-y)/(detalle?.34:.66))
  const du=W/m,dv=(h-y)/n
  const paleta=[0x335426,0x638047,0x87a653,0x3e632b,0x445d2f,0x293f24,0x772736,0x5d2433,0x843640]
  for(let i=0;i<m;i++)for(let j=0;j<n;j++){
   const u=a+i*du,v=y+j*dv,t=(i*41+j*13+i*j*11)%19
   const curva=sin(u*.42+v*.84)+cos(v*.67-u*.32)+sin(u*.8)*.36
   const k=curva>1.03?6+(t%3):curva<-.82?1+(t%3):t%3===1?5:3
   plano(u,v,d+.035,du,0,0,0,dv,.012*(t%4),0,1,1,paleta[k],.84)
   if(detalle){
    const q=t%2?.16:-.15,f=t%2?.055:.23
    const prim=paleta[k===6||k===7?8:k===8?7:t%2?3:0]
    plano(u+f,v+dv*.43,d+.092,.156,-q,.019,q,.131,.061,0,1,1,prim,.69)
    if(t%3===0)plano(u+.11,v+.014,d+.19,.122,-.016,0,.052,.224,.02,0,1,1,paleta[k],.73)
   }
  }
 }
 jardin(51.45*w,10.55*w,9.78,1.49)
 jardin(62*w,10.75*w,8.25,.48)
 // Una composición geométrica propia evoca el color de la pared oriental.
 // No se reproduce la ilustración ni sus personajes.
 function mural(){
  const a=74.25*w,W=L-a,H=7.65
  caja(a+W/2,alto-.08,-1.24,W,H-alto+.08,2.71,0xedeade)
  cara(a,-.75,.166,W,H+.75,0xfff8e7)
  const coral=0xec1243,sol=0xffbd14,morado=0x9d3087,uva=0x603997,
   mar=0x0576bc,verde=0x039b8d,melon=0xff623c
  function rombo(u,v,t,r,s,d,c){
   const ux=cos(t)*r,uy=sin(t)*r,vx=-sin(t)*s,vy=cos(t)*s
   plano(a+u-(ux+vx)*.5,v-(uy+vy)*.5,d,ux,uy,0,vx,vy,0,0,1,1,c,.96)
  }
  function flor(u,v,r,c,centro,n){
   for(let i=0;i<n;i++){
    const t=i*PI*2/n
    rombo(u+cos(t)*.65*r,v+sin(t)*.65*r,t+.18,r*.83,r*.41,.209+.005*(i%3),c)
   }
   rombo(u,v,PI*.25,r*.85,r*.85,.26,centro)
   if(detalle){
    rombo(u,v,0,r*.46,r*.46,.284,uva)
    for(let i=0;i<n;i++){
     const t=i*PI*2/n
     rombo(u+cos(t)*.73*r,v+sin(t)*.73*r,t+.25,r*.36,r*.09,.265,sol)
    }
   }
  }
  for(const [x,y,l,h,c] of [[0,5.4,3,2.24,uva],[3,6.1,7.5,1.54,coral],[10.5,6.3,W-10.5,1.34,sol],
   [0,-.56,3.73,2.53,coral],[3.73,-.56,W-3.73,.81,mar],[15,.22,W-15,1.57,verde]])cara(a+x,y,.18,l,h,c)
  for(const [u,v,t,l,h,c] of [[1.5,3.5,-.51,2.41,.61,mar],[5,1.14,.73,2.54,.6,verde],
   [13.7,1.5,-.82,2.86,.78,mar],[16.9,4,.9,2.46,.55,melon],[4.78,5,-.39,2.1,.74,coral],
   [12.8,5.85,.7,2.03,.92,morado],[7.68,.97,.67,1.73,.64,sol]])rombo(u,v,t,l,h,.195,c)
  flor(9.1,3.95,3.12,morado,melon,16)
  flor(14.65,3.56,1.72,coral,sol,10)
  flor(3.95,3.18,1.58,sol,coral,10)
  flor(1.49,1.12,1.05,verde,sol,8)
  flor(16.06,6.39,.99,mar,sol,7)
 }
 mural()
 // Celosía de acero blanca, cielorraso y canto rojo acanalado, continuos
 // alrededor de la esquina del estacionamiento. Los soportes dejan libre
 // el paso de la vía perimetral y del andén.
 function marquesina(a,fin,D,columnas){
  const centro=(a+fin)/2,B=fin-a,d=D-.69,y=3.48
  caja(centro,y,.5*D,B,1.42,D,0xcdced1,4,true)
  caja(centro,y,D-.14,B,1.47,.38,rojo,0,true)
  lamina(a,y,D+.082,B,1.45,0xff172c,.91)
  cara(a,y,D+.091,B,.058,0x9b1129)
  caja(fin-.08,y,D*.5,.19,1.47,D,rojo)
  caja(a+.08,y,D*.5,.19,1.47,D,rojo)
  for(const u of columnas){
   const q=suelo(u,d)-.13
   caja(u,q,d,.17,y-q,.19,blanco)
   if(detalle){
    caja(u,q,d,.29,.31,.31,acero)
    caja(u,y-.56,d*.5,.135,.095,d+.15,blanco,0,true)
    caja(u,y-.1,d*.5,.135,.095,d+.15,blanco,0,true)
    for(let i=0;i<6;i++){
     const t=i%2?.45:-.45,Y=y-(i%2?.51:.06)
     plano(u-.043,Y,d*i/6,0,t,d/6,0,.078,0,0,1,1,blanco,.86)
     // Contracara de la diagonal para la vista desde el extremo opuesto.
     plano(u+.043,Y+.078,d*i/6,0,t,d/6,0,-.078,0,0,1,1,blanco,.88)
    }
   }
  }
  if(detalle){
   caja(centro,y-.59,d,B,.113,.142,blanco,0,true)
   const n=Math.ceil(B/.9)
   for(let i=0;i<n;i++){
    const s=i%2?1:-1
    plano(a+i*B/n,y-(s>0?.56:.09),d+.017,B/n,s*.47,0,0,.074,0,0,1,1,blanco)
   }
  }
 }
 marquesina(-6.62,68.2*w,5.99,[-5.5,2.4,10.4,18.4,23.4,34.4,42.4,50.4,58.4,66.4])
 lado((b.frente+N-1)%N)
 acceso(L-46,6,-1)
 marquesina(max(0,L-85),L-.024,6.69,[4,13,20,30,37,46,55,64,73,82].map(i=>L-i))
}
