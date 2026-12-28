import {cota} from './terreno.js'
import {ocupa} from './huellas.js'
// Decoración temporal de la Vía 40. Cada pórtico usa coordenadas de la
// calzada de avance. Sus piezas se agrupan por material al construirlo.
import {celdas,lotes} from './geografia.js'

const {sin,cos,min,max,abs,hypot,PI}=Math
const mango=0xffbf14,coral=0xff4534,rosa=0xff2876,violeta=0x802bac,mar=0x00c5c2
const tinta=0x241337,perla=0xfff1d0,verde=0x40d45d,morado=0x552577
const fiesta=[mango,rosa,mar,coral,verde,violeta,perla]
const telas=['#ffbd16','#ff3665','#27e3d0','#ff6d3b','#d5f451','#a05afe']
const oscura='#251136'

function imprimir(T,n){
 const c=typeof document!=='undefined'?document.createElement('canvas'):
  typeof OffscreenCanvas!=='undefined'?new OffscreenCanvas(2048,2048):null
 if(!c)return null
 c.width=2048;c.height=2048
 const g=c.getContext('2d')
 if(!g)return null
 // Las máscaras se trazan en el atlas, sin imágenes ni tipografías externas.
 function ovalo(x,y,rx,ry,color,a=0){
  g.fillStyle=color;g.beginPath();g.ellipse(x,y,rx,ry,a,0,PI*2);g.fill()
 }
 function plumaje(){
  for(let k=-3;k<=3;k++){
   g.save();g.rotate(k*.298)
   g.fillStyle=telas[(k+4)%6]
   g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(-34,-60,0,-106)
   g.quadraticCurveTo(32,-49,0,0);g.fill()
   ovalo(0,-65,4,15,'#fff0b4')
   g.restore()
  }
 }
 function marimonda(x){
  g.save();g.translate(x,141);plumaje()
  for(const s of [-1,1]){
   ovalo(s*51,5,24,40,'#ff416a',-.43*s)
   ovalo(s*51,4,14,26,'#ffc824',-.43*s)
  }
  ovalo(0,3,49,56,oscura)
  for(const s of [-1,1]){
   ovalo(s*22,-6,22,23,'#2de4d5')
   ovalo(s*22,-6,15,15,'#fff7e0')
   ovalo(s*20,-4,8,10,oscura)
   ovalo(s*21-2,-8,3,3,'#fff6ce')
   ovalo(15*s,29,14,9,'#ff407a',s*.25)
  }
  g.fillStyle='#ffc826'
  g.beginPath();g.moveTo(-10,3);g.quadraticCurveTo(-8,-12,9,4)
  g.bezierCurveTo(10,37,2,65,28,59);g.bezierCurveTo(51,53,43,83,16,79)
  g.bezierCurveTo(-18,74,-10,23,-10,3);g.fill()
  ovalo(27,67,7,5,oscura)
  g.restore()
 }
 for(let i=0;i<n;i++){
  g.save();g.translate(i%2*1024,Math.floor(i/2)*256)
  const color=telas[(i*5+2)%6],titulo=i===0?'SALIDA':i===n-1?'META':'VÍA 40'
  const superior=i===0||i===n-1?'CARNAVAL DE BARRANQUILLA':'QUILLA VICE   •   CARNAVAL'
  const f=g.createLinearGradient(0,0,1024,256)
  f.addColorStop(0,'#551464');f.addColorStop(.47,'#29173e');f.addColorStop(1,'#20194d')
  g.fillStyle=f;g.fillRect(0,0,1024,256)
  for(let j=0;j<32;j++){
   g.fillStyle=telas[(j+i)%6]
   g.beginPath();g.moveTo(j*32,0);g.lineTo(j*32+32,0);g.lineTo(j*32+16,20);g.fill()
   g.fillRect(j*32,241,32,15)
  }
  for(const x of [116,908])marimonda(x)
  g.fillStyle=color;g.textAlign='center';g.textBaseline='middle'
  g.font='900 32px system-ui,sans-serif';g.fillText(superior,512,48,606)
  g.save();g.translate(512,151);g.transform(1,0,-.13,1,0,0)
  g.font='1000 159px "Arial Black",system-ui,sans-serif'
  g.lineWidth=12;g.strokeStyle=oscura;g.strokeText(titulo,0,2,563)
  g.fillStyle='#ef357c';g.fillText(titulo,2,9,563)
  g.fillStyle='#fff3cb';g.fillText(titulo,0,0,563)
  g.restore()
  for(const x of [211,813])for(let j=0;j<3;j++)ovalo(x,92+49*j,6,8,telas[(j+i+2)%6])
  g.restore()
 }
 const mapa=new T.CanvasTexture(c)
 mapa.colorSpace=T.SRGBColorSpace;mapa.anisotropy=4
 return mapa
}

