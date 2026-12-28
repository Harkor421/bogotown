import {cota} from './terreno.js'

// Cada contorno queda anclado al centro original de su vía OSM.
// Vértices locales en metros de Catastro 310. Ver MIRADOR_CARIBE.md.
const primero=684803946
const cuerpos=[
 [40918,[
  5.39,-7.01,4.78,-7.36,4.13,-7.61,3.47,-7.78,2.77,-7.83,2.79,-3.4,0.19,-3.31,-2.41,-3.23,
  -2.61,-7.58,-3.17,-7.45,-3.99,-7.11,-4.74,-6.66,-5.42,-6.09,-8.75,-5.84,-8.63,-2.1,-8.98,-2.15,
  -8.85,-1.13,-9.52,-1.02,-9.2,2.22,-8.18,2.14,-7.92,7.56,-4.71,7.09,-4.69,6.12,-2.08,5.92,
  -1.22,6.22,-0.31,6.37,-0.42,2.91,0.39,2.89,1.4,2.83,1.52,6.23,2.4,5.94,3.2,5.52,
  5.67,5.42,5.71,6.4,8.73,6.16,8.56,1.64,8.54,1.28,9.57,1.06,9.35,-2.49,8.83,-2.35,
  8.68,-3.52,8.17,-3.43,7.98,-7.11,6.52,-7.06
 ]],
 [40917,[
  5.39,-7.02,4.78,-7.36,4.14,-7.61,3.46,-7.78,2.77,-7.83,2.78,-3.4,0.19,-3.31,-2.41,-3.23,
  -2.6,-7.58,-3.16,-7.44,-3.98,-7.11,-4.75,-6.66,-5.42,-6.08,-8.75,-5.84,-8.64,-2.1,-8.99,-2.15,
  -8.86,-1.13,-9.52,-1.02,-9.19,2.22,-8.18,2.15,-7.92,7.57,-4.7,7.09,-4.68,6.12,-2.09,5.92,
  -1.22,6.22,-0.31,6.36,-0.42,2.91,0.38,2.89,1.41,2.83,1.52,6.23,2.39,5.94,3.21,5.52,
  5.67,5.42,5.71,6.4,8.74,6.15,8.55,1.64,8.54,1.28,9.57,1.06,9.35,-2.49,8.84,-2.35,
  8.67,-3.52,8.16,-3.43,7.98,-7.11,6.51,-7.06
 ]],
 [40916,[
  5.39,-7.02,4.78,-7.36,4.13,-7.61,3.46,-7.78,2.78,-7.83,2.79,-3.4,0.19,-3.31,-2.41,-3.23,
  -2.61,-7.58,-3.17,-7.45,-3.99,-7.12,-4.74,-6.66,-5.42,-6.09,-8.75,-5.83,-8.63,-2.11,-8.98,-2.15,
  -8.85,-1.13,-9.52,-1.02,-9.2,2.22,-8.19,2.14,-7.92,7.56,-4.7,7.09,-4.69,6.11,-2.09,5.91,
  -1.21,6.21,-0.31,6.37,-0.41,2.91,0.38,2.88,1.41,2.83,1.52,6.22,2.39,5.94,3.2,5.52,
  5.67,5.43,5.71,6.4,8.73,6.16,8.56,1.63,8.54,1.28,9.57,1.06,9.36,-2.49,8.84,-2.35,
  8.68,-3.52,8.16,-3.43,7.98,-7.12,6.51,-7.06
 ]],
]
export function prepararMirador(b,silueta){
 const q=cuerpos[b.osm-primero]
 if(!q)return
 const [id,p]=q
 b.planta310=id
 b.miradorCaribe=true
 b.w=19.2;b.d=15.65;b.a=.076
 // Umbral en el entrante central de la fachada a la calle 96.
 b.y=.08+cota(b.x+(p[52]+p[56])/2,b.z+(p[53]+p[57])/2)-cota(b.x,b.z)
 if(!silueta){
  b.huellaOSM=b.huella
  b.huella=Float32Array.from(p,(v,i)=>v+(i%2?b.z:b.x))
  b.frente=26
 }
}

// Paños de ladrillo, balcones curvos claros y perfiles metálicos.
// Los tramos se leen sobre el anillo en el mismo orden que el catastro.
const balcones=[[0,4],[8,12],[22,25],[29,32]]
const vanos=new Set([4,7,12,13,17,19,20,33,34,37,41,42])
const barro=0xf9dfcd,ladrillo=0xbe704f,marfil=0xf1dec0,metal=0xb3b1aa,
 hierro=0x343535,vidrio=0x385063,sombra=0x423831
