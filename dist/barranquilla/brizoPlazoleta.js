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


// La vista amplia desde 682830845 permite separar la pérgola corrida de
// la plaza abierta que queda al pie de la tercera torre. Ver brizoPatio.md.
const vaso=[18.15,50.92,34.22,11.23]
const galeria=[15.72,36.48,39.14,5.74]
const andenes=[
 [-15.85,10.75,15.85,28.45,10,10],
 // El piso se extiende desde la plazoleta. Sus baldosas se apoyan
 // sobre la misma función de terreno.
 [15.85,10.75,36.01,28.45,7,10],
 [-15.85,28.45,36.01,34.28,17,3],
 [-12.68,34.28,36.01,59.16,16,14]
]
const bancales=[
 [30.54,21.07,2.72,6.02,0],
 [20.02,27.82,5.9,2.64,0]
]
function azulejos(g,w,h){
 const mar=g.createLinearGradient(0,0,w,h)
 mar.addColorStop(0,'#46c5c5')
 mar.addColorStop(.44,'#209cbc')
 mar.addColorStop(.81,'#1e89ac')
 mar.addColorStop(1,'#38b7c0')
 g.fillStyle=mar
 g.fillRect(0,0,w,h)
 for(let i=0;i<=180;i++){
  const x=i*w/180
  for(let j=0;j<60;j++){
   g.fillStyle='rgba(255,255,247,'+(.045+.035*sin(1.67*i+j*2.85))+')'
   g.fillRect(x,j*h/60,w/180-.73,h/60-.72)
  }
 }
 for(const d of [0,1]){
  g.strokeStyle='#176d89'
  g.lineWidth=8
  g.strokeRect(8+d*16,8+d*16,w-16-d*32,h-16-d*32)
 }
}
function piscina(d,b){
 const [x,z,w,l]=vaso
 // La lámina se mantiene plana por encima de la esquina más alta.
 const agua=altura(x-w/2-.45,z-l/2-.45)+.092
 const acero=0xc3c5c3,arena=0xe6c9a3,perfil=0x757d81
 b(x,agua-.618,z,w+.68,1.153,l+.68,0xc89771)
 if(d.detalle)d.losa(x,agua,z,w,l,azulejos,true)
 else b(x,agua-.034,z,w,.068,l,0x31a9bb)
 for(const lado of [-1,1]){
  for(const eje of [0,1]){
   const largo=eje?l:w+.72,n=d.detalle?Math.ceil(largo/.735):1
   for(let j=0;j<n;j++){
    const u=largo*((j+.5)/n-.5),m=largo/n-.006
    b(eje?x+lado*(w/2+.169):x+u,agua+.022,eje?z+u:z+lado*(l/2+.169),
      eje?.373:m,.149,eje?m:.373,j%3?arena:0xedcfaa)
   }
  }
  // Zócalo de ladrillo y albardilla en el lado largo.
  b(x,agua-.164,z+lado*(l/2+.324),w+.623,.331,.085,0xb37050)
 }
 const [u,v,W,L]=galeria
 const sup=altura(u,v)+3.197
 const pilares=11
 for(const lado of [-1,1]){
  const r=v+lado*(L*.5-.206)
  // El muro bajo recorre el lado que da al vaso.
  if(lado>0){
   b(u,sup-2.464,r,W,2.081,.251,0xb77251)
   b(u,sup-1.419,r,W,.081,.295,0xc6b9a7)
  }
  b(u,sup-.128,r,W,.228,.145,perfil)
  for(let j=0;j<pilares;j++){
   const t=u+(j/(pilares-1)-.5)*(W-.51),h=altura(t,r)-.097
   b(t,(h+sup)/2,r,.132,sup-h,.132,acero)
   if(d.detalle){
    b(t,h+.185,r,.19,.412,.19,perfil)
    if(lado<0)b(t,sup-.121,v,.116,.227,L,acero)
   }
  }
 }
 // Listones de techo y perfil longitudinal. El hueco entre listones
 // deja pasar la luz y evita la lectura de un volumen cerrado.
 if(d.detalle){
  for(let j=0;j<114;j++)b(u+W*((j+.5)/114-.5),sup+.071,v,.175,.128,L,0xc7c6b6)
  b(u,sup-.077,v,W,.112,.118,perfil)
 }else b(u,sup+.061,v,W,.128,L,0xb4b4ac)
 if(!d.detalle)return
 for(let i=0;i<pilares-1;i++){
  const tx=u+((i+.5)/(pilares-1)-.5)*(W-.51),q=v+L*.5-.779
  const y=altura(tx,q)
  b(tx,y+.416,q,2.79,.109,.485,0x905434)
  for(const s of [-1,1])b(tx+s*1.074,y+.157,q,.154,.477,.416,perfil)
 }
 // Grupo de cuatro tumbonas oscuras en la cabecera del vaso.
 for(let j=0;j<4;j++){
  const t=-2.68,r=46.151+j*1.239,h=altura(t,r)
  b(t,h+.249,r,1.81,.15,.758,0x514842)
  for(const lado of [-1,1]){
   b(t+lado*.623,h+.086,r,.098,.308,.643,perfil)
   d.viga(t-.358,h+.31,r+lado*.31,t-.819,h+.651,r+lado*.31,.043,acero)
  }
  for(let i=0;i<6;i++)b(t-.364-i*.091,h+.354+i*.064,r,.111,.083,.728,0x665b52)
 }
}

const grupos=[...macizos,...bancales]
const oscuro=([x,z,w,l])=>[x,z,w+1.61,l+1.61]
const bandas=[[.04,13.67,31.35,.61],[-10.95,21.23,3.9,6.6],[-4.13,17.57,3.51,6.09],
 [5.53,22.05,4.31,7.61],...bancales.map(oscuro)]
