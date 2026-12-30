// Costado de la parroquia Espíritu Santo visto desde The Grove II.
// Eje de la carrera 56, en metros desde la proyección de la portería.
// Véanse los encuadres y las medidas en rioReja56.md.
import {cota} from './terreno.js'
const {PI,atan2,cos,sin,abs,hypot}=Math
const A=-atan2(22.9,62.1),C=cos(A),S=sin(A),V=10.702,W=2.92825,G=4.695
const marfil=0xe7e1d0,arena=0xcebea9,canto=0xa99a86,forja=0x373331
const punto=(u,v)=>[-2551.6+(u+30.785)*C+v*S,-1667.4-(u+30.785)*S+v*C]
const cotaUV=(u,v=V)=>cota(...punto(u,v))
export const pilares56=Array.from({length:16},(_,j)=>-22.96+j*W+(j>=4?G-W:0))
const tramos=pilares56.slice(1).map((x,i)=>[(x+pilares56[i])/2,i===3])
const puerta=(pilares56[3]+pilares56[4])/2
// Bloques irregulares sobre mortero. Un solo mapa repetido cada tres vanos.
function zocalo(T){
 const c=document.createElement('canvas')
 c.width=2048;c.height=128
 const g=c.getContext('2d')
 let semilla=9506
 const azar=()=>((semilla=Math.imul(semilla,1664525)+1013904223>>>0)/4294967296)
 g.fillStyle='#908475';g.fillRect(0,0,2048,128)
 const puntos=[]
 for(let i=-1;i<=35;i++)for(let j=0;j<3;j++)
  puntos.push([(i+.08+.84*azar())*60,(j+.09+.82*azar())*43])
 for(const [x,y] of puntos){
  let p=[[x-88,y-86],[x+88,y-86],[x+88,y+86],[x-88,y+86]]
  for(const [u,v] of puntos){
   const a=u-x,b=v-y
   if((!a&&!b)||abs(a)>181||abs(b)>162)continue
   const d=(u*u+v*v-x*x-y*y)/2,borde=[]
   for(let j=0;j<p.length;j++){
    const [l,m]=p[j],[r,s]=p[(j+1)%p.length]
    const f=a*l+b*m-d,k=a*r+b*s-d
    if(f<=0)borde.push([l,m])
    if((f<=0)!==(k<=0))borde.push([l+(r-l)*f/(f-k),m+(s-m)*f/(f-k)])
   }
   p=borde
  }
  const luz=g.createLinearGradient(x,y-31,x,y+25)
  luz.addColorStop(0,azar()<.5?'#f9eed6':'#ede1c9')
  luz.addColorStop(1,azar()<.5?'#d1bd9e':'#e3d2b9')
  g.fillStyle=luz;g.strokeStyle='#968777';g.lineWidth=2.97;g.lineJoin='round'
  g.beginPath()
  for(const [u,v] of p)g.lineTo(u,v)
  g.closePath();g.fill();g.stroke()
 }
 for(let i=0;i<2403;i++){
  g.fillStyle=azar()>.5?'rgba(86,67,42,.113)':'rgba(254,248,229,.203)'
  g.fillRect(azar()*2048,azar()*128,azar()*8,azar()*4)
 }
 const pos=[],uv=[],indices=[],h=cotaUV(0)
 for(const [i,[u,entrada]] of tramos.entries()){
  if(entrada)continue
  const k=pos.length/3
  for(const [s,t] of [[1,0],[-1,0],[-1,1],[1,1]]){
   pos.push(u+s*(W-.289)*.5,.296+t*.447+cotaUV(u)-h,-.13)
   uv.push(((i%3)+(1-s*.991)*.5)/3,.024+t*.95)
  }
  indices.push(k,k+1,k+2,k,k+2,k+3)
 }
 const geometria=new T.BufferGeometry()
 geometria.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 geometria.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 geometria.setIndex(indices);geometria.computeVertexNormals()
 const map=new T.CanvasTexture(c)
 map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
 return {geometria,map}
}
// Aros de hierro de sección circular. Todos los remates se dibujan juntos.
function aros(T){
 const p=[],idx=[],n=[],h=cotaUV(0)
 function arco(x,y,rx,ry,signo){
  const k=p.length/3
  for(let j=0;j<=12;j++){
   const a=PI*j/12,u=cos(a),v=sin(a)*signo
   const l=hypot(ry*u,rx*v)
   for(let i=0;i<5;i++){
    const b=2*PI*i/5,X=cos(b)*ry*u/l,Y=cos(b)*rx*v/l,Z=sin(b)
    p.push(x+u*rx+.015*X,y+v*ry+.015*Y,-.022+.015*Z)
    n.push(X,Y,Z)
    if(!j)continue
    const a0=k+(j-1)*5+i,a1=k+(j-1)*5+(i+1)%5
    if(signo>0)idx.push(a0,a0+5,a1,a1,a0+5,a1+5)
    else idx.push(a0,a1,a0+5,a1,a1+5,a0+5)
   }
  }
 }
 for(const [u,entrada] of tramos){
  if(entrada)continue
  const y=cotaUV(u)-h
  for(const s of [-1,1])arco(u+s*.94,y+1.869,.192,.169,1)
  arco(u,y+1.483,.371,.378,-1)
 }
 const geometria=new T.BufferGeometry()
 geometria.setAttribute('position',new T.Float32BufferAttribute(p,3))
 geometria.setAttribute('normal',new T.Float32BufferAttribute(n,3))
 geometria.setIndex(idx)
 return {geometria}
}
function verja(d){
 d.orientar(...punto(0,V),A)
 if(d.detalle){
  d.superficie(0,0,0,'Espíritu Santo · piedra',zocalo)
  d.superficie(0,0,0,'Espíritu Santo · aros',aros,forja)
 }
 const h=cotaUV(0)
 for(const u of pilares56){
  d.planta('espiritu-pilar',u,cotaUV(u)-h,0,0,1,b=>{
   b(0,.976,0,.302,2.394,.346,0xb4aa99)
   b(0,2.185,0,.354,.107,.393,0xd3c8b2)
   b(0,2.261,0,.413,.061,.431,marfil)
   b(0,.485,0,.354,.696,.384,0xa39b8e)
  })
 }
 for(const [u,entrada] of tramos){
  const y=cotaUV(u)-h
  if(entrada){
   for(const s of [-1,1])d.planta('espiritu-hoja',u+s*1.136,y,0,0,1,b=>{
    for(const altura of [.251,.813,1.857,2.043])b(0,altura,0,2.261,.052,.056,forja)
    for(let j=-6;j<=6;j++)b(j*.181,1.153,0,.026,1.858,.033,forja)
    b(0,1.508,-.04,.532,.361,.041,0x435566)
    if(d.detalle)for(let k=-1;k<=1;k++)b(0,1.504+k*.063,-.066,.34-.047*k,.019,.011,marfil)
   })
   continue
  }
  d.planta('espiritu-paño',u,y,0,0,1,b=>{
   b(0,.343,0,W,.81,.25,arena)
   b(0,.258,0,W,.078,.316,canto)
   b(0,.784,0,W,.097,.321,canto)
   b(0,1.814,0,W,.033,.035,forja)
   for(let j=-6;j<=6;j++){
    const doble=abs(j)===4||abs(j)===6
    b(.188*j,1.332,0,.023,doble?1.081:.987,.026,forja)
    if(d.detalle&&!doble)b(.188*j,1.883,0,.029,.146,.031,forja)
   }
   if(d.detalle)for(const s of [-1,1])b(.371*s,1.649,-.022,.027,.331,.028,forja)
  })
 }
 d.orientar()
}

