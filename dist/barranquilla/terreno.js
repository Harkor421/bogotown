import {nivelarCancha51B} from './cancha51B.js'
import {nivelarVillaSantos} from './parqueVillaSantos.js'
import {nivelarEncanto} from './rioEncantoPatio.js'
import {nivelarSantillana} from './santillanaSuelo.js'
import {nivelarCujavante} from './pistaVillaTerreno.js'
import {nivelarPistas} from './pistasRaquetas.js'
// Metros relativos al datum vertical del modelo, independientes de las alturas
// locales de edificios, saltos, tableros y plantas. Ver relieve/RELIEVE.md.
const {floor,max,min,sin,cos,atan}=Math
let datos=null
const franjas=new Map(),terrazas=new Map()
export function instalarTerreno(d){
 const bytes=Uint8Array.from(atob(d.cm),x=>x.charCodeAt(0))
 if(d.paso!==32||bytes.length!==d.ancho*d.filas*2)throw Error('Malla de elevación incompleta')
 const vias=d.vias?new Int8Array(Uint8Array.from(atob(d.vias),x=>x.charCodeAt(0)).buffer):null
 const ajustes=new Map()
 for(const [x,z,cm] of d.corredor||[])ajustes.set(x*100000+z,cm)
 datos={...d,cm:new Uint16Array(bytes.buffer),vias,ajustes}
 franjas.clear();terrazas.clear()
 if(d.terrazas)prepararTerrazas(d.terrazas)
 if(d.firenze)prepararTerrazas(d.firenze)
 if(d.x< -3400&&d.z< -1650&&d.x+d.ancho*32> -3170&&d.z+d.filas*32> -1480)prepararTerrazas(nivelarPistas(cota))
 if(d.x< -2840&&d.z< -1810&&d.x+d.ancho*32> -2778&&d.z+d.filas*32> -1758)prepararTerrazas(nivelarSantillana(cota))
 if(d.x< -2216&&d.z< -1348&&d.x+d.ancho*32> -2296&&d.z+d.filas*32> -1454)prepararTerrazas(nivelarEncanto(cota))
 if(d.x< -3546&&d.z< -1248&&d.x+d.ancho*32> -3396&&d.z+d.filas*32> -1102)prepararTerrazas(nivelarCujavante(cota))
 if(d.x< -3382&&d.z< -1276&&d.x+d.ancho*32> -3276&&d.z+d.filas*32> -1206)prepararTerrazas(nivelarCancha51B(cota))
 if(d.x< -3744&&d.z< -1240&&d.x+d.ancho*32> -3642&&d.z+d.filas*32> -1156)prepararTerrazas(nivelarVillaSantos(cota))
}
export const hayTerreno=()=>!!datos
export function limitesTerreno(){
 if(!datos)return
 const {x,z,paso,ancho,filas}=datos
 return [x+paso,z+paso,x+(ancho-2)*paso,z+(filas-2)*paso]
}
function curva(y,a,b,c,d){
 return b+.5*y*(c-a+y*(2*a-5*b+4*c-d+y*(3*(b-c)+d-a)))
}
function fila(t,i,u){
 return curva(u,t[i-1],t[i],t[i+1],t[i+2])
}
function muestra(x,z){
 const {ancho:w,filas:h,cm:t}=datos
 const u=max(1,min(w-2.001,(x-datos.x)/32)),v=max(1,min(h-2.001,(z-datos.z)/32))
 const i=floor(u),j=floor(v),k=j*w+i,s=u-i
 return .01*max(0,curva(v-j,fila(t,k-w,s),fila(t,k,s),fila(t,k+w,s),fila(t,k+2*w,s)))
}
// Cada celda comparte el contorno con sus vecinas. Los puntos de 8 m
// interpolan la fuente, sin atribuir a los datos una resolución mayor.
function matriz(i,j){
 const k=i*1000+j
 let m=franjas.get(k)
 if(m)return m
 m=new Float32Array(33*33)
 const ancho=(datos.ancho-1)*4+1
 for(let z=0;z<=32;z++)for(let x=0;x<=32;x++){
  const X=256*i+x*8,Z=256*j+z*8
  const ajuste=datos.vias?.[((Z-datos.z)*ancho+X-datos.x)/8]||0
  // La corrección de nivelación de Circunvalar se guarda por vértice.
  const nivel=datos.ajustes.get(X*100000+Z)||0
  m[z*33+x]=max(0,muestra(X,Z)+.01*(ajuste+nivel))
 }
 franjas.set(k,m)
 return m
}
function prepararTerrazas(nodos){
 // La arista de una celda de ocho metros puede pertenecer a cuatro celdas.
 // Conservar la misma altitud en todos los ejemplares de cada vértice.
 for(const [x,z,mm] of nodos){
  for(let X=floor(x/8)*8;X>=x-8;X-=8)for(let Z=floor(z/8)*8;Z>=z-8;Z-=8){
   const i=floor(X/256),j=floor(Z/256),k=i*1000+j
   if(!terrazas.has(k))terrazas.set(k,new Map())
   const lista=terrazas.get(k),id=(Z/8-j*32)*32+X/8-i*32
   if(!lista.has(id)){
    const p=new Float32Array(25)
    for(let u=0;u<5;u++)for(let v=0;v<5;v++)p[v*5+u]=original(X+2*u,Z+2*v)
    lista.set(id,p)
   }
   lista.get(id)[(z-Z)*2.5+(x-X)*.5]=mm*.001
  }
 }
}
export function pasoBorde(x,z,dx,dz){
 // Incluir las manzanas distintas cuando un muro atraviesa una junta.
 for(let i=floor(min(x,x+dx)/256);i<=floor(max(x,x+dx)/256);i++)
 for(let j=floor(min(z,z+dz)/256);j<=floor(max(z,z+dz)/256);j++)
  if(terrazas.has(i*1000+j))return 2
 return 8
}
export function celdaRefinada(x,z){
 const m=terrazas.get(floor(x/256)*1000+floor(z/256))
 return !!m?.has((floor(z/8)&31)*32+(floor(x/8)&31))
}
export function cota(x,z){
 const m=terrazas.get(floor(x/256)*1000+floor(z/256))
 if(!m)return original(x,z)
 const X=floor(x/8),Z=floor(z/8),p=m.get((Z&31)*32+(X&31))
 if(!p)return original(x,z)
 const u=x*.5-X*4,v=z*.5-Z*4,s=min(3,floor(u)),t=min(3,floor(v)),k=t*5+s
 const a=u-s,b=v-t
 return a+b<=1?p[k]*(1-a-b)+p[k+1]*a+p[k+5]*b:
  p[k+6]*(a+b-1)+p[k+1]*(1-b)+p[k+5]*(1-a)
}
function original(x,z){
 if(!datos)return 0
 const i=floor(x/256),j=floor(z/256),m=matriz(i,j)
 // En una intersección con el eje, por ejemplo z = −2e−16, la resta
 // puede redondear v a 32. Conservar el último triángulo con fracción 1.
 const u=x/8-i*32,v=z/8-j*32,s=min(31,floor(u)),t=min(31,floor(v)),k=t*33+s
 const a=u-s,b=v-t
 // Misma diagonal que PlaneGeometry y la triangulación de pavimento.
 return a+b<=1?m[k]*(1-a-b)+m[k+1]*a+m[k+33]*b:
  m[k+34]*(a+b-1)+m[k+1]*(1-b)+m[k+33]*(1-a)
}
export function rasante(x,z,a,r=2){
 const u=sin(a)*r,v=cos(a)*r
 return (cota(x+u,z-v)-cota(x-u,z+v))/(r*2)
}
export const cabeceoVial=(x,z,a)=>atan(rasante(x,z,a))
export const peralte=(x,z,a)=>atan(rasante(x,z,a+Math.PI/2))
export function apoyarMalla(g,x=0,z=0){
 if(!datos)return g
 const p=g.attributes.position
 for(let k=0;k<p.count;k++)p.setY(k,p.getY(k)+cota(x+p.getX(k),z+p.getZ(k)))
 g.boundingSphere=null;g.boundingBox=null
 return g
}
// Mantener los UV de la manzana y refinar solamente las celdas de transición.
function refinar(T,g,celdas){
 const p=Array.from(g.attributes.position.array),uv=Array.from(g.attributes.uv.array),ind=[]
 for(let k=0;k<1024;k++){
  if(!celdas.has(k)){
   const n=k+(k>>5)
   ind.push(n,n+33,n+1,n+1,n+33,n+34)
   continue
  }
  for(let z=0;z<=4;z++)for(let x=0;x<=4;x++){
   const a=(k&31)*8+x*2,b=(k>>5)*8+z*2,n=p.length/3
   p.push(a-128,0,b-128);uv.push(a/256,1-b/256)
   if(x&&z)ind.push(n-6,n-1,n-5,n-5,n-1,n)
  }
 }
 g.setAttribute('position',new T.Float32BufferAttribute(p,3))
 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 g.deleteAttribute('normal');g.setIndex(ind)
}
export function superficie(T,plano,relieve,i,j){
 if(!datos)return relieve
 const g=relieve===plano?new T.PlaneGeometry(256,256,32,32).rotateX(-Math.PI/2):relieve
 const celdas=terrazas.get(i*1000+j)
 if(celdas&&relieve===plano)refinar(T,g,celdas)
 apoyarMalla(g,i*256+128,j*256+128)
 g.computeVertexNormals()
 return g
}
export function lejano(T,plano){
 if(!datos)return plano
 // Una malla continua bajo el recorte detallado. Las filas externas coinciden
 // con el tamaño y el origen de la textura general del área metropolitana.
 const g=new T.PlaneGeometry(27648,27648,432,432).rotateX(-Math.PI/2).translate(1024,0,2816)
 const p=g.attributes.position
 for(let k=0;k<p.count;k++){
  const x=p.getX(k),z=p.getZ(k)
  const nivel=datos.ajustes.get(x*100000+z)||0
  p.setY(k,muestra(x,z)+nivel*.01-1.7)
 }
 // Índices de la malla de 433 columnas. Solo se modifica el fondo.
 for(const [k,cm] of datos.fondo||[])p.setY(k,p.getY(k)-cm*.01)
 g.computeVertexNormals()
 return g
}
