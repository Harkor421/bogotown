import {marcaLocal,acabadoMarca} from './marcas.js'
// Interior con plantas conmutables. Las fachadas se construyen al visitar cada planta.
// No se descargan fotos ni texturas del centro comercial al jugar.
import {taller,textura} from './buenavista.js'
import {nivelesVilla,iniciosVilla,localVilla,salasVilla,origen,giro} from './planoVilla.js'
const {sin,cos,PI,abs,max,min}=Math
const blanco=0xfffbef,gris=0x61757b,carbon=0x202a30,laton=0xba9260,ambar=0xffeab3
const alturas=[5.4,5.4,6.4,3.6,3.6]
const mesas=[]
for(let x=-11;x<=3;x+=4)for(let z=-17;z<=-14;z+=3)mesas.push({x:x-.55,z:z-.8,u:x+.55,v:z+.8})
const vacios=[[],[{x:-24,z:-23,u:-14,v:0},{x:13,z:-23,u:21,v:-7}],
 [{x:-22,z:-2,u:19,v:3.9}],[],[]]
const macetas=[[-14,4.5],[9,4.5],[-15,-23],[24,-2],[-22,11],[19,16]].map(([x,z])=>({x:x-.6,z:z-.6,u:x+.6,v:z+.6}))
const cajas=salasVilla.map((salas,i)=>salas.concat(vacios[i],i===2?mesas:i===0?macetas:[]))
const cerca=(b,x,z,r)=>x>b.x-r&&x<b.u+r&&z>b.z-r&&z<b.v+r
const anchoRotulo=(l,isla)=>min(l-.28,isla?4.8:l>20?8:5.9)
function paneles(T,salas){
 return textura(T,1024,2048,g=>{
  g.textAlign='center';g.textBaseline='middle'
  for(const {j,n,color,otro,numero,ancho,tipo} of salas){
   const x=j%2*512,y=Math.floor(j/2)*100
   const claro=n==='Frisby'||n==='Western Union'||n==='Dollarcity'
   g.fillStyle=acabadoMarca(n,'#'+color.toString(16).padStart(6,'0'));g.fillRect(x,y,512,100)
   g.fillStyle=claro?'#ffdd32':'#fffaf2'
   const isla=tipo==='isla'||tipo==='postres'
   const escala=anchoRotulo(ancho,isla)/(isla?.78:.94)*(.047*2048)/(.498*1024)
   const placa=numero&&!otros(n,otro)
   if(marcaLocal(g,n,x+10,y+3,placa?421:492,94,escala)){
    if(placa){
     g.fillStyle='#242427';g.fillRect(x+435,y+53,73,42)
     g.fillStyle='#fff';g.font='bold 19px Arial';g.fillText(numero,x+471,y+75,65)
    }
    continue
   }
   if(n==='McDonald’s'){
    g.strokeStyle='#ffcc1a';g.lineWidth=9
    for(const u of [50,78]){
     g.beginPath();g.moveTo(x+u,y+78);g.bezierCurveTo(x+u,y+2,x+u+28,y+2,x+u+28,y+78);g.stroke()
    }
    g.font='bold 59px Arial';g.fillText(n,x+292,y+52,336)
   }else{
    const joya=['Joyería Deluxe','Dioro','Lalik','Monarca','Tania Díaz','Amatista','Moma Mantra'].includes(n)
    g.font=joya?'italic 64px Georgia':'bold 58px Arial'
    g.fillText(n==='Dollarcity'?'Dollarcity':n,x+256,y+52,otros(n,otro)?470:398)
    if(!otros(n,otro)){g.font='bold 15px Arial';g.textAlign='right';g.fillText(numero,x+500,y+82,57);g.textAlign='center'}
   }
  }
 })
}
// Motivos de mostradores y vitrinas, dibujados aquí sin reproducir fotografías.
function expositores(T){
 return textura(T,1024,1024,g=>{
  // Platos de la zona de comidas. Se proyectan en las pantallas más pequeñas.
  for(let j=0;j<4;j++){
   const x=256*j
   g.fillStyle=['#341a19','#203e40','#492520','#352c26'][j];g.fillRect(x,0,256,256)
   for(const [r,color] of [[79,'#151518'],[77,'#fffce1'],[68,'#e7dbb4']]){
    g.fillStyle=color;g.beginPath();g.arc(x+128,89,r,0,PI*2);g.fill()
   }
   for(let l=0;l<63;l++){
    const u=l*2.4+j,r=6*Math.sqrt(l)
    g.fillStyle=['#b04016','#efb549','#699452','#bf4633','#f3dc9d','#8d582b'][(j+l*5)%6]
    g.beginPath();g.ellipse(x+128+cos(u)*r,89+sin(u)*r,12,8,u,0,PI*2);g.fill()
   }
   g.fillStyle='#ffecc1'
   for(let k=0;k<3;k++)g.fillRect(x+47+12*k,184+17*k,162-24*k,7)
  }
  // Interior con percheros, muebles y luz de vitrina.
  for(let j=0;j<4;j++){
   const x=j*256
   const pared=g.createLinearGradient(x,256,x,768)
   pared.addColorStop(0,'#ffe2a2');pared.addColorStop(.38,'#aa8068');pared.addColorStop(1,'#594038')
   g.fillStyle=pared;g.fillRect(x,256,256,512)
   g.fillStyle='#473d34';g.fillRect(x,352,256,7)
   for(let k=0;k<4;k++){
    const u=x+42+k*57
    g.fillStyle=['#f6edd7','#293948','#be6c61','#b19164','#768476','#632b31'][(k+3*j)%6]
    g.beginPath()
    for(const [a,b] of [[0,365],[44,406],[26,436],[20,426],[26,575],[-27,575],[-22,426],[-30,435],[-42,403]])g.lineTo(u+a,b)
    g.fill()
   }
   g.fillStyle='#b99270';g.fillRect(x+26,640,204,128)
   g.fillStyle='#f4e8cc';g.fillRect(x+20,634,216,12)
   g.fillStyle='#fffde2';g.fillRect(x+68,274,120,8)
   g.fillStyle='#b8ecfa34';g.fillRect(x,256,256,512)
   g.beginPath();g.moveTo(x,586);g.lineTo(x+205,256);g.lineTo(x+255,256);g.lineTo(x,672);g.fill()
  }
  // Cenefas iluminadas de las salas de juego.
  g.fillStyle='#26162d';g.fillRect(0,768,1024,256)
  for(let k=0;k<16;k++){
   g.fillStyle=['#e56788','#e7b858','#a88def','#eeb678'][k%4]
   g.fillRect(16+64*k,784,5,224)
   for(let j=0;j<5;j++)g.fillRect(24+64*k,821+j*32,35,6)
  }
 })
}
function otros(n,otro){return otro||n==='Olímpica'||n==='Carulla'}
function suelo(T,i){
 const sotano=i>=3
 return textura(T,1536,1280,g=>{
  g.scale(19.2,20);g.translate(40,32)
  g.fillStyle=sotano?'#9c9d98':'#e6ddc9';g.fillRect(-40,-32,80,64)
  if(sotano){
   g.strokeStyle='#efe9cd';g.lineWidth=.11
   for(const [x,z] of [[-38,-22],[-38,11],[-15,18],[9,18],[5,-25]]){
    for(let k=0;k<7;k++){g.strokeRect(x+2.6*k,z,2.6,5);g.fillStyle='#363941';g.fillRect(x+2.6*k+.35,z+.22,1.9,.15)}
   }
   g.strokeStyle='#ffc042';g.strokeRect(-34,-11,50,20)
  }else{
   for(const x of [-27,-15,12,23]){g.fillStyle='#b7a58f';g.fillRect(x,-32,.28,64)}
   for(const z of [-26,5.4,15.1]){g.fillStyle='#ae9a84';g.fillRect(-40,z,80,.26)}
   g.lineWidth=.026;g.strokeStyle='#9d9487aa'
   for(let x=-40;x<40;x+=1.25)for(let z=-32;z<32;z+=1.25){
    g.fillStyle='rgba(255,253,244,'+(.12+.11*sin(x*32+z*57))+')';g.fillRect(x,z,1.25,1.25);g.strokeRect(x,z,1.25,1.25)
   }
  }
  for(const {x,z,u,v} of cajas[i]){
   g.fillStyle='rgba(50,32,22,.045)'
   for(let k=.09;k<1.6;k+=.15)g.fillRect(x-k,z-k,u-x+2*k,v-z+2*k)
  }
 })
}
function puesto(t,b,alto){
 const {n,x,z,u,v,cx,cz,dx,dz,ancho:l,fondo:d,tipo,j}=b
 const color=parseInt(acabadoMarca(n,'#'+b.color.toString(16).padStart(6,'0')).slice(1),16)
 const isla=tipo==='isla'||tipo==='postres',cafe=tipo==='cafe'||tipo==='postres'
 const a=l/2,f=t.fachada([cx-dx*a,cz-dz*a],[cx+dx*a,cz+dz*a])
 const {panel,caja,p}=f
 const altoRotulo=isla?2.83:min(3.98,alto-.15),bajo=altoRotulo-(isla?.78:.94)
 const ancho=anchoRotulo(l,isla),aa=a-ancho*.5
 const extremo=isla?1.09:alto
 const cuadro=(q,w,h,k,r,id,i)=>{
  const u=(i%4)*.25,a=id===1?.25:id===2?0:.75,b=id===1?.75:id===2?.25:1
  t.cara(0xffffff,[p(q,h,r),p(w,h,r),p(w,k,r),p(q,k,r)],'arte',[u+.001,a+.001,u+.249,a+.001,u+.249,b-.001,u+.001,b-.001])
 }
 const fondo=isla?0xa88c75:0xd7c9b6
 const mueble=(h,k,frente,color)=>caja(0,l,h,k,-d,frente,color)
 // El dorso y los dos testeros siguen siendo visibles al rodear las islas.
 t.cara(fondo,[p(0,0,-d),p(l,0,-d),p(l,extremo,-d),p(0,extremo,-d)])
 for(const q of [0,l])t.cara(fondo,[p(q,0),p(q,0,-d),p(q,extremo,-d),p(q,extremo)])
 if(isla){
  mueble(.03,.18,-.02,carbon);mueble(.18,1.03,0,color)
  mueble(1.03,1.12,.09,blanco)
  for(const q of [.12,l-.21])caja(q,q+.09,.93,bajo,-.39,-.26,gris)
  mueble(bajo-.06,bajo,-.05,ambar)
  mueble(bajo,altoRotulo,-.045,color)
  panel(0,l,bajo,altoRotulo,-d-.01,color)
  mueble(altoRotulo,altoRotulo+.05,.015,laton)
  for(let k=0;k<3;k++){
   const x=l*(k+.5)/3
   caja(x-.39,x+.39,1.12,1.59,-1.24,-1.14,carbon)
   panel(x-.34,x+.34,1.17,1.54,-1.13,k%2?0xfcbd6e:0xb9e3df)
   for(let r=0;r<3;r++)panel(x-.29,x+.29,1.23+.085*r,1.265+.085*r,-1.12,blanco)
  }
  if(tipo==='postres'){
   for(let k=0;k<3;k++){
    const x=a+.56+.49*k
    caja(x,x+.45,1.12,2,-1.85,-1.52,0xb3b6ad)
    panel(x+.04,x+.41,1.53,1.76,-1.50,carbon)
    panel(x+.21,x+.25,1.39,1.6,-1.48,gris)
   }
   for(let k=0;k<11;k++)panel(.12+.45*k,.32+.45*k,.28,.92,.012,0xdb3435)
  }
 }else{
  mueble(bajo,altoRotulo,.01,color);mueble(altoRotulo,alto,-.04,0xe9d9c3)
  mueble(0,.16,.02,0x514f4a)
  panel(0,l,.16,bajo,-min(d*.68,1.4),cafe?0x855443:0x39505a)
  const paños=Math.ceil(l/1.75),paso=l/paños
  for(let k=0;k<paños;k++){
   const q=k*paso
   caja(q,q+.056,.15,bajo,-.28,.018,0xb1b1a6)
   const abierto=abs(q+paso/2-a)<1.25
   if(cafe){
    panel(q,q+paso,.15,bajo,-1.25,0x695348)
    caja(q,q+paso,.17,.94,-1.23,-.1,0xc3966c)
    caja(q,q+paso,.93,1.035,-1.22,.025,blanco)
    panel(q+.055,q+paso-.04,1.82,2.71,-.48,carbon)
    cuadro(q+.105,q+paso-.09,1.87,2.66,-.465,0,k+j)
    if(k%2){
     caja(q+.24,q+.72,1.04,1.34,-.55,-.42,carbon)
     panel(q+.28,q+.68,1.085,1.3,-.41,0x9fd3cc)
    }else{
     caja(q+.12,q+paso-.08,1.06,1.4,-1.1,-.29,0x989b93)
     panel(q+.2,q+paso-.16,1.11,1.36,-.28,0x46505a)
    }
   }else if(!abierto&&n.startsWith('Casino')){
    cuadro(q+.06,q+paso,.19,bajo,-.39,2,k)
    panel(q+.06,q+paso,1.6,1.67,-.15,laton)
   }else if(!abierto&&/NAF|Lili|Interior|Boutique|Patprimo|STIK|Mantra|MIF|Amatista|Lalik|MAK|Maka|Palatsi/.test(n)){
    cuadro(q+.06,q+paso,.175,bajo,-.28,1,k+j)
   }else if(!abierto){
    panel(q+.06,q+paso,.16,bajo,-.4,k%2?0x425967:0x4c6873)
    for(let h=.3;h<bajo-.25;h+=.58){
     panel(q+.14,q+paso-.1,h,h+.045,-.32,0xc5b194)
     for(let r=1;r<=4;r++){
      const m=q+r*paso/5
      panel(m-.09,m+.092,h+.05,h+.35+.05*sin(k+r),-.31,[0x9cb9b5,0xcda67e,0xe3cfc0,0x627482][(k+r+j)%4])
     }
    }
    t.cara(0x63808a,[p(q+.11,1,-.17),p(q+.22,1,-.17),p(q+paso-.15,bajo-.05,-.17),p(q+paso-.26,bajo-.05,-.17)])
   }else{
    panel(q,q+paso,.16,.87,-.67,0x9e7451)
    panel(q,q+paso,.87,.98,-.64,blanco)
    panel(q+.16,q+paso-.16,1.71,2.31,-.96,0x19262a)
    for(let r=0;r<4;r++)panel(q+.25,q+paso-.25,1.84+r*.102,1.88+r*.102,-.94,ambar)
   }
  }
  caja(0,l,bajo-.095,bajo,-1.42,.04,ambar)
  caja(0,.13,0,bajo,-1.42,.08,0xe2d8c5);caja(l-.13,l,0,bajo,-1.42,.08,0xe2d8c5)
 }
 const s=(j%2)*.5,h=1-Math.floor(j/2)*100/2048
 t.cara(0xffffff,[p(aa,bajo,.024),p(l-aa,bajo,.024),p(l-aa,altoRotulo,.024),p(aa,altoRotulo,.024)],'marcas',
  [s+.001,h-.048,s+.499,h-.048,s+.499,h-.001,s+.001,h-.001])
}
function decorar(t,i,alto){
 const sotano=i>=3
 const caja=(x,z,u,v,h,k,color)=>{
  const f=t.fachada([x,v],[u,v])
  f.caja(0,u-x,h,k,z-v,0,color);f.panel(0,u-x,h,k,z-v,color)
 }
 const piso=[[-40,-32],[40,-32],[40,32],[-40,32]]
 t.cara(0xffffff,piso.map(([x,z])=>[x,.01,z]),'suelo',[0,1,1,1,1,0,0,0])
 t.planta(piso,alto+.02,sotano?0x9d9e98:0xe2dac9)
 for(let j=0;j<4;j++){
  const f=t.fachada(piso[(j+1)%4],piso[j])
  f.panel(0,f.l,0,alto+.05,0,sotano?0x73787b:0xd8c6b4)
  f.panel(0,f.l,.61,1.17,-.02,sotano?0xe6a930:0x938073)
  for(let k=0;k<f.l;k+=5)f.panel(k,k+.18,0,alto,-.03,0xb0a99f)
 }
 for(let x=-36;x<40;x+=8){
  caja(x,-32,x+.25,32,alto-.17,alto,sotano?gris:0xd2c2a8)
  for(let z=-30;z<31;z+=5)caja(x+.7,z,x+.94,z+2.45,alto-.07,alto,0xfffff6)
 }
 if(!sotano){
  for(const z of [-27,3,13]){
   caja(-39,z-1.6,39,z+1.6,alto-.135,alto-.1,0xf8f9f2)
   for(let x=-40;x<40;x+=2)caja(x,z-1.6,x+.065,z+1.6,alto-.25,alto-.13,0xc1b6a7)
   for(const r of [-1,1])for(let k=0;k<7;k++){
    const v=z+r*(1.7+.15*k)
    caja(-40,v,40,v+.086,alto-.35,alto, k%2?0xa07554:0xc39566)
   }
  }
 }
 for(const {x,z,u,v} of vacios[i]){
  caja(x,z,u,v,0,.22,0x31434d)
  for(const a of [x,u])caja(a-.05,z,a+.05,v,1,1.1,gris)
  for(const a of [z,v]){
   caja(x,a-.05,u,a+.05,1,1.1,gris)
   for(let s=x;s<u;s+=1.4)caja(s,a-.03,s+.05,a+.03,.15,1,gris)
  }
  for(const a of [x,u])for(let s=z;s<=v;s+=1.4)caja(a-.02,s,a+.02,s+.05,.15,1,gris)
 }
 if(i===2)for(const {x,z,u,v} of mesas){
  caja(x+.43,z+.6,u-.43,v-.6,0,.72,gris);caja(x,z,u,v,.72,.8,0xe1c59c)
  for(const a of [x-.21,u+.21]){
   caja(a-.23,z+.37,a+.23,v-.37,.01,.43,0x73523c)
   caja(a-.19,z+.37,a+.19,v-.37,.43,.53,0x986844)
  }
 }
 if(!i)for(const {x,z,u,v} of macetas){
  caja(x,z,u,v,.02,.55,0xf4edda);caja(x+.08,z+.08,u-.08,v-.08,.55,.57,0x4a4635)
  for(let k=0;k<26;k++){
   const a=k*2.4,h=1.05+.74*sin(k),l=.84+.19*cos(k*7)
   const p=(r,y,d)=>[x+.6+r*cos(a)-d*sin(a),y,z+.6+r*sin(a)+d*cos(a)]
   t.cara(k%2?0x4b763c:0x7e9e4a,[p(0,.48,0),p(.41,h,-.18),p(l,h+.14,0),p(.4,h,.16)])
  }
 }
}
function construir(T,i,arte){
 const g=new T.Group(),salas=salasVilla[i],alto=alturas[i]
 g.name='Villa Country · '+nivelesVilla[i]
 const mate=map=>new T.MeshBasicMaterial({map,vertexColors:true,side:T.DoubleSide,fog:false})
 const t=taller(T,g,{base:mate(null),marcas:mate(paneles(T,salas)),arte,suelo:mate(suelo(T,i))})
 decorar(t,i,alto)
 for(const b of salas)puesto(t,b,alto)
 t.cerrar()
 for(const m of g.children){m.layers.enable(1);m.castShadow=m.receiveShadow=false}
 return g
}
export function galeriaVilla(T){
 const h=new T.Group(),memoria=new Map()
 let arte
 h.position.set(origen[0],0,origen[1]);h.rotation.y=giro;h.visible=false
 let planta=-1
 const dentro=(x,z)=>{
  if(planta<0)return false
  const [a,b]=localVilla(x,z)
  return abs(a)<40&&abs(b)<32
 }
 const bloqueo=(x,z,r)=>{
  if(planta<0)return false
  const [a,b]=localVilla(x,z)
  return abs(a)+r>=40||abs(b)+r>=32||cajas[planta].some(q=>cerca(q,a,b,r))
 }
 h.userData={interior:iniciosVilla[0],dentro,bloqueo,
  mostrar(p){
   const i=p.recinto==='villa-country'&&p.tipo==='pie'&&iniciosVilla[p.planta-1]?p.planta-1:-1
   h.visible=i>=0
   if(planta===i)return
   if(planta>=0)memoria.get(planta).visible=false
   planta=i
   if(i<0)return
   if(!memoria.has(i)){
    arte??=new T.MeshBasicMaterial({map:expositores(T),vertexColors:true,side:T.DoubleSide,fog:false})
    const g=construir(T,i,arte);memoria.set(i,g);h.add(g)
   }
   memoria.get(i).visible=true
  }}
 return h
}
export function miniVilla(lienzo,p){
 const g=lienzo.getContext('2d'),w=lienzo.width,h=lienzo.height,[x,z]=localVilla(p.x,p.z)
 g.save();g.fillStyle='#181c31';g.fillRect(0,0,w,h)
 g.translate(w*.5,h*.5);g.scale(w/68,w/68);g.rotate(-p.a-giro);g.translate(-x,-z)
 g.fillStyle='#594857';g.fillRect(-40,-32,80,64)
 for(const b of cajas[p.planta-1]){
  g.fillStyle=b.n?'#e1c79e':'#222338';g.fillRect(b.x+.16,b.z+.16,b.u-b.x-.32,b.v-b.z-.32)
  if(b.n){
   g.strokeStyle='#f99867';g.lineWidth=.45;g.beginPath();g.moveTo(b.cx-b.dx,b.cz-b.dz);g.lineTo(b.cx+b.dx,b.cz+b.dz);g.stroke()
  }
 }
 g.restore();g.save();g.translate(w/2,h/2)
 g.beginPath();g.moveTo(0,-22);g.lineTo(16,16);g.lineTo(0,10);g.lineTo(-16,16);g.closePath()
 g.fillStyle='#62fcdc';g.fill();g.strokeStyle='#152033';g.lineWidth=4;g.stroke();g.restore()
}
