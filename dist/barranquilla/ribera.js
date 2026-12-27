import {mercado} from './caimanInterior.js'
import {caiman,teselas} from './caiman.js'
// Orilla occidental del Magdalena, desde Puerta de Oro hasta el sector de La Loma.
// Coordenadas en metros sobre la misma cartografía de OpenStreetMap que la ciudad.
const {PI, sin, cos, hypot, abs, round, ceil, min, max} = Math
const tau=PI*2, blanco=0xfff7e3, acero=0x65757a, negro=0x223d43, arena=0xd9c7ab
const rojos=[0xee4152,0xff8a20,0xffc92a,0x22b476,0x25aec3,0x386bb4,0xcd3d8c]
const puestos=[
 ['Raspao de kola','#b52e57'],['Corozo y limón','#862648'],['Arepa de huevo','#d8681f'],
 ['Butifarras','#a93c2d'],['Bollo de yuca','#467444'],['Limonada de coco','#028994'],
 ['GRAN MALECÓN','#006b76'],['CAIMÁN DEL RÍO','#184932'],['MUELLE · PUERTA DE ORO','#114964'],
 ['PLAZA DE LAS LUCES','#44518b'],['LUNA DEL RÍO','#354b74'],['RÍOBUS    ·    KARAKALÍ','#0c8c44'],
 ['←   PUERTA DE ORO','#194863'],['MALECÓN   →','#194863'],['PABELLÓN DE CRISTAL','#235b62'],
 ['CARRUSEL DEL RÍO','#bf3244']
]

function pintar(T,w,h,pintor) {
 if(typeof document==='undefined')return null
 const c=document.createElement('canvas');c.width=w;c.height=h
 const g=c.getContext('2d')
 if(!g)return null
 pintor(g)
 const mapa=new T.CanvasTexture(c)
 mapa.wrapS=T.RepeatWrapping;mapa.wrapT=T.RepeatWrapping
 mapa.colorSpace=T.SRGBColorSpace;mapa.anisotropy=4
 return mapa
}
function baldosas(g) {
 let semilla=696
 const azar=()=>((semilla=Math.imul(semilla,1664525)+1013904223|0)>>>0)/4294967296
 g.fillStyle='#a59583';g.fillRect(0,0,768,768)
 for(let fila=0;fila<32;fila++)for(let j=-1;j<16;j++){
  const x=j*48+(fila%2)*24,y=fila*24,t=azar()
  g.fillStyle=(fila%14===12||fila%14===11)?(t<.66?'#897c73':'#b39d89'):
   (t<.12?'#bea790':t<.36?'#d4c3b3':t<.49?'#e9d2b2':'#ddc8aa')
  g.fillRect(x,y,47.3,23.3);g.fillStyle='#fff5dc55';g.fillRect(x,y,47.5,1)
 }
 for(let k=0;k<29000;k++){
  g.fillStyle=azar()<.5?'#fffce32a':'#5f4d421b'
  g.fillRect(azar()*768,azar()*768,azar()*2,1)
 }
}
function ciclovia(g) {
 g.fillStyle='#534f50';g.fillRect(0,0,768,192)
 g.fillStyle='#fff6d9'
 for(const y of [6,181])g.fillRect(0,y,768,6)
 g.fillStyle='#ffc93e';g.fillRect(0,93,196,6);g.fillRect(384,93,196,6)
 g.strokeStyle='#f6f1df';g.lineWidth=3
 for(let lado=0;lado<2;lado++){
  g.save();g.translate(200+400*lado,54+lado*84);g.rotate(lado*PI)
  for(const x of [-22,22]){
   g.beginPath();g.arc(x,7,13,0,tau);g.stroke()
  }
  g.beginPath()
  for(const p of [[22,7],[12,-18],[21,-18],[12,-18],[15,-10],[-9,-10],[-22,7],[0,7],[15,-10],[0,7],[-13,-17],[-19,-17],[-7,-17]])g.lineTo(...p)
  g.stroke();g.beginPath();g.moveTo(65,0);g.lineTo(115,0);g.moveTo(96,-12);g.lineTo(116,0);g.lineTo(96,12);g.stroke()
  g.restore()
 }
}
function carteles(g) {
 g.textAlign='center';g.textBaseline='middle';g.font='bold 56px sans-serif'
 puestos.forEach(([titulo,color],i)=>{
  const y=96*i
  g.fillStyle=color;g.fillRect(0,y,512,96)
  g.fillStyle='#fff8e2';g.fillText(titulo,256,y+47,468)
  for(let j=0;j<8;j++){
   g.fillStyle=['#f7bc27','#fd6e40','#fecc52','#21b795'][j%4]
   g.fillRect(64*j,y+86,64,4)
  }
 })
}

