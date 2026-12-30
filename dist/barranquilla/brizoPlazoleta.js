// Plazoleta interior de Brizo. La foto, las referencias de planta y el
// alcance de la reconstrucción se documentan en buenaFotos.md.
import {cota} from './terreno.js'

const {cos,sin,atan2,PI}=Math
const origen=[-2699.7,-1921.2,2.7]
const [X,Z,a]=origen,C=cos(a),S=sin(a)
const mundo=(x,z)=>[X+C*x+S*z,Z-S*x+C*z]
const altura=(x,z)=>cota(...mundo(x,z))-cota(X,Z)+.064
const macizos=[
 // Centro, ancho de la base, largo, palmeras bajas o árbol alto.
 [-10.95,21.23,2.48,5.32,0],[-4.13,17.57,2.31,4.89,0],[5.53,22.05,2.72,6.21,1]
]
const orla=(x,z,w,l)=>[[x-w/2,z+l/2],[x+w/2,z+l/2],[x+w/2,z-l/2],[x-w/2,z-l/2]]
const base=(x,z,w,l)=>Float32Array.from(orla(x,z,w,l).flatMap(p=>mundo(...p)))
const banco=[-4.13,20.18,1.94,.426]

// Un solo material para las piezas inclinadas y el piso en pendiente.
// Las franjas del atlas reproducen adoquines, canto claro, canto rodado,
// tierra y bandas grises de la foto. Ningún acceso a imágenes remotas.
function texturas(T){
 const c=document.createElement('canvas')
 c.width=c.height=1024
 const g=c.getContext('2d')
 let semilla=581046
 const azar=()=>((semilla=Math.imul(semilla,1664525)+1013904223>>>0)>>>8)/16777216
 const color=(r,v,b,k)=>'rgb('+Math.round(r*k)+','+Math.round(v*k)+','+Math.round(b*k)+')'
 const rect=(x,y,w,h,t)=>{g.fillStyle=t;g.fillRect(x,y,w,h)}
 rect(0,0,1024,512,'#927665')
 for(let i=0;i<32;i++)for(let j=-1;j<32;j++){
  const x=j*32+(i%2)*16,y=i*16
  rect(x,y,31,15,color(210,162,133,.88+.24*azar()))
  rect(x,y,31,1,'rgba(255,235,190,.36)')
  rect(x,y+13,31,2,'rgba(92,55,46,.10)')
 }
 rect(0,512,1024,156,'#b6b3ad')
 for(let j=0;j<22;j++)rect(0,512+j*2,1024,2,'rgba(69,48,45,'+(.34*(1-j/22)**2)+')')
 rect(0,668,1024,192,'#baa98e')
 rect(0,860,1024,164,'#765340')
 for(let i=0;i<4900;i++){
  const x=azar()*1024,y=672+180*azar(),r=2.2+4.9*azar()
  g.beginPath();g.ellipse(x,y,r,.78*r,azar()*PI,0,2*PI)
  g.fillStyle=color(221,216,200,.77+.32*azar());g.fill()
 }
 for(let j=0;j<16;j++)for(let i=0;i<4;i++){
  rect(512+32*j,860+41*i,32,41,'#645951')
  for(let k=0;k<4;k++)rect(513+32*j,861+i*41+k*10,31,9,color(119,108,102,.9+.24*azar()))
 }
 // Grano disperso sin leer el lienzo de vuelta desde la GPU.
 for(let i=0;i<16280;i++)rect(azar()*1024,azar()*1024,1.2,1.7,
  i%2?'rgba(68,36,24,.145)':'rgba(251,245,232,.22)')
 const map=new T.CanvasTexture(c)
 map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
 return map
}

function patio(T){
 const xyz=[],uv=[],idx=[]
 function cara(p,q,r,s,x,y,w,h){
  const i=xyz.length/3
  for(const a of [p,q,r,s])xyz.push(...a)
  for(const [u,v] of [[x,y+h],[x+w,y+h],[x+w,y],[x,y]])uv.push(u/1024,1-v/1024)
  idx.push(i,i+1,i+2,i,i+2,i+3)
 }
 // Interpolar el terreno en los empates evita zócalos flotantes.
 const v=(x,z)=>[x,altura(x,z),z]
 for(let i=-5;i<5;i++)for(let j=0;j<10;j++){
  const x=i*3.17,z=10.75+j*1.77
  cara(v(x,z+1.77),v(x+3.17,z+1.77),v(x+3.17,z),v(x,z),2,2,1019,506)
 }
 for(const [x,z,w,l] of macizos){
  const t=altura(x,z),b=orla(x,z,w,l),r=orla(x,z,w-.57,l-.57)
  const a=r.map(([u,v])=>[u,t+.528,v])
  const q=orla(x,z,w-.754,l-.754).map(([u,v])=>[u,t+.527,v])
  const tierra=orla(x,z,w-1.247,l-1.247).map(([u,v])=>[u,t+.501,v])
  for(let i=0;i<4;i++){
   const k=(i+1)%4
   cara(v(...b[i]),v(...b[k]),a[k],a[i],2,515,1008,148)
   cara(a[i],a[k],q[k],q[i],2,613,1008,35)
   cara(q[i],q[k],tierra[k],tierra[i],2,681,1014,167)
  }
  cara(...tierra,1,866,505,150)
 }
 // Banda de adoquín oscuro a pie de fachada y junto a los macizos.
 for(const [x,z,w,l] of [[.04,13.67,31.35,.61],[-10.95,21.23,3.9,6.6],[-4.13,17.57,3.51,6.09],[5.53,22.05,4.31,7.61]]){
  const r=orla(x,z,w,l),q=orla(x,z,w-.92,l-.92)
  const p=([u,z])=>[u,altura(u,z)+.014,z]
  for(let j=0;j<4;j++){
   const k=(j+1)%4
   if(l<1){
    const u=x-w/2+w*j/4,h=u+w/4
    cara(p([u,z+l/2]),p([h,z+l/2]),p([h,z-l/2]),p([u,z-l/2]),515,866,506,150)
   }else cara(p(r[j]),p(r[k]),p(q[k]),p(q[j]),515,866,506,150)
  }
 }
 const geometria=new T.BufferGeometry()
 geometria.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
 geometria.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 geometria.setIndex(idx)
 geometria.computeVertexNormals()
 return {geometria,map:texturas(T)}
}

