import {marcaLocal,acabadoMarca} from './marcas.js'
// Buenavista II. Una única planta visible, materiales compartidos por nivel.
// Las imágenes del centro comercial solo sirven de referencia para el trazado.
import {taller,textura} from './buenavista.js'
import {trazarHuella,ocupa} from './huellas.js'
import {giro,origen,iniciosBuenavista2,nivelesBuenavista2,localBuenavista2,salasBuenavista2,
 bordesBuenavista2,instalacionesBuenavista2,bloqueadoBuenavista2} from './planoBuenavista2.js'
const {cos,sin,min,max,round,ceil,abs,PI}=Math
const cal=0xfffaeb,piedra=0xd6c7b6,luz=0xffefbf,acero=0x8d9698,negro=0x232934,cobre=0xb48a5b
const tonos=[0xb33940,0x537888,0xd9b66b,0xe5e1d7,0x412a31,0x7eaaa3,0x263a56,0xb66455]
const estilo=i=>'#'+i.toString(16).padStart(6,'0')
const colorFrente=b=>parseInt(acabadoMarca(b.n,estilo(b.color??0x544e49)).slice(1),16)
const anchoRotulo=l=>min(l-.15,l>16?7.8:5.55)
function avisos(T,i,salas){
 return textura(T,1024,2048,g=>{
  g.textAlign='center';g.textBaseline='middle'
  for(const {j,n,color,numero,p,tipo} of salas){
   const x=j%2*512,y=Math.floor(j/2)*100
   g.fillStyle=n?acabadoMarca(n,estilo(color)):'#544e49';g.fillRect(x,y,512,100)
   const serif=/Zara|Carlos Nieto|Mario Hernández|Crepes|Oysho|Azulu|Scala|Mont Blanc|Juan Valdez|Fájate|Pepe Ganga/.test(n)
   g.fillStyle=/Frisby|Subway/.test(n)?'#ffdc32':'#fffdf7'
   g.font=(serif?'60px Georgia':'bold 54px Arial')
   const titulo=n?n.length>23?'ZEISS · Ocula Optical':/Zara|Diesel|Jumbo|Review|Oysho|Faces|Subway|Azulu/.test(n)?n.toUpperCase():n:'Local '+numero
   const largo=Math.hypot(p[2]-p[0],p[3]-p[1]),isla=tipo==='isla'||tipo==='joyas'
   const relacion=isla?(largo-.1)/.69:anchoRotulo(largo)/.952
   const escala=relacion*(.046*2048)/(.494*1024)
   if(marcaLocal(g,n,x+10,y+3,numero?397:492,94,escala)){
    if(numero){
     g.fillStyle='#19191c';g.fillRect(x+412,y+47,93,47)
     g.fillStyle='#fff7d9';g.font='bold 15px Arial'
     g.fillText(nivelesBuenavista2[i],x+458,y+59,84)
     g.font='bold 19px Arial';g.fillText(numero,x+458,y+81,84)
    }
    continue
   }
   g.fillText(titulo,x+256,y+(numero&&n?36:50),468)
   if(numero&&n){
    g.fillStyle='#fff7d9';g.font='bold 21px Arial'
    g.fillText(nivelesBuenavista2[i]+'   ·   '+numero,x+256,y+81,420)
   }
  }
 })
}
function losa(T){
 return textura(T,512,512,g=>{
  g.fillStyle='#b4ab9d';g.fillRect(0,0,512,512)
  for(let i=0;i<8;i++)for(let j=0;j<8;j++){
   g.fillStyle=['#e4dbc9','#e8deca','#e5ddcd','#e9decb'][(i*17+j*3+i*j)%4]
   g.fillRect(i*64,j*64,63,63)
  }
  g.strokeStyle='#bc9e75';g.lineWidth=5;g.strokeRect(5,5,502,502)
  for(let k=0;k<6200;k++){
   g.fillStyle=k%2?'#ffffff36':'#ad8f6928'
   g.fillRect((k*51.37)%512,(k*k*21.96)%512,1.8,1.5)
  }
 })
}
function perimetro(t,p,f){
 for(let j=0;j<p.length;j+=2){
  const k=(j+2)%p.length
  f(t.fachada([p[j],p[j+1]],[p[k],p[k+1]]),j)
 }
}
function rotulo(t,f,b,y,h,ancho){
 const x=(f.l-ancho)/2,w=x+ancho
 const u=b.j%2*.5+.003,v=1-(Math.floor(b.j/2)*100+98)/2048
 const {p,caja}=f
 caja(x-.03,w+.03,y-.035,y+h+.035,0,.114,b.n?colorFrente(b):negro)
 t.cara(0xffffff,[p(x,y,.12),p(w,y,.12),p(w,y+h,.12),p(x,y+h,.12)],'letras',
  [u,v,u+.494,v,u+.494,v+.046,u,v+.046])
}
function maniqui(t,f,q,col,v){
 const {caja,p}=f
 const silueta=(pts,d,c)=>t.cara(c,pts.map(([x,y])=>p(q+x,y,d)))
 caja(q-.4,q+.4,.16,.32,-1.09,-.22,0xeedac3)
 for(const s of [-1,1]){
  const x=q+.115*s
  caja(x-.058,x+.058,.32,1.14,-.65,-.55,v?cal:0x374254)
  caja(x-.091,x+.091,.31,.41,-.71,-.44,negro)
  silueta([[s*.19,1.7],[s*.27,1.65],[s*.37,.99],[s*.29,1],[s*.19,1.45]],-.56,cal)
 }
 silueta([[-.16,1.36],[-.26,1.72],[0,1.8],[.26,1.72],[.16,1.36]],-.5,col)
 const w=v?.39:.2
 silueta([[-.16,1.36],[.16,1.36],[w,v?.78:1.07],[-w,v?.78:1.07]],-.5,col)
 caja(q-.065,q+.065,1.74,1.94,-.62,-.55,cal)
 silueta(Array.from({length:14},(_,j)=>[.131*cos(j*PI/7),1.978+.176*sin(j*PI/7)]),-.51,cal)
}
function escaparate(t,f,b,k,a,w){
 const {caja,panel,p}=f,{tipo,j}=b
 const q=(a+w)/2,r=k+j,col=tonos[r%8],comida=tipo==='comida'
 panel(a,w,.15,3.04,-1.42,comida?0x644536:r%2?0x445961:0x394b55)
 panel(a+.07,w-.07,2.815,2.87,-1.23,luz)
 if(comida){
  caja(a,w,.13,1.02,-1.33,-.1,0xaa6c43)
  caja(a,w,1.02,1.14,-1.33,.02,cal)
  panel(a+.04,w-.04,1.89,2.73,-.77,negro)
  for(const s of [-1,1]){
   const x=q+s*(w-a)*.225
   if(/Burger|Subway/.test(b.n)){
    const bocado=[0xe69932,0x72a153,0x804022,0xd9642d,0xffc56d]
    for(let m=0;m<5;m++)panel(x-.208,x+.208,2.31+.052*m,2.365+.052*m,-.752,bocado[m])
   }else for(const [R,c] of [[.209,cal],[.18,r%2?0xeaaa48:0xc2623a]]){
    t.cara(c,Array.from({length:14},(_,e)=>p(x+R*cos(e*PI/7),2.45+R*sin(e*PI/7),R>.2?-.755:-.74)))
   }
   for(let h=0;h<2;h++)panel(x-.18,x+.18,2+h*.07,2.02+h*.07,-.73,h?cal:luz)
  }
  if(k%3===1){
   caja(q-.34,q+.34,1.14,1.72,-1.09,-.65,0x9c9b91)
   panel(q-.29,q+.29,1.27,1.61,-.64,0x564c42)
   for(let v=0;v<3;v++)panel(q-.235+.18*v,q-.122+.18*v,1.29,1.47,-.63,cal)
  }else if(k%3===0){
   caja(q-.225,q+.225,1.14,1.49,-.76,-.57,negro)
   panel(q-.18,q+.18,1.19,1.44,-.56,0x9fcbd1)
  }
  for(let v=0;v<7;v++){
   const x=a+(w-a)*(v+.5)/7
   panel(x-.016,x+.016,.13,1.02,-.09,0x8e5537)
  }
 }else if(tipo==='moda'){
  panel(a+.04,w-.04,.29,2.58,-1.33,r%2?0x9d8170:0x72848f)
  for(let m=0;m<7;m++){
   const x=a+(m+.5)*(w-a)/7
   panel(x-.074,x+.074,.78+.04*(m%3),1.98,-1.26,tonos[(m+j)%8])
  }
  panel(a+.06,w-.06,2,2.05,-1.21,cobre)
  if(k%3===1&&f.l>6.2){
   caja(a+.15,w-.15,.16,.61,-1.09,-.26,0xd0b79a)
   for(let m=0;m<4;m++){
    const h=.61+.1*m
    caja(q-.41,q+.41,h,h+.095,-.96,-.4,tonos[(m+r)%8])
   }
  }else maniqui(t,f,q,col,r%3)
 }else if(tipo==='banco'||tipo==='gym'||tipo==='cama'){
  const h=tipo==='cama'?.73:1.03
  caja(a+.045,w-.045,.15,h,-1.32,-.19,0xac8a70)
  caja(a+.04,w-.04,h,h+.14,-1.32,-.14,cal)
  if(tipo==='cama'){
   caja(a+.12,w-.12,h+.13,h+.33,-1.27,-.35,0xddd9cd)
   caja(a+.25,w-.25,h+.31,h+.5,-1.22,-.88,cal)
  }else{
   caja(q-.36,q+.36,1.16,1.66,-.88,-.79,negro)
   panel(q-.32,q+.32,1.22,1.6,-.77,0x80b4ce)
   for(let v=0;v<4;v++)panel(q-.24,q+.18,1.28+.07*v,1.31+.07*v,-.76,cal)
  }
 }else{
  const baldas=tipo==='maletas'?3:5,libros=tipo==='libros',zapatos=tipo==='zapatos'
  for(let y=0;y<baldas;y++){
   const h=.26+y*(2.31/baldas)
   caja(a+.04,w-.04,h,h+.053,-1.32,-.44,0xc8ae8f)
   const total=libros?11:zapatos||tipo==='maletas'?3:6
   for(let m=0;m<total;m++){
    const x=a+(m+.5)*(w-a)/total,c=tonos[(r+y*3+m)%8]
    const d=(w-a)/total*(zapatos?.35:.31)
    const alto=h+.28+.11*abs(sin(r+y+m))+(tipo==='maletas'?.29:0)
    if(zapatos){
     t.cara(c,[p(x-d,h+.09,-.6),p(x+d,h+.09,-.6),p(x+d,h+.32,-.6),p(x-d,h+.19,-.6)])
     panel(x-d,x+d,h+.055,h+.11,-.55,cal)
    }else{
     panel(x-d,x+d,h+.051,alto,-.63,c)
     panel(x-d*.74,x+d*.74,h+.12,h+.144,-.61,cal)
     if(tipo==='maletas')caja(x-d*.4,x+d*.4,alto,alto+.034,-.92,-.68,acero)
    }
   }
  }
 }
}
function local(t,b,H){
 const {p:q,n,tipo}=b,color=colorFrente(b)
 const isla=tipo==='isla'||tipo==='joyas'
 const f=t.fachada([q[0],q[1]],[q[2],q[3]]),{panel,p,caja,l}=f
 perimetro(t,q,({panel,l},j)=>{
  if(j===0&&!isla)return
  panel(0,l,0,isla?1.06:H,-.012,isla?color:piedra)
  panel(0,l,.03,.17,.012,0x766f62)
  if(!isla){
   panel(0,l,3.12,4.15,.01,n?color:0x736e68)
   panel(0,l,4.16,4.21,.01,luz)
   panel(0,l,.4,2.87,.01,0x50616a)
   for(let a=.1;a<l;a+=1.64)panel(a,a+.04,.4,2.87,.025,acero)
  }
 })
 if(isla){
  t.planta(Array.from({length:q.length/2},(_,i)=>[q[2*i],q[2*i+1]]),1.06,cal)
  caja(.04,l-.04,1,1.12,-1,.07,cal)
  for(const x of [.16,l-.23])caja(x,x+.07,1,2.55,-.25,-.14,acero)
  for(let k=0;k<4;k++){
   const x=(k+.5)*l/4
   caja(x-.23,x+.23,1.12,1.49,-1.02,-.67,negro)
   panel(x-.18,x+.18,1.15,1.45,-.66,k%2?luz:0x9dd4d6)
  }
  rotulo(t,f,b,2.07,.69,l-.1)
  return
 }
 panel(0,l,4.14,H,-.018,piedra)
 caja(0,l,3.08,4.14,-.16,.018,n?color:0x544e49)
 caja(0,l,.015,.16,-1.43,.014,negro)
 caja(0,l,4.15,4.24,-.13,.18,cal)
 caja(.03,l-.03,3.005,3.08,-1.44,.14,luz)
 rotulo(t,f,b,3.13,.952,anchoRotulo(l))
 if(!n){
  panel(0,l,.16,3.1,-.08,0xbab4aa)
  for(let k=.23;k<3;k+=.126)panel(0,l,k,k+.012,-.07,0x8d897d)
  return
 }
 const paños=max(2,round(l/1.85)),paso=l/paños
 for(let k=0;k<paños;k++){
  const a=k*paso,w=a+paso
  escaparate(t,f,b,k,a,w)
  if(tipo==='comida')continue
  t.cara(0xa6cad2,[p(a,.16,-.045),p(w,.16,-.045),p(w,3.03,-.045),p(a,3.03,-.045)],'cristal')
  if(k%2)t.cara(0xffffff,[p(a+.11,.43,-.04),p(a+.26,.43,-.04),p(w-.12,2.86,-.04),p(w-.27,2.86,-.04)],'cristal')
  caja(a,a+.043,.15,3.05,-.27,.012,acero)
 }
 for(const a of [.02,l-.13])caja(a,a+.11,.15,3.08,-1.43,.04,0x665948)
}