// El eje local X recorre la ribera en dirección suroriental. +Z mira hacia tierra.
// Se hornea el giro de cada pieza para agrupar todas las mallas de un sector.
function construir(T,grupo,materiales){
 const lotes=new Map(),tintas=new Map()
 let X=0,Z=0,dx=1,dz=0
 function marco(x=0,z=0,a=0){X=x;Z=z;dx=cos(a);dz=sin(a)}
 function cara(color,puntos,tipo='base',uv){
  if(!lotes.has(tipo))lotes.set(tipo,{v:[],c:[],i:[],u:[]})
  const {v,c,i,u}=lotes.get(tipo),n=v.length/3
  if(!tintas.has(color))tintas.set(color,new T.Color(color))
  const {r,g,b}=tintas.get(color)
  for(const [x,y,z] of puntos){
   v.push(X+dx*x-dz*z,y,Z+dz*x+dx*z);c.push(r,g,b)
  }
  for(let j=2;j<puntos.length;j++)i.push(n,n+j-1,n+j)
  if(uv)u.push(...uv)
 }
 function caja(x,y,z,w,h,d,color,tipo) {
  const a=x-w*.5,b=x+w*.5,l=y-h*.5,k=y+h*.5,m=z-d*.5,n=z+d*.5
  const A=[a,l,m],B=[b,l,m],C=[b,l,n],D=[a,l,n],E=[a,k,m],F=[b,k,m],G=[b,k,n],H=[a,k,n]
  if(l>.08)cara(color,[A,B,C,D],tipo)
  cara(color,[H,G,F,E],tipo)
  cara(color,[D,C,G,H],tipo);cara(color,[B,A,E,F],tipo)
  cara(color,[C,B,F,G],tipo);cara(color,[A,D,H,E],tipo)
 }
 function aviso(i,x,y,z,w,h,lado=1) {
  const v=1-i/16,a=x-lado*w/2,b=x+lado*w/2
  cara(0xffffff,[[a,y-h/2,z],[b,y-h/2,z],[b,y+h/2,z],[a,y+h/2,z]],'aviso',
   [.004,v-.061,.996,v-.061,.996,v-.001,.004,v-.001])
 }
 function suelo(x,z,w,h,y=.09) {
  cara(0xffffff,[[x-w/2,y,z+h/2],[x+w/2,y,z+h/2],[x+w/2,y,z-h/2],[x-w/2,y,z-h/2]],'baldosa',
   [0,0,w/12,0,w/12,h/12,0,h/12])
 }
 function cerrar(){
  for(const [tipo,{v,c,i,u}] of lotes){
   const g=new T.BufferGeometry()
   g.setAttribute('position',new T.Float32BufferAttribute(v,3))
   g.setAttribute('color',new T.Float32BufferAttribute(c,3))
   if(u.length)g.setAttribute('uv',new T.Float32BufferAttribute(u,2))
   g.setIndex(i);g.computeVertexNormals();g.computeBoundingSphere()
   const m=new T.Mesh(g,materiales[tipo]);m.name='Ribera · '+tipo
   m.receiveShadow=true;m.castShadow=tipo==='base'||tipo==='cristal'
   grupo.add(m)
  }
  lotes.clear()
 }
 return {marco,cara,caja,aviso,suelo,cerrar}
}

function bordeDelRio(red) {
 let borde=[]
 for(const [tipo,p] of red.base.zonas){
  if(tipo!==1)continue
  const tramo=[]
  for(let i=0;i<p.length;i+=2){
   const x=p[i],z=p[i+1]
   if(x> -2&&x<=2200&&abs(z-x+3000)<165)tramo.push([x,z])
  }
  if(tramo.length>borde.length)borde=tramo
 }
 if(borde.at(-1)?.[0]<borde[0]?.[0])borde.reverse()
 const arista=(a,b)=>{
  const x=b[0]-a[0],z=b[1]-a[1],l=hypot(x,z)||1
  return [x/l,z/l]
 }
 // La bisectriz comparte vértices en los cambios de rumbo, incluso en las curvas.
 return borde.map(([x,z],i)=>{
  const [a,b]=arista(borde[max(0,i-1)],borde[i])
  const [u,v]=arista(borde[i],borde[min(i+1,borde.length-1)])
  const f=max(.45,1+a*u+b*v)
  return (d,y)=>[x-(b+v)*d/f,y,z+(a+u)*d/f]
 })
}
function paseo(red,o){
 const {marco,caja,cara,cerrar,aviso}=o,borde=bordeDelRio(red)
 let total=0,siguiente=9
 for(let i=1;i<borde.length;i++){
  const A=borde[i-1],B=borde[i],[x,,z]=A(0,0),[u,,v]=B(0,0)
  const l=hypot(u-x,v-z),a=Math.atan2(v-z,u-x),medio=(x+u)/2
  marco()
  const faja=(d,h,D,H,c,t='base',r=0)=>{
   const uv=r?[total/r,0,(total+l)/r,0,(total+l)/r,1,total/r,1]:null
   cara(c,[A(d,h),B(d,h),B(D,H),A(D,H)],t,uv)
  }
  faja(-.2,-.5,-.2,.17,0x8e8c83)
  faja(-.2,.17,.43,.17,0xefe3cd)
  faja(.43,.12,12.43,.12,0xffffff,'baldosa',12)
  if(medio<367||medio>501)faja(8,.14,11.2,.14,0xffffff,'bici',12.8)
  if(medio<122.2||medio>132.8){
   faja(.05,1.23,.19,1.23,0xc0c5c4)
   faja(.19,1.23,.19,1.14,acero)
   faja(.12,.31,.12,.37,acero)
   faja(.12,.7,.12,.75,acero)
   const n=ceil(l/2.6)
   const [px,,pz]=A(.12,0),[qx,,qz]=B(.12,0)
   for(let j=0;j<n;j++){
    const xx=px+(qx-px)*j/n,zz=pz+(qz-pz)*j/n
    cara(acero,[[xx-.056,.15,zz],[xx+.056,.15,zz],[xx+.056,1.2,zz],[xx-.056,1.2,zz]])
    cara(acero,[[xx,.15,zz-.056],[xx,.15,zz+.056],[xx,1.2,zz+.056],[xx,1.2,zz-.056]])
   }
  }
  for(;siguiente<total+l;siguiente+=23){
   const k=round(siguiente/23),t=(siguiente-total)/l
   const m=x+(u-x)*t,n=z+(v-z)*t
   if(m>118&&m<141||m>324&&m<344||m>529&&m<564||m>367&&m<502)continue
   marco(m,n,a)
   caja(0,3.22,1.05,.145,6.4,.145,acero)
   caja(0,.45,1.05,.32,.74,.32,negro)
   caja(0,6.48,1.05,1.18,.14,.25,acero)
   for(const s of [-1,1])caja(.52*s,6.34,1.05,.46,.17,.53,0xffeac4,'luz')
   if(k%4===0){
    caja(0,3.6,1.16,2.3,1.02,.09,negro)
    aviso(12,0,3.85,1.22,2.22,.45)
    aviso(13,0,3.35,1.22,2.22,.45)
   }
   if(k%2===0){
    for(const s of [-1,1])caja(5+s*.84,.34,4,.32,.46,.54,arena)
    caja(5,.6,4,2.62,.12,.57,0xb56f43)
    caja(5,.88,4.27,2.65,.44,.08,0xb57448)
    caja(7.65,.57,4,.58,.9,.58,0x41595a)
    caja(7.65,1.04,4,.61,.07,.61,0x849697)
   }
  }
  total+=l
  if(i%10===0)cerrar()
 }
 cerrar()
}

