import {testero49C} from './villaPatio49D.js'
// Vista oblicua del parque de Villa Santos desde el remate de Sunset 100.
// Referencias y proyección en villaTejas101.md. Contornos © OpenStreetMap.
import {destinoPlanta} from './plantasNorte.js'
import {entrada} from './villaCalle102.js'
import {cota} from './terreno.js'

const {atan2,sin,cos,hypot}=Math
const A=atan2(66.3,32.6),C=cos(A),S=sin(A)
const x0=-3686.9,z0=-1085
const sitio=(u,v)=>[x0+C*u+S*v,z0-S*u+C*v]
const fondo=n=>cota(...sitio(n,-6))-cota(x0,z0)
const cielo=0x5c747b,tinta=0x30373b,cal=0xf3f1eb,nieve=0xe9e9e5,
 teja=0xc66a40,canto=0x9c4f30,gres=0xab6243,acero=0xa9ada7
const foto='https://imnobi.com/propiedades/venta/apartamento/barranquilla/apartamento-3-habitaciones-villa-santos-barranquilla-6d8e4118'

function ventana(b,x,y,w,h,color,detalle){
 b(x,y,.051,w+.102,h+.135,.121,nieve)
 b(x,y,.121,w,h,.08,color)
 if(detalle){
  b(x,y-h/2,.128,w+.146,.06,.237,cal)
  b(x,y,.173,.044,h,.038,acero)
 }
}

// En la foto se repiten seis ejes de vanos y tres franjas de máquinas.
// Se usa un molde para los pisos que quedan por detrás de las casas.
function lateral(d,q){
 const [x,z]=q.p[6],[u,v]=q.p[7],a=atan2(z-v,u-x)
 const w=hypot(u-x,v-z)
 const px=q.x+x,pz=q.z+z
 d.orientar(px,pz,a)
 const y=cota(q.x,q.z)-cota(px,pz)
 const b=(x,h,v,w,t,f,c)=>d.caja(x,y+h,v,w,t,f,0,c)
 b(w*.5,24.812,.046,w,.307,.276,cal)
 b(w*.5,.037,.048,w,.791,.157,0xbbb9ad)
 for(let j=0;j<5;j++){
  d.planta('villa-101-largo',0,y+3.05+3.061*j,0,0,1,p=>{
   for(const x of [4.085,7.872,11.946,16.239,19.203,22.581]){
    ventana(p,x,0,x>22?.528:.801,x>22?.534:.784,tinta,d.detalle)
   }
   ventana(p,9.846,.249,.436,.53,0x586269,d.detalle)
  })
 }
 // Las ménsulas quedan bajo las ventanas. Las filas inferiores y la
 // mayor parte del extremo de la izquierda se pierden detrás del alero.
 for(const x of [4.426,8.111,12.174,16.534,19.584]){
  for(let j=0;j<4;j++){
   if(x>19&&j===1||j===0&&x<10)continue
   const h=5.204+3.066*j
   b(x,h,.278,.794,.643,.533,0xc7c6bd)
   if(!d.detalle)continue
   b(x,h,.551,.481,.433,.035,0x6d7571)
   d.perfiles(x,h,.575,.484,.421,.026,8,true,acero)
   for(const s of [-1,1])b(x+.28*s,h-.348,.302,.051,.078,.658,0x8b8d85)
  }
 }
 for(const [x,w] of [[3.942,.686],[7.817,1.146],[10.822,.934],[13.641,.763],[15.882,.689],[18.683,.859],[21.091,.72]]){
  ventana(b,x,18.48,w,x>12?.849:1.077,tinta,d.detalle)
 }
 for(const [x,w,h] of [[5.046,1.562,1.916],[8.004,2.671,2.295],[10.839,.976,.557],[13.503,.824,.537],[18.64,1.123,.994],[21.084,.634,.861]]){
  ventana(b,x,21.606,w,h,x<10?0x39486b:0x424e5a,d.detalle)
 }
 b(7.986,20.404,.226,2.955,.144,.487,acero)
 b(6.478,22.738,-.068,.194,3.083,.435,nieve)
 b(9.517,22.738,-.068,.196,3.083,.435,nieve)
 b(4.121,25.782,-3.962,6.32,2.041,3.622,0xaeb7c0)
 b(4.121,25.782,-5.797,6.312,2.025,.065,0x3a566d)
 b(7.305,25.782,-3.973,.078,2.036,3.626,0x445e77)
 b(4.121,26.786,-3.962,6.557,.143,3.807,nieve)
 d.orientar()
}

