import {arbolesMarisol,reservaMarisol} from './villaMarisol.js'
import {arbolesIpanema,reservaIpanema} from './ipanema.js'
import {semaforos} from './transito.js'
import {andenesRotos,tramoRoto} from './andenesRotos.js'
import {drenajes} from './drenajes.js'
import {fisuras} from './fisuras.js'
import {senalesDano} from './pavimento.js'
import {tipoPalma,paraderos,rotulosParada} from './paraderos.js'
import {entradas} from './aceras.js'
import {ocupa} from './huellas.js'
// Mobiliario y vegetación del Caribe. Todo se construye localmente, en metros.
import * as T from '../three.module.min.js'
import {lugares,lotes} from './geografia.js'
const {PI,sin,cos,min,max,floor,hypot,abs}=Math
const vuelta=2*PI
function azar(sem){
 return ()=>((sem=Math.imul(sem,1664525)+1013904223|0)>>>0)/4294967296
}
import {cota,apoyarMalla} from './terreno.js'
function lienzo(w,h){
 const e=document.createElement('canvas');e.width=w;e.height=h
 return e.getContext('2d')
}
function textura(g){
 const m=new T.CanvasTexture(g.canvas);m.colorSpace=T.SRGBColorSpace;m.anisotropy=4
 return m
}
function trazo(g,x,y,u,v,c,t){
 g.strokeStyle=c;g.lineWidth=t;g.beginPath();g.moveTo(x,y);g.lineTo(u,v);g.stroke()
}
function disco(g,x,y,r,c){
 g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,vuelta);g.fill()
}

// Un único atlas transparente para los foliolos, las copas y la corteza.
function atlas(){
 const g=lienzo(1024,1024),r=azar(811)
 g.lineCap='round'
 for(const lado of [-1,1]){
  for(let i=0;i<59;i++){
   const t=(i+r()*.48)/60,x=64+912*t,y=222
   const l=(.55+.45*sin(PI*t))*(1-.76*t*t*t)*(.87+r()*.21)
   const punta=x+(92+94*t)*l,dy=lado*201*l
   const w=(10+r()*10)*(1-.49*t)
   const grad=g.createLinearGradient(x,y,punta,y+dy)
   grad.addColorStop(0,'#546235')
   grad.addColorStop(.34,r()<.5?'#799b48':'#9cbb56')
   grad.addColorStop(.77,r()<.5?'#a7c963':'#7d9c43')
   grad.addColorStop(1,r()<.22?'#cca75c':'#739548')
   g.fillStyle=grad;g.beginPath();g.moveTo(x-w*.5,y)
   g.quadraticCurveTo(x+21,y+dy*.70,punta,y+dy)
   g.quadraticCurveTo(x+38+w,y+dy*.72,x+w*.55,y);g.fill()
   g.strokeStyle='#f8ec9a65';g.lineWidth=1.45;g.beginPath();g.moveTo(x,y)
   g.quadraticCurveTo(x+30+w*.4,y+dy*.70,punta,y+dy);g.stroke()
  }
 }
 trazo(g,6,222,1006,222,'#969549',9);trazo(g,5,221,979,221,'#d5c270',3)
 // Follaje del roble y del almendro. La periferia tiene huecos para que pase el sol.
 const hojas=['#6b933d','#537f3d','#729f4a','#6a9a45','#98b34d','#adc061','#879e44']
 for(let i=0;i<120;i++){
  const a=i*2.4,d=Math.sqrt(r()),x=380+cos(a)*319*d,y=737+sin(a)*226*d
  if(d<.68)disco(g,x,y,34,'#355b37')
  for(let j=0;j<21;j++){
   const b=vuelta*r(),q=r()*39,X=x+cos(b)*q,Y=y+sin(b)*q*.7
   g.fillStyle=hojas[floor(r()*hojas.length)]
   g.beginPath();g.ellipse(X,Y,6+r()*9,4+r()*4,b,0,vuelta);g.fill()
   trazo(g,X,Y,X+cos(b)*10,Y+sin(b)*10,'#ced56988',1.2)
  }
 }
 // Palmera en la franja izquierda, corteza longitudinal en la derecha.
 // Los márgenes evitan que al reducir el atlas se mezclen las dos especies.
 g.fillStyle='#ac9071';g.fillRect(768,454,126,570)
 for(let i=0;i<58;i++){
  const y=455+i*9.72
  const c=['#81664e','#b7a78a','#c2a98c','#9e856e'][floor(r()*4)]
  g.fillStyle=c;g.fillRect(768,y,126,10)
  trazo(g,768,y,894,y+r()*4-2,'#594a3fc9',2.4)
  trazo(g,768,y+2,894,y+2,'#ebe1ce77',1.3)
  for(let j=0;j<12;j++){
   const x=768+125*r()
   trazo(g,x,y+r()*6,x+r()*4,y+9,'#5646365c',r()*1.9)
  }
 }
 g.fillStyle='#9b8d76';g.fillRect(896,454,128,570)
 const veta=azar(4419)
 for(let k=0;k<400;k++){
  const x=904+115*veta(),Y=454+617*veta(),largo=12+87*veta()
  let u=x,y=Y
  for(let j=1;j<=7;j++){
   const X=x+sin(j*.52+Y)*1.6+(veta()-.5)*2.4,H=Y-j*largo/7
   if(H>456){
    trazo(g,u,y,X,H,k%3?'#46382e60':'#fce8c054',.6+veta()*1.8)
    if(k%5===0)trazo(g,u+1.1,y,X+1.3,H,'#f0debb66',1.1)
   }
   u=X;y=H
  }
 }
 for(let i=0;i<650;i++)disco(g,904+116*veta(),463+558*veta(),.27+veta()*1.29,i%4?'#4339315a':'#c5d5ac87')
 return textura(g)
}

