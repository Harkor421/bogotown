// Referencias de equipamiento en PARADEROS.md. Sin dependencia de geografía o de la red.
import {paradas,tiposHoja} from './puntosParadero.js'
const {abs,cos,floor,hypot,max,min,round,sin,PI}=Math
// Conservar una sola textura de 2048² en móviles. Ajustar celdas al número de
// paraderos consolidados y dejar la última exclusivamente para el pictograma.
const columnas=Math.ceil(Math.sqrt((paradas.length+1)*.5))
const filas=columnas*2,icono=filas*columnas-1
const arboles=new Map(tiposHoja.map(([,x,z,p])=>[x*1e6+z,!!p]))
export const tipoPalma=(x,z,alternativa)=>arboles.get(round(x*10)*1e6+round(z*10))??alternativa
const porCelda=new Map()
for(const [i,[,x,z]] of paradas.entries()){
 const k=floor(x/2560)*1000+floor(z/2560)
 if(!porCelda.has(k))porCelda.set(k,[])
 porCelda.get(k).push(i)
}
// Una sola textura para todas las paradas, independiente de la caché de celdas.
// Los letreros reproducen el pictograma blanco sobre fondo azul. La placa inferior
// usa nombres y referencias observados, sin anunciar servicios ni rutas en vivo.
export function rotulosParada(g){
 g.canvas.width=2048;g.canvas.height=2048
 g.fillStyle='#fffef9';g.fillRect(0,0,2048,2048)
 g.save()
 g.scale(2048/(128*columnas),2048/(64*filas))
 g.textBaseline='middle';g.textAlign='center'
 for(const [i,[,,,,nombre,ref]] of paradas.entries()){
  const x=i%columnas*128,y=floor(i/columnas)*64
  const nom=nombre.replace(/^Parada +/i,'')||'Paradero'
  const n=nom.length>17?nom.lastIndexOf(' ',Math.ceil(nom.length/2)+4):-1
  const lineas=n>0?[nom.slice(0,n),nom.slice(n+1)]:[nom]
  const a=ref?15:23
  g.fillStyle='#0c448a'
  if(lineas.length===1){
   g.font='bold 25px Arial, sans-serif';g.fillText(lineas[0],x+64,y+a+7,115)
  }else{
   g.font='bold 16px Arial, sans-serif'
   for(let j=0;j<2;j++)g.fillText(lineas[j],x+64,y+a+18*j-3,116)
  }
  if(ref){
   g.fillStyle='#1b4453';g.font='bold 16px Arial, sans-serif'
   g.fillText('N.º '+ref,x+64,y+47,112)
  }
 }
 // La última celda reúne el pictograma. Márgenes para los niveles de mipmap.
 g.save()
 g.translate(128*(columnas-1),64*(filas-1));g.scale(2,1)
 g.fillStyle='#105bb8';g.fillRect(0,0,64,64)
 g.fillStyle='#ffffff';g.fillRect(3,3,58,58)
 g.fillStyle='#105bb8';g.fillRect(4,4,56,56)
 g.fillStyle='#ffffff';g.fillRect(9,23,46,16)
 for(let i=0;i<5;i++){
  g.fillStyle='#105bb8';g.fillRect(10+i*9,24,8,7)
 }
 for(const x of [16,44])for(const [r,c]of [[4.8,'#105bb8'],[3.9,'white'],[2,'#105bb8']]){
  g.fillStyle=c;g.beginPath();g.arc(x,39,r,0,2*PI);g.fill()
 }
 g.restore()
 g.restore()
 return g
}
function posicion(red,x,z,flags,libre,reservar){
 const c=red.cerca(x,z,2,19)||red.cerca(x,z,1,11)
 if(!c)return
 const {s}=c,orientacion=(z-c.z)*s.dx-(x-c.x)*s.dz
 if(abs(orientacion)<.14)return
 // Eje local U en el sentido del tráfico contiguo y V alejándose de la vía.
 const signo=Math.sign(orientacion),dx=s.dx*signo,dz=s.dz*signo
 const ux=-dz,uz=dx,d=abs(orientacion)-s.an*.5
 if(d< -1.55||d>9.5)return
 const extras=!!flags
 for(const escala of extras?[1,.74,0]:[0]){
  const f=escala?flags:0,ancho=f&1?1.67*escala:f&2?1.12*escala:.415
  const fondo=f&1?.72*escala:f&2?.43:.39
  for(const margen of [max(0,fondo+.12-d),.45,1.04,1.64,-.45,-.94]){
   if(abs(margen)>1.75||d+margen<fondo+.08)continue
   const a=x+ux*margen,b=z+uz*margen
   const cabe=(u,v,r)=>libre(a+dx*u+ux*v,b+dz*u+uz*v,r)
   let ok=true
   const n=Math.ceil(ancho/.4)
   for(let j=-n;ok&&j<=n;j++){
    const u=j*ancho/n
    for(const v of [-fondo+.18,0,fondo-.18])if(!cabe(u,v,.235)){ok=false;break}
   }
   if(!ok||!reservar(a,b,ancho+.2,.26))continue
   return {x:a,z:b,dx,dz,ux,uz,f,escala,ancho,fondo,hastaVia:d+margen}
  }
 }
}
export function paraderos(k,red,libre,reservar,m,placas,sombra,informar){
 const estaciones=porCelda.get(k)
 if(!estaciones)return
 for(const i of estaciones){
  const [id,X,Z,flags]=paradas[i]
  const q=posicion(red,X*.1,Z*.1,flags,libre,reservar)
  if(!q)continue
  const {x,z,dx,dz,ux,uz,f,escala:w,ancho:a,fondo:r}=q
  informar?.(id,q)
  const punto=(u,y,v)=>[x+dx*u+ux*v,y,z+dz*u+uz*v]
  const caja=(u,y,v,l,h,t,c)=>m.caja(...punto(u,y,v),l,h,t,c,dx,dz)
  const metal=0xacb3b4,gris=0x606e70,oscuro=0x364244,marfil=0xe2e5e1
  const poste=f&3?-.84*a:0,frente=f&3?-.36*r:f&4?-.056:0
  // Placa paralela a la sección de la calle, visible desde el bus.
  function aviso(index,y,l,h){
   const U=(index%columnas)/columnas,V=1-(floor(index/columnas)+1)/filas
   caja(poste-.054,y,frente,.043,h,l,metal)
   const esquinas=[[-1,0],[1,0],[1,1],[-1,1]].map(([s,t])=>punto(poste-.08,y+h*t,frente+s*l/2))
   placas.cuadro(...esquinas,0xffffff,U+.0007,V+.0006,U+1/columnas-.0007,V+1/filas-.0006)
  }
  // Una cara paralela a la calzada, legible desde la puerta de un bus.
  function lateral(index,u,v,y,l,h){
   const U=(index%columnas)/columnas,V=1-(floor(index/columnas)+1)/filas
   const cara=[[-1,0],[1,0],[1,1],[-1,1]].map(([s,t])=>punto(u-s*l/2,y+t*h,v))
   placas.cuadro(...cara,0xffffff,U+.0007,V+.0006,U+1/columnas-.0007,V+1/filas-.0006)
  }
  caja(poste,0,frente,.069,2.41,.068,metal)
  caja(poste,.074,frente,.16,.09,.16,gris)
  aviso(icono,1.88,.604,.604)
  aviso(i,1.565,.595,.29)
  if(f&1){
   // Faldón curvo de lámina translúcida sobre dos soportes posteriores.
   caja(0,.014,0,2*a,.084,2*r,0xbeb9ac)
   // Conectar el borde de la cubierta al andén, sin prolongarlo sobre la calzada.
   if(q.hastaVia>r+.21&&q.hastaVia<7){
    const l=q.hastaVia-r-.12,n=Math.ceil(l/.86)
    for(let j=0;j<n;j++){
     const v=-r-l*(j+.5)/n
     caja(0,.004,v,2*a,.048,l/n-.014,0xbcb7a9)
     caja(0,.054,v,.381,.021,l/n-.018,0xc9a147)
    }
   }
   for(const s of [-1,1]){
    caja(s*.74*a,.085,r*.79,.081,2.468,.092,gris)
    caja(s*.74*a,2.497,0,.084,.081,1.935*r,metal)
   }
   caja(0,2.45,r*.79,1.62*a,.096,.077,metal)
   const alto=v=>2.707-.133*(v/r)**2
   for(let j=0;j<6;j++){
    const v=r*(j/3-1),V=r*((j+1)/3-1)
    const cara=(u,v,d=0)=>punto(u,alto(v)-d,v)
    m.cuadro(cara(-a,V),cara(a,V),cara(a,v),cara(-a,v),j%2?0xd8d9d1:marfil)
    for(const s of [-1,1]){
     const u=s*a
     m.cuadro(cara(u,v),cara(u,V),cara(u,V,.066),cara(u,v,.066),gris)
    }
   }
   for(const s of [-1,1]){
    caja(0,2.515,s*r,2*a,.07,.045,metal)
    caja(s*.74*a,.06,.79*r,.19,.13,.2,oscuro)
    m.barra(...punto(s*.74*a,2.09,.79*r),...punto(s*.74*a,2.49,-.19*r),.035,.031,gris,6)
   }
   caja(0,2.286,-r,2*a,.236,.067,0x144885)
   caja(0,2.262,-r,2*a,.033,.072,marfil)
   caja(0,2.262,-r,.984,.272,.082,0x144885)
   lateral(icono,.298,-r-.049,2.289,.212,.212)
   lateral(i,-.108,-r-.049,2.289,.537,.212)
   // Guía de borde y junta de la plataforma de espera.
   caja(0,.099,-.812*r,1.93*a,.024,.132,0xe2ba38)
   for(const s of [-1,1])caja(s*.628*a,.103,.022*r,.016,.01,1.54*r,gris)
   sombra(x,z,4.07*w,2.68*w,.109,Math.atan2(-dz,dx))
  }
  if(f&2){
   const v=.23*r
   for(const s of [-1,1])caja(s*.47*w,.057,v,.064,.45,.31,gris)
   for(let j=0;j<4;j++)caja(0,.49,v+(j-1.5)*.096,1.37*w,.051,.082,metal)
   for(const s of [-1,1])caja(s*.47*w,.49,v+.175,.055,.41,.053,gris)
   for(let j=0;j<2;j++)caja(0,.673+.125*j,v+.197,1.36*w,.091,.039,metal)
  }
  if(f&4){
   const u=f&3?.792*a:0,v=f&3?-.22*r:.182
   caja(u,.08,v,.092,.45,.077,oscuro)
   caja(u,.36,v,.332,.503,.294,0x416974)
   caja(u,.827,v,.359,.042,.323,gris)
   caja(u,.866,v,.291,.012,.248,oscuro)
  }
 }
}