// Letras independientes, caras recortadas y cantos de 32 cm.
function letras(T,{marco,caja,cara,suelo}){
 const A=[[0,0],[3.4,10],[6.6,10],[10,0],[7.1,0],[6.5,2.1],[3.5,2.1],[2.9,0]]
 const ojo=[[2.8,6.1],[5.6,6.1],[6.3,6.6],[6.3,7.3],[5.6,7.8],[2.8,7.8]]
 const trazos={
  B:[[[0,0],[0,10],[6.8,10],[8.9,8.4],[8.9,6],[7.5,5],[9.2,3.9],[9.2,1.6],[7,0]],ojo,ojal(0)],
  A:[A,[[4,4.2],[5,7.4],[6,4.2]]],
  R:[[[0,0],[0,10],[6.7,10],[9,8.4],[9,5.6],[6.9,4.1],[9.7,0],[6.5,0],[4,3.7],[2.8,3.7],[2.8,0]],ojal(4)],
  N:[[[0,0],[0,10],[2.6,10],[6.9,4.3],[6.9,10],[9.7,10],[9.7,0],[7.1,0],[2.8,5.7],[2.8,0]]],
  Q:[[[0,2],[0,8],[2,10],[7.6,10],[9.6,8],[9.6,2],[9,1.4],[10,-.2],[7.5,-1],[6.8,0],[2,0]],
     [[2.8,3.2],[3.6,2.3],[5.1,2.3],[4.4,3.3],[6.1,4.4],[6.8,3.4],[6.8,6.8],[6,7.7],[3.6,7.7],[2.8,6.8]]],
  U:[[[0,10],[2.8,10],[2.8,3.4],[3.8,2.3],[5.8,2.3],[6.8,3.4],[6.8,10],[9.6,10],[9.6,2.4],[7.5,0],[2.2,0],[0,2.4]]],
  I:[[[0,0],[0,10],[3,10],[3,0]]],
  L:[[[0,0],[0,10],[2.8,10],[2.8,2.4],[8,2.4],[8,0]]]
 }
 function ojal(h){return [[2.8,2+h*.85],[5.7,2+h*.85],[6.35,2.5+h*.85],[6.35,3.35+h*.95],[5.7,3.9+h*.95],[2.8,3.9+h*.95]]}
 marco(546.2,-2475.6,.756)
 suelo(0,7,42,21,.113)
 caja(0,.33,0,31,.42,1.32,0xeee4d6)
 caja(0,.49,.676,31,.075,.026,0xffdb89,'luz')
 let x=-14.45
 for(const [i,l] of Array.from('BARRANQUILLA').entries()){
  const anillos=trazos[l].map(t=>t.map(([a,b])=>new T.Vector2(x+a*.244,.56+b*.30)))
  const caras=T.ShapeUtils.triangulateShape(anillos[0],anillos.slice(1)),vertices=anillos.flat()
  for(const tri of caras){
   for(const z of [.16,-.16])cara(rojos[i%7],tri.map(k=>[vertices[k].x,vertices[k].y,z]))
  }
  for(const a of anillos)for(let k=0;k<a.length;k++){
   const p=a[k],q=a[(k+1)%a.length]
   cara(0xffdbb2,[[p.x,p.y,-.16],[q.x,q.y,-.16],[q.x,q.y,.16],[p.x,p.y,.16]])
  }
  x+=max(...trazos[l][0].map(p=>p[0]))*.244+.22
 }
}
function muelle({marco,caja,aviso,suelo}){
 marco(127.5,-2859.75,.676)
 suelo(0,10,29,21,.102)
 caja(0,.12,-5.36,13.55,.42,11.1,0x5f6469)
 for(let i=0;i<38;i++)caja(0,.35,-.04-.286*i,13.5,.065,.275,i%3===0?0xbf8754:0xb5774c)
 for(const s of [-1,1]){
  for(let i=0;i<5;i++)caja(6.57*s,.83,-i*2.6,.12,1.17,.12,acero)
  for(const h of [.76,1.41])caja(6.57*s,h,-5.2,.1,.09,10.5,acero)
  for(const i of [1,5,9]){
   caja(6.97*s,.59,-i,.49,1.66,.54,negro)
   caja(6.97*s,1.42,-i,.53,.19,.59,0xffbe21)
  }
  caja(s*4.2,1.91,-1,.28,3.61,.28,negro)
 }
 caja(0,3.73,-1,9.45,1.57,.27,negro)
 for(const s of [-1,1])aviso(8,0,3.73,-1+.153*s,9.4,1.54,s)
 caja(0,4.59,-1,10.18,.18,2.6,blanco)
}
function comercio({marco,caja,cara,aviso,suelo},x,z,a,i){
 marco(x,z,a)
 suelo(0,0,10,9,.103)
 const color=rojos[i%7]
 caja(0,.65,0,4.25,1.12,2.75,0x966042)
 caja(0,1.26,0,4.75,.15,3.21,blanco)
 for(const s of [-1,1]){
  for(const t of [-1,1])caja(s*2.03,1.68,t*1.27,.15,3.25,.15,negro)
  caja(0,2.63,1.29*s,4.12,.09,.13,0xffe3a6,'luz')
  caja(0,3.41,s*1.39,4.5,.97,.18,color)
  aviso(i,0,3.39,s*1.495,4.51,.92,s)
  for(let k=0;k<12;k++){
   const u=(k-6)*.46
   cara(k%2?blanco:color,[[u,2.64,s*2.06],[u+.46,2.64,s*2.06],[u+.46,3.16,s*1.35],[u,3.16,s*1.35]])
   cara(k%2?blanco:color,[[u,2.42,s*2.06],[u+.46,2.42,s*2.06],[u+.46,2.64,s*2.06],[u,2.64,s*2.06]])
  }
 }
 caja(0,3.06,0,5.52,.13,2.81,color)
 caja(-1.39,1.7,.38,.98,.72,.75,0x728e91,'cristal')
 caja(-1.39,2.1,.38,1.14,.08,.8,negro)
 for(let j=0;j<6;j++){
  const x=.35+j*.24
  caja(x,1.53,.92,.18,.41,.18,[0xffb723,0xe33547,0x86bd59][j%3])
  caja(x,1.76,.92,.13,.08,.13,blanco)
 }
 // Dos mesas bajo sombrillas radiales.
 for(const s of [-1,1]){
  const cx=4.4*s
  caja(cx,1.27,0,.09,2.45,.09,acero)
  caja(cx,.97,0,1.18,.1,1.18,blanco)
  for(let j=0;j<10;j++){
   const p=k=>[cx+cos(k*tau/10)*1.78,2.07,sin(k*tau/10)*1.78]
   cara(j%2?color:blanco,[p(j),[cx,2.54,0],p(j+1)])
  }
  for(const t of [-1,1]){
   caja(cx,.34,t,.49,.52,.49,color)
   caja(cx,.85,t*1.21,.49,.56,.08,color)
  }
 }
}

