import fs from 'node:fs'
import assert from 'node:assert/strict'
const {dosAguas}=await import(process.argv[2]+'/cubiertas.js')
const T=await import(process.argv[2]+'/../three.module.min.js')
const F=JSON.parse(fs.readFileSync('tejados.json'))
for (let detalle of [true,false]){
 const techos=[]
 for(const [osm,ficha,,x,z,w,d,a,t,,huella] of F){
  const b={osm,ficha,x,z,w,d,a,h:ficha.pisos*3.12,huella},buf={posiciones:[],uv:[],tintes:[],panos:[],normales:[],indices:[],variacion:20,colorLineal:()=>({r:5,g:100,b:255})}
  assert(dosAguas(T,b,4,0,0,detalle,buf))
  for(const q of [buf.posiciones,buf.uv,buf.tintes,buf.panos,buf.normales,buf.indices])assert(q.every(Number.isFinite))
  let u=0,tiras=[],maximo=0,pico
  for(let i=0;i<buf.posiciones.length;i+=9){
   const [x,y,z,X,Y,Z,j,k,l]=buf.posiciones.slice(i,i+9)
   const area=(Z-z)*(j-x)-(X-x)*(l-z)
   if(area< -1e-8)throw Error('normal invertida')
   if([y,Y,k].some(q=>q<b.h-1e-8))throw Error('bajo')
   if(area>1e-8){u+=area/2;tiras.push([x,z,X,Z,j,l])}
   if(y>maximo){maximo=y;pico=[x,z]}
  }
  console.log(osm,detalle,u.toFixed(3),maximo.toFixed(2),buf.indices.length/3)
  techos.push([osm,huella,tiras])
 }
 fs.writeFileSync('areas'+detalle+'.json',JSON.stringify(techos))
}
