// Senderos y muelles según la planta de OpenStreetMap en la red local.
// Las alturas, los acabados y la vegetación son una interpretación. Se deja
// el piso de la espiral a nivel transitable y dos galerías de observación arriba.
export function mallorquin(T,red){
 const grupo=new T.Group(),{PI,sin,cos,hypot,max,min,atan2,floor}=Math,tau=2*PI
 grupo.name='Ecoparque Ciénaga de Mallorquín'
 let semilla=917
 const azar=()=>((semilla=Math.imul(1664525,semilla)+1013904223>>>0)/4294967296)
 function mapa(w,h,pintar){
  if(typeof document==='undefined')return null
  const lienzo=document.createElement('canvas');lienzo.width=w;lienzo.height=h
  pintar(lienzo.getContext('2d'),w,h)
  const tex=new T.CanvasTexture(lienzo)
  tex.colorSpace=T.SRGBColorSpace;tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.anisotropy=4
  return tex
 }
 const tablones=mapa(512,512,(g,w,h)=>{
  let s=42
  const rand=()=>((s=Math.imul(1664525,s)+1013904223>>>0)/4294967296)
  g.fillStyle='#49342c';g.fillRect(0,0,w,h)
  for(let i=0;i<w;i+=32){
   g.fillStyle=['#bd8b62','#c8976b','#c4926a','#be8d67','#d2a27a','#b1815f'][floor(rand()*6)]
   g.fillRect(i+1,0,30,h);g.fillStyle='#f8ddb5';g.fillRect(i+2,0,1,h)
   for(let k=0;k<80;k++){
    const x=i+3+rand()*24,y=rand()*h
    g.strokeStyle=rand()<.6?'#65331d33':'#ffe6bf33'
    g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+rand()*4-2,y+40,x,y+rand()*120);g.stroke()
   }
   for(const y of [12,92,420,500])for(const x of [8,24]){
    g.fillStyle='#ead09c';g.fillRect(i+x,y,3,4);g.fillStyle='#54372e';g.fillRect(i+x,y,3,3)
   }
  }
  const sombra=g.createLinearGradient(0,0,0,h)
  for(const k of [0,1])sombra.addColorStop(k,'#341d15af')
  for(const k of [.09,.91])sombra.addColorStop(k,'#341d1500')
  g.fillStyle=sombra;g.fillRect(0,0,w,h)
 })
 const listones=mapa(512,256,(g,w,h)=>{
  for(let x=0;x<w;x+=32){
   g.fillStyle=x%96?'#9c6946':'#b17e55';g.fillRect(x,6,22,h-16)
   g.fillStyle='#e2b784';g.fillRect(x,6,3,h-16)
   g.fillStyle='#633b2c';g.fillRect(x+18,6,4,h-16)
   for(const y of [24,224]){g.fillStyle='#573a2a';g.fillRect(x+8,y,5,5)}
  }
  for(const y of [0,238]){
   g.fillStyle='#6b4832';g.fillRect(0,y,w,18);g.fillStyle='#dab080';g.fillRect(0,y,w,4)
  }
 })
 const sombra=mapa(64,64,g=>{
  const gr=g.createRadialGradient(32,32,0,32,32,32)
  gr.addColorStop(0,'#072729a8');gr.addColorStop(.6,'#0c302e74');gr.addColorStop(1,'#0e302d00')
  g.fillStyle=gr;g.fillRect(0,0,64,64)
 })
 const madera=new T.MeshLambertMaterial({map:tablones,side:T.DoubleSide})
 const verja=new T.MeshLambertMaterial({map:listones,side:T.DoubleSide,alphaTest:.38})
 const plano=new T.MeshBasicMaterial({map:sombra,transparent:true,depthWrite:false})
 const solido=new T.MeshLambertMaterial(),cubo=new T.BoxGeometry(),bola=new T.IcosahedronGeometry(1,0)
 const disco=new T.PlaneGeometry(1,1).rotateX(-PI/2),poste=new T.CylinderGeometry(.45,.55,1,5,1,true)
 const sol=new T.MeshBasicMaterial({color:0xffdfaa})
 // Copas de mangle en capas. El borde recortado da detalle en la silueta
 // sin multiplicar las ramas ni las llamadas de dibujo.
 const hojas=mapa(384,256,g=>{
  let s=113
  const r=()=>((s=Math.imul(1664525,s)+1013904223>>>0)/4294967296)
  for(let j=0;j<105;j++){
   const a=j*2.4,d=Math.sqrt(r()),x=192+159*cos(a)*d,y=127+101*sin(a)*d
   if(d<.86){
    g.fillStyle='#42673a';g.beginPath();g.ellipse(x,y,29,24,0,0,tau);g.fill()
   }
   for(let i=0;i<30;i++){
    const b=r()*tau,k=24*r(),X=x+k*cos(b),Y=y+k*sin(b)*.73
    g.fillStyle=['#336538','#59813c','#81a041','#71923c','#9caf46','#9dbc5a'][floor(r()*6)]
    g.beginPath();g.ellipse(X,Y,5+5*r(),2+3*r(),b,0,tau);g.fill()
    g.strokeStyle='#e2e58098';g.lineWidth=.8;g.beginPath()
    g.moveTo(X,Y);g.lineTo(X+cos(b)*6,Y+sin(b)*6);g.stroke()
   }
  }
  g.globalCompositeOperation='source-atop'
  const matiz=g.createLinearGradient(0,0,0,256)
  matiz.addColorStop(0,'#dce86527');matiz.addColorStop(.46,'#35571e20');matiz.addColorStop(1,'#0a352dcf')
  g.fillStyle=matiz;g.fillRect(0,0,384,256)
 })
 const follaje=new T.MeshLambertMaterial({map:hojas,alphaTest:.43,side:T.DoubleSide})
 const copa=new T.BufferGeometry(),vertices=[],uv=[],indices=[]
 for(let i=0;i<4;i++){
  const a=i*PI/3
  for(const [u,v] of [[-1,-1],[1,-1],[1,1],[-1,1]]){
   if(i===3)vertices.push(u,.25,v)
   else vertices.push(u*cos(a),v,u*sin(a))
   uv.push((u+1)*.5,(v+1)*.5)
  }
  for(const j of [0,1,2,0,2,3])indices.push(i*4+j)
 }
 copa.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
 copa.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 copa.setIndex(indices);copa.computeVertexNormals()
 const bandas=new Map(),m=new T.Matrix4(),v=new T.Vector3(),q=new T.Quaternion(),p=new T.Vector3(),arriba=new T.Vector3(0,1,0)
 function lote(x,z,tipo){
  const id=floor((x+5530)/370)*10+floor((z+4100)/350)
  let b=bandas.get(id)
  if(!b){b=new Map();bandas.set(id,b)}
  if(!b.has(tipo))b.set(tipo,[])
  return b.get(tipo)
 }
 function poner(tipo,x,y,z,w,h,d,a,color){
  m.makeRotationY(a).scale(v.set(w,h,d)).setPosition(x,y,z)
  const l=lote(x,z,tipo)
  m.toArray(l,l.length);l.push(color)
 }
 function caja(x,y,z,w,h,d,a,color){poner(cubo,x,y,z,w,h,d,a,color)}
 function vara(x,y,z,X,Y,Z,r,color){
  v.set(X-x,Y-y,Z-z);const l=v.length()
  q.setFromUnitVectors(arriba,v.normalize())
  m.compose(p.set((x+X)*.5,(y+Y)*.5,(z+Z)*.5),q,v.set(r,l,r))
  const lista=lote(x,z,poste)
  m.toArray(lista,lista.length);lista.push(color)
 }
 function mancha(x,z,w,d,a=0){poner(disco,x,.017,z,w,1,d,a,0xffffff)}
 function tira(mat,A,B,C,D,u){
  const l=lote(A[0],A[2],mat)
  l.push(...A,0,0,...B,u,0,...C,u,1,...D,0,1)
 }
 const tramos=[],indice=new Map()
 function registrar(x,z,X,Z,radio,nombre,espiral=false,plaza=false){
  const l=hypot(X-x,Z-z),dx=l?(X-x)/l:1,dz=l?(Z-z)/l:0
  const s={x,z,X,Z,l,dx,dz,radio,nombre,espiral,plaza}
  if(!plaza)tramos.push(s)
  const b=radio+5
  for(let i=floor((min(x,X)-b)/32);i<=floor((max(x,X)+b)/32);i++)
  for(let j=floor((min(z,Z)-b)/32);j<=floor((max(z,Z)+b)/32);j++){
   const k=i*1000+j
   if(!indice.has(k))indice.set(k,[])
   indice.get(k).push(s)
  }
 }
 function dentro(x,z,r=0,omitir=null){
  const l=indice.get(floor(x/32)*1000+floor(z/32))
  if(!l)return false
  for(const s of l){
   if(s===omitir)continue
   const u=x-s.x,v=z-s.z,d=min(s.l,max(0,u*s.dx+v*s.dz))
   if((u-d*s.dx)**2+(v-d*s.dz)**2<=(s.radio-r)**2)return true
  }
  return false
 }
 grupo.userData.pasarela=(x,z,r=0)=>dentro(x,z,min(.55,max(0,r)))
 // 38 pasarelas de madera y el acceso peatonal desde Circunvalar.
 for(const [c,,n,f,p] of red.vias){
  if(c||p[0]<-55100||p[0]>-41200||p[1]<-40400||p[1]>-35000)continue
  const espiral=!!(f&2),r=espiral?1.23:n.startsWith('Sendero')||n==='Loop'||n.startsWith('Muelle Eco')?2:n==='Muelle'?1.28:1.68
  for(let i=2;i<p.length;i+=2)registrar(p[i-2]/10,p[i-1]/10,p[i]/10,p[i+1]/10,r,n,espiral)
 }
 const plazas=[[-5342.5,-3877.9,15.55],[-5423,-3986,7.8],[-4952,-3641.2,5.6],[-4860.5,-3876.5,27],[-5469,-3927,16]]
 for(const [x,z,r] of plazas){
  registrar(x,z,x,z,r,'',false,true)
  for(let i=0;i<40;i++){
   const a=i*tau/40,b=a+tau/40
   const l=lote(x,z,madera)
   for(const t of [null,a,b,null]){
    const u=t===null?0:r*cos(t),v=t===null?0:r*sin(t)
    l.push(x+u,.064,z+v,u/3.1,v/4.2)
   }
   const ang=(a+b)/2
   caja(x+r*cos(ang),.048,z+r*sin(ang),r*.16,.095,.17,PI/2-ang,0x6a4732)
  }
  mancha(x,z,r*2.6,r*2.6)
 }
 function baranda(x,z,X,Z,y,h=1.05){
  const l=hypot(X-x,Z-z)
  tira(verja,[x,y,z],[X,y,Z],[X,y+h,Z],[x,y+h,z],l/2.4)
  caja((x+X)*.5,y+h,(z+Z)*.5,l+.05,.084,.155,atan2(z-Z,X-x),0x765039)
 }
 let k=0
 for(const s of tramos){
  const {x,z,X,Z,l,dx,dz,radio:r,espiral,nombre}=s,a=atan2(-dz,dx),y=.077+(k++%9)*.002
  const b=min(.38,l*.08),u=x-b*dx,w=z-b*dz,U=X+b*dx,W=Z+b*dz
  tira(madera,[u+dz*r,y,w-dx*r],[U+dz*r,y,W-dx*r],[U-dz*r,y,W+dx*r],[u-dz*r,y,w+dx*r],(l+b*2)/3.1)
  if(espiral)continue
  for(const lado of [-1,1]){
   const rx=lado*dz*(r-.085),rz=-lado*dx*(r-.085)
   caja((x+X)/2+rx,.046,(z+Z)/2+rz,l+.14,.092,.19,a,0x72462e)
   if(nombre==='Muelle')continue
   const n=Math.ceil(l/3.1)
   for(let i=0;i<n;i++){
    const t=l*i/n,L=l/n,h=x+rx+dx*t,g=z+rz+dz*t
    if(dentro(h+dx*L/2,g+dz*L/2,.05,s))continue
    baranda(h,g,h+dx*L,g+dz*L,.085)
    caja(h,.64,g,.15,1.26,.16,a,0x64432e)
    if(i%6===3&&lado===1)poner(sol,h,1.29,g,.125,.085,.13,a,0xffffff)
   }
  }
 }
 // Torre Mirador y media luna del extremo oriental.
 function galeria(x,z,r,an,y,desde,hasta,n,mirador){
  const paso=(hasta-desde)/n
  for(let i=0;i<n;i++){
   const a=desde+i*paso,b=a+paso,t=(a+b)/2
   const pt=(g,d)=>[x+cos(g)*d,y,z+sin(g)*d]
   tira(madera,pt(a,r),pt(b,r),pt(b,r+an),pt(a,r+an),(r+an/2)*paso/3)
   for(const d of [r,r+an]){
    const X=x+d*cos(a),Z=z+d*sin(a)
    if(mirador)baranda(X,Z,x+d*cos(b),z+d*sin(b),y,1.48)
    caja(x+d*cos(t)*cos(paso/2),y-.17,z+d*sin(t)*cos(paso/2),2*d*sin(paso/2)+.13,.36,.2,PI/2-t,0x523a2b)
    if(i%2===0){
     const alto=mirador?y+1.67:y+.24
     if(y>5||!mirador)caja(X,alto/2,Z,.24,alto,.26,-a,0x966844)
     if(mirador&&y>5)vara(X,2.8,Z,x+cos(b)*d,3.56,z+sin(b)*d,.13,0x7d4e36)
    }
   }
   caja(x+(r+an/2)*cos(a),y-.26,z+(r+an/2)*sin(a),an+.43,.26,.22,-a,0x664630)
  }
 }
 for(const y of [3.66,7.24])galeria(-5342.5,-3877.9,7.05,8.12,y,0,tau,48,true)
 galeria(-4155.7,-3998.8,26.9,8.8,3.75,-1.45,1.7,36,false)
 function letrero(x,y,z,a,w,texto){
  const tex=mapa(512,128,(g,W,H)=>{
   g.fillStyle='#124e4a';g.fillRect(0,0,W,H)
   g.strokeStyle='#e3bf7f';g.lineWidth=4;g.strokeRect(6,6,W-12,H-12)
   g.fillStyle='#ffdd8e';g.font='bold 22px sans-serif';g.textAlign='center'
   g.fillText('E C O P A R Q U E   •   M A L L O R Q U Í N',256,39,462)
   g.fillStyle='#fff8df';g.font='bold 50px sans-serif';g.fillText(texto,256,99,458)
  })
  const m=new T.Mesh(new T.PlaneGeometry(w,w/4),new T.MeshLambertMaterial({map:tex}))
  m.position.set(x,y,z);m.rotation.y=a;grupo.add(m)
  caja(x-.08*sin(a),y,z-.08*cos(a),w+.07,w*.25+.07,.14,a,0x593c29)
  if(y===2)for(const k of [-.37,.37])caja(x+k*w*cos(a)-.14*sin(a),1,z-k*w*sin(a)-.14*cos(a),.15,2,.15,a,0x63462d)
 }
 letrero(-5346.71,3.89,-3863.03,-.277,5.8,'Torre Mirador')
 letrero(-4741.9,2,-3552,.17,4.35,'Sendero Estuario')
 letrero(-5357.47,2,-3815,-.06,3.8,'Sendero Manglar')
 function quiosco(x,z,w,d,a,n){
  const c=cos(a),s=sin(a)
  caja(x,.07,z,w+1,.085,d+1,a,0x956948)
  caja(x,3.14,z,w+1.8,.34,d+1.8,a,0x654531)
  caja(x,3.34,z,w+1.68,.13,d+1.68,a,0xba8152)
  for(const f of [-1,1]){
   for(let i=0;i<=Math.ceil(w/3);i++){
    const u=w*(i/Math.ceil(w/3)-.5),v=d/2*f
    caja(x+u*c+v*s,1.55,z-u*s+v*c,.24,3.1,.24,a,0x734730)
   }
   caja(x+f*w*.35*c,1.43,z-f*w*.35*s,.16,2.8,d*.67,a,0xae8057)
  }
  caja(x,.57,z,w*.72,1.13,d*.68,a,0x197369)
  caja(x,1.17,z,w*.77,.15,d*.72,a,0xe6b886)
  if(n)letrero(x+s*(d/2+.21),2.62,z+c*(d/2+.21),a,min(5,w),n)
 }
 for(const b of [
  [-5472,-3931.3,12,17,-.76,'Picadas de Jaiba'],[-5461.6,-3921.4,7,10,-.76],
  [-5350.4,-3640.2,5,8,1.57],[-5350.8,-3628.5,9,5,1.57,'Muñeca e Burro'],
  [-5354.6,-3832.1,3,3,.04],[-4867.8,-3872.7,16,20,.34,'Mallorquín'],
  [-4846.5,-3881.4,7,19,.34],[-4838.1,-3642.8,8,21,-.3,'Bienvenidos'],
  [-4198.3,-3860.4,10,25,.73],[-4158.7,-3914.5,6,28,-.47],
  [-4154.9,-3829,9,24,.65,'Sendero Estuario']
 ])quiosco(...b)
 galeria(-4952,-3641.2,.22,5.1,3.28,0,tau,12,false)
 // Mangle rojo con raíces zancudas, sombra basal y copas a varias alturas.
 function mangle(x,z,h){
  const X=x+h*(azar()-.5)*.33,Z=z+h*(azar()-.5)*.33
  mancha(x,z,h*1.85,h*1.85)
  vara(x,h*.22,z,X,h*.96,Z,h*.052,0x64483a)
  for(let i=0;i<5;i++){
   const a=i*1.257,x1=x+h*.16*cos(a),z1=z+h*.16*sin(a)
   vara(x,h*.35,z,x1,h*.21,z1,h*.025,0x664433)
   vara(x1,h*.21,z1,x+h*.22*cos(a+.25),0,z+h*.22*sin(a+.25),h*.02,0x795441)
   const r=h*(.24+azar()*.16)
   poner(bola,X+h*.24*cos(a),h*(.64+azar()*.24),Z+h*.24*sin(a),r,.77*r,r,a,[0x476c37,0x486a2b,0x668537,0x315f38,0x537635][i])
  }
  poner(bola,X,h,Z,h*.39,h*.27,h*.38,h,azar()<.4?0x799238:0x659337)
  const radio=h*(hypot(X+5352.19,Z+3841.63)<25?.65:.86)
  poner(copa,X,h*.85,Z,radio,h*.51,radio,h,0xffffff)
 }
 for(let i=0;i<320;i++){
  const x=-5510+azar()*342,z=-4050+azar()*520
  if(!dentro(x,z,-4.9)&&!red.agua(x,z))mangle(x,z,4+azar()*7.8)
 }
 for(const s of tramos){
  if(s.espiral||s.nombre==='Muelle'||s.z< -3910)continue
  for(let i=0;i<s.l/11;i++){
   const t=s.l*azar(),d=(azar()<.5?1:-1)*(6+azar()*10),x=s.x+s.dx*t+s.dz*d,z=s.z+s.dz*t-s.dx*d
   if(z> -3540||dentro(x,z,-4.5)||red.cerca(x,z,1,15))continue
   if(x< -5300||z> -3720||azar()<.29)mangle(x,z,2.8+azar()*5.5)
  }
 }
 for(let i=0;i<7;i++)mangle(-5342.5+3*cos(i),-3877.9+3*sin(i),5+azar()*4)
 // Sotobosque del borde oeste. Se preservan los claros del agua y las vistas
 // de los muelles, y se deja libre la franja de circulación.
 for(let i=0;i<1600;i++){
  const x=-5520+azar()*357,z=-4052+azar()*486
  if(dentro(x,z,-4.95)||red.agua(x,z)||red.cerca(x,z,1,18))continue
  const d=3.2+azar()*4.7
  const color=azar()<.5?0xdeedce:0xb8d49e
  if(hypot(x+5349,z+3851)<21)continue
  poner(copa,x,.34*d,z,d,d*.53,d,i,color)
  if(i%2===0)mancha(x,z,d*2.2,d*2.2)
 }
 // Embarcaciones de remo en los brazos del muelle y garzas en los pilotes.
 function kayak(x,z,a,color){
  const c=cos(a),s=sin(a)
  mancha(x,z,5.1,1.35,a)
  poner(bola,x,.12,z,2.25,.27,.46,a,color)
  poner(bola,x,.33,z,.62,.1,.31,a,0x2b3740)
  vara(x-c*.42-s*.94,.38,z+s*.42-c*.94,x+c*.42+s*.94,.38,z-s*.42+c*.94,.038,0xb3beb2)
  for(const k of [-1,1])poner(bola,x+k*(c*.42+s*.94),.38,z+k*(-s*.42+c*.94),.105,.05,.32,a+.42,0xf3c446)
 }
 for(const [i,x,z] of [[0,-4834.7,-3961.5],[1,-4838.1,-3954.2],[2,-4841.4,-3946.5],[3,-4844.9,-3939.4]]){
  for(const k of [0,1,2])kayak(x+1.45+k*2.53,z-1.62+k*1.21,-.437,[0xeda42d,0xe85835,0x17a599,0xf3cb49][(i+k)%4])
 }
 function garza(x,z){
  caja(x,.48,z,.25,.96,.25,.23,0x72503e)
  for(const s of [-1,1])vara(x,.95,z+s*.04,x,1.25,z+s*.05,.02,0x4b4235)
  poner(bola,x,1.3,z,.26,.13,.115,.05,0xfff8e6)
  vara(x+.18,1.34,z,x+.1,1.54,z,.075,0xfff8e6)
  vara(x+.1,1.54,z,x+.2,1.71,z,.061,0xfff8e6)
  poner(bola,x+.22,1.71,z,.08,.052,.056,0,0xfff8e6)
  poner(bola,x+.36,1.696,z,.12,.017,.018,0,0xe8972c)
 }
 for(const [x,z] of [[-5431.7,-3989],[-5413.45,-3983],[-5498,-3920.7],[-4822.1,-3970],[-4162,-3998],[-4890,-3849],[-5351.1,-3850.3]])garza(x,z)
 const alas=[],aves=new T.BufferGeometry()
 for(let i=0;i<17;i++){
  const x=i*2.13,z=1.5*Math.abs(i-8)+azar()*3,y=azar()*2
  for(const k of [-1,1])alas.push(x-.36,y,z,x+.18,y,z,x+.13,y+.22,z+k*.48,x+.18,y,z,x+.13,y+.22,z+k*.48,x+.28,y+.06,z+k*.93)
 }
 aves.setAttribute('position',new T.Float32BufferAttribute(alas,3))
 const bandada=new T.Mesh(aves,new T.MeshLambertMaterial({color:0xfff9e9,side:T.DoubleSide}))
 aves.computeVertexNormals();grupo.add(bandada)
 grupo.userData.actualizar=t=>{
  const a=t*.043
  bandada.position.set(-5210-186*cos(a),16+1.8*sin(a*2),-4010+78*sin(a))
  bandada.rotation.y=atan2(78*cos(a),-186*sin(a));bandada.rotation.x=.08*sin(t*3)
 }
 grupo.userData.actualizar(0)
 const tinte=new T.Color()
 for(const b of bandas.values())for(const [tipo,l] of b){
  let objeto
  if(tipo===madera||tipo===verja){
   const g=new T.BufferGeometry(),atrib=new T.InterleavedBuffer(new Float32Array(l),5),ind=[]
   g.setAttribute('position',new T.InterleavedBufferAttribute(atrib,3,0))
   g.setAttribute('uv',new T.InterleavedBufferAttribute(atrib,2,3))
   for(let j=0;j<l.length/5;j+=4)ind.push(j,j+1,j+2,j,j+2,j+3)
   g.setIndex(ind);g.computeVertexNormals();objeto=new T.Mesh(g,tipo)
  }else{
   const material=tipo===disco?plano:tipo===sol?sol:tipo===copa?follaje:solido
   objeto=new T.InstancedMesh(tipo===sol?cubo:tipo,material,l.length/17)
   for(let i=0;i<l.length;i+=17){
    objeto.setMatrixAt(i/17,m.fromArray(l,i));objeto.setColorAt(i/17,tinte.setHex(l[i+16]))
   }
  }
  objeto.receiveShadow=tipo===madera||tipo===cubo
  objeto.castShadow=tipo===bola||tipo===cubo
  grupo.add(objeto)
 }
 return grupo
}