const contorno=[[1189.2,-1779.9],[1177.4,-1750.9],[1212,-1711.3],[1226,-1766.2]]
function pabellon({marco,caja,cara,aviso,suelo}){
 marco(1200.2,-1745.8,.353)
 suelo(0,0,53,62,.085)
 marco()
 const azules=[0x539990,0x68a39f,0x65a7a3,0x5d9395,0x488484]
 cara(0xaabfc0,contorno.map(([x,z])=>[x,12.31,z]))
 for(let i=0;i<4;i++){
  const [x,z]=contorno[i],[u,v]=contorno[(i+1)%4],l=hypot(u-x,v-z)
  marco(x,z,Math.atan2(v-z,u-x))
  caja(l/2,6.11,-.21,l,12.25,.21,0x275254)
  const n=round(l/2.1),w=l/n
  for(let j=0;j<n;j++)for(let k=0;k<5;k++){
   const a=w*j+.034,b=a+w-.068,h=k*2.41+.21
   const c=azules[(j*3+k*4)%5]
   cara(c,[[a,h,0],[b,h,0],[b,h+2.34,0],[a,h+2.34,0]],'cristal')
  }
  if(i===3||i===1){
   caja(l/2,1.71,.08,7.75,3.42,.25,0x224248)
   for(let j=-2;j<=2;j++)caja(l/2+1.32*j,1.62,.25,1.21,3.1,.11,0x637f7d,'cristal')
   caja(l/2,3.6,.78,9,.35,2.1,blanco)
   aviso(14,l/2,4.39,.13,9.14,1.14)
  }
 }
}