const colores=new Map()
function tinte(c){
 if(!colores.has(c))colores.set(c,new T.Color(c))
 return colores.get(c)
}
// Constructor de mallas por celda. Las franjas y los tubos comparten índices.
function lote(){
 const xyz=[],rgb=[],uv=[],viento=[],indices=[]
 function punto(x,y,z,c,u=0,v=0,f=0){
  xyz.push(x,y,z)
  const t=tinte(c);rgb.push(t.r,t.g,t.b);uv.push(u,v);viento.push(f)
  return xyz.length/3-1
 }
 function cara(a,b,c,d){indices.push(a,b,c,a,c,d)}
 function cuadro(a,b,c,d,color,u=0,v=0,U=1,V=1){
  const i=punto(...a,color,u,v);punto(...b,color,U,v);punto(...c,color,U,V);punto(...d,color,u,V)
  cara(i,i+1,i+2,i+3)
 }
 function barra(x,y,z,X,Y,Z,r,R,c,n=6){
  const a=X-x,b=Y-y,d=Z-z,L=hypot(a,b,d),l=hypot(a,d)
  if(L<.0001)return
  const ux=l?d/l:1,uz=l?-a/l:0,vx=b*uz/L,vy=(d*ux-a*uz)/L,vz=-b*ux/L
  let previo
  for(let j=0;j<=n;j++){
   const ca=cos(j*vuelta/n),sa=sin(j*vuelta/n)
   const dx=ca*ux+sa*vx,dy=sa*vy,dz=ca*uz+sa*vz
   const i=punto(x+dx*r,y+dy*r,z+dz*r,c)
   punto(X+dx*R,Y+dy*R,Z+dz*R,c)
   if(j)cara(previo,i,i+1,previo+1)
   previo=i
  }
 }
 function caja(x,y,z,w,h,d,c,dx=1,dz=0){
  const wx=dx*w*.5,wz=dz*w*.5,vx=-dz*d*.5,vz=dx*d*.5
  const a=[x-wx+vx,y,z-wz+vz],b=[x+wx+vx,y,z+wz+vz],e=[x+wx-vx,y,z+wz-vz],f=[x-wx-vx,y,z-wz-vz]
  const A=[a[0],y+h,a[2]],B=[b[0],y+h,b[2]],E=[e[0],y+h,e[2]],F=[f[0],y+h,f[2]]
  cuadro(a,b,B,A,c);cuadro(b,e,E,B,c);cuadro(e,f,F,E,c);cuadro(f,a,A,F,c)
  cuadro(A,B,E,F,c);cuadro(f,e,b,a,c)
 }
 function terminar(hojas=false){
  if(!indices.length)return null
  const m=new T.BufferGeometry()
  m.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
  m.setAttribute('color',new T.Uint8BufferAttribute(rgb.map(v=>Math.round(v*255)),3,true))
  m.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  if(hojas)m.setAttribute('brisa',new T.Float32BufferAttribute(viento,1))
  m.setIndex(indices);m.computeVertexNormals();m.computeBoundingSphere()
  return m
 }
 return {cuadro,caja,punto,cara,barra,terminar}
}

function palma(){
 const m=lote(),r=azar(202),lados=9
 const etapas=[[0,.31],[.35,.244],[1,.197],[3,.174],[5,.173],[6,.19],[6.45,.225],[6.8,.19],[7.3,.145]]
 for(let i=0;i<etapas.length;i++){
  const [h,radio]=etapas[i],t=h/7.3
  for(let j=0;j<=lados;j++){
   const a=vuelta*j/lados
   const p=m.punto(cos(a)*radio+t*t*.64,h,sin(a)*radio,t>.87?0x96b25b:t<.05?0x8b7162:0xf6f2eb,.757+j/lados*.106,.01+t*.535,t*t*.16)
   if(i&&j)m.cara(p-lados-2,p-1,p,p-lados-1)
  }
 }
 // Nervio y dos limbos plegados. Cada fronda describe un arco distinto.
 for(let j=0;j<18;j++){
  const a=j*2.39996+r()*.18,dx=cos(a),dz=sin(a),nivel=j/17
  const largo=(3.65+r()*.95)*(1-.49*nivel**4)
  const alto=-2.05+4.84*nivel+r()*.51
  const curva=3.7+r()*2.85
  const giro=r()-.5,ancho=.83+r()*.2
  const c=j<2?0xc39452:j<6?0x9bb37a:j<12?0xdbe9a8:0xfff4b4
  for(let i=0;i<=7;i++){
   const t=i/7, avance=largo*(t*1.37-.37*t*t)
   const Y=7.11+.17*nivel+alto*t+curva*t*(1-t)
   const X=.64+dx*avance-dz*giro*t*t,Z=dz*avance+dx*giro*t*t
   for(let k=-1;k<=1;k++){
    const huella=k*ancho,quiebre=abs(k)*(.36+.21*sin(t*PI))+giro*k*t*.32
    const p=m.punto(X-dz*huella,Y-quiebre,Z+dx*huella,c,.004+t*.990,1-(222+k*216)/1024,.15+.88*t*t)
    if(i&&k>-1)m.cara(p-4,p-1,p,p-3)
   }
  }
 }
 return m.terminar(true)
}

