// Villa Santos Apartaestudios · terraza. Referencias en villaTerraza96.md.
const {sin,cos,atan2,PI}=Math
const origen=[-3082.4,-1078.2],A=atan2(10.8,4.8)
function foto(vista,nombre,u,v,h,a,inclinacion,campo){
 return {vista,nombre,origen,rumbo:a-A,inclinacion,campo,
  ojo:[origen[0]+u*cos(A)+v*sin(A),h,origen[1]-u*sin(A)+v*cos(A)]}
}
export const vistasAlojamiento=[
 foto('jardin','Jardín hasta el arco',-.018,15.148,2.627,-.009,-.124,48),
 foto('garaje','Entrepaños y alero',-6.867,13.362,2.341,.536,-.146,58),
 foto('lateral','Patio de baldosas y muro lateral',5.444,13.587,1.789,-.661676,-.005954,83.199),
 foto('mosaico','Terraza hacia The Point',-5.17,2.783,8.009,1.078,.168,69)
]
// Una textura de fragmentos vidriados para el muro largo y el paño del fondo.
// Se recortan por separado para conservar el color del mortero entre las piezas.
function mosaico(T){
 const c=document.createElement('canvas')
 c.width=1536;c.height=192
 const g=c.getContext('2d')
 let semilla=5027
 const azar=()=>((semilla=Math.imul(1664525,semilla)+1013904223>>>0)/4294967296)
 const colores=['#173f70','#5d98b9','#2d7368','#fff6eb','#a7beb8','#e3ba8d','#255998','#a55436','#a0cae5','#f5f3e2','#ece7d7','#748aa2','#4c6863','#fffdf3']
 g.fillStyle='#f0eddf';g.fillRect(0,0,1536,192)
 function pieza(p){
  const color=colores[Math.floor(azar()*colores.length)]
  g.fillStyle=color;g.beginPath()
  for(const [u,v] of p)g.lineTo(u,v)
  g.closePath();g.fill();g.lineWidth=3.52;g.strokeStyle='#f2f0e5';g.lineJoin='round';g.stroke()
  g.beginPath();g.moveTo(...p[0]);g.lineTo(...p[1]);g.strokeStyle='#ffffff88';g.lineWidth=1.21;g.stroke()
 }
 const filas=Array.from({length:10},(_,j)=>Array.from({length:69},(_,i)=>[(i-1)*23+18*(azar()-.5),(j-1)*28+19*(azar()-.5)]))
 for(let j=0;j<9;j++)for(let i=0;i<68;i++){
  const a=filas[j][i],b=filas[j][i+1],c=filas[j+1][i+1],d=filas[j+1][i]
  if(azar()<.45)pieza([a,b,c,d])
  else if(azar()<.5){pieza([a,b,c]);pieza([c,d,a])}
  else{pieza([a,b,d]);pieza([b,c,d])}
 }
 const pos=[],uv=[],idx=[]
 function pared(x,z,X,Z,h,u,v){
  const k=pos.length/3
  pos.push(x,6.616,z,X,6.616,Z,X,h,Z,x,h,z)
  uv.push(u,.016,v,.016,v,(h-6.616)/1.274,u,(h-6.616)/1.274)
  idx.push(k,k+1,k+2,k,k+2,k+3)
 }
 pared(-5.519,-2.131,5.516,-2.131,7.809,0,1)
 pared(5.486,-2.136,5.486,3.446,7.526,.225,.731)
 pared(-5.47,3.358,-5.47,-2.12,7.842,.429,.926)
 pared(5.459,3.382,-5.48,3.382,6.936,.002,.996)
 const geometria=new T.BufferGeometry(),map=new T.CanvasTexture(c)
 map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
 geometria.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 geometria.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 geometria.setIndex(idx);geometria.computeVertexNormals()
 return {geometria,map}
}
function agua(g,W,H){
 const grad=g.createLinearGradient(0,0,0,H)
 grad.addColorStop(0,'#279ac0');grad.addColorStop(.31,'#4bc4df');grad.addColorStop(1,'#65cdef')
 g.fillStyle=grad;g.fillRect(0,0,W,H)
 for(let j=0;j<24;j++)for(let i=0;i<61;i++){
  g.fillStyle=sin(i*44.27+j*691.32)>.3?'rgba(33,94,121,.067)':'rgba(248,254,251,.062)'
  g.fillRect(i*34,j*27,32,25)
 }
 for(let j=0;j<3;j++){
  g.fillStyle='rgba(207,239,225,.33)';g.fillRect(0,0,295-94*j,H)
  g.fillStyle='rgba(251,254,241,.49)';g.fillRect(289-j*94,0,6,H)
 }
 for(let j=0;j<636;j++){
  g.strokeStyle='rgba(234,255,255,.21)';g.lineWidth=1.63;g.beginPath()
  g.ellipse(W*(.5+.499*sin(127.513*j)),H*(.5+.499*cos(j*98.416)),26+8*cos(j),10+4*sin(j),j*.391,1.271,3.641);g.stroke()
 }
}
export function bordePiscina(d,b){
 b(-.053,6.785,3.47,11.158,.303,.158,0xf1ebdf)
 b(-.053,7.765,3.479,11.158,.11,.141,0xaa563d)
 b(5.403,8.269,1.314,.311,2.137,2.151,0xb36948)
 b(5.396,8.268,3.189,.345,2.134,.687,0xb96743)
 if(!d.detalle)return
 d.superficie(0,0,0,'Apartaestudios · mosaico',mosaico)
 d.losa(-.771,6.703,.653,6.734,2.518,agua,true)
 d.planta('alojamiento-baranda',0,0,0,0,1,c=>{
  for(let j=0;j<=42;j++)c(-5.507+j*.259,7.31,3.477,.078,.813,.093,0xf5eee1)
  for(let i=0;i<6;i++)for(let j=0;j<8;j++)
   c(5.238,7.667+j*.217,.363+i*.341+.115*(j%2),.026,.105,.222,0xe6c5a4)
 })
 for(let j=0;j<3;j++){
  const x=4.531-j*.518,v=-1.34
  d.tronco(x,6.868,v,.238,.293,.452,0xae633c)
  d.mata(x,7.079,v,.847,j*1.13,0x48672e)
 }
 // Las dos curvas del pasamanos vuelven al vaso por el lado largo.
 for(const u of [.051,.597]){
  const p=a=>[u,7.131+.29*sin(a),-.659+cos(a)*.316]
  d.viga(u,6.715,-.975,u,7.132,-.975,.025,0xc9d4d4)
  d.viga(u,6.696,-.343,u,7.132,-.343,.025,0xc9d4d4)
  for(let i=0;i<12;i++)d.viga(...p(PI*i/12),...p(PI*(i+1)/12),.025,0xc9d4d4)
 }
}
// Un único conjunto de triángulos para los tres paños del antejardín.
export function patioAlojamiento(d){
 d.superficie(0,0,0,'Apartaestudios · pisos de arcilla',T=>{
  const p=[],uv=[],ind=[]
  function cara(x,y,z,w,l,espiga){
   const i=p.length/3,a=x-w*.5,b=x+w*.5,h=z-l*.5,k=z+l*.5
   p.push(a,y,h,b,y,h,b,y,k,a,y,k)
   for(let j=0;j<4;j++)uv.push(espiga,0)
   ind.push(i,i+2,i+1,i,i+3,i+2)
  }
  cara(-.09,1.103,11.041,1.875,10.258,1)
  cara(-6.102,1.174,11.986,5.591,7.641,1)
  cara(4.256,1.078,10.369,4.091,11.123,0)
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(p,3))
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  g.setIndex(ind)
  g.computeVertexNormals()
  return {geometria:g,arcilla:true}
 })
}