// Explanada de la rueda. El carrusel tiene su propio eje de rotación.
function plaza(T,grupo,materiales,o){
 const {marco,caja,cara,aviso,suelo}=o
 marco(1293.7,-1674.1,.742)
 suelo(0,2,104,80,.091)
 suelo(0,-44,20,22,.098)
 for(const s of [-1,1]){
  for(const v of [21,28,35,42]){
   caja(v*s,.26,29,3.61,.42,1.68,arena)
   caja(v*s,.59,29,3.34,.41,1.43,0x669343)
   caja(v*s,1.31,27.82,.16,2.51,.16,acero)
   caja(v*s,2.69,27.82,.58,.46,.58,0xffdec0,'luz')
  }
  caja(s*6.32,2.78,25,.48,5.52,.48,blanco)
 }
 caja(0,5.12,25,13.1,1.96,.36,negro)
 aviso(10,0,5.11,25.196,13,1.89)
 marco(1244.9,-1690.3,.74)
 suelo(0,0,26,26,.1)
 caja(0,3.53,9,6.7,1.16,.17,negro)
 aviso(15,0,3.53,9.1,6.66,1.14)
 for(const s of [-1,1])caja(s*3,1.6,9,.18,3.01,.18,0xb2873f)

 const giro=new T.Group();giro.position.set(1244.9,0,-1690.3);giro.name='Carrusel del Río';grupo.add(giro)
 const c=construir(T,giro,materiales),oro=0xe6a140
 c.caja(0,2.88,0,2.4,5.46,2.4,0xc84638)
 c.caja(0,7.61,0,.14,1.92,.14,oro)
 c.cara(0xef3f26,[[0,8.56,0],[1.56,8.18,0],[0,7.79,0]])
 const p=(k,d,y)=>[cos(tau*k/32)*d,y,sin(tau*k/32)*d]
 for(let k=0;k<32;k++){
  c.marco()
  c.cara(0xc58f53,[[0,.52,0],p(k+1,7,.52),p(k,7,.52)])
  c.cara(oro,[p(k,7,.09),p(k+1,7,.09),p(k+1,7,.52),p(k,7,.52)])
  c.cara(k%2?0xf7e9be:0xc93d35,[p(k,7.56,4.96),p(k+1,7.56,4.96),[0,7.18,0]])
  c.cara(0xc13c34,[p(k,7.56,4.22),p(k+1,7.56,4.22),p(k+1,7.56,4.96),p(k,7.56,4.96)])
  c.cara(oro,[p(k,7.56,4.23),p(k+1,7.56,4.23),p(k+.5,7.56,3.73)])
  const [x,,z]=p(k+.5,7.61,4.6)
  c.caja(x,4.56,z,.17,.17,.17,0xffdb92,'luz')
  if(k%2===0){
   c.marco(0,0,k*tau/32)
   const r=k%4?4.21:5.91,h=k%4?1.96:1.68,color=k%6?blanco:0xab5b2d
   c.caja(r,2.85,0,.078,4.72,.078,oro)
   c.caja(r,h,0,.5,.54,1.32,color)
   c.caja(r,h+.36,.56,.4,.72,.39,color)
   c.caja(r,h+.72,.68,.43,.39,.74,color)
   c.caja(r,h+.31,-.1,.56,.21,.62,rojos[k%7])
   for(const s of [-1,1])for(const t of [-1,1])c.caja(r+.14*s,h-.51,.48*t,.13,.67,.17,color)
  }
 }
 c.cerrar()
 marco(1077.2,-1906,.77)
 suelo(0,0,52,48,.09)
 for(let k=0;k<28;k++){
  const a=k*tau/28,x=cos(a)*17,z=sin(a)*17
  const al=4.3+2.5*(1+cos(a*3))
  caja(x,al/2,z,.155,al,.155,acero)
  caja(x,al+.45,z,.23,1.1,.23,rojos[k%7],'luz')
  const u=cos(a+tau/28)*17,v=sin(a+tau/28)*17
  cara(0xffe69a,[[x,.109,z],[u,.109,v],[u*.973,.109,v*.973],[x*.973,.109,z*.973]],'luz')
 }
 for(const s of [-1,1])caja(4*s,1.56,19,.14,2.91,.14,negro)
 aviso(9,0,2.34,19.12,8.42,1.53)
 return giro
}