function lote(T){
 const p=[],col=[],uv=[],indices=[],cache=new Map()
 function vertice(a,c){
  let tono=cache.get(c)
  if(!tono){tono=new T.Color(c).toArray();cache.set(c,tono)}
  p.push(...a);col.push(...tono)
 }
 function cara(c,a,b,d,e){
  const k=p.length/3
  vertice(a,c);vertice(b,c);vertice(d,c)
  indices.push(k,k+1,k+2)
  if(e){vertice(e,c);indices.push(k,k+2,k+3)}
 }
 function rotulo(i,an,y,h,z){
  cara(0xffffff,[-an,y+h,z],[an,y+h,z],[an,y,z],[-an,y,z])
  const u=(i%2)*.5,v=1-Math.floor(i/2)*.125
  uv.push(u+.002,v-.001,u+.498,v-.001,u+.498,v-.124,u+.002,v-.124)
 }
 function caja(c,x,y,z,w,h,d){
  const l=x-w/2,r=x+w/2,s=y-h/2,t=y+h/2,u=z-d/2,v=z+d/2
  const A=[l,s,u],B=[r,s,u],C=[r,t,u],D=[l,t,u],E=[l,s,v],F=[r,s,v],G=[r,t,v],H=[l,t,v]
  cara(c,A,D,C,B);cara(c,E,F,G,H);cara(c,A,E,H,D)
  cara(c,F,B,C,G);cara(c,D,H,G,C);cara(c,A,B,F,E)
 }
 function barra(c,a,b,r){
  const x=b[0]-a[0],y=b[1]-a[1],z=b[2]-a[2],l=hypot(x,y,z)
  if(l<.001)return
  const d=hypot(x,z)
  const u=d>.0001?[-z/d*r,0,x/d*r]:[r,0,0]
  const v=[(y*u[2]-z*u[1])/l,(z*u[0]-x*u[2])/l,(x*u[1]-y*u[0])/l]
  const punto=(o,i,j)=>o.map((q,k)=>q+i*u[k]+j*v[k])
  const extremos=[[1,1],[1,-1],[-1,-1],[-1,1]]
  const A=extremos.map(([i,j])=>punto(a,i,j)),B=extremos.map(([i,j])=>punto(b,i,j))
  for(let k=0;k<4;k++){const j=(k+1)%4;cara(c,A[k],B[k],B[j],A[j])}
 }
 function malla(m,nombre){
  if(!p.length)return null
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(p,3))
  g.setAttribute('color',new T.Float32BufferAttribute(col,3))
  if(uv.length)g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  g.setIndex(indices)
  if(!m.isMeshBasicMaterial)g.computeVertexNormals()
  g.computeBoundingSphere()
  const objeto=new T.Mesh(g,m)
  objeto.name=nombre
  return objeto
 }
 return {cara,caja,barra,rotulo,malla}
}

