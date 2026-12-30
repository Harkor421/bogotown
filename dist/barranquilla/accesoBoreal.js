// Entrada común en el lindero visual de Boreal con Lanzerotti.
// La foto muestra juntas oblicuas a dos manos y un quiebre central.
// Se conserva el peralte de la vía. La pendiente hacia el portón se
// estima con el sardinel. No se deduce la cota del garaje interior.
export function accesoBoreal(T,nivel){
 const nx=16,nz=24,ancho=4.661,largo=7.018
 const xyz=[],uv=[],idx=[]
 for(let j=0;j<=nz;j++)for(let i=0;i<=nx;i++){
  const u=i/nx,v=j/nz,x=-13.133+ancho*u,z=9.872+largo*v
  const y=nivel(x,z)+.052+.314*(1-v)**1.25+.025*(1-Math.abs(2*u-1))
  xyz.push(x,y,z);uv.push(u,v)
  if(i===nx||j===nz)continue
  const k=j*(nx+1)+i
  idx.push(k,k+nx+1,k+1,k+1,k+nx+1,k+nx+2)
 }
 const geometria=new T.BufferGeometry()
 geometria.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
 geometria.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 geometria.setIndex(idx);geometria.computeVertexNormals()
 const w=384,h=576,data=new Uint8Array(w*h*4)
 let semilla=751892511
 function azar(){
  semilla=(Math.imul(1664525,semilla)+1013904223)>>>0
  return (semilla>>>24)/255
 }
 const {sin,cos,max,min,abs,round}=Math
 for(let j=0;j<h;j++)for(let i=0;i<w;i++){
  const x=ancho*((i+.5)/w-.5),z=largo*(j+.5)/h
  const centro=x-.13-.14*z/largo
  const mancha=sin(x*4.54-z*2.231)*cos(z*3.94+.57*sin(x*6.25))
  const a=(z+.512*abs(centro)+.0037*mancha)/.347
  const raya=(a-round(a))*.347
  const corte=min(abs(raya),abs(centro))
  const paso=max(0,1-abs(abs(centro)-.947)*2.63)
  const bordes=max(0,1-min(ancho*.5-abs(x),z)*2.45)
  const polvo=azar()
  let c=192+5.5*mancha+24*(azar()-.5)+7.6*sin(x*2.3+z*.51)
  c-=paso*(8+26*polvo)+bordes*(15+24*polvo)
  c-=max(0,1-abs(corte)*57)*(86+20*polvo)
  c+=max(0,1-abs(raya-.021)*89)*24
  if(polvo<.031)c-=34
  c=max(13,min(239,c))
  const k=(j*w+i)*4
  data[k]=c+12;data[k+1]=c+3;data[k+2]=c-13;data[k+3]=255
 }
 const map=new T.DataTexture(data,w,h)
 map.generateMipmaps=true;map.minFilter=T.LinearMipmapLinearFilter
 map.magFilter=T.LinearFilter;map.anisotropy=4
 map.colorSpace=T.SRGBColorSpace;map.needsUpdate=true
 return {geometria,map}
}