function torre(q,base,l,s){
 base.perspectivas.push({vista:'testero-49d',nombre:'Paños azules desde la 49D',origen:[-3723.7,-1184.2],
  ojo:[-3723.7,2.116,-1184.2],rumbo:2.87,inclinacion:-.375,campo:31,encuadre:.385})
 return {...base,pisosJuego:0,dibujar(d){
  base.dibujar(d)
  entrada(d,q,l,s)
  lateral(d,q)
  testero49C(d,q)
 }}
}

// Los intervalos siguen la calle 101 desde la curva de la 49C.
// El segundo cuerpo superior de la esquina queda detrás de las dos alas.
const cubiertas={
 486:[[10.64,16.358,-21.291,-8.19,1.468],[22.984,27.91,-21.256,-8.271,1.395],[16.06,23.131,-21.288,-13.473,1.24]],
 482:[[28.327,31.808,-21.331,-14.127,1.078],[31.75,36.141,-21.341,-10.472,1.219]],
 485:[[36.858,41.607,-21.393,-8.365,1.227],[41.384,44.32,-12.231,-8.428,.922],[41.384,44.156,-20.554,-16.389,.914]],
 483:[[45.249,48.117,-13.612,-9.805,1.025],[48.096,54.157,-22.428,-9.8,1.45]],
 484:[[54.528,60.426,-22.568,-10.007,1.486],[60.15,65.389,-22.638,-12.478,1.365]]
}
const linderos={486:[10.773,27.881],482:[28.285,36.335],485:[36.657,44.882],
 483:[45.11,54.142],484:[54.457,65.134]}
function techos(d,b,num,y){
 for(const [i,[x,t,v,k,h]] of cubiertas[num].entries()){
  const w=t-x,f=k-v,u=(x+t)*.5,z=(v+k)*.5
  b(u,6.024,z,w,.215,f,cal)
  d.tejado(u,y+6.135,z,w,h,f,i?0xc36842:teja)
  if(d.detalle){
   b(u,6.004,k,w,.11,.091,canto)
   if(w<f)d.viga(u,y+6.134+h,v+f*.331,u,y+6.134+h,k-f*.331,.058,0xe39564)
  }
 }
 if(num===486){
  b(19.677,7.127,-17.975,5.991,2.583,5.833,cal)
  for(const u of [18.463,20.891])b(u,7.76,-15.021,1.162,.806,.121,cielo)
  d.tejado(19.677,y+8.384,-17.975,6.558,.976,6.379,0xb7623e)
 }
}
function lado(d,b,e,an,s){
 const w=Math.min(3.092,an*.613)
 b(e,3.758,.473,w+.363,.239,1.012,cal)
 b(e,4.383,.899,w+.464,1.103,.177,nieve)
 b(e,4.966,.901,w+.515,.091,.202,cal)
 for(const i of [-1,1])b(e+i*(w+.31)*.5,4.421,.472,.154,1.284,1.035,cal)
 ventana(b,e,4.973,w,1.714,s?0x46585f:tinta,d.detalle)
 if(d.detalle)for(let i=0;i<5;i++){
  b(e+(i-2)*.231,4.401,1.001,.117,.526,.046,0xa7aaa1)
 }
}

function cara(d,q,i,puerta,mirador){
 const [x,z]=q.p[i],[u,v]=q.p[(i+1)%q.p.length]
 const w=hypot(u-x,v-z),a=atan2(z-v,u-x)
 const px=q.x+(x+u)/2,pz=q.z+(z+v)/2,y=cota(q.x,q.z)-cota(px,pz)
 d.orientar(px,pz,a)
 const b=(t,h,k,r,l,m,c)=>d.caja(t,y+h,k,r,l,m,0,c)
 b(0,5.907,.172,w-.023,.114,.446,0x9e593e)
 b(0,-.105,.043,w-.021,.816,.132,0xccc7bd)
 if(puerta){
  const h=.08-y
  b(0,h+1.189,.109,1.643,2.478,.24,0x79513c)
  b(0,h+1.188,.255,1.429,2.304,.081,0x613d31)
  b(0,h+2.583,.276,1.919,.156,.742,nieve)
  if(d.detalle){
   b(.502,h+1.238,.349,.047,.427,.067,0xa88e6c)
   for(let t=0;t<5;t++)b(0,h+.323+t*.427,.3,1.316,.04,.034,0x936449)
  }
  const n=w>7?2:0
  for(let j=0;j<n;j++)ventana(b,(j-.5)*w*.613,h+1.557,w*.194,1.303,cielo,d.detalle)
 }else ventana(b,0,1.713,Math.min(w*.54,2.419),1.346,tinta,d.detalle)
 if(mirador)lado(d,b,0,w,i%2)
 else{
  const huecos=Math.max(1,Math.floor(w/3.069))
  for(let j=0;j<huecos;j++){
   const t=w*((j+.5)/huecos-.5)
   ventana(b,t,4.793,Math.min(1.791,w*.614/huecos),1.412,tinta,d.detalle)
   if(d.detalle)b(t,5.598,.214,Math.min(2.073,w*.723/huecos),.114,.524,nieve)
  }
 }
 d.orientar()
}