// Ruta de la vía OSM 1499062007. El primer punto se separa del cantil del
// muelle para dejar sitio al casco mientras vira el Ríobus.
const recorrido=[
 [138,-2872.9],[143.3,-2874],[154.4,-2874.6],[190.2,-2862.3],[209.2,-2852.6],
 [271.7,-2805.6],[332.1,-2757.3],[360,-2737.4],[412.2,-2708.2],[478.7,-2665.9],
 [664,-2553.8],[811,-2468.8],[1028.5,-2346.6],[1304.8,-2181.3],[1672.8,-1977.4],
 [2302.1,-1607.1],[2754.3,-1339.7],[2988.1,-1267.8],[3175.4,-1204.7],[3369.7,-1060.8],
 [3454.1,-965.5],[3652.3,-669.5],[3700.7,-591.2],[3831.1,-415.5],[3835.7,-355.1],
 [3787.8,-302],[3651,-251.4],[3554.4,-271.2],[3425.1,-391.5],[3353.9,-479.2],
 [3177.8,-594.5],[3050.4,-718.7],[2948.2,-814.1],[2833.8,-920.7],[2554.5,-1181.7],
 [2326.5,-1372.8],[2083.8,-1522.4],[2030.4,-1573.5],[1854.2,-1662.2],[1710.9,-1705.5],
 [1573.2,-1792.7],[1384.4,-1854.2],[1278.7,-1916.6],[1110.3,-2079.5],[976,-2197.6],
 [769.2,-2383.2],[636.5,-2482.3],[551.9,-2565.4],[462.6,-2640.1],[362.8,-2716.8],
 [289.9,-2770.8],[232.3,-2805.6],[196,-2825.5],[161.1,-2850.9]
]
function lancha({caja,cara,aviso},color,grande){
 const cubierta=grande?0x0caa50:color
 for(const s of [-1,1]){
  const borda=(x,w,y)=>[x,y,s*w]
  cara(cubierta,[borda(-9,1.96,-.21),borda(6.6,1.96,-.21),borda(7.4,2.46,1.28),borda(-9,2.46,1.28)])
  cara(cubierta,[borda(6.6,1.96,-.21),borda(8.84,0,-.21),borda(10.41,0,1.28),borda(7.4,2.46,1.28)])
  cara(blanco,[borda(7.4,2.46,1.28),borda(10.41,0,1.28),borda(7.4,0,1.28)])
  caja(-.89,1.18,s*2.48,16.3,.18,.13,negro)
  caja(-.46,2.15,s*2.09,12.66,1.86,.12,0x123d50,grande?'cristal':'base')
  for(let j=-6;j<7;j+=2)caja(j-.55,2.11,s*2.19,.125,1.94,.13,negro)
  caja(-7.1,2.14,s*2.12,.63,2.01,.29,cubierta)
  if(grande){
   aviso(11,-1.54,3.41,2.31*s,9.46,.77,s)
   for(let j=0;j<6;j++){
    const u=3.32+j*.61
    cara(negro,[[u,3.13,2.3*s],[u+.56,3.13,2.3*s],[u+.26,3.79,2.3*s]])
   }
  }
  // Estela trenzada en ambos costados.
  for(let j=0;j<16;j++){
   const x=5-j*1.79,z=s*(2.43+.38*j),w=s*(.12+.048*j)
   cara(0xb6e5dc,[[x,.076,z],[x-1.8,.076,z+s*.41],[x-1.8,.076,z+s*.41+w],[x,.076,z+w]],'espuma')
   if(j>2)cara(0xf9fff5,[[x-.1,.079,z-w],[x-1.7,.079,z+s*.15-w],[x-.84,.079,z+s*.28-w]],'espuma')
  }
 }
 caja(-.8,1.26,0,16.38,.13,4.89,blanco)
 caja(-8.87,.51,0,.29,1.45,4.02,cubierta)
 caja(6,2.2,0,.17,1.93,4.25,0x133f4a)
 caja(-.96,3.43,0,15.69,.72,4.54,cubierta)
 if(grande){
  caja(4.66,3.96,0,3.47,.8,3.96,blanco)
  caja(6.42,3.96,0,.09,.53,3.5,negro)
  for(let j=0;j<3;j++)caja(-6+3*j,3.91,0,1.67,.28,1.08,0xff731b)
  caja(4.5,5.06,0,.083,1.94,.083,acero)
  for(const [h,c] of [[5.84,0xffcf19],[5.55,0x214da6],[5.33,0xd82e3a]])caja(3.78,h,0,1.45,h>5.7?.38:.22,.03,c)
 }else caja(-8.87,1.27,0,1.31,1.82,1.39,negro)
}
function navegacion(T,grupo,materiales){
 const curva=new T.CatmullRomCurve3(recorrido.map(([x,z])=>new T.Vector3(x,0,z)),true)
 curva.arcLengthDivisions=1500
 const longitud=curva.getLength(),a=new T.Vector3(),b=new T.Vector3()
 const flota=[.939,.054,.827,.711,.432,.234].map((fase,k)=>{
  const barco=new T.Group(),o=construir(T,barco,materiales)
  barco.name=k?'Lancha del Magdalena':'Ríobus Karakalí'
  lancha(o,rojos[k],!k);o.cerrar()
  if(k)barco.scale.setScalar(.49+.095*(k%3))
  grupo.add(barco)
  return {barco,fase}
 })
 return tiempo=>{
  for(const {barco,fase} of flota){
   const t=(fase+tiempo*7.1/longitud)%1
   curva.getPointAt(t,a);curva.getPointAt((t+.00035)%1,b)
   barco.position.set(a.x,.032+.031*sin(1.56*tiempo+fase*28),a.z)
   barco.rotation.y=-Math.atan2(b.z-a.z,b.x-a.x)
  }
 }
}

