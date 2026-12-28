// Centro empresarial y comercial Miramar Plaza, Transversal 44.
// Las tres piezas tienen el mismo nivel de referencia aunque el solar sube
// hacia la Transversal. Las fachadas de la planta baja siguen la rasante.
// Ver MIRAMAR_PLAZA.md para los tres contornos y los límites de las fuentes.
import {cota} from './terreno.js'
import {proporcionMarca} from './marcas.js'

const A=1577244812,B=A+1,C=A+2
const {min,max,hypot,round,atan2}=Math
const alero=14.1,corona=30.8
const enlace=Float32Array.of(-4505.40044,-770.18199,-4487.3,-761.4,-4480.1,-775.9,-4498.3,-784.7)
const frente=0x272f39,carbon=0x212931,bruma=0x697986,aluminio=0xa6b2bc,
  hueso=0xf8f6ef,nieve=0xfafbf8,cielo=0x8eafc1,plata=0xc9cfce
export const alturaPlaza=osm=>osm===A?corona:osm===B||osm===C?alero:0
export function prepararPlaza(b,silueta){
 const id=b.osm
 if(!alturaPlaza(id))return
 if(id===B){
  // La nave dibujada sobre el estacionamiento se recoge hasta la esquina
  // de la pieza oriental. Se unen ambas medianeras usando puntos comunes.
  Object.assign(b,{x:-4492.77,z:-773.05,w:20.22,d:16.2,a:2.6917,frente:0})
  if(!silueta)b.huella=enlace
 }
 b.plazaMiramar=true
 b.pisos=id===A?8:3
 b.h=alturaPlaza(id)
 b.y=cota(-4492.77,-773.05)-cota(b.x,b.z)
 b.tipo=id===A?'torre':'edificio'
 if(id!==A||!b.ficha?.nombre)b.ficha={...b.ficha,nombre:id===A?'D1 y Farmatodo · Miramar Plaza':id===B?'Miramar Plaza · Patio':'Miramar Plaza · Transversal 44',giro:'mall'}
}
const vistas=[
 [-4504.97,-749.90,-4507.46,-765.51,-.073],
 [-4503.85,-735.60,-4499.42,-766.09,-.359],
 [-4452.97,-742.69,-4472.92,-758.91,-.182]
]
export function visitaPlaza(b,id){
 const [x,z,X,Z,elevacion]=vistas[b.osm-A]
 const nombre=b.ficha.nombre
 return {id,x,z,mirar:{x:X,z:Z},a:atan2(X-x,z-Z),aPie:true,elevacion,tienda:nombre,
  objetivoVertical:b.osm===C?{x:-4460.55,z:-760.52}:null,
  edificio:{encuadre:b.osm===A?.58:b.osm===B?.60:.41,x:-4491.7,z:-766.6,y:0,h:corona,ancho:60.9,nombre}}
}