// El pavimento de CADA vía cuenta, incluyendo los ramales y la calzada
// opuesta. La prueba usa coordenadas de la escena en lugar de asumir un ancho.
function terreno(red,q){
 const c=cos(q.a),s=sin(q.a),calles=new Set(),edificios=[],postes=[]
 celdas(q.x,q.z,97,k=>{
  for(const t of red.calles?.get(k)||[])if(t.clase>0)calles.add(t)
  for(const b of lotes(red.manzanas?.get(k)))edificios.push({...b,co:cos(b.a),si:sin(b.a)})
  for(const v of red.uniones?.get(k)||[])postes.push(v)
 })
 const centro=red.cerca?.(q.x,q.z,2,12)
 let ancho=centro?.s?.an||7,mejor=Infinity
 for(const t of calles){
  if(t.nombre!=='Vía 40'||t.dx*s-t.dz*c<.75)continue
  const u=limitar((q.x-t.a.x)*t.dx+(q.z-t.a.z)*t.dz,0,t.l)
  const d=hypot(q.x-t.a.x-u*t.dx,q.z-t.a.z-u*t.dz)
  if(d<mejor){mejor=d;ancho=t.an}
 }
 function libre(x,z,r){
  const X=q.x+x*c-z*s,Z=q.z+x*s+z*c
  for(const t of calles){
   const u=limitar((X-t.a.x)*t.dx+(Z-t.a.z)*t.dz,0,t.l)
   if((X-t.a.x-u*t.dx)**2+(Z-t.a.z-u*t.dz)**2<(t.an*.5+r+.36)**2)return false
  }
  for(const b of edificios){
   const u=X-b.x,v=Z-b.z
   if(b.huella?ocupa(b.huella,X,Z,r+.3):abs(u*b.co-v*b.si)<b.w*.5+r+.3&&abs(u*b.si+v*b.co)<b.d*.5+r+.3)return false
  }
  for(const [,u,v] of postes)if((X-u)**2+(Z-v)**2<(r+.64)**2)return false
  return !red.agua?.(X,Z)
 }
 function anclar(signo,z,r=.58){
  for(let i=0;i<39;i++){
   const x=signo*(ancho*.5+1.15+i*.55)
   if(libre(x,z,r))return x
  }
 }
 function pareja(){
  let mejor=null,costo=Infinity
  for(const z of [0,-1.7,1.7,-3.8,3.8,-6,6,-8.5,8.5,-11,11,-15,15]){
   const a=anclar(-1,z),b=anclar(1,z)
   if(a===undefined||b===undefined)continue
   const puntaje=b-a+abs(z)*.92
   if(puntaje<costo){costo=puntaje;mejor={a,b,z}}
  }
  return mejor
 }
 function palco(signo){
  // Seis discos cubren toda la planta del palco. Los pasillos quedan abiertos.
  for(const z of [15,-14,23,-24,33,-32,42,-42]){
   for(let d=ancho*.5+3.75;d<=ancho*.5+19.5;d+=1.35){
    const x=signo*d
    let cabe=true
    for(const u of [-.68,.68])for(const v of [-2.33,0,2.33])if(!libre(x+u,z+v,1.51))cabe=false
    if(cabe)return {x,z,signo}
   }
  }
 }
 return {ancho,pareja,palco,anclar}
}
const limitar=(v,l,h)=>min(h,max(l,v))

function instalarPalco(m,{x,z,signo:s},i){
 const frente=x-1.24*s,atras=x+1.18*s
 for(let j=0;j<3;j++){
  const u=x+s*(j-1)*.731,h=.44+j*.395
  m.caja(j===0?tinta:violeta,u,h*.5,z,.764,h,6.43)
  m.caja(perla,u,h,z,.79,.065,6.5)
  for(let k=0;k<8;k++){
   const v=z-2.68+k*.761+(j%2)*.112,color=fiesta[(i+j+k*3)%7]
   const piel=[0x91523a,0xca8754,0x67372a,0xd99a64][(k+i+j)%4]
   const y=h+.252+(k%3)*.039
   m.caja(color,u,y,v,.376,.493,.416)
   m.caja(piel,u-.048*s,y+.398,v,.256,.278,.247)
   if((k+j)%2){
    m.caja(perla,u-.04*s,y+.549,v,.472,.068,.535)
    m.caja(mango,u-.04*s,y+.626,v,.276,.118,.294)
   }else{
    m.caja(tinta,u-.018*s,y+.514,v,.266,.082,.262)
    m.barra(piel,[u,y+.14,v+.192],[u-s*.12,y+.619,v+.275],.043)
   }
  }
 }
 for(const v of [z-3.12,z+3.12]){
  for(const u of [frente,atras])m.caja(tinta,u,1.45,v,.102,2.91,.102)
  m.barra(mango,[atras,2.98,v],[frente,2.71,v],.076)
 }
 for(let j=0;j<10;j++){
  const a=z-3.36+j*.672,b=a+.672
  const color=j%2?perla:fiesta[(i+1)%5]
  m.cara(color,[frente,2.84,a],[atras,3.095,a],[atras,3.095,b],[frente,2.84,b])
  m.cara(color,[frente,2.84,a],[frente,2.84,b],[frente,2.624,b],[frente,2.624,a])
 }
 m.caja(rosa,frente,.51,z,.133,.79,6.49)
 m.caja(mango,frente,1.01,z,.091,.066,6.49)
 for(let i=0;i<8;i++){
  const a=z-3.245+i*.811
  m.cara(fiesta[(i+2)%7],[frente-s*.078,.823,a],[frente-s*.078,.823,a+.809],[frente-s*.078,.183,a+.401])
 }
}