function patio(T,tramos=andenes,islas=grupos,franjas=bandas){
 const xyz=[],uv=[],idx=[]
 function cara(p,q,r,s,x,y,w,h){
  const i=xyz.length/3
  for(const a of [p,q,r,s])xyz.push(...a)
  for(const [u,v] of [[x,y+h],[x+w,y+h],[x+w,y],[x,y]])uv.push(u/1024,1-v/1024)
  idx.push(i,i+1,i+2,i,i+2,i+3)
 }
 // Interpolar el terreno en los empates evita zócalos flotantes.
 const v=(x,z)=>[x,altura(x,z),z]
 for(const [u,t,U,V,n,m] of tramos){
  for(let i=0;i<n;i++)for(let j=0;j<m;j++){
   const x=u+(U-u)*i/n,X=u+(U-u)*(i+1)/n
   const z=t+(V-t)*j/m,Z=t+(V-t)*(j+1)/m
   cara(v(x,Z),v(X,Z),v(X,z),v(x,z),2,2,1019,506)
  }
 }
 for(const [x,z,w,l] of islas){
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
 for(const [x,z,w,l] of franjas){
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

function sembrar(d,b,islas){
 for(const [x,z,w,l,alta] of islas){
  const y=altura(x,z)+.53
  if(!d.detalle)b(x,y-.319,z,w-.33,.653,l-.33,0xbab9b6)
  for(let j=0;j<2;j++){
   const u=x+(j-.5)*(w>l?1.715:.185),v=z+(j-.5)*(w>l?.185:1.712)
   const h=alta?2.469:.322
   d.tronco(u,y+h/2-.12,v,.082,.068,h+.13,0x7f6341)
   for(let k=0;k<3;k++)d.mata(u,y+h-.159,v,alta?1.749:1.034,k*.781+j,0x6e8834)
  }
  if(d.detalle)for(let j=0;j<10;j++)for(const lado of [-1,1]){
   const u=x+(w>l?(j/9-.5)*(w-1.56):lado*(w*.5-.769))
   const v=z+(w>l?lado*(l*.5-.769):(j/9-.5)*(l-1.56))
   d.mata(u,y-.071,v,.208+.245*(.5+.5*sin(x+j*9.73+lado)),j*2.13,
    (j+lado+4)%4===0?0xc2bb4b:j%3===0?0x964242:0x485630)
  }
 }
}

function levantar(d){
 d.orientar(...origen)
 const b=(x,y,z,w,h,f,t)=>d.caja(x,y,z,w,h,f,0,t)
 if(d.detalle)d.superficie(0,0,0,'Brizo · plaza y jardineras',patio)
 piscina(d,b)
 sembrar(d,b,grupos)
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
 for(const m of bancales){
  brizo.solidos.push(base(...m))
  brizo.altosSolidos.push(.62)
 }
 const [u,v,w,f]=vaso
 brizo.solidos.push(base(u,v,w+.727,f+.727),base(-2.68,48.01,1.84,4.517))
 brizo.altosSolidos.push(.993,.72)
 const [m,n,W,L]=galeria
 brizo.solidos.push(base(m,n+L/2-.524,W,1.131))
 brizo.altosSolidos.push(1.847)
 for(let j=0;j<11;j++){
  brizo.solidos.push(base(m+(j/10-.5)*(W-.51),n-L/2+.206,.208,.208))
  brizo.altosSolidos.push(3.27)
 }
 const [x,z]=mundo(-15.16,26.92)
 brizo.perspectivas.push({vista:'plazoleta',nombre:'Jardineras de Brizo',origen:[X,Z],
  ojo:[x,2.937,z],rumbo:atan2(10.2,11.71)-a,inclinacion:.112,campo:56})
 // Cámara tres plantas por debajo del balcón que mira a Bonavista.
 brizo.perspectivas.push({vista:'piscina',nombre:'Piscina y pérgola',origen:[-2732.7,-1936.8],
  ojo:[-2733.63,12.429,-1950.21],rumbo:1.364,inclinacion:.128,campo:81,encuadre:.843})
}

// Esta plataforma se conserva separada de los tres bloques de Brizo.
// El catastro indica dos niveles. La foto no determina qué hay debajo.
const solado=[[-45.152,14.34,-15.85,34.28,10,11]]
const bajas=[
 [-23.34,20.63,6.75,2.35,0],[-22.32,26.61,6.35,2.083,0],[-35.148,28.41,2.48,6.103,0]
]
function jardinEste(d){
 d.orientar(...origen)
 if(d.detalle)d.superficie(0,0,0,'Brizo · terraza oriental',T=>patio(T,solado,bajas,bajas.map(oscuro)))
 const b=(x,y,z,w,h,f,t)=>d.caja(x,y,z,w,h,f,0,t)
 sembrar(d,b,bajas)
 d.orientar()
}
const [este,sur]=mundo(-17.52,15.88),[jardin,fondo]=mundo(-25.13,24.62)
export const patioBrizo=[{
 id:'buena-brizo-patio',n:'Brizo · Terraza oriental',dir:'Calle 99 #58-46',
 x:este,z:sur,a:atan2(jardin-este,sur-fondo),elevacion:.109,radio:99,
 alcance:'Jardineras y adoquín vistos desde el balcón · niveles inferiores sin verificar',
 fuente:'https://cdn2.infocasas.com.uy/repo/img/69df98c1c2e85_infocdn__30647-0-79652862jpeg.jpeg',
 ocultar:[[-2660.2,-1932.3]],solidos:bajas.map(m=>base(...m)),alto:.62,dibujar:jardinEste
}]