const cajones=[-21.259,-18.71,-16.161,-1.411,1.138,3.687,6.236,8.785,11.334,13.883,16.432,18.981]
function parqueo(d){
 for(const u of cajones){
  d.orientar(...punto(u,5.93),A)
  d.planta('espiritu-parqueo',0,0,0,0,1,b=>{
   // Tres paños por cajón para acomodarse a la pendiente.
   for(let j=-1;j<=1;j++)
    b(0,-.059+j*.036,1.567*j,2.545,.214,1.564,j===1?0xb7aea1:0xbeb6ab)
   b(0,.12,1.947,2.545,.278,.271,0x8e887f)
   b(0,.093,2.981,2.549,.293,1.797,0xc2b8a9)
   b(0,.137,1.344,1.491,.156,.181,0x34302c)
   if(!d.detalle)return
   for(let j=-1;j<=1;j++)b(1.235,.052+j*.036,1.567*j,.086,.01,1.568,0xdcb13b)
   for(const s of [-1,1])b(s*.423,.167,1.344,.246,.109,.19,0xe2b23d)
   for(const u of [-.415,.415])b(u,.241,2.981,.021,.009,1.799,0x877e73)
  })
 }
 for(const u of [-23.652,-4.526]){
  d.orientar(...punto(u,6.843),A)
  d.planta('espiritu-alcorque',0,0,0,0,1,b=>{
   b(0,.133,0,2.176,.439,2.519,0x968a75)
   b(0,.364,0,1.919,.046,2.238,0x5e513c)
   for(const s of [-1,1]){
    b(0,.437,s*1.204,2.274,.172,.196,arena)
    b(s*1.048,.437,0,.186,.172,2.327,arena)
    b(0,.538,s*1.226,2.321,.047,.239,marfil)
    b(s*1.09,.538,0,.198,.047,2.264,marfil)
   }
  })
  d.arbol(0,0,u< -10?6.77:7.93,'copa')
  if(d.detalle)for(let i=0;i<8;i++)d.mata(.737*sin(i*.785),.381,.798*cos(i*.785),.515,i,0x506231)
 }
 for(const u of [-8.633,2.873,12.471]){
  d.orientar(...punto(u,14.196),A)
  d.arbol(0,0,8.581+.622*cos(u),'copa')
  if(d.detalle)for(let i=0;i<9;i++)d.mata(-3.281+i*.732,0,-1.341,1.39+.183*sin(i),i,0x385638)
 }
 d.orientar()
 if(!d.detalle)return
 // Dos faroles de sección cuadrada y el paso libre de cajones frente al portón.
 for(const u of [-24.256,4.117]){
  d.orientar(...punto(u,9.321),A)
  d.caja(0,2.175,0,.146,4.512,.148,0,0xb9b7af)
  d.caja(0,4.458,0,.742,.103,.257,0,0xbebcb3)
  d.caja(0,4.397,0,.667,.048,.221,0,0xf5ecd5)
 }
 for(let i=-2;i<=2;i++){
  d.orientar(...punto(puerta+i*1.083,6.908),A)
  d.planta('espiritu-rampa',0,0,0,0,1,b=>{
   for(let j=-3;j<=3;j++)b(0,-.062+.039*j,j*.928,1.081,.247,.93,0xbfb7a8)
  })
 }
 d.orientar()
}
function tramo(x,X,z,Z){return [...punto(x,z),...punto(X,z),...punto(X,Z),...punto(x,Z)]}
function vista(vista,nombre,u,v,h,beta,inclinacion,campo){
 const [x,z]=punto(u,v)
 return {vista,nombre,origen:[x,z],ojo:[x,h,z],rumbo:beta-PI-A,inclinacion,campo}
}
export const costado56={
 perspectivas:[
  vista('desde-grove','Desde The Grove II',3.15709,-2.62288,1.3024,.57656,-.12908,61.73215),
  vista('reja','Piedra y aros de hierro',1.81,7.967,1.324,.366,.065,49),
  vista('parqueo','Hacia la calle 96',10.4,3.118,1.729,1.194,.036,56)
 ],
 solidos:[tramo(pilares56[0]-.144,pilares56.at(-1)+.144,V-.16,V+.16),
  ...[-23.652,-4.526].map(u=>tramo(u-1.079,u+1.079,5.591,8.095))],
 altosSolidos:[2.286,.559,.559]
}
export function borde56(d){
 if(!d.detalle){
  // El perfil bajo mantiene la silueta cuando se descarga la forja.
  for(const [u,n] of [[-18.567,3],[6.626,11]]){
   d.orientar(...punto(u,V),A)
   d.planta('espiritu-lejos-'+n,0,0,0,0,1,b=>{
    b(0,.304,0,n*W,.947,.277,arena)
    b(0,1.866,0,n*W,.048,.045,forja)
    for(let j=0;j<=n;j++)b((j-n*.5)*W,1.039,0,.33,2.391,.346,canto)
   })
  }
  d.orientar()
  return
 }
 verja(d)
 parqueo(d)
}
