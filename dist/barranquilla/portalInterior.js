import {marcaLocal,acabadoMarca} from './marcas.js'
// Vestíbulo de triple altura y tramo comercial de Portal del Prado.
// Coordenadas en metros, con origen en la vertical del lucernario.
const {PI,cos,sin,abs,hypot,max,min}=Math
const tau=2*PI,prof=22.6,marfil=0xf5f0dd,laton=0xc7a377,piedra=0xe5d9be,
 acero=0x9ca6a7,marco=0x504039,led=0xfffce8,verde=0x23545b
// Según el directorio oficial. Los dos tramos de la planta baja comparten la cota de acceso.
// Para los paños tapados por el ascensor no se asigna un comercio. Ver VIVA_PORTAL.md.
const anillo=[
 ['L1-00','SAO','#bf2236','estantes'],['L1-01','Bancolombia','#353340','estantes'],
 ['L1-06','Claro','#bd241e','estantes'],['L1-18','Cromantic','#3a2533','estantes'],
 ['L1-19-20','VÉLEZ','#46291e','calzado'],['L1-23-24','La Cabaña del Jean','#233c4f'],
 ['L1-27','Leonisa','#52344e'],['L1-28','Movies','#29283d'],
 ['L1-51','ALFORD','#542822','calzado'],['L1-52','Lafam','#36697b','estantes'],
 ['L1-53','MOMA','#362c32'],['L1-54-55-56','calzatodo','#931522','calzado'],
 ['L1-57-58-59','Bata','#f4e4c8','calzado','#c42318'],['L1-60','GMO','#17212a','estantes'],
 ['L1-61','Chevignon','#19344c'],['L1-62','JOSH','#19252d'],['L1-63','STOP JEANS','#354962'],
 ['L1-66-67-71','SEVEN • SEVEN','#313538'],['L1-76','MINISO','#b82b35','estantes'],
 ['L1-77-78','TOTTO','#a32622','estantes']
]
const pasillo=[
 ['L1-29-30-31','QUEST','#c72921'],['L1-32-33','ELA','#ecdfc6','moda','#3b2723'],
 ['L1-34','NAF NAF','#faf1e8','moda','#332620'],['L1-37-38-43-44-45','STUDIO F','#202120'],['L1-39','KOAJ','#16191a'],
 ['L1-46','Calzabella','#482935','calzado'],['L1-42','BUZIOS','#1b1c22'],
 ['L1-41','Renzo','#273344'],['L1-40','Cáñamo','#50362b'],['L1-82','Americanino','#142637']
]
const alta=[
 ['L2-01','Sándwich Qbano','#8f2925','comida'],['L2-02','Sr. Wok','#76251b','comida'],
 ['L2-03','Presto','#b42419','comida'],['L2-06','Piko Riko','#b2321e','comida'],
 ['L2-08','MR CHUZZ','#933322','comida'],['L2-10','Frisby','#ffbc1d','comida','#a22323'],
 ['L2-13','El Churrasquito','#ae251f','comida'],['L2-14-15','McDonald’s','#ad241b','comida'],
 ['L2-17','La Herradura','#583119','comida'],['L2-19','LA GLORIOSA','#334228','comida'],
 ['L2-23','MACAAM','#273842'],['L2-30','Yirle Glam Boutique','#412232','estantes'],
 ['L2-31-32','MIC','#337b8c'],['L2-33-34','YOYO','#792330'],['L2-40','GLAM','#4e3140'],
 ['L2-41-42-43-47-48-49','Sportline America','#1e253a'],
 ['L2-53-54-55-56-57-58-59','ARTURO CALLE','#1f1c1a'],
 ['L2-62-63-64','KOAJ','#1d2127'],['L2-67','Las Rocas','#1c554d','comida'],
 ['L2-79','Panamericana','#b04921','estantes'],['L2-84','KFC','#ac182b','comida']
]
const tiendas=[...anillo,...pasillo,...alta,['Isla piso 1','Postres McDonald’s','#a52922']]
export const comerciosPortal=tiendas.map(([n,nombre])=>[n,nombre])
const filas=Math.ceil(tiendas.length/4)
function uv(i){
 const l=i%4/4,b=1-Math.floor(i/4)/filas
 return [l+.001,b-1/filas+.001,l+.249,b-1/filas+.001,l+.249,b-.001,l+.001,b-.001]
}
const palmas=[[-9.34,3.51,10.8],[-7.3,7.1,8.91],[9.56,3.68,10.32],[9.3,-4.65,8.72],[4.2,-9.01,10.77]]
const columnas=Array.from({length:12},(_,i)=>[10.91*cos(tau*(i+.5)/12),10.91*sin(tau*(i+.5)/12)])
const corredor=(x,z)=>x>11.8&&x<38.9&&abs(z)<4.59
function materiales(T){
 function mapa(w,h,dibujar,repetir=false){
  if(typeof document==='undefined')return null
  const c=document.createElement('canvas');c.width=w;c.height=h
  const g=c.getContext('2d')
  if(!g)return null
  dibujar(g)
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4
  if(repetir)t.wrapS=t.wrapT=T.RepeatWrapping
  return t
 }
 // Zócalos, paños de terrazo y líneas de las juntas. Un módulo de 7,2 m.
 const piso=mapa(512,512,g=>{
  g.fillStyle='#c1af9e';g.fillRect(0,0,512,512)
  for(let x=0;x<8;x++)for(let y=0;y<8;y++){
   g.fillStyle=(x+y*3)%5?'#f2e8d5':'#eee2cb'
   g.fillRect(x*64,y*64,63.48,63.48)
   if(x%4===0&&y%4===0){
    g.fillStyle='#c9855a';g.fillRect(x*64,y*64,23,23)
    g.fillStyle='#ead7b2';g.fillRect(x*64+4,y*64+4,15,15)
   }
  }
  let semilla=230
  const rnd=()=>((semilla=Math.imul(semilla,1664525)+1013904223>>>0)/4294967296)
  for(let i=0;i<9500;i++){
   g.fillStyle=i%2?'#61260e12':'#ffffff52';g.fillRect(rnd()*512,rnd()*512,rnd()*2.4,rnd()*2.2)
  }
 },true)
 // Rótulos comerciales. Las marcas corresponden al directorio
 // del centro y la secuencia es ilustrativa, no un plano de locales.
 const letreros=mapa(2048,128*filas,g=>{
  for(const [i,[numero,nombre,fondo,tipo,tinta='#fff9e6']] of tiendas.entries()){
   const x=i%4*512,y=Math.floor(i/4)*128
   const pared=acabadoMarca(nombre,fondo)
   g.fillStyle=pared;g.fillRect(x,y,512,128)
   g.font=(nombre==='Bata'||nombre==='El Churrasquito'?'italic bold 73px Georgia':'bold 65px Arial')
   g.fillStyle=pared===fondo?tinta:pared==='#faf7f1'?'#211d1b':'#faf7f1';g.textAlign='center';g.textBaseline='middle';if(!marcaLocal(g,nombre,x+8,y+3,496,81))g.fillText(nombre,x+256,y+49,475)
   g.font='600 27px sans-serif';g.fillText(numero,x+256,y+103,475)
   g.fillStyle='#ffe497';g.fillRect(x,y+124,512,4)
  }
 })
 const basico=o=>new T.MeshBasicMaterial({side:T.DoubleSide,vertexColors:true,...o})
 return {
  base:basico(),vidrio:basico({transparent:true,opacity:.22,depthWrite:false,forceSinglePass:true}),
  piso:basico({map:piso}),letreros:basico({map:letreros})
 }
}