// Plumas en abanico con nervadura de otro color y ojo de contraste.
function abanico(m,x,y,z,escala,signo){
 for(let i=0;i<7;i++){
  const a=signo*(i-2.2)*.29,l=(2.17-.093*abs(i-3))*escala
  const f=(t,u,w=0)=>[x+(sin(a)*t+cos(a)*u)*l,y+(cos(a)*t-sin(a)*u)*l,z+w+i*.025]
  const c=fiesta[(i+2)%7]
  m.cara(c,f(0,0),f(.62,.181),f(1,0),f(.57,-.145))
  m.cara(perla,f(.13,0,.023),f(.63,.014,.023),f(.92,0,.023),f(.63,-.014,.023))
  m.cara(tinta,f(.59,0,.04),f(.694,.072,.04),f(.839,0,.04),f(.694,-.072,.04))
  m.cara(mango,f(.659,0,.05),f(.697,.032,.05),f(.759,0,.05),f(.697,-.032,.05))
 }
}

function pendones(m,luces,a,b,z,y,numero,semilla){
 const curva=u=>[a+u*(b-a),y-.88*4*u*(1-u),z+.16*sin(u*PI)]
 for(let j=0;j<numero;j++){
  const A=curva(j/numero),B=curva((j+1)/numero)
  m.barra(tinta,A,B,.022)
  const x=(A[0]+B[0])*.5,h=(A[1]+B[1])*.5-.56-.13*sin(j*7+semilla)
  const color=fiesta[(semilla+5*j)%7]
  const punta=[x+.15*sin(j*3),h,z+.211+.135*cos(j*3)]
  m.cara(color,[A[0]+.045,A[1],A[2]],[B[0]-.045,B[1],B[2]],punta)
  if(j%2===0)luces.caja(0xffebac,A[0],A[1]-.024,A[2]+.035,.106,.142,.119)
 }
}