function levantar(d){
 d.orientar(...origen)
 const b=(x,y,z,w,h,f,t)=>d.caja(x,y,z,w,h,f,0,t)
 if(d.detalle)d.superficie(0,0,0,'Brizo · plaza y jardineras',patio)
 for(const [x,z,w,l,alta] of macizos){
  const y=altura(x,z)+.53
  if(!d.detalle)b(x,y-.319,z,w-.33,.653,l-.33,0xbab9b6)
  for(let j=0;j<2;j++){
   const u=x+(j-.5)*.185,v=z+(j-.5)*1.712
   const h=alta?2.469:.322
   d.tronco(u,y+h/2-.12,v,.082,.068,h+.13,0x7f6341)
   for(let k=0;k<3;k++)d.mata(u,y+h-.159,v,alta?1.749:1.034,k*.781+j,0x6e8834)
  }
  if(d.detalle)for(let j=0;j<10;j++)for(const lado of [-1,1]){
   const u=x+lado*(w*.5-.769),v=z+(j/9-.5)*(l-1.56)
   d.mata(u,y-.071,v,.208+.245*(.5+.5*sin(x+j*9.73+lado)),j*2.13,
    (j+lado+4)%4===0?0xc2bb4b:j%3===0?0x964242:0x485630)
  }
 }
 // La banca se fija al lado corto de la jardinera central.
 const [bx,bz,bw,bl]=banco,by=altura(bx,bz)
 for(const t of [-1,1])b(bx+t*.611,by+.193,bz,.128,.414,.26,0x736558)
 b(bx,by+.442,bz,bw,.085,bl,0xb9956a)
 if(d.detalle)for(let i=-1;i<=1;i++)b(bx,by+.491,bz+i*.137,bw,.025,.128,0xd8b892)

 // Jardinera de ladrillo al pie de la torre. Dos tramos con un paso
 // intermedio. Las pendientes son las del terreno del juego.
 for(const [x,w] of [[-8.609,14.116],[8.638,14.184]]){
  const z=12.57,y=altura(x,z)
  b(x,y-.028,z,w,.594,1.21,0xbe7451)
  b(x,y+.306,z,w+.027,.075,1.268,0xd4c6aa)
  b(x,y+.352,z,w-.226,.028,.956,0x55452f)
  if(!d.detalle)continue
  for(let i=0;i<17;i++){
   const u=x+(i-8)*(w-.777)/16
   d.mata(u,y+.314,z,.614+.267*cos(i*5),i*4.848,0x536d32)
  }
  for(let i=-4;i<=4;i++)b(x+i*w/8,y+.748,z+.511,.037,.912,.039,0x90938a)
  d.viga(x-w/2,y+1.197,z+.511,x+w/2,y+1.197,z+.511,.031,0xd9d5ca)
  d.cristalClaro(x,y+.748,z+.502,w,.841,.021,0x94ab9c)
  for(let i=-4;i<=4;i++)b(x+i*1.536,3.97,11.472,.072,.271,1.978,0x9b9d93)
 }
 d.orientar()
}

export function instalarPlazoleta(brizo){
 const anterior=brizo.dibujar
 brizo.dibujar=d=>{anterior(d);levantar(d)}
 // Las jardineras conservan el paso central hacia el vestíbulo.
 const bordes=[...macizos.map(m=>base(...m)),base(...banco),
  base(-8.609,12.57,14.116,1.21),base(8.638,12.57,14.184,1.21)]
 brizo.altosSolidos=[brizo.alto,.62,.62,.62,.56,1.42,1.42]
 brizo.solidos.push(...bordes)
 const [x,z]=mundo(-15.16,26.92)
 brizo.perspectivas.push({vista:'plazoleta',nombre:'Jardineras de Brizo',origen:[X,Z],
  ojo:[x,2.937,z],rumbo:atan2(10.2,11.71)-a,inclinacion:.112,campo:56})
}
