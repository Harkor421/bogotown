// El Encanto · desde el bloque 6 hacia la calle 91.
// Coordenadas (u,v) medidas desde la piscina. Ver rioMinneapolis.md.
const {abs,atan2,cos,hypot,min,max,PI,sin}=Math
const A=atan2(.8,.6),U=59.84,V=-8.3,W=16.61,L=33.24
export const puntoEncanto=(u,v)=>[-2271+.6*u+.8*v,-1374-.8*u+.6*v]
const [X,Z]=puntoEncanto(U,V)

// La malla base cae 1,6 m de una caja a otra. Se aplana el campo de juego
// y la zona de baño. La transición termina antes de la vía y de los otros bloques.
export function nivelarEncanto(cota){
 const nodos=[],nivel=cota(X,Z)
 for(let x=-2268;x<=-2216;x+=2)for(let z=-1454;z<=-1400;z+=2){
  const u=.6*(x-X)-.8*(z-Z),v=.8*(x-X)+.6*(z-Z)
  const d=hypot(max(0,abs(u)-W*.5),max(0,abs(v)-L*.5))
  if(d>=7.42)continue
  const t=max(0,(d-2.915)/(7.42-2.915))
  nodos.push([x,z,Math.round(1000*(nivel+(cota(x,z)-nivel)*t*t*(3-2*t)))])
 }
 // El agua y el andén comparten cota. Franja de enlace con el césped
 // exterior, sin desplazar la cancha ni las viviendas a ambos lados.
 const [px,pz]=puntoEncanto(1.6,.8),y=cota(-2271,-1374)
 for(let x=-2296;x<=-2242;x+=2)for(let z=-1400;z<=-1348;z+=2){
  const u=.6*(x-px)-.8*(z-pz),v=.8*(x-px)+.6*(z-pz)
  const d=hypot(max(0,abs(u)-12.8),max(0,abs(v)-7.36))
  if(d>=6.9)continue
  const t=max(0,(d-2.915)/(6.9-2.915))
  nodos.push([x,z,Math.round(1000*(y+(cota(x,z)-y)*t*t*(3-2*t)))])
 }
 return nodos
}

function placa(T){
 // Las líneas desgastadas siguen el concreto al recibir las sombras.
 // El desgaste conserva la misma semilla al salir y volver a la cuadra.
 const c=document.createElement('canvas')
 c.width=512;c.height=1024
 const g=c.getContext('2d')
 g.translate(256,512);g.scale(512/W,1024/L)
 let seed=39272
 const azar=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 g.fillStyle='#c7b9a3';g.fillRect(-W,-L,2*W,2*L)
 for(let i=0;i<6;i++)for(let j=0;j<10;j++){
  const u=W*(i/6-.5),v=L*(j/10-.5)
  g.fillStyle=azar()<.5?'rgba(121,105,91,.075)':'rgba(238,217,173,.064)'
  g.fillRect(u,v,W/6,L/10)
  g.strokeStyle='rgba(74,64,55,.32)';g.lineWidth=.019;g.strokeRect(u,v,W/6,L/10)
 }
 // Mancha amplia en el lado de la 91. Parches de abrasión en ambas llaves.
 for(const [x,z,r] of [[-2.9,-3.1,2.08],[.41,-2.45,1.52],[-6.2,-4.76,1.66],[3.4,-14.18,1.122],[1.42,12.2,1.17]]){
  for(let k=0;k<115;k++){
   const a=azar()*2*PI,d=r*azar()
   g.fillStyle='rgba(61,55,44,.043)'
   g.beginPath();g.arc(x+d*cos(a),z+d*sin(a),.066+.383*azar(),0,2*PI);g.fill()
  }
 }
 g.lineWidth=.078;g.strokeStyle='rgba(251,247,220,.9)'
 g.strokeRect(-6.91,-13.909,13.82,27.818)
 g.strokeRect(-4.55,-9.06,9.1,18.12)
 function linea(x,z,u,v){g.beginPath();g.moveTo(x,z);g.lineTo(u,v);g.stroke()}
 for(const v of [-3.04,0,3.04])linea(-4.55,v,4.55,v)
 g.lineWidth=.062;g.strokeStyle='rgba(47,87,124,.64)'
 linea(-6.91,0,6.91,0)
 g.beginPath();g.arc(0,0,1.859,0,PI*2);g.stroke()
 for(const s of [-1,1]){
  g.strokeRect(-2.391,s*13.89,4.782,-s*5.796)
  g.beginPath();g.arc(0,s*8.094,1.801,0,s*PI,s<0);g.stroke()
  g.beginPath();g.arc(0,s*12.92,6.17,0,-s*PI,s>0);g.stroke()
 }
 for(let k=0;k<3550;k++){
  g.fillStyle=k%2?'rgba(254,246,224,.094)':'rgba(49,42,29,.094)'
  g.fillRect((azar()-.5)*W,(azar()-.5)*L,.031+azar()*.079,.025+azar()*.065)
 }
 const map=new T.CanvasTexture(c)
 map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
 return {geometria:new T.PlaneGeometry(W,L).rotateX(-PI/2),map}
}
const azul=0x223861,poste=0x142746,hueso=0xe9e7dc
const sitio=(u,v)=>puntoEncanto(U+u,V+v)
function cesta(d,s){
 const v=s*16.008,w=s*14.318
 d.planta('encanto-tablero',0,0,w,s===1?0:PI,1,b=>{
  b(0,3.548,0,1.895,1.26,.092,hueso)
  b(0,2.954,-.067,1.95,.079,.061,poste)
  b(0,4.183,-.067,1.95,.079,.061,poste)
  for(const h of [-1,1]){
   b(h*.919,3.54,-.067,.077,1.248,.068,poste)
   b(h*.319,3.317,-.064,.053,.466,.057,poste)
   b(h*.788,3.537,.078,.066,1.239,.057,poste)
  }
  b(0,3.511,-.063,.667,.054,.056,poste)
  b(0,3.08,-.063,.667,.054,.056,poste)
 })
 for(const t of [-1,1]){
  d.viga(t*1.261,0,v,t*1.004,2.19,v,.063,poste)
  d.viga(t*1.004,2.19,v,t*.728,3.186,w,.054,poste)
  if(d.detalle){
   d.viga(t*1.224,.081,v-.013*s,t*.991,2.181,v-1.513*s,.052,poste)
   d.viga(t*.947,2.216,v,t*.76,3.918,w,.051,poste)
   d.viga(t*.749,3.145,w,t*.749,3.989,w,.064,poste)
   d.viga(t*.953,2.196,v,t*.99,2.196,v-1.525*s,.045,poste)
  }
 }
 if(!d.detalle)return
 d.viga(-1.018,2.19,v,1.018,2.19,v,.058,poste)
 d.viga(-.753,3.19,w,.753,3.19,w,.055,poste)
 const aro=a=>[.235*cos(a),3.071,w+s*(.235*sin(a)-.366)]
 for(let i=0;i<16;i++)d.viga(...aro(i*PI/8),...aro((i+1)*PI/8),.019,0x924427)
}