function portico(T,red,q,i,n,materiales){
 const inicio=i===0,meta=i===n-1,grande=inicio||meta
 const g=new T.Group(),m=lote(T),l=lote(T),letras=lote(T)
 g.position.set(q.x,cota(q.x,q.z),q.z);g.rotation.y=-q.a
 g.name=inicio?'Salida de Carnaval':meta?'Meta de Carnaval':'Pórtico de la Vía 40'
 const zona=terreno(red,q)
 const apoyos=zona.pareja()
 const base=6.66,medio=grande?5.1:4.03,alto=medio*.5
 const color=fiesta[(i+1)%5],contraste=fiesta[(i+2)%5]
 const a=apoyos?.a??-(medio+.81),b=apoyos?.b??medio+.81,z=apoyos?.z||0
 const L=min(a,-medio-.14),R=max(b,medio+.14)
 const soportes=[]
 function poste(x,y,fondo){
  const s=Math.sign(x),u=y*.5
  m.caja(tinta,x,.285,fondo,.9,.57,.86)
  m.caja(mango,x,.612,fondo,.831,.119,.835)
  m.caja(color,x,u,fondo,.605,y,.592)
  for(let j=0;j<6;j++){
   const h=.84+j*.823
   const X=x-.308,Y=x+.308,D=fondo+.302
   m.cara(j%2?mango:perla,[X,h,D],[Y,h+.339,D],[Y,h+.612,D],[X,h+.274,D])
  }
  for(const f of [-1,1]){
   m.caja(morado,x+f*.327,u,fondo,.094,y,.656)
   l.caja(perla,x+f*.327,u+.44,fondo+.338,.041,y-.88,.045)
  }
  if(fondo){
   m.barra(morado,[x,base+.21,fondo],[x,base+.21,0],.18)
   m.barra(color,[x,base-.23,fondo],[x,base-.23,0],.084)
   const tramos=Math.ceil(abs(fondo)/1.3)
   for(let j=0;j<tramos;j++){
    const a=base+(j%2?.19:-.23),b=base+(j%2?-.23:.19)
    m.barra(mango,[x,a,fondo*j/tramos],[x,b,fondo*(j+1)/tramos],.052)
   }
  }
  abanico(m,x,base+.551,fondo+.138,.791,s)
  soportes.push({x,z:fondo,r:.64})
 }
 if(apoyos){
  poste(a,base+.54,z);poste(b,base+.54,z)
 }else{
  // En una esquina sin sitio se usa ménsula desde el costado despejado.
  for(const lado of [-1,1])for(const desplazamiento of [0,-4,4,-10,10,-18,18]){
   const x=zona.anclar(lado,desplazamiento,.65)
   if(x===undefined)continue
   poste(x,base+.54,desplazamiento)
   m.barra(morado,[x,base+.155,0],[lado*medio,base+.155,0],.202)
   break
  }
 }
 // Cercha sobre ambas calzadas. Todo lo que la cruza queda a más de 5 m.
 m.caja(tinta,(L+R)/2,base+.27,0,R-L+.36,.57,.621)
 m.caja(color,(L+R)/2,base+.347,.328,R-L+.34,.24,.077)
 l.caja(perla,(L+R)/2,base+.093,.344,R-L+.377,.069,.072)
 for(let u=L+.32;u<R-.25;u+=.696)l.caja(mango,u,base+.342,.393,.106,.108,.07)
 m.caja(tinta,0,base+alto*.5+.365,0,medio*2+.246,alto+.25,.857)
 m.caja(contraste,0,base+alto+.493,0,medio*2+.422,.162,.94)
 l.caja(rosa,0,base+alto+.48,.475,medio*2+.41,.082,.071)
 letras.rotulo(i,medio,base+.373,alto,.438)
 for(const s of [-1,1]){
  const x=s*(medio+.064)
  m.caja(mango,x,base+alto*.5+.354,.423,.11,alto+.265,.121)
  abanico(m,x,base+alto*.5+.61,.171,grande?1.12:.798,s)
  for(let j=0;j<6;j++)l.caja(perla,x,base+.46+j*alto*.183,.51,.119,.126,.054)
 }
 pendones(m,l,L,R,.124,base+.132,Math.ceil((R-L)/.7),i)
 // El tablero no tapa carriles. La banda de salida y meta se pinta al ras.
 const ancho=zona.ancho*.93
 if(grande){
  const pasos=Math.round(ancho/.506),h=ancho/pasos
  for(let j=0;j<pasos;j++)for(let k=0;k<3;k++){
   const x=-ancho*.5+h*j,u=x+h,y=.024,v=(k-1.5)*h
   m.cara((j+k)%2?perla:tinta,[x,y,v],[x,y,v+h],[u,y,v+h],[u,y,v])
  }
  for(const s of [-1,1])m.caja(rosa,0,.022,s*h*1.62,ancho,.012,.097)
 }else{
  for(const s of [-1,1])for(let j=0;j<4;j++){
   const x=s*ancho*.45,z=1.9+j*1.08
   m.cara(j%2?mango:rosa,[x,.02,z],[x+s*.29,.02,z+.28],[x+s*.29,.02,z+.72],[x,.02,z+.43])
  }
 }
 // Pasacalles más ligeros antes y después de la puerta.
 for(const fondo of (grande?[-28,23]:[i%2?-23:23])){
  const A=zona.anclar(-1,fondo,.23),B=zona.anclar(1,fondo,.23)
  if(A===undefined||B===undefined||B-A>28)continue
  for(const x of [A,B]){
   m.caja(morado,x,3.803,fondo,.125,7.606,.125)
   m.caja(color,x,.47,fondo,.38,.94,.376)
   soportes.push({x,z:fondo,r:.28})
  }
  pendones(m,l,A,B,fondo,7.42,Math.ceil((B-A)/.69),i+2)
 }
 let palcos=0
 for(const lado of (grande?[-1,1]:[i%2?-1:1])){
  const p=zona.palco(lado)
  if(!p||soportes.some(o=>abs(o.x-p.x)<2.34&&abs(o.z-p.z)<4.48))continue
  instalarPalco(m,p,i);palcos++
 }
 const focos=l.malla(materiales.apagado,'Bombillos')
 g.add(m.malla(materiales.estructura,'Palcos y banderines'),letras.malla(materiales.grafica,'Cartel artesanal'),focos)
 g.userData.palcos=palcos
 g.userData.soportes=soportes
 return {g,focos}
}