export function plazoleta(T,local,c,s){
 const [cx,cz]=local(0,-prof),objeto=new T.LOD(),sala=new T.Group()
 objeto.name='Plazoleta circular del Portal';objeto.position.set(cx,0,cz);objeto.rotation.y=Math.atan2(s,c)
 objeto.addLevel(sala,0);objeto.addLevel(new T.Group(),110)
 const lotes={},paleta=new Map()
 const p=(a,r,y,x=0,z=0)=>[x+cos(a)*r,y,z+sin(a)*r]
 function cara(t,v,m='base',uv,f=1){
  const b=lotes[m]??={p:[],i:[],k:[],uv:[]},j=b.p.length/3
  if(!paleta.has(t))paleta.set(t,new T.Color(t))
  const color=paleta.get(t)
  for(const u of v){b.p.push(...u);b.k.push(color.r*f,color.g*f,color.b*f)}
  for(let i=2;i<v.length;i++)b.i.push(j,j+i-1,j+i)
  if(uv)b.uv.push(...uv)
 }
 function caja(t,x,y,z,w,h,d){
  const a=x-w/2,b=x+w/2,l=y-h/2,u=y+h/2,f=z+d/2,r=z-d/2
  const A=[a,l,f],B=[b,l,f],C=[b,u,f],D=[a,u,f],E=[a,l,r],F=[b,l,r],G=[b,u,r],H=[a,u,r]
  cara(t,[A,B,C,D]);cara(t,[F,E,H,G],'base',null,.82)
  cara(t,[E,A,D,H],'base',null,.69);cara(t,[B,F,G,C],'base',null,.77)
  cara(t,[D,C,G,H]);cara(t,[E,F,B,A],'base',null,.58)
 }
 function faja(t,x,z,r,y,R,Y,n=36,a=0,b=tau,m='base'){
  for(let i=0;i<n;i++){
   const u=a+(b-a)*i/n,v=a+(b-a)*(i+1)/n
   cara(t,[p(u,r,y,x,z),p(v,r,y,x,z),p(v,R,Y,x,z),p(u,R,Y,x,z)],m,null,
    y===Y||m==='vidrio'?1:.88+.11*cos(u-.3))
  }
 }
 function cilindro(t,x,z,y,h,r,n=12){
  faja(t,x,z,r,y,r,y+h,n)
  faja(t,x,z,r,y+h,.001,y+h,n)
 }
 function suelo(v){
  cara(0xffffff,v,'piso',v.flatMap(([x,,z])=>[x/7.2,z/7.2]))
 }
 const rect=(x,z,w,d,y)=>[[x-w/2,y,z-d/2],[x+w/2,y,z-d/2],[x+w/2,y,z+d/2],[x-w/2,y,z+d/2]]
 // Atrio, pasillo lateral y espacio entre las dos hojas de acceso.
 for(let i=0;i<48;i++)suelo([[0,.048,0],p(i*tau/48,15.16,.048),p((i+1)*tau/48,15.16,.048)])
 suelo(rect(26.65,0,25.35,9.61,.055))
 suelo(rect(0,17.15,8.34,6.15,.055));suelo(rect(0,21.85,3.56,3.47,.055))
 for(const [r,R,t] of [[11.9,12.01,0xb87953],[11.58,11.72,0xc7996b],[6.44,6.52,0xb68368],[6.2,6.28,0xe4ceaa]]){
  faja(t,0,0,r,.063,R,.063,64)
 }
 // Incrustación de cerámica bajo la linterna, inspirada en la plaza.
 for(const [x,z,r,t] of [[-.81,-.88,.68,0x1478a9],[.74,-.53,.62,0xe7991a],[-.84,.36,.56,0x72963f],[.23,.66,.55,0xb63c38]]){
  faja(t,x,z,.18,.066,r,.066,22)
  cara(t,rect(x>0?x-r+.24:x+r-.24,z+1,.49,1.94,.067))
 }
 // Dos galerías anulares, antepechos de vidrio, pasamanos y focos.
 for(const y of [5.87,11.74]){
  faja(0xded2bb,0,0,10.34,y-.51,15.43,y-.51,48)
  faja(marfil,0,0,10.34,y-.51,10.34,y+.035,48)
  faja(piedra,0,0,10.34,y,15.33,y,48)
  faja(0x947d61,0,0,10.33,y-.48,10.33,y-.44,48)
  faja(0x3b9caa,0,0,10.41,y+.065,10.41,y+1.06,48,0,tau,'vidrio')
  for(const b of [.12,1.07])faja(acero,0,0,10.38,y+b,10.38,y+b+.064,48)
  for(let i=0;i<48;i++){
   const a=i*tau/48,[x,,z]=p(a,10.43,0)
   caja(acero,x,y+.53,z,.045,1.12,.045)
   const [u,,v]=p(a,11.66,0)
   cara(led,rect(u,v,.18,.18,y-.525))
  }
 }
 for(const [x,z] of columnas){
  faja(0xd6c4aa,x,z,.34,.06,.34,17.58,10)
  for(const y of [.19,1.08,4.85,6.78,10.9,12.18,16.8])faja(0x846951,x,z,.351,y,.351,y+.095,10)
  faja(0xb7a082,x,z,.59,.072,.33,.072,12)
 }
 // Cubierta traslúcida, radios y cinco coronas de lamas policromadas.
 faja(0xeee8da,0,0,7.8,17.34,15.6,17.34,64)
 faja(0xe2ceb3,0,0,7.84,17.34,7.53,17.91,64)
 faja(0xfff9d9,0,0,7.53,17.91,.001,19.52,64)
 faja(led,0,0,7.94,17.27,8.14,17.27,64)
 for(let i=0;i<64;i++){
  const a=i*tau/64
  cara(0x695543,[p(a,.14,19.36),p(a,7.58,17.87),p(a+.008,7.58,17.87),p(a+.017,.14,19.36)])
  for(let k=0;k<5;k++){
   const u=a+.015*(k%2),r=1.23+k*.95,h=15.84+.44*k+.19*cos(4*u)
   const tono=[0xab3921,0xf19721,0xd7501e,0x8e2817,0xe47b23][(k+(i%5===0?1:0))%5]
   cara(tono,[p(u,r,h+1.09),p(u+.083,r,h+1.09),p(u+.083,r+.56,h+.26),p(u,r+.56,h-.02)])
   cara(0x803c20,[p(u,r,h+1.09),p(u,r+.56,h-.02),p(u+.012,r+.49,h+.05)])
  }
 }
 faja(0xdd9744,0,0,.36,15.69,1.28,16.73,32)
 cilindro(led,0,0,15.59,.17,.41,18)
 // Cada vitrina se construye con fondo, escaparate, estantes y marco
 // en planos sucesivos. Los paños transparentes dejan ver el mobiliario.
 function tienda(x,z,a,w,y,id){
  const u=sin(a),v=cos(a),i=id
  const q=(l,h,d)=>[x+l*v+d*u,y+h,z-l*u+d*v]
  const panel=(t,l,h,d,W,H,m='base',uv)=>cara(t,[q(l-W/2,h,d),q(l+W/2,h,d),q(l+W/2,h+H,d),q(l-W/2,h+H,d)],m,uv)
  const pisoAlto=y>10
  if(pisoAlto||id<0){
   panel([0x15505b,0x176065,0x1e6164][Math.abs(id)%3],0,0,0,w+.035,5.72)
   for(const l of [-w*.48,0])panel(acero,l,0,.04,.067,5.55)
   panel(0x418586,0,3.26,.05,w,.07)
   panel(0x2c6e74,0,.4,.05,w,.45)
   return
  }
  panel(i%2?0x7f634b:0x493f39,0,.018,-.66,w+.86,5.51)
  for(const l of [-w*.5,w*.5])cara(0x98866d,[q(l,0,0),q(l,0,-.7),q(l,5.41,-.7),q(l,5.41,0)])
  panel(0xefdbaf,0,3.36,-.62,w,.14)
  panel(0xc3b39a,0,.03,-.51,w,.34)
  const [numero,,fondo,tipo='moda']=tiendas[i]
  if(tipo==='comida'){
   const mc=numero==='L2-14-15',tono=parseInt(fondo.slice(1),16)
   panel(mc?0xe8d1a7:0x342420,0,.02,-.63,w,3.3)
   for(let j=0;j<5;j++){
    const m=(j-2)*w*.18
    if(mc&&j<2){
     panel(0x453327,m,.28,-.23,w*.185,1.93)
     for(let k=-1;k<=1;k++)panel(0xc18d58,m+k*w*.05,.71,-.22,w*.044,1.35)
    }else{
     panel(led,m,2.31,-.49,w*.17,.86)
     panel(tono,m,2.55,-.47,w*.16,.06)
     for(let k=0;k<4;k++)panel(0x644227,m,2.7+k*.09,-.47,w*(.13-k*.013),.03)
     panel(j%2?0xbdac97:0x584c43,m,1.24,-.55,w*.17,.62)
    }
   }
   panel(mc?0x6c3b25:tono,mc?w*.17:0,.09,-.1,mc?w*.49:w*.94,1.14)
   panel(mc?0x341f19:0xffc74a,mc?w*.17:0,.12,-.09,mc?w*.49:w*.94,.28)
   panel(0x37302e,mc?w*.17:0,1.23,-.06,mc?w*.52:w*.97,.14)
   if(mc)panel(0xf2debd,0,3,-.08,w*.96,.49)
  }else if(tipo==='calzado'){
   for(const lado of [-1,1]){
    const x=lado*w*.31
    panel(0xffefd7,x,.14,-.49,w*.31,2.48)
    for(let j=0;j<5;j++){
     const y=.26+j*.47
     panel(0x774a36,x,y,-.33,w*.34,.055)
     for(let k=-1;k<=1;k++){
      const m=x+w*.10*k
      panel([0x3a2c29,0xb75735,0x293644,0xb99667][(i+k+j)%4],m,y+.08,-.28,w*.084,.13)
      panel(0x5a372c,m-.08,y+.2,-.28,w*.042,.074)
      panel(0xffecd5,m,y+.052,-.27,w*.089,.04)
     }
    }
   }
  }else if(tipo==='moda'){
   const colores=[0xdb543c,0xfce8d1,0x238a89,0xe1b952,0x273b58,0xb77c85]
   for(let j=0;j<5;j++){
    const h=1.6-.13*cos(j+i),m=(j-2)*w*.18,r=w*.12,t=colores[(i+j)%6]
    panel(0x93755b,m,h,-.5,.042,2.08-h)
    cara(t,[q(m-r*.48,h,-.46),q(m+r*.48,h,-.46),q(m+r*.37,h+.75,-.46),q(m-r*.37,h+.75,-.46)])
    cara(t,[q(m-r*.69,h+.47,-.45),q(m+r*.69,h+.47,-.45),q(m+r*.3,h+.81,-.45),q(m-r*.3,h+.81,-.45)])
    panel(0xe3d8bd,m,.48,-.28,w*.17,.42)
    panel(colores[(i+j+2)%6],m,.94,-.29,w*.11,.27)
    panel(led,m,3.27,-.18,w*.12,.065)
   }
   panel(acero,0,2.48,-.5,w*.91,.047)
  }else{
   for(let j=0;j<4;j++){
    panel(0xc0936b,0,.35+j*.6,-.34,w*.82,.09)
    panel(j%2?0x998770:0xc8bca1,0,.47+j*.6,-.38,w*.74,.36)
   }
  }
  if(tipo!=='comida')panel(0xa3c6cc,0,.12,.04,w-.09,3.45,'vidrio')
  panel(0x413833,0,3.51,.07,w+.04,1.31)
  panel(0xffffff,0,3.57,.09,w-.16,1.17,'letreros',uv(i))
  panel(piedra,0,4.8,.06,w+.06,.65)
  for(const h of [.1,3.4])panel(acero,0,h,.08,w,.065)
  for(const l of [-w*.49,w*.49,0])panel(aluminio,l,0,.081,.079,3.53)
 }
 const aluminio=0xd7d8ca
 let bajo=0
 for(let i=0;i<24;i++){
  const a=(i+.5)*tau/24
  for(let j=0;j<3;j++){
   if(!j&&[0,5,6,23].includes(i))continue
   // Se ordena la plazoleta a partir del arco visible desde la entrada.
   const n=(i+7)%24
   const id=!j?bajo++:j===1&&n<alta.length?anillo.length+pasillo.length+(n+6)%alta.length:-1
   tienda(15*cos(a),15*sin(a),-PI/2-a,3.98,j*5.87,id)
  }
 }
 // Vestíbulo retranqueado y paso de entrada, sin peldaño en la franja central.
 for(const dir of [-1,1]){
  caja(piedra,dir*4.05,2.69,17.06,.31,5.4,6.61)
  caja(marfil,dir*2.85,2.69,20.26,2.29,5.37,.26)
  caja(0x957454,dir*1.73,2.21,21.91,.13,4.65,3.16)
  caja(0xba8e55,dir*3.84,.22,17.16,.075,.39,6.14)
 }
 caja(marfil,0,5.36,17.95,8.2,.19,7.56)
 caja(piedra,0,4.55,21.9,3.51,.17,3.43)
 caja(led,0,4.45,21.91,2.68,.04,.14)
 // Corredor del ala de la 53 con bandas de terracota y luminarias.
 for(let i=0;i<5;i++)for(const dir of [-1,1]){
  tienda(16.73+i*4.96,4.61*dir,dir>0?PI:0,5.01,0,anillo.length+i+(dir>0?5:0))
  const x=16.93+i*4.98
  caja(led,x,5.23,dir*2.58,1.34,.11,.45)
  cara(0xc29a70,rect(x,dir*3.22,4.96,.16,.069))
  for(const t of [-1,0,1])cara(t?0xc78f61:0x86552e,rect(x+t*.5,dir*2.93,.46,.48,.073))
 }
 caja(marfil,26.8,5.39,0,25.49,.19,9.28)
 caja(0xdacbb1,39.18,2.71,0,.29,5.43,9.67)
 for(let i=0;i<6;i++)caja(0xac957c,16.91+4.28*i,5.25,0,.067,.13,9.22)
 for(const dir of [-1,1]){
  for(let i=0;i<28;i++){
   const x=33.19+i*.19,h=.17*(i+1)
   caja(0x303637,x,h/2,dir*1.01,.19,h,1.65)
   cara(0xc0b393,rect(x-.07,dir*1.01,.04,1.63,h+.018))
  }
  for(const z of [dir*1.91,dir*.11]){
   cara(0x66a9b1,[[33,.06,z],[38.7,4.62,z],[38.7,5.34,z],[33,.93,z]],'vidrio')
   cara(0x182c32,[[33,.93,z],[38.7,5.34,z],[38.7,5.46,z],[33,1.06,z]])
  }
 }
 // Isla de postres del primer piso. La ficha no precisa el pasillo.
 const ix=5.38,iz=4.76
 caja(marco,ix,.16,iz,3.57,.2,2.13)
 caja(0xa72b22,ix,.68,iz,3.5,.91,2.05)
 caja(marfil,ix,1.16,iz,3.62,.1,2.19)
 for(const d of [-1,1]){
  caja(marco,ix+d*1.55,1.89,iz,.085,1.55,.14)
  caja(0x614e41,ix+d*.78,1.49,iz,.72,.61,.85)
  caja(acero,ix+d*.78,1.72,iz+.42,.69,.13,.03)
  for(let k=-1;k<=1;k++)cilindro(0xeeb261,ix+d*.78+.16*k,iz+.77,1.21,.25,.066,8)
 }
 caja(0xa52a22,ix,2.88,iz,3.76,.81,2.21)
 for(const [x,z,w,d] of [[1.89,1.115,1.89,0],[-1.89,-1.115,-1.89,0],[-1.89,1.115,0,1.115],[1.89,-1.115,0,-1.115]]){
  const X=ix+x,Z=iz+z
  cara(0xffffff,[[X-2*w,2.48,Z-2*d],[X,2.48,Z],[X,3.29,Z],[X-2*w,3.29,Z-2*d]],'letreros',uv(tiendas.length-1))
 }
 for(let j=0;j<48;j++)for(const d of [-1,1]){
  const x=14.93+j*.5
  cara(0x433632,rect(x,4.21*d,.5,j%2?.49:.76,.073))
 }
 // Ascensor panorámico y dos tramos de escalera, tras la fuente.
 const ex=-5,ez=-9
 caja(0xb09477,ex,8.69,ez-2.88,7.31,17.4,1.51)
 caja(0x473a35,ex,8.62,ez-1.64,3.78,17.24,1.07)
 for(const lado of [-1,1]){
  const x=ex+lado*2.57
  caja(piedra,x,8.76,ez-1.49,1.73,17.52,2.67)
  for(let i=0;i<16;i++)caja(0xa38169,x,.35+i*1.04,ez-.143,1.75,.037,.05)
  for(let i=0;i<3;i++)caja(acero,ex+lado*(1.34+i*.17),8.76,ez-.62,.072,17.52,.63)
 }
 for(const y of [0,5.87,11.74]){
  caja(0x51676b,ex,y+1.94,ez-.9,2.69,3.88,.32)
  caja(aluminio,ex,y+1.75,ez-.68,.048,3.51,.091)
  caja(led,ex,y+3.59,ez-.68,2.4,.084,.13)
 }
 faja(verde,ex,ez-.74,1.53,11.89,1.53,14.62,20,0,PI)
 for(const y of [11.8,14.46])faja(acero,ex,ez-.74,1.63,y,1.63,y+.42,20,0,PI)
 for(let i=0;i<=8;i++){
  const [x,,z]=p(i*PI/8,1.55,0,ex,ez-.74)
  caja(0xd4dbd3,x,13.08,z,.061,2.88,.062)
 }
 for(let l=0;l<2;l++)for(let i=0;i<34;i++){
  const a=PI*(1-i/34),b=a-PI/34,h=5.87*(l+i/34),k=h+5.87/34
  const pt=(u,r,y)=>p(u,r,y,ex,ez)
  const banda=(t,r,d,H,m)=>cara(t,[pt(a,r,h+d),pt(b,r,k+d),pt(b,r,k+H),pt(a,r,h+H)],m)
  cara(0xf8f1dc,[pt(a,2.63,k),pt(b,2.63,k),pt(b,4.79,k),pt(a,4.79,k)])
  cara(0xc4a58a,[pt(a,2.63,h),pt(a,4.79,h),pt(a,4.79,k),pt(a,2.63,k)])
  cara(0xdacdb9,[pt(a,2.63,h-.31),pt(b,2.63,k-.31),pt(b,4.79,k-.31),pt(a,4.79,h-.31)])
  for(const r of [2.63,4.79]){
   banda(marfil,r,-.36,.19)
   banda(0x84b3b5,r,.18,1.2,'vidrio')
   banda(marco,r,1.15,1.24)
   if(i%2===0){
    const [x,,z]=pt(a,r,h)
    caja(acero,x,h+.69,z,.048,1.14,.048)
   }
  }
 }
 for(const d of [-1,1])for(const y of [5.87,11.74])caja(marfil,ex+3.68*d,y-.19,ez-1.52,2.28,.42,3.28)
 // Tres láminas de agua azul, borde de piedra y coronación terracota.
 for(let i=0;i<3;i++){
  const r=6.07-i*.64,h=.33+i*.36
  faja(0xb6a690,ex,ez,r,h-.36,r,h,32,0,PI)
  faja(0x75371f,ex,ez,r+.035,h,r-.22,h,32,0,PI)
  faja(0x7bcfda,ex,ez,r-.22,h-.029,r-(i===2?3.13:.65),h-.029,32,0,PI)
  faja(0xbbeced,ex,ez,r-.23,h-.023,r-.31,h-.023,32,0,PI)
 }
 // Palmas en alcorques y bancos con asientos de madera.
 for(const [x,z,h] of palmas){
  faja(0xa78260,x,z,.86,.067,.86,.42,12)
  faja(marfil,x,z,.9,.42,.65,.42,12)
  cilindro(0x524c34,x,z,.07,.28,.65)
  faja(0x9c8568,x,z,.159,.16,.12,h,10)
  for(let i=0;i<12;i++){
   const a=i*2.39+x,dx=cos(a),dz=sin(a),l=1.86+.38*sin(i*4.3)
   const hoja=(u,t)=>[x+u*l*dx+t*dz,h+u*(1-u)*4.35-u*u*(.7+.69*cos(i*3.2))-abs(t)*.42,z+u*l*dz-t*dx]
   for(const d of [-1,1])for(let j=0;j<4;j++){
    const f=j*.25,F=f+.25,r=sin(PI*f)*d*.26,R=sin(PI*F)*d*.26
    cara([0x445d25,0x658239,0x365625,0x84a04a][i%4],[hoja(f,0),hoja(f,r),hoja(F,R),hoja(F,0)])
   }
  }
 }
 for(const z of [-2.71,2.71]){
  for(const u of [-1,1])caja(marco,22+u,.29,z,.12,.52,.53)
  for(let i=0;i<4;i++)caja(0xb2845c,22,.56,z+i*.15-.23,2.45,.1,.13)
 }
 const mats=materiales(T)
 for(const [n,b] of Object.entries(lotes)){
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(b.p,3))
  g.setAttribute('color',new T.Float32BufferAttribute(b.k,3))
  if(b.uv.length)g.setAttribute('uv',new T.Float32BufferAttribute(b.uv,2))
  g.setIndex(b.i);g.computeBoundingSphere()
  const m=new T.Mesh(g,mats[n])
  m.name='Plazoleta · '+n;sala.add(m)
 }
 // El acceso usa la cota peatonal de la calle. Las galerías altas y
 // los tramos de escalera son escenografía, no rampas invisibles.
 function contiene(x,z,r){
  return hypot(x,z)<14.83-r||
   z>=0&&z<20.43&&abs(x)<3.79-r||
   z>=19&&z<24&&abs(x)<1.64-r||
   corredor(x,z)&&x<38.89-r&&abs(z)<(x<15.5?3.76:4.48)-r
 }
 function paso(x,v,r){
  const z=v+prof
  if(z>=23.35)return abs(x)<1.56-r&&r<.37
  if(z>19&&r>=.37)return false
  if(!contiene(x,z,r)||abs(x-ix)<1.82+r&&abs(z-iz)<1.11+r)return false
  if(z<ez&&abs(x-ex)<5.31+r||z>=ez&&hypot(x-ex,z-ez)<6.12+r)return false
  if(x>32.95-r&&abs(z)<2.05+r||abs(x-22)<1.29+r&&abs(abs(z)-2.71)<.33+r)return false
  for(const [u,w] of columnas)if((x-u)**2+(z-w)**2<(.35+r)**2)return false
  for(const [u,w] of palmas)if((x-u)**2+(z-w)**2<(.89+r)**2)return false
  return true
 }
 function dentro(x,z){
  const dx=x-cx,dz=z-cz,u=dx*c-dz*s,v=dx*s+dz*c
  return v<23.35&&contiene(u,v,0)
 }
 const [x,z]=local(1.25,12.56-prof),[u,v]=local(-3.31,-6.9-prof)
 return {objeto,paso,dentro,interior:{x,z,a:Math.atan2(u-x,z-v)}}
}