export function alzadoMirador(b,detalle,marco,plano,caja,techo,cy,avisos){
 const p=b.huella,H=b.h,n=b.pisos||Math.max(1,Math.round(H/3.12)),paso=H/n
 const X=i=>p[2*i%p.length],Z=i=>p[(2*i+1)%p.length]
 function eje(i,j=i+1){
  const x=X(i),z=Z(i),dx=X(j)-x,dz=Z(j)-z,l=Math.hypot(dx,dz)
  marco(x,z,dx/l,dz/l)
  return l
 }
 function frente(x,y,w,h,color,d=0,ocl=.9){
  plano(x,y,d,w,0,0,0,h,0,0,1,1,color,ocl)
 }
 function muro(l,y,h){
  if(!detalle){frente(0,y,l,h,ladrillo);return}
  // La franja de 40 px bajo las ventanas del atlas 25 aporta solo aparejo.
  const k=Math.max(1,Math.round(h/.52)),alto=h/k
  for(let i=0;i<k;i++)plano(0,y+i*alto,0,l,0,0,0,alto,0,
   25,l/4.3,40/240,barro,.995,0,22/240)
 }
 let panel=b.osm%29
 const vidrios=[0xdaecf1,0xaccee3,0xcbd8d5,0xfdede4,0xbcbabd,0xf6fbff]
 function ventana(l,y,puerta=false,z=0){
  const h=puerta?2.30:1.43,w=Math.min(l*.72,puerta?3.6:2.03),x=(l-w)*.5
  panel=(panel*73+17)%7919
  if(!detalle){frente(x,y,w,h,vidrio,z+.024);return}
  frente(x-.07,y-.055,w+.14,h+.11,hierro,z+.021)
  // Cristal e iluminación nocturna del atlas común.
  const u=puerta?.63:.45
  const parte=panel%3
  plano(x,y,z+.035,w,0,0,0,h,0,30,u,.76,vidrios[panel%6],.80,
   (panel%8)+.02+parte*(.94-u)*.5,(panel%11)+.16)
  if(panel%9===2)frente(x,y+h*.77,w,h*.23,0xb7ada0,z+.04)
  if(panel%5===4)frente(x,y,w*.18,h,0x8b8883,z+.04)
  caja(l*.5,y-.08,z+.048,w+.25,.07,.18,puerta?marfil:0x8c5141,0,true)
  frente(l/2-.027,y,.054,h,hierro,z+.047)
 }
 function mirador(i,j){
  const w=eje(i,j),prof=i<20?1.05:.77
  const dx=(X(j)-X(i))/w,dz=(Z(j)-Z(i))/w
  const piso=[]
  for(let k=i;k<=j;k++)piso.push(X(k),Z(k))
  for(const k of [j,i])piso.push(X(k)+dz*prof,Z(k)-dx*prof)
  // Plano retraído y jambas entre el frente y el pasamanos curvo.
  frente(0,0,w,H,sombra,-prof)
  for(const x of [0,w]){
   const signo=x===0?-1:1
   plano(x,0,x===0?0:-prof,0,0,prof*signo,0,H,0,0,1,1,ladrillo,.72)
  }
  for(let k=1;k<n;k++){
   const y=k*paso
   ventana(w,y+.05,true,-prof)
   techo({...b,huella:piso,h:y},0,marfil)
  }
  // La cara inferior de la última losa cierra también la cubierta.
  for(let k=1;k<=n;k++){
   const y=k*paso-.17
   plano(0,y,-prof,w,0,0,0,0,prof,0,1,1,marfil,.83)
  }
  for(let a=i;a<j;a++){
   const l=eje(a)
   muro(l,-.10,paso+.10)
   // Los segmentos curvos del norte avanzan más que la cuerda de apoyo.
   if(i<20)for(let k=1;k<=n;k++){
    plano(l,k*paso-.171,0,-l,0,0,0,0,-.34,0,1,1,marfil,.83)
   }
   for(let k=1;k<n;k++){
    const y=k*paso
    frente(0,y-.17,l,.40,marfil,.007)
    if(detalle){
     for(const v of [.38,.60,.82,1.01])frente(0,y+v,l,v===1.01?.057:.031,metal,.014)
     const cantidad=Math.ceil(l/1.05)
     for(let q=0;q<cantidad;q++)frente(l*q/cantidad,y+.21,.044,.84,metal,.023)
    }else frente(0,y+.90,l,.105,metal,.014)
   }
   frente(0,H-.17,l,.17,marfil,.008)
  }
 }
 for(let i=0;i<44;){
  const balcon=balcones.find(([inicio])=>inicio===i)
  if(balcon){mirador(...balcon);i=balcon[1];continue}
  // Dos aristas colineales en la entrada y en el fondo del núcleo.
  const j=i===26||i===5?i+2:i+1
  const l=eje(i,j)
  if(i===26){
   frente(0,-.10,l,H+.10,sombra)
   ventana(l,.06,true)
   if(detalle)caja(l*.5,2.61,.29,l,.10,.60,marfil,0,true)
   for(let k=1;k<n;k++)ventana(l,paso*k+.8)
  }else if(i===5){
   frente(0,-.10,l,H+.10,0x944e37)
   for(let k=0;k<n;k++)ventana(l,paso*k+.85)
  }else{
   muro(l,-.1,H+.1)
   if(vanos.has(i)&&l>2.5){
    for(let k=0;k<n;k++)ventana(l,paso*k+.94)
   }
  }
  i=j
 }
 techo(b,2,0xbfb7aa)
}