export function ribera(T,red){
 const grupo=new T.Group()
 grupo.name='Gran Malecón y río Magdalena'
 const mate=(map=null)=>new T.MeshLambertMaterial({map,vertexColors:true,side:T.DoubleSide})
 const materiales={
  mosaico:mate(pintar(T,1024,384,teselas)),
  base:mate(),luz:mate(),baldosa:mate(pintar(T,768,768,baldosas)),
  bici:mate(pintar(T,768,192,ciclovia)),aviso:mate(pintar(T,512,1536,carteles)),
  cristal:new T.MeshStandardMaterial({side:T.DoubleSide,roughness:.21,metalness:.16,vertexColors:true}),
  espuma:new T.MeshLambertMaterial({side:T.DoubleSide,vertexColors:true,transparent:true,opacity:.59,depthWrite:false})
 }
 materiales.mosaico.emissiveMap=materiales.mosaico.map
 materiales.mosaico.emissive.setHex(0xffffff)
 materiales.luz.emissive.setHex(0xfffbeb)
 materiales.luz.onBeforeCompile=shader=>{
  shader.fragmentShader=shader.fragmentShader.replace('#include <emissivemap_fragment>',
   '#include <emissivemap_fragment>\n totalEmissiveRadiance *= vColor.rgb;')
 }
 materiales.aviso.emissiveMap=materiales.aviso.map
 materiales.aviso.emissive.setHex(0xfff7e6)
 materiales.cristal.emissive.setHex(0xffb96e)
 const o=construir(T,grupo,materiales)
 paseo(red,o)
 muelle(o);o.cerrar()
 caiman(T,o);corazon(T,o);letras(T,o);o.cerrar()
 const sala=mercado(T,grupo,materiales,pintar,construir)
 grupo.userData.interior=sala.interior
 grupo.userData.dentro=sala.dentro
 grupo.userData.suelo=sala.suelo
 pabellon(o);recreacion(o)
 const giro=plaza(T,grupo,materiales,o)
 o.cerrar()
 const kioscos=[[294,-2669,.68],[357,-2615,.77],[582,-2419,.74],[707,-2301,.74],
  [929,-2072,.75],[1127,-1888,.77],[1326,-1714,.76],[1361,-1668,.76],[1466,-1499,.55],
  [1593,-1411,.54],[1768,-1319,.52],[1904,-1176,.91],[2062,-994,.79]]
 const solidos=[
  [546.2,-2475.6,.756,15.5,.7,3.56],[335,-2660,.676,7.6,.46,3.5],[1005,-1983,-.3,5,.14,2.63],
  [1104,-1856,.59,5,5,3.35],[1143,-1836,-1.85,5,5,3.35]]
 for(const [i,[x,z,a]] of kioscos.entries()){
  const via=red.cerca(x,z,1,24)
  if(!red.agua(x,z)&&(!via||via.d>via.s.an*.5+6)){
   comercio(o,x,z,a,i%6)
   solidos.push([x,z,a,2.27,1.41,3.9])
  }
  if(i%4===3)o.cerrar()
 }
 o.cerrar()
 const navegar=navegacion(T,grupo,materiales)
 // El Pabellón es irregular. Las normales exteriores conservan el paso libre
 // por sus esquinas oblicuas, donde una caja taparía parte de la plazoleta.
 const planos=contorno.map(([x,z],i)=>{
  const [a,b]=contorno[(i+1)%4],l=hypot(a-x,b-z)
  return [x,z,(z-b)/l,(a-x)/l]
 })
 grupo.userData.bloqueo=(x,z,r=0,y=0)=>{
  if(y>12.31||x<260-r||x>2100+r||z< -2700-r||z> -945+r)return false
  if(sala.bloqueo(x,z,r,y))return true
  if(abs(x-1200)<35+r&&abs(z+1745)<40+r&&planos.every(([a,b,n,m])=>(x-a)*n+(z-b)*m<r))return true
  if(y<7.18&&hypot(x-1244.9,z+1690.3)<7.15+r)return true
  for(const [u,v,a,w,d,h] of solidos){
   if(y>h||abs(x-u)>w+d+r||abs(z-v)>w+d+r)continue
   const c=cos(a),s=sin(a)
   if(abs((x-u)*c+(z-v)*s)<w+r&&abs((z-v)*c-(x-u)*s)<d+r)return true
  }
  return false
 }
 grupo.userData.actualizar=(tiempo,noche=0)=>{
  giro.rotation.y=tiempo*.31
  navegar(tiempo)
  sala.iluminar(noche)
  materiales.mosaico.emissiveIntensity=.19+noche*.72
  materiales.luz.emissiveIntensity=.1+noche*2.1
  materiales.aviso.emissiveIntensity=.04+noche*.75
  materiales.cristal.emissiveIntensity=.012+noche*.23
 }
 grupo.userData.actualizar(0)
 return grupo
}

