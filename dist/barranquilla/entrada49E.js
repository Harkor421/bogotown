// La foto de la 49E muestra una losa continua. Las cotas a lo largo
// del portón varían unos 27 cm, por lo que se muestrea el piso real.
export function entrada49E(T,documento,nivel){
 const {max,min,abs,floor,hypot}=Math
 const w=512,h=320
 const c=documento.createElement('canvas')
 c.width=w;c.height=h
 const g=c.getContext('2d'),img=g.createImageData(w,h)
 const sem=new Uint8Array(256*256)
 let estado=751942758
 for(let i=0;i<sem.length;i++){
  estado=(Math.imul(estado,1664525)+1013904223)>>>0
  sem[i]=estado>>>24
 }
 function campo(x,y){
  const i=floor(x),j=floor(y),r=x-i,t=y-j
  const a=r*r*(3-2*r),b=t*t*(3-2*t)
  const l=i&255,m=(i+1)&255,n=(j&255)<<8,o=((j+1)&255)<<8
  return ((sem[n+l]*(1-a)+sem[n+m]*a)*(1-b)+(sem[o+l]*(1-a)+sem[o+m]*a)*b)/255
 }
 const limitar=t=>min(1,max(0,t))
 for(let i=0;i<h;i++)for(let j=0;j<w;j++){
  const x=j/w,z=i/h,indice=(i*w+j)*4
  const nube=campo(x*7,z*5),mancha=campo(x*31,z*17),rugoso=campo(x*133,z*72)
  const polvo=sem[((i*479)^j)&65535]/255
  // Desde la acera se distinguen una junta transversal, los extremos
  // más oscuros y las marcas de las ruedas frente al portón.
  const borde=min(min(x,1-x)*5.6,z*3.66)
  const s=abs(z-.591+.006*(mancha-.5))
  const uniones=limitar(1-s*241)*.7+limitar(1-s*26)*.16
  const rueda=abs(abs(x-.476+.053*z*z+.009*(mancha-.5))-.176)
  const huella=limitar(1-rueda*12)*(.43+mancha+polvo*.36)
  const desgaste=limitar((.63-nube)*3.43+(mancha-.5)*.73)
  const escarcha=limitar(.88-5.73*borde)*(.36+.81*mancha)
  const gravilla=polvo<.024&&rugoso<.48?31:0
  const grieta=abs(x-.893+.087*z+.034*(mancha-.5)+.009*(rugoso-.5))
  let q=183+19*(nube-.5)+19*(mancha-.5)+22*(rugoso-.5)+21*(polvo-.5)
  q-=escarcha*54+huella*25+desgaste*20+75*uniones+gravilla
  q-=limitar(1-grieta*367)*limitar((z-.25)*3)*58
  q-=max(0,1-z*12)*52
  img.data[indice]=q+6-5*escarcha
  img.data[indice+1]=q+escarcha*7
  img.data[indice+2]=q-12+desgaste*3
  img.data[indice+3]=255
 }
 g.putImageData(img,0,0)
 const map=new T.CanvasTexture(c)
 map.colorSpace=T.SRGBColorSpace
 map.anisotropy=4
 // Una cuadrícula de pendientes suaves reemplaza las ocho franjas.
 const xyz=[],uv=[],idx=[],nx=16,nz=12
 for(let j=0;j<=nz;j++)for(let i=0;i<=nx;i++){
  const u=i/nx,v=j/nz,x=1.278+u*5.616,z=11.738+v*3.647
  const y=nivel(x,z)+.041+.039*(1-v)+.013*max(0,1-hypot((u-.5)*2,v))
  xyz.push(x,y,z);uv.push(u,1-v)
  if(j<nz&&i<nx){
   const k=j*(nx+1)+i
   idx.push(k,k+nx+1,k+1,k+1,k+nx+1,k+nx+2)
  }
 }
 const geometria=new T.BufferGeometry()
 geometria.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
 geometria.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 geometria.setIndex(idx);geometria.computeVertexNormals()
 return {geometria,map}
}