function arbol(){
 const m=lote(),r=azar(7736)
 // Los anillos son perpendiculares a la rama. El ensanche de la base y
 // los dos quiebres del tronco ya no dependen de planos de follaje.
 function rama(tramos,lados=6){
  const [x,,z]=tramos[0],[X,,Z]=tramos[tramos.length-1],a=Math.atan2(Z-z,X-x)
  const dx=cos(a),dz=sin(a)
  for(let i=0;i<tramos.length;i++){
   const [u,h,v,R,t,c]=tramos[i],p=tramos[max(0,i-1)],q=tramos[min(tramos.length-1,i+1)]
   const l=hypot(q[0]-p[0],q[2]-p[2]),b=q[1]-p[1],L=hypot(l,b)
   for(let k=0;k<=lados;k++){
    const f=k*vuelta/lados,r=R*(1+.095*cos(f*3+t*1.1)+.063*sin(5*f))
    const along=cos(f)*r,side=sin(f)*r
    const j=m.punto(u+dx*b/L*along-dz*side,h-l/L*along,v+dz*b/L*along+dx*side,c,
     .885+k/lados*.107,.011+t*.526)
    if(k&&i)m.cara(j-lados-2,j-1,j,j-lados-1)
   }
  }
 }
 rama([[0,-.15,0,.426,0,0x908678],[-.02,.44,.03,.278,.193,0xd8c8ac],
  [.047,1.37,-.028,.251,.519,0xf7edd8],[.153,2.014,.019,.212,.76,0xe2d6c1],[.16,2.65,0,.126,1,0xccb998]],9)
 for(let i=0;i<8;i++){
  const a=i*2.39996,R=(i===7?.18:1.8+r()*.52),x=cos(a)*R,z=sin(a)*R,y=4.1+i*.27
  const pie=1.38+r()*.841,curva=.146*cos(3.17*i)
  rama([[.119,pie,0,.157,0,0xdbcfbf],
   [.078+x*.32+curva,pie+(y-pie)*.48,.25*z-curva,.107,.41,0xf9ebd3],
   [x*.66,y-.765,.74*z+curva,.082,.73,0xe2daca],
   [x,y,z,.036,1,0xbeb998]],5)
  // Almendro de copa ancha con varios estratos.
  for(let k=0;k<5;k++){
   const b=a+k*PI/4,ca=cos(b),sa=sin(b),W=1.72+r()*.84,H=1.46+r()*.61
   const c=i<3?0xb0c799:i===7?0xfff6bf:0xe9f1bd
   const inclinacion=k===4?.15:.79+.27*cos(1.75*i+.93*k)
   for(let q=-1;q<=1;q+=2)for(let p=-1;p<=1;p+=2){
    const j=m.punto(x+ca*W*p-sa*H*cos(inclinacion)*q,y+sin(inclinacion)*H*q+.27*sin(b*3.1)*p,z+sa*W*p+ca*H*cos(inclinacion)*q,c,
      p===-1?.004:.735,q===-1?.009:.55,q===1?.5:.11)
    if(p===1&&q===1)m.cara(j-3,j-2,j,j-1)
   }
  }
 }
 return m.terminar(true)
}

function vivero(){
 const m=lote(),r=azar(945)
 m.caja(0,.05,0,3.42,.29,.97,0xb9ada0)
 m.caja(0,.33,0,3.52,.11,1.05,0xe8dbbf)
 m.caja(0,.445,0,3.30,.013,.86,0x523b2c)
 for(let i=0;i<51;i++){
  const x=(r()-.5)*3.21,z=(r()-.5)*.79,a=r()*vuelta,h=.13+r()*.47
  const c=[0x689438,0x609347,0x93ae3e,0xa2bb50,0x5b8434][i%5]
  const b=m.punto(x,.44,z,0x40542f)
  m.punto(x+.14*cos(a),.53+h*.6,z+.14*sin(a),c)
  m.punto(x+.31*sin(a),.58+h,z+.31*cos(a),c)
  m.punto(x-.15*cos(a),.54+h*.6,z-.15*sin(a),c)
  m.cara(b,b+1,b+2,b+3)
  if(i%3===0)m.caja(x,.53+h,z,.125,.095,.147,[0xd7344a,0xffb619,0xed6545][i%7%3])
 }
 return m.terminar()
}