function cerramiento(d,num){
 const [u,v]=linderos[num],w=v-u,z=-5.777,x=(u+v)*.5
 const tramos=Math.ceil(w/3.518),an=w/tramos
 for(let j=0;j<tramos;j++){
  const t=u+(j+.5)*an,h=fondo(t)
  const paso=j===Math.floor(tramos*.5)
  const base=paso?.093:.451
  if(!paso)d.caja(t,h+.083,z,an,.772,.252,0,gres)
  d.caja(t,h+1.872,z,an,.071,.068,0,tinta)
  d.caja(t,h+base,z,an,.065,.071,0,tinta)
  if(d.detalle)d.verja(t,h+(1.872+base)*.5,z,an-.217,1.872-base,.045,0,tinta)
  else d.caja(t,h+1.062,z,an-.166,1.431,.051,0,0x565951)
 }
 for(let j=0;j<=tramos;j++){
  const t=u+j*an,h=fondo(t)
  d.caja(t,h+.718,z,.241,2.367,.242,0,gres)
  d.caja(t,h+1.935,z,.289,.094,.289,0,nieve)
 }
 d.adoquin(x,-7.245,1.274,2.916,0xb59e82)
 for(const s of [-1,1]){
  const t=x+w*.312*s,y=fondo(t)
  d.mata(t,y+.018,-6.874,1.025+.21*s,s,0x54703c)
  d.mata(t+.613,y+.026,-6.717,.831,s,0x445e2f)
 }
}

const ojo=[-3629.49,34.819,-1029.592]
function mirador(q,x,z,objetivo,h,campo,encuadre){
 const [a,b]=objetivo
 const y=cota(-3619.9,-1016.9)+ojo[1]-cota(q.x,q.z)-h
 return {vista:'sunset',nombre:'Desde la terraza de la 100',
  origen:[-3619.9,-1016.9],ojo,rumbo:atan2(a-x,z-b),inclinacion:atan2(y,hypot(a-x,b-z)),campo,encuadre}
}
export function fila101(num,id,n,dir,alcance,q,calle,mira,alta,l,s){
 const largo=num===491,H=q.h
 const cuerpo={...q,h:largo?H:6.117,medianeras:largo?[0,6,7]:q.p.map((_,i)=>i)}
 const base=destinoPlanta(cuerpo,'villa-'+id,n,dir,foto,alcance,calle,mira,alta)
 base.alturaJuego=H
 base.edificio.h=H
 if(largo){
  base.perspectivas.push(mirador(q,ojo[0],ojo[2],sitio(24.28,-26.53),17.221,30,.243))
  base.perspectivas.push({vista:'parque',nombre:'Panorámica del parque desde Sunset 100',origen:[-3619.9,-1016.9],ojo,rumbo:-.162,inclinacion:.062,campo:53.892,encuadre:.6779})
  return torre(q,base,l,s)
 }
 const [u,v]=linderos[num],an=v-u
 const s0=an*.5+u
 const borde=[[u,-5.94],[v,-5.94],[v,-5.61],[u,-5.61]].flatMap(([x,z])=>sitio(x,z))
 if(num===483||num===486)base.perspectivas.push(mirador(q,ojo[0],ojo[2],sitio(s0,-11.42),5.789,30,.306))
 return {...base,solidos:[borde],altosSolidos:[1.977],alto:1.977,dibujar(d){
  base.dibujar(d)
  d.orientar(x0,z0,A)
  const y=cota(q.x,q.z)-cota(x0,z0)
  const b=(x,h,z,w,l,m,c)=>d.caja(x,y+h,z,w,l,m,0,c)
  techos(d,b,num,y)
  cerramiento(d,num)
  d.orientar()
  if(num===486)d.arbol(...sitio(16.346,-7.455),9.083,'palma')
  if(num===483)d.arbol(...sitio(46.696,-7.518),5.446)
  cara(d,q,q.frentePropio,true,num===482||num===485)
  if(num===486){
   cara(d,q,0,false,false)
   cara(d,q,2,false,false)
   cara(d,q,4,false,true)
  }
  if(num===484)cara(d,q,3,false,false)
 }}
}