function servicio(t,{tipo,p:q},H){
 const puntos=Array.from({length:q.length/2},(_,i)=>[q[2*i],q[2*i+1]])
 if(tipo==='mesa'){
  const {l,caja,panel}=t.fachada(puntos[0],puntos[1]),c=l*.5
  caja(c-.085,c+.085,0,.74,c-.085,c+.085,acero)
  caja(c-.48,c+.48,.71,.78,c-.46,c+.46,cal)
  for(const s of [-1,1]){
   const x=c+.76*s
   caja(x-.23,x+.23,.42,.5,c-.24,c+.24,0xc59964)
   caja(x+s*.25-.04,x+s*.25+.04,.48,.94,c-.25,c+.25,0xb07a50)
   for(const m of [-1,1])caja(x+m*.17-.023,x+m*.17+.023,.03,.42,c-.2,c+.2,0x595959)
  }
 }else if(tipo==='maceta'){
  const x=(q[0]+q[20])/2,z=(q[1]+q[21])/2
  perimetro(t,q,({l,panel,caja})=>{
   panel(0,l,.035,.63,0,0xc69e76)
   caja(-.02,l+.02,.58,.69,-.035,.035,cal)
  })
  t.planta(puntos,.61,0x433225)
  for(let k=0;k<34;k++){
   const a=k*2.4,d=.62+.28*cos(k),h=1.69+.63*sin(k*4)
   const p=(w,y,v)=>[x+w*cos(a)-v*sin(a),y,z+w*sin(a)+v*cos(a)]
   t.cara(k%2?0x58864e:0x89a153,[p(0,.6,0),p(d*.43,h*.85,.17),p(d,h,0),p(d*.52,h*.84,-.18)])
  }
 }else if(tipo==='patio'){
  t.planta(puntos,.032,0x425961)
  const x=(q[0]+q[20])/2,z=(q[1]+q[21])/2
  t.planta(puntos.map(([u,v])=>[x+(u-x)*.86,z+(v-z)*.86]),.04,0x68808a)
  perimetro(t,q,({l,panel,caja},k)=>{
   caja(0,l,.015,.21,-.06,.06,acero)
   panel(0,l,.2,1.07,0,0x92cde4,'cristal')
   if(k%4===0)caja(0,.067,.19,1.15,-.05,.05,acero)
   caja(0,l,1.07,1.15,-.07,.07,0x654a3d)
   caja(0,l,H-.36,H,-.1,.1,piedra)
   panel(0,l,H-.33,H-.27,.11,luz)
  })
  t.planta(puntos,H-.13,0xc6e7e9)
 }else if(tipo==='ascensor'){
  perimetro(t,q,({l,panel,caja})=>{
   panel(0,l,0,H,0,0xc8b89e)
   panel(.2,l-.2,.02,2.68,.03,0x545457)
   for(let m=0;m<2;m++){
    const x=.28+(l-.56)*m/2
    panel(x,x+(l-.59)/2,.04,2.59,.05,m?0x969c9c:0xa9afaf)
   }
   panel(l*.5-.35,l*.5+.35,2.8,3.07,.03,negro)
   for(const s of [-1,1])panel(l*.5+s*.11-.032,l*.5+s*.11+.032,2.87,3.01,.053,s<0?0xff5943:0x88f7bc)
   caja(-.01,l+.01,3.29,3.37,-.01,.1,cobre)
  })
 }else{
  const f=t.fachada(puntos[0],puntos[1]),{l,p,panel,caja}=f
  const ancho=Math.hypot(q[2]-q[4],q[3]-q[5])
  // La inclinación está contenida en el rectángulo de la escalera.
  const sentido=((q[4]-q[2])*(q[1]-q[3])+(q[5]-q[3])*(q[2]-q[0]))>=0?1:-1
  const d=ancho*sentido
  for(let j=0;j<20;j++){
   const x=l*j/20,u=l*(j+1)/20,y=(H-.88)*j/19
   t.cara(0x728087,[p(x,y),p(u,y),p(u,y,d),p(x,y,d)])
   t.cara(0xa0a7a6,[p(u,y),p(u,y,d),p(u,y+(H-.88)/19,d),p(u,y+(H-.88)/19)])
  }
  for(const D of [0,d]){
   t.cara(0x879799,[p(0,.02,D),p(l,.02,D),p(l,H-.71,D),p(0,.24,D)])
   t.cara(0xbee6ec,[p(0,.2,D),p(l,H-.73,D),p(l,H,D),p(0,.94,D)],'cristal')
   t.cara(negro,[p(0,.94,D),p(l,H,D),p(l,H-.09,D),p(0,.85,D)])
  }
 }
}
function construir(T,i,piso){
 const g=new T.Group(),salas=salasBuenavista2[i],borde=bordesBuenavista2[i],H=i===3?5.92:5.45
 const mate=(map=null,opts={})=>new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide,fog:false,map,...opts})
 g.name='Buenavista II · '+nivelesBuenavista2[i]
 const t=taller(T,g,{base:mate(),letras:mate(avisos(T,i,salas)),suelo:mate(piso),cristal:mate(null,{transparent:true,opacity:.13,depthWrite:false})})
 t.cara(0xffffff,[[-68,0,47],[135,0,47],[135,0,-54],[-68,0,-54]],'suelo',[0,0,28,0,28,14,0,14])
 t.cara(0xf6f0e4,[[-68,H,47],[135,H,47],[135,H,-54],[-68,H,-54]])
 perimetro(t,borde,({l,panel,caja})=>{
  panel(0,l,0,H,0,piedra)
  panel(0,l,.02,.21,.01,0x827865)
  panel(0,l,3.18,3.24,.012,cobre)
  panel(0,l,3.26,3.38,.012,luz)
  const m=ceil(l/2.7)
  for(let k=0;k<m;k++){
   const a=k*l/m
   panel(a+.09,a+l/m-.09,.39,3.04,.02,k%2?0x7e99a1:0x77929f)
   caja(a,a+.075,.15,3.17,-.03,.05,acero)
  }
 })
 // Paños luminosos orientados con el eje longitudinal de la galería.
 const p=t.fachada([-55,19],[132,-37])
 for(let d=-29;d<48;d+=5.2)for(let k=0;k<194;k+=6.25){
  const v=(x,z,y)=>p.p(x,y,d+z)
  if(!ocupa(borde,v(k,0,0)[0],v(k,0,0)[2],0))continue
  for(const [a,w,h,c] of [[.52,4.8,H-.03,0xdbcdb9],[.44,4.66,H-.04,0xfffbe0],[.34,4.59,H-.05,0xffffff]]){
   t.cara(c,[v(k,-a,h),v(k+w,-a,h),v(k+w,a,h),v(k,a,h)])
  }
 }
 for(const b of salas)local(t,b,H)
 for(const b of instalacionesBuenavista2[i])servicio(t,b,H)
 t.cerrar()
 for(const m of g.children){m.layers.enable(1);m.castShadow=m.receiveShadow=false}
 return g
}
export function galeriaBuenavista2(T){
 const h=new T.Group(),memoria=[]
 let planta=-1,piso
 h.position.set(origen[0],0,origen[1]);h.rotation.y=giro;h.visible=false
 h.userData={
  interior:iniciosBuenavista2[0],
  dentro(x,z){return planta>=0&&ocupa(bordesBuenavista2[planta],...localBuenavista2(x,z),0)},
  bloqueo(x,z,r){return planta>=0&&bloqueadoBuenavista2(planta,...localBuenavista2(x,z),r)},
  mostrar(p){
   const i=p.recinto==='buenavista-2'&&p.tipo==='pie'&&iniciosBuenavista2[p.planta-1]?p.planta-1:-1
   h.visible=i>=0
   if(i===planta)return
   if(planta>=0)memoria[planta].visible=false
   planta=i
   if(i<0)return
   if(!memoria[i]){
    piso??=losa(T)
    memoria[i]=construir(T,i,piso)
    h.add(memoria[i])
   }
   memoria[i].visible=true
  }
 }
 return h
}
export function miniBuenavista2(lienzo,p){
 const g=lienzo.getContext('2d'),w=lienzo.width,h=lienzo.height,i=p.planta-1
 const [x,z]=localBuenavista2(p.x,p.z)
 g.save();g.fillStyle='#171f31';g.fillRect(0,0,w,h)
 g.translate(w/2,h/2);g.scale(w/72,w/72);g.rotate(-p.a-giro);g.translate(-x,-z)
 function pintar(q,c){
  g.beginPath();trazarHuella(g,q);g.fillStyle=c;g.fill()
  g.lineWidth=.25;g.strokeStyle='#343040';g.stroke()
 }
 pintar(bordesBuenavista2[i],'#655352')
 for(const b of instalacionesBuenavista2[i])pintar(b.p,b.tipo==='patio'?'#1d3341':'#27283b')
 for(const b of salasBuenavista2[i]){
  pintar(b.p,b.n?'#eed6a4':'#918375')
  if(!b.n)continue
  const l=min(1.4,b.ancho*.41)
  g.beginPath();g.moveTo(b.cx-l*b.dx,b.cz-l*b.dz);g.lineTo(b.cx+l*b.dx,b.cz+l*b.dz)
  g.lineWidth=.56;g.strokeStyle='#ff9559';g.stroke()
 }
 g.restore();g.save();g.translate(w/2,h/2);g.beginPath()
 g.moveTo(0,-22);g.lineTo(16,16);g.lineTo(0,10);g.lineTo(-16,16);g.closePath()
 g.fillStyle='#62fcdc';g.fill();g.strokeStyle='#152033';g.lineWidth=4;g.stroke();g.restore()
}