// Cada tramo de reja comparte un único molde. En el costado de la banca
// se dejan dos pasos libres a nivel del suelo.
function valla(d,x,z,a,n){
 d.planta('encanto-valla-'+n,x,0,z,a,1,b=>{
  const l=n*2.076
  for(let i=0;i<=n;i++)b(i*2.076-l/2,1.15,0,.052,2.364,.052,poste)
  for(const y of [.143,2.295])b(0,y,0,l,.056,.056,azul)
  for(let i=1;i<n*9;i++)if(i%9)b(i*l/(n*9)-l/2,1.178,0,.012,2.095,.013,0x61676a)
 })
}
export function canchaEncanto(d){
 d.orientar(X,Z,A)
 const b=(x,y,z,w,h,f,c,a=0)=>d.caja(x,y,z,w,h,f,a,c)
 b(0,-.067,0,W,.212,L,0xc5b599)
 if(d.detalle)d.superficie(0,.057,0,'Cancha de El Encanto',placa)
 for(const s of [-1,1]){
  cesta(d,s)
  for(const t of [-1,1]){
   const x=s*8.503,z=t*9.251
   d.tronco(x,3.99,z,.132,.086,8.077,azul)
   if(!d.detalle)continue
   d.tronco(x,.279,z,.207,.161,.558,azul)
   b(x,7.989,z,.081,.094,2.768,azul)
   for(const k of [-1.149,-.397,.397,1.149]){
    b(x-s*.117,8.093,z+k,.38,.331,.537,0xa1a3a3)
    b(x-s*.314,8.088,z+k,.036,.271,.479,hueso)
   }
  }
 }
 if(d.detalle){
  for(const s of [-1,1])valla(d,0,s*16.819,0,8)
  valla(d,8.588,0,PI*.5,16)
  valla(d,-8.544,-10.567,PI*.5,6)
  valla(d,-8.544,1.246,PI*.5,3)
  valla(d,-8.544,11.634,PI*.5,5)
  // Banca de concreto color salmón y soporte de obra.
  for(let j=0;j<24;j++){
   const v=-6.847+.304*j
   const u=-10.017+.492*cos((v+6.844)*.881),a=atan2(-.433*sin((v+6.844)*.881),1)
   b(u,.524,v,.814,.121,.353,0xdbada0,a)
   b(u,.178,v,.443,.592,.348,0xd3c8b2,a)
  }
 }
 d.orientar()
 if(d.detalle){
  for(let k=0;k<7;k++){
   const [x,z]=sitio(15.212+.2*sin(k),-16.67+k*4.675)
   d.arbol(x,z,6.454+sin(k*1.367),'palma')
   d.tronco(x,.847,z,.137,.121,1.753,0xecece7)
  }
  for(const [x,z,h] of [[-10.6,-8.7,5.511],[-9.1,8.4,6.29],[1.7,18.2,5.617],[5.7,17.43,5.461]])d.arbol(...sitio(x,z),h,'palma')
  // Sendero detrás de las luminarias. Cada trozo toma la cota del césped.
  for(let k=0;k<13;k++){
   const v=-16.384+k*2.62
   d.orientar(...sitio(11.779,v),A)
   b(0,-.116,0,2.18,.372,2.633,0xb4a590)
   d.mata(-1.747,.024,0,1.167,k,0x48653d)
  }
 }
 d.orientar()
}
const [px,pz]=puntoEncanto(43.923,18.537),[cx,cz]=sitio(-6.239,14.118)
export const vistasEncanto=[
 {vista:'cancha',nombre:'La cancha desde el bloque 6',origen:[X,Z],ojo:[px,15.082,pz],
  rumbo:.695027-A,inclinacion:.306026,campo:71.623},
 {vista:'tablero',nombre:'Junto a la línea de fondo',origen:[X,Z],ojo:[cx,1.764,cz],
  rumbo:.321-A,inclinacion:-.056,campo:64}
]