function confeti(T,meta){
 const n=302,geometria=new T.PlaneGeometry(1,1)
 const m=new T.MeshBasicMaterial({side:T.DoubleSide})
 const inst=new T.InstancedMesh(geometria,m,n)
 inst.name='Lluvia de papelillos'
 inst.instanceMatrix.setUsage(T.DynamicDrawUsage)
 inst.frustumCulled=false
 const forma=new T.Object3D(),partes=[]
 let semilla=4042
 function azar(){semilla=(Math.imul(semilla,1664525)+1013904223)>>>0;return semilla/4294967296}
 for(let i=0;i<n;i++){
  partes.push({x:(azar()-.5)*11,y:azar(),z:2-azar()*16,a:azar()*PI*2,v:1.7+azar()*1.53,w:.048+azar()*.081,
   subida:8.1+azar()*5.7,empuje:1.2+azar()*7.9,profundidad:5-azar()*13})
  inst.setColorAt(i,new T.Color(fiesta[i%7]))
 }
 meta.add(inst)
 inst.visible=false
 let comienzo=null
 return (t,ultimo,termino)=>{
  if(!termino)comienzo=null
  else if(comienzo===null)comienzo=t
  inst.visible=ultimo
  if(!ultimo)return
  inst.count=termino&&t-comienzo<3.36?n:116
  for(let i=0;i<inst.count;i++){
   const p=partes[i],e=t*p.v+p.a
   let ancho=p.w
   if(i<116){
    const y=(9+p.y*9-(t*p.v)%9)%9
    forma.position.set(p.x+sin(e*.67)*.64,y,p.z+sin(e*.72)*.87)
   }else{
    // Dos cañones de papel a la llegada. La apertura lateral se frena
    // con el aire mientras la altura sigue una trayectoria parabólica.
    const dt=max(0,t-comienzo-p.y*.37),s=i%2?1:-1
    const avance=(1-Math.exp(-.85*dt))/.85
    const y=1.15+dt*(p.subida-4.905*dt)
    forma.position.set(s*(4.65-p.empuje*avance)+sin(e)*.28,max(.029,y),2.6+p.profundidad*avance)
    ancho*=min(1,dt*17)*limitar((y+.15)*1.36,0,1)*1.23
   }
   forma.rotation.set(e*1.32,e*.4,e*.81)
   forma.scale.set(ancho,ancho*1.64,1)
   forma.updateMatrix()
   inst.setMatrixAt(i,forma.matrix)
  }
  inst.instanceMatrix.needsUpdate=true
 }
}

export function carnaval(T,red,puntos){
 const grupo=new T.Group()
 grupo.name='Carnaval de Barranquilla · Vía 40'
 if(!puntos?.length){grupo.userData.actualizar=()=>{};return grupo}
 const mapa=imprimir(T,puntos.length)
 const opciones={side:T.DoubleSide,vertexColors:true}
 const materiales={
  estructura:new T.MeshLambertMaterial(opciones),
  grafica:new T.MeshBasicMaterial({map:mapa,side:T.DoubleSide}),
  activo:new T.MeshBasicMaterial(opciones),
  apagado:new T.MeshBasicMaterial({...opciones,color:0xcaa0b2})
 }
 const puertas=puntos.map((p,i)=>portico(T,red,p,i,puntos.length,materiales))
 for(const {g} of puertas)grupo.add(g)
 const papel=confeti(T,puertas.at(-1).g)
 let anterior=-1
 grupo.userData.actualizar=(tiempo,indice=0)=>{
  const actual=limitar(indice|0,0,puertas.length-1)
  if(actual!==anterior){
   anterior=actual
   for(let i=0;i<puertas.length;i++){
    const {g,focos}=puertas[i]
    g.visible=abs(i-actual)<=2
    focos.material=i===actual?materiales.activo:materiales.apagado
   }
  }
  materiales.activo.color.setScalar(1.31+.29*sin(tiempo*4.2))
  papel(tiempo,actual===puertas.length-1,indice>=puertas.length)
 }
 grupo.userData.liberar=()=>{
  grupo.removeFromParent()
  grupo.traverse(o=>{o.geometry?.dispose();if(o.isInstancedMesh)o.dispose()})
  for(const m of Object.values(materiales))m.dispose()
  puertas.at(-1).g.getObjectByName('Lluvia de papelillos').material.dispose()
  mapa?.dispose()
 }
 grupo.userData.actualizar(0,0)
 return grupo
}