export function alzadoPlaza(b,detalle,marco,plano,caja,techo,cy,avisos){
 const p=b.huella,id=b.osm,H=b.h,N=p.length/2
 let X,Z,dx,dz,L
 function lado(i){
  const k=i*2,j=(k+2)%p.length
  X=p[k];Z=p[k+1];dx=p[j]-X;dz=p[j+1]-Z
  L=hypot(dx,dz);dx/=L;dz/=L;marco(X,Z,dx,dz)
 }
 const nivel=(u,d=0)=>cota(X+u*dx-d*dz,Z+u*dz+d*dx)-cy
 const cara=(u,y,d,w,h,c,f=.85)=>plano(u,y,d,w,0,0,0,h,0,0,1,1,c,f)
 function texto(nombre,u,y,d,w,h,color='#ffffff'){
  avisos.push({nombre,x:X+dx*u-dz*d,z:Z+dz*u+dx*d,dx,dz,y,w,h,
   colores:[null,0,color],tipografia:'900',expandir:true})
 }
 function tienda(n,u,y,d,w,h,fondo,tinta){
  caja(u,y,d,w,h,.115,fondo,0,true)
  const existe=proporcionMarca(n)>0
  texto(n,u,y-(existe?0:h*.24),d+.083,w*.94,existe?h:h*1.48,tinta)
 }
 function letrero(u,y,w){
  // Volúmenes del identificador blanco, en las dos caras de hormigón oscuro.
  const t=w/6
  function trazo(x,v,X,V,c){
   const a=(X-x)*t,b=(V-v)*t,h=hypot(a,b),k=.61*t/h
   plano(u+(x-3)*t+b*k,y+v*t-a*k,.382,a,b,0,-2*b*k,2*a*k,0,0,1,1,c)
  }
  trazo(.56,.49,2.06,2.58,nieve)
  trazo(1.99,2.55,3.5,.51,nieve)
  trazo(2.48,.5,4,2.55,nieve)
  trazo(3.95,2.58,5.57,.49,nieve)
  texto('MIRAMAR',u,y-t*1.55,.401,w,t*1.8)
  texto('P L A Z A',u,y-t*2.5,.401,w*.84,t*.96)
 }
 function paredVidrio(u,w,y,h,n,galeria=false){
  // Las separaciones horizontales cortas son travesaños del mismo piso.
  const dy=h/n,m=max(1,round(w/1.22)),du=w/m
  for(let i=0;i<n;i++){
   const v=y+i*dy
   plano(u,v,.071,w,0,0,0,dy,0,30,m/6,.863,galeria?0x85a5b7:0x9db7c7,.7,.012,.117)
   cara(u,v,.094,w,.34,carbon)
   cara(u,v+.31,.121,w,.049,aluminio)
   if(detalle){
    for(const j of [.32,.73])cara(u,v+j*dy,.132,w,.033,bruma)
    cara(u,v+dy-.065,.148,w,.062,plata)
    if(galeria)cara(u,v+dy-.82,.126,w,.058,aluminio)
   }
  }
  if(detalle)for(let k=0;k<=m;k++)cara(u+k*du-.026,y,.159,.052,h,k%4===0?plata:bruma)
 }
 function lamas(u,w,y,h,n){
  const paso=w/n
  for(let k=0;k<n;k++){
   const a=u+(k+.5)*paso,b=paso*(k===3||k===7?.28:.44)
   caja(a,y,.216,b,h,.395,hueso)
   if(detalle){
    cara(a+b*.5-.048,y,.423,.04,h,nieve)
    for(let p=4.95;p<y+h-.3;p+=p<14?4.575:3.34)
     if(p>y)cara(a-b*.5,p,.421,b,.024,plata)
   }
  }
 }
 function entrada(u,w){
  const y=nivel(u,.14)-.19,h=3.16-y
  caja(u,y,.12,w+.12,h+.22,.19,carbon)
  plano(u-w*.5,y,.239,w,0,0,0,h,0,30,.64,.871,0x95b3bf,.8,.014,.122)
  for(const k of [-.5,-.25,0,.25,.5])cara(u+w*k-.035,y,.261,.07,h,aluminio)
  cara(u-w*.5,y+1.21,.272,w,.062,plata)
  if(detalle)for(const k of [-.16,.16])caja(u+k,y+.76,.291,.042,.69,.079,nieve)
 }
 function zocalo(u,w){
  const y=min(nivel(u),nivel(u+w),0)-.32
  cara(u,y,.045,w,4.95-y,carbon,.6)
  paredVidrio(u,w,y,4.95-y,1,true)
  const vanos=round(w/5.5)
  for(let i=0;i<=vanos;i++){
   const x=u+w*(i/vanos),f=nivel(x,.15)-.2
   caja(x,f,.114,.29,4.95-f,.32,frente)
  }
 }
 function cubierta(u,y,d,w,h,c){
  caja(u,y,d*.5,w,h,d,c,0,true)
  cara(u-w*.5,y+.045,d+.023,w,.055,aluminio)
 }
 // Cubierta plana, petos y cerramiento continuo con el desnivel al pie.
 for(let i=0;i<N;i++){
  lado(i)
  const f=min(nivel(0),nivel(L),0)-.47
  cara(0,f,0,L,H-f,frente)
  cara(0,f,.037,L,-f+.42,bruma)
  if(id===B&&(i===1||i===3)||id===C&&i===5)continue
  caja(L*.5,H-.12,-.085,L,.42,.21,frente)
  cara(0,H+.264,.046,L,.046,plata)
 }
 techo(b,0,0xd9dcd9)
 // Costado occidental. El acceso rodado a sótanos se indica en superficie.
 if(id===A){
  lado(0)
  paredVidrio(.07,L-6.1,4.95,H-4.95,7,true)
  if(detalle)lamas(1.3,L-8.6,4.95,H-4.95,6)
  const umbral=nivel(8,.29)
  caja(8,umbral-.24,.061,5.7,3.51,.143,0x141a21)
  for(const x of [5.12,10.88]){
   const f=nivel(x,.33)-.14
   caja(x,f,.25,.27,umbral+3.56-f,.51,0x757d87)
   if(detalle)for(let k=0;k<3;k++)cara(x-.13,f+.53+k*.31,.52,.26,.13,0xedd053)
  }
  cubierta(8,umbral+3.35,.69,6.12,.22,plata)
  if(detalle){
   for(let k=0;k<7;k++)cara(5.32,umbral+2.37+k*.125,.159,5.36,.053,bruma)
   cara(5.29,umbral+2.19,.16,5.42,.075,0xeabd24)
  }
  lado(1)
  const ancho=5.95
  caja(ancho*.5,.12,-2.54,ancho,H+1.55,5.59,frente)
  cara(0,-1.74,.285,ancho,H+3.39,frente)
  if(detalle)for(let y=.12;y<H+1.5;y+=1.31)cara(.09,y,.3,ancho-.18,.019,0x414959)
  letrero(ancho*.5,27.81,4.86)
  paredVidrio(ancho,L-ancho,4.95,H-4.95,7,true)
  zocalo(ancho,L-ancho)
  entrada((ancho+L)*.5,L-ancho-.31)
  // El local 101 está documentado. El ancho del rótulo se ajusta al vano.
  tienda('Farmatodo',6.1,3.28,.365,5.82,1.1,0xfafcf8,'#103d79')
  cubierta(6.1,3.11,1.02,5.9,.14,carbon)
  lado(2)
  const paso=9.33
  zocalo(0,paso)
  entrada(4.74,3.27)
  tienda('D1',4.74,3.19,.414,1.72,1.73,0xfdfcf9,'#bd1120')
  paredVidrio(0,paso,4.95,alero-4.95,2,true)
  paredVidrio(0,L,alero,H-alero,5)
  lamas(2.7,paso-2.79,4.93,H-4.93,3)
  lamas(paso,L-paso,alero,H-alero,7)
  cubierta(4.63,3.02,1.14,8.98,.14,frente)
  lado(3)
  paredVidrio(.12,L-.24,4.95,H-4.95,7)
  if(detalle)lamas(2.3,L-4.6,4.95,H-4.95,6)
 }else if(id===B){
  lado(0)
  zocalo(0,L)
  paredVidrio(0,L,4.95,H-4.95,2,true)
  entrada(3.65,4.24)
  cubierta(L*.5,3.42,3.29,L-.19,.185,frente)
  if(detalle)for(let j=0;j<15;j++){
   const x=.38+(L-.76)*j/14
   caja(x,3.62,1.59,.064,.08,3.16,aluminio)
   for(const t of [-1,1])plano(x+t*.017,3.61,3.09,0,1.38,-3,0,t*.048,0,0,1,1,aluminio)
  }
  lado(2)
  paredVidrio(.05,L-.1,4.95,H-4.95,2)
 }else{
  for(const i of [0,1,2,3,4]){
   lado(i)
   zocalo(.02,L-.04)
   paredVidrio(.02,L-.04,4.95,H-4.95,2,true)
   if(i===0){
    cubierta(L*.5,3.42,3.29,L-.19,.185,frente)
    if(detalle)for(let j=0;j<12;j++){
     const x=.37+(L-.74)*j/11
     caja(x,3.62,1.59,.064,.08,3.16,aluminio)
    }
   }
   if(i===3){
    lamas(3.54,9.1,4.95,H-4.95,5)
    const centro=18.33
    caja(centro,3.61,.17,9.84,H-3.51,.29,frente)
    letrero(centro,10.49,6.56)
    tienda('Smart Fit',centro-1.53,5.98,.397,4.34,1.53,nieve,'#222222')
    tienda('D1',centro+2.04,5.98,.397,1.58,1.53,nieve,'#d1172c')
    tienda('Farmatodo',centro,4.13,.397,7.79,1.59,nieve,'#153976')
    entrada(10.41,4.46)
    cubierta(10.4,3.22,2.4,5.1,.17,nieve)
   }
  }
 }
 // Equipos de las dos azoteas y remate de la torre. Ejes en metros desde
 // el extremo de Circunvalar, alineados con la medianera larga del solar.
 X=-4513.7;Z=-791.8;dx=.90152306;dz=.43273107;marco(X,Z,dx,dz)
 if(id===A){
  caja(11.72,H,3.32,7.44,1.12,4.51,bruma)
  caja(11.72,H+1.12,3.32,7.67,.1,4.61,0x71b5bc)
 }else if(id===C)caja(52.16,H,3.7,5.1,2.38,5.3,frente)
 if(detalle){
  const conjunto=id===A?[[8,7.8,2.6],[11.6,7.8,2.6],[13,11.6,1.8]]:id===B?[[20,6.3,1.4],[23,6.3,1.4],[26,6.3,1.4],[29,6.3,1.4]]:[[39,10,1.9],[42.5,10,1.9],[46,10,1.9],[44.3,4,1.3]]
  for(const [u,v,s] of conjunto){
   caja(u,H,v,s+.12,.25,s+.12,carbon)
   caja(u,H+.25,v,s,s*.67,s,plata)
   caja(u,H+.25+s*.67,v,s*.68,.08,s*.68,bruma)
   for(let k=0;k<6;k++)cara(u-s*.43,H+.37+k*s*.082,v+s*.5+.012,s*.86,.044,bruma)
  }
 }
 if(id!==B)return
 // Piso y demarcación sobre la rasante. El eje del paso peatonal se mantiene libre.
 function suelo(u,v,w,d,c,h){
  const f=nivel(u,v)
  plano(u,f+h,v,w,nivel(u+w,v)-f,0,0,nivel(u,v-d)-f,-d,0,1,1,c,1)
 }
 for(let i=0;i<12;i++)for(let j=0;j<5;j++)suelo(16.9+i*3.14,30.21-j*2.86,3.14,2.86,0x8f959a,.041)
 // Las dos entradas alcanzan el borde del andén sin pintar sobre la calzada.
 function piso(u,v,w,d,c,h=.043){
  const m=Math.ceil(w/3),n=Math.ceil(d/3)
  for(let i=0;i<m;i++)for(let j=0;j<n;j++)suelo(u+w*i/m,v-d*j/n,w/m,d/n,c,h)
 }
 piso(39.3,37.15,9.2,6.94,0x94969a)
 piso(12.74,37.95,4.16,12.91,0xd1c9bb)
 piso(17,37.61,22.3,2.13,0xc7c3bc)
 piso(48.5,37.15,12.71,2.13,0xc7c3bc)
 piso(55.2,35.02,6.0,11.55,0xb4826a)
 piso(61.2,34.85,2.46,35,0xc9c3bc)
 piso(-2.51,36.69,4.59,32.4,0x909499)
 piso(1.94,11.96,2.01,6.84,0x909499)
 piso(1.83,37.95,10.91,2.48,0xc7c3bc)
 // Bordes de los parterres en peldaños, con un núcleo de vegetación baja.
 if(!detalle)return
 function jardin(x,z,n,vertical=false){
  for(let i=0;i<n;i++){
   const u=x+(vertical?0:i*.89),v=z+(vertical?i*.89:0),f=nivel(u,v)
   caja(u,f-.06,v,vertical?1.14:.896,.28,vertical?.896:1.14,0xc4c1b7)
   caja(u,f+.19,v,vertical?.99:.89,.099,vertical?.89:.99,0x514030)
   for(let j=0;j<3;j++){
    const a=sinus(i*10+j)*.21,t=sinus(i*32+j*4)*.21,h=.21+Math.abs(t)
    const c=[0x639843,0x3e772f,0x879736,0x326d41][(i+j)%4]
    caja(u+a,f+.26,v+t,.41,h,.4,c)
    plano(u+a-.24,f+.33,v+t+.09,.44,.18,0,-.08,.19,.08,0,1,1,c,.61)
   }
  }
 }
 function sinus(k){return Math.sin(k*4.7137+k*k*.349)}
 jardin(18,31.15,21)
 jardin(49.51,31.2,6)
 jardin(4.01,26.14,9)
 jardin(53.44,19.43,6,true)
 jardin(62.19,1.31,9,true)
 jardin(62.19,17.31,6,true)
 // Las juntas y franjas de cruce respetan la pendiente del piso.
 for(let j=0;j<8;j++)suelo(13,27.16+j*1.38,3.68,.057,0x827969,.06)
 for(let j=0;j<6;j++)suelo(40.25+j*1.46,35.9,.69,1.7,nieve,.071)
 for(let j=0;j<5;j++)suelo(13.19,25.73+j*.29,3.04,.148,plata,.081)
 for(const [u,v,n] of [[24.32,21.28,7],[18.34,29.77,6]]){
  for(let j=0;j<=n;j++)suelo(u+j*2.57,v,.09,4.48,hueso,.066)
  suelo(u,v,2.57*n,.08,hueso,.068)
  for(let j=0;j<n;j++){
   const x=u+1.28+j*2.57,z=v-(v>23?.42:4.06)
   caja(x,nivel(x,z)+.044,z,1.31,.094,.17,0xdabc49)
  }
 }
 for(let j=0;j<8;j++)suelo(16.94,24.85-j*.48,2.67,.25,nieve,.072)
}