// Letrero de varilla y bombillas de la zona de Puerta de Oro. El corazón
// tiene dos caras y un canto grueso, las letras dejan ver el río a través.
function corazon(T,{caja,cara,marco}){
 marco(335,-2660,.676)
 const tramo=(p,q,z,d,c,tipo)=>{
  const [x,y]=p,[u,v]=q,l=hypot(u-x,v-y)||1,a=(y-v)*d/l,b=(u-x)*d/l
  cara(c,[[x-a,y-b,z],[u-a,v-b,z],[u+a,v+b,z],[x+a,y+b,z]],tipo)
 }
 const curva=(centro,r,a,b,n)=>Array.from({length:n+1},(_,i)=>{
  const t=a+(b-a)*i/n
  return [centro[0]+cos(t)*r,centro[1]+sin(t)*r]
 })
 const trazo=p=>{
  for(let i=1;i<p.length;i++){
   const a=p[i-1],b=p[i]
   for(const z of [-.207,.207]){
    tramo(a,b,z,.063,blanco)
    tramo(a,b,z*1.06,.027,0xd1ecff,'luz')
   }
   const n=ceil(hypot(a[0]-b[0],a[1]-b[1])/.21)
   for(let j=0;j<n;j++){
    const x=a[0]+(b[0]-a[0])*j/n,y=a[1]+(b[1]-a[1])*j/n
    cara(0xbecaca,[[x-.014,y,-.21],[x+.014,y,-.21],[x+.014,y,.21],[x-.014,y,.21]])
    cara(blanco,[[x,y-.01,-.21],[x,y+.01,-.21],[x,y+.01,.21],[x,y-.01,.21]])
   }
  }
 }
 caja(0,.187,0,15.1,.147,.88,0xaea391)
 trazo([[-7.42,.26],[-5.83,.26],[-5.83,.63],[-6.41,.63],[-6.41,3.18],[-5.83,3.18],[-5.83,3.57],
  [-7.42,3.57],[-7.42,3.18],[-6.86,3.18],[-6.86,.63],[-7.42,.63],[-7.42,.26]])
 trazo([[-1.16,3.57],...curva([.25,2.7],.87,PI/2,-PI/2,10),...curva([.25,1.04],.78,PI/2,-PI/2,10),[-1.16,.26],[-1.16,3.57]])
 for(const h of [1.04,2.7])trazo([[-.71,h+.44],...curva([.21,h],.44,PI/2,-PI/2,8),[-.71,h-.44],[-.71,h+.44]])
 trazo([[1.31,.26],[2.61,3.57],[3.07,3.57],[4.4,.26],[3.89,.26],[3.5,1.19],[2.22,1.19],[1.84,.26],[1.31,.26]])
 trazo([[2.37,1.61],[2.83,2.84],[3.32,1.61],[2.37,1.61]])
 for(const r of [1.18,1.62])trazo(curva([6,1.91],r,0,tau,28))
 trazo([[6.17,1.49],[7.43,.29],[7.02,.23],[5.95,1.29],[6.17,1.49]])
 const vertices=[]
 for(let j=0;j<48;j++){
  const a=j*tau/48,x=-3.54+1.8*sin(a)**3,y=2.23+.113*(13*cos(a)-5*cos(a*2)-2*cos(3*a)-cos(4*a))
  vertices.push(new T.Vector2(x,y))
 }
 for(const t of T.ShapeUtils.triangulateShape(vertices,[]))for(const z of [-.24,.24]){
  cara(0xe01637,t.map(i=>[vertices[i].x,vertices[i].y,z]),'luz')
 }
 for(let i=0;i<48;i++){
  const a=vertices[i],b=vertices[(i+1)%48]
  cara(0xaa1836,[[a.x,a.y,-.24],[b.x,b.y,-.24],[b.x,b.y,.24],[a.x,a.y,.24]])
  tramo([a.x,a.y],[b.x,b.y],.25,.033,0xff6531,'luz')
 }
}

// Cancha de arena de la zona deportiva y lomas de juego del Sector Nativo.
function recreacion({marco,caja,cara}){
 marco(1005,-1983,-.3)
 caja(0,.09,0,15.6,.18,25.5,0xeecf98)
 for(const s of [-1,1]){
  caja(s*4,.2,0,.083,.04,16.06,0x1267b2)
  caja(0,.2,s*8,8,.04,.083,0x1267b2)
  caja(s*4.86,1.43,0,.16,2.61,.16,0x176e9d)
  caja(s*4.86,.81,0,.41,1.27,.41,0xf9a128)
  caja(s*7.86,.23,0,.27,.41,25.71,arena)
  caja(0,.23,s*12.8,15.7,.41,.27,arena)
 }
 for(let j=0;j<7;j++){
  const y=1.63+j*.16
  caja(0,y,0,9.77,j===6?.088:.021,.025,j===6?blanco:negro)
 }
 for(let j=-22;j<=22;j++)cara(negro,[[j*.21,1.63,0],[j*.21+.021,1.63,0],[j*.21+.021,2.6,0],[j*.21,2.6,0]])
 for(const [x,z,giro] of [[1104,-1856,.59],[1143,-1836,-1.85]]){
  marco(x,z,giro)
  const n=30,pared=(i,r,h)=>[r*cos(i*tau/n),h,r*sin(i*tau/n)]
  for(let j=0;j<n;j++)for(const [r,h,R,H,c] of [[10,.08,8,.15,0x679950],[8,.15,4.2,2.8,0x82ab44],[4.2,2.8,2.9,3.19,0x77a840],[2.9,3.19,0,3.19,0x65963a]]){
   cara(c,[pared(j,r,h),pared(j+1,r,h),pared(j+1,R,H),pared(j,R,H)])
  }
  // Tubo con anillos de unión y pendiente suavizada en la salida.
  const seccion=(i,j,r)=>[2.79+6.25*i/14,4.03-3.13*(.5-.5*cos(i*PI/14))+r*cos(j*PI/6),r*sin(j*PI/6)]
  for(let i=0;i<14;i++)for(let j=0;j<12;j++){
   const r=i%3===0?.87:.82,R=(i+1)%3===0?.87:.82
   cara(i%3?0x13a694:0x087869,[seccion(i,j,r),seccion(i,j+1,r),seccion(i+1,j+1,R),seccion(i+1,j,R)])
  }
  for(const s of [-1,1]){
   caja(2.73,4.01,s*.88,.15,1.95,.15,0xf1be4d)
   for(let k=0;k<15;k++)caja(-3.05-.36*k,3.12-.2*k,s*.83,.27,.52,.28,k%3?0x955637:0xf5bd46)
  }
  caja(2.83,5.03,0,1.91,.15,2.12,0x139f86)
 }
}
