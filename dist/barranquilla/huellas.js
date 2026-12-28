// El contorno solo se expande a metros en las manzanas que se van a dibujar.
// El horizonte consulta altura e identidad sin crear vectores por edificio.
export function leerHuellas(datos,manzanas){
 const d=new DataView(datos)
 let k=0
 while(k<datos.byteLength){
  const i=d.getInt8(k++),j=d.getInt8(k++),n=d.getUint16(k,true);k+=2
  const m=manzanas.get(i*1000+j)
  if(!m||m.n!==n||m.contornos)throw Error('Huellas fuera de su manzana')
  m.contornos=d;m.inicios=new Uint32Array(n)
  for(let q=0;q<n;q++){
   m.inicios[q]=k
   const vertices=d.getUint16(k+4,true)
   if(vertices&&d.getUint16(k+6,true)>=vertices)throw Error('Frente fuera de la huella')
   k+=8+vertices*4
  }
 }
 if(k!==datos.byteLength)throw Error('Archivo de huellas incompleto')
}
export function contorno(m,k){
 const d=m.contornos,n=d.getUint16(k+4,true)
 if(!n)return
 const p=new Float32Array(n*2)
 for(let j=0;j<p.length;j+=2){
  p[j]=m.i*256+d.getInt16(k+8+j*2,true)*.1
  p[j+1]=m.j*256+d.getInt16(k+10+j*2,true)*.1
 }
 return p
}
// Círculo contra el perímetro, no contra la caja que engloba entrantes y patios.
export function ocupa(p,x,z,r){
 let dentro=false
 const rr=r*r
 for(let j=p.length-2,k=0;k<p.length;j=k,k+=2){
  const ax=p[j]-x,az=p[j+1]-z,bx=p[k]-x,bz=p[k+1]-z
  const dx=bx-ax,dz=bz-az
  if((az>0)!==(bz>0)&&ax-az*dx/dz>0)dentro=!dentro
  const t=Math.max(0,Math.min(1,-(ax*dx+az*dz)/(dx*dx+dz*dz||1)))
  if((ax+dx*t)**2+(az+dz*t)**2<rr)return true
 }
 return dentro
}
// Vacíos comprobados en la capa 310 y las unidades 305. El frente que
// recibió la dirección sigue en las mismas coordenadas aunque cambie su índice.
export function ajustarPlanta(b,[id,frente,exterior,patios,entrantes]){
 const metros=p=>Float32Array.from(p,x=>x*.001)
 b.planta310=id;b.entrantes=entrantes
 if(exterior){
  b.frenteAnterior=b.frente
  b.huella=metros(exterior);b.frente=frente
 }
 if(patios.length)b.huecos=patios.map(metros)
}
export function trazarHuella(g,p){
 g.moveTo(p[0],p[1])
 for(let j=2;j<p.length;j+=2)g.lineTo(p[j],p[j+1])
 g.closePath()
}
