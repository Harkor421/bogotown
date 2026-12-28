// Orden y proporción de las alas según la planta de Firenze. Ver
// source/barranquilla/miramar/FIRENZE.md. No se desplazan las ocho huellas.
import {cota,pasoBorde} from './terreno.js'
import {patioFirenze} from './patioFirenze.js'
const orden=[8,7,6,4,3,2,1,5]
const base=1463462996
const {abs,max,min,hypot,ceil,round}=Math
export function prepararFirenze(b,p){
 const torre=orden[b.osm-base]
 if(!torre)return
 b.firenze=torre
 // Piso horizontal en la ladera. La planta baja arranca como máximo 35 cm
 // por debajo del borde alto. Verificar las aristas además de las esquinas.
 let h=-Infinity
 for(let j=0;j<p.length;j+=2){
  const k=(j+2)%p.length,x=p[j],z=p[j+1],dx=p[k]-x,dz=p[k+1]-z
  const m=pasoBorde(x,z,dx,dz)
  h=max(h,cota(x,z))
  for(const [u,d] of [[x,dx],[z,dz],[x+z,dx+dz]]){
   if(!d)continue
   for(let v=m*(1+Math.floor(min(u,u+d)/m));v<max(u,u+d);v+=m){
    const t=(v-u)/d
    h=max(h,cota(x+dx*t,z+dz*t))
   }
  }
 }
 b.y=max(0,h-.35-cota(b.x,b.z))
}
export function alzadoFirenze(b,detalle,marco,plano,caja,techo,cy){
 const verde=b.firenze<4?0xb1aa7d:0x547973
 const marfil=0xebece4,arena=0xe3d4ae,hierro=0x4c5357,plata=0xa3abaa,
       p=b.huella,alto=b.h,paso=alto/b.pisos,corta=b.firenze===5
 const cara=(x,y,d,w,h,t,op=.9)=>plano(x,y,d,w,0,0,0,h,0,0,1,1,t,op)
 function vidrio(u,y,w,h,k,j,balcon){
  const v=balcon?.03:.35
  const ancho=w-.26
  const t=1+((k*3+j+b.firenze)%4)
  // Usar el atlas común para el vidrio y su iluminación al anochecer.
  plano(u+.13,y+v,.036,ancho,0,0,0,h-v,0,26,.47,.849,0xc1d1d1,.84,.018+t,.099)
  if(!detalle)return
  cara(u+.13,y+v,.055,ancho,.083,hierro)
  for(const f of [0,.5,1])cara(u+.13+f*(ancho-.047),y+v,.062,.047,h-v,hierro)
  if(!k)return
  if(balcon){
   caja(u+w/2,y-.085,.275,w-.063,.166,.619,arena,0,true)
   for(const d of [.31,.58,.85])cara(u+.055,y+d,.58,w-.11,.044,plata)
   for(const f of [.055,w/2,w-.09])cara(u+f,y+.06,.592,.036,.89,hierro)
   for(const s of [-1,1])plano(u+(s<0?.052:w-.052),y+.11,s<0?0:.58,0,0,s*.58,0,.815,0,0,1,1,arena)
  }else{
   const n=ceil(ancho/.19)
   for(let i=0;i<=n;i++)cara(u+.13+(ancho-.026)*i/n,y+.22,.119,.026,.815,hierro)
  }
  cara(u+.082,y+.984,balcon?.61:.129,w-.164,.058,hierro)
 }
 for(let i=0;i<p.length;i+=2){
  const j=i/2,k=(i+2)%p.length,x=p[i],z=p[i+1],dx=p[k]-x,dz=p[k+1]-z
  const l=hypot(dx,dz)
  if(l<.05)continue
  marco(x,z,dx/l,dz/l)
  const largo=abs(dz)>abs(dx),central=corta?(j===7||j===25):(j===13||j===31)
  const banda=largo&&l>2.6&&l<4.86
  // Los testeros se dejan ciegos, las ventanas solo en las caras largas.
  cara(0,-.13,0,l,alto+.13,banda?verde:marfil,.74)
  if(detalle)cara(0,alto-.18,.015,l,.18,0xf6f4e8)
  if(!largo||l<2.7)continue
  if(banda){
   for(let k=0;k<b.pisos;k++){
    const y=k*paso
    plano(.61*l,y+.79,.021,l*.29,0,0,0,1.41,0,26,.22,.69,0xc2cccb,.75,.035,.15)
    if(detalle)cara(.61*l-.043,y+.71,.031,l*.29+.086,.08,marfil)
   }
   continue
  }
  const cantidad=central?(l>10?4:3):max(1,round(l/2.62))
  const pasoX=l/cantidad
  for(let r=0;r<cantidad;r++){
   const u=r*pasoX,balcon=central?r===1||r===2:r===(j<20?0:cantidad-1)
   for(let k=0;k<b.pisos;k++)vidrio(u,k*paso+.14,pasoX,paso-.55,k,j,balcon)
  }
  if(central&&detalle){
   for(const u of [0,l-.2])caja(u+.1,0,.083,.2,alto,.17,verde)
   const z0=cy-cota(x+dx/2,z+dz/2)
   if(z0<.7){
    const ancho=min(2.2,l*.27),centro=l/2
    caja(centro,2.52,.5,ancho+.61,.148,1.13,marfil,0,true)
    cara(centro-ancho/2,-z0,.146,ancho,2.52+z0,0x435457)
    for(const s of [-.5,0,.5])cara(centro+s*ancho-.042,-z0,.163,.084,2.52+z0,plata)
   }
  }
 }
 techo(b,2,0xe0ddd3)
 if(b.firenze===2)patioFirenze(cota,cy,detalle,marco,plano,caja)
}

export function visitaFirenze(b,id){
 const piscina=b.firenze===3
 const [x,z,X,Z,elevacion]=piscina?[-3842.3,3.3,-3839.2,-9.4,.063]:[-3852.7,37.8,-3846,52,-.097]
 return {id,x,z,mirar:{x:X,z:Z},a:Math.atan2(X-x,z-Z),aPie:true,elevacion,
  edificio:{x:b.x,z:b.z,y:b.y,h:b.h,ancho:32,nombre:piscina?'Firenze · T3':'Firenze · T1'}}
}
