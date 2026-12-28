import {emblema} from './marcas.js'
import {atrioViva} from './vivaInterior.js'
// Viva Barranquilla, esquina de la Calle 90 y la Carrera 51B.
// Huella del edificio en OpenStreetMap (vía 1076158347). Las alturas, los
// retranqueos de las vitrinas y la terraza se aproximan a partir de fotos.
const {sin,cos,PI,hypot,max,min,round}=Math
const planta=[
 [-2399,-905.9],[-2396.6,-904.8],[-2265.6,-842],[-2260.8,-853],[-2247.6,-883],
 [-2255.9,-886.8],[-2251.7,-895.3],[-2230.6,-939.2],[-2238.3,-941.7],
 [-2224.8,-974.8],[-2216.1,-995.9],[-2216.6,-1004.6],[-2213.1,-1015.3],
 [-2218.8,-1018.1],[-2201.6,-1055.1],[-2157.3,-1150.8],[-2152.7,-1160.7],
 [-2198.6,-1181.5],[-2203.2,-1172.4],[-2216.5,-1146.3],[-2219.1,-1141.2],
 [-2223.6,-1144],[-2229.1,-1136.9],[-2257.2,-1097.6],[-2255.2,-1096],
 [-2259.6,-1090.3],[-2264.6,-1083.9],[-2267.2,-1085.6],[-2298.2,-1044.3],
 [-2294.9,-1041.3],[-2334.1,-988.4],[-2338.1,-983.1],[-2356.8,-957.8],
 [-2360.2,-960],[-2369.3,-947.4],[-2379.6,-932.9]
]
function dentro(p,x,z,r){
 let si=false
 for(let i=0,j=p.length-1;i<p.length;j=i++){
  const [u,v]=p[j],[X,Z]=p[i],dx=X-u,dz=Z-v
  if((v>z)!==(Z>z)&&x-u<dx*(z-v)/dz)si=!si
  if(!r)continue
  const t=min(1,max(0,((x-u)*dx+(z-v)*dz)/(dx*dx+dz*dz)))
  if((x-u-t*dx)**2+(z-v-t*dz)**2<r*r)return true
 }
 return si
}
export function esViva(x,z){
 return x>=-2399&&x<=-2152&&z>=-1182&&z<=-842&&dentro(planta,x,z,0)
}
function textura(T,w,h,pintar){
 if(typeof document==='undefined')return null
 const c=document.createElement('canvas');c.width=w;c.height=h
 const g=c.getContext('2d');if(!g)return null
 pintar(g)
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace
 t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4
 return t
}
function acabados(T){
 const mate=(map=null)=>new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide,map})
 const cobre=mate(textura(T,512,512,g=>{
  g.fillStyle='#441d17';g.fillRect(0,0,512,512)
  for(let i=0;i<8;i++)for(let j=0;j<6;j++){
   const x=64*i,y=j*512/6
   g.fillStyle=['#773123','#803523','#873d2a','#91412c','#853828'][(i*3+j*4+i*j)%5]
   g.fillRect(x+.6,y+.6,62.8,84)
   g.fillStyle='#ffc28a55';g.fillRect(x+1,y+1,62,1)
   g.fillStyle='#3219129f'
   for(let u=5;u<64;u+=6)for(let v=6;v<83;v+=6)g.fillRect(x+u,y+v,1.3,1.3)
  }
 }))
 const piso=mate(textura(T,256,256,g=>{
  g.fillStyle='#94765d';g.fillRect(0,0,256,256)
  for(let j=0;j<6;j++)for(let i=0;i<6;i++){
   g.fillStyle=['#dec7ac','#e0c5ad','#e2ceb1','#d4b399'][(i+7*j+i*j)%4]
   g.fillRect(256*i/6,256*j/6,41.7,41.7)
  }
 }))
 const vidrio=mate(textura(T,1024,512,g=>{
  const grad=g.createLinearGradient(0,0,0,512)
  ;[[0,'#294254'],[.23,'#b5a599'],[.25,'#4e6c7b'],[.52,'#69818b'],[.72,'#44555d'],[1,'#273035']].forEach(([d,c])=>grad.addColorStop(d,c))
  g.fillStyle=grad;g.fillRect(0,0,1024,512)
  for(let i=0;i<8;i++){
   const x=i*128
   g.fillStyle='#1b242c';g.fillRect(x+7,346-i%4*16,114,168+i%4*16)
   g.fillStyle='#ffdda6';g.fillRect(x+16,63,96,8);g.fillRect(x+22,132,81,4)
   g.fillStyle='#d7e7e04d';g.fillRect(x+15,172,98,212)
   if(i%3===1){
    g.fillStyle='#f9dca2';g.fillRect(x+15,357,98,6)
    g.fillStyle='#e8ddc5';g.beginPath();g.arc(x+64,225,9,0,PI*2);g.fill()
    g.fillRect(x+55,232,18,47);g.fillRect(x+52,272,8,81);g.fillRect(x+68,272,8,81)
    g.fillStyle=i===1?'#bb513d':'#e9a33f'
    g.beginPath();g.moveTo(x+46,236);g.lineTo(x+82,236);g.lineTo(x+75,260)
    g.lineTo(x+95,308);g.lineTo(x+32,308);g.lineTo(x+52,260);g.fill()
   }else if(i%3===2){
    for(let j=0;j<3;j++){
     g.fillStyle='#fae7bd';g.fillRect(x+14,254+48*j,100,4)
     for(let k=0;k<4;k++){
      g.fillStyle=['#874632','#e9c687','#9e6250','#ece4d7'][(j+k)%4]
      g.fillRect(x+19+23*k,238+48*j,17,15)
     }
    }
   }else for(let j=0;j<7;j++){
    const y=234+15*sin(j+i)
    g.fillStyle=['#de9576','#e9d7b1','#9c6059','#e1cfbe','#cbad62'][(i+j*2)%5]
    g.fillRect(x+19+12*j,y,10,82)
   }
   g.fillStyle='#bbcbd428';g.beginPath();g.moveTo(x,0);g.lineTo(x+125,0);g.lineTo(x+125,142);g.lineTo(x,470);g.fill()
   g.fillStyle='#1b2b36';g.fillRect(x,0,5,512);g.fillRect(x,408,128,8)
   g.fillStyle='#c5c8bf';g.fillRect(x+5,0,2,512)
  }
 }))
 // Rótulos redibujados en un solo atlas, incluidos los del vestíbulo.
 const marca=mate(textura(T,1024,1024,g=>{
  g.textAlign='center';g.textBaseline='middle'
  const rect=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)}
  function rotulo(t,x,y,w,f,c){
   g.font='900 '+f+'px Arial,sans-serif';g.fillStyle=c;g.fillText(t,x,y,w)
  }
  function viva(x,y){
   if(emblema(g,'viva',x-133,y-123,266,246,null))return
   g.save();g.translate(x,y);g.scale(.81,1)
   g.font='900 300px Arial,sans-serif';g.lineWidth=10;g.lineJoin='round'
   g.fillStyle=g.strokeStyle='#ffde11';g.strokeText('vıva',0,-7,590);g.fillText('vıva',0,-7,590)
   g.fillStyle='#df352d';g.beginPath();g.arc(-70,-99,20,0,2*PI);g.fill();g.restore()
  }
  viva(256,132)
  rect(512,0,512,256,'#291f23');viva(768,120)
  rotulo('Barranquilla',824,226,259,31,'#fff3dd')
  rect(0,256,512,256,'#ffdd18');if(!emblema(g,'exito',0,256,512,256,null))rotulo('éxito',256,390,468,205,'#252328')
  rect(512,256,512,256,'#1a292b');rotulo('Bienvenidos',768,353,475,81,'#fff9ee')
  rotulo('Welcome',768,442,410,43,'#e3d8cc')
  rect(0,768,512,256,'#263136');rotulo('P',85,894,123,187,'#fad038')
  rotulo('Parqueadero',318,897,352,56,'#f7eee2')
 }))
 marca.alphaTest=.25
 const led=mate(),metal=new T.MeshStandardMaterial({vertexColors:true,roughness:.33,metalness:.28,side:T.DoubleSide})
 for(const m of [marca,vidrio]){m.emissiveMap=m.map;m.emissive.setHex(0xfff4df)}
 led.emissive.setHex(0xffdc93)
 return {base:mate(),piso,cobre,vidrio,marca,led,metal}
}
export function viva(T){
 const grupo=new T.Group(),material=acabados(T),lotes=new Map(),colores=new Map()
 grupo.name='Viva Barranquilla'
 const oscuro=0x2b2626,acero=0xe6e6e0,bronce=0x926144,arena=0xddc4a4,marfil=0xfff4dc,blanco=0xffffff
 function cara(vertices,color,tipo='base',uv,ind){
  let l=lotes.get(tipo)
  if(!l){l={p:[],c:[],u:[],i:[]};lotes.set(tipo,l)}
  if(!colores.has(color))colores.set(color,new T.Color(color))
  const c=colores.get(color),k=l.p.length/3
  for(const v of vertices){l.p.push(...v);l.c.push(c.r,c.g,c.b)}
  if(uv)l.u.push(...uv)
  for(const i of ind||[0,1,2,0,2,3])l.i.push(i+k)
 }
 function placa(p,y,color,tipo='base'){
  const ind=T.ShapeUtils.triangulateShape(p.map(([x,z])=>new T.Vector2(x,z)),[]).flat()
  cara(p.map(([x,z])=>[x,y,z]),color,tipo,tipo==='piso'?p.flatMap(([x,z])=>[x/4,z/4]):null,ind)
 }
 function tramo([x,z],[X,Z]){
  const l=hypot(X-x,Z-z),dx=(X-x)/l,dz=(Z-z)/l
  const punto=(u,v=0)=>[x+u*dx-v*dz,z+u*dz+v*dx]
  const vert=(u,y,v=0)=>[x+u*dx-v*dz,y,z+u*dz+v*dx]
  function caja(u,y,v,w,h,d,color,tipo='base'){
   const a=u-w/2,b=u+w/2,c=v-d/2,e=v+d/2
   const p=[[a,e],[b,e],[b,c],[a,c]]
   const sup=p.map(([u,v])=>vert(u,y+h/2,v)),inf=p.map(([u,v])=>vert(u,y-h/2,v))
   cara(sup,color,tipo);cara(inf.reverse(),color,tipo);inf.reverse()
   for(let i=0;i<4;i++){
    const j=(i+1)%4;cara([inf[i],inf[j],sup[j],sup[i]],color,tipo)
   }
  }
  function panel(a,b,y,Y,v,color,tipo='base',rep=1,n=0){
   let uv=null
   if(tipo==='marca'){
    const x=(n%2)*.5,u=1-(n>>1)*.25
    uv=[x+.002,u-.248,x+.498,u-.248,x+.498,u-.002,x+.002,u-.002]
   }else if(tipo==='vidrio'||tipo==='cobre')uv=[0,0,rep,0,rep,1,0,1]
   cara([vert(a,y,v),vert(b,y,v),vert(b,Y,v),vert(a,Y,v)],color,tipo,uv)
  }
  return {l,punto,vert,panel,caja}
 }
 const frente=tramo(planta[0],[-2398.753,-904.931])
 const P=frente.punto,V=frente.vert,F=frente.caja
 const iz=P(-12,-14.4),der=P(12,-14.4)
 const fachada=[der,...planta.slice(2,34),iz]
 const arco=(j,r=2.5)=>P(j,-22+r*(1-(j/12)**2))
 const curva=Array.from({length:13},(_,i)=>arco(i*2-12))
 const zocalo=[...fachada,...curva]
 const metal=new T.MeshStandardMaterial({color:acero,roughness:.34,metalness:.24})
 const tubos=[],aux=new T.Object3D(),v=new T.Vector3(),eje=new T.Vector3(0,1,0)
 function tubo(A,B,r){
  const a=new T.Vector3(...A),b=new T.Vector3(...B)
  v.subVectors(b,a)
  aux.position.lerpVectors(a,b,.5);aux.scale.set(r,v.length(),r)
  aux.quaternion.setFromUnitVectors(eje,v.normalize());aux.updateMatrix()
  tubos.push(aux.matrix.clone())
 }
 function marca(f,u,w,y,h,n,v){
  f.panel(u-w*.5,u+w*.5,y-h*.5,y+h*.5,v,blanco,'marca',1,n)
 }
 function vitrina(f,a,b,y,Y,v,c=blanco){
  const l=b-a,m=max(1,round(l/5.6))
  f.panel(a,b,y,Y,v,c,'vidrio',max(1,round(l/13)))
  for(let j=0;j<=m;j++)f.caja(a+l*j/m,(y+Y)/2,v+.085,.14,Y-y,.19,0x3e4343)
  f.caja((a+b)/2,Y-.19,v+.14,l,.14,.18,0xffebb6,'led')
  f.caja((a+b)/2,y+.14,v+.14,l,.28,.24,oscuro)
 }
 // La celosía de terracota cubre dos niveles. El piso superior se abre
 // a la terraza y las vitrinas de la primera planta quedan bajo el voladizo.
 function ala(f,desde,hasta,signo){
  const l=hasta-desde,u=(desde+hasta)/2,n=max(1,round(l/6.4))
  vitrina(f,desde,hasta,.04,4.57,-.23)
  f.caja(u,4.65,.41,l,.57,1.91,oscuro)
  f.caja(u,4.99,.41,l,.19,1.96,bronce)
  f.panel(desde,hasta,5.03,18.86,1.35,blanco,'cobre',l/13.6)
  for(let i=0;i<=n;i++){
   const p=desde+l*i/n
   f.caja(p,11.94,1.382,.062,13.89,.062,0x582e24)
   f.caja(p,20.86,.32,.33,4.33,.34,arena)
   if(i%2===0)f.caja(p,2.32,.18,.63,4.64,.89,arena)
   if(i<n){
    f.caja(p+l/n*.5,4.33,.92,.83,.08,.19,marfil,'led')
    f.caja(p+l/n*.5,22.74,.31,.61,.06,.22,marfil,'led')
   }
  }
  f.caja(u,18.93,.58,l,.26,1.75,0x774735)
  vitrina(f,desde,hasta,19.03,23.24,-.08,0xd9dfde)
  f.caja(u,20,.74,l,.08,.12,acero,'metal')
  f.caja(u,19.52,.74,l,.03,.035,acero,'metal')
  const centro=signo>0?desde+7.55:hasta-7.55
  for(const [y,id] of [[14.98,1],[10.65,2]]){
   f.caja(centro,y,1.62,7.11,3.94,.55,0x483026)
   marca(f,centro,7.08,y,3.92,id,1.912)
  }
  for(const p of [-2.9,0,2.9]){
   f.caja(centro+p,18.3,2,.09,.12,1.41,oscuro)
   f.caja(centro+p,18.21,2.68,.4,.11,.25,marfil,'led')
  }
  for(const fin of [desde,hasta])f.caja(fin,11.95,.5,.14,13.8,1.72,0x6e3224)
 }
 const derecha=tramo(der,planta[2]),izquierda=tramo(planta[33],iz)
 ala(derecha,0,49,1);ala(izquierda,0,izquierda.l,-1)
 function acceso(f,u){
  f.caja(u,2.21,.33,10.75,4.4,.66,0x212530)
  for(let i=0;i<21;i++)f.caja(u,.1+i*.19,.69,10.75,.046,.07,0x5c6063)
  for(const lado of [-1,1]){
   f.caja(u+lado*5.49,2.41,.25,.37,4.82,1,arena)
   f.caja(u+lado*4.27,.42,.8,.18,.84,.24,0xeba825)
  }
  f.caja(u,4.76,.41,11.6,.44,1.5,oscuro)
  f.caja(u,5.46,.43,4.3,1.43,.52,oscuro);marca(f,u,4.12,5.46,1.42,6,.73)
 }
 function servicio(f,a,b,calle=false){
  const l=b-a,u=(a+b)*.5
  f.panel(a,b,0,23.25,0,calle?0xddbda2:0xc1ad98)
  if(l<6)return
  const n=Math.ceil(l/9.5)
  for(let i=0;i<n;i++){
   const x=a+l*i/n,w=l/n
   f.caja(x,11.57,.09,.3,23.14,.34,0xb7977f)
   if(calle||i%2===1){
    f.panel(x+.32,x+w-.22,16.5,20.9,.16,0x9da0a2,'vidrio')
    f.caja(x+w*.5,18.5,.28,w-.52,.13,.2,arena)
   }
  }
  for(const y of [4.64,6.1,14.9,21.5])f.caja(u,y,.16,l,.13,.37,0x9e7c67)
  if(calle){
   vitrina(f,a,b,.01,4.46,.2)
   f.caja(u,4.66,.5,l,.37,1.72,0x56382e)
  }
 }
 servicio(derecha,49,derecha.l,true)
 derecha.caja(65.3,11.04,.51,26.6,8.95,.88,0x453b39)
 derecha.panel(52.18,78.42,6.74,15.34,.98,0x52616c,'vidrio',2)
 for(let k=0;k<5;k++)derecha.caja(65.3,7.28+1.86*k,1.11,26.46,.105,.19,0xa6a29b,'metal')
 for(let k=0;k<4;k++)derecha.caja(52.33+8.66*k,11.05,1.17,.13,8.72,.16,0x8d8c86,'metal')
 derecha.caja(100,11.7,.36,12,6,.69,0xddac22);marca(derecha,100,11.96,11.7,5.88,2,.73)
 for(let i=2;i<33;i++){
  const f=tramo(planta[i],planta[i+1])
  servicio(f,0,f.l,i>=27||i===6||i===3)
  if([6,8,14,22,29,31].includes(i)&&f.l>15)acceso(f,f.l*.54)
  if(i===29||i===14){
   const u=i===29?f.l*.78:f.l*.28
   f.caja(u,11.78,.28,15.7,10.46,.51,oscuro)
   f.panel(u-7.79,u+7.79,6.63,16.93,.56,0xd1b5a9,'cobre',1.25)
  }
 }
 // Dos retornos de terracota y el vestíbulo curvo con balcones de vidrio.
 for(const [a,b] of [[iz,curva[0]],[curva[12],der]]){
  const f=tramo(a,b)
  f.panel(0,f.l,.01,23.15,0,arena)
  f.panel(-1.05,f.l+1.05,5,18.95,.22,0xe2c2ab,'cobre',.7)
  f.caja(f.l*.5,4.74,.36,f.l+2.16,.53,1.14,oscuro)
  f.panel(0,f.l,19,23,.06,0xb1b3bd,'vidrio')
 }
 for(let i=0;i<12;i++){
  const f=tramo(curva[i],curva[i+1])
  const f2=tramo(arco(2*i-12,3.53),arco(2*i-10,3.53))
  for(const [y,Y,c] of [[.01,4.6,0x8f9398],[4.6,10.3,0xc8d5de],[10.3,16.48,0x9fbbcb],[16.48,23.02,0x9aabb3]]){
   if(y<1&&(i===5||i===6)){
    f.panel(0,f.l,3.16,Y,0,c,'vidrio',.26)
    continue
   }
   f.panel(0,f.l,y,Y,0,c,'vidrio',.26)
   f.caja(0,(y+Y)/2,.024,.075,Y-y,.11,0x393f45)
   f.caja(f.l/2,Y-.09,.04,f.l,.16,.13,0x332d2f)
  }
  for(const y of [10.3,16.48]){
   f2.caja(f2.l/2,y,.02,f2.l+.08,.65,2.35,0x938d81,'metal')
   f2.caja(f2.l/2,y+.34,.9,f2.l+.02,.058,.11,marfil,'led')
   f2.panel(0,f2.l,y+.36,y+1.43,.98,0xa6bfcb,'vidrio',.125)
   f2.caja(f2.l/2,y+1.46,1,f2.l+.02,.063,.083,acero,'metal')
   f2.caja(0,y+.76,1,.074,1.38,.075,acero,'metal')
  }
 }
 F(0,3.98,-18.72,6.3,1.42,.5,0x27343b)
 marca(frente,0,6.2,3.98,1.4,3,-18.445)
 for(const s of [-1,1]){
  F(s*2.62,1.58,-18.91,1.3,3.12,.18,0x3b5964)
  frente.panel(s*2.62-.61,s*2.62+.61,.08,3.07,-18.8,0xb4c0bc,'vidrio',.125)
  F(s*2,1.58,-19.2,.091,3.22,.82,0x49515a)
  F(s*2.12,1.36,-18.71,.048,.94,.09,acero,'metal')
 }
 // La marquesina se prolonga en punta sobre la plazoleta. El falso techo
 // tiene listones de madera, canto negro y una fila perimetral de luminarias.
 placa(planta,23.65,0x86817c)
 placa([planta[0],der,P(12,-22),P(-12,-22),iz],22.91,bronce)
 for(let j=1;j<102;j++){
  const d=j*.215,w=min(23.9,d*1.656)
  F(0,22.88,-d,w,.064,.034,0x593c2c)
 }
 for(let i=0;i<planta.length;i++){
  const f=tramo(planta[i],planta[(i+1)%planta.length])
  f.caja(f.l*.5,23.34,.11,f.l+.14,.93,.54,oscuro)
  f.caja(f.l*.5,23.84,-.03,f.l+.08,.14,.91,0x594838)
  if(i===1||i===34||i===35||i===33){
   f.caja(f.l*.5,22.87,-.17,f.l,.051,.079,marfil,'led')
   for(let p=1.8;p<f.l;p+=3)f.caja(p,22.83,-1.25,.31,.052,.31,marfil,'led')
  }
 }
 // Tres puntales blancos nacen en un solo dado de piedra.
 F(0,.87,-4.6,1.76,1.74,1.82,0xe5c9a6)
 F(0,1.76,-4.6,1.8,.12,1.84,0x867863)
 for(const j of [-1,0,1]){
  tubo(V(j*.4,1.66,-4.6),V(j*5.99,22.94,j?-8.4:-4.65),.248)
  tubo(V(j*.4,1.66,-4.6),V(j*.49,2,-4.6),.311)
 }
 for(const j of [-1,1]){
  tubo(V(j*1.46,21.78,-3.62),V(j*1.46,22.92,-3.62),.038)
  F(j*.6,1.85,-4.05,.09,.12,.09,oscuro)
 }
 marca(frente,0,7.66,20.79,3.28,0,-3.51)
 placa([P(-21,-17.7),P(-3.5,1.42),P(2.8,1.53),P(26,-21),P(12,-22),P(-12,-22)],.042,blanco,'piso')
 // Adoquines y cenefas de la explanada, jardineras y mobiliario urbano.
 for(const f of [derecha,izquierda]){
  placa([f.punto(0,-.8),f.punto(f.l,-.8),f.punto(f.l,4.23),f.punto(0,4.23)],.036,blanco,'piso')
  f.caja(f.l/2,.05,4.19,f.l,.126,.19,arena)
  for(let i=3;i<f.l;i+=5.6)f.caja(i,.048,2,.12,.025,4.1,bronce)
 }
 const plantas=[]
 function jardin(u,d,w,h){
  plantas.push([u,d,w,h])
  F(u,.26,d,w,.52,h,arena);F(u,.53,d,w-.19,.09,h-.17,0x56412d)
  for(let i=0;i<round(w*h*1.2);i++){
   const x=u+sin(13*i)*w*.41,z=d+cos(61*i)*h*.39
   for(let k=0;k<9;k++){
    const a=k*2.4+i,r=.34+.08*sin(k+31*i),y=.84+.34*cos(i*7+k)
    const p=V(x,.5,z),m=V(x+cos(a)*r,y,z+sin(a)*r)
    const punta=V(x+cos(a)*r*1.62,y+.14,z+sin(a)*r*1.62)
    const izq=V(x+cos(a)*r-.12*sin(a),y-.03,z+sin(a)*r+.12*cos(a))
    const der=V(x+cos(a)*r+.12*sin(a),y-.03,z+sin(a)*r-.12*cos(a))
    cara([p,izq,punta,m],0x608739);cara([p,m,punta,der],k%2?0x39643b:0x789938)
   }
  }
 }
 jardin(3.2,-6.4,4.71,2.43);jardin(-7.9,-14.9,3.87,2.14);jardin(8.2,-14.9,4,2.13)
 function palma(u,d,h){
  const C=V(u,h,d)
  for(let i=0;i<8;i++){
   const a=i*PI/4,b=a+PI/4
   cara([V(u+.19*cos(a),.53,d+.19*sin(a)),V(u+.19*cos(b),.53,d+.19*sin(b)),
    V(u+.11*cos(b),h,d+.11*sin(b)),V(u+.11*cos(a),h,d+.11*sin(a))],0x866444)
  }
  for(let k=0;k<15;k++){
   const a=k*2.3999,r=k<10?2.38:1.46,b=k<10?1.59:.31
   const hoja=(t,lado)=>V(u+cos(a)*r*t-sin(a)*lado,h+2.18*t-(b+1)*t*t-Math.abs(lado)*.53,d+sin(a)*r*t+cos(a)*lado)
   const color=[0x557d2e,0x799548,0x417236,0x809c3f,0x69913b][k%5]
   for(let i=0;i<11;i++){
    const t=i/11,v=(i+1)/11,w=.36*sin(t*PI)
    for(const s of [-1,1])cara([i?hoja(t,0):C,hoja(t+.05,s*w),hoja(v+.015,s*w*.98),hoja(v,0)],color)
   }
  }
 }
 palma(3.7,-6.42,3.47);palma(-8,-14.98,4.29);palma(8.25,-14.92,4.84)
 for(const x of [-6.9,7.3]){
  for(let i=-2;i<=2;i++)F(x,.55,-11+.145*i,3.42,.14,.126,0x91502c)
  for(const j of [-1,1])F(x+1.3*j,.27,-11,.19,.55,.68,oscuro)
 }
 for(const s of [-1,1])for(let i=0;i<3;i++){
  const u=s*(7.48+i*1.9),d=-5.74-i*1.81
  tubo(V(u,.04,d),V(u,.83,d),.081)
 }
 // Equipos, patios de servicio y franjas de vidrio sobre la cubierta.
 const techo=tramo([-2350,-914],[-2250,-866])
 for(const [u,d,w,l,h] of [[51,-25,23,22,3.2],[19,-44,14,14,2.4],[41,-88,12,29,4.1],
  [63,-53,21,8,2.4],[56,-131,20,22,3.7],[64,-195,13,18,2.7]]){
  techo.caja(u,23.62+h/2,d,w,h,l,0xc5b6a4)
  techo.caja(u,23.69+h,d,w+.48,.27,l+.57,0x736f6a)
  for(let j=0;j<7;j++)techo.caja(u,23.95+.25*j,d+l/2,w*.72,.12,.09,0x534e49)
  for(const lado of [-1,1]){
   techo.caja(u+lado*w*.3,24.21+h,d,3.72,1.2,4.1,0xbbbbb2)
   for(let j=0;j<7;j++)techo.caja(u+lado*w*.3,24.84+h,d+1.39-j*.46,3.19,.14,.24,0x4b565b)
  }
 }
 // Lucernarios continuos y guías de las instalaciones sobre la cubierta.
 for(const [u,d,l] of [[31,-16,31],[64,-81,42],[38,-155,37],[40,-232,25]]){
  techo.caja(u,23.93,d,6,.57,l,oscuro)
  techo.caja(u,24.14,d,5.76,.37,l-.24,0x647e89,'metal')
  for(let i=0;i<l;i+=2.32)techo.caja(u,24.39,d-l/2+i,6,.13,.15,0xb6b9ae,'metal')
  techo.caja(u,24.39,d,.18,.14,l,0xc7cdc4,'metal')
 }
 for(const d of [-42,-62,-109,-154]){
  techo.caja(47,23.78,d,30,.27,.46,0x999792,'metal')
  techo.caja(47,23.78,d-.89,30,.27,.46,0x999792,'metal')
 }
 for(const [tipo,l] of lotes){
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(l.p,3))
  g.setAttribute('color',new T.Float32BufferAttribute(l.c,3))
  if(l.u.length)g.setAttribute('uv',new T.Float32BufferAttribute(l.u,2))
  g.setIndex(l.i);g.computeVertexNormals()
  const obj=new T.Mesh(g,material[tipo]);obj.name='Viva · '+tipo
  obj.castShadow=tipo==='base'||tipo==='cobre';obj.receiveShadow=tipo!=='led'&&tipo!=='marca'
  grupo.add(obj)
 }
 const barras=new T.InstancedMesh(new T.CylinderGeometry(1,1,1,14),metal,tubos.length)
 tubos.forEach((m,i)=>barras.setMatrixAt(i,m));barras.castShadow=true;grupo.add(barras)
 const atrio=atrioViva(T)
 grupo.add(atrio.nodo)
 grupo.userData.interior=atrio.interior
 grupo.userData.dentro=atrio.dentro
 grupo.userData.iluminar=n=>{
  atrio.iluminar(n)
  material.led.emissiveIntensity=.27+1.44*n
  material.marca.emissiveIntensity=.34+1.17*n
  material.vidrio.emissiveIntensity=.04+n*.91
  material.cobre.emissive.setRGB(.061*n,.014*n,.004*n)
  metal.emissive.setRGB(.13*n,.11*n,.083*n)
 }
 grupo.userData.iluminar(0)
 grupo.userData.bloqueo=(x,z,r=0,y=0)=>{
  if(x< -2404-r||x> -2149+r||z< -1185-r||z> -838+r||y>24)return false
  if(atrio.paso(x,z,r,y))return false
  if(dentro(y>22.8?planta:zocalo,x,z,r))return true
  const dx=x+2399,dz=z+905.9,u=dx*.247+dz*.969,d=-dx*.969+dz*.247
  if(Math.abs(u)>22||d< -24)return false
  if(y<3.2&&Math.abs(Math.abs(u)-2.62)<.66+r&&Math.abs(d+18.99)<.25+r)return true
  if(y<2&&Math.abs(u)<.9+r&&Math.abs(d+4.6)<.95+r)return true
  if(y<.57&&Math.abs(d+11)<.36+r&&(Math.abs(u+6.9)<1.71+r||Math.abs(u-7.3)<1.71+r))return true
  if(y<.65)for(const [U,D,w,h] of plantas)if(Math.abs(u-U)<w/2+r&&Math.abs(d-D)<h/2+r)return true
  return false
 }
 return grupo
}
