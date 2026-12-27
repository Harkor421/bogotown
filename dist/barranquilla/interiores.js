// Recintos visitables dentro de las huellas exteriores. Dimensiones de trabajo en metros.
// Los paños, mosaicos, vitrinas y acabados son originales. Ver REFERENCIAS.md.
import {taller,textura} from './buenavista.js'
const {sin,cos,PI,hypot,abs,max,min}=Math
const marfil=0xfff9ed,nieve=0xffffff,acero=0xa7b0b9,metal=0x2d3037,carbon=0x191d26,laton=0xb98849
const lados=[-1,1]
const ficha={
 buenavista:[-3027,-1445,-.594,14,35,26,-.127],
 mallplaza:[-3057,-1709,1.133,16,35,14,-.109],
 catedral:[1028,1272,1.18,16,35,18,-.132]
}
export function ambientar(T,h,id){
 if(!ficha[id])return
 const [X,Z,a,W,L,inicio,elevacion]=ficha[id],c=cos(a),s=sin(a),iglesia=id==='catedral'
 const previo=h.userData.bloqueo||((x,z,r,y)=>y<48&&hypot(x-X,z-Z)<48+r)
 const g=new T.Group(),cajas=[]
 g.name='Interior · '+id;g.visible=false
 if(!iglesia){g.position.set(X,0,Z);g.rotation.y=a}
 h.add(g)
 function dentro(x,z){
  const u=x-X,v=z-Z
  return abs(c*u-s*v)<=W&&abs(s*u+c*v)<=L
 }
 function preparar(){
  if(g.children.length)return
  const obra=estudio(T,g,cajas)
  if(iglesia)nave(obra)
  else galeria(obra,id==='mallplaza',W,L)
  obra.cerrar()
  for(const m of g.children){m.castShadow=false;m.receiveShadow=false}
 }
 h.userData.interior={x:X+s*inicio,z:Z+c*inicio,a:-a,elevacion}
 h.userData.dentro=dentro
 h.userData.mostrar=(x,z,pie)=>{
  g.visible=pie&&dentro(x,z)
  if(g.visible)preparar()
 }
 h.userData.bloqueo=(x,z,r=0,y=0)=>{
  if(y>3.6||!dentro(x,z))return previo(x,z,r,y)
  preparar()
  const u=abs(c*(x-X)-s*(z-Z)),v=s*(x-X)+c*(z-Z)
  if(u+r>W-.32||abs(v)+r>L-.35)return true
  return cajas.some(([a,b,w,d])=>abs(u-a)<w+r&&abs(v-b)<d+r)
 }
}
function estudio(T,g,cajas){
 const m=(map,extras)=>new T.MeshBasicMaterial({side:T.DoubleSide,vertexColors:true,map:map||null,...extras})
 const sombreado=new Map()
 function tono(col,k){
  const key=col*200+k
  if(!sombreado.has(key))sombreado.set(key,new T.Color(col).multiplyScalar(k/100).getHex())
  return sombreado.get(key)
 }
 const mats={base:m(),vidrio:m(null,{transparent:true,opacity:.24,depthWrite:false})}
 const t=taller(T,g,mats),{cara}=t
 function mapa(n,w,h,pintar,extra){mats[n]=m(textura(T,w,h,pintar),extra)}
 mapa('contacto',128,128,g=>{
  const d=g.createRadialGradient(64,64,1,64,64,63)
  d.addColorStop(0,'#231829bf');d.addColorStop(.57,'#38263070');d.addColorStop(1,'#42303f00')
  g.fillStyle=d;g.fillRect(0,0,128,128)
 },{transparent:true,depthWrite:false})
 const panel=(p,m,col=nieve,u=1,v=1)=>cara(col,p,m,[0,0,u,0,u,v,0,v])
 function suelo(x,z,y,w,d,col,m,u,v){
  const p=[[x-w/2,y,z+d/2],[x+w/2,y,z+d/2],[x+w/2,y,z-d/2],[x-w/2,y,z-d/2]]
  if(m)panel(p,m,col,u,v);else cara(col,p)
 }
 function caja(x,y,z,w,h,d,col){
  const p=(i,j,k)=>[x+i*w/2,y+j*h/2,z+k*d/2]
  suelo(x,z,y+h/2,w,d,col);suelo(x,z,y-h/2,w,d,tono(col,64))
  for(const i of lados){
   cara(tono(col,i>0?82:73),[p(i,-1,-1),p(i,-1,1),p(i,1,1),p(i,1,-1)])
   cara(tono(col,i>0?92:78),[p(-1,-1,i),p(1,-1,i),p(1,1,i),p(-1,1,i)])
  }
 }
 function torno(x,y,z,r,R,h,col,n=12){
  const p=(i,t)=>[x+(t?R:r)*cos(i*2*PI/n),y+t*h,z+(t?R:r)*sin(i*2*PI/n)]
  for(let i=0;i<n;i++){
   cara(tono(col,Math.round(77+21*cos(PI*2*i/n-1))),[p(i,0),p(i+1,0),p(i+1,1),p(i,1)])
   cara(col,[p(i,1),p(i+1,1),[x,y+h,z]])
   cara(tono(col,65),[p(i,0),p(i+1,0),[x,y,z]])
  }
 }
 const fijo=(x,z,w,d)=>cajas.push([abs(x),z,w*.5,d*.5])
 const sombra=(x,z,w,d)=>suelo(x,z,.094,w,d,nieve,'contacto')
 return {mapa,caja,cara,panel,suelo,torno,sombra,fijo,cerrar:t.cerrar}
}
function pavimento({mapa,suelo},w,d,color){
 mapa('baldosa',512,512,g=>{
  g.fillStyle=color;g.fillRect(0,0,512,512)
  for(let i=0;i<8;i++)for(let j=0;j<8;j++){
   g.fillStyle=(i+j)%2?'#7155550b':'#ffffee0c';g.fillRect(64*i,64*j,64,64)
   g.strokeStyle='#33162735';g.lineWidth=.72;g.strokeRect(i*64,j*64,64,64)
  }
  for(let i=1;i<14000;i++){
   g.fillStyle=i%2?'#fffaf539':'#62433624';g.fillRect(256+255*cos(i*48.36),i*99.137%512,1+i%2,1)
  }
  const b=g.createLinearGradient(0,0,512,0)
  for(const [x,c] of [[0,'#00000004'],[.37,'#fff6d629'],[.41,'#fff8de45'],[.64,'#fff9e619'],[1,'#00000004']])b.addColorStop(x,c)
  g.fillStyle=b;g.fillRect(0,0,512,512)
 })
 suelo(0,0,.081,2*w,2*d,nieve,'baldosa',w/3.2,d/3.2)
}
function comercio({mapa},mercado){
 // Atlas de escaparates con percheros, estanterías, maniquíes y reflejos.
 const marcas=mercado?['SALINA','Café del Sol','B A H Í A','COSTA','ARENA','Brisa','LINO','PACÍFICO']:['M A R E A','AUREA','Nácar','BAZAR','MARINA','Trópico','BRUMA','ORO']
 mapa('local',2048,1024,g=>{
  for(let j=0;j<8;j++){
   g.save();g.translate(j%4*512,Math.floor(j/4)*512)
   const color=['#272433','#b26b44','#49747f','#c98563','#444145','#bb7655','#536860','#9a6456'][j]
   const fondo=g.createLinearGradient(0,0,0,512)
   for(const [a,c] of [[0,'#231f29'],[.29,'#6b534b'],[.58,'#ebbd89'],[.89,'#efcd9c'],[1,'#796256']])fondo.addColorStop(a,c)
   g.fillStyle=fondo;g.fillRect(0,0,512,512);g.fillStyle=color;g.fillRect(0,0,512,104)
   g.shadowColor='#fff3cd';g.shadowBlur=8;g.fillStyle='#fff8e5';g.textAlign='center';g.font=(j%3?'bold 54px Georgia':'500 55px system-ui')
   g.fillText(marcas[j],256,75,440);g.shadowBlur=0
   for(let k=0;k<7;k++){
    g.fillStyle='#fff3c9';g.fillRect(33+k*72,115,12,4)
    g.fillStyle='#3e262842';g.fillRect(32+k*72,175,65,228)
    for(let i=0;i<6;i++){
     g.fillStyle='#543c36';g.fillRect(32+k*72,192+i*38,68,4)
     g.fillStyle='#ffe4a9';g.fillRect(32+k*72,196+i*38,68,2)
     for(let n=0;n<4;n++){
      g.fillStyle=[color,'#f5ddac','#734233','#1b2939','#b93e36','#dedbd2'][(i*13+3*k+n+j)%6]
      const h=9+(j*27+i*k+n*4)%16
      g.fillRect(36+k*72+n*15,192+i*38-h,13,h)
     }
    }
   }
   for(const x of [78,396]){
    g.fillStyle='#f6d9b8';g.beginPath();g.ellipse(x,237,14,20,0,0,PI*2);g.fill()
    for(const s of lados){g.fillRect(x+11*s-6,323,12,106);g.fillRect(x+32*s-5,269,10,89)}
    g.fillStyle=j%2?'#ddd7ba':color;g.beginPath();g.moveTo(x-39,264);g.lineTo(x+39,264);g.lineTo(x+24,321);g.lineTo(x+44,383);g.lineTo(x-44,383);g.lineTo(x-24,321);g.closePath();g.fill()
    g.fillStyle='#402e28';g.fillRect(x-48,426,96,20)
   }
   g.fillStyle='#b7e5e935';g.fillRect(0,104,512,408)
   for(let k=0;k<5;k++){
    g.fillStyle='#b7eaf22b';g.beginPath();g.moveTo(145*k,104);g.lineTo(145*k+56,104);g.lineTo(145*k-77,512);g.lineTo(145*k-133,512);g.fill()
   }
   g.restore()
  }
 })
}
function galeria(o,mp,W,L){
 const {mapa,caja,cara,panel,suelo,torno,sombra,fijo}=o
 pavimento(o,W,L,mp?'#a08c80':'#e5dace')
 comercio(o,mp)
 const alto=5.6,hueco=mp?9:6.5,pisos=mp?2:3
 for(const s of lados){
  for(let i=0;i<70;i++){
   const z=i-L+.5,a=mp?4.2:3.9+.98*cos(i*.17)
   suelo(s*a,z,.083,mp?.075:.31,1.03,mp?laton:0x444048)
   if(!mp)suelo(s*(a+.26),z,.084,.032,1,0x443e3f)
  }
  for(let k=0;k<pisos;k++){
   const y=k*alto
   for(let j=0;j<10;j++){
    const z=j*7-L,pt=(v,h)=>[s*(W-.1),y+h,z+v*s+3.5]
    const n=(3*j+k+(s+1)*2)%8,u=(n%4)*.25+.001,v=.5-(n>>2)*.5+.001
    cara(nieve,[pt(-3.5,0),pt(3.5,0),pt(3.5,5.2),pt(-3.5,5.2)],'local',[u,v,u+.248,v,u+.248,v+.498,u,v+.498])
    for(let i=0;i<4;i++)caja(s*(W-.15),y+2.09,z+i*1.75,i?.12:.32,4.16,i?.048:.32,i?metal:marfil)
    caja(s*(W-.18),y+4.18,z+3.5,.17,.15,7,metal)
    caja(s*(W-.3),y+5.08,z+3.5,.22,.061,7,0xffeb9f)
    const b=hueco+(mp?0:.85*cos(.9*j))
    const e=hueco+(mp?0:.85*cos(.9*(j+1)))
    const borde=(r,h,d=0)=>[s*((r?e:b)+d),y+alto+h,z+7*r]
    for(const [a,f,t] of [[-.54,0,marfil],[-.44,-.39,laton],[.01,.93,0x8cccdc],[.92,1,metal]]){
     const d=f<0?-.015:0
     cara(t,[borde(0,a,d),borde(1,a,d),borde(1,f,d),borde(0,f,d)],a===.01?'vidrio':'base')
    }
    for(const h of [-.54,0]){
     cara(h?0xc9bdad:0xf2eee5,[borde(0,h),borde(1,h),[s*W,y+alto+h,z+7],[s*W,y+alto+h,z]])
    }
    for(let i=0;i<5;i++){
     const d=b+(e-b)*i/5
     if(k+1<pisos)caja(s*d,y+alto+.48,z+i*1.4,.062,.95,.06,acero)
     for(const n of [1.16,4.14])suelo(s*(d+n),z+i*1.4,y+alto-.55,.19,.19,0xffffdd)
    }
    if(!mp&&j%2===0){
     const x=s*9.42
     torno(x,y,z,.48,.48,5.12,0x36343b);torno(x,y,z,.55,.55,.29,acero)
     torno(x,y+4.62,z,.5,.7,.42,0xe1ded8)
     if(!k){sombra(x,z,2.7,2.7);fijo(x,z,1.05,1.05)}
    }
   }
  }
  caja(0,9.9,s*L,2*W,20,.31,mp?0x493734:0xe7daca)
  for(let i=-3;i<=3;i++){
   caja(i*2,2.03,s*(L-.21),1.97,4,.13,metal)
   caja(i*2,2.04,s*(L-.29),1.83,3.75,.05,i%2?0x426375:0x71868c)
   caja(i*2+.76,1.45,s*(L-.33),.07,1.76,.08,acero)
  }
 }
 if(mp){mercado(o);return}
 // La bóveda se apoya sobre la última galería. Perfiles curvos y lunetos en los extremos.
 const arco=(i,z,r=1)=>[7.5*cos(i*PI/22)*r,16.45+5.37*sin(i*PI/22)*r,z]
 for(let j=0;j<28;j++){
  const z=-L+2.5*j
  for(let i=0;i<22;i++){
   cara([0xc2dfe6,0xe5f7ff,0xcde5ee,0xeefaff][i%4],[arco(i,z),arco(i+1,z),arco(i+1,z+2.5),arco(i,z+2.5)])
   cara(0xb9a78c,[arco(i,z,.989),arco(i+1,z,.989),arco(i+1,z+.1,.989),arco(i,z+.1,.989)])
   cara(marfil,[arco(i,z,.99),arco(i+.12,z,.99),arco(i+.12,z+2.5,.99),arco(i,z+2.5,.99)])
   if(j===0)for(const s of lados){
    const v=s*(L-.24)
    cara(i%2?0xadc4c9:0xcfdee3,[[0,16.45,v],arco(i,v),arco(i+1,v)])
    cara(marfil,[[0,16.42,v-s*.02],arco(i,v-s*.02),arco(i+.17,v-s*.02)])
   }
  }
 }
 for(const z of [-20,13])for(const y of [5.6,11.2]){
  caja(0,y-.23,z,15,.46,3.65,marfil)
  for(const s of lados){
   const v=z+s*1.8
   cara(0x86b4c8,[[-7,y,v],[7,y,v],[7,y+1,v],[-7,y+1,v]],'vidrio')
   caja(0,y+1,v,14,.09,.12,metal)
   for(let i=-5;i<=5;i++)caja(i*1.32,y+.5,v,.047,1,.053,acero)
  }
  for(let i=-3;i<=3;i++)suelo(2*i,z,y-.47,.25,.25,nieve)
 }
 for(const s of lados)for(const z of [-26,-11,5,20,29]){
  const x=s*5.88
  sombra(x,z,3.7,6.89);caja(x,.39,z,1.15,.64,4.86,marfil);fijo(x,z,1.3,4.91)
  caja(x,.71,z,1.04,.05,4.61,0x382a26);caja(x-s*.72,.54,z,.48,.1,4.1,0x89533d);fijo(x-s*.72,z,.5,4.12)
  for(let k=-4;k<=4;k++)palma(o,x,.69,z+k*.49,k===0?1.23:.56)
 }
 // Dos bandas de peldaños entre el primer paso elevado y la plaza.
 for(const s of lados){
  const x=s*1.08
  fijo(x,-13,2.15,11.7);sombra(x,-8,3,6)
  for(let i=0;i<32;i++){
   const z=-7.38-i*.35,y=.1+(i+1)*.172
   caja(x,y-.1,z,1.7,.2,.35,0x555860);caja(x,y+.002,z+.15,1.65,.012,.032,0xf5c33e)
  }
  for(const k of lados){
   const pt=(v,h)=>[x+k*.92,.1+5.5*v+h,-7.19-11.21*v]
   for(const [y,Y,col,mat] of [[-.91,0,acero],[0,1,0x7ca2b5,'vidrio'],[.93,1.03,carbon]]){
    cara(col,[pt(0,y),pt(1,y),pt(1,Y),pt(0,Y)],mat)
   }
  }
 }
}
function palma({cara},x,y,z,r){
 for(let i=0;i<17;i++){
  const a=i*2.4,d=r*(.54+.19*sin(13*i)),h=r*(.66+.28*cos(i))
  const p=(q,v,s)=>[x+d*q*cos(a)+s*r*sin(a),y+h*v,z+d*q*sin(a)-s*r*cos(a)]
  const color=[0x548040,0x275338,0x68934b,0x8ca94b,0x3a6539][i%5]
  cara(color,[p(0,0,0),p(.52,1,-.108),p(1,.76,0),p(.52,1,.108)])
 }
}
function mercado(o){
 const {mapa,cara,panel,torno,caja,suelo,fijo,sombra}=o
 mapa('verde',1024,256,g=>{
  g.fillStyle='#152c23';g.fillRect(0,0,1024,256)
  for(let i=0;i<27000;i++){
   const x=i*13.7935%1024,y=i*37.53%256
   g.fillStyle=['#557e37','#38582b','#5e802b','#253e27','#2a5025','#819643'][i%6]
   g.beginPath();g.ellipse(x,y,2.8,6.2,1.25*cos(i),0,2*PI);g.fill()
  }
  g.fillStyle='#fff5c9';g.shadowColor='#ffca7a';g.shadowBlur=18
  g.font='500 144px system-ui';g.textAlign='center';g.fillText('el mercado',512,179,944)
 })
 caja(0,6.43,-4,32,3.45,1.4,0x1c211e)
 panel([[-7.5,4.76,-3.28],[7.5,4.76,-3.28],[7.5,8.11,-3.28],[-7.5,8.11,-3.28]],'verde')
 for(const s of lados)for(let n=0;n<7;n++){
  const x=s*(7.8+.53*n)
  for(let j=0;j<4;j++)palma(o,x,7.2-.78*j,-3.11,.94)
 }
 for(let i=0;i<68;i++){
  const z=i-34
  const p=(v,s,d)=>[s*10,10.95+.79*cos(v*.32)+d,v]
  cara(i%2?0x272125:0x211f25,[p(z,-1,0),p(z,1,0),p(z+1,1,0),p(z+1,-1,0)])
  for(let j=0;j<4;j++)cara(0x443732,[p(z+j*.25,-1,-.05),p(z+j*.25,1,-.05),p(z+j*.25+.054,1,-.05),p(z+j*.25+.054,-1,-.05)])
  if(i%3===0)for(let k=-2;k<=2;k++)suelo(k*4,z,10.84+.79*cos(z*.32),.14,.14,0xfff2c6)
 }
 caja(0,10.85,-34.5,26,1,1.31,carbon)
 for(const s of lados){
  for(let j=0;j<6;j++){
   const z=5-5.76*j,x=s*5.18
   suelo(x,z,.085,6.97,5.3,0x785649)
   for(let i=0;i<10;i++)suelo(x,z-2.6+.53*i,.087,6.9,.51,i%3?0x9c7659:0xa68062)
   sombra(x,z,3.98,6);fijo(x,z,2.95,4.4)
   caja(x,1.04,z,1.31,.13,4.2,j%2?0xe7c689:marfil)
   for(const u of lados)caja(x,.54,z+u*1.61,.98,.99,.11,metal)
   for(const u of lados)for(let i=-2;i<=2;i++){
    const a=x+u*1.08,b=z+i*.85
    sombra(a,b,1.06,1.22)
    const col=[0xe9b339,0x327272,0x983b31,0xe4d7c9][(j+2+i)%4]
    caja(a,.67,b,.54,.08,.54,col);caja(a+u*.25,.96,b,.08,.58,.54,col)
    for(const t of lados)caja(a,.37,b+t*.205,.43,.58,.043,carbon)
   }
   for(const d of [-1.4,0,1.4]){
    torno(x,1.11,z+d,.074,.108,.23,0x926544,7);palma(o,x,1.32,z+d,.24)
   }
   for(let n=-1;n<=1;n++){
    const h=3.41+.66*cos(n*9+j),v=z+1.41*n
    caja(x,(h+11)/2,v,.029,11-h,.029,metal)
    torno(x,h,v,.67,.22,.62,j%2?0xf3dcaf:0x9e6a3d)
    torno(x,h+.62,v,.22,.16,.63,0xcea46d)
    torno(x,h-.11,v,.11,.26,.11,0xffffb8)
   }
   for(let i=0;i<13;i++){
    const h=4.14+.24*cos(i*71),v=z-2.59+i*.43
    palma(o,x+s*2,h,v,.94)
    for(let k=0;k<3+sin(i*7)*2;k++){
     const b=h-k*.28,u=x+s*1.71+.07*cos(i*9+k)
     caja(u,b+.12,v,.025,.4,.026,0x36502c)
     palma(o,u,b-.19,v,.29)
    }
   }
   caja(x+s*2,4.59,z,.69,.41,5.81,0x30261f)
   for(const d of lados)caja(x+s*2,7.84,z+d*2.45,.052,6.2,.052,metal)
  }
  // Puestos abiertos al fondo de la plazoleta.
  for(let j=0;j<3;j++){
   const x=s*(2.8+4.97*j)
   caja(x,.76,-27,4.76,1.41,1.26,j%2?0x178989:0xbd593d);fijo(x,-27,4.87,1.42)
   caja(x,1.48,-27,4.9,.14,1.34,marfil);caja(x,3.83,-27,4.93,.24,1.32,metal)
   for(const t of lados)caja(x+2.38*t,2.54,-27,.097,2.31,.085,laton)
   for(let i=-6;i<=6;i++)torno(x+.31*i,1.55,-27,.093,.068,.38+i%3*.07,[0xce9622,0x396c49,0xb82e32][(i+6)%3],7)
  }
 }
}
function nave(o){
 const {mapa,caja,cara,panel,suelo,torno,sombra,fijo}=o
 pavimento(o,16,35,'#a69b91')
 suelo(0,4,.083,3.93,61,0x6d605a);suelo(0,4,.085,3.8,61,0xddd0b9)
 // Árboles de color y celdas plomadas, en dos planos de distinto tamaño.
 mapa('mosaico',512,1024,g=>{
  g.fillStyle='#373236';g.fillRect(0,0,512,1024)
  const colores=['#ffc568','#ffe7ad','#ff8150','#bc4130','#f7f5eb','#d9eeec','#fef7c5','#79b7cb','#475789','#446589','#c85e3b','#ed9c37']
  for(let i=0;i<13;i++)for(let j=0;j<26;j++){
   const x=39.39*i,y=j*39.39
   const n=sin(j*.31+i*.52)+cos(i*.35-.33*j)
   g.fillStyle=colores[Math.floor((n+2)*2.12)+(i*3+j*31)%3];g.fillRect(x+2,y+2,35,35)
   g.fillStyle=(i+j)%2?'#44141350':'#fff4c165';g.beginPath();g.moveTo(x+2,y+2);g.lineTo(x+33,y+36);g.lineTo(x+2,y+36);g.fill()
  }
 })
 mapa('caliza',512,512,g=>{
  const b=g.createLinearGradient(0,0,0,512)
  for(const [p,c] of [[0,'#ad9c87'],[.17,'#eee0c8'],[.62,'#f5ead7'],[1,'#ae9680']])b.addColorStop(p,c)
  g.fillStyle=b;g.fillRect(0,0,512,512)
  g.strokeStyle='#3c34331f';g.lineWidth=1
  for(let i=0;i<12;i++)for(let j=0;j<20;j++)g.strokeRect(i*42.7,j*25.6,42.7,25.6)
 })
 mapa('luz',256,256,g=>{
  for(let i=0;i<8;i++){
   const d=g.createLinearGradient(0,0,256,0)
   d.addColorStop(0,'#ffeca800');d.addColorStop(.4,i%3?'#eaa65888':'#8edfff77');d.addColorStop(.68,'#ffe99190');d.addColorStop(1,'#ffeeca00')
   g.fillStyle=d;g.fillRect(0,32*i,256,28)
  }
 },{transparent:true,depthWrite:false})
 for(const s of lados){
  for(let i=0;i<9;i++){
   const z=-35+i*7.78
   panel([[15.91*s,0,z],[15.91*s,0,z+7.8],[15.91*s,21,z+7.8],[15.91*s,21,z]],'caliza')
   panel([[15.89*s,2,z],[15.89*s,19.61,z],[15.89*s,19.61,z+7.78],[15.89*s,2,z+7.78]],'mosaico',nieve,1,1)
   caja(15.54*s,10.5,z,1.74,21,2.12,0xead9bd);caja(15.5*s,1,z,1.81,2,2.16,0x956750)
   fijo(15.52*s,z,1.89,2.25)
   for(let j=0;j<7;j++)caja(15.76*s,10.8,z+1.15+j*.92,.16,17.7,.16,0x463d3a)
   for(let j=0;j<9;j++)caja(15.72*s,1.96+j*2.21,z+3.87,.23,.2,5.73,0x564846)
   suelo(11*s,z+3.91,.087,10,5.75,nieve,'luz')
   for(let j=0;j<3;j++){
    const v=z+j*2.59
    const a=[s*16.02,20.49,v],b=[0,24.48,v],c=[s*16.02,20.49,v+2.61],d=[0,24.48,v+2.61]
    const e=[8*s,21.32,v+1.3]
    for(const [p,q,n] of [[a,b,0x857566],[b,d,0x9e8f7d],[d,c,0x756355],[c,a,0x50453e]])cara(n,[p,q,e])
   }
   caja(14.85*s,19.81,z+3.89,1,.27,7.83,0x514335)
   caja(14.82*s,19.62,z+3.89,.45,.15,7.8,0xfff6c2)
  }
  for(let j=0;j<35;j++){
   if(j===12||j===26)continue
   const z=-16.75+1.36*j
   for(const [x,w] of [[5.35,6.15],[11.45,3.86]]){
    const p=x*s
    fijo(p,z,w,.69);sombra(p,z,w*1.44,1.81)
    caja(p,.57,z,w,.094,.54,0x904e2e);caja(p,.88,z+.26,w,.53,.102,0x723b20)
    caja(p,1.18,z+.26,w,.075,.138,0xae6c39)
    for(const k of lados){
     caja(p+k*(w/2-.03),.62,z,.14,1.09,.59,0x925331)
     caja(p+k*(w/2-.03),.23,z,.22,.28,.73,0x76412a)
    }
   }
  }
 }
 for(let i=0;i<24;i++){
  const p=(u,y)=>[16*sin(u*PI/48),y,-34.74+8.24*(1-cos(u*PI/48))]
  panel([p(i-12,0),p(i-11,0),p(i-11,24.5),p(i-12,24.5)],'caliza',nieve,1/24,1)
 }
 for(const s of lados){
  caja(s*13.71,10.3,-30.61,4.8,20.6,3.86,0xe5d4b8)
  panel([[s*11.43,4,-28.66],[s*15.95,4,-28.66],[s*15.95,18.3,-28.66],[s*11.43,18.3,-28.66]],'mosaico')
  caja(s*11.26,10.3,-28.42,.21,20.6,.38,0x654038)
 }
 caja(0,12.46,35,32,25,.2,0xd0bc9e)
 for(let i=-2;i<=2;i++){
  caja(i*4.11,2.1,34.81,3.86,4.2,.17,0x513023)
  for(let j=-2;j<=2;j++)caja(i*4.11+j*.7,2.1,34.69,.059,4.2,.069,laton)
 }
 panel([[-11,6,34.87],[11,6,34.87],[11,18,34.87],[-11,18,34.87]],'mosaico',nieve,4,1)
 // Gradas del presbiterio y volumen simbólico en bronce, sin calcar la obra.
 for(let i=0;i<6;i++)caja(0,.18+i*.161,-27.1-i*.29,23-i*.78,.16,12.6,0xd8c6af)
 fijo(0,-28,32,14.45)
 caja(0,1.69,-25,4.65,1.26,1.36,0x8a6751);caja(0,2.42,-25,5.42,.18,1.88,marfil)
 caja(0,12.02,-33,.34,8.72,.43,0x584437);caja(0,14.12,-33,3.41,.31,.46,0x49392e)
 // Silueta de un remolino al pie de la cruz con planos de bronce repujado.
 const pilar=(a,b,w,v)=>{
  const [x,y,z]=a,[X,Y,Z]=b,l=hypot(X-x,Y-y),dx=(Y-y)/l,dy=(x-X)/l
  const vert=(k,u,h)=>[x+(X-x)*k+u*dx,y+(Y-y)*k+u*dy,z+(Z-z)*k+h]
  const p=vert(0,-w,0),q=vert(0,w,0),r=vert(1,v,0),t=vert(1,-v,0)
  const k=vert(.53,.045,.37)
  for(const [a,b,c] of [[p,q,0x463226],[q,r,0x907051],[r,t,0xbaa176],[t,p,0x503c2e]])cara(c,[a,b,k])
 }
 for(let i=0;i<126;i++){
  const t=i/126,a=t*PI*2.14-.91,d=(1-t)*2.76+.21,x=-3.96+d*cos(a),y=7.66+d*sin(a)+.72*cos(5.3*t)
  const z=-32.11+.32*cos(i*13)
  pilar([x,y,z],[x+1.85*sin(a)+.36*cos(i*5),y-.74*cos(a)+.12,-31.98],.19+.09*sin(7*i),.025)
 }
 for(let j=0;j<48;j++){
  const t=j/47,x=-6.17+t*8.03,y=6.08+3.85*t+.38*sin(t*7)
  pilar([x,y,-32.21],[x+.53+.86*cos(j*21),y+.47+.9*sin(j*14),-31.99],.24,.064)
 }
 pilar([-1.81,8.19,-31.81],[-.27,11.9,-31.91],.58,.48)
 pilar([-.41,11.69,-31.81],[-.48,12.49,-31.96],.27,.32)
 pilar([-.47,11.5,-31.8],[-2.18,13.26,-32.12],.33,.12)
 pilar([-.2,11.41,-31.8],[1.96,11.71,-32.04],.23,.085)
 for(const s of lados)for(let j=0;j<6;j++){
  const x=s*(3.5+1.07*j)
  caja(x,1.8,-28.6,.94,1.7,.43,0x97272a);caja(x,1.49,-28.03,.87,.11,.96,0xaf704b)
  if(j<2)torno(x,1.04,-24,.09,.056,1.73,laton)
 }
}
