// Curvas derivadas de las mismas elevaciones que usa la conducción.
// Se simplifica la cuadrícula al alejar la cámara y se recorta al área medida.
import {cota,limitesTerreno,celdaRefinada} from './terreno.js'
const {ceil,floor,max,min}=Math
const paleta=[[32,82,112],[48,136,117],[151,142,80],[194,101,80]]
export function nivelCurvas(escala){
 return escala>=1?5:escala>=.3?10:escala>=.08?20:40
}
// Cortar dos triángulos con la diagonal del pavimento. Una arista contenida
// en una curva se omite por el lado superior para evitar dobles trazos.
export function curvasCelda(x,z,d,a,b,c,e,paso,emitir){
 const h=x+d,k=z+d
 function cortar(y0,y1,y2,ox,oz,l){
  const bajo=min(y0,y1,y2),alto=max(y0,y1,y2)
  for(let t=ceil(bajo/paso)*paso;t<alto;t+=paso){
   const horizontal=(y0<=t)!==(y1<=t),vertical=(y0<=t)!==(y2<=t)
   if(!horizontal&&!vertical)continue
   const u=horizontal?ox+l*(t-y0)/(y1-y0):ox
   const v=vertical?oz+l*(t-y0)/(y2-y0):oz
   if(horizontal&&vertical){
    if(u!==ox||v!==oz)emitir(t,u,oz,ox,v)
   }else{
    const w=l*(t-y1)/(y2-y1)
    emitir(t,u,v,ox+l-w,oz+w)
   }
  }
 }
 cortar(a,b,c,x,z,d)
 cortar(e,c,b,h,k,-d)
}

export function curvasSuperficie(x,z,d,a,b,c,e,paso,emitir){
 if(d===8&&celdaRefinada(x,z)){
  for(let u=x;u<x+8;u+=2)for(let v=z;v<z+8;v+=2)
   curvasCelda(u,v,2,cota(u,v),cota(u+2,v),cota(u,v+2),cota(u+2,v+2),paso,emitir)
 }else curvasCelda(x,z,d,a,b,c,e,paso,emitir)
}

export function pintarCurvas(g,centro,escala,ancho,alto){
 const limites=limitesTerreno()
 if(!limites)return
 const paso=nivelCurvas(escala)
 const d=max(8,2**ceil(Math.log2(max(ancho/300,alto/220)/escala)))
 const [izq,norte,der,sur]=limites
 const u=ancho/escala*.5,v=alto/escala*.5
 const x=max(izq,floor((centro.x-u)/d)*d),z=max(norte,floor((centro.z-v)/d)*d)
 const w=ceil((min(der,centro.x+u)-x)/d)+1,h=ceil((min(sur,centro.z+v)-z)/d)+1
 if(w<2||h<2)return
 const lienzo=document.createElement('canvas')
 lienzo.width=w;lienzo.height=h
 const ctx=lienzo.getContext('2d'),imagen=ctx.createImageData(w,h),p=imagen.data
 const y=new Float32Array(w*h)
 for(let j=0;j<h;j++)for(let i=0;i<w;i++){
  const id=i+j*w,m=y[id]=cota(min(der,x+i*d),min(sur,z+j*d))
  const f=max(0,min(3,m/50)),t=min(2,floor(f)),r=f-t
  const luz=max(.65,min(1.24,1+((i?m-y[id-1]:0)+(j?m-y[id-w]:0))*.97/d))
  for(let c=0;c<3;c++)p[4*id+c]=(paleta[t][c]*(1-r)+paleta[t+1][c]*r)*luz
  p[4*id+3]=255
 }
 ctx.putImageData(imagen,0,0)
 g.save();g.beginPath();g.rect(izq,norte,der-izq,sur-norte);g.clip()
 g.drawImage(lienzo,x-d*.5,z-d*.5,w*d,h*d)
 const finas=new Path2D(),gruesas=new Path2D()
 function emitir(t,x,z,u,v){
  const trazo=t%(paso*4)===0?gruesas:finas
  trazo.moveTo(x,z);trazo.lineTo(u,v)
 }
 for(let j=1;j<h;j++)for(let i=1;i<w;i++){
  const k=i+j*w
  curvasSuperficie(x+(i-1)*d,z+(j-1)*d,d,y[k-w-1],y[k-w],y[k-1],y[k],paso,emitir)
 }
 g.lineCap='round'
 g.lineWidth=1.45/escala;g.strokeStyle='#102b3d99';g.stroke(finas)
 g.lineWidth=2.45/escala;g.strokeStyle='#172438cc';g.stroke(gruesas)
 g.restore()
}
