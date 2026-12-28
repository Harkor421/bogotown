// Miramar. Orden de los cuerpos y de sus lados según el catastro y las fichas en
// source/barranquilla/miramar. Se reutilizan el atlas y el lote de la manzana.
import {cota} from './terreno.js'
import {portico} from './laderas.js'
const {abs,cos,sin,hypot,round,max,min}=Math
const blanco=0xf6f2e9,hueso=0xeee7d6,banda=0xf9f7f0,arena=0xdac8b0,
 vino=0x984735,teja=0xba6040,mostaza=0xe3b536,azul=0x347ca7,gris=0x96989b,
 sombra=0x373647,hierro=0x434650,cristal=0x77a0a5

export function alzadoLadera(b,detalle,marco,plano,caja,techo,cy,avisos,dosAguas){
 const p=b.huella,t=b.perfil,H=b.h,n=b.pisos
 const fila=t==='hileras',salon=t==='salon'
 const remate=t==='brisas'?3.12:t==='barcelona'||t==='tarragona'?1.9:t==='horizontes'?1.6:0
 const N=t==='brisas'?11:n,alto=H-remate,entre=alto/N
 let L,dx,dz,x,z
 function eje(q,j){
  const i=j*2,k=(i+2)%q.length
  x=q[i];z=q[i+1];dx=q[k]-x;dz=q[k+1]-z;L=hypot(dx,dz)
  dx/=L;dz/=L;marco(x,z,dx,dz)
 }
 // u se mide a partir del vértice del contorno. d crece hacia el exterior.
 function cara(u,y,w,h,d,c,op=.87){
  plano(u,y,d,w,0,0,0,h,0,0,1,1,c,op)
 }
 function vano(u,y,w,h,l=2,d=.043,tono=0xffffff){
  if(detalle)cara(u-.063,y-.055,w+.126,h+.12,d-.013,0x574e4a)
  const paño=w>3?30:26
  plano(u,y,d,w,0,0,0,h,0,paño,min(.956,l*.161),.846,tono,.88,
   .025+(round(u*7)&7),.113+(round(y*3)&7))
  if(detalle)cara(u-.044,y-.053,w+.088,.067,d+.016,banda)
 }
 function balcon(u,y,w,d,marfil,vidrio=false){
  if(!detalle){
   plano(u,y,.12,w,0,0,0,entre-.07,0,28,1,1,marfil,.75)
   return
  }
  vano(u+.08,y+.11,w-.16,entre-.52,max(2,round(w/1.2)),.044,0xb8c6cd)
  caja(u+w/2,y-.075,d*.49,w,.2,d*1.02,marfil,0,true)
  if(vidrio){
   cara(u,y+.125,w,.37,d-.01,marfil)
   cara(u,y+.495,w,.55,d-.018,cristal,.7)
   for(let i=1;i<w/1.6;i++)cara(u+i*1.6,y+.47,.042,.6,d+.007,gris)
  }else{
   cara(u,y+.145,w,.09,d,marfil)
   const r=max(3,round(w/.25))
   for(let i=0;i<=r;i++)cara(u+i*(w-.035)/r,y+.2,.035,.865,d-.005,blanco)
  }
  cara(u,y+1.04,w,.077,d+.015,banda)
  for(const f of [0,1]){
   const a=u+f*w
   plano(a,y+.13,f?d:0,0,0,f?-d:d,0,.96,0,0,1,1,vidrio?cristal:hueso,.7)
  }
 }
 function nucleo(u,w,c,altura=H){
  caja(u+w*.5,alto-.14,-1.32,w,altura-alto+.14,2.84,c,2)
  if(detalle)for(const lado of [.18,.6])cara(u+w*lado,alto+.4,w*.21,.57,.111,hierro)
 }
 function oculo(u,y){
  // Paños horizontales de ancho variable, en la misma malla que el dintel.
  for(let i=-3;i<=3;i++){
   const w=Math.sqrt(1-i*i/12.25)*.47
   cara(u-w*.5,y+i*.064,w,.065,.086,hierro)
  }
 }
 function barcelona(j){
  const bandaCentral=j>=1&&j<=4||j>=11&&j<=16
  const lado=j===0||j===5
  const a=j===0?.36:.64
  if(j===3)nucleo(0,L,vino)
  if(j===9||j===18){
   for(let i=0;i<N;i++)balcon(.05,i*entre,L-.1,1.36,hueso,true)
   cara(0,alto-.46,L,.46,.035,teja)
  }
  if(!lado&&!bandaCentral&&j!==7&&j!==20&&j!==17&&j!==10)return
  if(lado){
   cara(L*a-.65,0,1.3,alto,.035,vino)
   cara(0,alto-.48,L,.48,.086,vino)
  }
  for(let i=0;i<N;i++){
   const y=i*entre
   if(lado){
    const u=j===0?0:L-3.05
    vano(u+.31,y+.85,2.45,1.47,3)
    vano(L*a+(j===0?.95:-3.15),y+.87,2.2,1.48)
    if(detalle)oculo(L*a,y+1.54)
    balcon(j===0?L-2.94:.04,y,2.88,.72,blanco,true)
   }else if(j===3||j===10||j===17){
    vano(.23*L,y+1.01,L*.54,1.21)
   }else if(j===7||j===20)vano(.61,y+.94,L-1.22,1.37)
  }
 }
 function tarragona(j){
  if(j===0){
   for(let i=0;i<N;i++){
    const y=i*entre
    if(detalle){
     for(let k=0;k<2;k++)vano(.22+k*L*.5,y+.19,L*.5-.44,2.18,5)
     caja(L*.5,y,.45,L,.18,.98,banda,0,true)
     cara(.09,y+.22,L-.18,.65,.93,mostaza)
     cara(.09,y+1,L-.18,.056,.96,blanco)
     for(let k=0;k<=10;k++)cara(.08+(L-.2)*k/10,y+.22,.037,.85,.95,blanco)
    }else plano(0,y,.09,L,0,0,0,entre,0,28,2,1,0xffedbb,.86)
   }
   cara(.02,0,.49,alto,1.01,banda)
   cara(L-.51,0,.49,alto,1.01,banda)
   return
  }
  if(j===10&&b.nucleo){
   // Núcleo de acceso común. Se mantienen abiertos los vacíos a cada lado.
   const p=b.nucleo
   const d=((p[4]+p[6])*.5-x)*(-dz)+((p[5]+p[7])*.5-z)*dx+.04
   caja(L*.5,0,d*.5,L+.02,H,d,mostaza,2)
   for(let k=0;k<N;k++)caja(L*.5,k*entre,d*.5,L+1.7,.14,d,hueso,0,true)
  }
  if(L<2.5)return
  if(j===5||j===15){
   cara(L*.18,0,L*.64,alto,.018,mostaza)
   for(let i=0;i<N;i++){
    vano(.55,i*entre+1.05,1.23,1.21)
    vano(L-1.78,i*entre+1.05,1.23,1.21)
   }
  }else for(let i=0;i<N;i++){
   const y=i*entre
   if(L>6){
    vano(.16*L,y+.84,.28*L,1.5)
    vano(.56*L,y+.84,.28*L,1.5)
   }else vano(.16*L,y+.96,.68*L,1.46)
  }
 }
 function brisas(j){
  if(j===6||j===3){
   const ancho=L*.42,u=L*.29,w=L*.135
   cara(u-w-.15,0,ancho+2*w+.3,alto,.013,blanco)
   for(let i=0;i<11;i++){
    const y=i*entre
    for(const lado of [0,1]){
     vano(u+ancho*lado*.5+.08,y+.64,ancho*.5-.16,1.91,4)
     balcon(lado?u+ancho:u-w,y,w,.84,blanco)
     const k=lado?L-L*.14:0
     vano(k+.09*L*.14,y+.9,.82*L*.14,1.51)
     if(detalle)caja(k+.07*L,y+.7,.2,.58,.15,.42,0x915038,0,true)
    }
   }
   cara(u-w-.12,alto-.27,ancho+2*w+.24,.27,.88,banda)
  }
  if(j===6){
   const w=L*.44
   caja(L/2,alto,-4.8,w,remate,7.72,teja,2)
   for(let i=0;i<3;i++)vano((L-w)*.5+.48+i*w/3,alto+.65,w/3-.9,1.63,2,-.925)
   caja(L/2,H-.23,-4.8,w+.32,.23,8.12,hueso)
  }
  if(j===4||j===5||j===9||j===13){
   const u=j===4||j===13?0:L*.67
   cara(u,0,L*.33,alto,.025,teja)
   for(let i=0;i<N;i++)vano(u+.34,i*entre+.82,L*.33-.68,1.43)
  }
 }
 function horizontes(j){
  if(j%2===0){
   cara(L*.49,0,L*.13,alto,.02,azul)
   for(let i=0;i<N;i++)vano(L*.32,i*entre+.88,2.53,1.5)
   return
  }
  for(const f of [0,1]){
   const u=f*L/2,m=L/2
   cara(u+m*.23,0,m*.54,alto,.034,azul)
   nucleo(u+m*.33,m*.34,hueso)
   for(let i=0;i<N;i++){
    const y=i*entre
    for(const a of [.075,.835])vano(u+m*a,y+.84,m*.09,1.35)
    balcon(u+m*.25,y,m*.233,1.11,banda,true)
    balcon(u+m*.517,y,m*.233,1.11,banda,true)
   }
  }
 }
 function parking(){
  if(L<3)return
  const r=Math.ceil(L/6.6)
  for(let i=0;i<n;i++){
   const y=i*entre
   cara(.09,y+.76,L-.18,entre-1.18,.04,sombra)
   for(let j=0;j<=r;j++)cara(.04+j*(L-.39)/r,y,.31,entre,.07,arena)
   cara(0,y,L,.4,.079,blanco)
  }
 }
 function hilera(){
  // Partir el cuadrilátero en casas en la misma proporción en las dos caras.
  const r=b.casas
  function punto(i,j,a){return [p[i]*(1-a)+p[j]*a,p[i+1]*(1-a)+p[j+1]*a]}
  for(let i=0;i<r;i++){
   const a=i/r,d=(i+1)/r
   const q=[...punto(0,2,a),...punto(0,2,d),...punto(6,4,d),...punto(6,4,a)]
   const X=(q[0]+q[4])*.5,Z=(q[1]+q[5])*.5
   const base=cota(X,Z)-cy
   for(let j=0;j<4;j++){
    eje(q,j)
    cara(0,base-2.62,L,H+2.62,0,0xf5d7ab)
    if(j%2)continue
    const u=j===0?.17:.83
    vano(L*u-.52,base+.06,1.04,2.32,1,.064,0x8e756c)
    vano(L*(1-u*.73-.12)-1.32,base+.78,2.64,1.51,3)
    for(const m of [.24,.73])vano(L*m-.83,base+3.92,1.66,1.48)
    if(detalle){
     caja(L*.5,base+2.68,.41,L,.16,.91,hueso,3,true)
     caja(.12,base-.65,.14,.24,H+.65,.32,arena)
     caja(L*.5,base+H-.12,.15,L,.12,.34,teja,3,true)
    }
   }
   const a0=Math.atan2(q[1]-q[3],q[2]-q[0])
   dosAguas({...b,a:a0,x:X,z:Z,w:11,d:5,huella:q},base)
  }
 }
 function montreal(){
  if(L>3.87){
   const an=L>7?2:1
   for(let j=0;j<N;j++)for(let m=0;m<an;m++)
    vano((m+.2)*L/an,entre*j+.77,L*.61/an,1.55,2)
   if(detalle&&L>7)for(let j=1;j<N;j++)cara(0,j*entre-.09,L,.135,.07,arena)
  }
 }
 if(fila){hilera();return}
 for(let j=0;j<p.length/2;j++){
  eje(p,j)
  let color=hueso
  if(t==='barcelona')color=j>0&&j<5||j>=11&&j<=16||j===8||j===19?vino:blanco
  if(t==='tarragona')color=j<5||j>15?mostaza:blanco
  if(t==='brisas')color=j===4||j===5||j===9||j===13?blanco:teja
  if(t==='horizontes')color=0xf0e6da
  if(t==='garaje')color=arena
  if(t==='montreal')color=0xe6d7c5
  cara(0,-.06,L,alto+.06,0,color)
  // El zócalo crece por tramos hacia el lado bajo, con juntas de hormigón.
  if(detalle&&L>1.4){
   const fondo=cy-min(cota(x,z),cota(x+dx*L,z+dz*L))
   if(fondo>.36){
    cara(0,-.29,L,.25,.051,arena)
    for(let y=1.17;y<fondo+.1;y+=1.21)cara(0,-y,L,.035,.047,0x685d56)
    const n=Math.ceil(L/2.85)
    for(let k=0;k<n;k++){
     const d=cy-cota(x+dx*L*k/n,z+dz*L*k/n)+.5
     if(d>.36)cara(k*L/n,-d,.053,d-.29,.048,0x716762)
    }
   }
  }
  if(t==='barcelona')barcelona(j)
  if(t==='tarragona')tarragona(j)
  if(t==='brisas')brisas(j)
  if(t==='horizontes')horizontes(j)
  if(t==='garaje')parking()
  if(t==='montreal')montreal()
  if(salon&&L>6){
   const m=L>=20?3:2
   for(let i=0;i<2;i++)for(let k=0;k<m;k++){
    const u=L*k/m
    cara(u+.19,i*entre+.65,L/m-.38,entre-1.05,.036,sombra)
    caja(u+.17,i*entre,.2,.34,entre,.43,blanco)
    cara(u+.21,i*entre+.94,L/m-.42,.055,.27,banda)
    if(detalle)for(let r=u+.37;r<u+L/m-.1;r+=.27)cara(r,i*entre+.58,.027,.39,.26,gris)
   }
   caja(L*.5,H-.25,.28,L,.25,.65,teja,3,true)
  }
 }
 if(t==='brisas'||t==='barcelona'||t==='tarragona'||t==='horizontes'){
  for(let j=0;j<p.length/2;j++){
   eje(p,j)
   cara(0,alto-.19,L,.19,.045,blanco)
  }
 }
 if(b.huecos)for(const h of b.huecos)for(let j=0;j<h.length/2;j++){
  eje(h,j)
  cara(0,-.04,L,H+.04,0,0xb1a392)
 }
 // Referencia SAE 040-435048, foto 17. El vano sigue el eje del acceso.
 if(b.catastro===41306){
  const {x,z,dx,dz,lado}=portico
  marco(x,z,dx,dz)
  const base=cota(x,z)-cy
  for(const u of [-lado,lado]){
   const y=cota(x+dx*u,z+dz*u)-cy-.39
   caja(u,y,0,.91,base+5.6-y,1.08,0x695951)
   if(detalle)for(let k=0;k<12;k++){
    const nivel=base+4.38-k*.4
    if(nivel<y)break
    cara(u-.455,nivel,.91,.022,.55,0x433e3c)
    cara(u-.44+(k%2)*.433,nivel,.018,.38,.55,0x433e3c)
   }
  }
  caja(0,base+4.38,0,2*lado-.9,1.15,.97,blanco,0,true)
  caja(0,base+5.53,0,2*lado+1.02,.09,1.12,hueso)
 }
 if(salon)dosAguas(b,0)
 else techo({...b,h:alto},2,0xf2ede1)
}