function carteles(){
 const g=lienzo(1024,512)
 function texto(t,x,y,w,h,c='#fff'){
  g.fillStyle=c;g.textAlign='center';g.textBaseline='middle';g.font='bold '+h+'px Arial,sans-serif'
  g.fillText(t,x,y,w)
 }
 for(let i=0;i<3;i++){
  const x=i*256+128
  disco(g,x,128,124,'#c3392e');disco(g,x,128,103,'#faf8ed');texto(['30','50','60'][i],x,135,164,132,'#262727')
 }
 for(const [radio,c] of [[125,'#f9f8ee'],[118,'#c43126']]){
  g.fillStyle=c;g.beginPath()
  for(let i=0;i<8;i++)g.lineTo(896+radio*cos((i+.5)*PI/4),128+radio*sin((i+.5)*PI/4))
  g.fill()
 }
 texto('PARE',896,129,185,71)
 g.fillStyle='#f2f2e1';g.fillRect(0,256,1024,256)
 g.fillStyle='#1c6750';g.fillRect(6,262,500,244);g.fillRect(518,262,500,244)
 texto('Vía 40',232,325,370,68);texto('Las Flores',232,435,366,64)
 texto('Gran Malecón',747,324,407,59);texto('Centro',747,434,355,65)
 for(const x of [451,963]){
  for(const y of [324,435]){
   trazo(g,x-26,y,x+20,y,'white',9);trazo(g,x,y-21,x+21,y,'white',9);trazo(g,x,y+21,x+21,y,'white',9)
  }
 }
 return textura(g)
}

// Índice de obstáculos en subceldas de 16 m. Solo se consulta al construir una celda.
export function limites(red,i,j,lista,calles){
 const X=i*256,Z=j*256,cuadros=Array.from({length:256},()=>[])
 const colocar=(x,z,u,v,o)=>{
  const a=max(0,floor((x-X)/16)),b=min(15,floor((u-X)/16))
  const c=max(0,floor((z-Z)/16)),d=min(15,floor((v-Z)/16))
  for(let f=a;f<=b;f++)for(let g=c;g<=d;g++)cuadros[f*16+g].push(o)
 }
 for(const s of calles){
  const h=s.an*.5+3.2
  colocar(min(s.a.x,s.b.x)-h,min(s.a.z,s.b.z)-h,max(s.a.x,s.b.x)+h,max(s.a.z,s.b.z)+h,s)
 }
 function edificios(ed){
  for(const b of ed){
   const c=cos(b.a),s=sin(b.a),u=(abs(c)*b.w+abs(s)*b.d)*.5+3.2,v=(abs(s)*b.w+abs(c)*b.d)*.5+3.2
   if(b.x+u<X||b.x-u>X+256||b.z+v<Z||b.z-v>Z+256)continue
   colocar(b.x-u,b.z-v,b.x+u,b.z+v,{x:b.x,z:b.z,w:b.w*.5,d:b.d*.5,c,s,huella:b.huella})
  }
 }
 edificios(lista)
 if(red.manzanas)for(let nx=i-1;nx<=i+1;nx++)for(let nz=j-1;nz<=j+1;nz++){
  if(nx===i&&nz===j)continue
  edificios(lotes(red.manzanas.get(nx*1000+nz)))
 }
 const hitos=lugares.filter(q=>q[5]&&q[2]>X-150&&q[2]<X+406&&q[3]>Z-150&&q[3]<Z+406)
 function libre(x,z,r,propia=null,soloCalle=false){
  if(!(x>=X && x<X+256 && z>=Z && z<Z+256))return false
  const q=cuadros[floor((x-X)/16)*16+floor((z-Z)/16)]
  for(const s of q){
   if(s===propia)continue
   if(s.l){
    const u=x-s.a.x,v=z-s.a.z,t=max(0,min(s.l,u*s.dx+v*s.dz)),a=u-t*s.dx,b=v-t*s.dz
    if(a*a+b*b<(s.an*.5+r)**2)return false
   }else if(!soloCalle){
    const u=x-s.x,v=z-s.z
    if(s.huella?ocupa(s.huella,x,z,r):abs(u*s.c-v*s.s)<s.w+r && abs(u*s.s+v*s.c)<s.d+r)return false
   }
  }
  if(soloCalle)return true
  // Las huellas de los modelos propios no aparecen en los lotes genéricos.
  // Respetamos el vuelo de las copas y las tres escaleras del Caimán.
  if(abs(x-438.3)<65&&abs(z+2550.1)<55){
   const a=(x-438.3)*.8021+(z+2550.1)*.5972,b=-(x-438.3)*.5972+(z+2550.1)*.8021
   if(abs(a)<59+r&&abs(b+1.4)<15+r)return false
  }
  if(abs(x-13.225)<28&&abs(z-121.15)<26)return false
  if(red.recinto?.(x,z))return false
  for(const h of hitos)if((x-h[2])**2+(z-h[3])**2<(h[5]+r+2)**2)return false
  return !red.agua(x,z)
 }
 return libre
}

function mancha(){
 const g=lienzo(128,128),grad=g.createRadialGradient(64,64,1,64,64,63)
 for(const [t,a] of [[0,1],[.24,.66],[.59,.23],[1,0]])grad.addColorStop(t,'rgba(255,255,255,'+a+')')
 g.fillStyle=grad;g.fillRect(0,0,128,128)
 return textura(g)
}

