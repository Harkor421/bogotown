// Estima el bombeo transversal. No altera los ejes ni el dato fuente de GLO-30.
import {gunzipSync,gzipSync} from 'node:zlib'
import {readFileSync,writeFileSync,readdirSync} from 'node:fs'
import {instalarTerreno,cota,rasante} from '../../../dist/barranquilla/terreno.js'
import {cargar} from '../../../dist/barranquilla/geografia.js'
const dir=new URL('../../../dist/barranquilla/datos/',import.meta.url)
const archivo=new URL('terreno.bin',dir)
const datos=JSON.parse(gunzipSync(readFileSync(archivo)))
delete datos.vias
delete datos.terrazas
instalarTerreno(datos)
globalThis.BAQ_DATOS=Object.fromEntries(readdirSync(dir).filter(f=>f.endsWith('.bin')).map(f=>[f.slice(0,-4),readFileSync(new URL(f,dir)).toString('base64')]))
const red=await cargar(()=>{})
const {min,max,hypot,abs,round}=Math
const ancho=4*(datos.ancho-1)+1,N=ancho*(4*(datos.filas-1)+1)
const pesos=new Float32Array(N),suma=new Float32Array(N)
const pendientes=[]
const media=()=>pendientes.reduce((s,[x,z,a])=>s+abs(rasante(x,z,a,3)),0)/pendientes.length
for(const {clase,l,a,dx,dz,an} of red.segmentos){
 if(clase<1||clase>4||l<.2)continue
 const n=Math.ceil(l/4),w=l/n
 const radio=min(23,12+an*.52)
 for(let i=0;i<n;i++){
  const t=(i+.5)*w,x=a.x+dx*t,z=a.z+dz*t
  const ang=Math.atan2(dz,dx)
  const pendiente=rasante(x,z,ang,6)
  if(abs(pendiente)>.06)pendientes.push([x,z,ang])
  const reducir=Math.sign(pendiente)*max(0,abs(pendiente)-.02)
  const X=round((x-datos.x)/8),Z=round((z-datos.z)/8)
  for(let b=-3;b<=3;b++)for(let c=-3;c<=3;c++){
   const u=(X+c)*8+datos.x-x,v=(Z+b)*8+datos.z-z
   const lateral=v*dx-u*dz,frente=u*dx+v*dz
   if(abs(lateral)>=radio||abs(frente)>=10)continue
   const peso=(1-abs(frente)/10)**2*(1-(lateral/radio)**2)**2*w
   const k=(Z+b)*ancho+X+c
   pesos[k]+=peso
   suma[k]+=peso*max(-1.32,min(1.32,lateral*reducir))
  }
 }
}
const delta=new Int8Array(N)
for(let i=0;i<N;i++)delta[i]=round(suma[i]*88/max(3.5,pesos[i]))
datos.vias=Buffer.from(delta).toString('base64')
console.log('Muestras con peralte inicial elevado',pendientes.length,'media inicial',media())
instalarTerreno(datos)
console.log('Media ajustada',media(),cota(-3852.43,-560.85))
writeFileSync(archivo,gzipSync(JSON.stringify(datos),{level:9}))
