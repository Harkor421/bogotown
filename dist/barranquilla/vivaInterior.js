import {marcaLocal,acabadoMarca} from './marcas.js'
// Atrio de Viva. El eje d se mide desde la esquina de la cubierta hacia
// adentro. Las referencias de las galerías y el comercio están documentadas
// en work/fuentes-viva.md. Es una reconstrucción visual, no un plano catastral.
const {sin,cos,hypot,abs,max,min,PI}=Math,TAU=2*PI
const origenX=-2399,origenZ=-905.9,a=Math.atan2(.969,.247),c=cos(a),s=sin(a)
// Las posiciones 0–10, 11–19, 20–28 y 29–37 corresponden a los pisos 1–4.
// El mirador de la segunda claraboya alberga el módulo 302Z. Ver VIVA_PORTAL.md.
const locales=[
 ['110A','Bath & Body Works','#274465','belleza'],['112','VÉLEZ','#3e261d','cuero'],
 ['114','BOSI','#282326','cuero'],['115','STUDIO F'],['118','H&M','#dfdfd6','ropa','#c22a26'],
 ['108','Columbia Sportswear','#243754'],['107','PILATOS'],['106','PUNTO BLANCO ATHLETIC'],
 ['105D','LOTO DEL SUR','#352621','belleza'],['105','adidas'],['101','DECATHLON','#1868a1'],
 ['225','ARTURO CALLE'],['228','TOTTO','#a6282e','cuero'],['232','CHEVIGNON','#1d2633'],['233','RAGGED'],
 ['212','LÍNEA ESTÉTICA','#27363b','belleza'],['211','BUZIOS','#0d0f16'],['208','Librería Nacional','#5b2a28','libros'],
 ['205','LEGO','#b32328','juegos'],['202','Atmos','#443c36'],
 ['303','Frisby','#ecae14','comida','#aa1327'],['304','BENDITO BURRITO','#a74827','comida'],
 ['305','MR CHUZZ','#8e2b26','comida'],['305A','Maema','#6b3723','comida'],
 ['312','MAX GORDOS','#1c3437','comida'],['311','AL CARBÓN','#432925','comida'],
 ['308','Danny Fast Food','#b52521','comida'],['323','Juan Valdez','#761623','comida'],
 ['358','Fiorella Pizza','#842025','comida'],
 ['405','IL FORNO','#45291e','bistró'],['406','EL CORRAL','#31402d','bistró'],
 ['406A','Benito Juárez','#126457','bistró'],['409A','Crepes & Waffles','#39271b','bistró'],
 ['415','Heladería Americana','#952123','bistró'],['414','TERIYAKI','#171c21','bistró'],
 ['413','RAGHBE','#564529','bistró'],['411','Olivia','#314332','bistró'],
 ['410','BUFFALO GRILL','#4b211e','bistró'],['302Z','McDonald’s','#ad2220','isla']
]
export const comerciosViva=locales.map(([n,nombre])=>[n,nombre])
const blanco=0xfff8ec,borde=0xded1bd,bronce=0x93724f,negro=0x242120,acero=0x928a7b
const C=43.2,H=5.52,F=86
const ovalos=[[C,10.75,13.7],[70.8,5.65,10.76]]
function lienzo(T,w,h,pintar){
 if(typeof document==='undefined')return null
 const c=document.createElement('canvas');c.width=w;c.height=h
 const g=c.getContext('2d');if(!g)return null
 pintar(g)
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4
 return t
}
function texturas(T){
 let semilla=975
 const azar=()=>((semilla=Math.imul(1664525,semilla)+1013904223>>>0)/4294967296)
 const tiendas=lienzo(T,1280,1440,g=>{
  for(let i=0;i<locales.length;i++){
   g.save();g.translate(i%4*320,Math.floor(i/4)*144)
   g.beginPath();g.rect(0,0,320,144);g.clip()
   const rect=(x,y,w,h,col)=>{g.fillStyle=col;g.fillRect(x,y,w,h)}
   const forma=(color,...p)=>{
    g.beginPath();g.moveTo(p[0],p[1])
    for(let i=2;i<p.length;i+=2)g.lineTo(p[i],p[i+1])
    g.closePath();g.fillStyle=color;g.fill()
   }
   const fondo=['#f0d3a6','#cf9f74','#d9c7b3','#eee1c9','#d1b08a'][i%5]
   const col=['#272825','#472a18','#463936','#2f3934','#4e4339'][i%5]
   const paleta=['#a56d46','#69413c','#c9aba0','#fef5db','#28363b','#b45145','#7895a5']
   const objeto=()=>paleta[Math.floor(azar()*paleta.length)]
   const grad=g.createLinearGradient(0,28,0,144)
   grad.addColorStop(0,'#95755c');grad.addColorStop(.32,'#ffecc6');grad.addColorStop(1,fondo)
   rect(0,0,320,144,grad)
   forma('#c5a383',0,144,71,105,248,105,320,144)
   forma('#ffffff37',84,144,123,105,140,105,120,144)
   for(const m of [0,1,2])for(let j=0;j<10;j++){
    const x=19+j*31,y=31+m*9
    rect(x,y,6,2,'#fffbe6')
    forma('#ffffff18',x,y,x+5,y,x+14,108,x-10,108)
   }
   for(const k of [0,1,2,3]){
    const x=k<2?7+k*56:262-(k-2)*56
    rect(x,56,50,56,col)
    for(let j=0;j<4;j++){
     const y=64+j*12;rect(x,y+2,50,2,'#f9d69e')
     for(let u=0;u<7;u++)rect(x+3+6*u,y-4-azar()*3,5,6,objeto())
    }
   }
   rect(126,65,69,37,'#ffefce');rect(130,69,61,29,objeto())
   rect(112,90,96,18,fondo);rect(112,90,96,2,'#fff3cc')
   for(const x of [48,217])rect(x,124,57,4,'#f3e5c7')
   const [num,nombre,rotulo='#1b191b',tipo='ropa',tinta='#fffaf0']=locales[i]
   if(tipo==='comida'||tipo==='isla'){
    rect(0,28,320,116,'#766146')
    for(let k=0;k<6;k++){
     const x=4+52*k
     rect(x,36,49,40,'#f3eee6');rect(x,56,49,5,rotulo)
     for(let n=0;n<4;n++)rect(x+4,40+4*n,23-2*n,1,'#705047')
     for(let n=0;n<3;n++){
      g.fillStyle=['#b13823','#d9934e','#80a249'][n];g.beginPath();g.ellipse(x+35,52-3*n,10,3,0,0,TAU);g.fill()
     }
     rect(x+2,76,42,46,k%2?'#372e2d':'#747668')
    }
    rect(0,115,320,29,num==='303'?'#bb2926':rotulo);rect(0,108,320,10,'#211e20')
    for(const x of [61,155,246]){rect(x,101,6,7,'#221812');rect(x-9,89,25,13,'#252323');rect(x-7,91,21,9,'#688b8a')}
   }else if(tipo==='bistró'){
    rect(0,28,320,116,'#493628')
    for(let k=0;k<6;k++){
     const x=25+54*k
     rect(x,28,1,28,'#222021')
     forma('#ffe7a1',x-6,52,x+6,52,x+12,64,x-12,64)
     rect(x-3,93,6,32,'#1a1615');rect(x-20,91,40,4,'#d4a679')
     for(const d of [-18,18]){
      rect(x+d-6,106,14,5,'#af783e');rect(x+d-6,111,3,19,'#261a17');rect(x+d+5,111,3,19,'#261a17')
      rect(x+d-6,98,14,8,k%2?rotulo:'#a4784b')
     }
    }
   }else if(tipo==='ropa'){
    for(const x of [58,88,229,252]){
     const color=objeto()
     g.beginPath();g.ellipse(x,73,4.5,5.5,0,0,TAU);g.fillStyle='#eee1c6';g.fill()
     for(const k of [-1,1]){
      rect(x+3*k-2,98,4,26,'#e8dbbd');rect(x+8*k-1,81,3,19,'#eed7b7')
     }
     forma(color,x-10,80,x+10,80,x+8,98,x+11,105,x-9,105,x-7,97)
     rect(x-8,81,3,17,'#00000023')
    }
   }else for(let j=0;j<4;j++){
    const x=24+72*j
    rect(x,96,53,23,'#a17e5f');rect(x,96,53,5,'#fff2d5')
    for(let k=0;k<6;k++)rect(x+3+8*k,84,6,10,objeto())
   }
   for(const x of [0,53,106,212,265,319]){
    rect(x,0,1.3,144,'#382c24b8')
    forma('#effaff20',x,29,x+22,29,x-12,144,x-27,144)
   }
   rect(0,127,320,17,'#54473a1c')
   const pared=acabadoMarca(nombre,rotulo)
   rect(0,0,320,28,pared);rect(0,27,320,1,'#efce9a')
   g.textBaseline='middle';g.textAlign='center';g.fillStyle=pared===rotulo?tinta:pared==='#faf7f1'?'#211d1b':'#faf7f1'
   g.font=(num==='118'?'italic ':'')+(tipo==='bistró'||num==='105D'?'bold 20px serif':'900 23px sans-serif')
   g.shadowBlur=3;g.shadowColor='#fff6dc66';if(!marcaLocal(g,nombre,49,1,260,25))g.fillText(nombre,174,14,247)
   g.shadowBlur=0;g.font='bold 12px sans-serif';g.fillText(num,24,13,41)
   g.restore()
  }
 })
 const suelo=lienzo(T,640,1536,g=>{
  const escala=1536/(F-18),y=d=>(d-18)*escala
  g.fillStyle='#d7baa0';g.fillRect(0,0,640,1536)
  g.fillStyle='#f3e2c6';g.fillRect(151,0,338,1536)
  for(const x of [33,488]){
   g.fillStyle='#a97e60';g.fillRect(x,0,119,1536)
   g.fillStyle='#ffe6bc';g.fillRect(x+7,0,2,1536);g.fillRect(x+110,0,2,1536)
  }
  g.beginPath();g.ellipse(320,y(C),298,341,0,0,TAU);g.fillStyle='#e5d0b2';g.fill()
  g.strokeStyle='#bda588';g.lineWidth=4;g.stroke()
  for(let i=0;i<20;i++)for(let j=0;j<48;j++){
   g.fillStyle=azar()<.5?'#fffcf00a':'#65433409';g.fillRect(i*32,j*32,32,32)
   g.lineWidth=.65;g.strokeStyle='#72553542';g.strokeRect(i*32,j*32,32,32)
  }
  const brillo=(x,z,r,h,col)=>{
   g.save();g.translate(x,z);g.scale(r,h)
   const b=g.createRadialGradient(0,0,0,0,0,1)
   b.addColorStop(0,col);b.addColorStop(1,'#fff5d000')
   g.fillStyle=b;g.fillRect(-1,-1,2,2);g.restore()
  }
  // Reflejos suaves de las vitrinas y el lucernario, horneados para móvil.
  for(let j=0;j<34;j++){
   for(const x of [22,111,529,618]){
    brillo(x,j*46,8,43,'#ffeeae8c');brillo(x,j*46,3,8,'#fff8daed')
   }
  }
  brillo(320,y(C),221,270,'#fff9f5b4')
  for(let i=0;i<55;i++)brillo(320+211*cos(i*.114),y(C)+267*sin(i*.114),10,24,'#fff7ddad')
  const sombra=(u,d,w,h)=>{
   g.save();g.translate(320+u*640/29.7,y(d));g.scale(w*640/29.7,h*escala)
   const b=g.createRadialGradient(0,0,0,0,0,1)
   b.addColorStop(0,'#231408b8');b.addColorStop(.46,'#341d114a');b.addColorStop(1,'#5b3a2300')
   g.fillStyle=b;g.fillRect(-1,-1,2,2);g.restore()
  }
  for(const k of [-1,1]){
   for(const [x,d] of [[11.55,C],[9.4,34],[9.4,52.4],[4.25,29.64],[4.25,56.9],[6.75,70.8]])sombra(x*k,d,1.56,1.36)
   for(const d of [24.8,61.8,80.7])sombra(k*10.56,d,1.07,1.05)
  }
  sombra(-5.47,46.5,3.93,4.04);sombra(6.9,C,3.91,10.2)
  sombra(-3.7,65.4,2.91,3.21);sombra(3.6,74,2.91,3.21)
  for(const x of [0,640]){
   const b=g.createLinearGradient(x,0,x?570:70,0)
   b.addColorStop(0,'#462b18a8');b.addColorStop(1,'#64432100')
   g.fillStyle=b;g.fillRect(x?570:0,0,70,1536)
  }
 })
 const hojas=lienzo(T,256,128,g=>{
  for(let i=0;i<48;i++){
   const x=7+242*azar(),l=25+azar()*99
   for(let j=0;j<l;j+=4){
    const X=x+sin(i+j*.11)*5
    g.beginPath();g.ellipse(X,j,3+azar()*4,2+azar()*2,j%8?1:-1,0,TAU)
    g.fillStyle=['#38502c','#64803d','#9ba845','#4a733b','#80955a'][i%5];g.fill()
   }
  }
 })
 const columna=lienzo(T,256,256,g=>{
  const b=g.createLinearGradient(0,0,256,0)
  for(const [t,col] of [[0,'#846d59'],[.14,'#caac82'],[.22,'#fff5dc'],[.34,'#917960'],[.6,'#64554a'],[.74,'#dccaba'],[.9,'#b1a38f'],[1,'#846d59']])b.addColorStop(t,col)
  g.fillStyle=b;g.fillRect(0,0,256,256)
  for(let y=0;y<256;y+=4){
   g.fillStyle='#fff4cf30';g.fillRect(0,y,256,1)
   if(y%32===0){g.fillStyle='#59432988';g.fillRect(0,y+1,256,1.4)}
  }
 })
 return {tiendas,suelo,hojas,columna}
}
export function atrioViva(T){
 const mapas=texturas(T),trazos=new Map(),tonos=new Map(),obstaculos=[]
 const g=new T.Group()
 g.name='Galerías de Viva Barranquilla'
 // Coordenadas locales. El signo de d se invierte al emitir los vértices.
 function cara(puntos,col,tipo='obra',uv,ind){
  if(!trazos.has(tipo))trazos.set(tipo,{p:[],c:[],i:[],u:[]})
  const {p,c,i,u}=trazos.get(tipo),n=p.length/3
  if(!tonos.has(col))tonos.set(col,new T.Color(col))
  const color=tonos.get(col)
  for(const [x,y,d] of puntos){p.push(x,y,-d);c.push(color.r,color.g,color.b)}
  if(uv)u.push(...uv)
  for(const j of ind||[0,1,2,0,2,3])i.push(n+j)
 }
 function panel(A,B,y,h,color,tipo='obra',uv){
  const [x,d]=A,[X,D]=B
  cara([[x,y,d],[X,y,D],[X,y+h,D],[x,y+h,d]],color,tipo,uv)
 }
 function piso(x,d,w,l,y,color,tipo='obra',uv){
  cara([[x-w/2,y,d-l/2],[x+w/2,y,d-l/2],[x+w/2,y,d+l/2],[x-w/2,y,d+l/2]],color,tipo,uv)
 }
 function caja(x,y,d,w,h,l,col,frente=col){
  const a=x-w/2,b=x+w/2,u=d-l/2,v=d+l/2
  piso(x,d,w,l,y+h/2,col);piso(x,d,w,l,y-h/2,frente)
  panel([a,u],[b,u],y-h/2,h,frente);panel([a,v],[b,v],y-h/2,h,frente)
  panel([a,u],[a,v],y-h/2,h,col);panel([b,u],[b,v],y-h/2,h,col)
 }
 function cilindro(x,y,d,r,h,color,n=15,tipo='obra'){
  const tapa=[],ind=[]
  for(let j=0;j<n;j++){
   const a=TAU*j/n,b=TAU*(j+1)/n
   const A=[x+r*cos(a),d+r*sin(a)],B=[x+r*cos(b),d+r*sin(b)]
   panel(A,B,y,h,color,tipo,tipo==='columna'?[j/n,0,(j+1)/n,0,(j+1)/n,1,j/n,1]:null)
   tapa.push([A[0],y+h,A[1]])
   if(j>1)ind.push(0,j-1,j)
  }
  cara(tapa,tipo==='columna'?bronce:color,'obra',null,ind)
 }
 function baranda(A,B,y,j,altura=1.11){
  const [x,d]=A,[X,D]=B,dx=X-x,dz=D-d,L=hypot(dx,dz)
  const nx=-dz/L,nz=dx/L
  panel(A,B,y,altura,0x9fcbda,'cristal')
  panel(A,B,y+.67,altura*.07,0xe8f2ec,'cristal')
  panel(A,B,y+.01,.083,0xad9581)
  panel(A,B,y+altura-.033,.074,0x453730)
  panel([x+nx*.02,d+nz*.02],[X+nx*.02,D+nz*.02],y+altura-.004,.023,0xc7bcab)
  caja(x,y+altura/2,d,.042,altura,.042,0x765f4c)
  if(j%4===1){
   const a=[x+nx*.23,d+nz*.23],b=[X+nx*.23,D+nz*.23]
   panel(a,b,y-.21,.35,bronce)
   panel([a[0]+nx*.05,a[1]+nz*.05],[b[0]+nx*.05,b[1]+nz*.05],y-.96,1.27,0xffffff,'hojas',[0,0,1,0,1,1,0,1])
  }
 }
 function anillo(d,rx,rd,n){
  return Array.from({length:n},(_,j)=>[rx*cos(j*TAU/n),d+rd*sin(j*TAU/n)])
 }
 const vacios=ovalos.map(([d,w,l],i)=>anillo(d,w,l,i?32:48))
 const marco=[[-14.8,22],[-12,22],[-8,20.62],[-4,19.78],[0,19.53],[4,19.78],[8,20.62],[12,22],[14.8,22],[14.8,F],[-14.8,F]]
 const vertices=p=>p.map(([x,d])=>new T.Vector2(x,d))
 const indices=T.ShapeUtils.triangulateShape(vertices(marco),vacios.map(vertices)).flat()
 function losa(y,color){
  const todos=[...marco,...vacios[0],...vacios[1]]
  cara(todos.map(([x,d])=>[x,y,d]),color,'obra',null,indices)
 }
 // Huecos reales en la losa, intradós marfil, lucernarios y jardineras colgantes.
 for(let nivel=1;nivel<=4;nivel++){
  const y=H*nivel,ultimo=nivel===4
  losa(y-.74,0xf1ddc3);if(!ultimo)losa(y,0xb49579)
  for(const [k,hueco] of vacios.entries())for(let j=0;j<hueco.length;j++){
   const A=hueco[j],B=hueco[(j+1)%hueco.length]
   panel(A,B,y-.74,.74,ultimo?0x534940:blanco)
   if(!ultimo){
    // Los puentes de desembarque de las escaleras abren dos pasos.
    if(k===0&&A[0]>4.88&&A[0]<9.5&&abs(A[1]-C)>7.1)continue
    if(k===1&&nivel===2&&j>=1&&j<=5)continue
    baranda(A,B,y,j)
   }
   const [x,d]=A
   if(j%2===0){
    const X=x*1.109,D=ovalos[k][0]+(d-ovalos[k][0])*1.082
    piso(X,D,.29,.29,y-.759,0xfff8cd);piso(X,D,.18,.18,y-.765,0xffffff)
   }
  }
  for(const signo of [-1,1])for(let d=23.4;d<F;d+=2.6){
   const x=signo*13
   piso(x,d,.29,.29,y-.75,0xfff5be);piso(x,d,.18,.18,y-.76,0xffffff)
   if(d>61)piso(signo*8,d,.23,.23,y-.76,0xfffdfa)
  }
  for(const d of [24.6,58.7,83.2])for(let u=-10;u<11;u+=2.5)piso(u,d,.21,.21,y-.76,0xfffff6)
 }
 for(const [d,rx,rd] of ovalos){
  const y=H*4-.12
  piso(0,d,2*rx+.6,2*rd+.6,y,0xe2f6ff,'cielo')
  for(let x=-rx;x<=rx;x+=1.48)piso(x,d,.09,2*rd,y-.09,0x3e4d59)
  for(let i=-rd;i<=rd;i+=1.48)piso(0,d+i,2*rx,.093,y-.15,0x3b4c56)
  for(let i=-1;i<2;i++){
   const largo=2*rx*Math.sqrt(1-(7*i/rd)**2)
   caja(0,y-.35,d+i*7,largo,.32,.21,0x3d4851,0x51545a)
  }
 }
 const columnas=[[-11.55,C],[11.55,C],[-9.4,34],[9.4,34],[-9.4,52.4],[9.4,52.4],
  [-4.25,29.64],[4.25,29.64],[-4.25,56.9],[4.25,56.9],[-6.75,70.8],[6.75,70.8]]
 for(const [x,d] of columnas){
  obstaculos.push([x,d,.46])
  for(let j=0;j<4;j++){
   const y=.058+H*j
   cilindro(x,y,d,.415,H-.74,0xffffff,16,'columna')
   cilindro(x,y,d,.45,.16,0x775945)
   cilindro(x,y+H-.98,d,.46,.126,0x907458)
   cilindro(x,y+H-.86,d,.51,.055,0xffe7ab)
  }
 }
 piso(0,52,29.7,68,.059,0xffffff,'suelo',[0,1,1,1,1,0,0,0])
 // Escaparates: el fondo se separa del paño de vidrio para conservar
 // paralaje al caminar. Los rótulos proceden de fotos y del centro comercial.
 function local(A,B,y,id){
  const [x,d]=A,[X,D]=B,l=hypot(X-x,D-d)
  const nx=(d-D)/l,nz=(X-x)/l
  const trans=(u,v)=>[x+(X-x)*u+nx*v,d+(D-d)*u+nz*v]
  const u=(id%4)*.25,v=1-Math.floor(id/4)*.1
  panel(trans(0,.57),trans(1,.57),y,H-.68,0xffffff,'tiendas',[u+.001,v-.099,u+.249,v-.099,u+.249,v-.001,u+.001,v-.001])
  for(const f of [0,1]){
   panel(trans(f,0),trans(f,.64),y,H-.68,0x705b4d)
   const [xx,dd]=trans(f,0)
   caja(xx,y+2.35,dd,.21,4.7,.21,0x45382f)
  }
  for(let i=0;i<6;i++){
   const L=trans(i/6,0),R=trans((i+1)/6,0)
   const [U,V]=L
   caja(U,y+1.99,V,.04,3.98,.04,0x504640)
   if(i===2||i===3)continue
   panel(L,R,y,3.89,0xe2f6ff,'reflejo')
   panel(L,R,y,.14,negro)
  }
  panel(trans(0,0),trans(1,0),y+3.89,.065,negro)
  panel(trans(0,0),trans(1,0),y+4.71,.085,0xffe4b3)
 }
 let id=0
 for(let j=0;j<4;j++){
  const n=j===0?5:4,y=j*H
  for(const lado of [-1,1]){
   for(let k=0;k<n;k++){
    const d=22+(F-22)*k/n,D=22+(F-22)*(k+1)/n,x=14.5*lado
    local([x,lado===1?D:d],[x,lado===1?d:D],y,id++)
   }
   panel([12*lado,22],[14.54*lado,22],y,H,0xcab494)
  }
  panel([-14.6,F],[-6.8,F],y,H,0xbfaa94)
  panel([6.8,F],[14.6,F],y,H,0xbfaa94)
  local([-6.83,F],[6.83,F],y,id++)
 }
 // Módulo de la tercera planta. La plataforma ocupa un sector del ojo de la galería.
 // Se ajusta el centro del módulo a OSM 7660025859 y se devuelve la baranda al borde.
 {
  const x=74.5*c-15.1*s,d=74.5*s+15.1*c,y=2*H
  const [xl,dl]=vacios[1][6],[xr,dr]=vacios[1][1]
  caja((xl+6.25)/2,y-.365,(dl+dr)/2,6.25-xl,.72,dl-dr,blanco,borde)
  baranda([xl,dl],[xl,dr],y,0)
  baranda([xl,dr],[xr,dr],y,0)
  caja(x,y+.53,d,3.2,1.05,2.55,0xb62926)
  caja(x,y+1.1,d,3.35,.095,2.68,blanco)
  for(const k of [-1,1]){
   caja(x+k*1.44,y+1.91,d,.1,1.66,.11,acero)
   caja(x+k*.86,y+1.42,d,.59,.58,.68,0x503f38)
   for(let j=-2;j<=2;j++)cilindro(x+k*.86+.1*j,y+1.7,d,.043,.24,0xffecd9,7)
  }
  caja(x,y+2.99,d,3.9,.7,2.94,0x9f211e)
  // El frente hacia el vacío se lee desde la planta baja.
  const uv=[.501,.082,.749,.082,.749,.099,.501,.099]
  panel([x-1.95,d-1.48],[x+1.95,d-1.48],y+2.64,.7,0xffffff,'tiendas',uv)
  panel([x-1.96,d+1.47],[x-1.96,d-1.47],y+2.64,.7,0xffffff,'tiendas',uv)
  panel([x+1.95,d+1.48],[x-1.95,d+1.48],y+2.64,.7,0xffffff,'tiendas',uv)
 }
 // Reverso de los paneles curvos del vestíbulo y portal abierto.
 for(let i=-6;i<6;i++){
  const A=[i*2,19.54+2.5*(i/6)**2],B=[i*2+2,19.54+2.5*((i+1)/6)**2]
  if(i!==-1&&i!==0)panel(A,B,.02,4.6,0x556772)
  else panel(A,B,3.16,1.46,0x4b5358)
  panel(A,B,4.6,17.7,0x778b98)
  caja(A[0],i===0?12.63:11.03,A[1]+.045,.065,i===0?18.8:22,.091,0x42444a)
 }
 // Escaleras cruzadas de Contexto Urbano. El motor es plano. Las cabeceras
 // y el área bajo los peldaños bajos forman parte de los obstáculos.
 const xEsc=6.93
 for(const lado of [-1,1]){
  obstaculos.push([xEsc,C+lado*3.4,3.74,6.8])
  for(let j=0;j<4;j++){
   const d=C+lado*7.1
   caja(7.7,H*j-.33,d,5.4,.71,2.47,0xe6d6be,borde)
   if(j)baranda([5,d-1.22],[5,d+1.22],H*j,1)
  }
 }
 for(let nivel=0;nivel<3;nivel++)for(const k of [-1,1]){
  const x=xEsc+k*.81,dir=k*(nivel%2?1:-1),y=nivel*H+.075
  const d=C-dir*5.9,D=C+dir*5.9,n=30
  for(let j=0;j<n;j++){
   const p=d+(D-d)*j/n,h=y+H*(j+1)/n,w=(D-d)/n
   piso(x,p+w/2,1.18,abs(w),h,0x85867f)
   piso(x,p+w*.11,1.18,.042,h+.012,0xf8c849)
   panel([x-.59,p],[x+.59,p],h-H/n,H/n,0x4e504c)
  }
  const bordeEsc=(x,b,h,color,tipo='obra')=>cara([[x,y+b,d],[x,y+H+b,D],[x,y+H+b+h,D],[x,y+b+h,d]],color,tipo)
  const base=(b,w,color)=>cara([[x-w/2,y+b,d],[x+w/2,y+b,d],[x+w/2,y+H+b,D],[x-w/2,y+H+b,D]],color)
  base(-.64,1.53,0xb8a48e)
  for(const lado of [-1,1]){
   const X=x+.765*lado
   bordeEsc(X,-.64,.87,0xebe1ce);bordeEsc(X,.22,.82,0x8dc1d1,'cristal')
   bordeEsc(X,1.04,.086,0x383535);bordeEsc(X,.19,.047,0x755c4c)
   bordeEsc(x+lado*.59,-.06,.35,0x4f5558)
   for(const [z,h] of [[d,y],[D,y+H]]){
    panel([X,z-.65],[X,z+.65],h+.08,1,0x98bbca,'cristal')
    caja(X,h+1.08,z,.105,.077,1.31,0x38302a)
   }
  }
 }
 function maceta(x,d){
  cilindro(x,.07,d,.47,.67,0xd6c09d)
  cilindro(x,.71,d,.52,.08,0xf2e7cf)
  cilindro(x,.8,d,.46,.02,0x442b1d)
  for(let j=0;j<17;j++){
   const a=j*2.4,h=1.54+.46*sin(5*j),r=.51+.15*sin(73*j)
   const p=(t,y,v)=>[x+r*t*cos(a)-v*sin(a),y,d+r*t*sin(a)+v*cos(a)]
   const bajo=p(0,.79,0),alto=p(1,h-.13,0),m=p(.57,h,.01)
   cara([bajo,p(.57,h-.06,-.116),alto,m],0x729338);cara([bajo,m,alto,p(.57,h-.06,.106)],0x527436)
  }
  obstaculos.push([x,d,.52])
 }
 for(const s of [-1,1]){
  for(const d of [24.8,61.8,80.7])maceta(s*10.56,d)
  const x=s*9.25
  for(const d of [39.1,66,75.15]){
   if(s===1&&d===39.1)continue
   caja(x,.28,d,.62,.42,2.81,0x574235)
   for(let i=-2;i<=2;i++)caja(x+i*.15,.535,d,.127,.112,3.04,0x9d6847,0x754b33)
   obstaculos.push([x,d,.72,3.01])
  }
 }
 // Islas de exhibición. Una vitrina de cristal y una mesa con productos.
 for(const [x,d] of [[-3.7,65.4],[3.6,74]]){
  obstaculos.push([x,d,2.4,3.72])
  caja(x,.41,d,2.4,.78,3.69,0xb68964,0x7e5c42)
  caja(x,.86,d,2.46,.13,3.75,0xffedbe,0xffdf83)
  for(const k of [-1,1]){
   panel([x+1.2*k,d-1.83],[x+1.2*k,d+1.83],.93,.43,0xb2d6dc,'cristal')
   panel([x-1.2,d+1.83*k],[x+1.2,d+1.83*k],.93,.43,0xb2d6dc,'cristal')
   for(let j=0;j<8;j++)caja(x+k*.77,1.04,d-1.45+j*.41,.32,.24,.23,[0xa74636,0x352f2d,0xd7b465][j%3])
  }
  piso(x,d,2.43,3.67,1.375,0xb9d6dd,'cristal')
  caja(x,1.56,d,.051,1.2,.94,0x462d23)
 }
 // El vehículo sobre tarima reproduce el tipo de exhibición de la foto
 // institucional del centro. La carrocería se define por secciones propias.
 function exhibicion(x,d){
  const a=-.48,C=cos(a),S=sin(a)
  const pos=(u,h,w)=>[x+u*C+w*S,h,d+w*C-u*S]
  cilindro(x,.066,d,2.97,.094,0xcdc1ae,36)
  cilindro(x,.16,d,2.9,.04,0xede6d8,36)
  cara([pos(-.95,.21,-2.05),pos(.95,.21,-2.05),pos(.95,.21,2.05),pos(-.95,.21,2.05)],0x6c645b)
  obstaculos.push([x,d,2.76])
  const perfiles=[[-2.2,.85,.7],[-1.82,.94,1.05],[-1.04,.94,1.12],[-.32,.84,1.76],
   [1.15,.84,1.8],[1.78,.9,1.51],[2.08,.94,1.15],[2.11,.91,.61]]
  const seccion=([p,u,h],s)=>[pos(s*u*.94,.4,p),pos(s*u,min(1.12,h),p),pos(s*u*.87,h,p),pos(0,h+.053,p)]
  for(const s of [-1,1]){
   for(let i=1;i<perfiles.length;i++){
    const A=seccion(perfiles[i-1],s),B=seccion(perfiles[i],s)
    for(let k=0;k<3;k++){
     const ventana=k===1&&i>=3&&i<=6||k===2&&(i===3||i===6)
     cara([A[k],B[k],B[k+1],A[k+1]],ventana?0x34434c:k===0?0xd8d7d1:0xfffcf0)
    }
   }
   cara([pos(s*.9,1.125,.28),pos(s*.9,1.125,.41),pos(s*.74,1.775,.41),pos(s*.74,1.775,.28)],0x211f20)
   for(const p of [-.1,1.18]){
    cara([pos(s*.97,1.02,p),pos(s*.97,1.02,p+.23),pos(s*.97,1.07,p+.23),pos(s*.97,1.07,p)],0x8b9394)
   }
   cara([pos(s*.81,1.14,-.82),pos(s*1.12,1.17,-.84),pos(s*1.1,1.29,-.79),pos(s*.88,1.25,-.77)],0x484c4e)
   for(const w of [-1.38,1.4])for(const [r,p,color] of [[.375,.949,0x292524],[.242,.967,0x8c8f93],[.127,.975,0x3e4144]]){
    const t=[],ind=[]
    for(let j=0;j<16;j++){
     const a=j*TAU/16;t.push(pos(s*p,.575+r*cos(a),w+r*sin(a)))
     if(r>.3){
      const b=(j+1)*TAU/16
      const v=(k,t)=>pos(s*k,.575+r*cos(t),w+r*sin(t))
      cara([v(.71,a),v(.71,b),v(p,b),v(p,a)],0x2c2827)
     }
     if(j>1)ind.push(0,j-1,j)
    }
    cara(t,color,'obra',null,ind)
   }
  }
  const parachoques=(w,W,h,H,color)=>cara([pos(-W,h,w),pos(W,h,w),pos(W,H,w),pos(-W,H,w)],color)
  parachoques(-2.202,.85,.42,.71,0x5c6363);parachoques(-2.21,.51,.43,.7,negro)
  parachoques(-2.211,.81,.67,.755,0xedfaff);parachoques(2.117,.9,.4,.98,0xe7e7e7);parachoques(2.119,.91,.87,.98,0xdd3329)
 }
 exhibicion(-5.47,46.5)
 const opacidades={cristal:.29,reflejo:.105},materiales={}
 for(const [tipo,l] of trazos){
  const geo=new T.BufferGeometry(),alfa=opacidades[tipo]||1
  geo.setAttribute('position',new T.Float32BufferAttribute(l.p,3))
  geo.setAttribute('color',new T.Float32BufferAttribute(l.c,3))
  if(l.u.length)geo.setAttribute('uv',new T.Float32BufferAttribute(l.u,2))
  geo.setIndex(l.i)
  // Luz horneada en los materiales. Una sola pasada para las barandas.
  const mat=materiales[tipo]=new T.MeshBasicMaterial({
   map:mapas[tipo]||null,vertexColors:true,side:T.DoubleSide,
   transparent:alfa<1,opacity:alfa,depthWrite:alfa===1,
   alphaTest:tipo==='hojas'?.43:0
  })
  mat.forceSinglePass=true
  const m=new T.Mesh(geo,mat)
  m.name='Atrio · '+tipo;g.add(m)
 }
 const nodo=new T.LOD()
 nodo.name='Atrio · acceso a pie'
 nodo.rotation.y=-a;nodo.position.set(origenX+52*s,0,origenZ-52*c)
 g.position.z=52
 nodo.addLevel(g,0);nodo.addLevel(new T.Group(),154,.08)
 function iluminar(n){
  materiales.cielo.color.setRGB(1-.96*n,1-.93*n,1-.84*n)
  materiales.obra.color.setRGB(1-.13*n,1-.17*n,1-.22*n)
  materiales.suelo.color.setRGB(1-.21*n,1-.28*n,1-.35*n)
 }
 function umbral(u){
  const k=Math.floor(u/2),v=u/2-k
  return 19.5+2.5*(k*k+v*(2*k+1))/36
 }
 function dentro(x,z){
  const dx=x-origenX,dz=z-origenZ,u=abs(dx*c+dz*s),d=dx*s-dz*c
  return u<=14.5&&d<=F&&d>=(u<=12?umbral(u):22)
 }
 function paso(x,z,r,y){
  if(r>.8||y>4.61)return false
  const dx=x-origenX,dz=z-origenZ,X=dx*c+dz*s,u=abs(X),d=dx*s-dz*c
  if(u+r>14.43||d+r>F||d<17.92)return false
  // Las puertas correderas abiertas dejan cuatro metros de luz.
  if(u+r<1.94&&d<=21.2)return y<3.16
  if(d-r<(u+r<=12?umbral(u+r):22))return false
  for(const [v,w,b,l] of obstaculos){
   if(l?abs(X-v)<r+b/2&&abs(d-w)<r+l/2:(X-v)**2+(d-w)**2<(b+r)**2)return false
  }
  return true
 }
 const interior={x:origenX+31*s,z:origenZ-31*c,a}
 return {nodo,interior,iluminar,paso,dentro}
}