export function mobiliario(red){
 const tiempo={value:0}
 let placaBus
 const hojas=new T.MeshLambertMaterial({map:atlas(),vertexColors:true,side:T.DoubleSide,alphaTest:.36})
 hojas.onBeforeCompile=s=>{
  s.uniforms.brisaTiempo=tiempo
  s.vertexShader='attribute float brisa; uniform float brisaTiempo;\n'+s.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   float fase=brisaTiempo*1.43+instanceMatrix[3].x*.27+instanceMatrix[3].z*.072;
   float rafaga=sin(fase+position.x*.45)+.34*sin(fase*2.88+position.z*1.63);
   transformed.x+=brisa*.129*rafaga;
   transformed.z+=brisa*.088*cos(fase*.69+position.x*.9);
   transformed.y+=brisa*brisa*.166*rafaga;
  `)
 }
 // El dorso de una señal es metálico. Conservar el recorte de la
 // silueta del disco sin invertir los números del límite de velocidad.
 const panel=new T.MeshLambertMaterial({map:carteles(),side:T.DoubleSide,alphaTest:.47})
 panel.customProgramCacheKey=()=>'panel-vial-dorso'
 panel.onBeforeCompile=s=>{
  s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>', `
   #include <map_fragment>
   if(!gl_FrontFacing)diffuseColor.rgb=vec3(.349,.372,.381);
  `)
 }
 const materiales={
  piedra:new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}),
  panel,
  sombra:new T.MeshBasicMaterial({map:mancha(),color:0x201a13,transparent:true,opacity:.41,depthWrite:false}),
  halo:new T.MeshBasicMaterial({color:0xffc56c,transparent:true,map:mancha(),opacity:0,blending:T.AdditiveBlending,depthWrite:false}),
  led:new T.MeshBasicMaterial({color:0xfff8db}),
  semaforo:new T.MeshBasicMaterial({vertexColors:true})
 }
 const ciclo={value:0}
 materiales.semaforo.onBeforeCompile=s=>{
  s.uniforms.ciclo=ciclo
  s.fragmentShader='uniform float ciclo;\n'+s.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   float fase=mod(ciclo+(vColor.b>.5?13.:0.),26.);
   vec3 tono=vColor.r>.9?(vColor.g>.4?vec3(1.,.59,.02):vec3(1.,.045,.017)):vec3(.035,1.,.27);
   bool activo=fase<11.?vColor.r<.9:(fase<13.?vColor.r>.9&&vColor.g>.4:vColor.r>.9&&vColor.g<.4);
   diffuseColor.rgb=tono*(activo?1.6:.083);
   if(vColor.r>.12 && vColor.r<.38)diffuseColor.rgb=vec3(1.,.5,.018)*(fract(ciclo)<.47?1.65:.05);
  `)
 }
 const especies={palma:palma(),arbol:arbol(),jardin:vivero()}
 const plano=new T.PlaneGeometry(1,1).rotateX(-PI/2)
 const matriz=new T.Matrix4(),escala=new T.Vector3(),color=new T.Color()
 function iluminar(noche){
  materiales.led.color.setRGB(.66+noche*1.5,.65+noche*1.18,.56+noche*.57)
  materiales.halo.opacity=.37*noche
  materiales.sombra.opacity=.39-noche*.17
 }
 function actualizar(segundos,noche){
  tiempo.value=segundos;ciclo.value=segundos%26
  materiales.halo.opacity=noche*.37
 }
 function crear(i,j,lista=[],vegetacion=[]){
  const grupo=new T.Group(),k=i*1000+j,X=i*256,Z=j*256
  grupo.name='Mobiliario y vegetación'
  const calles=red.calles.get(k)||[],puntos=red.uniones.get(k)||[]
  const libre=limites(red,i,j,lista,calles)
  const m=lote(),placas=lote(),lamparas=lote(),senales=lote()
  entradas(m,lista,red)
  senalesDano(m,i,j)
  andenesRotos(m,i,j)
  drenajes(m,i,j)
  fisuras(m,i,j)
  const inst={palma:[],arbol:[],jardin:[],sombra:[],halo:[]},usados=[]
  const r=azar(k^89437)
  function colocar(tipo,x,y,z,w,h,d,a=0,c=0xffffff){
   inst[tipo].push([x,y,z,w,h,d,a,c])
  }
  function sombra(x,z,a,b=a,y=.025,ang=0){colocar('sombra',x,y,z,a,1,b,ang)}
  if(j===-4&&(i===-14||i===-15))for(const [x,z,w,h,palma] of [...arbolesMarisol,...arbolesIpanema]){
   if(x<X||x>=X+256||z<Z||z>=Z+256)continue
   colocar(palma?'palma':'arbol',x,0,z,w,h,w,x*1.78)
   sombra(x,z,4.36*w,4.06*w,.112)
   usados.push([x,z,1.61*w])
  }
  function reservar(x,z,radio,margen=.54){
   if(j===-4&&(i===-14||i===-15)&&(reservaMarisol(x,z)||reservaIpanema(x,z)))return false
   if(!libre(x,z,margen))return false
   for(const p of usados)if((x-p[0])**2+(z-p[1])**2<(radio+p[2])**2)return false
   usados.push([x,z,radio]);return true
  }
  function plantar(x,z,palmera,alto=1,anden=false){
   // Dejar despejadas las tomas y las líneas de árboles diseñadas a mano.
   if(red.despejarNorte?.(k,x,z))return
   // Portería vehicular y peatonal de Firenze.
   if(x> -3870&&x< -3858&&z>86&&z<94)return
   if(inst.palma.length+inst.arbol.length>=90)return
   // Paso peatonal frente a la escalera del Banco de la República.
   if(x>1617&&x<1668&&z>1408&&z<1431)return
   // Mantén despejado el eje de la entrada al Hotel El Prado.
   if(abs(x-8)<6&&z>170&&z<205)return
   // En la cuadra de Barahona hay jardineras bajas bajo los balcones.
   if(abs(x+486.6)<14&&abs(z-357.15)<15&&abs((z-357.15)*.866-(x+486.6)*.50-3)<3)return
   // Acceso de Miramar desde la glorieta de la Transversal 44.
   if(x> -3829&&x< -3795&&z> -348+(x+3796)*1.38&&z< -338+(x+3796)*.23)return
   // Franjas de acceso de la 51B y la 53. Dejamos las palmas laterales.
   if(x< -2391&&x> -2459&&abs(z+904)<10)return
   if(z> -1656&&z< -1571&&abs(x+3002-(z+1642)*.38)<10)return
   if(x>2405&&x<2486&&abs(z-2196-(x-2409)*.21)<9)return
   // En el acceso a la glorieta dejamos libre la visual de la escultura.
   if(z< -3559&&z> -3668&&abs(x-(-3457.7+(-3560.5-z)*.213))<5.4)return
   if(!reservar(x,z,palmera?2.86:3.27,palmera?.66:1))return
   const ancho=.81+r()*.33,h=alto*(.85+r()*.35),a=vuelta*r()
   const nivel=anden?.094:.019
   colocar(palmera?'palma':'arbol',x,0,z,ancho,h,ancho,a,r()<.45?0xf1f4db:0xffffff)
   sombra(x,z,2.74*ancho,2.74*ancho,nivel+.015)
   sombra(x,z,palmera?6.4:9,palmera?4.6:7,nivel,a)
   if(anden){
    m.caja(x,.082,z,1.147,.032,1.147,0x97866a)
    m.caja(x,.111,z,.947,.012,.947,0x594c33)
    sombra(x,z,1.5,1.5,.131)
   }
  }
  if(i===6&&j===5){
   plantar(1604,1428,true,.75,true)
   plantar(1610.3,1426.5,true,.84,true)
  }
  // Palmas de la acera de Parque Alegra. Se omiten donde hay una calzada o una entrada.
  if(i===6||i===7)if(j===23||j===24)for(const u of [12,29,58,72,110,128,151,170,188]){
   const x=1760.2+.2904*u-.9569*6.5,z=6030.7+.9569*u+.2904*6.5
   if(x>=X&&x<X+256&&z>=Z&&z<Z+256)plantar(x,z,true,.94,true)
  }
  function jardin(x,z,dx,dz){
   if(!reservar(x,z,1.82,.76))return
   if(!libre(x+dx*1.63,z+dz*1.63,.53)||!libre(x-dx*1.63,z-dz*1.63,.53)){
    usados.pop();return
   }
   colocar('jardin',x,0,z,1,1,1,Math.atan2(-dz,dx))
   sombra(x,z,4.74,2.2,.111,Math.atan2(-dz,dx))
  }
  function farol(x,z,ux,uz,grande){
   if(red.despejarNorte?.(k,x,z))return
   // El poste decorativo de la esquina de la 50 quedaba en mitad del frente de Checho.
   if(x>1191&&x<1217&&z>991&&z<1026)return
   if(!reservar(x,z,1.12,.4))return
   const h=grande?8.2:5.45,l=grande?2.48:1.31
   m.caja(x,.07,z,.39,.24,.39,0x837e70)
   m.barra(x,.31,z,x,h,z,.124,.061,0x707b80,7)
   m.barra(x,.23,z,x,1.26,z,.151,.132,0x454e52)
   m.barra(x,h-.54,z,x+ux*l*.48,h+.11,z+uz*l*.48,.074,.065,0x667277)
   m.barra(x+ux*l*.48,h+.11,z+uz*l*.48,x+ux*l,h+.22,z+uz*l,.065,.053,0x667277)
   const xx=x+ux*l,zz=z+uz*l
   m.caja(xx,h+.145,zz,.91,.145,.35,0x38484f,ux,uz)
   lamparas.caja(xx,h+.106,zz,.77,.041,.293,0xffffff,ux,uz)
   sombra(x,z,1.13,1.13,.114)
   colocar('halo',x+ux*l*1.32,.13,z+uz*l*1.32,13,1,15)
  }
  function cartel(x,z,dx,dz,tipo){
   if(!reservar(x,z,1.21,.51))return
   const destino=tipo>=4,w=destino?3.6:.87,h=destino?1.8:.87,y=destino?2.45:2.07
   const ax=-dz,az=dx
   for(const sign of destino?[-1,1]:[0]){
    m.barra(x+ax*sign*1.28,.07,z+az*sign*1.28,x+ax*sign*1.28,y+h*.89,z+az*sign*1.28,.061,.054,0x9b9f9d)
   }
   const U=destino?(tipo-4)/2:tipo/4,V=destino?0:.5
   const L=x-ax*w*.5-dx*.082,R=x+ax*w*.5-dx*.082,A=z-az*w*.5-dz*.082,B=z+az*w*.5-dz*.082
   placas.cuadro([L,y,A],[R,y,B],[R,y+h,B],[L,y+h,A],0xffffff,U+.002,V+.003,U+(destino?.5:.25)-.002,V+.497)
   sombra(x,z,1.62,1.23,.104)
  }
  // Aceras de losetas y bordillos. Dejar pasos libres en las intersecciones.
  function anden(s,lado){
   const {a,dx,dz,l}=s,ux=-dz*lado,uz=dx*lado,an=s.an*.5
   const ini=max(0,(X-a.x)*dx+(Z-a.z)*dz+min(0,dx*256)+min(0,dz*256)-6)
   const fin=min(l,ini+384)
   const n=max(1,Math.ceil(l/3.14)),paso=l/n
   for(let b=max(0,floor(ini/paso));b<min(n,Math.ceil(fin/paso));b++){
    const t=paso*(b+.5),x=a.x+dx*t+ux*(an+1.39),z=a.z+dz*t+uz*(an+1.39)
    if(!libre(x,z,1.05,s,true)||tramoRoto(s.id,lado,b))continue
    const w=paso-.025,d=2.21
    const C=[0xcac1b4,0xccc5b8,0xd5cbbd,0xd2c6b6][(s.id+b)&3]
    const x0=x-dx*w*.5,z0=z-dz*w*.5,x1=x+dx*w*.5,z1=z+dz*w*.5
    const A=[x0-ux*d*.5,.078,z0-uz*d*.5],B=[x1-ux*d*.5,.078,z1-uz*d*.5]
    const E=[x1+ux*d*.5,.078,z1+uz*d*.5],F=[x0+ux*d*.5,.078,z0+uz*d*.5]
    if(lado>0)m.cuadro(A,F,E,B,C);else m.cuadro(A,B,E,F,C)
    const color=s.clase===4&&(s.flags&4)?(b%2?0xe4b73e:0x404245):0xe4dfce
    m.cuadro(A,B,[B[0],0,B[2]],[A[0],0,A[2]],color)
    m.cuadro(A,B,[B[0]+ux*.22,.082,B[2]+uz*.22],[A[0]+ux*.22,.082,A[2]+uz*.22],color)
   }
  }
  for(const [x,z,h,esPalma,suelo] of vegetacion){
   const escala=h/(esPalma?8.7:9.2)
   colocar(esPalma?'palma':'arbol',x,suelo-cota(x,z)-.16,z,escala,escala,escala,x*1.71)
   sombra(x,z,4.9*escala,3.7*escala,.104,z)
   usados.push([x,z,1.37*escala])
  }
  // Jardín de la calle 99 y palmas junto a la entrada de Buenavista.
  for(const [x,z,h] of red.palmasNorte||[])if(x>=X&&x<X+256&&z>=Z&&z<Z+256){
   colocar('palma',x,0,z,.83,h,.83,x*3.46)
   sombra(x,z,3.6,2.63,.117,x)
   usados.push([x,z,2.5])
  }
  // La Circunvalar llega en curva, no en línea recta. Enmarcar la vista del taxi.
  if(abs(X+3435)<520&&abs(Z+3668)<520){
   // Reservar primero el aviso y despejar los postes y la línea de lectura.
   cartel(-3446.58,-3573.16,.50,-.8660254,4)
   for(const s of calles){
    if(s.nombre!=='Avenida Circunvalar'||s.a.z< -3617||s.a.z> -3450||s.dz>=0||s.a.x< -3503)continue
    const t=s.l*.48,x=s.a.x+s.dx*t,z=s.a.z+s.dz*t
    for(const lado of [-1,1]){
     const ux=-s.dz*lado,uz=s.dx*lado
     plantar(x+ux*6.79,z+uz*6.79,true,1.24,true)
     jardin(x+ux*6.61+s.dx*5.75,z+uz*6.61+s.dz*5.75,s.dx,s.dz)
    }
   }
   for(let n=0;n<48;n++){
    const a=vuelta*n/48,dx=cos(a),dz=sin(a)
    const x=-3434.7+dx*36.5,z=-3668.2+dz*36.5
    if(n%2===0)jardin(x,z,-dz,dx)
    else if(dz<.1||dx>.55||dx<-.78)plantar(x,z,true,.92)
   }
  }
  // Emplazamientos registrados de semáforos y árboles.
  semaforos(k,red,libre,reservar,m,senales,sombra)
  const placasBus=lote()
  paraderos(k,red,libre,reservar,m,placasBus,sombra)
  for(const [tipo,x,z] of puntos)if(tipo==='arbol')plantar(x,z,tipoPalma(x,z,r()<.62),1)
  for(const s of calles){
   if((s.privado||s.interno||s.peatonal)&&!s.soloBus||s.clase<2||s.clase>4||s.flags&2||s.l<2)continue
   const {a,dx,dz,l}=s,principal=s.clase>=3
   const glorieta=s.flags&4
   if(l>2.75){anden(s,1);anden(s,-1)}
   const paso=principal?29:43
   const n=Math.ceil(l/paso),azarVia=azar(Math.imul(s.id,1472531))
   for(let q=0;q<n;q++){
    const t=(q+.5)*l/n
    const lado=(q+s.id)%2?1:-1,ux=-dz*lado,uz=dx*lado
    const x=a.x+dx*t,z=a.z+dz*t
    if(x<X-18||x>X+274||z<Z-18||z>Z+274)continue
    const b=s.an*.5
    if(azarVia()<=min(1,l/(n*paso)*1.17))farol(x+ux*(b+1.07),z+uz*(b+1.07),-ux,-uz,principal)
    if(glorieta)continue
    if(azarVia()<min(1,l/(n*24))){
     plantar(x-ux*(b+1.72),z-uz*(b+1.72),principal?azarVia()<.78:azarVia()<.36,principal?1.06:.89,true)
    }
    if(principal&&azarVia()<.48){
     const f=min(8.6,t*.75)
     jardin(x+ux*(b+1.35)-dx*f,z+uz*(b+1.35)-dz*f,dx,dz)
    }
    if(principal&&l>39&&azarVia()<.26)cartel(x-dz*(b+1.29)+dx*8,z+dx*(b+1.29)+dz*8,dx,dz,s.clase===4?2:1)
   }
   if(s.clase===2&&s.l>15&&s.b.salidas.some(e=>e.clase>2&&e.clase<5)&&s.id%3===0){
    cartel(s.b.x-dx*8.5-dz*(s.an*.5+1.13),s.b.z-dz*8.5+dx*(s.an*.5+1.13),dx,dz,3)
   }
  }
  // En los parques se respeta el contorno del polígono y se dejan libres las canchas.
  for(const {t,p,u,v,U,V} of red.areas.get(k)||[]){
   if(t!==2)continue
   const x0=max(X,u),z0=max(Z,v),w=min(X+256,U)-x0,d=min(Z+256,V)-z0
   for(let n=0;n<min(w*d/110,65);n++){
    const x=x0+r()*w,z=z0+r()*d
    let dentro=false
    for(let a=0,b=p.length-2;a<p.length;b=a,a+=2)
     if((p[a+1]>z)!==(p[b+1]>z)&&x<(p[b]-p[a])*(z-p[a+1])/(p[b+1]-p[a+1])+p[a])dentro=!dentro
    // Conservar libre el paso y la tarima de la plaza frente al Museo del Caribe.
    // Este filtro solo rige para la vegetación generada sin ubicación documentada.
    if(x>2360&&x<2410&&z>1497&&z<1545){
     const u=(x-2358.7)*.18304-(z-1515.9)*.9831,v=(x-2358.7)*.9831+(z-1515.9)*.18304
     if(u> -17&&u<16.5&&v>7&&v<45)continue
    }
    if(dentro&&!red.sectores?.en(x,z,true)?.propio)plantar(x,z,r()<.32,.95)
   }
  }
  function agregar(geo,mat,nombre,sombra=true){
   if(!geo)return
   const mesh=new T.Mesh(apoyarMalla(geo),mat)
   mesh.name=nombre;mesh.castShadow=sombra;mesh.receiveShadow=sombra;grupo.add(mesh)
  }
  agregar(m.terminar(),materiales.piedra,'Andenes y postes')
  const geoBus=placasBus.terminar()
  if(geoBus){
   placaBus??=new T.MeshLambertMaterial({map:textura(rotulosParada(lienzo(1,1))),side:T.DoubleSide})
   agregar(geoBus,placaBus,'Paraderos · nombres y referencias',false)
  }
  agregar(placas.terminar(),materiales.panel,'Señales')
  agregar(lamparas.terminar(),materiales.led,'Luminarias',false)
  agregar(senales.terminar(),materiales.semaforo,'Semáforos',false)
  for(const [tipo,lista] of Object.entries(inst)){
   if(!lista.length)continue
   const mat=tipo==='jardin'?materiales.piedra:materiales[tipo]||hojas
   const malla=new T.InstancedMesh(especies[tipo]||plano,mat,lista.length)
   malla.name=tipo;malla.userData.compartida=true
   malla.castShadow=malla.receiveShadow=!!especies[tipo]
   lista.forEach(([x,y,z,w,h,d,a,c],n)=>{
    matriz.makeRotationY(a).scale(escala.set(w,h,d)).setPosition(x,y+cota(x,z),z)
    malla.setMatrixAt(n,matriz);if(mat===hojas)malla.setColorAt(n,color.setHex(c))
   })
   grupo.add(malla)
  }
  return grupo
 }
 return {crear,iluminar,actualizar}
}
